import { useState, useEffect, useCallback } from 'react'
import ScrollReveal from './ScrollReveal'

const services = [
  { title: 'Recruitment for ECNR Countries', fee: 'Fee/Charge - INR 30,000 Maximum' },
  { title: 'Recruitment for Unskilled Workers', fee: 'Fee/Charge - INR 30,000 Maximum' },
  { title: 'Recruitment for Skilled Workers', fee: 'Fee/Charge - INR 30,000 Maximum' },
  { title: 'Recruitment for Healthcare Sector', fee: 'Fee/Charge - INR 30,000 Maximum' },
  { title: 'Recruitment for Hospitality & Facility', fee: 'Fee/Charge - INR 30,000 Maximum' },
]

const AUTOPLAY_MS = 4000

function BriefcaseIcon() {
  return (
    <svg className="h-10 w-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )
}

export default function ServicesOffered() {
  const [current, setCurrent] = useState(0)

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % services.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(goNext, AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [goNext])

  const goTo = (index) => setCurrent(index)

  return (
    <section className="bg-slate-800 py-12 sm:py-16 md:py-20" aria-labelledby="services-offered-heading">
      <div className="container-app">
        <ScrollReveal className="text-center">
          <h2 id="services-offered-heading" className="text-xl font-bold uppercase tracking-wide text-white sm:text-2xl md:text-3xl">
            Services Offered
          </h2>
          <div className="mt-3 flex justify-center">
            <span className="h-1 w-16 rounded bg-blue-500" />
          </div>
        </ScrollReveal>

        <div className="relative mt-8 sm:mt-12 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {services.map((item, index) => (
              <div key={index} className="min-w-full shrink-0 px-2 sm:px-4 md:px-8">
                <div className="mx-auto max-w-md rounded-xl border border-slate-600 bg-slate-700/80 p-6 sm:p-8 shadow-lg">
                  <div className="mb-4">
                    <BriefcaseIcon />
                  </div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-xs text-white/80 sm:text-sm">{item.fee}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 sm:mt-8 flex justify-center gap-2" role="tablist" aria-label="Service slides">
          {services.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                index === current ? 'scale-125 bg-blue-500' : 'bg-slate-500 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
