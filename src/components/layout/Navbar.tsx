import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LogoFull } from '../Logo'
import { gsap } from 'gsap'

const navLinks = [
  { label: 'Home',              to: '/',                          num: '01', sub: 'Where every journey begins', group: 'main' },
  { label: 'Explorer',          to: '/explorer',                  num: '02', sub: 'Global wellness and experiences for travellers', group: 'product' },
  { label: 'Jet Lag',           to: '/jet-lag',                   num: '03', sub: 'Reset your body clock with ease', group: 'product' },
  { label: 'AI Companion',      to: '/ai-travel-companion',       num: '04', sub: 'Travel smarter with Omira AI', group: 'product' },
  { label: 'Wellness Content',  to: '/wellness-content-nutrition', num: '05', sub: 'Feel better on the go', group: 'product' },
  { label: 'Why TrvlWell',      to: '/why-trvlwell',              num: '06', sub: 'Integrate wellness into your brand', group: 'company' },
  { label: 'Use Cases',         to: '/use-cases',                 num: '07', sub: 'See TrvlWell in action', group: 'company' },
  { label: 'About Us',          to: '/about-us',                  num: '08', sub: 'Our story & mission', group: 'company' },
  { label: 'Contact Us',        to: '/contact-us',                num: '09', sub: "Let's start a conversation", group: 'company' },
]

// ── Injected CSS ────────────────────────────────────────────────────────────
const NAVBAR_CSS = `
  @keyframes pillGlow {
    0%, 100% {
      box-shadow: 0 4px 32px rgba(1,14,24,0.5), 0 1px 8px rgba(1,14,24,0.3), 0 0 0 1px rgba(159,255,203,0.13);
    }
    50% {
      box-shadow: 0 6px 44px rgba(1,14,24,0.65), 0 2px 16px rgba(30,122,140,0.35), 0 0 0 1px rgba(159,255,203,0.32), 0 0 30px rgba(30,122,140,0.12);
    }
  }
  @keyframes orbDrift1 {
    0%, 100% { transform: translate(0px, 0px) scale(1); }
    33%       { transform: translate(48px, -38px) scale(1.04); }
    66%       { transform: translate(-22px, 24px) scale(0.97); }
  }
  @keyframes orbDrift2 {
    0%, 100% { transform: translate(0px, 0px) scale(1); }
    45%       { transform: translate(-42px, 32px) scale(1.06); }
  }
  @keyframes orbDrift3 {
    0%, 100% { transform: translate(0px, 0px) scale(1); }
    55%       { transform: translate(30px, 45px) scale(0.95); }
  }
  @keyframes scanShimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  /* Nav link row hover effects */
  .tw-nav-row {
    position: relative;
    overflow: hidden;
  }
  .tw-nav-sweep {
    position: absolute;
    bottom: 0; left: 0;
    height: 1px; width: 0;
    background: linear-gradient(90deg, transparent 0%, rgba(159,255,203,0.55) 30%, rgba(159,255,203,0.55) 70%, transparent 100%);
    transition: width 0.55s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: none;
    z-index: 1;
  }
  .tw-nav-row:hover .tw-nav-sweep {
    width: 100%;
  }
  .tw-nav-num {
    display: inline-block;
    transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .tw-nav-row:hover .tw-nav-num {
    transform: translateX(9px);
  }
  .tw-nav-heading-wrap {
    transition: transform 0.32s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .tw-nav-row:hover .tw-nav-heading-wrap {
    transform: translateX(5px);
  }
  .tw-nav-arrow {
    opacity: 0;
    transform: translateX(-12px);
    transition: opacity 0.22s ease 0.06s, transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1) 0.06s;
    display: inline-block;
    margin-left: 10px;
    vertical-align: middle;
    font-size: 1.3rem;
    line-height: 1;
    color: rgba(159,255,203,0.7);
  }
  .tw-nav-row:hover .tw-nav-arrow {
    opacity: 1;
    transform: translateX(0px);
  }
  .tw-nav-sub {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1) 0.04s, opacity 0.25s ease 0.04s;
  }
  .tw-nav-row:hover .tw-nav-sub {
    transform: translateX(5px);
  }

  /* Mobile menu layout */
  @media (max-width: 767px) {
    .tw-menu-overlay {
      flex-direction: column !important;
      cursor: auto !important;
    }
    .tw-menu-links {
      flex: 1 1 auto !important;
      padding-top: 80px !important;
      padding-left: clamp(24px, 6vw, 40px) !important;
      padding-right: 24px !important;
    }
    .tw-menu-panel {
      display: none !important;
    }
    .tw-custom-cursor {
      display: none !important;
    }
  }

  /* Pill shimmer border  */
  .tw-pill-shimmer {
    position: absolute;
    inset: 0;
    border-radius: 60px;
    pointer-events: none;
    background: linear-gradient(
      105deg,
      transparent 30%,
      rgba(159,255,203,0.18) 50%,
      transparent 70%
    );
    background-size: 200% 100%;
    animation: scanShimmer 4s ease-in-out infinite;
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .tw-pill-scrolled .tw-pill-shimmer {
    opacity: 1;
  }
`

// ── Abstract visual panels ─────────────────────────────────────────────────

const PanelHome = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 80% at 50% 40%, #1E7A8C 0%, #022B3B 50%, #011220 100%)' }} />
    <svg viewBox="0 0 500 500" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.35 }}>
      <defs>
        <radialGradient id="glow-home" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9FFFCB" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#9FFFCB" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[80, 130, 180, 230, 280].map((r, i) => (
        <circle key={r} cx="250" cy="250" r={r} fill="none" stroke="#9FFFCB" strokeWidth={i === 2 ? 0.8 : 0.4} opacity={0.6 - i * 0.1} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        return <line key={i} x1="250" y1="250" x2={250 + Math.cos(angle) * 280} y2={250 + Math.sin(angle) * 280} stroke="#9FFFCB" strokeWidth="0.3" opacity="0.3" />
      })}
      <circle cx="250" cy="250" r="6" fill="#9FFFCB" opacity="0.7" />
      <circle cx="250" cy="250" r="3" fill="#F4F0E8" opacity="0.9" />
    </svg>
    <div style={{ position: 'absolute', bottom: '12%', left: 0, right: 0, textAlign: 'center' }}>
      <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(184, 212, 220, 0.85)' }}>
        Where every journey begins
      </span>
    </div>
  </div>
)

const PanelFeatures = () => {
  const nodes = [[250,160],[160,210],[340,210],[120,310],[250,340],[380,310],[200,440],[300,440]]
  const edges: [number,number][] = [[0,1],[0,2],[1,3],[1,4],[2,4],[2,5],[3,6],[4,6],[4,7],[5,7]]
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #011E2A 0%, #022B3B 60%, #0A3A50 100%)' }} />
      <svg viewBox="0 0 500 500" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.55 }}>
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#9FFFCB" strokeWidth="0.6" opacity="0.4" />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="14" fill="#022B3B" stroke="#9FFFCB" strokeWidth="0.8" opacity="0.7" />
            <circle cx={x} cy={y} r="3" fill="#9FFFCB" opacity="0.8" />
          </g>
        ))}
      </svg>
      <div style={{ position: 'absolute', bottom: '12%', left: 0, right: 0, textAlign: 'center' }}>
        <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(184, 212, 220, 0.85)' }}>
          The platform that moves with you
        </span>
      </div>
    </div>
  )
}

const PanelAbout = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #011E2A 0%, #1E7A8C 60%, #1E7A8C 100%)' }} />
    <svg viewBox="0 0 500 500" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.4 }}>
      {[
        'M 0 320 Q 100 260 200 290 Q 320 320 500 250',
        'M 0 360 Q 120 300 250 330 Q 370 355 500 295',
        'M 0 395 Q 140 340 280 368 Q 390 390 500 340',
        'M 0 430 Q 160 380 300 405 Q 410 425 500 385',
        'M 0 460 Q 180 415 320 440 Q 430 460 500 425',
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#9FFFCB" strokeWidth="0.7" opacity={0.8 - i * 0.12} />
      ))}
    </svg>
    <div style={{ position: 'absolute', top: '18%', left: 0, right: 0, textAlign: 'center' }}>
      <span style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '3.5rem', color: 'rgba(184, 212, 220, 0.12)', lineHeight: 1 }}>
        Our story.
      </span>
    </div>
    <div style={{ position: 'absolute', bottom: '12%', left: 0, right: 0, textAlign: 'center' }}>
      <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(184, 212, 220, 0.85)' }}>
        Our story & mission
      </span>
    </div>
  </div>
)

const PanelContact = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #010E18 0%, #011E2A 70%, #022B3B 100%)' }} />
    <div style={{ position: 'relative', textAlign: 'center' }}>
      <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: 'clamp(5rem, 10vw, 9rem)', color: 'rgba(184, 212, 220, 0.07)', lineHeight: 0.9, letterSpacing: '-0.02em', userSelect: 'none' }}>
        Hello.
      </div>
      <div style={{ marginTop: '32px', width: '40px', height: '1px', background: 'rgba(159,255,203,0.25)', margin: '24px auto 0' }} />
    </div>
    <div style={{ position: 'absolute', bottom: '12%', left: 0, right: 0, textAlign: 'center' }}>
      <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(184, 212, 220, 0.85)' }}>
        Let's start a conversation
      </span>
    </div>
  </div>
)

const panels: Record<string, React.FC> = {
  '/':                          PanelHome,
  '/explorer':                  PanelFeatures,
  '/ai-travel-companion':       PanelFeatures,
  '/jet-lag':                   PanelFeatures,
  '/wellness-content-nutrition': PanelFeatures,
  '/why-trvlwell':              PanelFeatures,
  '/use-cases':                 PanelFeatures,
  '/about-us':                  PanelAbout,
  '/contact-us':                PanelContact,
}

// ── Component ──────────────────────────────────────────────────────────────

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled]         = useState(false)
  const [menuOpen, setMenuOpen]         = useState(false)
  const [hoveredPanel, setHoveredPanel] = useState<string | null>(null)
  const [displayedPanel, setDisplayedPanel] = useState<string | null>(null)
  const location = useLocation()

  const overlayRef    = useRef<HTMLDivElement>(null)
  const linksRef      = useRef<HTMLDivElement>(null)
  const rightPanelRef = useRef<HTMLDivElement>(null)
  const isAnimating   = useRef(false)

  // Custom cursor refs
  const cursorRef    = useRef<HTMLDivElement>(null)
  const cursorRaf    = useRef<number>(0)
  const cursorPos    = useRef({ x: -200, y: -200 })
  const cursorTarget = useRef({ x: -200, y: -200 })
  const cursorReady  = useRef(false)

  // ── Scroll listener ────────────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ── Close on route change ──────────────────────────────────────────────
  useEffect(() => {
    if (menuOpen) closeMenu()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location])

  // ── Custom cursor lerp ─────────────────────────────────────────────────
  useEffect(() => {
    if (!menuOpen) {
      cancelAnimationFrame(cursorRaf.current)
      return
    }

    const handleMove = (e: MouseEvent) => {
      if (!cursorReady.current) {
        cursorPos.current = { x: e.clientX, y: e.clientY }
        cursorReady.current = true
      }
      cursorTarget.current = { x: e.clientX, y: e.clientY }
    }

    const tick = () => {
      cursorPos.current.x += (cursorTarget.current.x - cursorPos.current.x) * 0.13
      cursorPos.current.y += (cursorTarget.current.y - cursorPos.current.y) * 0.13
      if (cursorRef.current) {
        cursorRef.current.style.left = `${cursorPos.current.x}px`
        cursorRef.current.style.top  = `${cursorPos.current.y}px`
      }
      cursorRaf.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    cursorRaf.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(cursorRaf.current)
    }
  }, [menuOpen])

  // ── Panel crossfade ────────────────────────────────────────────────────
  useEffect(() => {
    if (hoveredPanel === displayedPanel) return
    const panel = rightPanelRef.current
    if (!panel || !menuOpen) {
      setDisplayedPanel(hoveredPanel)
      return
    }

    gsap.to(panel, {
      opacity: 0, scale: 0.96, duration: 0.18, ease: 'power2.in',
      onComplete: () => {
        setDisplayedPanel(hoveredPanel)
        gsap.to(panel, { opacity: 1, scale: 1, duration: 0.38, ease: 'power2.out' })
      },
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoveredPanel])

  // ── Clip-path helpers ──────────────────────────────────────────────────
  const getPillClip = useCallback(() => {
    const vw   = window.innerWidth
    const vh   = window.innerHeight
    const pillW = Math.min(400, vw - 48)
    const pillL = Math.round((vw - pillW) / 2)
    const pillR = vw - pillL - pillW
    return `inset(20px ${pillR}px ${vh - 78}px ${pillL}px round 60px)`
  }, [])

  // ── Open menu ──────────────────────────────────────────────────────────
  const openMenu = useCallback(() => {
    const overlay = overlayRef.current
    const links   = linksRef.current
    if (!overlay || !links || isAnimating.current) return
    isAnimating.current = true

    // Reset cursor
    cursorReady.current = false
    cursorPos.current   = { x: -200, y: -200 }
    cursorTarget.current = { x: -200, y: -200 }

    setMenuOpen(true)
    setHoveredPanel(location.pathname)
    setDisplayedPanel(location.pathname)

    gsap.set(overlay, { clipPath: getPillClip(), visibility: 'visible', opacity: 1 })

    const tl = gsap.timeline({ onComplete: () => { isAnimating.current = false } })
    tl.to(overlay, {
      clipPath: 'inset(0px 0px 0px 0px round 0px)',
      duration: 0.72,
      ease: 'expo.out',
    })
    tl.fromTo(
      Array.from(links.children),
      { opacity: 0, y: 50, skewY: 4 },
      { opacity: 1, y: 0, skewY: 0, stagger: 0.07, duration: 0.7, ease: 'power3.out' },
      '-=0.38'
    )
  }, [getPillClip, location.pathname])

  // ── Close menu ─────────────────────────────────────────────────────────
  const closeMenu = useCallback(() => {
    const overlay = overlayRef.current
    const links   = linksRef.current
    if (!overlay || !links) return
    gsap.killTweensOf(overlay)
    gsap.killTweensOf(Array.from(links.children))
    isAnimating.current = true

    const tl = gsap.timeline({
      onComplete: () => {
        setMenuOpen(false)
        setHoveredPanel(null)
        setDisplayedPanel(null)
        gsap.set(overlay, { visibility: 'hidden' })
        isAnimating.current = false
      },
    })

    tl.to(Array.from(links.children), {
      opacity: 0, y: -24, skewY: -3, stagger: 0.04, duration: 0.28, ease: 'power2.in',
    })
    tl.to(overlay, {
      clipPath: getPillClip(),
      duration: 0.62,
      ease: 'expo.in',
    }, '-=0.14')
  }, [getPillClip])

  const ActivePanel = displayedPanel ? (panels[displayedPanel] ?? PanelHome) : PanelHome

  // Page progress (1/4, 2/4, ...)
  const activeIdx   = navLinks.findIndex(l => l.to === location.pathname)
  const progressPct = ((activeIdx >= 0 ? activeIdx + 1 : 1) / navLinks.length) * 100

  return (
    <>
      {/* ── Injected CSS ──────────────────────────────────────────── */}
      <style>{NAVBAR_CSS}</style>

      {/* ── Floating pill ─────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
        style={{ paddingTop: '20px' }}
      >
        <div
          className={`pointer-events-auto ${scrolled && !menuOpen ? 'tw-pill-scrolled' : ''}`}
          style={{
            position: 'relative',
            background: menuOpen
              ? 'transparent'
              : scrolled
              ? 'rgba(2,43,59,0.80)'
              : 'rgba(1,30,42,0.5)',
            backdropFilter:       menuOpen ? 'none' : 'blur(28px) saturate(180%)',
            WebkitBackdropFilter: menuOpen ? 'none' : 'blur(28px) saturate(180%)',
            border:      menuOpen ? '1px solid transparent' : '1px solid rgba(159,255,203,0.13)',
            borderRadius: '60px',
            minWidth: '260px',
            maxWidth: '400px',
            width: 'calc(100vw - 48px)',
            animation: scrolled && !menuOpen ? 'pillGlow 3.5s ease-in-out infinite' : 'none',
            transition: 'background 0.4s ease, border-color 0.4s ease',
            overflow: 'hidden',
          }}
        >
          {/* Shimmer overlay */}
          <div className="tw-pill-shimmer" />

          <div className="flex items-center justify-between px-5 py-3.5">
            <Link to="/" aria-label="TrvlWell home" className="flex items-center" onClick={() => menuOpen && closeMenu()}>
              <LogoFull className="w-28" color="#F4F0E8" />
            </Link>

            {/* Current page indicator — tiny label between logo and burger */}
            {!menuOpen && (
              <div style={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '6px',
                opacity: scrolled ? 0.7 : 0.35,
                transition: 'opacity 0.4s ease',
                pointerEvents: 'none',
              }}>
                <div style={{
                  width: '16px', height: '1px',
                  background: 'rgba(159,255,203,0.4)',
                }} />
                <span style={{
                  fontFamily: '"Josefin Sans", sans-serif',
                  fontSize: '0.7rem',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'rgba(159,255,203,0.9)',
                }}>
                  {navLinks.find(l => l.to === location.pathname)?.num ?? '01'}
                </span>
                <div style={{
                  width: '16px', height: '1px',
                  background: 'rgba(159,255,203,0.4)',
                }} />
              </div>
            )}

            {/* Burger / X */}
            <button
              onClick={menuOpen ? closeMenu : openMenu}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
            >
              <div style={{ position: 'relative', width: 20, height: 14 }}>
                <span style={{
                  position: 'absolute', left: 0, width: '100%', height: '1px',
                  background: 'rgba(237,243,246,0.85)',
                  top: menuOpen ? '6px' : 0,
                  transform: menuOpen ? 'rotate(45deg)' : 'none',
                  transformOrigin: 'center',
                  transition: 'top 0.35s cubic-bezier(.34,1.56,.64,1), transform 0.35s cubic-bezier(.34,1.56,.64,1)',
                }} />
                <span style={{
                  position: 'absolute', left: '4px', top: '6px', height: '1px',
                  width: menuOpen ? 0 : '75%',
                  background: 'rgba(237,243,246,0.55)',
                  opacity: menuOpen ? 0 : 1,
                  transition: 'width 0.25s ease, opacity 0.2s ease',
                }} />
                <span style={{
                  position: 'absolute', left: 0, width: '100%', height: '1px',
                  background: 'rgba(237,243,246,0.85)',
                  bottom: menuOpen ? 'auto' : 0,
                  top: menuOpen ? '6px' : 'auto',
                  transform: menuOpen ? 'rotate(-45deg)' : 'none',
                  transformOrigin: 'center',
                  transition: 'top 0.35s cubic-bezier(.34,1.56,.64,1), bottom 0.35s ease, transform 0.35s cubic-bezier(.34,1.56,.64,1)',
                }} />
              </div>
            </button>
          </div>

          {/* Page progress line — sits at very bottom of pill */}
          {!menuOpen && (
            <div style={{
              position: 'absolute', bottom: 0, left: '20px', right: '20px',
              height: '1px',
              background: 'rgba(159,255,203,0.06)',
              borderRadius: '1px',
              overflow: 'hidden',
            }}>
              <div style={{
                width: `${progressPct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, rgba(159,255,203,0.55), rgba(159,255,203,0.18))',
                borderRadius: '1px',
                boxShadow: '0 0 6px rgba(159,255,203,0.3)',
                transition: 'width 0.65s cubic-bezier(0.4, 0, 0.2, 1)',
              }} />
            </div>
          )}
        </div>
      </header>

      {/* ── Full-screen menu overlay ───────────────────────────────── */}
      <div
        ref={overlayRef}
        className="tw-menu-overlay"
        style={{
          position: 'fixed', inset: 0, zIndex: 48,
          visibility: 'hidden',
          display: 'flex',
          background: 'linear-gradient(135deg, #010E18 0%, #011E2A 45%, #022B3B 100%)',
          cursor: 'none',
        }}
      >
        {/* ── Noise grain ──────────────────────────────────────────── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '300px 300px',
          opacity: 0.038,
          mixBlendMode: 'soft-light',
        }} />

        {/* ── Ambient orbs ─────────────────────────────────────────── */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', width: '480px', height: '480px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(30,122,140,0.55) 0%, transparent 70%)',
            top: '-140px', left: '-100px',
            animation: 'orbDrift1 20s ease-in-out infinite',
            opacity: 0.4,
          }} />
          <div style={{
            position: 'absolute', width: '380px', height: '380px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(2,43,59,0.75) 0%, transparent 70%)',
            bottom: '-80px', right: '8%',
            animation: 'orbDrift2 26s ease-in-out infinite',
            opacity: 0.45,
          }} />
          <div style={{
            position: 'absolute', width: '260px', height: '260px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(26,107,138,0.3) 0%, transparent 70%)',
            top: '38%', left: '28%',
            animation: 'orbDrift3 17s ease-in-out infinite',
            opacity: 0.3,
          }} />
        </div>

        {/* Left — links */}
        <div
          className="tw-menu-links"
          style={{
            position: 'relative', zIndex: 2,
            flex: '0 0 55%',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            paddingTop: '100px',
            paddingLeft: 'clamp(40px, 8vw, 96px)',
            paddingRight: '40px',
            paddingBottom: '60px',
          }}
        >
          {/* Eyebrow */}
          <div style={{ marginBottom: '48px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '24px', height: '1px', background: 'rgba(159,255,203,0.35)' }} />
            <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(159,255,203,0.85)' }}>
              Navigation
            </span>
          </div>

          {/* Nav links */}
          <div ref={linksRef} style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
            {navLinks.map((link, i) => {
              const isProductStart = link.group === 'product' && (i === 0 || navLinks[i - 1].group !== 'product')
              const isCompanyStart = link.group === 'company' && i > 0 && navLinks[i - 1].group !== 'company'
              return (
                <div key={link.to} style={{ opacity: 0 }}>
                  {isProductStart && (
                    <div style={{ marginBottom: '4px', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '16px', height: '1px', background: 'rgba(159,255,203,0.25)' }} />
                      <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(159,255,203,0.85)' }}>Product</span>
                    </div>
                  )}
                  {isCompanyStart && (
                    <div style={{ marginBottom: '4px', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '16px', height: '1px', background: 'rgba(159,255,203,0.25)' }} />
                      <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.7rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(159,255,203,0.85)' }}>Company</span>
                    </div>
                  )}
                  <div
                    className="tw-nav-row"
                    onMouseEnter={() => setHoveredPanel(link.to)}
                    onMouseLeave={() => setHoveredPanel(location.pathname)}
                  >
                    <div className="tw-nav-sweep" />
                    <Link
                      to={link.to}
                      onClick={closeMenu}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '16px',
                        padding: '8px 0',
                        borderBottom: '1px solid rgba(159,255,203,0.05)',
                        textDecoration: 'none',
                      }}
                      onMouseEnter={(e) => {
                        const heading = e.currentTarget.querySelector('.link-heading') as HTMLElement
                        if (heading) heading.style.color = '#EDF3F6'
                      }}
                      onMouseLeave={(e) => {
                        const heading = e.currentTarget.querySelector('.link-heading') as HTMLElement
                        if (heading) {
                          heading.style.color = location.pathname === link.to
                            ? 'rgba(237,243,246,0.95)'
                            : 'rgba(237,243,246,0.8)'
                        }
                      }}
                    >
                      <span
                        className="tw-nav-num"
                        style={{
                          fontFamily: '"Cormorant Garamond", serif',
                          fontStyle: 'italic',
                          fontSize: 'clamp(0.6rem, 0.8vw, 0.75rem)',
                          color: 'rgba(159,255,203,0.85)',
                          minWidth: '24px',
                          lineHeight: 1,
                        }}
                      >
                        {link.num}
                      </span>

                      <div style={{ flex: 1 }}>
                        <div className="tw-nav-heading-wrap" style={{ display: 'flex', alignItems: 'baseline' }}>
                          <div
                            className="link-heading"
                            style={{
                              fontFamily: '"Cormorant Garamond", serif',
                              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                              fontWeight: 300,
                              lineHeight: 1,
                              letterSpacing: '-0.02em',
                              color: location.pathname === link.to
                                ? 'rgba(237,243,246,0.95)'
                                : 'rgba(237,243,246,0.8)',
                              transition: 'color 0.25s ease',
                            }}
                          >
                            {link.label}
                          </div>
                          <span className="tw-nav-arrow">→</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Bottom row */}
          <div style={{ marginTop: '48px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ width: '24px', height: '1px', background: 'rgba(159,255,203,0.2)' }} />
            <span style={{ fontFamily: '"Josefin Sans", sans-serif', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(159,255,203,0.85)' }}>
              Powered by Collinson &amp; WithU
            </span>
          </div>
        </div>

        {/* Right — visual panel (crossfade via GSAP) */}
        <div
          ref={rightPanelRef}
          className="tw-menu-panel"
          style={{
            flex: '0 0 45%',
            position: 'relative',
            overflow: 'hidden',
            borderLeft: '1px solid rgba(159,255,203,0.06)',
            zIndex: 2,
          }}
        >
          <ActivePanel />
        </div>
      </div>

      {/* ── Custom cursor dot (outside overlay so visibility:hidden doesn't clip it) */}
      <div
        ref={cursorRef}
        className="tw-custom-cursor"
        style={{
          position: 'fixed', zIndex: 200, pointerEvents: 'none',
          width: '9px', height: '9px',
          borderRadius: '50%',
          background: 'rgba(159,255,203,0.9)',
          boxShadow: '0 0 10px rgba(159,255,203,0.5), 0 0 22px rgba(159,255,203,0.18)',
          transform: 'translate(-50%, -50%)',
          left: '-200px', top: '-200px',
          opacity: menuOpen ? 1 : 0,
          transition: 'opacity 0.3s ease',
          willChange: 'left, top',
        }}
      />
    </>
  )
}
