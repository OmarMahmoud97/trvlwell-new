import React, { useRef, useEffect } from 'react'
import { Button } from '../ui/Button'
import { LogoStamp } from '../Logo'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const CTASection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stampRef = useRef<HTMLDivElement>(null)
  const ring1Ref = useRef<HTMLDivElement>(null)
  const ring2Ref = useRef<HTMLDivElement>(null)
  const ring3Ref = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const orbitRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Stamp entrance
      if (stampRef.current) {
        gsap.set(stampRef.current, { opacity: 0, scale: 0.6, rotate: -30 })
        ScrollTrigger.create({
          trigger: stampRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(stampRef.current, {
              opacity: 1,
              scale: 1,
              rotate: 0,
              duration: 1.2,
              ease: 'back.out(1.6)',
            })
            gsap.to(stampRef.current, {
              rotate: 360,
              duration: 30,
              repeat: -1,
              ease: 'none',
              delay: 1.2,
            })
          },
        })
      }

      // Pulse rings
      const rings = [ring1Ref.current, ring2Ref.current, ring3Ref.current].filter(
        Boolean
      ) as HTMLElement[]
      if (rings.length) {
        gsap.set(rings, { opacity: 0, scale: 0.5 })
        ScrollTrigger.create({
          trigger: section,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            rings.forEach((ring, i) => {
              gsap.to(ring, {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                delay: 0.5 + i * 0.2,
                ease: 'power2.out',
              })
            })
            gsap.to(rings, {
              scale: 1.4,
              opacity: 0,
              duration: 2.8,
              repeat: -1,
              ease: 'power1.out',
              stagger: 0.6,
              delay: 1.4,
            })
          },
        })
      }

      // Title words stagger
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll<HTMLSpanElement>('.cta-word')
        gsap.set(words, { opacity: 0, y: 36, rotateX: 15 })
        ScrollTrigger.create({
          trigger: titleRef.current,
          start: 'top 82%',
          once: true,
          onEnter: () => {
            gsap.to(words, {
              opacity: 1,
              y: 0,
              rotateX: 0,
              stagger: 0.06,
              duration: 0.9,
              ease: 'power3.out',
            })
          },
        })
      }

      // Body content
      if (contentRef.current) {
        gsap.set(contentRef.current, { opacity: 0, y: 30 })
        ScrollTrigger.create({
          trigger: contentRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            gsap.to(contentRef.current, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              delay: 0.3,
              ease: 'power3.out',
            })
          },
        })
      }

      // Partner tags stagger
      if (gridRef.current) {
        const tags = gridRef.current.querySelectorAll<HTMLElement>('.partner-tag')
        gsap.set(tags, { opacity: 0, scale: 0.8 })
        ScrollTrigger.create({
          trigger: gridRef.current,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to(tags, {
              opacity: 1,
              scale: 1,
              stagger: 0.06,
              duration: 0.5,
              ease: 'back.out(1.5)',
            })
          },
        })
      }

      // Orbit SVG rotation
      if (orbitRef.current) {
        gsap.to(orbitRef.current, {
          rotation: 360,
          duration: 60,
          repeat: -1,
          ease: 'none',
          transformOrigin: 'center center',
        })
      }
    }, section)

    return () => ctx.revert()
  }, [])

  const titleLines = [
    { words: ['Want', 'to', 'learn'] },
    { words: [{ text: 'more?', italic: true }] },
  ]

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 sm:py-32 md:py-44 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Gradient orbs */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-[0.025]"
          style={{ background: 'radial-gradient(circle, #1E7A8C 0%, transparent 60%)' }}
        />
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #022B3B 0%, transparent 70%)' }}
        />

        {/* Orbit rings SVG */}
        <svg
          ref={orbitRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] md:w-[900px] md:h-[900px] opacity-[0.04]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <circle cx="200" cy="200" r="150" stroke="#1E7A8C" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="180" stroke="#1E7A8C" strokeWidth="0.3" strokeDasharray="4 12" />
          <circle cx="200" cy="200" r="120" stroke="#9FFFCB" strokeWidth="0.3" strokeDasharray="2 8" />
          {/* Orbit dots */}
          <circle cx="200" cy="50" r="3" fill="#1E7A8C" opacity="0.3" />
          <circle cx="350" cy="200" r="2.5" fill="#9FFFCB" opacity="0.25" />
          <circle cx="200" cy="350" r="2" fill="#1E7A8C" opacity="0.2" />
          <circle cx="50" cy="200" r="3" fill="#9FFFCB" opacity="0.15" />
        </svg>

        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.015]" preserveAspectRatio="xMidYMid">
          <defs>
            <pattern id="cta-grid-v2" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="0.5" fill="#1E7A8C" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid-v2)" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 relative z-10 text-center">
        {/* Logo stamp with pulse rings */}
        <div className="flex justify-center mb-12">
          <div style={{ position: 'relative', width: 88, height: 88 }}>
            <div
              ref={ring1Ref}
              style={{
                position: 'absolute',
                inset: -20,
                borderRadius: '50%',
                border: '1px solid rgba(30,122,140,0.15)',
                opacity: 0,
              }}
            />
            <div
              ref={ring2Ref}
              style={{
                position: 'absolute',
                inset: -40,
                borderRadius: '50%',
                border: '1px solid rgba(30,122,140,0.08)',
                opacity: 0,
              }}
            />
            <div
              ref={ring3Ref}
              style={{
                position: 'absolute',
                inset: -60,
                borderRadius: '50%',
                border: '1px solid rgba(30,122,140,0.04)',
                opacity: 0,
              }}
            />
            <div
              ref={stampRef}
              style={{
                width: 88,
                height: 88,
                border: '1px solid rgba(30,122,140,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: 0,
                background: 'rgba(30,122,140,0.04)',
              }}
            >
              <LogoStamp className="w-11 h-11" color="#1E7A8C" />
            </div>
          </div>
        </div>

        {/* Title with word-level stagger */}
        <h2
          ref={titleRef}
          className="font-serif font-light text-black leading-[1.08] mb-8"
          style={{ fontSize: 'clamp(2.2rem, 4.5vw, 5rem)', perspective: '800px' }}
        >
          {titleLines.map((line, li) => (
            <React.Fragment key={li}>
              {line.words.map((w, wi) => {
                const word = typeof w === 'string' ? w : w.text
                const italic = typeof w !== 'string' && w.italic
                return (
                  <span
                    key={`${li}-${wi}`}
                    className="cta-word"
                    style={{
                      display: 'inline-block',
                      marginRight: '0.28em',
                      fontStyle: italic ? 'italic' : 'normal',
                      color: italic ? '#1E7A8C' : undefined,
                    }}
                  >
                    {word}
                  </span>
                )
              })}
              {li < titleLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </h2>

        {/* Body + CTA */}
        <div ref={contentRef}>
          <p
            className="font-sans font-light text-black/65 max-w-xl mx-auto leading-relaxed mb-12"
            style={{ fontSize: '1.05rem' }}
          >
            Connect with the TrvlWell team to explore integration options, request a demo,
            or discover how TrvlWell can enhance your travellers' well-being.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="primary" size="lg" to="/contact-us">
              Get in Touch
            </Button>
            <Button variant="outline" size="lg" to="/why-trvlwell">
              Integration Options
            </Button>
          </div>

          {/* Partner tags */}
          <div className="mt-20 pt-12 border-t border-black/6">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-black/70 mb-8">
              Trusted by leading travel &amp; loyalty organisations worldwide
            </p>
            <div
              ref={gridRef}
              className="flex justify-center items-center gap-2 sm:gap-3 md:gap-4 flex-wrap"
              role="list"
              aria-label="Industry partners"
            >
              {['Airlines', 'Hotels', 'TMCs', 'Loyalty Platforms', 'Insurers'].map((type) => (
                <span
                  key={type}
                  role="listitem"
                  className="partner-tag font-sans text-xs font-medium tracking-[0.2em] uppercase text-black/70 px-5 py-2.5 border border-black/12 hover:border-teal/30 hover:text-black/80 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  style={{ transition: 'border-color 0.3s ease, color 0.3s ease' }}
                >
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
