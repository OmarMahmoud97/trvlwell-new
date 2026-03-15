import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const existing = fs.readdirSync(OUT_DIR).filter(f => f.startsWith('screenshot-'));
const nums = existing.map(f => parseInt(f.match(/screenshot-(\d+)/)?.[1] || '0', 10));
let next = (nums.length ? Math.max(...nums) : 0) + 1;

const BASE = process.argv[2] || 'http://localhost:3001';

const pages = [
  { path: '/', label: 'home' },
  { path: '/about-us', label: 'about' },
  { path: '/contact-us', label: 'contact' },
  { path: '/why-trvlwell', label: 'features' },
];

const viewports = [
  { width: 375, height: 812, label: 'mobile' },
  { width: 1440, height: 900, label: 'desktop' },
];

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  for (const vp of viewports) {
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height });

    for (const pg of pages) {
      await page.goto(`${BASE}${pg.path}`, { waitUntil: 'networkidle2', timeout: 30000 });
      await new Promise(r => setTimeout(r, 4000));
      const filename = `screenshot-${next}-${pg.label}-${vp.label}.png`;
      await page.screenshot({ path: path.join(OUT_DIR, filename) });
      console.log(`Saved: ${filename}`);
      next++;
    }
    await page.close();
  }

  await browser.close();
})();
