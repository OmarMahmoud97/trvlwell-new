import React, { useRef, useEffect, useCallback } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { LightBadge, Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Data ─────────────────────────────────────────────────────────────── */

const integrations = [
  { category: 'Health & Wearables', items: ['Apple Health', 'Fitbit', 'Garmin Connect', 'Whoop', 'Oura Ring'] },
  { category: 'Travel Platforms', items: ['Concur', 'Egencia', 'Amadeus', 'Sabre', 'Corporate Travel Mgmt'] },
  { category: 'Loyalty Programmes', items: ['Avios', 'Miles & More', 'Flying Blue', 'Priority Pass', 'Lounge Key'] },
  { category: 'Wellness Partners', items: ['WithU', 'Headspace', 'Calm', 'ClassPass', 'Mindbody'] },
]

const capabilities = [
  {
    title: 'REST API',
    description: 'Clean, well-documented REST API with SDKs for JavaScript, Python, and Swift. Integrate in days, not months.',
    accent: '#9FFFCB',
    span: 'lg:col-span-7',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 18h36" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="12" cy="14" r="1.5" fill="currentColor" opacity="0.3" />
        <circle cx="17" cy="14" r="1.5" fill="currentColor" opacity="0.3" />
        <circle cx="22" cy="14" r="1.5" fill="currentColor" opacity="0.3" />
        <path d="M14 26l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'White-Label SDK',
    description: 'Deploy TrvlWell features under your own brand. Fully customisable UI components that match your design system.',
    accent: '#1E7A8C',
    span: 'lg:col-span-5',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="8" y="8" width="32" height="32" rx="6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="14" y="14" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
        <rect x="20" y="20" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.15" />
      </svg>
    ),
  },
  {
    title: 'Standalone App',
    description: 'Not ready to integrate? Use TrvlWell as a standalone companion that your travellers can access independently.',
    accent: '#1E7A8C',
    span: 'lg:col-span-5',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="14" y="4" width="20" height="40" rx="4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M14 12h20M14 36h20" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <circle cx="24" cy="40" r="2" fill="currentColor" opacity="0.25" />
        <rect x="18" y="18" width="12" height="4" rx="1" fill="currentColor" opacity="0.12" />
        <rect x="18" y="24" width="8" height="4" rx="1" fill="currentColor" opacity="0.08" />
      </svg>
    ),
  },
  {
    title: 'Data & Analytics',
    description: 'Real-time dashboards on traveller wellness metrics, engagement rates, and programme effectiveness.',
    accent: '#1E7A8C',
    span: 'lg:col-span-7',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="6" y="30" width="6" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <rect x="16" y="22" width="6" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <rect x="26" y="14" width="6" height="28" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <rect x="36" y="6" width="6" height="36" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 28l10-8 10-4 10-10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="3 5" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: 'Enterprise SSO',
    description: 'SAML 2.0 and OAuth 2.0 support for seamless single sign-on with your existing identity provider.',
    accent: '#9FFFCB',
    span: 'lg:col-span-6',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="8" y="22" width="32" height="20" rx="4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 8a7 7 0 017 7v7H17v-7a7 7 0 017-7z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="24" cy="33" r="3" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 36v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Global Compliance',
    description: 'GDPR, CCPA, and SOC 2 Type II compliant. Data sovereignty options available for regulated industries.',
    accent: '#1E7A8C',
    span: 'lg:col-span-6',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M24 4L8 12v12c0 10.5 6.8 20.3 16 22 9.2-1.7 16-11.5 16-22V12L24 4z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="12" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.2" />
      </svg>
    ),
  },
]

const stats = [
  { value: 50, suffix: '+', label: 'Integrations' },
  { value: 12, suffix: '', label: 'API Endpoints' },
  { value: 99.9, suffix: '%', label: 'Uptime SLA', decimals: 1 },
  { value: 48, suffix: 'h', label: 'Avg Setup', prefix: '<' },
]

/* ── Floating Particles SVG ──────────────────────────────────────────── */

const FloatingParticles: React.FC<{ count?: number; color?: string }> = ({ count = 12, color = '#1E7A8C' }) => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return
    const circles = svgRef.current.querySelectorAll<SVGCircleElement>('.fp-particle')
    circles.forEach((c, i) => {
      gsap.to(c, {
        y: `random(-30, 30)`,
        x: `random(-20, 20)`,
        duration: 3 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
      gsap.to(c, {
        opacity: `random(0.1, 0.4)`,
        duration: 2 + i * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2,
      })
    })
  }, [])

  const particles = Array.from({ length: count }, (_, i) => ({
    cx: Math.random() * 100,
    cy: Math.random() * 100,
    r: 1 + Math.random() * 2.5,
    opacity: 0.1 + Math.random() * 0.25,
  }))

  return (
    <svg ref={svgRef} className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {particles.map((p, i) => (
        <circle key={i} className="fp-particle" cx={p.cx} cy={p.cy} r={p.r} fill={color} opacity={p.opacity} />
      ))}
    </svg>
  )
}

/* ── Marquee ticker (infinite horizontal scroll) ─────────────────────── */

const MarqueeTicker: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trackRef.current) return
    const track = trackRef.current
    const w = track.scrollWidth / 2
    gsap.to(track, {
      x: -w,
      duration: 35,
      ease: 'none',
      repeat: -1,
    })
  }, [])

  const allItems = integrations.flatMap((g) => g.items)
  // Duplicate for seamless loop
  const items = [...allItems, ...allItems]

  return (
    <div className="overflow-hidden py-6 relative" aria-hidden="true">
      <div className="absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-white to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-white to-transparent" />
      <div ref={trackRef} className="flex gap-8 whitespace-nowrap w-max">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="font-sans text-sm tracking-wide text-black/70 flex items-center gap-3">
            <span className="w-1 h-1 rounded-full bg-teal/40" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── API Terminal mockup ─────────────────────────────────────────────── */

const APITerminal: React.FC = () => {
  const termRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!termRef.current || !cursorRef.current) return
    // Blink cursor
    gsap.to(cursorRef.current, {
      opacity: 0,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'steps(1)',
    })
    // Typewriter for lines
    const lines = termRef.current.querySelectorAll<HTMLElement>('.term-line')
    gsap.set(lines, { opacity: 0, x: -8 })
    gsap.to(lines, {
      opacity: 1,
      x: 0,
      stagger: 0.3,
      duration: 0.4,
      delay: 0.8,
      ease: 'power2.out',
    })
  }, [])

  return (
    <div className="relative w-full max-w-md ml-auto">
      {/* Glow behind */}
      <div className="absolute -inset-6 rounded-3xl opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }} />
      <div className="relative border border-white/10 rounded-2xl overflow-hidden shadow-pill"
        style={{ background: '#022B3B' }}>
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/8">
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-xs text-white/75 tracking-wide">api.trvlwell.com</span>
        </div>
        {/* Code */}
        <div ref={termRef} className="p-5 font-mono text-xs leading-relaxed space-y-1">
          <div className="term-line text-teal/70">
            <span className="text-white/75">$</span>{' '}
            curl -X GET /v1/traveller/wellness
          </div>
          <div className="term-line text-white/80 mt-3">{'{'}</div>
          <div className="term-line text-white/75">
            {'  '}<span className="text-mint/80">"status"</span>: <span className="text-white/75">"healthy"</span>,
          </div>
          <div className="term-line text-white/75">
            {'  '}<span className="text-mint/80">"score"</span>: <span className="text-white/75">87</span>,
          </div>
          <div className="term-line text-white/75">
            {'  '}<span className="text-mint/80">"jetlag_risk"</span>: <span className="text-white/75">"low"</span>,
          </div>
          <div className="term-line text-white/75">
            {'  '}<span className="text-mint/80">"recommendations"</span>: <span className="text-white/75">[3]</span>
          </div>
          <div className="term-line text-white/80">{'}'}</div>
          <div className="term-line mt-2 text-teal/50 flex items-center">
            <span className="text-white/75">$</span>{' '}
            <span ref={cursorRef} className="inline-block w-2 h-3.5 bg-mint/60 ml-1" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Main Component ───────────────────────────────────────────────────── */

const FeaturesPage: React.FC = () => {
  const capGridRef = useRef<HTMLDivElement>(null)
  const integGridRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const heroDecoRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLElement | null)[]>([])

  /* 3D tilt handler */
  const handleCardMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget
    const inner = card.querySelector<HTMLElement>('.cap-inner')
    if (!inner) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(inner, { rotateY: x * 5, rotateX: -y * 5, duration: 0.4, ease: 'power2.out' })
  }, [])

  const handleCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const inner = e.currentTarget.querySelector<HTMLElement>('.cap-inner')
    if (!inner) return
    gsap.to(inner, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' })
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Hero orbital rings */
      if (heroDecoRef.current) {
        const rings = heroDecoRef.current.querySelectorAll<SVGElement>('.orbit-ring')
        rings.forEach((ring, i) => {
          gsap.to(ring, {
            rotation: i % 2 === 0 ? 360 : -360,
            transformOrigin: '50% 50%',
            duration: 25 + i * 12,
            repeat: -1,
            ease: 'none',
          })
        })
      }

      /* Capability cards: clip + scale entrance */
      if (capGridRef.current) {
        const cards = capGridRef.current.querySelectorAll<HTMLElement>('.cap-card')
        gsap.set(cards, { opacity: 0, y: 50, scale: 0.96 })
        ScrollTrigger.create({
          trigger: capGridRef.current,
          start: 'top 78%',
          once: true,
          onEnter: () => {
            gsap.to(cards, {
              opacity: 1, y: 0, scale: 1,
              duration: 0.9, stagger: 0.1,
              ease: 'power3.out',
            })
          },
        })

        /* Icon spin-in */
        const icons = capGridRef.current.querySelectorAll<HTMLElement>('.cap-icon')
        gsap.set(icons, { rotation: -90, scale: 0.5, opacity: 0 })
        ScrollTrigger.create({
          trigger: capGridRef.current,
          start: 'top 75%',
          once: true,
          onEnter: () => {
            gsap.to(icons, {
              rotation: 0, scale: 1, opacity: 1,
              duration: 0.8, stagger: 0.1, delay: 0.2,
              ease: 'back.out(1.8)',
            })
          },
        })

        /* Accent lines draw in */
        const lines = capGridRef.current.querySelectorAll<HTMLElement>('.accent-line')
        gsap.set(lines, { scaleX: 0, transformOrigin: 'left' })
        ScrollTrigger.create({
          trigger: capGridRef.current,
          start: 'top 70%',
          once: true,
          onEnter: () => {
            gsap.to(lines, {
              scaleX: 1, duration: 1.2, stagger: 0.08, delay: 0.4,
              ease: 'expo.out',
            })
          },
        })
      }

      /* Integration grid */
      if (integGridRef.current) {
        const cards = integGridRef.current.querySelectorAll<HTMLElement>('.integ-card')
        gsap.set(cards, { opacity: 0, y: 30, scale: 0.95 })
        ScrollTrigger.create({
          trigger: integGridRef.current,
          start: 'top 75%',
          once: true,
          onEnter: () => {
            gsap.to(cards, {
              opacity: 1, y: 0, scale: 1,
              duration: 0.7, stagger: 0.1,
              ease: 'back.out(1.2)',
            })
          },
        })
      }

      /* Counter animation */
      if (statsRef.current) {
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            counterRefs.current.forEach((el) => {
              if (!el) return
              const target = parseFloat(el.getAttribute('data-target') || '0')
              const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10)
              const prefix = el.getAttribute('data-prefix') || ''
              const suffix = el.getAttribute('data-suffix') || ''
              const obj = { val: 0 }
              gsap.to(obj, {
                val: target,
                duration: 2,
                ease: 'power2.out',
                onUpdate: () => {
                  el.textContent = `${prefix}${decimals ? obj.val.toFixed(decimals) : Math.round(obj.val)}${suffix}`
                },
              })
            })
          },
        })
      }
    })
    return () => ctx.revert()
  }, [])

  return (
    <main className="pt-24">
      <SEOHead
        title="Why TrvlWell"
        description="Integrate wellness into your brand with TrvlWell. REST API, white-label SDK, and ready-made integrations for travel platforms, health wearables, and loyalty programmes."
        canonicalPath="/why-trvlwell"
      />
      {/* ━━ Hero ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden">
        <div ref={heroDecoRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {/* Floating particles */}
          <FloatingParticles count={15} color="#1E7A8C" />
          {/* Grid */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" preserveAspectRatio="none">
            <defs>
              <pattern id="fp-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#000000" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#fp-grid)" />
          </svg>
          {/* Orbital rings */}
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] md:w-[1000px] md:h-[1000px] opacity-[0.06]" viewBox="0 0 400 400" fill="none">
            <circle className="orbit-ring" cx="200" cy="200" r="100" stroke="#9FFFCB" strokeWidth="0.5" />
            <circle className="orbit-ring" cx="200" cy="200" r="150" stroke="#9FFFCB" strokeWidth="0.4" strokeDasharray="4 10" />
            <circle className="orbit-ring" cx="200" cy="200" r="190" stroke="#9FFFCB" strokeWidth="0.3" strokeDasharray="2 8" />
            {/* Orbital nodes */}
            <circle cx="300" cy="200" r="3" fill="#9FFFCB" opacity="0.5" />
            <circle cx="200" cy="50" r="2.5" fill="#9FFFCB" opacity="0.35" />
            <circle cx="100" cy="200" r="2" fill="#9FFFCB" opacity="0.3" />
            <circle cx="330" cy="130" r="1.5" fill="#9FFFCB" opacity="0.25" />
          </svg>
          {/* Gradient orb */}
          <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.08]"
            style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            {/* Left — copy */}
            <div>
              <AnimatedSection>
                <Badge className="mb-8">Integration Options</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h1
                  className="font-serif font-light text-black leading-[1.05] mb-8"
                  style={{ fontSize: 'clamp(2.2rem, 4.5vw, 5rem)', letterSpacing: '-0.03em' }}
                >
                  Integrate wellness
                  <br />
                  into your{' '}
                  <em className="italic text-teal">brand.</em>
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p className="font-sans font-light text-black/70 max-w-lg leading-relaxed text-lg mb-10">
                  TrvlWell integrates into your existing platform or functions as a stand-alone app.
                  Whether you're an airline, loyalty programme, or corporate travel company — we
                  fit your ecosystem.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" size="lg" to="/contact-us">
                    Request a Demo
                  </Button>
                  <Button variant="outline" size="md" to="/about-us">
                    Learn About Us
                  </Button>
                </div>
              </AnimatedSection>
            </div>
            {/* Right — terminal */}
            <AnimatedSection delay={400} direction="right" className="hidden md:block">
              <APITerminal />
            </AnimatedSection>
          </div>

          {/* Marquee ticker */}
          <div className="mt-20 border-t border-black/8 pt-2">
            <MarqueeTicker />
          </div>
        </div>
      </section>

      {/* ━━ Capabilities — bento grid ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <FloatingParticles count={8} color="#9FFFCB" />
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-[0.035]"
            style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }} />
          <div className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full opacity-[0.03]"
            style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }} />
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]">
            <defs>
              <pattern id="cap-dots-p" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="24" cy="24" r="1" fill="#000000" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cap-dots-p)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-20">
            <div>
              <AnimatedSection>
                <Badge className="mb-6">Deployment Flexibility</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h2
                  className="font-serif font-light text-black leading-[1.08]"
                  style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}
                >
                  Six ways to bring wellness
                  <br />
                  <em className="italic text-teal">into your ecosystem.</em>
                </h2>
              </AnimatedSection>
            </div>
            <div className="lg:text-right">
              <AnimatedSection delay={200}>
                <p className="font-sans font-light text-black/70 leading-relaxed max-w-md lg:ml-auto">
                  From a quick API call to a fully white-labelled experience — choose the integration depth that fits your roadmap.
                </p>
              </AnimatedSection>
            </div>
          </div>

          <div
            ref={capGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 md:gap-5"
            style={{ perspective: '1200px' }}
          >
            {capabilities.map((cap, i) => (
              <div
                key={cap.title}
                className={`cap-card ${cap.span}`}
                style={{ transformStyle: 'preserve-3d', opacity: 0 }}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
              >
                <div
                  className="cap-inner h-full bg-white rounded-2xl border border-black/6 p-5 sm:p-8 md:p-10 relative group overflow-hidden"
                  style={{
                    transformStyle: 'preserve-3d',
                    transition: 'box-shadow 0.5s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '' }}
                >
                  {/* Accent top line */}
                  <div className="accent-line absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }} />
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 30% 20%, ${cap.accent}08 0%, transparent 60%)`, transition: 'opacity 0.5s ease' }} />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-8">
                      {/* Number */}
                      <span className="font-serif font-light leading-none"
                        style={{ fontSize: 'clamp(3rem, 4.5vw, 4.5rem)', color: cap.accent, opacity: 0.12 }}
                        aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {/* Icon */}
                      <div className="cap-icon w-14 h-14 md:w-16 md:h-16 flex-shrink-0 relative" style={{ color: cap.accent }}>
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}>
                          <circle cx="32" cy="32" r="30" stroke={cap.accent} strokeWidth="1" opacity="0.15" />
                          <circle cx="32" cy="32" r="30" stroke={cap.accent} strokeWidth="1.5"
                            strokeDasharray={`${25 + i * 12} 200`} opacity="0.4"
                            className="group-hover:opacity-70"
                            style={{ transition: 'opacity 0.5s ease, stroke-dasharray 0.8s ease' }} />
                        </svg>
                        <div className="absolute inset-2">{cap.icon}</div>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-4 group-hover:text-teal"
                        style={{ transition: 'color 0.3s ease' }}>
                        {cap.title}
                      </h3>
                      <p className="font-sans font-light text-black/70 leading-relaxed text-sm md:text-[0.95rem]">
                        {cap.description}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-3 group-hover:gap-5" style={{ transition: 'gap 0.4s ease' }}>
                      <div className="h-px flex-1 bg-black/8 group-hover:bg-black/15" style={{ transition: 'background-color 0.4s ease' }} />
                      <span className="font-sans text-xs tracking-[0.25em] uppercase text-black/70 group-hover:text-black/65" style={{ transition: 'color 0.4s ease' }}>
                        Learn more
                      </span>
                      <svg className="w-3 h-3 text-black/70 group-hover:text-black/65 group-hover:translate-x-1"
                        style={{ transition: 'color 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)' }}
                        viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Integration partners — categorized grid ━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-36 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full opacity-[0.015]">
            <defs>
              <pattern id="int-dots-p" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="16" cy="16" r="1" fill="#000000" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#int-dots-p)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection className="mb-20 text-center max-w-2xl mx-auto">
            <Badge className="mb-6">Partner Ecosystem</Badge>
            <h2 className="font-serif font-light text-black leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', letterSpacing: '-0.03em' }}>
              Connect with{' '}
              <em className="italic text-teal">50+ platforms</em>
            </h2>
            <p className="font-sans font-light text-black/70 mt-4 leading-relaxed">
              Pre-built integrations across health, travel, loyalty, and wellness ecosystems.
            </p>
          </AnimatedSection>

          {/* Integration image */}
          <AnimatedSection className="mb-16">
            <div className="relative rounded-2xl overflow-hidden max-w-3xl mx-auto">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop&q=80"
                alt="Technology integration workspace"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0 bg-teal/20 mix-blend-multiply" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-sans text-sm text-white/90 font-medium tracking-wide">
                  Seamless integration with your existing tech stack
                </p>
              </div>
            </div>
          </AnimatedSection>

          <div ref={integGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {integrations.map((group, gi) => (
              <div
                key={group.category}
                className="integ-card group bg-white rounded-2xl border border-black/6 overflow-hidden hover:shadow-card-hover"
                style={{ opacity: 0, transition: 'box-shadow 0.5s ease' }}
              >
                {/* Colored header bar */}
                <div className="px-8 pt-7 pb-4 relative">
                  <div className="absolute top-0 left-0 right-0 h-[2px] origin-left"
                    style={{ background: ['#9FFFCB', '#1E7A8C', '#1E7A8C', '#1E7A8C'][gi] }} />
                  <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-black/70">
                    {group.category}
                  </h3>
                </div>
                {/* Items */}
                <ul className="px-8 pb-8 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="font-sans text-sm font-light text-black/65 flex items-center gap-3 group-hover:text-black/80"
                      style={{ transition: 'color 0.3s ease' }}>
                      <svg viewBox="0 0 8 8" className="w-2 h-2 flex-shrink-0 text-teal/40" fill="currentColor" aria-hidden="true">
                        <circle cx="4" cy="4" r="4" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Animated stats strip */}
          <div ref={statsRef} className="mt-12 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {stats.map((stat, i) => (
              <div key={stat.label} className="text-center py-5 sm:py-8 rounded-2xl border border-black/6 bg-white">
                <div
                  ref={(el) => { counterRefs.current[i] = el }}
                  data-target={stat.value}
                  data-decimals={stat.decimals || 0}
                  data-prefix={stat.prefix || ''}
                  data-suffix={stat.suffix}
                  className="font-serif font-light text-black leading-none mb-2"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)' }}
                >
                  {stat.prefix || ''}0{stat.suffix}
                </div>
                <div className="font-sans text-xs tracking-[0.2em] uppercase text-black/70">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ CTA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-32 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <FloatingParticles count={10} color="#9FFFCB" />
          <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
            <defs>
              <pattern id="fp-cta-g" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="12" cy="12" r="1" fill="#9FFFCB" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#fp-cta-g)" />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }} />
        </div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <AnimatedSection>
            <LightBadge className="mb-8">Get Started</LightBadge>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2 className="font-serif font-light text-white mb-6 leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', letterSpacing: '-0.03em' }}>
              Ready to bring wellness
              <br />
              <em className="italic text-mint">into your platform?</em>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="font-sans font-light text-white/85 mb-12 max-w-lg mx-auto leading-relaxed">
              Talk to our integration team about the right deployment model for your organisation.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={300}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="light" size="lg" to="/contact-us">
                Request a Demo
              </Button>
              <div className="flex items-center gap-3 mt-2 sm:mt-0">
                {['REST API', 'SDK', 'White-Label'].map((tag) => (
                  <span key={tag} className="font-sans text-xs tracking-[0.2em] uppercase px-3 py-1.5 border border-white/40 text-white/85 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}

export default FeaturesPage
