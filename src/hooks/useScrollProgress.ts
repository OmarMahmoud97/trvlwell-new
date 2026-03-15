import { useState, useEffect, RefObject } from 'react'

export function useScrollProgress(ref: RefObject<HTMLElement>) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const elTop = el.offsetTop
      const scrollable = el.offsetHeight - window.innerHeight
      const raw = (scrollTop - elTop) / scrollable
      setProgress(Math.max(0, Math.min(1, raw)))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [ref])

  return progress
}
