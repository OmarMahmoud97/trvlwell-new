import React, { useState, useRef, useEffect, useCallback } from 'react'
import { AnimatedSection } from '../ui/AnimatedSection'
import { LightBadge } from '../ui/Badge'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote:
      "TrvlWell transformed how we think about employee travel. Our road warriors come back from trips healthier, less stressed, and more productive. It\u2019s become non-negotiable.",
    name: 'Sarah Mitchell',
    role: 'Head of People, Global Consulting Group',
    initial: 'S',
    metric: '47%',
    metricLabel: 'less travel fatigue',
  },
  {
    quote:
      'The integration was seamless — we had it running alongside our existing loyalty platform in under a week. The engagement metrics have been exceptional.',
    name: 'James Okonkwo',
    role: 'VP Product, Major Airline Group',
    initial: 'J',
    metric: '5 days',
    metricLabel: 'to full integration',
  },
  {
    quote:
      'I travel 200+ days a year. TrvlWell is the only wellness app that actually understands what that means — it adapts to my schedule instead of fighting it.',
    name: 'Priya Sharma',
    role: 'International Management Consultant',
    initial: 'P',
    metric: '200+',
    metricLabel: 'days on the road',
  },
]

export const TestimonialsSection: React.FC = () => {
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardContainerRef = useRef<HTMLDivElement>(null)
  const quoteTextRef = useRef<HTMLDivElement>(null)
  const metricRef = useRef<HTMLDivElement>(null)
  const authorRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const isAnimating = useRef(false)
  const autoTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback(
    (idx: number) => {
      if (isAnimating.current || idx === active) return
      isAnimating.current = true

      const tl = gsap.timeline({ onComplete: () => { isAnimating.current = false } })

      tl.to([quoteTextRef.current, metricRef.current, authorRef.current].filter(Boolean), {
        opacity: 0, y: -20, duration: 0.3, stagger: 0.05, ease: 'power2.in',
      })

      tl.call(() => setActive(idx))

      tl.fromTo(
        [quoteTextRef.current, metricRef.current, authorRef.current].filter(Boolean),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' },
        '+=0.05'
      )

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: (idx + 1) / testimonials.length, duration: 0.6, ease: 'power2.out',
        })
      }
    },
    [active]
  )

  useEffect(() => {
    autoTimer.current = setInterval(() => {
      if (!isAnimating.current) {
        const next = (active + 1) % testimonials.length
        goTo(next)
      }
    }, 6000)
    return () => { if (autoTimer.current) clearInterval(autoTimer.current) }
  }, [active, goTo])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const container = cardContainerRef.current
      if (container) {
        gsap.set(container, { opacity: 0, y: 60 })
        ScrollTrigger.create({
          trigger: section, start: 'top 72%', once: true,
          onEnter: () => { gsap.to(container, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }) },
        })
      }

      if (progressRef.current) {
        gsap.set(progressRef.current, { scaleX: 1 / testimonials.length, transformOrigin: 'left' })
      }
    }, section)

    return () => ctx.revert()
  }, [])

  const t = testimonials[active]

  return (
    <section ref={sectionRef} className="py-16 sm:py-28 md:py-40 relative overflow-hidden"
      style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] opacity-[0.03]" viewBox="0 0 48 36" fill="none">
          <path d="M0 36V22.8C0 15.6 2.4 9.6 7.2 4.8 12 1.6 17.6 0 24 0v6c-4 0-7.2 1.2-9.6 3.6C12 12 10.8 15.2 10.8 19.2H18V36H0ZM30 36V22.8c0-7.2 2.4-13.2 7.2-18C42 1.6 47.6 0 54 0v6c-4 0-7.2 1.2-9.6 3.6C42 12 40.8 15.2 40.8 19.2H48V36H30Z" fill="#9FFFCB" />
        </svg>
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }} />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 sm:gap-8 mb-10 sm:mb-16 md:mb-20">
          <div className="max-w-lg">
            <AnimatedSection>
              <LightBadge className="mb-6">Testimonials</LightBadge>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <h2 className="font-serif font-light text-white leading-tight"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}>
                Trusted by the world's
                <br />
                most{' '}
                <em className="italic text-mint">frequent travellers.</em>
              </h2>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={200}>
            <div className="flex items-center gap-6">
              <span className="font-serif text-white/80 text-sm">
                <span className="text-white font-medium text-lg">{String(active + 1).padStart(2, '0')}</span>
                {' / '}{String(testimonials.length).padStart(2, '0')}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => goTo((active - 1 + testimonials.length) % testimonials.length)}
                  aria-label="Previous testimonial"
                  className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-mint/40 focus-visible:outline-2 focus-visible:outline-mint focus-visible:outline-offset-2"
                  style={{ transition: 'border-color 0.3s ease, color 0.3s ease' }}>
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  onClick={() => goTo((active + 1) % testimonials.length)}
                  aria-label="Next testimonial"
                  className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-mint/40 focus-visible:outline-2 focus-visible:outline-mint focus-visible:outline-offset-2"
                  style={{ transition: 'border-color 0.3s ease, color 0.3s ease' }}>
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div ref={cardContainerRef}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden" role="tabpanel">
            <div className="lg:col-span-8 border border-white/[0.08] lg:border-r-0 p-6 sm:p-10 md:p-14 lg:p-16 relative rounded-tl-2xl rounded-bl-2xl lg:rounded-bl-2xl bg-white/[0.02]">
              <svg className="w-16 h-12 mb-8 text-mint/20" viewBox="0 0 64 48" fill="currentColor" aria-hidden="true">
                <path d="M0 48V30.4C0 20.8 3.2 12.8 9.6 6.4 16 2.13 23.5 0 32 0v8c-5.3 0-9.6 1.6-12.8 4.8C16 16 14.4 20.3 14.4 25.6H24V48H0ZM40 48V30.4c0-9.6 3.2-17.6 9.6-24C56 2.13 63.5 0 72 0v8c-5.3 0-9.6 1.6-12.8 4.8C56 16 54.4 20.3 54.4 25.6H64V48H40Z" />
              </svg>

              <div ref={quoteTextRef}>
                <blockquote className="font-serif font-light text-white leading-[1.5]"
                  style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.75rem)' }}>
                  "{t.quote}"
                </blockquote>
              </div>

              <div ref={authorRef} className="mt-10 pt-8 border-t border-white/[0.08] flex items-center gap-5">
                <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)', border: '1px solid rgba(159,255,203,0.2)' }}>
                  <span className="font-serif text-2xl text-white/90">{t.initial}</span>
                </div>
                <div>
                  <p className="font-sans font-medium text-white text-sm tracking-wide">{t.name}</p>
                  <p className="font-sans font-light text-white/80 text-xs mt-1 tracking-wide">{t.role}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 border border-white/[0.08] p-6 sm:p-10 md:p-12 flex flex-col justify-between relative overflow-hidden rounded-tr-2xl rounded-br-2xl bg-white/[0.02]">
              <div className="absolute inset-0 opacity-[0.06]"
                style={{ background: 'linear-gradient(135deg, #1E7A8C 0%, transparent 60%)' }} />

              <div ref={metricRef} className="relative z-10">
                <div className="mb-2">
                  <span className="font-sans text-xs tracking-[0.3em] uppercase text-mint/90">Key metric</span>
                </div>
                <div className="font-serif font-light text-white leading-none mb-4"
                  style={{ fontSize: 'clamp(2.5rem, 4vw, 4.5rem)' }}>
                  {t.metric}
                </div>
                <p className="font-sans font-light text-white/80 text-sm tracking-wide">{t.metricLabel}</p>
              </div>

              <div className="relative z-10 mt-12">
                <div className="flex gap-3" role="tablist" aria-label="Testimonial navigation">
                  {testimonials.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      role="tab"
                      aria-selected={i === active}
                      aria-label={`Testimonial from ${item.name}`}
                      className="w-11 h-11 rounded-full border flex items-center justify-center font-sans text-xs tracking-wider focus-visible:outline-2 focus-visible:outline-mint focus-visible:outline-offset-2"
                      style={{
                        borderColor: i === active ? 'rgba(159,255,203,0.4)' : 'rgba(159,255,203,0.1)',
                        color: i === active ? '#9FFFCB' : 'rgba(159,255,203,0.6)',
                        background: i === active ? 'rgba(159,255,203,0.06)' : 'transparent',
                        transition: 'border-color 0.3s ease, color 0.3s ease, background 0.3s ease',
                      }}>
                      {String(i + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="h-[2px] bg-white/[0.05] relative mt-0 rounded-full overflow-hidden">
            <div ref={progressRef} className="absolute inset-y-0 left-0 w-full rounded-full"
              style={{ transformOrigin: 'left', transform: 'scaleX(0.333)', background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
