import React, { useEffect, useRef } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Badge, LightBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

gsap.registerPlugin(ScrollTrigger)

/* ── Data ─────────────────────────────────────────────────────────────── */

const results = [
  { stat: '3.2x', label: 'Increase in member engagement' },
  { stat: '78%', label: 'Of users report improved travel wellness' },
  { stat: '64%', label: 'User retention rate' },
]

const outcomes = [
  {
    title: 'Monitoring',
    description:
      'Real-time tracking of member wellness engagement metrics across all touchpoints.',
  },
  {
    title: 'Sustaining goals',
    description:
      'Long-term wellness programme sustainability through continuous content updates and AI-driven personalisation.',
  },
  {
    title: 'Personalised',
    description:
      'Individual member wellness profiles that adapt and improve with every trip.',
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

/* ── Animated Counter ─────────────────────────────────────────────────── */

const AnimatedCounter: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Parse numeric part and suffix
    const match = value.match(/^([\d.]+)(.*)$/)
    if (!match) {
      el.textContent = value
      return
    }

    const target = parseFloat(match[1])
    const suffix = match[2]
    const hasDecimal = match[1].includes('.')
    const obj = { val: 0 }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return
        hasAnimated.current = true
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            if (el) {
              el.textContent = (hasDecimal ? obj.val.toFixed(1) : Math.round(obj.val).toString()) + suffix
            }
          },
        })
      },
    })

    return () => trigger.kill()
  }, [value])

  return (
    <div
      ref={ref}
      className="font-serif font-light text-teal leading-none mb-3"
      style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}
    >
      0
    </div>
  )
}

/* ── Animated Geometric SVG Elements ──────────────────────────────────── */

const AnimatedGeometrics: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const shapes = svg.querySelectorAll('.geo-shape')
    shapes.forEach((s, i) => {
      gsap.to(s, {
        rotation: `random(-15, 15)`,
        scale: `random(0.85, 1.15)`,
        duration: `random(4, 7)`,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.5,
        transformOrigin: 'center center',
      })
    })
    return () => {
      shapes.forEach((s) => gsap.killTweensOf(s))
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <rect className="geo-shape" x="10%" y="15%" width="24" height="24" rx="4" fill="none" stroke="#1E7A8C" strokeWidth="1" opacity="0.08" />
      <circle className="geo-shape" cx="85%" cy="20%" r="16" fill="none" stroke="#9FFFCB" strokeWidth="1" opacity="0.1" />
      <polygon className="geo-shape" points="50,5 55,15 45,15" transform="translate(70, 280)" fill="none" stroke="#1E7A8C" strokeWidth="1" opacity="0.06" />
      <rect className="geo-shape" x="90%" y="70%" width="20" height="20" rx="10" fill="none" stroke="#9FFFCB" strokeWidth="1" opacity="0.08" />
    </svg>
  )
}

/* ── Main Component ───────────────────────────────────────────────────── */

const UseCasesPage: React.FC = () => {
  return (
    <main className="pt-24">
      <SEOHead
        title="Use Cases"
        description="See how airlines, hotels, corporate travel programmes, and wellness brands integrate TrvlWell to boost traveller engagement and wellness outcomes."
        canonicalPath="/use-cases"
      />
      {/* ━━ Hero ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white pt-24 py-16 sm:py-28 md:py-40 relative overflow-hidden">
        <FloatingParticles count={14} color="#1E7A8C" />
        <AnimatedGeometrics />
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection>
            <Badge className="mb-8">Use Cases</Badge>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h1
              className="font-serif font-light text-black leading-[1.05] mb-8"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 5rem)', letterSpacing: '-0.03em' }}
            >
              See TrvlWell in{' '}
              <em className="italic text-teal">action</em>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <p className="font-sans font-light text-black/70 max-w-lg leading-[1.7] text-lg mb-10">
              Discover how leading travel brands are integrating wellness into
              their customer experience with TrvlWell.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={300}>
            <Button variant="primary" size="lg" to="/contact-us">
              Get in Touch
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* ━━ Priority Pass Case Study ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full opacity-[0.02]">
            <defs>
              <pattern id="uc-dots" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="24" cy="24" r="1" fill="#022B3B" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#uc-dots)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection>
            <span className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-black/65 mb-4 block">
              Case Study
            </span>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2
              className="font-serif font-light text-black leading-[1.08] mb-16"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}
            >
              Priority Pass chooses TrvlWell as its{' '}
              <em className="italic text-teal">well-being</em> partner
            </h2>
          </AnimatedSection>

          {/* Hero Image */}
          <AnimatedSection delay={150} className="mb-16">
            <div className="relative rounded-2xl overflow-hidden shadow-card">
              <img
                src="https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=600&h=400&fit=crop&q=80"
                alt="Travel scenery"
                className="w-full h-[280px] sm:h-[360px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute inset-0 bg-teal/10 mix-blend-multiply" />
            </div>
          </AnimatedSection>

          {/* Partner Summary + The Challenge */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
            <AnimatedSection delay={200}>
              <div className="bg-white border border-black/6 rounded-2xl p-8 sm:p-10 h-full relative overflow-hidden shadow-card hover:shadow-card-hover"
                style={{ transition: 'box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                  style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }}
                />
                <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-4">
                  Partner Summary
                </h3>
                <p className="font-sans font-light text-black/70 leading-[1.7] text-sm md:text-[0.95rem]">
                  Priority Pass, the world's largest independent airport lounge
                  access programme, partnered with TrvlWell to bring
                  comprehensive well-being support to their members worldwide.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={300}>
              <div className="bg-white border border-black/6 rounded-2xl p-8 sm:p-10 h-full relative overflow-hidden shadow-card hover:shadow-card-hover"
                style={{ transition: 'box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                  style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }}
                />
                <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-4">
                  The Challenge
                </h3>
                <p className="font-sans font-light text-black/70 leading-[1.7] text-sm md:text-[0.95rem]">
                  Priority Pass wanted to differentiate their offering beyond
                  lounge access. They needed a digital wellness solution that
                  could engage members throughout their entire travel journey,
                  not just at the airport.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* The Solution */}
          <AnimatedSection delay={400}>
            <div className="bg-white border border-black/6 rounded-2xl p-8 sm:p-10 mb-16 relative overflow-hidden shadow-card hover:shadow-card-hover"
              style={{ transition: 'box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-4">
                    The Solution
                  </h3>
                  <p className="font-sans font-light text-black/70 leading-[1.7] text-sm md:text-[0.95rem]">
                    TrvlWell provided an integrated wellness platform featuring jet
                    lag management, personalised nutrition advice, fitness content,
                    and AI-powered travel companion support — all white-labelled
                    under the Priority Pass brand.
                  </p>
                </div>
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop&q=80"
                    alt="Airport lounge"
                    className="w-full h-[220px] object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl" />
                  <div className="absolute inset-0 bg-teal/10 mix-blend-multiply rounded-2xl" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* The Results */}
          <AnimatedSection delay={500}>
            <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-8">
              The Results
            </h3>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {results.map((item, i) => (
              <AnimatedSection key={item.stat} delay={600 + i * 100}>
                <div className="bg-white border border-black/6 rounded-2xl p-8 sm:p-10 text-center relative overflow-hidden shadow-card hover:shadow-card-hover"
                  style={{ transition: 'box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                    style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }}
                  />
                  <AnimatedCounter value={item.stat} />
                  <p className="font-sans text-sm text-black/70 leading-[1.7]">
                    {item.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ Quote Section (Dark Gradient) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section
        className="py-16 sm:py-28 relative overflow-hidden"
        style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}
      >
        <FloatingParticles count={12} color="#9FFFCB" />
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
            <defs>
              <pattern id="uc-banner-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="12" cy="12" r="1" fill="#9FFFCB" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#uc-banner-dots)" />
          </svg>
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.08]"
            style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }}
          />
        </div>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 relative z-10 text-center">
          <AnimatedSection>
            <blockquote className="relative">
              {/* Large decorative quotation marks */}
              <svg className="absolute -top-8 -left-4 sm:-top-10 sm:-left-8 w-16 h-16 sm:w-20 sm:h-20 text-mint/20" viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
                <path d="M16 48c0-8.8 7.2-16 16-16V24c-13.2 0-24 10.8-24 24v16h24V48H16zm40 0c0-8.8 7.2-16 16-16V24c-13.2 0-24 10.8-24 24v16h24V48H56z" />
              </svg>
              <svg className="absolute -bottom-8 -right-4 sm:-bottom-10 sm:-right-8 w-16 h-16 sm:w-20 sm:h-20 text-mint/20 rotate-180" viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
                <path d="M16 48c0-8.8 7.2-16 16-16V24c-13.2 0-24 10.8-24 24v16h24V48H16zm40 0c0-8.8 7.2-16 16-16V24c-13.2 0-24 10.8-24 24v16h24V48H56z" />
              </svg>
              <p
                className="font-serif italic font-light text-white leading-snug mb-8 relative z-10"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
              >
                "The collaboration with TrvlWell enabled Priority Pass to take
                well-being and relaxation to the next level."
              </p>
              <footer className="font-sans text-sm text-white/80 tracking-wide relative z-10">
                — Priority Pass
              </footer>
            </blockquote>
          </AnimatedSection>
        </div>
      </section>

      {/* ━━ Strategic Outcomes ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 relative overflow-hidden">
        <FloatingParticles count={10} color="#1E7A8C" />
        <AnimatedGeometrics />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection>
            <h2
              className="font-serif font-light text-black leading-[1.08] mb-16"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', letterSpacing: '-0.03em' }}
            >
              Strategic outcomes
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {outcomes.map((item, i) => (
              <AnimatedSection key={item.title} delay={100 + i * 100}>
                <div className="bg-white border border-black/6 rounded-2xl p-8 sm:p-10 h-full relative overflow-hidden shadow-card hover:shadow-card-hover"
                  style={{ transition: 'box-shadow 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                    style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }}
                  />
                  <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-4">
                    {item.title}
                  </h3>
                  <p className="font-sans font-light text-black/70 leading-[1.7] text-sm md:text-[0.95rem]">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ CTA ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-white py-16 sm:py-28 text-center relative overflow-hidden">
        <FloatingParticles count={8} color="#9FFFCB" />
        <div className="max-w-3xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
          <AnimatedSection>
            <h2
              className="font-serif font-light text-black leading-tight mb-6"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', letterSpacing: '-0.03em' }}
            >
              Want to learn{' '}
              <em className="italic text-teal">more</em>?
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

export default UseCasesPage
