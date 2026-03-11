import { Link } from 'react-router-dom'
import ScrollReveal from './ScrollReveal'

// Change this to your image path: /your-image.jpg or a full URL
const ABOUT_IMAGE = 'https://images.unsplash.com/photo-1528543606781-2f6e6857f318?w=800&q=80'

export default function AboutUs() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20" aria-labelledby="about-us-heading">
      <div className="container-app">
        <ScrollReveal className="grid gap-8 sm:gap-10 items-center lg:grid-cols-2 lg:gap-16">
          {/* Left: Text */}
          <div className="order-1">
            <h2 id="about-us-heading" className="text-xl font-bold tracking-wide text-slate-900 uppercase sm:text-2xl md:text-3xl">
              About-Us
            </h2>
            <div className="mt-3 mb-6 flex">
              <span className="h-1 w-16 rounded bg-blue-600" />
            </div>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              We, at Jasmine Travels have been providing support services in the recruitment sector
              and have been servicing a host of clients spread across the UAE, State of Kuwait,
              Qatar, Kingdom of Saudi Arabia, Kingdom of Bahrain, Malaysia and various top notch
              recruitment consultants in the state of Kerala and Tamil Nadu for all their staffing
              needs and have been taking utmost care to ensure deployment of the best quality
              resources to all our esteemed clients, thereby ensuring customer satisfaction and
              repeat business from existing clients.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Read-more &gt;
            </Link>
          </div>

          {/* Right: Image */}
          <div className="order-2 flex justify-center lg:justify-end">
            <div className="overflow-hidden rounded-xl sm:rounded-2xl bg-white shadow-lg ring-1 ring-slate-200/50 w-full max-w-md">
              <img
                src={ABOUT_IMAGE}
                alt="Jasmine Travels - your trusted travel and recruitment partner"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
