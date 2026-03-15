import React, { Suspense, lazy, useEffect, useMemo } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

/**
 * Soft atmospheric gradient wash behind the navbar area.
 * On dark-hero pages (home) the hero covers it; on white pages
 * it adds a subtle teal/mint mist that eases into the content.
 */
const AtmosphericWash: React.FC<{ visible: boolean }> = ({ visible }) => (
  <div
    aria-hidden="true"
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '400px',
      pointerEvents: 'none',
      zIndex: 1,
      opacity: visible ? 1 : 0,
      transition: 'opacity 0.6s ease',
      overflow: 'hidden',
    }}
  >
    {/* Primary teal radial — wide, centered, very soft */}
    <div
      style={{
        position: 'absolute',
        top: '-60px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '140%',
        height: '360px',
        background: 'radial-gradient(ellipse 55% 70% at 50% 0%, rgba(30,122,140,0.10) 0%, rgba(30,122,140,0.03) 50%, transparent 85%)',
      }}
    />
    {/* Warm accent — slight asymmetry with brand navy on the left */}
    <div
      style={{
        position: 'absolute',
        top: '-40px',
        left: '15%',
        width: '500px',
        height: '260px',
        background: 'radial-gradient(ellipse 60% 80% at 50% 20%, rgba(2,43,59,0.06) 0%, transparent 70%)',
      }}
    />
    {/* Mint kiss — subtle warm highlight on the right */}
    <div
      style={{
        position: 'absolute',
        top: '-20px',
        right: '10%',
        width: '400px',
        height: '220px',
        background: 'radial-gradient(ellipse 50% 70% at 50% 20%, rgba(159,255,203,0.04) 0%, transparent 70%)',
      }}
    />
  </div>
)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    // Prevent browser from restoring previous scroll position on refresh
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const HomePage = lazy(() => import('@/pages/HomePage'))
const ExplorerPage = lazy(() => import('@/pages/ExplorerPage'))
const JetLagPage = lazy(() => import('@/pages/JetLagPage'))
const AICompanionPage = lazy(() => import('@/pages/AICompanionPage'))
const WellnessContentPage = lazy(() => import('@/pages/WellnessContentPage'))
const WhyTrvlWellPage = lazy(() => import('@/pages/WhyTrvlWellPage'))
const UseCasesPage = lazy(() => import('@/pages/UseCasesPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

const App: React.FC = () => {
  const location = useLocation()
  const showWash = useMemo(() => location.pathname !== '/', [location.pathname])

  return (
    <div className="grain-overlay">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <ScrollToTop />
      <AtmosphericWash visible={showWash} />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <Suspense
            fallback={
              <div className="min-h-screen bg-white flex items-center justify-center" aria-label="Loading">
                <div className="w-8 h-8 border border-teal/20 border-t-teal animate-spin rounded-full" role="status" aria-label="Loading page" />
              </div>
            }
          >
            <main id="main-content">
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/explorer" element={<ExplorerPage />} />
                <Route path="/jet-lag" element={<JetLagPage />} />
                <Route path="/ai-travel-companion" element={<AICompanionPage />} />
                <Route path="/wellness-content-nutrition" element={<WellnessContentPage />} />
                <Route path="/why-trvlwell" element={<WhyTrvlWellPage />} />
                <Route path="/use-cases" element={<UseCasesPage />} />
                <Route path="/about-us" element={<AboutPage />} />
                <Route path="/contact-us" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </Suspense>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
