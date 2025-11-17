'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Hero from '@/components/hero'
import IndustriesCarousel from '@/components/industries-carousel'
import TemplateGallery from '@/components/template-gallery'
import EditorPreview from '@/components/editor-preview'
import FeatureHighlights from '@/components/feature-highlights'
import Pricing from '@/components/pricing'
import Testimonials from '@/components/testimonials'
import Footer from '@/components/footer'

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <main className="w-full overflow-x-hidden">
      <Header mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <Hero />
      <IndustriesCarousel />
      <TemplateGallery />
      <EditorPreview />
      <FeatureHighlights />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  )
}
