import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Offer from './components/Offer'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import FloatingWA from './components/FloatingWA'

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Services />
        <Testimonials />
        <Offer />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  )
}
