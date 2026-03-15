import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173/explorer', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 5000));

  // Find all buttons/links with "primary" related classes or gradient classes
  const results = await page.evaluate(() => {
    const els = document.querySelectorAll('a, button');
    const data = [];
    for (const el of els) {
      const text = el.textContent?.trim();
      if (!text) continue;
      const cs = getComputedStyle(el);
      data.push({
        text: text.substring(0, 40),
        tag: el.tagName,
        classes: el.className.substring(0, 200),
        bg: cs.background.substring(0, 200),
        bgColor: cs.backgroundColor,
        bgImage: cs.backgroundImage,
        color: cs.color,
        border: cs.border,
        opacity: cs.opacity,
      });
    }
    return data;
  });

  for (const r of results) {
    console.log(`--- ${r.text} ---`);
    console.log(`  tag: ${r.tag}`);
    console.log(`  color: ${r.color}`);
    console.log(`  bgColor: ${r.bgColor}`);
    console.log(`  bgImage: ${r.bgImage}`);
    console.log(`  opacity: ${r.opacity}`);
    console.log(`  classes: ${r.classes}`);
    console.log();
  }

  await browser.close();
})();
