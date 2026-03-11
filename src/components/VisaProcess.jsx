import ScrollReveal from './ScrollReveal'

const processSteps = [
  {
    title: 'Digital Enquiry & Booking',
    description: 'Customers can reach out to us through our website, social media, or WhatsApp. We respond promptly with custom travel solutions based on your needs.',
    icon: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
  },
  {
    title: 'Traveler Registration',
    description: 'Clients provide their travel details, including destination, purpose (tourism/business/pilgrimage), and personal documents for visa or ticket processing.',
    icon: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  {
    title: 'Document Verification & Visa Processing',
    description: 'Our experienced team verifies all documents and assists with visa applications through trusted embassy partners or authorized centers.',
    icon: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Ticketing & Travel Coordination',
    description: 'Once approved, we manage flight bookings, accommodations, insurance (if needed), and full itinerary planning for a seamless travel experience.',
    icon: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1.62c0 .724.289 1.42.803 1.932L10 20.414V12a2 2 0 012-2h8a2 2 0 00-2-2h-2.945M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Pre-Departure Support',
    description: 'We guide you with travel tips, baggage instructions, health guidelines, and airport coordination - ensuring you\'re fully ready for your journey.',
    icon: (
      <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
  },
]

export default function VisaProcess() {
  return (
    <section className="bg-slate-800 py-12 sm:py-16 md:py-20" aria-labelledby="visa-process-heading">
      <div className="container-app">
        <ScrollReveal>
          <h2 id="visa-process-heading" className="text-xl font-bold text-white sm:text-2xl md:text-3xl">
            Visa & Travel Assistance Process
          </h2>
          <div className="mt-3 mb-8 sm:mb-10 flex">
            <span className="h-1 w-16 rounded bg-blue-500" />
          </div>

          <div className="mb-10 sm:mb-12 max-w-4xl space-y-4 text-white/90 text-sm sm:text-base">
            <p className="leading-relaxed">
            With over 24 years of experience in the travel and visa support industry, Jasmine Travels
            has built a strong reputation for delivering transparent, efficient, and hassle-free
            travel solutions.
          </p>
          <p className="leading-relaxed">
            We work closely with clients as partners — understanding their unique travel needs and
            guiding them through each step of the process, whether it&apos;s for tourism, business,
            or pilgrimage.
          </p>
          <p className="leading-relaxed">
            We specialize in visa processing for GCC & other countries, ticketing, hotel booking,
            and complete travel coordination. Our reputation is particularly strong in offering
            smooth documentation support and timely approvals, especially for Middle East countries.
          </p>
          <p className="leading-relaxed">
            From individual travelers to corporate groups, our services cover a wide range of needs —
            including everything from tourist visas to work permits, with end-to-end support
            provided by our seasoned team.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className={`rounded-xl bg-slate-700/80 p-6 ring-1 ring-slate-600/50 ${index === 4 ? 'sm:col-span-2 lg:max-w-[calc(50%-1rem)] lg:justify-self-center' : ''}`}
            >
              <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-lg bg-slate-600/50">
                {step.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-white/90 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
