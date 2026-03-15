/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#022B3B',
          dark: '#011E2A',
          mid: '#1E7A8C',
          light: '#1E7A8C',
        },
        ivory: {
          DEFAULT: '#F5F7FA',
          light: '#FFFFFF',
          dark: '#E8ECF1',
        },
        mist: {
          DEFAULT: '#9FFFCB',
          light: '#BFFFD9',
          dark: '#1E7A8C',
        },
        teal: {
          DEFAULT: '#1E7A8C',
          dark: '#155A68',
          light: '#2A9AAE',
        },
        mint: {
          DEFAULT: '#9FFFCB',
          dark: '#6FEBA5',
          light: '#C5FFE0',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card':    '0 2px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
        'card-hover': '0 12px 40px rgba(30,122,140,0.12), 0 4px 12px rgba(0,0,0,0.06)',
        'pill':    '0 4px 32px rgba(0,0,0,0.45), 0 1px 8px rgba(0,0,0,0.3)',
        'btn':     '0 2px 12px rgba(30,122,140,0.3)',
        'btn-light': '0 2px 16px rgba(159,255,203,0.15)',
        'section': '0 -1px 0 rgba(0,0,0,0.06)',
        'glow':    '0 0 40px rgba(30,122,140,0.15), 0 0 80px rgba(159,255,203,0.08)',
        'glow-mint': '0 0 30px rgba(159,255,203,0.2), 0 0 60px rgba(159,255,203,0.1)',
      },
      animation: {
        'clip-reveal': 'clipReveal 1.6s cubic-bezier(0.77, 0, 0.18, 1) forwards',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'scroll-hint': 'scrollHint 2s ease-in-out infinite',
      },
      keyframes: {
        clipReveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scrollHint: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(8px)', opacity: '0.4' },
        },
      },
    },
  },
  plugins: [],
}
