import React, { useRef, useEffect, useCallback } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Badge, LightBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Data ─────────────────────────────────────────────────────────────── */

const values = [
  {
    title: 'Traveller First',
    description: 'Every decision starts with the traveller. We ask: does this make their journey healthier, easier, or more balanced?',
    accent: '#1E7A8C',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 14v10l6 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="24" cy="24" r="2" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
  {
    title: 'Seamless by Design',
    description: 'The best wellness intervention is one you barely notice. We design for natural integration, not forced habit change.',
    accent: '#1E7A8C',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M24 6L6 16l18 10 18-10L24 6z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 32l18 10 18-10" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 24l18 10 18-10" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: 'Evidence-Based',
    description: 'Our recommendations are grounded in sports science, sleep research, and nutritional biology — not trends.',
    accent: '#1E7A8C',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M16 10h-4a4 4 0 00-4 4v24a4 4 0 004 4h20a4 4 0 004-4V14a4 4 0 00-4-4h-4" stroke="currentColor" strokeWidth="1.2" />
        <rect x="16" y="6" width="16" height="8" rx="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M16 26l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Respectful of Data',
    description: 'Wellness is personal. We hold traveller data to the highest standard of privacy, transparency, and security.',
    accent: '#9FFFCB',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M24 4L8 12v12c0 10.5 6.8 20.3 16 22 9.2-1.7 16-11.5 16-22V12L24 4z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.25" />
      </svg>
    ),
  },
]

const team = [
  { name: 'Alexandra Voss', role: 'Chief Executive Officer', initial: 'AV', accent: '#1E7A8C' },
  { name: 'Marcus Chen', role: 'Chief Technology Officer', initial: 'MC', accent: '#1E7A8C' },
  { name: 'Priya Nair', role: 'Head of Wellness Science', initial: 'PN', accent: '#1E7A8C' },
  { name: 'Tom Reilly', role: 'Head of Partnerships', initial: 'TR', accent: '#9FFFCB' },
]

const timeline = [
  { year: '2019', title: 'The Beginning', text: 'TrvlWell is born from a partnership between Collinson — the company behind Priority Pass with over 30 years in travel experiences — and WithU, a leading FitTech platform.' },
  { year: '2021', title: 'Priority Pass Integration', text: 'Priority Pass chooses TrvlWell as its well-being partner, integrating travel wellness and relaxation into the Priority Pass app for travellers worldwide.' },
  { year: '2023', title: 'AI Companion Launch', text: 'We launch our AI Travel Companion — a personalised wellness assistant that gives travellers 24/7 support, curated suggestions, and adaptive health recommendations.' },
  { year: 'Now', title: 'Global Scale', text: 'Operating in 120+ destinations with 2.4 million travellers supported. Explorer, jet lag management, nutrition guides, and wellness content — all in one platform.' },
]

const milestones = [
  { value: '2.4M', label: 'Travellers Supported' },
  { value: '120+', label: 'Destinations' },
  { value: '40', label: 'Languages' },
  { value: '1M+', label: 'Wellness Plans Created' },
]

/* ── Floating Particles ───────────────────────────────────────────────── */

const FloatingParticles: React.FC<{ count?: number; color?: string }> = ({ count = 6, color = '#1E7A8C' }) => {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const particles = ref.current.querySelectorAll<SVGElement>('.fp')
    particles.forEach((p, i) => {
      gsap.to(p, {
        y: `random(-30, 30)`,
        x: `random(-20, 20)`,
        duration: 3 + i * 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.4,
      })
    })
  }, [])

  return (
    <svg ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 600" fill="none" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <circle
          key={i}
          className="fp"
          cx={100 + i * 120}
          cy={100 + (i % 3) * 150}
          r={2 + (i % 3)}
          fill={color}
          opacity={0.15 + (i % 4) * 0.05}
        />
      ))}
    </svg>
  )
}

/* ── Rotating SVG decoration ──────────────────────────────────────────── */

const RotatingDecoration: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const rings = ref.current.querySelectorAll<SVGElement>('.rot-ring')
    rings.forEach((ring, i) => {
      gsap.to(ring, {
        rotation: i % 2 === 0 ? 360 : -360,
        transformOrigin: '50% 50%',
        duration: 50 + i * 20,
        repeat: -1,
        ease: 'none',
      })
    })
  }, [])

  return (
    <svg ref={ref} className="absolute top-1/2 right-0 translate-x-1/4 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.04]" viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <circle className="rot-ring" cx="200" cy="200" r="50" stroke="#1E7A8C" strokeWidth="0.5" strokeDasharray="4 8" />
      <circle className="rot-ring" cx="200" cy="200" r="90" stroke="#9FFFCB" strokeWidth="0.5" strokeDasharray="6 10" />
      <circle className="rot-ring" cx="200" cy="200" r="130" stroke="#1E7A8C" strokeWidth="0.4" strokeDasharray="3 12" />
      <circle className="rot-ring" cx="200" cy="200" r="170" stroke="#9FFFCB" strokeWidth="0.3" strokeDasharray="2 8" />
      <path d="M200 30v340M30 200h340" stroke="#022B3B" strokeWidth="0.3" opacity="0.5" />
    </svg>
  )
}

/* ── Component ────────────────────────────────────────────────────────── */

const AboutPage: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null)
  const valuesGridRef = useRef<HTMLDivElement>(null)
  const teamGridRef = useRef<HTMLDivElement>(null)
  const lineDrawRef = useRef<SVGLineElement>(null)
  const milestoneRef = useRef<HTMLDivElement>(null)

  /* 3D tilt for value cards */
  const handleTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const inner = e.currentTarget.querySelector<HTMLElement>('.val-inner')
    if (!inner) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    gsap.to(inner, { rotateY: x * 5, rotateX: -y * 5, duration: 0.4, ease: 'power2.out' })
  }, [])

  const resetTilt = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const inner = e.currentTarget.querySelector<HTMLElement>('.val-inner')
    if (!inner) return
    gsap.to(inner, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' })
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Timeline line draw */
      if (lineDrawRef.current && timelineRef.current) {
        const line = lineDrawRef.current
        const length = line.getTotalLength()
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
        ScrollTrigger.create({
          trigger: timelineRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 1,
          onUpdate: (self) => {
            gsap.set(line, { strokeDashoffset: length * (1 - self.progress) })
          },
        })
      }

      /* Timeline items */
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll<HTMLElement>('.tl-item')
        gsap.set(items, { opacity: 0, x: -30 })
        items.forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: 'top 82%',
            once: true,
            onEnter: () => {
              gsap.to(item, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
            },
          })
        })

        /* Timeline dots pulse */
        const dots = timelineRef.current.querySelectorAll<HTMLElement>('.tl-dot')
        dots.forEach((dot) => {
          ScrollTrigger.create({
            trigger: dot,
            start: 'top 82%',
            once: true,
            onEnter: () => {
              gsap.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' })
            },
          })
        })
      }

      /* Value cards */
      if (valuesGridRef.current) {
        const cards = valuesGridRef.current.querySelectorAll<HTMLElement>('.val-card')
        gsap.set(cards, { opacity: 0, y: 50, scale: 0.96 })
        ScrollTrigger.create({
          trigger: valuesGridRef.current,
          start: 'top 78%',
          once: true,
          onEnter: () => {
            gsap.to(cards, { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' })
          },
        })

        /* Icon spin-in */
        const icons = valuesGridRef.current.querySelectorAll<HTMLElement>('.val-icon')
        gsap.set(icons, { rotation: -90, scale: 0.5, opacity: 0 })
        ScrollTrigger.create({
          trigger: valuesGridRef.current,
          start: 'top 75%',
          once: true,
          onEnter: () => {
            gsap.to(icons, { rotation: 0, scale: 1, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.2, ease: 'back.out(1.8)' })
          },
        })

        /* Accent lines */
        const lines = valuesGridRef.current.querySelectorAll<HTMLElement>('.val-line')
        gsap.set(lines, { scaleX: 0, transformOrigin: 'left' })
        ScrollTrigger.create({
          trigger: valuesGridRef.current,
          start: 'top 70%',
          once: true,
          onEnter: () => {
            gsap.to(lines, { scaleX: 1, duration: 1.2, stagger: 0.08, delay: 0.4, ease: 'expo.out' })
          },
        })
      }

      /* Team members */
      if (teamGridRef.current) {
        const members = teamGridRef.current.querySelectorAll<HTMLElement>('.team-card')
        gsap.set(members, { opacity: 0, scale: 0.9, y: 20 })
        ScrollTrigger.create({
          trigger: teamGridRef.current,
          start: 'top 75%',
          once: true,
          onEnter: () => {
            gsap.to(members, { opacity: 1, scale: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'back.out(1.3)' })
          },
        })
      }

      /* Milestone strip */
      if (milestoneRef.current) {
        const items = milestoneRef.current.querySelectorAll<HTMLElement>('.ms-item')
        gsap.set(items, { opacity: 0, y: 20 })
        ScrollTrigger.create({
          trigger: milestoneRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(items, { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' })
          },
        })
      }
    })
    return () => ctx.revert()
  }, [])

  return (
    <main className="pt-24">
      <SEOHead
        title="About Us"
        description="TrvlWell is on a mission to make every journey healthier. Learn about our team, values, and the science-backed approach behind the wellness platform built for modern travellers."
        canonicalPath="/about-us"
      />
      {/* ━━ Hero ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-44 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <RotatingDecoration />
          <FloatingParticles count={8} color="#1E7A8C" />
          <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] rounded-full blur-3xl opacity-[0.04]"
            style={{ background: 'radial-gradient(ellipse, #9FFFCB 0%, transparent 70%)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection>
            <Badge className="mb-8">About TrvlWell</Badge>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h1
              className="font-serif font-light text-black leading-[1.05] mb-12"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 6rem)' }}
            >
              The travel{' '}
              <em className="italic" style={{ color: '#1E7A8C' }}>wellness</em>
              <br />
              platform.
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 max-w-4xl">
              <p className="font-sans font-light text-black/75 leading-relaxed text-lg">
                TrvlWell gives travellers a comprehensive wellbeing experience at all
                stages of their journey — powered by a partnership between the leaders
                in travel and well-being.
              </p>
              <p className="font-sans font-light text-black/70 leading-relaxed">
                Collinson, the global leader in travel and customer engagement solutions, celebrates
                over 30 years providing travellers with world-class experiences both inside and outside
                the airport. Together with WithU, a global FitTech disruptor, we deliver travel wellness
                at scale.
              </p>
            </div>
          </AnimatedSection>

          {/* Hero image */}
          <AnimatedSection delay={300} className="mt-12 sm:mt-16">
            <div className="relative rounded-2xl overflow-hidden max-w-4xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop&q=80"
                alt="Team collaboration"
                className="w-full h-[300px] sm:h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0" style={{ background: 'rgba(30,122,140,0.15)', mixBlendMode: 'multiply' }} />
            </div>
          </AnimatedSection>
        </div>

        {/* Milestone strip */}
        <div ref={milestoneRef} className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 mt-12 sm:mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-black/8">
            {milestones.map((ms) => (
              <div key={ms.label} className="ms-item py-8 md:py-10 border-b md:border-b-0 md:border-r last:border-r-0 border-black/8 text-center" style={{ opacity: 0 }}>
                <div className="font-serif font-light text-black leading-none mb-2"
                  style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
                  {ms.value}
                </div>
                <div className="font-sans text-xs tracking-[0.2em] uppercase text-black/70">
                  {ms.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Timeline ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-16 sm:py-28 md:py-40 relative overflow-hidden" style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <FloatingParticles count={6} color="#9FFFCB" />
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]">
            <defs>
              <pattern id="tl-grid-p" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#9FFFCB" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#tl-grid-p)" />
          </svg>
          <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-[0.04]"
            style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }} />
        </div>

        <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection className="mb-20">
            <LightBadge className="mb-6">Our Journey</LightBadge>
            <h2 className="font-serif font-light text-white leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Founded at the intersection of
              <br />
              <em className="italic" style={{ color: '#9FFFCB' }}>travel & wellbeing</em>
            </h2>
          </AnimatedSection>

          <div ref={timelineRef} className="relative">
            {/* Vertical animated line */}
            <svg className="absolute left-5 md:left-7 top-0 bottom-0 w-px h-full overflow-visible" aria-hidden="true">
              <line ref={lineDrawRef} x1="0" y1="0" x2="0" y2="100%" stroke="#9FFFCB" strokeWidth="2" opacity="0.3" />
            </svg>

            <div className="space-y-20 pl-16 md:pl-24">
              {timeline.map((item) => (
                <div key={item.year} className="tl-item relative" style={{ opacity: 0 }}>
                  {/* Dot */}
                  <div className="tl-dot absolute top-1.5 w-4 h-4 rounded-full border-2 border-white/30 bg-transparent"
                    style={{ left: 'calc(-2.75rem - 8px)', transform: 'scale(0)', background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}
                    aria-hidden="true">
                    <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: '#9FFFCB' }} />
                  </div>

                  {/* Year badge */}
                  <div className="inline-flex items-center gap-4 mb-4">
                    <span className="font-serif font-light text-3xl md:text-4xl" style={{ color: 'rgba(159,255,203,0.5)' }}>{item.year}</span>
                    <span className="h-px w-10" style={{ background: 'rgba(159,255,203,0.3)' }} />
                    <span className="font-sans text-xs tracking-[0.2em] uppercase text-white/75">{item.title}</span>
                  </div>

                  <p className="font-sans font-light text-white/75 leading-relaxed max-w-xl text-[0.95rem]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━ Values — bento with 3D tilt ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <FloatingParticles count={5} color="#1E7A8C" />
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.035]"
            style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }} />
          <div className="absolute -bottom-48 -left-48 w-[400px] h-[400px] rounded-full opacity-[0.025]"
            style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }} />
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]">
            <defs>
              <pattern id="val-grid-p" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="24" cy="24" r="1" fill="#022B3B" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#val-grid-p)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-20">
            <div>
              <AnimatedSection>
                <Badge className="mb-6">What We Stand For</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h2 className="font-serif font-light text-black leading-[1.08]"
                  style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
                  Our <em className="italic" style={{ color: '#1E7A8C' }}>core values</em>
                </h2>
              </AnimatedSection>
            </div>
            <div className="lg:text-right">
              <AnimatedSection delay={200}>
                <p className="font-sans font-light text-black/70 leading-relaxed max-w-md lg:ml-auto">
                  These principles guide every product decision, partnership, and pixel we ship.
                </p>
              </AnimatedSection>
            </div>
          </div>

          <div
            ref={valuesGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5"
            style={{ perspective: '1200px' }}
          >
            {values.map((val, i) => (
              <div
                key={val.title}
                className="val-card"
                style={{ transformStyle: 'preserve-3d', opacity: 0 }}
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
              >
                <div className="val-inner h-full bg-white border border-black/6 rounded-2xl p-5 sm:p-8 md:p-10 relative group overflow-hidden"
                  style={{ transformStyle: 'preserve-3d', transition: 'box-shadow 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 16px 48px rgba(30,122,140,0.12), 0 4px 12px rgba(30,122,140,0.06)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '' }}
                >
                  {/* Top accent line */}
                  <div className="val-line absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                    style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }} />
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
                    style={{ background: `radial-gradient(ellipse at 30% 20%, ${val.accent}08 0%, transparent 60%)`, transition: 'opacity 0.5s ease' }} />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-8">
                      {/* Number */}
                      <span className="font-serif font-light leading-none"
                        style={{ fontSize: 'clamp(3rem, 4.5vw, 4.5rem)', color: val.accent, opacity: 0.12 }}
                        aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {/* Icon */}
                      <div className="val-icon w-14 h-14 md:w-16 md:h-16 flex-shrink-0 relative" style={{ color: val.accent }}>
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}>
                          <circle cx="32" cy="32" r="30" stroke={val.accent} strokeWidth="1" opacity="0.15" />
                          <circle cx="32" cy="32" r="30" stroke={val.accent} strokeWidth="1.5"
                            strokeDasharray={`${25 + i * 15} 200`} opacity="0.4"
                            className="group-hover:opacity-70"
                            style={{ transition: 'opacity 0.5s ease, stroke-dasharray 0.8s ease' }} />
                        </svg>
                        <div className="absolute inset-2">{val.icon}</div>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-4 group-hover:text-teal"
                        style={{ transition: 'color 0.3s ease' }}>
                        {val.title}
                      </h3>
                      <p className="font-sans font-light text-black/70 leading-relaxed text-sm md:text-[0.95rem]">
                        {val.description}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-3 group-hover:gap-5" style={{ transition: 'gap 0.4s ease' }}>
                      <div className="h-px flex-1 bg-black/8 group-hover:bg-black/15" style={{ transition: 'background-color 0.4s ease' }} />
                      <span className="font-sans text-xs tracking-[0.25em] uppercase text-black/70 group-hover:text-black/75"
                        style={{ transition: 'color 0.4s ease' }}>
                        {val.title}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Team ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
          <AnimatedSection className="mb-20">
            <Badge className="mb-6">Leadership</Badge>
            <h2 className="font-serif font-light text-black leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
              The team behind{' '}
              <em className="italic" style={{ color: '#1E7A8C' }}>TrvlWell</em>
            </h2>
          </AnimatedSection>

          <div ref={teamGridRef} className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {team.map((member) => (
              <div key={member.name} className="team-card group" style={{ opacity: 0 }}>
                <div className="relative w-full aspect-[4/5] bg-black/[0.03] border border-black/8 rounded-2xl flex items-center justify-center overflow-hidden mb-5">
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 rounded-t-2xl"
                    style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)', transition: 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)' }} />
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 rounded-2xl"
                    style={{ background: `radial-gradient(circle at 50% 50%, ${member.accent}0A 0%, transparent 70%)`, transition: 'opacity 0.5s ease' }} />
                  {/* Decorative ring */}
                  <svg className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100" viewBox="0 0 200 250" fill="none" aria-hidden="true"
                    style={{ transition: 'opacity 0.5s ease' }}>
                    <circle cx="100" cy="125" r="60" stroke={member.accent} strokeWidth="0.5" strokeDasharray="4 8" opacity="0.3" />
                  </svg>
                  <span className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-black/20 group-hover:text-black/60 group-hover:scale-110"
                    style={{ transition: 'color 0.5s cubic-bezier(0.34,1.56,0.64,1), transform 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>
                    {member.initial}
                  </span>
                </div>
                <h3 className="font-sans font-semibold text-black text-sm">{member.name}</h3>
                <p className="font-sans font-light text-black/70 text-xs mt-1 tracking-wide">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ CTA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-32 text-center relative overflow-hidden" style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <FloatingParticles count={8} color="#9FFFCB" />
          <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
            <defs>
              <pattern id="ab-cta-g" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="12" cy="12" r="1" fill="#9FFFCB" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ab-cta-g)" />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }} />
        </div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <AnimatedSection>
            <LightBadge className="mb-8">Connect</LightBadge>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2 className="font-serif font-light text-white mb-6 leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)' }}>
              Want to{' '}
              <em className="italic" style={{ color: '#9FFFCB' }}>connect with us?</em>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="font-sans font-light text-white/85 mb-12 max-w-lg mx-auto leading-relaxed">
              We'd love to hear from you — whether it's about partnerships, integration, or the future of travel wellness.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={300}>
            <Button variant="light" size="lg" to="/contact-us">
              Get in Touch
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
