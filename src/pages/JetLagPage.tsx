import React, { useEffect, useRef } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Badge, LightBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Floating Particles Component ─────────────────────────────────────── */

const FloatingParticles: React.FC<{ count?: number; color?: string }> = ({
  count = 20,
  color = '#1E7A8C',
}) => {
  const containerRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = containerRef.current
    if (!svg) return
    const circles = svg.querySelectorAll('circle')
    circles.forEach((circle) => {
      gsap.to(circle, {
        y: `random(-40, 40)`,
        x: `random(-30, 30)`,
        duration: `random(4, 8)`,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: `random(0, 3)`,
      })
    })
  }, [])

  return (
    <svg
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <circle
          key={i}
          cx={`${Math.random() * 100}%`}
          cy={`${Math.random() * 100}%`}
          r={Math.random() * 3 + 1}
          fill={color}
          opacity={Math.random() * 0.15 + 0.05}
        />
      ))}
    </svg>
  )
}

/* ── Wave Transition Component ────────────────────────────────────────── */

const WaveTransition: React.FC<{ flip?: boolean; fromColor?: string; toColor?: string }> = ({
  flip = false,
  fromColor = '#FFFFFF',
  toColor = '#FFFFFF',
}) => (
  <div className={`relative w-full h-16 sm:h-24 ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
    <svg
      viewBox="0 0 1440 96"
      fill="none"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full"
    >
      <path
        d="M0 96V40C240 80 480 0 720 40C960 80 1200 0 1440 40V96H0Z"
        fill={toColor}
      />
      <path
        d="M0 96V56C360 96 720 16 1080 56C1260 76 1380 60 1440 56V96H0Z"
        fill={toColor}
        opacity="0.5"
      />
    </svg>
  </div>
)

/* ── Animated Circadian Clock SVG ─────────────────────────────────────── */

const CircadianClock: React.FC = () => {
  const clockRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = clockRef.current
    if (!svg) return

    const hand = svg.querySelector('.clock-hand')
    const outerRing = svg.querySelector('.outer-ring')
    const pulseCircle = svg.querySelector('.pulse-circle')

    if (hand) {
      gsap.to(hand, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 12,
        repeat: -1,
        ease: 'none',
      })
    }

    if (outerRing) {
      gsap.to(outerRing, {
        rotation: -360,
        transformOrigin: '50% 50%',
        duration: 30,
        repeat: -1,
        ease: 'none',
      })
    }

    if (pulseCircle) {
      gsap.to(pulseCircle, {
        scale: 1.15,
        opacity: 0.3,
        transformOrigin: '50% 50%',
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }
  }, [])

  return (
    <svg
      ref={clockRef}
      viewBox="0 0 200 200"
      className="w-full max-w-sm mx-auto"
      aria-hidden="true"
    >
      {/* Background glow */}
      <circle cx="100" cy="100" r="95" fill="url(#clockGlow)" opacity="0.15" />

      {/* Outer dashed ring */}
      <circle
        className="outer-ring"
        cx="100"
        cy="100"
        r="90"
        fill="none"
        stroke="#1E7A8C"
        strokeWidth="0.8"
        strokeDasharray="6 8"
        opacity="0.4"
      />

      {/* Main ring */}
      <circle
        cx="100"
        cy="100"
        r="75"
        fill="none"
        stroke="#1E7A8C"
        strokeWidth="1.5"
        opacity="0.6"
      />

      {/* Inner ring */}
      <circle
        cx="100"
        cy="100"
        r="55"
        fill="none"
        stroke="#9FFFCB"
        strokeWidth="0.8"
        opacity="0.4"
      />

      {/* Hour markers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x1 = 100 + 70 * Math.cos(angle)
        const y1 = 100 + 70 * Math.sin(angle)
        const x2 = 100 + 75 * Math.cos(angle)
        const y2 = 100 + 75 * Math.sin(angle)
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#1E7A8C"
            strokeWidth={i % 3 === 0 ? '2' : '1'}
            opacity={i % 3 === 0 ? '0.8' : '0.4'}
          />
        )
      })}

      {/* Circadian wave */}
      <path
        d="M25 100 C50 60, 75 140, 100 100 C125 60, 150 140, 175 100"
        fill="none"
        stroke="#9FFFCB"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* Clock hand */}
      <g className="clock-hand">
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="35"
          stroke="#1E7A8C"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="100" cy="35" r="3" fill="#9FFFCB" />
      </g>

      {/* Center dot */}
      <circle cx="100" cy="100" r="4" fill="#1E7A8C" />
      <circle className="pulse-circle" cx="100" cy="100" r="12" fill="#1E7A8C" opacity="0.15" />

      {/* Day/night labels */}
      <text x="100" y="20" textAnchor="middle" fill="#1E7A8C" fontSize="7" fontFamily="sans-serif" opacity="0.6">DAY</text>
      <text x="100" y="190" textAnchor="middle" fill="#1E7A8C" fontSize="7" fontFamily="sans-serif" opacity="0.6">NIGHT</text>

      <defs>
        <radialGradient id="clockGlow">
          <stop offset="0%" stopColor="#1E7A8C" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/* ── Feature cards data ───────────────────────────────────────────────── */

const features = [
  {
    title: 'Realign your rhythm',
    description:
      'Plan your sleep and wake cycles before, during, and after travel. Our algorithm adjusts to your chronotype and destination timezone.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="#1E7A8C" strokeWidth="1.2" />
        <path d="M24 6a18 18 0 010 36c0-9.94 8.06-18 18-18" stroke="#1E7A8C" strokeWidth="1.2" />
        <circle cx="18" cy="18" r="1.5" fill="#9FFFCB" opacity="0.7" />
        <circle cx="14" cy="24" r="1" fill="#9FFFCB" opacity="0.5" />
        <circle cx="24" cy="24" r="3" fill="none" stroke="#9FFFCB" strokeWidth="0.8" opacity="0.4">
          <animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
  {
    title: 'Optimise for deep sleep',
    description:
      'Receive guidance on melatonin timing, caffeine cutoffs, and light exposure to maximise restorative sleep during travel.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
        <circle cx="24" cy="24" r="10" stroke="#1E7A8C" strokeWidth="1.2" />
        <path
          d="M24 4v6M24 38v6M4 24h6M38 24h6M10.1 10.1l4.24 4.24M33.66 33.66l4.24 4.24M10.1 37.9l4.24-4.24M33.66 14.34l4.24-4.24"
          stroke="#1E7A8C"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="5" fill="none" stroke="#9FFFCB" strokeWidth="0.6" opacity="0.4">
          <animate attributeName="r" values="5;8;5" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0.1;0.4" dur="4s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
  {
    title: 'Get timely alerts',
    description:
      'Smart notifications remind you when to sleep, eat, and get light exposure — all personalised to your specific itinerary.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
        <path
          d="M24 6a14 14 0 0114 14v8l4 4H6l4-4v-8A14 14 0 0124 6z"
          stroke="#1E7A8C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M18 36a6 6 0 0012 0" stroke="#1E7A8C" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="24" cy="10" r="1.5" fill="#9FFFCB" opacity="0.7" />
        <circle cx="24" cy="2" r="2" fill="none" stroke="#9FFFCB" strokeWidth="0.6" opacity="0.4">
          <animate attributeName="r" values="2;4;2" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
]

/* ── Main Component ───────────────────────────────────────────────────── */

const JetLagPage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null)
  const quoteRef = useRef<HTMLElement>(null)

  useEffect(() => {
    // Parallax on hero image
    const heroImg = heroRef.current?.querySelector('.hero-img') as HTMLElement | null
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }

    // Quote section stagger
    if (quoteRef.current) {
      const words = quoteRef.current.querySelectorAll('.quote-word')
      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          scrollTrigger: {
            trigger: quoteRef.current,
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
          },
        }
      )
    }
  }, [])

  const quoteText =
    'Evidence-based protocols to beat jet lag, backed by sleep science and circadian research'
  const quoteWords = quoteText.split(' ')

  return (
    <main className="pt-24">
      <SEOHead
        title="Jet Lag Management"
        description="Beat jet lag with science-backed protocols. TrvlWell uses circadian rhythm research to create personalised light, sleep, and meal timing plans for every trip."
        canonicalPath="/jet-lag"
      />
      {/* ━━ Hero ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        ref={heroRef}
        className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden"
      >
        <FloatingParticles count={15} color="#1E7A8C" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            {/* Left — copy */}
            <div>
              <AnimatedSection>
                <Badge className="mb-8">Jet Lag Management</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h1
                  className="font-serif font-light text-black leading-[1.05] mb-8"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}
                >
                  Conquer{' '}
                  <em className="italic" style={{ color: '#1E7A8C' }}>
                    jet lag
                  </em>{' '}
                  with ease
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p
                  className="font-sans font-light text-black/70 max-w-lg text-lg mb-10"
                  style={{ lineHeight: '1.7' }}
                >
                  Help your travellers arrive feeling refreshed. Our science-backed jet lag
                  programme uses personalised sleep schedules, light exposure guidance, and
                  nutrition timing to reset the body clock.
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
            {/* Right — image */}
            <AnimatedSection delay={400} direction="right" className="hidden md:block">
              <div className="relative w-full max-w-md ml-auto rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=600&h=400&fit=crop&q=80"
                  alt="Airplane window view over clouds"
                  className="hero-img w-full h-auto object-cover"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div
                  className="absolute inset-0 mix-blend-multiply"
                  style={{ backgroundColor: 'rgba(30, 122, 140, 0.1)' }}
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ━━ Wave ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <WaveTransition fromColor="#FFFFFF" toColor="#FFFFFF" />

      {/* ━━ Features grid ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 relative overflow-hidden">
        <FloatingParticles count={10} color="#9FFFCB" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <p className="font-sans text-sm font-light text-black/70 tracking-wide">
              Powered by Priority Pass
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 150}>
                <div
                  className="bg-white rounded-2xl p-6 sm:p-8 h-full group relative overflow-hidden"
                  style={{
                    border: '1px solid rgba(30, 122, 140, 0.08)',
                    transition: 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.5s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 16px 48px rgba(30,122,140,0.12), 0 4px 12px rgba(30,122,140,0.06)'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = ''
                    e.currentTarget.style.transform = ''
                  }}
                >
                  {/* Gradient accent line at top */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                    style={{
                      background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)',
                    }}
                  />
                  <div className="mb-6" style={{ color: '#1E7A8C' }}>
                    {feature.icon}
                  </div>
                  <h3 className="font-serif font-medium text-black text-xl mb-4">
                    {feature.title}
                  </h3>
                  <p
                    className="font-sans font-light text-black/70 text-sm"
                    style={{ lineHeight: '1.7' }}
                  >
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Circadian Clock + Quote (Dark Section) ━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        ref={quoteRef}
        className="relative overflow-hidden pt-0 pb-0"
        style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}
      >
        {/* Top wave (white into gradient) */}
        <div className="relative w-full" aria-hidden="true">
          <svg viewBox="0 0 1440 96" fill="none" preserveAspectRatio="none" className="w-full h-16 sm:h-24 block">
            <path d="M0 0v56C240 16 480 96 720 56C960 16 1200 96 1440 56V0H0Z" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="py-16 sm:py-28">
        <FloatingParticles count={25} color="#9FFFCB" />
        {/* Subtle radial glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.08] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — animated circadian clock */}
            <AnimatedSection direction="left">
              <CircadianClock />
            </AnimatedSection>

            {/* Right — quote */}
            <div>
              <AnimatedSection>
                <LightBadge className="mb-8">Sleep Science</LightBadge>
              </AnimatedSection>
              <h2
                className="font-serif font-light text-white leading-tight mb-8"
                style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', letterSpacing: '-0.02em' }}
              >
                {quoteWords.map((word, i) => (
                  <span key={i} className="quote-word inline-block mr-[0.3em]">
                    {word}
                  </span>
                ))}
              </h2>
              <AnimatedSection delay={200}>
                <Button variant="light" size="lg" to="/why-trvlwell">
                  Learn More
                </Button>
              </AnimatedSection>
            </div>
          </div>
        </div>
        </div>
        {/* Bottom wave (gradient into white) */}
        <div className="relative w-full" aria-hidden="true">
          <svg viewBox="0 0 1440 96" fill="none" preserveAspectRatio="none" className="w-full h-16 sm:h-24 block">
            <path d="M0 96V40C240 80 480 0 720 40C960 80 1200 0 1440 40V96H0Z" fill="#FFFFFF" />
          </svg>
        </div>
      </section>

      {/* ━━ CTA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 text-center relative overflow-hidden">
        <FloatingParticles count={10} color="#1E7A8C" />
        <div className="max-w-3xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection>
            <h2
              className="font-serif font-light text-black leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}
            >
              Want to learn{' '}
              <em className="italic" style={{ color: '#1E7A8C' }}>
                more
              </em>
              ?
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <p
              className="font-sans font-light text-black/70 mb-10"
              style={{ lineHeight: '1.7' }}
            >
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

export default JetLagPage
