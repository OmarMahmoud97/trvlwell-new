import React, { useEffect, useRef } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Badge, LightBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

gsap.registerPlugin(ScrollTrigger)

/* ── Data ─────────────────────────────────────────────────────────────── */

const features = [
  {
    title: 'Fuel better',
    description:
      'Access nutrition guides tailored to travel. From jet-lag-busting meal plans to destination-specific food recommendations that keep energy levels high.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M20 6v14c0 4-3 6-6 6h-2v16h4V26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 6v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M18 6v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M34 6c0 0 4 2 4 10s-4 10-4 10v16h-2V26s-4-2-4-10 4-10 4-10z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Boost Dynamism',
    description:
      'Expert-curated fitness content designed for travellers. Quick workouts, stretching routines, and movement guides that work in any hotel room or airport.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="10" r="4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 22h8l4 4v10h-4V28l-4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 22h-8l-4 4v10h4V28l4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 26h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M16 42h4v-6h8v6h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Stay active',
    description:
      'Keep your fitness routine on track with flexible workout plans that adapt to your schedule, location, and available equipment.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="8" r="4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M18 20l-6 14h4l4-8 4 12 4-12 4 8h4l-6-14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 42h4M30 42h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M18 42l2-8M30 42l-2-8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Feel balanced',
    description:
      'Mindfulness and meditation content to help travellers manage stress, improve sleep quality, and maintain mental well-being on the road.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M24 38c-8 0-14-4-14-10 0-4 2-7 6-9 0-6 4-11 8-11s8 5 8 11c4 2 6 5 6 9 0 6-6 10-14 10z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M24 20v18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        <path d="M24 26c-3-2-6-1-7 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        <path d="M24 30c3-2 6-1 7 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      </svg>
    ),
  },
]

/* ── Floating Particles SVG ───────────────────────────────────────────── */

const FloatingParticles: React.FC<{ count?: number; color?: string }> = ({
  count = 18,
  color = '#1E7A8C',
}) => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const circles = svg.querySelectorAll('circle')
    circles.forEach((c) => {
      gsap.to(c, {
        y: `random(-40, 40)`,
        x: `random(-30, 30)`,
        opacity: `random(0.15, 0.5)`,
        duration: `random(3, 6)`,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: `random(0, 3)`,
      })
    })
    return () => {
      circles.forEach((c) => gsap.killTweensOf(c))
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <circle
          key={i}
          cx={`${(i * 37 + 13) % 100}%`}
          cy={`${(i * 53 + 7) % 100}%`}
          r={Math.random() * 2.5 + 1}
          fill={color}
          opacity={0.2}
        />
      ))}
    </svg>
  )
}

/* ── Heartbeat / Health Wave SVG ──────────────────────────────────────── */

const HealthWave: React.FC = () => {
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const el = pathRef.current
    if (!el) return
    const length = el.getTotalLength()
    gsap.set(el, { strokeDasharray: length, strokeDashoffset: length })
    gsap.to(el, {
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    })
    // Pulsing glow
    gsap.to(el, {
      opacity: 0.5,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 2,
    })
    return () => {
      gsap.killTweensOf(el)
    }
  }, [])

  return (
    <svg
      viewBox="0 0 600 120"
      className="w-full max-w-2xl mx-auto"
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 0 8px rgba(30,122,140,0.3))' }}
    >
      <path
        ref={pathRef}
        d="M0 60 L120 60 L150 60 L170 20 L190 100 L210 10 L230 90 L250 60 L280 60 L600 60"
        fill="none"
        stroke="url(#healthGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1E7A8C" />
          <stop offset="50%" stopColor="#9FFFCB" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/* ── Wave Transition SVG ──────────────────────────────────────────────── */

const WaveTransition: React.FC<{ flip?: boolean; color?: string }> = ({
  flip = false,
  color = '#022B3B',
}) => (
  <div className={`relative w-full h-16 md:h-24 ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
      <path
        d="M0 96 C360 0, 1080 0, 1440 96 L1440 96 L0 96 Z"
        fill={color}
      />
    </svg>
  </div>
)

/* ── Component ────────────────────────────────────────────────────────── */

const WellnessContentPage: React.FC = () => {
  return (
    <main className="pt-24">
      <SEOHead
        title="Wellness Content & Nutrition"
        description="Access expert-curated nutrition guides, fitness routines, and wellness content designed specifically for travellers. Fuel better, move smarter, recover faster."
        canonicalPath="/wellness-content-nutrition"
      />
      {/* ━━ Hero ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white pt-24 py-16 sm:py-28 md:py-40 relative overflow-hidden">
        <FloatingParticles count={14} color="#1E7A8C" />
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]" preserveAspectRatio="none">
            <defs>
              <pattern id="wc-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#022B3B" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wc-grid)" />
          </svg>
          <div
            className="absolute bottom-0 left-1/4 w-[600px] h-[300px] rounded-full blur-3xl opacity-[0.06]"
            style={{ background: 'radial-gradient(ellipse, #1E7A8C 0%, transparent 70%)' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div>
              <AnimatedSection>
                <Badge className="mb-8">Wellness Content</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h1
                  className="font-serif font-light text-black leading-[1.05] mb-8"
                  style={{ fontSize: 'clamp(2.2rem, 4.5vw, 5rem)', letterSpacing: '-0.03em' }}
                >
                  Support well-being from
                  <br />
                  every <em className="italic text-teal">angle</em>
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p className="font-sans font-light text-black/70 max-w-lg leading-[1.7] text-lg mb-10">
                  From nutrition guides to mindfulness exercises, deliver a complete well-being
                  library that keeps your travellers healthy and engaged — wherever they are.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" size="lg" to="/contact-us">
                    Try for Free
                  </Button>
                  <Button variant="outline" size="md" to="/why-trvlwell">
                    Learn More
                  </Button>
                </div>
              </AnimatedSection>
            </div>

            {/* Hero Image */}
            <AnimatedSection delay={200} direction="right">
              <div className="relative rounded-2xl overflow-hidden shadow-card group">
                <img
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop&q=80"
                  alt="Healthy food spread"
                  className="w-full h-[340px] sm:h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute inset-0 bg-teal/10 mix-blend-multiply" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ━━ Health Wave Animation ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10">
          <AnimatedSection className="text-center mb-6">
            <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-teal">
              Holistic Health Tracking
            </p>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <HealthWave />
          </AnimatedSection>
        </div>
      </section>

      {/* ━━ Features 2x2 Grid ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 relative overflow-hidden">
        <FloatingParticles count={10} color="#9FFFCB" />
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.04]"
            style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-black/70">
              Powered by Priority Pass
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {features.map((feat, i) => (
              <AnimatedSection key={feat.title} delay={i * 100}>
                <div className="group h-full bg-white border border-black/6 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-card hover:shadow-card-hover"
                  style={{ transition: 'box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  {/* Top accent line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                    style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }}
                  />
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
                    style={{
                      background: 'radial-gradient(ellipse at 30% 20%, rgba(30,122,140,0.04) 0%, transparent 60%)',
                      transition: 'opacity 0.5s ease',
                    }}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-12 h-12 mb-6 flex-shrink-0 text-teal">
                      {feat.icon}
                    </div>
                    <h3
                      className="font-serif font-medium text-black text-xl md:text-2xl mb-4 group-hover:text-teal"
                      style={{ transition: 'color 0.3s ease' }}
                    >
                      {feat.title}
                    </h3>
                    <p className="font-sans font-light text-black/70 leading-[1.7] text-sm md:text-[0.95rem]">
                      {feat.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Fitness Image Break ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-8 sm:py-16 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10">
          <AnimatedSection>
            <div className="relative rounded-2xl overflow-hidden shadow-card">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop&q=80"
                alt="Fitness and wellness"
                className="w-full h-[280px] sm:h-[360px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute inset-0 bg-teal/10 mix-blend-multiply" />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ━━ Dark Gradient Banner ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        className="pt-0 pb-0 relative overflow-hidden"
        style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}
      >
        {/* Top wave (white into gradient) */}
        <div className="relative w-full" aria-hidden="true">
          <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="w-full h-16 md:h-24 block">
            <path d="M0 0 C360 96, 1080 96, 1440 0 L1440 0 L0 0 Z" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="py-16 sm:py-28">
        <FloatingParticles count={12} color="#9FFFCB" />
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
            <defs>
              <pattern id="wc-banner-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="12" cy="12" r="1" fill="#9FFFCB" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wc-banner-dots)" />
          </svg>
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.08]"
            style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }}
          />
        </div>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 relative z-10 text-center">
          <AnimatedSection>
            <h2
              className="font-serif font-light text-white leading-tight mb-10"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', letterSpacing: '-0.03em' }}
            >
              Personalise your travellers' experience with AI-powered wellness content recommendations
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <Button variant="light" size="lg" to="/why-trvlwell">
              Learn More
            </Button>
          </AnimatedSection>
        </div>
        </div>
        {/* Bottom wave (gradient into white) */}
        <div className="relative w-full" aria-hidden="true">
          <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="w-full h-16 md:h-24 block">
            <path d="M0 96 C360 0, 1080 0, 1440 96 L1440 96 L0 96 Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* ━━ CTA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 text-center relative overflow-hidden">
        <FloatingParticles count={8} color="#1E7A8C" />
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <AnimatedSection>
            <h2
              className="font-serif font-light text-black leading-tight mb-6"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', letterSpacing: '-0.03em' }}
            >
              Want to learn <em className="italic text-teal">more</em>?
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <p className="font-sans font-light text-black/70 mb-12 max-w-lg mx-auto leading-[1.7]">
              Connect with the TrvlWell team
            </p>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <Button variant="primary" size="lg" to="/contact-us">
              Get in Touch
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}

export default WellnessContentPage
