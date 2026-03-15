import React, { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { LogoFull } from '../Logo'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const footerLinks = {
  Product: [
    { label: 'Explorer', to: '/explorer' },
    { label: 'Jet Lag', to: '/jet-lag' },
    { label: 'AI Companion', to: '/ai-travel-companion' },
    { label: 'Wellness Content', to: '/wellness-content-nutrition' },
  ],
  Company: [
    { label: 'Why TrvlWell', to: '/why-trvlwell' },
    { label: 'Use Cases', to: '/use-cases' },
    { label: 'About Us', to: '/about-us' },
    { label: 'Contact Us', to: '/contact-us' },
  ],
  Connect: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'Twitter / X', href: '#' },
  ],
}

const socialIcons: Record<string, React.ReactNode> = {
  LinkedIn: (
    <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
      <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 00-1.417.923A3.927 3.927 0 00.42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 001.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 00-.923-1.417A3.911 3.911 0 0013.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 01-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 01-.92-.598 2.48 2.48 0 01-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 100 1.92.96.96 0 000-1.92zm-4.27 1.122a4.109 4.109 0 100 8.217 4.109 4.109 0 000-8.217zm0 1.441a2.667 2.667 0 110 5.334 2.667 2.667 0 010-5.334z"/>
    </svg>
  ),
  'Twitter / X': (
    <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
      <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"/>
    </svg>
  ),
}

/* ── Infinite marquee ─────────────────────────────────────────────────── */

const FooterMarquee: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trackRef.current) return
    const w = trackRef.current.scrollWidth / 2
    gsap.to(trackRef.current, { x: -w, duration: 20, ease: 'none', repeat: -1 })
  }, [])

  const text = 'Let\u2019s create healthier journeys'
  const items = Array.from({ length: 6 }, () => text)

  return (
    <div className="overflow-hidden py-10 border-b border-ivory-light/8" aria-hidden="true">
      <div ref={trackRef} className="flex gap-16 whitespace-nowrap w-max">
        {items.map((t, i) => (
          <span key={i} className="font-serif font-light text-ivory-light/[0.06] flex items-center gap-16"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 5rem)' }}>
            {t}
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-ivory-light/[0.06]" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ── Footer ───────────────────────────────────────────────────────────── */

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const colsRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    const ctx = gsap.context(() => {
      if (logoRef.current) {
        gsap.set(logoRef.current, { opacity: 0, y: 20 })
        ScrollTrigger.create({
          trigger: logoRef.current,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            gsap.to(logoRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
          },
        })
      }

      if (colsRef.current) {
        const cols = colsRef.current.querySelectorAll<HTMLElement>('.footer-col')
        gsap.set(cols, { opacity: 0, y: 24 })
        ScrollTrigger.create({
          trigger: colsRef.current,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to(cols, { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' })
          },
        })
      }

      if (lineRef.current) {
        gsap.set(lineRef.current, { scaleX: 0, transformOrigin: 'left' })
        ScrollTrigger.create({
          trigger: lineRef.current,
          start: 'top 95%',
          once: true,
          onEnter: () => {
            gsap.to(lineRef.current, { scaleX: 1, duration: 1.2, ease: 'expo.out' })
          },
        })
      }
    }, footer)

    return () => ctx.revert()
  }, [])

  const linkClass = 'font-sans text-sm font-light text-ivory-light/80 hover:text-ivory-light transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-mist focus-visible:outline-offset-2 inline-flex items-center gap-2 group'

  return (
    <footer ref={footerRef} className="bg-brand text-ivory-light/80 relative" role="contentinfo">
      {/* Gradient accent line */}
      <div className="h-[2px]" style={{ background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, transparent)' }} aria-hidden="true" />

      {/* Wave */}
      <div className="relative -mt-px" aria-hidden="true">
        <svg viewBox="0 0 1440 40" className="w-full h-auto block" preserveAspectRatio="none" fill="none">
          <path d="M0 40V20C240 5 480 0 720 10C960 20 1200 15 1440 8V40H0Z" fill="#022B3B" />
        </svg>
      </div>

      {/* Large marquee text */}
      <FooterMarquee />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-12">
          {/* Brand column */}
          <div ref={logoRef} className="lg:col-span-5">
            <LogoFull className="w-36 mb-6" color="#FFFFFF" />
            <p className="font-sans text-sm font-light leading-relaxed text-ivory-light/80 max-w-xs mb-8">
              The travel wellness platform. Helping your customers travel well through personalised
              wellness support at every stage of their journey.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {Object.entries(socialIcons).map(([name, icon]) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="w-10 h-10 rounded-full border border-ivory-light/15 flex items-center justify-center text-ivory-light/75 hover:text-ivory-light hover:border-ivory-light/30 hover:bg-ivory-light/8 transition-[color,border-color,background] duration-300 focus-visible:outline-2 focus-visible:outline-mist focus-visible:outline-offset-2"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div ref={colsRef} className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-12">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-col">
                <h4 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-ivory-light/80 mb-6">
                  {category}
                </h4>
                <ul className="space-y-3.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      {'to' in link ? (
                        <Link to={link.to} className={linkClass}>
                          {link.label}
                          <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-50 group-hover:translate-x-0 transition-[opacity,transform] duration-200">
                            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      ) : (
                        <a href={link.href} className={linkClass}>
                          {link.label}
                          <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-50 group-hover:translate-x-0 transition-[opacity,transform] duration-200">
                            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div ref={lineRef} className="border-t border-ivory-light/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <p className="font-sans text-xs font-light tracking-wide text-ivory-light/70">
              &copy; {new Date().getFullYear()} TrvlWell
            </p>
            <span className="text-ivory-light/30">|</span>
            <span className="font-sans text-xs tracking-wider uppercase text-ivory-light/70">
              Powered by Collinson &amp; WithU
            </span>
          </div>
          <div className="flex items-center gap-5">
            {['Terms', 'Privacy', 'Cookies'].map((item) => (
              <Link key={item} to="/contact-us"
                className="font-sans text-xs text-ivory-light/70 hover:text-ivory-light transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-mist focus-visible:outline-offset-2">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
