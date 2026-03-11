import Hero from '../components/Hero'
import AboutUs from '../components/AboutUs'
import VisionValues from '../components/VisionValues'
import TeamExperts from '../components/TeamExperts'
import VisaProcess from '../components/VisaProcess'
import WhoWeServe from '../components/WhoWeServe'
import OurClientele from '../components/OurClientele'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1" role="main">
        <Hero />
        
        <AboutUs />
        <VisionValues />
        <TeamExperts />
        <VisaProcess />
        <WhoWeServe />
        <OurClientele />
      </main>
      <Footer />
    </div>
  )
}
