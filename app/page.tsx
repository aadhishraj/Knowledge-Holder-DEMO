import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import PreviewSection from '@/components/PreviewSection'
import Comparison from '@/components/Comparison'
import CtaSection from '@/components/CtaSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <PreviewSection />
        <Comparison />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
