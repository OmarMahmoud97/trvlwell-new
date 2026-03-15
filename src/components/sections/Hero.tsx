import React, { useRef, useState, useEffect } from 'react'
import lottie, { type AnimationItem } from 'lottie-web'
import lottieData from '@assets/lottie.json'
import bgVideo from '@assets/backgroundvideo.mp4'
import { LogoReveal } from '../LogoReveal'
import { Button } from '../ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Scroll breakpoints (0–1 over 600vh) ─────────────────────────────
// S1 = hero headline, S2 = lottie animation, S3 = partnership text

const S1_FADE_START = 0.10
const S1_FADE_END   = 0.16
const S2_FADE_IN    = 0.14
const S2_VISIBLE    = 0.20   // lottie free-scroll zone begins
const LOTTIE_END    = 0.72   // lottie free-scroll zone ends
const S2_FADE_OUT   = 0.76
const S3_FADE_IN    = 0.74
const S3_VISIBLE    = 0.80

// ── Floating particles ──────────────────────────────────────────────

interface Particle {
  id: number
  type: 'compass' | 'ring' | 'dot' | 'wave' | 'plus' | 'diamond'
  x: string; y: string; size: number; delay: number; duration: number; opacity: number
}

const PARTICLES: Particle[] = [
  { id: 0, type: 'compass', x: '8%',  y: '18%', size: 28, delay: 0,   duration: 18, opacity: 0.12 },
  { id: 1, type: 'ring',    x: '88%', y: '22%', size: 20, delay: 2,   duration: 22, opacity: 0.1  },
  { id: 2, type: 'dot',     x: '15%', y: '72%', size: 6,  delay: 1,   duration: 14, opacity: 0.18 },
  { id: 3, type: 'wave',    x: '78%', y: '68%', size: 32, delay: 3,   duration: 20, opacity: 0.08 },
  { id: 4, type: 'plus',    x: '92%', y: '48%', size: 14, delay: 0.5, duration: 16, opacity: 0.1  },
  { id: 5, type: 'diamond', x: '5%',  y: '45%', size: 12, delay: 4,   duration: 19, opacity: 0.12 },
  { id: 6, type: 'dot',     x: '42%', y: '12%', size: 4,  delay: 2.5, duration: 12, opacity: 0.15 },
  { id: 7, type: 'ring',    x: '55%', y: '82%', size: 16, delay: 1.5, duration: 17, opacity: 0.09 },
  { id: 8, type: 'plus',    x: '28%', y: '88%', size: 10, delay: 3.5, duration: 15, opacity: 0.11 },
  { id: 9, type: 'diamond', x: '68%', y: '14%', size: 10, delay: 0.8, duration: 21, opacity: 0.1  },
]

const ParticleSVG: React.FC<{ type: Particle['type']; size: number }> = ({ type, size }) => {
  switch (type) {
    case 'compass':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="0.5" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="0.5" />
          <path d="M12 6l1.5 4.5L12 12l-1.5-1.5z" fill="currentColor" opacity="0.5" />
        </svg>
      )
    case 'ring':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.6" />
          <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 3" />
        </svg>
      )
    case 'dot':
      return (
        <svg width={size} height={size} viewBox="0 0 8 8" fill="none" aria-hidden="true">
          <circle cx="4" cy="4" r="3" fill="currentColor" />
        </svg>
      )
    case 'wave':
      return (
        <svg width={size} height={size * 0.5} viewBox="0 0 48 24" fill="none" aria-hidden="true">
          <path d="M0 12 Q8 4 16 12 Q24 20 32 12 Q40 4 48 12" stroke="currentColor" strokeWidth="0.8" fill="none" />
          <path d="M0 18 Q8 10 16 18 Q24 26 32 18 Q40 10 48 18" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.5" />
        </svg>
      )
    case 'plus':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="0.7" />
        </svg>
      )
    case 'diamond':
      return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 1L15 8L8 15L1 8Z" stroke="currentColor" strokeWidth="0.7" fill="none" />
        </svg>
      )
  }
}

const FloatingParticles: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('.hero-particle').forEach((node, i) => {
        const p = PARTICLES[i]
        if (!p) return
        gsap.to(node, {
          y: 'random(-20, 20)', x: 'random(-12, 12)', rotation: 'random(-15, 15)',
          duration: p.duration, delay: p.delay, repeat: -1, yoyo: true, ease: 'sine.inOut',
        })
        gsap.to(node, {
          opacity: p.opacity * 0.4,
          duration: p.duration * 0.6, delay: p.delay + 1, repeat: -1, yoyo: true, ease: 'sine.inOut',
        })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {PARTICLES.map((p) => (
        <div key={p.id} className="hero-particle absolute text-mist"
          style={{ left: p.x, top: p.y, opacity: p.opacity, willChange: 'transform, opacity' }}>
          <ParticleSVG type={p.type} size={p.size} />
        </div>
      ))}
    </div>
  )
}

// ── Shared styles ───────────────────────────────────────────────────

const PANEL_CLS = 'absolute inset-0 flex flex-col items-center justify-center px-6 text-center'

// Stronger text glow compensates for the lighter overlay — keeps WCAG AA contrast
// without dimming the video. Layered: crisp edge → mid halo → wide ambient glow.
const TEXT_SHADOW = [
  '0 1px 3px rgba(1,14,24,0.9)',     // tight crisp edge
  '0 2px 12px rgba(1,14,24,0.7)',    // mid halo
  '0 4px 40px rgba(1,14,24,0.5)',    // wide ambient
  '0 0 80px rgba(1,14,24,0.25)',     // atmospheric bloom
].join(', ')

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-4 mb-8">
    <div className="w-10 h-px bg-mist/60" />
    <span className="font-sans text-xs tracking-widest uppercase text-mist/90">{children}</span>
    <div className="w-10 h-px bg-mist/60" />
  </div>
)

// ── Hero ─────────────────────────────────────────────────────────────

export const Hero: React.FC = () => {
  const sectionRef         = useRef<HTMLDivElement>(null)
  const videoRef           = useRef<HTMLVideoElement>(null)
  const s1Ref              = useRef<HTMLDivElement>(null)
  const s2Ref              = useRef<HTMLDivElement>(null)
  const s3Ref              = useRef<HTMLDivElement>(null)
  const lottieContainerRef = useRef<HTMLDivElement>(null)
  const lottieAnimRef      = useRef<AnimationItem | null>(null)
  const scrollHintRef      = useRef<HTMLDivElement>(null)
  const progressBarRef     = useRef<HTMLDivElement>(null)
  const dotRefs            = useRef<(HTMLDivElement | null)[]>([null, null, null])
  const featureRefs        = useRef<(HTMLDivElement | null)[]>([null, null, null])

  // Smooth video scrub state — lerped in a RAF loop for jitter-free playback
  const videoTargetTime = useRef(0)
  const videoCurrentTime = useRef(0)
  const videoRafId = useRef<number | null>(null)

  const [introComplete, setIntroComplete] = useState(false)

  // ── Lottie init ────────────────────────────────────────────────────
  useEffect(() => {
    if (!introComplete) return
    const container = lottieContainerRef.current
    if (!container) return
    const anim = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      animationData: lottieData,
    })
    anim.goToAndStop(0, true)
    lottieAnimRef.current = anim
    return () => { anim.destroy(); lottieAnimRef.current = null }
  }, [introComplete])

  // ── Scroll-driven video RAF loop ──────────────────────────────────
  // Lerps video.currentTime toward the target to avoid frame-skip jitter.
  // The browser decodes the nearest keyframe + delta, so small incremental
  // seeks are far smoother than large jumps.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Pause the video — we control currentTime manually
    video.pause()

    const LERP = 0.12 // smoothing factor (lower = smoother, higher = more responsive)

    const tick = () => {
      const target = videoTargetTime.current
      const current = videoCurrentTime.current
      const delta = target - current

      // Only seek when the difference is perceptible (> 1 frame at 24fps ≈ 0.02s)
      if (Math.abs(delta) > 0.01) {
        const next = current + delta * LERP
        videoCurrentTime.current = next
        video.currentTime = next
      }

      videoRafId.current = requestAnimationFrame(tick)
    }

    videoRafId.current = requestAnimationFrame(tick)
    return () => {
      if (videoRafId.current) cancelAnimationFrame(videoRafId.current)
    }
  }, [])

  // ── Master scroll animation ────────────────────────────────────────
  useEffect(() => {
    if (!introComplete) return
    const section = sectionRef.current
    const s1 = s1Ref.current
    const s2 = s2Ref.current
    const s3 = s3Ref.current
    if (!section || !s1 || !s2 || !s3) return

    // Get video duration (fallback 15s if metadata hasn't loaded yet)
    const video = videoRef.current
    const videoDuration = (video && video.duration && isFinite(video.duration))
      ? video.duration
      : 15

    const ctx = gsap.context(() => {
      // ── Helper: lerp a value between two progress breakpoints ──
      const range = (p: number, lo: number, hi: number) =>
        Math.max(0, Math.min(1, (p - lo) / (hi - lo)))

      // Apply panel states for a given scroll progress (0–1)
      const applyProgress = (p: number) => {
        // S1: visible 0–S1_FADE_START, fades out by S1_FADE_END
        const s1t = p < S1_FADE_START ? 0 : range(p, S1_FADE_START, S1_FADE_END)
        s1.style.opacity = String(1 - s1t)
        s1.style.transform = `translateY(${-20 * s1t}px)`
        s1.style.pointerEvents = s1t < 0.5 ? 'auto' : 'none'

        // S2: fades in S2_FADE_IN–S2_VISIBLE, visible, fades out LOTTIE_END–S2_FADE_OUT
        let s2o = 0
        let s2y = 24
        if (p >= S2_FADE_IN && p < S2_VISIBLE) {
          const t = range(p, S2_FADE_IN, S2_VISIBLE)
          s2o = t
          s2y = 24 * (1 - t)
        } else if (p >= S2_VISIBLE && p <= LOTTIE_END) {
          s2o = 1
          s2y = 0
        } else if (p > LOTTIE_END && p < S2_FADE_OUT) {
          const t = range(p, LOTTIE_END, S2_FADE_OUT)
          s2o = 1 - t
          s2y = -16 * t
        }
        s2.style.opacity = String(s2o)
        s2.style.transform = `translateY(${s2y}px)`

        // S3: fades in S3_FADE_IN–S3_VISIBLE, stays visible
        let s3o = 0
        let s3y = 24
        if (p >= S3_FADE_IN && p < S3_VISIBLE) {
          const t = range(p, S3_FADE_IN, S3_VISIBLE)
          s3o = t
          s3y = 24 * (1 - t)
        } else if (p >= S3_VISIBLE) {
          s3o = 1
          s3y = 0
        }
        s3.style.opacity = String(s3o)
        s3.style.transform = `translateY(${s3y}px)`

        // ── Feature text blocks (fade in/out during lottie zone) ──
        // Lottie zone: S2_VISIBLE (0.20) – LOTTIE_END (0.72)
        // Map to local 0–1 within that zone
        const lottieZoneLen = LOTTIE_END - S2_VISIBLE
        const localP = (p - S2_VISIBLE) / lottieZoneLen  // -∞ to +∞, clamped per block
        const featureCenters = [0.12, 0.50, 0.88]
        const featureFadeW = 0.22
        featureRefs.current.forEach((el, i) => {
          if (!el) return
          const clp = Math.max(0, Math.min(1, localP))
          const dist = Math.abs(clp - featureCenters[i])
          const fo = Math.max(0, Math.min(1, 1 - dist / featureFadeW))
          // Only show when S2 itself is visible
          const gated = s2o * fo
          el.style.opacity = String(gated)
          el.style.transform = `translateY(${(1 - fo) * 18}px)`
        })

        // ── Lottie scrub ──
        const anim = lottieAnimRef.current
        if (anim) {
          let lp = 0
          if (p >= S2_VISIBLE && p <= LOTTIE_END) {
            lp = (p - S2_VISIBLE) / (LOTTIE_END - S2_VISIBLE)
          } else if (p > LOTTIE_END) {
            lp = 1
          }
          anim.goToAndStop(Math.round(lp * (anim.totalFrames - 1)), true)
        }

        // ── Chapter dots ──
        const activeIdx = s3o > 0.5 ? 2 : s2o > 0.5 ? 1 : 0
        dotRefs.current.forEach((dot, i) => {
          if (!dot) return
          const on = i === activeIdx
          dot.style.height = on ? '28px' : '8px'
          dot.style.background = on
            ? 'rgba(159,255,203,0.75)'
            : 'rgba(159,255,203,0.22)'
        })

        // ── Scroll hint ──
        const hint = scrollHintRef.current
        if (hint) hint.style.opacity = String(Math.max(0, 1 - p / 0.03))

        // ── Progress bar ──
        const bar = progressBarRef.current
        if (bar) bar.style.transform = `scaleY(${p})`

        // ── Video scrub — map scroll progress to video time ──
        videoTargetTime.current = p * videoDuration
      }

      // Set initial state
      applyProgress(0)

      // ── ScrollTrigger ──────────────────────────────────────────────
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,

        snap: {
          snapTo: (progress: number, self?: ScrollTrigger) => {
            // Lottie free-scroll zone — no snapping
            if (progress >= S2_VISIBLE && progress <= LOTTIE_END - 0.03) return progress

            const points = [0, S2_VISIBLE, 0.88]

            // Already on a snap point — stay put
            const exact = points.find(p => Math.abs(progress - p) < 0.005)
            if (exact !== undefined) return exact

            const dir = self?.direction ?? 1

            // Past lottie → snap forward to S3 or back into lottie zone
            if (progress > LOTTIE_END - 0.03 && progress < 0.88) {
              return dir > 0 ? 0.88 : LOTTIE_END - 0.04
            }

            // Directional snap to nearest point
            const ahead = dir > 0
              ? points.filter(p => p > progress + 0.01)
              : points.filter(p => p < progress - 0.01)
            return ahead.length > 0
              ? ahead.reduce((b, p) => Math.abs(p - progress) < Math.abs(b - progress) ? p : b)
              : progress
          },
          duration: { min: 0.35, max: 0.7 },
          delay: 0.08,
          ease: 'power2.inOut',
        },

        onUpdate: (self) => applyProgress(self.progress),
      })
    }, section)

    return () => ctx.revert()
  }, [introComplete])

  // ── Render ─────────────────────────────────────────────────────────

  return (
    <section
      ref={sectionRef}
      style={{ height: '600vh' }}
      className="relative"
      aria-label="Hero introduction"
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Background video — scroll-driven via lerped currentTime */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>

        {/* Light overlay — lets the video show through, text shadows carry readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to bottom, rgba(1,14,24,0.03) 0%, rgba(1,14,24,0.08) 50%, rgba(1,14,24,0.15) 80%, rgba(1,14,24,0.28) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Floating particles */}
        {introComplete && <FloatingParticles />}

        {/* ── Content panels ── */}
        {introComplete && (
          <div className="absolute inset-0">

            {/* S1 — Hero headline */}
            <div ref={s1Ref} className={PANEL_CLS} style={{ textShadow: TEXT_SHADOW }}>
              <Eyebrow>The Travel Wellness Platform</Eyebrow>
              <h1
                className="font-serif font-light text-ivory-light leading-[1.05] mb-6"
                style={{ fontSize: 'clamp(2.2rem, 5vw, 6.2rem)' }}
              >
                Helping your customers
                <br />
                travel{' '}
                <em className="italic font-light" style={{ color: '#9FFFCB' }}>well.</em>
              </h1>
              <p
                className="font-sans font-light text-ivory-light/85 max-w-xl leading-relaxed mb-10"
                style={{ fontSize: 'clamp(0.92rem, 1.8vw, 1.05rem)' }}
              >
                TrvlWell integrates into your existing platform or functions as a
                stand-alone app — giving travellers personalised wellness support at
                every stage of their journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Button variant="light" size="lg" to="/why-trvlwell">
                  Explore the Platform
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  to="/contact-us"
                  className="!text-ivory-light/90 !border-ivory-light/30 hover:!bg-ivory-light/12"
                >
                  Get in Touch
                </Button>
              </div>
            </div>

            {/* S2 — Lottie animation (scroll-driven) + feature text blocks */}
            <div
              ref={s2Ref}
              className="absolute inset-0"
              style={{ opacity: 0, pointerEvents: 'none' }}
            >
              {/* Lottie — centred */}
              <div
                className="absolute inset-0 flex items-center justify-center"
              >
                <div
                  ref={lottieContainerRef}
                  style={{
                    width: 'min(70vw, 460px)',
                    height: 'calc(76vh - 53px)',
                  }}
                  aria-label="Health. Routine. Discovery. Integration."
                  role="img"
                />
              </div>

              {/* Feature text blocks — frosted glass cards that fade in/out */}
              {/* Block 0: Engaging content — left */}
              <div
                ref={(el) => { featureRefs.current[0] = el }}
                className="absolute left-0 top-0 bottom-0 hidden md:flex items-center justify-end pointer-events-none"
                style={{ width: '32%', opacity: 0, paddingRight: 'clamp(1rem, 2.5vw, 2.5rem)' }}
              >
                <div
                  className="relative max-w-[360px] rounded-2xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(2,43,59,0.82) 0%, rgba(30,122,140,0.45) 100%)',
                    backdropFilter: 'blur(28px) saturate(1.5)',
                    WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
                    border: '1px solid rgba(159,255,203,0.18)',
                    boxShadow: '0 12px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)',
                    padding: 'clamp(1.25rem, 2vw, 2rem)',
                  }}
                >
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(159,255,203,0.4), transparent)' }} />
                  {/* Inner glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(159,255,203,0.06) 0%, transparent 70%)' }} />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(159,255,203,0.1)', border: '1px solid rgba(159,255,203,0.15)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M12 2L14 9.5L22 12L14 14.5L12 22L10 14.5L2 12L10 9.5L12 2Z" stroke="#9FFFCB" strokeWidth="1.2" fill="rgba(159,255,203,0.15)" />
                        </svg>
                      </div>
                      <span className="font-sans text-xs font-medium tracking-[0.15em] uppercase text-mist/90">Feature</span>
                    </div>
                    <h3 className="font-serif font-light text-ivory-light leading-[1.1] mb-3" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2.1rem)', letterSpacing: '-0.03em' }}>
                      Engaging content
                    </h3>
                    <p className="font-sans font-light text-ivory-light/75 leading-[1.7] text-[0.875rem]">
                      Enhance customer interaction with wellness content designed to help users feel their best.
                    </p>
                  </div>
                </div>
              </div>

              {/* Block 1: Holistic offerings — right */}
              <div
                ref={(el) => { featureRefs.current[1] = el }}
                className="absolute right-0 top-0 bottom-0 hidden md:flex items-center justify-start pointer-events-none"
                style={{ width: '32%', opacity: 0, paddingLeft: 'clamp(1rem, 2.5vw, 2.5rem)' }}
              >
                <div
                  className="relative max-w-[360px] rounded-2xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(2,43,59,0.82) 0%, rgba(30,122,140,0.45) 100%)',
                    backdropFilter: 'blur(28px) saturate(1.5)',
                    WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
                    border: '1px solid rgba(159,255,203,0.18)',
                    boxShadow: '0 12px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)',
                    padding: 'clamp(1.25rem, 2vw, 2rem)',
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(159,255,203,0.4), transparent)' }} />
                  <div className="absolute top-0 left-0 w-24 h-24 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(159,255,203,0.06) 0%, transparent 70%)' }} />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(159,255,203,0.1)', border: '1px solid rgba(159,255,203,0.15)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M6 14C3.5 14 2 12 2 10.5C2 9 3.5 7 6 7C6 4 8.5 2 12 2C15.5 2 18 4 18 7C20 7 22 8.5 22 10.5C22 12.5 20 14 18 14" stroke="#9FFFCB" strokeWidth="1.2" fill="rgba(159,255,203,0.1)" />
                          <path d="M12 19L10 16.5C8.5 15 7 13.5 7 12C7 10.8 8.1 10 9.2 10C10.1 10 11 10.5 12 11.8C13 10.5 13.9 10 14.8 10C15.9 10 17 10.8 17 12C17 13.5 15.5 15 14 16.5L12 19Z" stroke="#9FFFCB" strokeWidth="1.2" fill="rgba(159,255,203,0.1)" />
                        </svg>
                      </div>
                      <span className="font-sans text-xs font-medium tracking-[0.15em] uppercase text-mist/90">Wellness</span>
                    </div>
                    <h3 className="font-serif font-light text-ivory-light leading-[1.1] mb-3" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2.1rem)', letterSpacing: '-0.03em' }}>
                      Holistic offerings
                    </h3>
                    <p className="font-sans font-light text-ivory-light/75 leading-[1.7] text-[0.875rem]">
                      Support well-being with movement sessions, jet lag management, nutrition advice, and relaxation techniques.
                    </p>
                  </div>
                </div>
              </div>

              {/* Block 2: Interactive wellness — left */}
              <div
                ref={(el) => { featureRefs.current[2] = el }}
                className="absolute left-0 top-0 bottom-0 hidden md:flex items-center justify-end pointer-events-none"
                style={{ width: '32%', opacity: 0, paddingRight: 'clamp(1rem, 2.5vw, 2.5rem)' }}
              >
                <div
                  className="relative max-w-[360px] rounded-2xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(2,43,59,0.82) 0%, rgba(30,122,140,0.45) 100%)',
                    backdropFilter: 'blur(28px) saturate(1.5)',
                    WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
                    border: '1px solid rgba(159,255,203,0.18)',
                    boxShadow: '0 12px 48px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)',
                    padding: 'clamp(1.25rem, 2vw, 2rem)',
                  }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(159,255,203,0.4), transparent)' }} />
                  <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(159,255,203,0.05) 0%, transparent 70%)' }} />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(159,255,203,0.1)', border: '1px solid rgba(159,255,203,0.15)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="M12 2L14 9.5L22 12L14 14.5L12 22L10 14.5L2 12L10 9.5L12 2Z" stroke="#9FFFCB" strokeWidth="1.2" fill="rgba(159,255,203,0.15)" />
                        </svg>
                      </div>
                      <span className="font-sans text-xs font-medium tracking-[0.15em] uppercase text-mist/90">Interactive</span>
                    </div>
                    <h3 className="font-serif font-light text-ivory-light leading-[1.1] mb-3" style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2.1rem)', letterSpacing: '-0.03em' }}>
                      Interactive wellness
                    </h3>
                    <p className="font-sans font-light text-ivory-light/75 leading-[1.7] text-[0.875rem]">
                      Drive user activity with expert-led, video nutrition content that supports health.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* S3 — Partnership text */}
            <div
              ref={s3Ref}
              className={PANEL_CLS}
              style={{ opacity: 0, pointerEvents: 'none', textShadow: TEXT_SHADOW }}
            >
              <Eyebrow>A Partnership Between Leaders</Eyebrow>
              <h2
                className="font-serif font-light text-ivory-light leading-[1.1] mb-8 max-w-3xl"
                style={{ fontSize: 'clamp(1.8rem, 4.5vw, 4.5rem)' }}
              >
                Where travel meets
                <br />
                <em className="italic font-light" style={{ color: '#9FFFCB' }}>
                  well-being.
                </em>
              </h2>
              <p
                className="font-sans font-light text-ivory-light/80 max-w-lg leading-relaxed"
                style={{ fontSize: 'clamp(0.9rem, 1.7vw, 1.05rem)' }}
              >
                Born from a partnership between Collinson — the global leader in travel
                experiences — and WithU, an industry-leading fitness and wellness platform.
              </p>
            </div>
          </div>
        )}

        {/* Scroll hint */}
        {introComplete && (
          <div
            ref={scrollHintRef}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
            aria-hidden="true"
          >
            <span className="font-sans text-xs tracking-widest uppercase text-ivory-light/80">
              Scroll
            </span>
            <div className="w-px h-10 bg-ivory-light/30 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full bg-ivory-light/70 animate-scroll-hint"
                style={{ height: '40%' }}
              />
            </div>
          </div>
        )}

        {/* Progress bar */}
        {introComplete && (
          <div
            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ width: '1px', height: '80px', background: 'rgba(159,255,203,0.12)' }}
            aria-hidden="true"
          >
            <div
              ref={progressBarRef}
              style={{
                width: '100%',
                height: '100%',
                background: 'rgba(159,255,203,0.5)',
                transformOrigin: 'top',
                transform: 'scaleY(0)',
              }}
            />
          </div>
        )}

        {/* Chapter dots */}
        {introComplete && (
          <nav
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4"
            style={{ opacity: 0.65 }}
            aria-label="Hero sections"
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                ref={(el) => { dotRefs.current[i] = el }}
                role="tab"
                aria-selected={false}
                aria-label={`Section ${i + 1}`}
                style={{
                  width: '2px',
                  height: '8px',
                  background: 'rgba(159,255,203,0.22)',
                  borderRadius: '2px',
                  transition:
                    'height 0.45s cubic-bezier(0.34,1.56,0.64,1), background 0.4s ease',
                }}
              />
            ))}
          </nav>
        )}

        {/* Logo intro */}
        {!introComplete && (
          <LogoReveal onComplete={() => setIntroComplete(true)} />
        )}
      </div>
    </section>
  )
}
