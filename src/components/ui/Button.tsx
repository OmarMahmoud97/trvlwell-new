import React, { useRef } from 'react'
import { Link } from 'react-router-dom'

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'light' | 'outline-light'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  to?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'text-white border border-teal hover:border-teal-light shadow-btn hover:shadow-glow active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal',
  outline: 'bg-transparent text-brand border border-brand/40 hover:border-teal hover:text-teal hover:shadow-btn active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal',
  ghost:   'bg-transparent text-black hover:bg-teal/8 border border-transparent active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal',
  light:   'bg-white/20 text-white border border-white/40 hover:bg-white/30 backdrop-blur-sm shadow-btn-light active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
  'outline-light': 'bg-transparent text-white border border-white/50 hover:bg-white/15 hover:border-white/70 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 min-h-[44px] text-sm tracking-wide',
  md: 'px-6 py-3 min-h-[44px] text-sm tracking-widest sm:px-7',
  lg: 'px-8 py-3.5 min-h-[48px] text-sm tracking-widest sm:px-10 sm:py-4 sm:text-base',
}

// Magnetic hover: element drifts slightly toward the cursor
function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  const onMouseMove = (e: React.MouseEvent<T>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) * 0.22
    const dy = (e.clientY - cy) * 0.22
    el.style.transform = `translate(${dx}px, ${dy}px)`
  }

  const onMouseLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
    el.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
    setTimeout(() => { if (el) el.style.transition = '' }, 500)
  }

  return { ref, onMouseMove, onMouseLeave }
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  onClick,
  className = '',
  type = 'button',
  disabled,
}) => {
  const isPrimary = variant === 'primary'
  const base = 'inline-flex items-center justify-center font-sans font-medium uppercase cursor-pointer select-none rounded-full'
  const transitionClass = 'transition-[transform,box-shadow,border-color,color,background] duration-300'
  const styles = `${base} ${transitionClass} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`
  const gradientStyle = isPrimary ? { background: 'linear-gradient(to right, #1E7A8C, #022B3B)' } : undefined
  const magnetic = useMagnetic<HTMLElement>()

  if (to) {
    return (
      <Link
        to={to}
        className={styles}
        style={gradientStyle}
        ref={magnetic.ref as React.RefObject<HTMLAnchorElement>}
        onMouseMove={magnetic.onMouseMove as React.MouseEventHandler<HTMLAnchorElement>}
        onMouseLeave={magnetic.onMouseLeave}
      >
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={styles}
        style={gradientStyle}
        ref={magnetic.ref as React.RefObject<HTMLAnchorElement>}
        onMouseMove={magnetic.onMouseMove as React.MouseEventHandler<HTMLAnchorElement>}
        onMouseLeave={magnetic.onMouseLeave}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={styles}
      style={gradientStyle}
      disabled={disabled}
      ref={magnetic.ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={magnetic.onMouseMove as React.MouseEventHandler<HTMLButtonElement>}
      onMouseLeave={magnetic.onMouseLeave}
    >
      {children}
    </button>
  )
}
