import React, { useRef, useEffect } from 'react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Badge } from '../ui/Badge'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { raw: 120, label: 'Destinations', suffix: '+', icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2ZM2 12h20M12 2c2.5 2.5 4 6 4 10s-1.5 7.5-4 10M12 2c-2.5 2.5-4 6-4 10s1.5 7.5 4 10' },
  { raw: 2.4, label: 'Travellers Supported', suffix: 'M', icon: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3ZM8 11c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3ZM8 13c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5ZM16 13c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z' },
  { raw: 94, label: 'Wellness Score Improvement', suffix: '%', icon: 'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6Z' },
  { raw: 50, label: 'Platform Integrations', suffix: '+', icon: 'M4 6h18V4H4v2Zm0 5h18V9H4v2Zm0 5h18v-2H4v2Zm0 5h18v-2H4v2Z' },
]

const AnimatedGlobe: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
    <circle cx="100" cy="100" r="80" stroke="#1E7A8C" strokeWidth="0.5" opacity="0.15" />
    <circle cx="100" cy="100" r="60" stroke="#9FFFCB" strokeWidth="0.4" opacity="0.1" strokeDasharray="4 8" />
    <ellipse cx="100" cy="100" rx="80" ry="30" stroke="#1E7A8C" strokeWidth="0.3" opacity="0.1" />
    <ellipse cx="100" cy="100" rx="80" ry="55" stroke="#1E7A8C" strokeWidth="0.3" opacity="0.08" />
    <ellipse cx="100" cy="100" rx="30" ry="80" stroke="#9FFFCB" strokeWidth="0.3" opacity="0.1" />
    <ellipse cx="100" cy="100" rx="55" ry="80" stroke="#1E7A8C" strokeWidth="0.3" opacity="0.08" />
    <circle cx="100" cy="100" r="3" fill="#9FFFCB" opacity="0.2" />
    <path d="M40 120 Q80 50 160 80" stroke="#1E7A8C" strokeWidth="0.6" opacity="0.15" strokeDasharray="3 5" />
    <circle cx="40" cy="120" r="2.5" fill="#1E7A8C" opacity="0.2" />
    <circle cx="160" cy="80" r="2.5" fill="#9FFFCB" opacity="0.2" />
  </svg>
)

export const MissionSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<HTMLDivElement>(null)
  const dividerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const statsEl = statsRef.current
    if (!section || !statsEl) return

    const ctx = gsap.context(() => {
      const boxes = statsEl.querySelectorAll<HTMLElement>('.stat-box')
      gsap.set(boxes, { opacity: 0, y: 40, scale: 0.95 })

      ScrollTrigger.create({
        trigger: statsEl,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          gsap.to(boxes, {
            opacity: 1, scale: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out',
          })

          boxes.forEach((box) => {
            const numEl = box.querySelector<HTMLElement>('.stat-number')
            const raw = parseFloat(box.getAttribute('data-raw') || '0')
            const suffix = box.getAttribute('data-suffix') || ''
            if (!numEl) return
            const isFloat = raw < 10
            const obj = { val: 0 }
            gsap.to(obj, {
              val: raw, duration: 2.2, ease: 'power2.out', delay: 0.3,
              onUpdate: () => {
                numEl.textContent = (isFloat ? obj.val.toFixed(1) : Math.round(obj.val)) + suffix
              },
            })
          })

          const bars = statsEl.querySelectorAll<HTMLElement>('.stat-progress')
          bars.forEach((bar, i) => {
            const width = bar.getAttribute('data-width') || '0'
            gsap.to(bar, {
              scaleX: parseFloat(width) / 100,
              duration: 1.5, delay: 0.5 + i * 0.12, ease: 'expo.out',
            })
          })
        },
      })

      if (globeRef.current) {
        gsap.to(globeRef.current, {
          rotation: 360, duration: 50, repeat: -1, ease: 'none', transformOrigin: 'center center',
        })
        gsap.to(globeRef.current, {
          y: -80,
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 2 },
        })
      }

      if (dividerRef.current) {
        gsap.set(dividerRef.current, { scaleX: 0, transformOrigin: 'left' })
        ScrollTrigger.create({
          trigger: dividerRef.current,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(dividerRef.current, { scaleX: 1, duration: 1.4, ease: 'expo.out' })
          },
        })
      }
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-[0.06]"
          style={{ background: 'radial-gradient(circle at center, #1E7A8C 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-[0.05]"
          style={{ background: 'radial-gradient(circle at center, #9FFFCB 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]" preserveAspectRatio="none">
          <defs>
            <pattern id="grid-mission-v2" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M80 0 L0 0 0 80" fill="none" stroke="#1E7A8C" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-mission-v2)" />
        </svg>

        <div ref={globeRef} className="absolute -top-16 -right-16 sm:-top-8 sm:-right-8 md:top-8 md:right-8">
          <AnimatedGlobe className="w-36 h-36 sm:w-48 sm:h-48 md:w-80 md:h-80" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
        <div className="max-w-3xl mb-10 sm:mb-16 md:mb-20">
          <AnimatedSection>
            <Badge className="mb-6">Why TrvlWell</Badge>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <h2 className="font-serif font-light text-black leading-tight mb-8"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
              Improve user satisfaction
              <br />
              with 365-degree{' '}
              <em className="italic text-teal">well-being support.</em>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
              <p className="font-sans font-light text-black/70 leading-relaxed" style={{ fontSize: '0.95rem' }}>
                Enhance customer insights with valuable health data. TrvlWell provides personalised
                recommendations, diverse well-being content, and 24/7 AI-powered support that
                adapts to every traveller's context.
              </p>
              <p className="font-sans font-light text-black/70 leading-relaxed" style={{ fontSize: '0.95rem' }}>
                Boost revenue while prioritising customer well-being. Our scaleable digital health
                experience integrates seamlessly into your existing platform — giving your brand
                a wellness edge that drives loyalty and engagement.
              </p>
            </div>
          </AnimatedSection>
        </div>

        <div ref={dividerRef} className="h-px bg-gradient-to-r from-teal/30 via-mint/20 to-transparent mb-10 sm:mb-16 md:mb-20" />

        <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5" role="list" aria-label="Key statistics">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="stat-box relative p-5 sm:p-8 md:p-10 border border-black/[0.06] rounded-2xl group overflow-hidden"
              data-raw={stat.raw}
              data-suffix={stat.suffix}
              role="listitem"
              style={{ transition: 'border-color 0.4s ease, box-shadow 0.4s ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(30,122,140,0.2)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(30,122,140,0.08)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; e.currentTarget.style.boxShadow = '' }}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }} />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(30,122,140,0.04) 0%, transparent 70%)', transition: 'opacity 0.5s ease' }} />

              <div className="mb-6 relative z-10">
                <svg className="w-6 h-6 text-teal/50" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d={stat.icon} stroke="currentColor" strokeWidth="1" fill="none" />
                </svg>
              </div>

              <div className="relative z-10">
                <div className="stat-number font-serif font-light text-black leading-none"
                  style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3.8rem)' }}
                  aria-label={`${stat.raw}${stat.suffix} ${stat.label}`}>
                  0{stat.suffix}
                </div>
                <div className="font-sans text-xs font-light text-black/70 mt-3 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>

              <div className="mt-6 h-[1px] bg-black/[0.04] relative z-10">
                <div className="stat-progress absolute inset-y-0 left-0 w-full rounded-full"
                  data-width={[80, 60, 94, 65][i]}
                  style={{ transformOrigin: 'left', transform: 'scaleX(0)', background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB)' }} />
              </div>
            </div>
          ))}
        </div>

        <AnimatedSection delay={400} className="mt-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-teal/40 to-transparent" />
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-black/70">
              Powered by Collinson &amp; WithU
            </span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
