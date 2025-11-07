import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Benefits from '@/components/Benefits'
import ZohoProducts from '@/components/ZohoProducts'
import WhyTriway from '@/components/WhyTriway'
import ImplementationTimeline from '@/components/ImplementationTimeline'
import SpecialOffer from '@/components/SpecialOffer'
import FAQs from '@/components/FAQs'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <ZohoProducts />
      <WhyTriway />
      <ImplementationTimeline />
      <SpecialOffer />
      <Testimonials />
      <FAQs />
      <Footer />
    </main>
  )
}

