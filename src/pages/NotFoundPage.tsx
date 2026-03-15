import React from 'react'
import { SEOHead } from '@/components/SEOHead'
import { Button } from '@/components/ui/Button'
import { Link } from 'react-router-dom'

const NotFoundPage: React.FC = () => {
  return (
    <main className="pt-24 min-h-screen flex items-center justify-center bg-white">
      <SEOHead title="Page Not Found" description="The page you're looking for doesn't exist." noindex />
      <div className="text-center px-6 max-w-lg">
        <p className="text-sm font-sans font-medium tracking-widest uppercase text-teal mb-4">404</p>
        <h1 className="font-serif font-light text-4xl sm:text-5xl text-brand tracking-tight mb-4">
          Page not found
        </h1>
        <p className="text-brand/60 font-sans text-base leading-relaxed mb-8">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            Back to Home
          </Button>
        </Link>
      </div>
    </main>
  )
}

export default NotFoundPage
