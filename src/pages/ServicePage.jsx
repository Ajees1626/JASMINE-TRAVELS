import PageHero from '../components/PageHero'
import ServicesOffered from '../components/ServicesOffered'
import ScrollReveal from '../components/ScrollReveal'
import Footer from '../components/Footer'

export default function ServicePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1" role="main">
        <PageHero
          title="We are known for our dependable manpower"
          subtitle="Swift response, and clear understanding of your travel needs. With years of experience and unwavering commitment, we stand strong — trusted and enduring."
          ctaText="Contact us"
          ctaLink="/contact"
          bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920"
          align="left"
        />

        {/* Our Service - two columns: text left, image right */}
        <section className="bg-white py-12 sm:py-16 md:py-20" aria-labelledby="our-service-heading">
          <div className="container-app">
            <ScrollReveal className="grid gap-8 sm:gap-10 items-start lg:grid-cols-3 lg:gap-12">
              <div className="lg:col-span-2 order-1">
                <h2 id="our-service-heading" className="text-xl font-bold tracking-wide text-slate-900 uppercase sm:text-2xl md:text-3xl">
                  Our Service
                </h2>
                <div className="mt-3 mb-6 flex">
                  <span className="h-1 w-16 rounded bg-blue-600" />
                </div>
                <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                  <p>
                    Jasmine Travels is a leading travel and visa service provider based in Tamil Nadu, India,
                    with over 24 years of experience in the industry. We specialize in seamless travel and visa
                    assistance and have built a strong reputation for delivering personalized, efficient, and
                    reliable services to our clients.
                  </p>
                  <p>
                    We focus on providing top-quality travel experiences whether for leisure trips, business
                    travels, or pilgrimage tours. Our reputation is particularly strong in facilitating travel
                    to the Middle East and global destinations.
                  </p>
                  <p>
                    We are dedicated to fulfilling every client&apos;s travel needs — from visa processing and
                    flight booking to hotel accommodations and complete itinerary planning. Our experienced
                    team works with a customer-first approach to ensure a smooth journey.
                  </p>
                  <p>
                    We maintain a transparent and ethical business approach, ensuring high-level service and
                    satisfaction for every traveler.
                  </p>
                </div>
              </div>
              <div className="order-2 flex justify-center lg:justify-end">
                <div className="overflow-hidden rounded-xl sm:rounded-2xl bg-white shadow-lg ring-1 ring-slate-200/50 w-full max-w-sm">
                  <img
                    src="/about-us.png"
                    alt="Global travel destinations and services"
                    className="h-auto w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <ServicesOffered />
      </main>
      <Footer />
    </div>
  )
}
