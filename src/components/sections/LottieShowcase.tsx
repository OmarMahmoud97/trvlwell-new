import React, { useEffect, useRef, useState, useCallback } from 'react'
import lottie, { AnimationItem } from 'lottie-web'

/* ── Text Block Data ─────────────────────────────────────────────────── */

interface ShowcaseBlock {
  title: string
  description: string
  side: 'left' | 'right'
  icon: React.ReactNode
}

const SparkleIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path
      d="M28 4L32.2 21.2L48 28L32.2 34.8L28 52L23.8 34.8L8 28L23.8 21.2L28 4Z"
      stroke="#1E7A8C"
      strokeWidth="1.2"
      fill="rgba(30,122,140,0.06)"
      opacity="0.7"
    />
    <path
      d="M42 8L44 14.5L50 16.5L44 18.5L42 25L40 18.5L34 16.5L40 14.5L42 8Z"
      stroke="#1E7A8C"
      strokeWidth="0.9"
      fill="none"
      opacity="0.4"
    />
    <circle cx="14" cy="11" r="1.5" fill="#1E7A8C" opacity="0.3" />
  </svg>
)

const CloudHeartIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path
      d="M14 34C8.5 34 5 30 5 26C5 22 8.5 18 14 18C14 11 19.5 6 27 6C34.5 6 40 11 40 18C44.5 18 49 21.5 49 26C49 30.5 44.5 34 40 34"
      stroke="#1E7A8C"
      strokeWidth="1.2"
      fill="rgba(30,122,140,0.04)"
      opacity="0.6"
    />
    <path
      d="M28 44L23.5 38.5C20.5 35 17 32 17 28.5C17 25.5 19.5 23 22.5 23C24.5 23 26.5 24.2 28 26.5C29.5 24.2 31.5 23 33.5 23C36.5 23 39 25.5 39 28.5C39 32 35.5 35 32.5 38.5L28 44Z"
      stroke="#1E7A8C"
      strokeWidth="1.2"
      fill="rgba(30,122,140,0.04)"
      opacity="0.65"
    />
  </svg>
)

const showcaseBlocks: ShowcaseBlock[] = [
  {
    title: 'Engaging content',
    description:
      'Enhance customer interaction with wellness content designed to help users feel their best.',
    side: 'left',
    icon: <SparkleIcon />,
  },
  {
    title: 'Holistic offerings',
    description:
      'Support well-being with movement sessions, jet lag management, nutrition advice, and relaxation techniques.',
    side: 'right',
    icon: <CloudHeartIcon />,
  },
  {
    title: 'Interactive wellness',
    description:
      'Drive user activity with expert-led, video nutrition content that supports health.',
    side: 'left',
    icon: <SparkleIcon />,
  },
]

/* ── Utility: clamp 0–1 ─────────────────────────────────────────────── */
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

/* ── Text Block Component ────────────────────────────────────────────── */
const TextBlock: React.FC<{
  block: ShowcaseBlock
  style: React.CSSProperties
  align: 'left' | 'right'
}> = ({ block, style, align }) => (
  <div
    className={`max-w-[380px] ${align === 'right' ? 'text-right' : 'text-left'}`}
    style={style}
  >
    <div className={`flex ${align === 'right' ? 'justify-end' : 'justify-start'} mb-5`}>
      <div className="text-teal">{block.icon}</div>
    </div>
    <h3
      className="font-serif text-brand leading-[1.1] mb-4"
      style={{
        fontSize: 'clamp(1.6rem, 2.5vw, 2.6rem)',
        letterSpacing: '-0.03em',
      }}
    >
      {block.title}
    </h3>
    <p className="font-sans font-light text-brand/70 leading-[1.75] text-[0.95rem] lg:text-[1rem]">
      {block.description}
    </p>
  </div>
)

/* ── Component ───────────────────────────────────────────────────────── */

export const LottieShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const lottieContainerRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<AnimationItem | null>(null)
  const [progress, setProgress] = useState(0)

  /* ── Load Lottie ──────────────────────────────────────────────────── */
  useEffect(() => {
    if (!lottieContainerRef.current) return
    const anim = lottie.loadAnimation({
      container: lottieContainerRef.current,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      path: '/brand_assets/lottie.json',
    })
    animRef.current = anim
    return () => anim.destroy()
  }, [])

  /* ── Scroll → progress (0–1) ──────────────────────────────────────── */
  const handleScroll = useCallback(() => {
    const el = sectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const sectionH = el.offsetHeight
    const viewH = window.innerHeight
    const raw = (-rect.top) / (sectionH - viewH)
    setProgress(clamp01(raw))
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  /* ── Sync Lottie to scroll progress ───────────────────────────────── */
  useEffect(() => {
    const anim = animRef.current
    if (!anim || !anim.totalFrames) return
    const frame = progress * (anim.totalFrames - 1)
    anim.goToAndStop(frame, true)
  }, [progress])

  /* ── Per-block opacity based on scroll progress ───────────────────── */
  const getBlockStyle = (index: number): React.CSSProperties => {
    const centers = [0.0, 0.50, 1.0]
    const center = centers[index] ?? 0
    const fadeWidth = 0.28

    const dist = Math.abs(progress - center)
    const opacity = clamp01(1 - dist / fadeWidth)
    const translateY = (1 - opacity) * 20
    const scale = 0.97 + opacity * 0.03

    return {
      opacity,
      transform: `translateY(${translateY}px) scale(${scale})`,
      pointerEvents: opacity < 0.1 ? 'none' : 'auto',
    } as React.CSSProperties
  }

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: '300vh' }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* ── Layer 1: Lottie background (z-index: 1) ────────────────── */}
        <div
          ref={lottieContainerRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 1 }}
        />

        {/* ── Layer 2: Text overlay container (z-index: 50) ──────────── */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 50 }}
        >
          {/* Left-side blocks */}
          {showcaseBlocks
            .filter((b) => b.side === 'left')
            .map((block) => {
              const realIndex = showcaseBlocks.indexOf(block)
              return (
                <div
                  key={block.title}
                  className="absolute left-0 top-0 bottom-0 flex items-center justify-end pointer-events-none"
                  style={{ width: '35%', paddingRight: 'clamp(1.5rem, 3vw, 3.5rem)' }}
                >
                  <TextBlock
                    block={block}
                    style={getBlockStyle(realIndex)}
                    align="right"
                  />
                </div>
              )
            })}

          {/* Right-side blocks */}
          {showcaseBlocks
            .filter((b) => b.side === 'right')
            .map((block) => {
              const realIndex = showcaseBlocks.indexOf(block)
              return (
                <div
                  key={block.title}
                  className="absolute right-0 top-0 bottom-0 flex items-center justify-start pointer-events-none"
                  style={{ width: '35%', paddingLeft: 'clamp(1.5rem, 3vw, 3.5rem)' }}
                >
                  <TextBlock
                    block={block}
                    style={getBlockStyle(realIndex)}
                    align="left"
                  />
                </div>
              )
            })}

          {/* Mobile: text below phone */}
          <div className="md:hidden absolute bottom-8 left-0 right-0 px-6">
            {showcaseBlocks.map((block, i) => (
              <div
                key={block.title}
                className="absolute bottom-0 left-6 right-6 text-center"
                style={getBlockStyle(i)}
              >
                <div className="flex justify-center mb-3">
                  <div className="text-teal">{block.icon}</div>
                </div>
                <h3
                  className="font-serif font-light text-brand leading-tight mb-2"
                  style={{
                    fontSize: 'clamp(1.4rem, 5vw, 2rem)',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {block.title}
                </h3>
                <p className="font-sans font-light text-brand/70 leading-[1.7] text-sm max-w-sm mx-auto">
                  {block.description}
                </p>
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            style={{ opacity: clamp01(1 - progress * 6) }}
            aria-hidden="true"
          >
            <span className="font-sans text-xs tracking-[0.18em] uppercase text-brand/70 font-medium">
              Scroll to explore
            </span>
            <div className="w-5 h-8 rounded-full border border-brand/15 flex items-start justify-center pt-1.5">
              <div
                className="w-1 h-2 rounded-full bg-teal/40"
                style={{ animation: 'scrollHint 2s ease-in-out infinite' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
