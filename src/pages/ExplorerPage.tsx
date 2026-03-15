import React, { useRef, useEffect } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Badge, LightBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Data ─────────────────────────────────────────────────────────────── */

const features = [
  {
    title: 'Discover Wellness',
    description: 'Find curated wellness experiences at your destination — from local spas to fitness classes.',
    accent: '#1E7A8C',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 6v36M6 24h36" stroke="currentColor" strokeWidth="1" opacity="0.3" />
        <ellipse cx="24" cy="24" rx="10" ry="18" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="24" cy="24" r="3" fill="currentColor" opacity="0.2" />
      </svg>
    ),
  },
  {
    title: 'Book a Trip',
    description: 'Reserve wellness activities and experiences directly through the app.',
    accent: '#9FFFCB',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="8" y="8" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 18h32" stroke="currentColor" strokeWidth="1.2" />
        <path d="M16 4v8M32 4v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <rect x="14" y="24" width="6" height="6" rx="1" fill="currentColor" opacity="0.15" />
        <rect x="24" y="24" width="6" height="6" rx="1" fill="currentColor" opacity="0.15" />
      </svg>
    ),
  },
  {
    title: 'Rewarded',
    description: 'Earn rewards for engaging with wellness content and completing activities.',
    accent: '#1E7A8C',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M24 4l5.5 11.2L42 17l-9 8.8L35.1 38 24 32.2 12.9 38 15 25.8 6 17l12.5-1.8L24 4z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M24 14l2.5 5 5.5.8-4 3.9 1 5.5L24 26.5l-5 2.7 1-5.5-4-3.9 5.5-.8L24 14z" fill="currentColor" opacity="0.1" />
      </svg>
    ),
  },
  {
    title: 'Manage Your Health',
    description: 'Track your wellness journey with personalised insights and recommendations.',
    accent: '#9FFFCB',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M24 42s-16-8.4-16-20a10 10 0 0116-8 10 10 0 0116 8c0 11.6-16 20-16 20z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M16 24h6l2-4 4 8 2-4h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      </svg>
    ),
  },
]

const benefits = [
  {
    title: 'Increased Engagement',
    description: 'Drive meaningful interaction with your wellness programme through gamified experiences and reward systems.',
    stat: '3.2x',
  },
  {
    title: 'Differentiated Offering',
    description: 'Stand out in a crowded market by offering unique, location-aware wellness experiences.',
    stat: '78%',
  },
  {
    title: 'Data Insights',
    description: 'Gain valuable insights into traveller wellness preferences and behaviour.',
    stat: '64%',
  },
]

/* ── Animated Wave SVG ─────────────────────────────────────────────────── */

const WaveAnimation: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return
    const paths = svgRef.current.querySelectorAll('.wave-path')
    paths.forEach((path, i) => {
      gsap.to(path, {
        attr: { d: i === 0
          ? 'M0 40 Q150 10 300 40 Q450 70 600 40 Q750 10 900 40 Q1050 70 1200 40 V120 H0 Z'
          : 'M0 50 Q150 80 300 50 Q450 20 600 50 Q750 80 900 50 Q1050 20 1200 50 V120 H0 Z'
        },
        duration: 3 + i,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    })
  }, [])

  return (
    <svg ref={svgRef} viewBox="0 0 1200 120" className="w-full h-24 md:h-32" preserveAspectRatio="none" aria-hidden="true">
      <path className="wave-path" d="M0 50 Q150 20 300 50 Q450 80 600 50 Q750 20 900 50 Q1050 80 1200 50 V120 H0 Z" fill="rgba(30,122,140,0.06)" />
      <path className="wave-path" d="M0 60 Q150 90 300 60 Q450 30 600 60 Q750 90 900 60 Q1050 30 1200 60 V120 H0 Z" fill="rgba(159,255,203,0.04)" />
    </svg>
  )
}

/* ── Floating Particles ────────────────────────────────────────────────── */

const FloatingParticles: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return
    const dots = containerRef.current.querySelectorAll('.particle')
    dots.forEach((dot, i) => {
      gsap.to(dot, {
        y: `random(-30, 30)`,
        x: `random(-20, 20)`,
        duration: 3 + i * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
    })
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {[
        { top: '15%', left: '10%', size: 6, color: '#1E7A8C', opacity: 0.3 },
        { top: '25%', right: '15%', size: 4, color: '#9FFFCB', opacity: 0.4 },
        { top: '60%', left: '5%', size: 5, color: '#1E7A8C', opacity: 0.2 },
        { top: '70%', right: '8%', size: 8, color: '#9FFFCB', opacity: 0.15 },
        { top: '40%', left: '80%', size: 3, color: '#1E7A8C', opacity: 0.35 },
        { top: '85%', left: '30%', size: 5, color: '#9FFFCB', opacity: 0.2 },
      ].map((p, i) => (
        <div
          key={i}
          className="particle absolute rounded-full"
          style={{
            top: p.top, left: p.left, right: (p as any).right,
            width: p.size, height: p.size,
            background: p.color, opacity: p.opacity,
          }}
        />
      ))}
    </div>
  )
}

/* ── Main Component ───────────────────────────────────────────────────── */

const ExplorerPage: React.FC = () => {
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!statsRef.current) return
    const ctx = gsap.context(() => {
      const items = statsRef.current!.querySelectorAll('.benefit-card')
      gsap.set(items, { opacity: 0, y: 40, scale: 0.95 })
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          gsap.to(items, { opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out' })
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <main className="pt-24">
      <SEOHead
        title="Explorer"
        description="Discover curated wellness experiences at your destination. Find local spas, fitness classes, and healthy dining with TrvlWell Explorer."
        canonicalPath="/explorer"
      />
      {/* ━━ Hero ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden">
        <FloatingParticles />
        {/* Gradient mesh background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-[0.07]"
            style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)', transform: 'translate(20%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)', transform: 'translate(-20%, 30%)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div>
              <AnimatedSection>
                <Badge className="mb-8">Explorer</Badge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h1
                  className="font-serif font-light text-black leading-[1.05] mb-8"
                  style={{ fontSize: 'clamp(2.2rem, 4.5vw, 5rem)' }}
                >
                  Your gateway to
                  <br />
                  global{' '}
                  <em className="italic text-teal">wellness</em>
                </h1>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p className="font-sans font-light text-black/70 max-w-lg leading-relaxed text-lg mb-10">
                  Discover global wellness experiences, book wellness activities, and access curated
                  services at over 120 destinations worldwide.
                </p>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" size="lg" to="/contact-us">
                    Request a Demo
                  </Button>
                  <Button variant="outline" size="md" to="/why-trvlwell">
                    Learn More
                  </Button>
                </div>
              </AnimatedSection>
            </div>
            {/* Right — Travel image with overlay */}
            <AnimatedSection delay={400} direction="right" className="hidden md:block">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl opacity-20 blur-2xl"
                  style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }} />
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&h=450&fit=crop&q=80"
                    alt="Tropical beach wellness destination"
                    className="w-full object-cover rounded-2xl"
                    style={{ aspectRatio: '4/3' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-teal/10 mix-blend-multiply" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="font-sans text-white/90 text-sm font-medium">120+ destinations worldwide</p>
                    <p className="font-sans text-white/80 text-xs mt-1">Curated wellness experiences</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Wave transition */}
        <div className="absolute bottom-0 left-0 right-0">
          <WaveAnimation />
        </div>
      </section>

      {/* ━━ What is Explorer ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 relative overflow-hidden">
        {/* Animated SVG grid background */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
            <defs>
              <pattern id="exp-dots" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1" fill="#1E7A8C" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#exp-dots)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection className="text-center mb-16 sm:mb-20">
            <h2
              className="font-serif font-light text-black leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              What is <em className="italic text-teal">Explorer</em>?
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, i) => (
              <AnimatedSection key={feature.title} delay={i * 100}>
                <div
                  className="group bg-white border border-black/[0.06] rounded-2xl p-6 sm:p-8 h-full relative overflow-hidden hover:shadow-card-hover"
                  style={{ transition: 'box-shadow 0.5s cubic-bezier(0.34,1.56,0.64,1), transform 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}
                >
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                    style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }} />
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
                    style={{ background: `radial-gradient(ellipse at 30% 20%, ${feature.accent}12 0%, transparent 60%)`, transition: 'opacity 0.5s ease' }} />

                  <div className="w-12 h-12 mb-6" style={{ color: feature.accent }}>{feature.icon}</div>
                  <h3 className="font-serif font-medium text-black text-lg mb-3 group-hover:text-teal"
                    style={{ transition: 'color 0.3s ease' }}>
                    {feature.title}
                  </h3>
                  <p className="font-sans font-light text-black/70 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Why Partner — with image and stats ━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}>
        {/* Animated background circles */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.08]" viewBox="0 0 400 400" fill="none">
            <circle cx="200" cy="200" r="80" stroke="#9FFFCB" strokeWidth="0.5" />
            <circle cx="200" cy="200" r="130" stroke="#9FFFCB" strokeWidth="0.3" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="180" stroke="#9FFFCB" strokeWidth="0.2" strokeDasharray="2 6" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-20 sm:py-32 md:py-40 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center mb-16 sm:mb-20">
            <div>
              <AnimatedSection>
                <LightBadge className="mb-8">Partnership</LightBadge>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <h2
                  className="font-serif font-light text-white leading-tight mb-6"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
                >
                  Why partner with Explorer?
                </h2>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p className="font-sans font-light text-white/80 leading-relaxed max-w-lg">
                  Unlock the potential of wellness-driven engagement. Explorer integrates seamlessly
                  into your platform, driving retention and revenue.
                </p>
              </AnimatedSection>
            </div>
            <div>
              <AnimatedSection delay={200}>
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop&q=80"
                    alt="Yoga wellness session"
                    className="w-full object-cover rounded-2xl"
                    style={{ aspectRatio: '3/2' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-teal/20 mix-blend-multiply" />
                </div>
              </AnimatedSection>
            </div>
          </div>

          {/* Benefits with stats */}
          <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {benefits.map((benefit, i) => (
              <div key={benefit.title} className="benefit-card group rounded-2xl border border-white/10 p-8 relative overflow-hidden backdrop-blur-sm bg-white/[0.03] hover:bg-white/[0.06]"
                style={{ opacity: 0, transition: 'background 0.4s ease' }}>
                <div className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: 'linear-gradient(90deg, #9FFFCB, transparent)' }} />
                <div className="font-serif font-light text-mint leading-none mb-4"
                  style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                  {benefit.stat}
                </div>
                <h3 className="font-serif font-medium text-white text-lg mb-3">
                  {benefit.title}
                </h3>
                <p className="font-sans font-light text-white/80 leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Integration Options ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 md:py-36 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection className="text-center mb-16 sm:mb-20 max-w-2xl mx-auto">
            <Badge className="mb-6">Flexible Integration</Badge>
            <h2
              className="font-serif font-light text-black leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Integration options
            </h2>
            <p className="font-sans font-light text-black/70 mt-4 leading-relaxed">
              Choose the deployment model that fits your ecosystem.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { title: 'Branded app', description: 'Fully branded TrvlWell experience within your own app ecosystem.', icon: '01' },
              { title: 'White-labelled app', description: 'TrvlWell features seamlessly embedded in your existing app.', icon: '02' },
              { title: 'SDK integration', description: 'Modular SDK components you can integrate into any platform.', icon: '03' },
            ].map((option, i) => (
              <AnimatedSection key={option.title} delay={i * 100}>
                <div className="group bg-white border border-black/[0.06] rounded-2xl p-8 h-full relative overflow-hidden hover:shadow-card-hover"
                  style={{ transition: 'box-shadow 0.5s cubic-bezier(0.34,1.56,0.64,1)' }}>
                  <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                    style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }} />
                  <span className="font-serif font-light text-5xl text-teal/10 block mb-4">{option.icon}</span>
                  <h3 className="font-serif font-medium text-black text-lg mb-3 group-hover:text-teal"
                    style={{ transition: 'color 0.3s ease' }}>
                    {option.title}
                  </h3>
                  <p className="font-sans font-light text-black/70 leading-relaxed text-sm">
                    {option.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ CTA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-32 text-center relative overflow-hidden" style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]">
            <defs>
              <pattern id="exp-cta-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="12" cy="12" r="1" fill="#9FFFCB" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#exp-cta-dots)" />
          </svg>
        </div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <AnimatedSection>
            <LightBadge className="mb-8">Get Started</LightBadge>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2
              className="font-serif font-light text-white mb-6 leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)' }}
            >
              Want to learn{' '}
              <em className="italic text-mint">more</em>?
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="font-sans font-light text-white/85 mb-12 max-w-lg mx-auto leading-relaxed">
              Connect with the TrvlWell team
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

export default ExplorerPage
