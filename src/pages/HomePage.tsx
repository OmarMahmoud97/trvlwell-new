import React from 'react'
import { SEOHead } from '@/components/SEOHead'
import { Hero } from '@/components/sections/Hero'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { MissionSection } from '@/components/sections/MissionSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CTASection } from '@/components/sections/CTASection'

const HomePage: React.FC = () => {
  return (
    <>
      <SEOHead
        canonicalPath="/"
        description="TrvlWell is the wellness platform built for modern travellers. Manage jet lag, nutrition, and wellness on the go — standalone or integrated into your existing platform."
      />
      <Hero />
      <FeaturesSection />
      <MissionSection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}

export default HomePage
