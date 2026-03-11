import { Link } from 'react-router-dom'

const addressLines = [
  '#8/9F-2,',
  'Bhagavath Singh Road,',
  'Paramakudi- 623 707,',
  'Ramanathapuram(District) TN,',
  'Tamil Nadu, India',
]

const usefulLinks = [
  { label: 'Home', to: '/' },
  { label: 'Service', to: '/service' },
  { label: 'About us', to: '/about' },
  { label: 'Profile', to: '/profile' },
  { label: 'Contact', to: '/contact' },
]

const recruitSteps = [
  'Digital Advertising',
  'Applicant Registration',
  'Shortlisting Candidates',
  'Travelling Arrangement',
  'GCC Approved Medical Checkup',
  'Trade Test through reputed institute',
  'Deployment',
]

// Replace with your Google Map embed URL from Google Maps (Share → Embed a map)
const MAP_EMBED_SRC = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.3482099999997!2d78.5892!3d9.5450!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMzInNDIuMCJOIDc4wrAzNScyMTEuMSJF!5e0!3m2!1sen!2sin!4v1'

function LogoIcon() {
  return (
    <svg className="h-8 w-8 shrink-0 text-blue-500" viewBox="0 0 40 40" fill="currentColor" aria-hidden>
      <circle cx="20" cy="20" r="6" />
      <circle cx="20" cy="8" r="5" />
      <circle cx="28" cy="14" r="5" />
      <circle cx="28" cy="26" r="5" />
      <circle cx="20" cy="32" r="5" />
      <circle cx="12" cy="26" r="5" />
      <circle cx="12" cy="14" r="5" />
    </svg>
  )
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white" role="contentinfo">
      <div className="container-app py-10 sm:py-12 md:py-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Company info + address */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <LogoIcon />
              <span className="text-lg font-bold text-blue-400">jasmine travels</span>
            </Link>
            <address className="mt-4 not-italic text-sm text-white/90 leading-relaxed">
              {addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
          </div>

          {/* Column 2: Contact Us + map */}
          <div>
            <h3 className="text-base font-semibold text-white">Contact Us</h3>
            <div className="mt-2 mb-3 h-0.5 w-12 bg-blue-500" />
            <ul className="space-y-2 text-sm text-white/90">
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4 shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <a href="tel:04564230165" className="hover:text-blue-300">04564 230165</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4 shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                <a href="tel:+919786171465" className="hover:text-blue-300">+91 97861 71465</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="h-4 w-4 shrink-0 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <a href="mailto:info@jasminetravels.in" className="hover:text-blue-300">info@jasminetravels.in</a>
              </li>
            </ul>
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-600 bg-slate-700/50 aspect-video max-w-sm">
              <iframe
                title="Jasmine Travels location"
                src={MAP_EMBED_SRC}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <h3 className="text-base font-semibold text-white">Useful Links</h3>
            <div className="mt-2 mb-3 h-0.5 w-12 bg-blue-500" />
            <ul className="space-y-1.5 text-sm text-white/90">
              {usefulLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="flex items-center gap-1 hover:text-blue-300">
                    <span className="text-blue-400">&gt;</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Recruit Process */}
          <div>
            <h3 className="text-base font-semibold text-white">Recruit Process</h3>
            <div className="mt-2 mb-3 h-0.5 w-12 bg-blue-500" />
            <ul className="space-y-1.5 text-sm text-white/90">
              {recruitSteps.map((step) => (
                <li key={step} className="flex items-center gap-1">
                  <span className="text-blue-400">&gt;</span> {step}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-700 bg-slate-900">
        <div className="container-app flex flex-col items-center justify-between gap-3 py-4 sm:flex-row">
          <p className="text-xs text-slate-400 sm:text-sm">
            © Copyright Jasmine Travels. All Rights Reserved
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400 sm:text-sm">Crafted by - Pixdot</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-white transition-colors hover:bg-slate-600"
              aria-label="Back to top"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
