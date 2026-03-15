import React, { useRef, useEffect } from 'react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Feature data ────────────────────────────────────────────────────────

const features = [
  {
    number: '01',
    title: 'Explorer',
    description:
      'Your gateway to global wellness. Discover spas, book fitness sessions, get personal recommendations, and access wellness services at over 120 destinations worldwide.',
    accent: '#1E7A8C',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=400&h=300&fit=crop&q=80',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
        <path d="M24 8v4M24 36v4M8 24h4M36 24h4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        <circle cx="24" cy="24" r="2.5" fill="currentColor" opacity="0.4" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'AI Travel Companion',
    description:
      'Chat with our AI wellness companion anytime. Get personalised health recommendations, curated suggestions, and 24/7 support tailored to your travel context.',
    accent: '#9FFFCB',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop&q=80',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="8" y="10" width="32" height="24" rx="6" stroke="currentColor" strokeWidth="1.2" />
        <path d="M16 38l4-4h12l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="22" r="2" fill="currentColor" opacity="0.4" />
        <circle cx="24" cy="22" r="2" fill="currentColor" opacity="0.4" />
        <circle cx="30" cy="22" r="2" fill="currentColor" opacity="0.4" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Jet Lag Management',
    description:
      'Conquer jet lag with ease. Realign your rhythm, optimise for deep sleep, and get timely alerts — powered by circadian science and personalised to your schedule.',
    accent: '#1E7A8C',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=400&h=300&fit=crop&q=80',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 14v10l6 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M32 12a16 16 0 01-16 24" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 5" opacity="0.4" />
        <circle cx="24" cy="24" r="2" fill="currentColor" opacity="0.4" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Wellness Content & Nutrition',
    description:
      'Support well-being from every angle. Explore nutrition guides, stay active with flexible workout routines, and feel balanced with mindfulness and meditation content.',
    accent: '#9FFFCB',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop&q=80',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full" aria-hidden="true">
        <path d="M24 8c-4 0-8 3-8 8 0 6 8 12 8 12s8-6 8-12c0-5-4-8-8-8Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 34h24" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        <path d="M16 38h16" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        <path d="M20 42h8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
      </svg>
    ),
  },
]

// ── Animated background mesh ────────────────────────────────────────────

const GradientMesh: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <div
      className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-[0.06]"
      style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }}
    />
    <div
      className="absolute -bottom-48 -left-48 w-[500px] h-[500px] rounded-full opacity-[0.04]"
      style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }}
    />
    <svg className="absolute inset-0 w-full h-full opacity-[0.025]" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="feat-grid-lines" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M80 0 L0 0 0 80" fill="none" stroke="#1E7A8C" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#feat-grid-lines)" />
    </svg>
  </div>
)

// ── Main component ──────────────────────────────────────────────────────

export const FeaturesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLElement | null)[]>([])
  const iconRefs = useRef<(HTMLDivElement | null)[]>([])
  const lineRefs = useRef<(HTMLDivElement | null)[]>([])
  const meshRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const grid = gridRef.current
    if (!section || !grid) return

    const ctx = gsap.context(() => {
      const cards = grid.querySelectorAll<HTMLElement>('.feat-card')
      gsap.set(cards, { opacity: 0, y: 60, scale: 0.95 })

      iconRefs.current.forEach((el) => {
        if (!el) return
        gsap.set(el, { rotation: -90, scale: 0.5, opacity: 0 })
      })

      lineRefs.current.forEach((el) => {
        if (!el) return
        gsap.set(el, { scaleX: 0, transformOrigin: 'left' })
      })

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1, y: 0, scale: 1,
            duration: 0.9, stagger: 0.12, ease: 'power3.out',
          })

          counterRefs.current.forEach((el) => {
            if (!el) return
            const target = parseInt(el.getAttribute('data-target') || '1', 10)
            const obj = { val: 0 }
            gsap.to(obj, {
              val: target, duration: 1.6, ease: 'power2.out', delay: 0.4,
              onUpdate: () => {
                const text = String(Math.round(obj.val)).padStart(2, '0')
                if (el.textContent !== text) el.textContent = text
              },
            })
          })

          iconRefs.current.forEach((el, i) => {
            if (!el) return
            gsap.to(el, {
              rotation: 0, scale: 1, opacity: 1,
              duration: 0.8, delay: 0.3 + i * 0.12, ease: 'back.out(1.8)',
            })
          })

          lineRefs.current.forEach((el, i) => {
            if (!el) return
            gsap.to(el, {
              scaleX: 1, duration: 1.2, delay: 0.6 + i * 0.1, ease: 'expo.out',
            })
          })
        },
      })

      if (meshRef.current) {
        const blobs = meshRef.current.querySelectorAll<HTMLElement>('.absolute.rounded-full')
        blobs.forEach((blob, i) => {
          gsap.to(blob, {
            y: i % 2 === 0 ? -40 : 40,
            scrollTrigger: {
              trigger: section, start: 'top bottom', end: 'bottom top', scrub: 2,
            },
          })
        })
      }

      cards.forEach((card) => {
        const inner = card.querySelector<HTMLElement>('.feat-card-inner')
        if (!inner) return
        const onMove = (e: MouseEvent) => {
          const rect = card.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5
          gsap.to(inner, { rotateY: x * 4, rotateX: -y * 4, duration: 0.4, ease: 'power2.out' })
        }
        const onLeave = () => {
          gsap.to(inner, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' })
        }
        card.addEventListener('mousemove', onMove)
        card.addEventListener('mouseleave', onLeave)
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="bg-white py-16 sm:py-28 md:py-40 relative overflow-hidden">
      <div ref={meshRef}>
        <GradientMesh />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
        {/* ── Header ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-end mb-12 sm:mb-20">
          <div>
            <AnimatedSection>
              <Badge className="mb-6">Product Suite</Badge>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <h2
                className="font-serif font-light text-black leading-[1.08]"
                style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4rem)' }}
              >
                Integrate{' '}
                <em className="italic text-teal">wellness</em>
                <br />
                into your{' '}
                <em className="italic text-teal">brand.</em>
              </h2>
            </AnimatedSection>
          </div>
          <div className="lg:text-right">
            <AnimatedSection delay={200}>
              <p className="font-sans font-light text-black/65 leading-relaxed max-w-md lg:ml-auto" style={{ fontSize: '1.05rem' }}>
                Boost revenue while prioritising customer well-being. TrvlWell delivers a scaleable
                digital health experience with 365-degree wellness support.
              </p>
            </AnimatedSection>
          </div>
        </div>

        {/* ── Bento grid ── */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 md:gap-5"
          role="list"
          style={{ perspective: '1200px' }}
        >
          {features.map((feat, i) => {
            const spanClass = i === 0 ? 'lg:col-span-7' : i === 1 ? 'lg:col-span-5' : i === 2 ? 'lg:col-span-5' : 'lg:col-span-7'

            return (
              <div
                key={feat.number}
                className={`feat-card ${spanClass}`}
                role="listitem"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="feat-card-inner h-full bg-white border border-black/[0.06] rounded-2xl p-5 sm:p-8 md:p-10 relative group overflow-hidden"
                  style={{
                    transformStyle: 'preserve-3d',
                    transition: 'box-shadow 0.5s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 40px rgba(30,122,140,0.12), 0 4px 12px rgba(0,0,0,0.06)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '' }}
                >
                  {/* Top accent line */}
                  <div
                    ref={(el) => { lineRefs.current[i] = el }}
                    className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                    style={{ background: `linear-gradient(90deg, ${feat.accent}, transparent)` }}
                  />

                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-2xl"
                    style={{
                      background: `radial-gradient(ellipse at 30% 20%, ${feat.accent}12 0%, transparent 60%)`,
                      transition: 'opacity 0.5s ease',
                    }}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between mb-8">
                      <div className="relative">
                        <span
                          ref={(el) => { counterRefs.current[i] = el }}
                          data-target={i + 1}
                          className="font-serif font-light block leading-none"
                          style={{ fontSize: 'clamp(3.5rem, 5vw, 5rem)', color: feat.accent, opacity: 0.15 }}
                        >
                          {feat.number}
                        </span>
                      </div>

                      <div
                        ref={(el) => { iconRefs.current[i] = el }}
                        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex-shrink-0 relative"
                        style={{ color: feat.accent }}
                      >
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 64 64" fill="none" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}>
                          <circle cx="32" cy="32" r="30" stroke={feat.accent} strokeWidth="1" opacity="0.15" />
                          <circle cx="32" cy="32" r="30" stroke={feat.accent} strokeWidth="1.5"
                            strokeDasharray={`${30 + i * 15} 200`} opacity="0.4"
                            className="group-hover:opacity-70"
                            style={{ transition: 'opacity 0.5s ease, stroke-dasharray 0.8s ease' }} />
                        </svg>
                        <div className="absolute inset-2">{feat.icon}</div>
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-serif font-medium text-black text-xl md:text-2xl mb-4 group-hover:text-teal"
                        style={{ transition: 'color 0.3s ease' }}>
                        {feat.title}
                      </h3>
                      <p className="font-sans font-light text-black/70 leading-relaxed text-sm md:text-[0.95rem]">
                        {feat.description}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-3 group-hover:gap-5"
                      style={{ transition: 'gap 0.4s ease' }}>
                      <div className="h-px flex-1 bg-black/[0.06] group-hover:bg-teal/20"
                        style={{ transition: 'background-color 0.4s ease' }} />
                      <span className="font-sans text-xs tracking-[0.25em] uppercase text-black/70 group-hover:text-teal"
                        style={{ transition: 'color 0.4s ease' }}>
                        Learn more
                      </span>
                      <svg className="w-3 h-3 text-black/70 group-hover:text-teal group-hover:translate-x-1"
                        style={{ transition: 'color 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)' }}
                        viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── CTA row ── */}
        <AnimatedSection delay={400} className="mt-10 sm:mt-16 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-8 pt-8 sm:pt-12 border-t border-black/[0.06]">
          <div className="flex items-center gap-6">
            <Button variant="primary" size="lg" to="/why-trvlwell">
              View Integration Options
            </Button>
            <span className="font-sans text-sm font-light text-black/70 hidden sm:inline">
              Works with your existing stack
            </span>
          </div>
          <div className="flex items-center gap-4">
            {['REST API', 'SDK', 'White-Label'].map((tag) => (
              <span
                key={tag}
                className="font-sans text-xs tracking-[0.2em] uppercase px-3 py-1.5 border border-teal/20 text-teal/60 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
