'use client'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Locations from './components/Locations'
import Services from './components/Services'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import QuoteToggle from './components/QuoteToggle'

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div>
      <Navbar />
      <Hero
        title="Virtual Office in Bangalore"
        subtitle="Premium business address starting at ₹625/month"
        buttonText="Get Quote"
        onButtonClick={() => setIsModalOpen(true)}
      />
      <Locations onQuoteClick={() => setIsModalOpen(true)} />
      <Services onQuoteClick={() => setIsModalOpen(true)} />
      <FAQ />
      <Footer />
      <QuoteToggle
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}