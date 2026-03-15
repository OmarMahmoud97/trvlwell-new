import React, { useEffect, useRef } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Badge, LightBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Floating Particles ───────────────────────────────────────────────── */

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

/* ── Animated Concentric Rings (AI Visualization) ─────────────────────── */

const AIRings: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const rings = svg.querySelectorAll('.ai-ring')
    rings.forEach((ring, i) => {
      gsap.to(ring, {
        rotation: i % 2 === 0 ? 360 : -360,
        transformOrigin: '50% 50%',
        duration: 20 + i * 8,
        repeat: -1,
        ease: 'none',
      })
    })

    const pulses = svg.querySelectorAll('.ai-pulse')
    pulses.forEach((pulse, i) => {
      gsap.to(pulse, {
        scale: 1.3,
        opacity: 0,
        transformOrigin: '50% 50%',
        duration: 2.5,
        repeat: -1,
        ease: 'power1.out',
        delay: i * 0.8,
      })
    })
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 300 300"
      className="w-full max-w-xs mx-auto"
      aria-hidden="true"
    >
      {/* Background glow */}
      <circle cx="150" cy="150" r="140" fill="url(#aiGlow)" opacity="0.12" />

      {/* Concentric rings */}
      <circle
        className="ai-ring"
        cx="150"
        cy="150"
        r="120"
        fill="none"
        stroke="#1E7A8C"
        strokeWidth="0.6"
        strokeDasharray="8 12"
        opacity="0.3"
      />
      <circle
        className="ai-ring"
        cx="150"
        cy="150"
        r="95"
        fill="none"
        stroke="#9FFFCB"
        strokeWidth="0.8"
        strokeDasharray="4 8"
        opacity="0.4"
      />
      <circle
        className="ai-ring"
        cx="150"
        cy="150"
        r="70"
        fill="none"
        stroke="#1E7A8C"
        strokeWidth="1"
        strokeDasharray="6 6"
        opacity="0.5"
      />
      <circle
        className="ai-ring"
        cx="150"
        cy="150"
        r="45"
        fill="none"
        stroke="#9FFFCB"
        strokeWidth="0.6"
        opacity="0.3"
      />

      {/* Pulse rings from center */}
      <circle className="ai-pulse" cx="150" cy="150" r="20" fill="none" stroke="#9FFFCB" strokeWidth="1" opacity="0.5" />
      <circle className="ai-pulse" cx="150" cy="150" r="20" fill="none" stroke="#1E7A8C" strokeWidth="1" opacity="0.5" />
      <circle className="ai-pulse" cx="150" cy="150" r="20" fill="none" stroke="#9FFFCB" strokeWidth="1" opacity="0.5" />

      {/* Center core */}
      <circle cx="150" cy="150" r="12" fill="#1E7A8C" opacity="0.8" />
      <circle cx="150" cy="150" r="6" fill="#9FFFCB" opacity="0.9" />

      {/* Node dots on rings */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <g key={i}>
            <circle
              cx={150 + 95 * Math.cos(rad)}
              cy={150 + 95 * Math.sin(rad)}
              r="3"
              fill="#9FFFCB"
              opacity="0.6"
            />
            <circle
              cx={150 + 70 * Math.cos(rad + 0.5)}
              cy={150 + 70 * Math.sin(rad + 0.5)}
              r="2"
              fill="#1E7A8C"
              opacity="0.5"
            />
          </g>
        )
      })}

      <defs>
        <radialGradient id="aiGlow">
          <stop offset="0%" stopColor="#9FFFCB" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/* ── Neural Network Node Animation ────────────────────────────────────── */

const NeuralNetwork: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const nodes = svg.querySelectorAll('.nn-node')
    nodes.forEach((node, i) => {
      gsap.to(node, {
        scale: 1.4,
        opacity: 0.9,
        transformOrigin: '50% 50%',
        duration: 1.5 + Math.random(),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
    })

    const lines = svg.querySelectorAll('.nn-line')
    lines.forEach((line, i) => {
      gsap.to(line, {
        opacity: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2,
      })
    })
  }, [])

  // Create a simple layered network
  const layers = [
    [{ x: 60, y: 80 }, { x: 60, y: 160 }, { x: 60, y: 240 }],
    [{ x: 180, y: 60 }, { x: 180, y: 130 }, { x: 180, y: 200 }, { x: 180, y: 270 }],
    [{ x: 300, y: 100 }, { x: 300, y: 200 }],
    [{ x: 420, y: 150 }],
  ]

  const connections: Array<{ x1: number; y1: number; x2: number; y2: number }> = []
  for (let l = 0; l < layers.length - 1; l++) {
    for (const from of layers[l]) {
      for (const to of layers[l + 1]) {
        connections.push({ x1: from.x, y1: from.y, x2: to.x, y2: to.y })
      }
    }
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 480 320"
      className="w-full max-w-lg mx-auto"
      aria-hidden="true"
    >
      {/* Connection lines */}
      {connections.map((c, i) => (
        <line
          key={`line-${i}`}
          className="nn-line"
          x1={c.x1}
          y1={c.y1}
          x2={c.x2}
          y2={c.y2}
          stroke="#1E7A8C"
          strokeWidth="0.5"
          opacity="0.15"
        />
      ))}
      {/* Nodes */}
      {layers.flat().map((node, i) => (
        <g key={`node-${i}`}>
          <circle
            className="nn-node"
            cx={node.x}
            cy={node.y}
            r="6"
            fill="#1E7A8C"
            opacity="0.4"
          />
          <circle cx={node.x} cy={node.y} r="3" fill="#9FFFCB" opacity="0.7" />
        </g>
      ))}
    </svg>
  )
}

/* ── Animated Dot Grid Background ─────────────────────────────────────── */

const DotGrid: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const dots = svg.querySelectorAll('.grid-dot')
    dots.forEach((dot, i) => {
      gsap.to(dot, {
        opacity: 0.4,
        r: 2.5,
        duration: 2 + Math.random() * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 3,
      })
    })
  }, [])

  const cols = 20
  const rows = 12
  const spacing = 40

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      {Array.from({ length: rows }).map((_, row) =>
        Array.from({ length: cols }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            className="grid-dot"
            cx={col * spacing + 20}
            cy={row * spacing + 20}
            r="1.5"
            fill="#1E7A8C"
            opacity="0.1"
          />
        ))
      )}
    </svg>
  )
}

/* ── Feature card data ────────────────────────────────────────────────── */

const features = [
  {
    title: 'Your wellness companion',
    description:
      'Get personalised tips for your destination — meal suggestions, exercise routines, and wellness activities tailored to your trip.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path
          d="M24 4C12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20S35.05 4 24 4z"
          stroke="#1E7A8C"
          strokeWidth="1.2"
        />
        <path
          d="M24 14c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10-4.48-10-10-10z"
          stroke="#1E7A8C"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <path
          d="M24 18v6l4 4"
          stroke="#1E7A8C"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="2" fill="#9FFFCB" opacity="0.6" />
        <circle cx="24" cy="24" r="6" fill="none" stroke="#9FFFCB" strokeWidth="0.5" opacity="0.3">
          <animate attributeName="r" values="6;10;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
  {
    title: 'Chat with Omira',
    description:
      'Ask our AI anything about travel wellness. Available 24/7 to answer questions and provide real-time guidance.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect
          x="6"
          y="10"
          width="36"
          height="24"
          rx="4"
          stroke="#1E7A8C"
          strokeWidth="1.2"
        />
        <path
          d="M18 38l-4-4h-2M30 38l4-4h2"
          stroke="#1E7A8C"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="22" r="1.5" fill="#9FFFCB" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="24" cy="22" r="1.5" fill="#9FFFCB" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" begin="0.3s" repeatCount="indefinite" />
        </circle>
        <circle cx="31" cy="22" r="1.5" fill="#9FFFCB" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" begin="0.6s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
  {
    title: 'Curated suggestions',
    description:
      'Receive context-aware wellness recommendations that dynamically adjust based on your travel itinerary, timezone, and personal preferences.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="#1E7A8C" strokeWidth="1.2" />
        <path
          d="M24 6v4M24 38v4M6 24h4M38 24h4"
          stroke="#1E7A8C"
          strokeWidth="1"
          opacity="0.3"
        />
        <path
          d="M24 14l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6l2-6z"
          stroke="#1E7A8C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="8" fill="none" stroke="#9FFFCB" strokeWidth="0.5" opacity="0.3">
          <animate attributeName="r" values="8;14;8" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0;0.3" dur="4s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
  {
    title: '24/7 support',
    description:
      'Round-the-clock AI-powered support for all stages of your journey — before, during, and after travel.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="#1E7A8C" strokeWidth="1.2" />
        <circle
          cx="24"
          cy="24"
          r="13"
          stroke="#1E7A8C"
          strokeWidth="0.8"
          strokeDasharray="3 5"
          opacity="0.3"
        />
        <path
          d="M24 12v12l8 5"
          stroke="#1E7A8C"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="2.5" fill="#9FFFCB" opacity="0.5" />
        <circle cx="24" cy="24" r="6" fill="none" stroke="#9FFFCB" strokeWidth="0.5" opacity="0.3">
          <animate attributeName="r" values="6;10;6" dur="3.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0;0.3" dur="3.5s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
  },
]

/* ── Main Component ───────────────────────────────────────────────────── */

const AICompanionPage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null)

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
  }, [])

  return (
    <main className="pt-24">
      <SEOHead
        title="AI Travel Companion"
        description="Your AI-powered wellness companion for travel. Get personalised recommendations for nutrition, fitness, and recovery tailored to your itinerary and health goals."
        canonicalPath="/ai-travel-companion"
      />
      {/* ━━ Hero ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        ref={heroRef}
        className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden"
      >
        <FloatingParticles count={18} color="#1E7A8C" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — copy */}
            <div>
              <AnimatedSection>
                <Badge className="mb-8">AI Companion</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h1
                  className="font-serif font-light text-black leading-[1.05] mb-8"
                  style={{ fontSize: 'clamp(2.2rem, 4.5vw, 5rem)', letterSpacing: '-0.03em' }}
                >
                  Travel smart and feel
                  <br />
                  better with an{' '}
                  <em className="italic" style={{ color: '#1E7A8C' }}>
                    AI Companion
                  </em>
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p
                  className="font-sans font-light text-black/70 max-w-lg text-lg mb-10"
                  style={{ lineHeight: '1.7' }}
                >
                  Meet Omira — your AI-powered wellness companion that provides personalised
                  recommendations, curated suggestions, and 24/7 support throughout every
                  journey.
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

            {/* Right — AI visualization + image */}
            <AnimatedSection delay={400} direction="right" className="hidden lg:block">
              <div className="relative">
                {/* AI Rings behind the image */}
                <div className="absolute inset-0 flex items-center justify-center opacity-40 scale-125">
                  <AIRings />
                </div>
                {/* Image card */}
                <div className="relative w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop&q=80"
                    alt="AI-themed abstract visualization"
                    className="hero-img w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div
                    className="absolute inset-0 mix-blend-multiply"
                    style={{ backgroundColor: 'rgba(30, 122, 140, 0.1)' }}
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ━━ Features 2x2 Grid ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 relative overflow-hidden">
        <FloatingParticles count={12} color="#9FFFCB" />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-black/70">
              Powered by Priority Pass
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 100}>
                <div
                  className="bg-white rounded-2xl p-6 sm:p-8 h-full group relative overflow-hidden"
                  style={{
                    border: '1px solid rgba(30, 122, 140, 0.08)',
                    transition:
                      'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.5s cubic-bezier(0.34,1.56,0.64,1)',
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
                  {/* Icon */}
                  <div className="w-12 h-12 mb-6" style={{ color: '#1E7A8C' }}>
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

      {/* ━━ Wave ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-24 block"
          aria-hidden="true"
        >
          <path d="M0 0v56C240 16 480 96 720 56C960 16 1200 96 1440 56V0H0Z" fill="#FFFFFF" />
          <path d="M0 96V40C360 0 720 80 1080 40C1260 20 1380 36 1440 40V96H0Z" fill="#FFFFFF" />
        </svg>
      </div>

      {/* ━━ Interactive Section with Dot Grid + Neural Network ━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 relative overflow-hidden">
        <DotGrid />
        <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — Neural Network animation */}
            <AnimatedSection direction="left">
              <NeuralNetwork />
            </AnimatedSection>

            {/* Right — copy */}
            <div>
              <AnimatedSection>
                <Badge className="mb-6">Intelligent Design</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h2
                  className="font-serif font-light text-black leading-tight mb-6"
                  style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', letterSpacing: '-0.02em' }}
                >
                  Omira learns and adapts to your travellers' unique needs
                </h2>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p
                  className="font-sans font-light text-black/70 mb-8"
                  style={{ lineHeight: '1.7' }}
                >
                  Powered by advanced AI, Omira analyses travel patterns, health data, and
                  real-time conditions to deliver hyper-personalised wellness guidance that
                  evolves with every trip.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <Button variant="outline" size="md" to="/why-trvlwell">
                  See How It Works
                </Button>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* ━━ Dark Gradient CTA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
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
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.08] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="max-w-3xl mx-auto px-5 sm:px-6 md:px-10 text-center relative z-10">
          <AnimatedSection>
            <LightBadge className="mb-8">The Future of Travel Wellness</LightBadge>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2
              className="font-serif font-light text-white leading-tight mb-10"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', letterSpacing: '-0.02em' }}
            >
              Empower your travellers' health and well-being from any destination
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <Button variant="light" size="lg" to="/why-trvlwell">
              Learn More
            </Button>
          </AnimatedSection>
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
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', letterSpacing: '-0.03em' }}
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

export default AICompanionPage
