import ScrollReveal from './ScrollReveal'

const coreValues = [
  {
    label: 'Integrity & Transparency',
    icon: (
      <svg className="h-12 w-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    label: 'Team Work',
    icon: (
      <svg className="h-12 w-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
  {
    label: 'Excellence',
    icon: (
      <svg className="h-12 w-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
  },
  {
    label: 'Satisfaction',
    icon: (
      <svg className="h-12 w-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function VisionValues() {
  return (
    <section className="bg-slate-800 py-12 sm:py-16 md:py-20" aria-labelledby="vision-heading">
      <div className="container-app">
        <ScrollReveal className="grid gap-8 sm:gap-12 items-start lg:grid-cols-2 lg:gap-16">
          {/* Left: Vision text */}
          <div>
            <h2 id="vision-heading" className="text-xl font-bold text-white sm:text-2xl md:text-3xl">
              Our Vision & Core Values
            </h2>
            <div className="mt-3 mb-6 flex">
              <span className="h-1 w-16 rounded bg-blue-500" />
            </div>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              To be the most trusted and customer-centric travel partner, delivering seamless, safe,
              and enriching journeys across the globe.
            </p>
            <p className="mt-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              At Jasmine Travels, our vision is to redefine the way people travel — by providing
              tailor-made experiences that go beyond expectations. We aim to be a one-stop solution
              for every traveler, with unmatched reliability, ethical service, and true hospitality.
            </p>
          </div>

          {/* Right: Core values grid */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 md:gap-10">
            {coreValues.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-3 flex items-center justify-center">
                  {item.icon}
                </div>
                <span className="text-sm font-semibold text-white sm:text-base">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
