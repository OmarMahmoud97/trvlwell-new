import React, { useEffect, useState } from 'react'
import { LogoFull } from './Logo'

interface LogoRevealProps {
  onComplete: () => void
}

export const LogoReveal: React.FC<LogoRevealProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'hidden' | 'revealing' | 'holding' | 'fading'>('hidden')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('revealing'), 300)
    const t2 = setTimeout(() => setPhase('holding'), 2200)
    const t3 = setTimeout(() => setPhase('fading'), 3000)
    const t4 = setTimeout(() => onComplete(), 3800)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [onComplete])

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, rgba(1, 30, 42, 0.96) 0%, rgba(2, 43, 59, 0.94) 100%)',
        opacity: phase === 'fading' ? 0 : 1,
        transition: phase === 'fading' ? 'opacity 0.85s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
        pointerEvents: phase === 'fading' ? 'none' : 'auto',
      }}
    >
      {/* Thin horizontal rule — pre-reveal */}
      <div
        style={{
          width: phase === 'revealing' || phase === 'holding' ? '120px' : '0px',
          height: '1px',
          background: 'rgba(244, 240, 232, 0.3)',
          marginBottom: '32px',
          transition: 'width 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Logo with clip-path reveal */}
      <div
        style={{
          clipPath:
            phase === 'revealing' || phase === 'holding'
              ? 'inset(0 0% 0 0)'
              : 'inset(0 100% 0 0)',
          transition:
            phase === 'revealing'
              ? 'clip-path 1.6s cubic-bezier(0.77, 0, 0.18, 1)'
              : 'none',
        }}
      >
        <LogoFull
          className="w-48 sm:w-64 md:w-80"
          color="#F4F0E8"
        />
      </div>

      {/* Tagline — fades in after logo */}
      <div
        style={{
          opacity: phase === 'holding' ? 1 : 0,
          transform: phase === 'holding' ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
          marginTop: '20px',
        }}
      >
        <p
          className="font-serif italic font-light tracking-widest text-center"
          style={{ color: 'rgba(184, 212, 220, 0.7)', fontSize: '0.875rem', letterSpacing: '0.3em' }}
        >
          travel smarter · live better
        </p>
      </div>

      {/* Bottom rule */}
      <div
        style={{
          width: phase === 'holding' ? '120px' : '0px',
          height: '1px',
          background: 'rgba(244, 240, 232, 0.3)',
          marginTop: '32px',
          transition: 'width 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 w-6 h-6 sm:w-8 sm:h-8 border-l border-t border-ivory-light/20" />
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-6 h-6 sm:w-8 sm:h-8 border-r border-t border-ivory-light/20" />
      <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 w-6 h-6 sm:w-8 sm:h-8 border-l border-b border-ivory-light/20" />
      <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 w-6 h-6 sm:w-8 sm:h-8 border-r border-b border-ivory-light/20" />
    </div>
  )
}
