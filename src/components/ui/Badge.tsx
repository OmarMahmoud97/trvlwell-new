import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center px-4 py-1.5 text-xs font-sans font-semibold uppercase tracking-widest border border-teal/30 text-teal rounded-full ${className}`}
  >
    {children}
  </span>
)

export const LightBadge: React.FC<BadgeProps> = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center px-4 py-1.5 text-xs font-sans font-semibold uppercase tracking-widest border border-mint/60 text-white rounded-full ${className}`}
  >
    {children}
  </span>
)
