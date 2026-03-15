import React, { useState, useRef, useEffect } from 'react'
import { SEOHead } from '@/components/SEOHead'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { LightBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const enquiryTypes = [
  'Integration Partnership',
  'Enterprise Deployment',
  'Product Demo',
  'Press / Media',
  'General Enquiry',
]

const contactDetails = [
  { label: 'Partnerships', value: 'partnerships@trvlwell.com' },
  { label: 'General', value: 'hello@trvlwell.com' },
  { label: 'Press', value: 'press@trvlwell.com' },
]

/* ── Animated globe decoration ──────────────────────────────────────── */

const GlobeDecoration: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const rings = ref.current.querySelectorAll<SVGElement>('.globe-ring')
    rings.forEach((ring, i) => {
      gsap.to(ring, {
        rotation: i % 2 === 0 ? 360 : -360,
        transformOrigin: '50% 50%',
        duration: 40 + i * 15,
        repeat: -1,
        ease: 'none',
      })
    })
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 400 400" fill="none" className="w-full h-full" aria-hidden="true">
      {/* Static globe */}
      <circle cx="200" cy="200" r="80" stroke="#9FFFCB" strokeWidth="0.6" opacity="0.3" />
      <ellipse cx="200" cy="200" rx="80" ry="30" stroke="#9FFFCB" strokeWidth="0.4" opacity="0.2" />
      <ellipse cx="200" cy="200" rx="30" ry="80" stroke="#9FFFCB" strokeWidth="0.4" opacity="0.2" />
      <path d="M120 200h160" stroke="#9FFFCB" strokeWidth="0.3" opacity="0.15" />
      <path d="M200 120v160" stroke="#9FFFCB" strokeWidth="0.3" opacity="0.15" />
      {/* Orbiting rings */}
      <circle className="globe-ring" cx="200" cy="200" r="110" stroke="#9FFFCB" strokeWidth="0.4" strokeDasharray="6 12" opacity="0.2" />
      <circle className="globe-ring" cx="200" cy="200" r="140" stroke="#9FFFCB" strokeWidth="0.3" strokeDasharray="3 10" opacity="0.15" />
      <circle className="globe-ring" cx="200" cy="200" r="170" stroke="#9FFFCB" strokeWidth="0.25" strokeDasharray="2 8" opacity="0.1" />
      {/* Dots */}
      <circle cx="280" cy="200" r="3" fill="#9FFFCB" opacity="0.4" />
      <circle cx="200" cy="120" r="2.5" fill="#9FFFCB" opacity="0.3" />
      <circle cx="130" cy="240" r="2" fill="#9FFFCB" opacity="0.25" />
      <circle cx="260" cy="140" r="1.5" fill="#9FFFCB" opacity="0.35" />
    </svg>
  )
}

/* ── Animated gradient border ─────────────────────────────────────────── */

const AnimatedGradientBorder: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const borderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!borderRef.current) return
    const el = borderRef.current
    gsap.to(el, {
      backgroundPosition: '200% 0%',
      duration: 4,
      repeat: -1,
      ease: 'none',
    })
  }, [])

  return (
    <div
      ref={borderRef}
      className="p-[1px] rounded-2xl"
      style={{
        background: 'linear-gradient(90deg, #1E7A8C, #9FFFCB, #1E7A8C, #9FFFCB)',
        backgroundSize: '200% 100%',
      }}
    >
      <div className="bg-white rounded-2xl h-full">
        {children}
      </div>
    </div>
  )
}

/* ── Floating Particles ───────────────────────────────────────────────── */

const FloatingParticles: React.FC<{ count?: number; color?: string }> = ({ count = 5, color = '#9FFFCB' }) => {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const particles = ref.current.querySelectorAll<SVGElement>('.fp')
    particles.forEach((p, i) => {
      gsap.to(p, {
        y: `random(-25, 25)`,
        x: `random(-15, 15)`,
        duration: 3 + i * 0.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.3,
      })
    })
  }, [])

  return (
    <svg ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 800" fill="none" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <circle
          key={i}
          className="fp"
          cx={80 + i * 100}
          cy={120 + (i % 3) * 200}
          r={1.5 + (i % 3)}
          fill={color}
          opacity={0.12 + (i % 4) * 0.04}
        />
      ))}
    </svg>
  )
}

/* ── Main component ───────────────────────────────────────────────────── */

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organisation: '',
    type: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contactRef.current) {
        const items = contactRef.current.querySelectorAll<HTMLElement>('.c-item')
        gsap.set(items, { opacity: 0, x: -20 })
        ScrollTrigger.create({
          trigger: contactRef.current,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            gsap.to(items, { opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
          },
        })
      }
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (submitted && successRef.current) {
      // Checkmark draw
      const path = successRef.current.querySelector<SVGPathElement>('.check-path')
      if (path) {
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
        gsap.to(path, { strokeDashoffset: 0, duration: 0.6, delay: 0.3, ease: 'power2.out' })
      }
      gsap.fromTo(successRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(1.3)' }
      )
    }
  }, [submitted])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="pt-24 min-h-screen">
      <SEOHead
        title="Contact Us"
        description="Get in touch with TrvlWell. Reach out for partnership enquiries, enterprise deployment, product demos, or general questions."
        canonicalPath="/contact-us"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100dvh-6rem)]">
        {/* ── Left: dark gradient panel ─────────────────────────────────── */}
        <div className="relative overflow-hidden py-14 sm:py-20 md:py-28 px-5 sm:px-8 md:px-16 flex flex-col justify-center" style={{ background: 'linear-gradient(309deg, #1E7A8C 26.19%, #022B3B 113.89%)' }}>
          {/* Background decorations */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <FloatingParticles count={6} color="#9FFFCB" />
            <svg className="absolute inset-0 w-full h-full opacity-[0.02]">
              <defs>
                <pattern id="ct-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#9FFFCB" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#ct-grid)" />
            </svg>
          </div>

          {/* Globe */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[500px] md:h-[500px] opacity-60">
            <GlobeDecoration />
          </div>

          <div className="relative z-10 max-w-md">
            <AnimatedSection>
              <LightBadge className="mb-8">Get in Touch</LightBadge>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <h1
                className="font-serif font-light text-white leading-[1.05] mb-8"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 3.8rem)' }}
              >
                Let's talk about
                <br />
                <em className="italic" style={{ color: '#9FFFCB' }}>your travellers.</em>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <p className="font-sans font-light text-white/80 leading-relaxed mb-14">
                Whether you're exploring an integration, requesting a demo, or just want to learn
                more — our team typically responds within one business day.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <div ref={contactRef} className="space-y-5">
                {contactDetails.map((c) => (
                  <div key={c.label} className="c-item flex items-center gap-4" style={{ opacity: 0 }}>
                    <div className="w-1 h-8 rounded-full" style={{ background: 'linear-gradient(180deg, #9FFFCB 0%, transparent 100%)' }} />
                    <div>
                      <div className="font-sans text-xs tracking-[0.2em] uppercase text-white/80 mb-0.5">
                        {c.label}
                      </div>
                      <div className="font-sans font-light text-white/80 text-sm">
                        {c.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400} className="mt-16 pt-10 border-t border-white/8">
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/75 mb-3">
                Powered by
              </p>
              <div className="flex items-center gap-6">
                <span className="font-sans font-medium text-white/85 text-sm">Collinson</span>
                <span className="text-white/50 text-lg" aria-hidden="true">&times;</span>
                <span className="font-sans font-medium text-white/85 text-sm">WithU</span>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* ── Right: form panel ───────────────────────────────────────── */}
        <div className="bg-white relative overflow-hidden py-14 sm:py-20 md:py-28 px-5 sm:px-8 md:px-16 flex items-center">
          {/* Subtle decoration */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-20 right-0 w-[300px] h-[300px] rounded-full blur-3xl opacity-[0.04]"
              style={{ background: 'radial-gradient(circle, #9FFFCB 0%, transparent 70%)' }} />
          </div>

          <div className="relative z-10 w-full max-w-lg mx-auto">
            {submitted ? (
              <div ref={successRef} className="flex flex-col items-center justify-center text-center py-16" role="status" style={{ opacity: 0 }}>
                <div className="w-24 h-24 rounded-full border-2 border-white/30 flex items-center justify-center mb-10 relative" style={{ borderColor: 'rgba(159,255,203,0.3)' }}>
                  {/* Animated ring */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 96 96" fill="none">
                    <circle cx="48" cy="48" r="46" stroke="#9FFFCB" strokeWidth="1" strokeDasharray="4 6" opacity="0.2" />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10" aria-hidden="true">
                    <path
                      className="check-path"
                      d="M5 13l4 4L19 7"
                      stroke="#1E7A8C"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-3xl font-light text-black mb-4">Message received</h3>
                <p className="font-sans font-light text-black/70 text-sm max-w-sm leading-relaxed">
                  We'll be in touch within one business day. Thank you for reaching out.
                </p>
              </div>
            ) : (
              <AnimatedGradientBorder>
                <div className="p-6 sm:p-8 md:p-10">
                  <AnimatedSection direction="right">
                    <h2 className="font-serif font-light text-black text-2xl mb-2">Send us a message</h2>
                    <p className="font-sans font-light text-black/70 text-sm mb-10">All fields marked are required</p>
                  </AnimatedSection>

                  <AnimatedSection delay={100} direction="right">
                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-7" noValidate>
                      {/* Name + Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        {[
                          { id: 'contact-name', label: 'Full Name', type: 'text', key: 'name', placeholder: 'Your name', autoComplete: 'name' },
                          { id: 'contact-email', label: 'Email', type: 'email', key: 'email', placeholder: 'you@company.com', autoComplete: 'email' },
                        ].map((field) => (
                          <div key={field.id} className="relative">
                            <label htmlFor={field.id}
                              className={`absolute left-0 font-sans text-xs tracking-[0.2em] uppercase transition-[top,color,font-size] duration-200 ${
                                focusedField === field.id || formData[field.key as keyof typeof formData]
                                  ? '-top-4' : 'top-3 text-black/70'
                              }`}
                              style={focusedField === field.id || formData[field.key as keyof typeof formData] ? { color: '#1E7A8C' } : undefined}
                            >
                              {field.label}
                            </label>
                            <input
                              id={field.id}
                              type={field.type}
                              required
                              value={formData[field.key as keyof typeof formData]}
                              onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                              onFocus={() => setFocusedField(field.id)}
                              onBlur={() => setFocusedField(null)}
                              className="w-full bg-transparent border-b-2 border-black/10 py-3 font-sans font-light text-black text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 focus-visible:ring-offset-2 transition-colors duration-300"
                              style={{ borderBottomColor: focusedField === field.id ? '#1E7A8C' : undefined }}
                              placeholder={focusedField === field.id ? field.placeholder : ''}
                              autoComplete={field.autoComplete}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Organisation */}
                      <div className="relative">
                        <label htmlFor="contact-org"
                          className={`absolute left-0 font-sans text-xs tracking-[0.2em] uppercase transition-[top,color,font-size] duration-200 ${
                            focusedField === 'contact-org' || formData.organisation
                              ? '-top-4' : 'top-3 text-black/70'
                          }`}
                          style={focusedField === 'contact-org' || formData.organisation ? { color: '#1E7A8C' } : undefined}
                        >
                          Organisation
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={formData.organisation}
                          onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                          onFocus={() => setFocusedField('contact-org')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full bg-transparent border-b-2 border-black/10 py-3 font-sans font-light text-black text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 focus-visible:ring-offset-2 transition-colors duration-300"
                          style={{ borderBottomColor: focusedField === 'contact-org' ? '#1E7A8C' : undefined }}
                          placeholder={focusedField === 'contact-org' ? 'Company or organisation' : ''}
                          autoComplete="organization"
                        />
                      </div>

                      {/* Enquiry type */}
                      <fieldset>
                        <legend className="font-sans text-xs tracking-[0.2em] uppercase text-black/65 block mb-4">
                          Enquiry Type
                        </legend>
                        <div className="flex flex-wrap gap-2" role="radiogroup">
                          {enquiryTypes.map((type) => {
                            const selected = formData.type === type
                            return (
                              <button
                                key={type}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => setFormData({ ...formData, type })}
                                className="px-4 py-2 text-xs font-sans font-medium tracking-wide border-b-2 transition-[border-color,color,background] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal rounded-lg"
                                style={{
                                  borderColor: selected ? '#1E7A8C' : 'rgba(0,0,0,0.08)',
                                  color: selected ? '#022B3B' : 'rgba(0,0,0,0.65)',
                                  background: selected ? 'rgba(159,255,203,0.12)' : 'transparent',
                                  outlineColor: '#9FFFCB',
                                }}
                              >
                                {type}
                              </button>
                            )
                          })}
                        </div>
                      </fieldset>

                      {/* Message */}
                      <div className="relative">
                        <label htmlFor="contact-message"
                          className={`absolute left-0 font-sans text-xs tracking-[0.2em] uppercase transition-[top,color,font-size] duration-200 ${
                            focusedField === 'contact-message' || formData.message
                              ? '-top-4' : 'top-3 text-black/70'
                          }`}
                          style={focusedField === 'contact-message' || formData.message ? { color: '#1E7A8C' } : undefined}
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          onFocus={() => setFocusedField('contact-message')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full bg-transparent border-b-2 border-black/10 py-3 font-sans font-light text-black text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/40 focus-visible:ring-offset-2 transition-colors duration-300 resize-none"
                          style={{ borderBottomColor: focusedField === 'contact-message' ? '#1E7A8C' : undefined }}
                          placeholder={focusedField === 'contact-message' ? 'Tell us about your project...' : ''}
                        />
                      </div>

                      <div className="pt-4">
                        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                          Send Message
                        </Button>
                      </div>
                    </form>
                  </AnimatedSection>
                </div>
              </AnimatedGradientBorder>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default ContactPage
