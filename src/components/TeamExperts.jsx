import ScrollReveal from './ScrollReveal'

const teamPoints = [
  'With over 24 years of excellence in the travel industry Jasmine Travels stands as a trusted name in delivering reliable, comfortable and customized travel solutions across the globe.',
  'We work hand-in-hand with our clients as partners, understanding their unique travel needs — whether it\'s for leisure, business, or pilgrimage — and turning their journeys into memorable experiences.',
  'Our expert team is well-versed in visa processing, international ticketing, hotel bookings, tour packages, and more. With a strong presence across Tamil Nadu and the Middle East, we\'ve built a stellar reputation for ethical practices, personalized service, and prompt assistance.',
  'From individual travelers to large groups, we cater to a wide spectrum of clients ensuring safe, seamless, and affordable travel every step of the way.',
]

function CheckIcon() {
  return (
    <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default function TeamExperts() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20" aria-labelledby="team-heading">
      <div className="container-app">
        <ScrollReveal className="grid gap-8 sm:gap-12 items-center lg:grid-cols-2 lg:gap-16">
          {/* Left: Heading + bullet points */}
          <div>
            <h2 id="team-heading" className="text-xl font-bold text-slate-800 sm:text-2xl md:text-3xl">
              Our Team of Travel Planners & Visa Experts
            </h2>
            <div className="mt-3 mb-8 flex">
              <span className="h-1 w-16 rounded bg-sky-400" />
            </div>
            <ul className="space-y-5">
              {teamPoints.map((text, index) => (
                <li key={index} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500">
                    <CheckIcon />
                  </span>
                  <span className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-lg ring-1 ring-slate-200/50 w-full max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Our team of travel planners and visa experts collaborating"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
