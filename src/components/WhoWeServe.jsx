import { useState } from 'react'
import ScrollReveal from './ScrollReveal'

const serveCards = [
  {
    label: 'Logistics Staff',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2a1 1 0 011 1v8a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1m1-4v1a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1m1-4a1 1 0 011-1h1m-1 4v1a1 1 0 001 1h1a1 1 0 001-1v-1m1-4a1 1 0 00-1-1h-1a1 1 0 00-1 1v1" />
      </svg>
    ),
  },
  {
    label: 'Service Professionals',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    label: 'Medical Travelers',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: 'Construction Workers',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m0 0v-2m0 2H7m10 0v-2m0 2v-2m-2 0h2" />
      </svg>
    ),
  },
  {
    label: 'Gas Sector Employees',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    label: 'Technical Personnel',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: 'Skilled Workers',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: 'Safety Personnel',
    icon: (isSelected) => (
      <svg className={isSelected ? 'h-10 w-10 text-white' : 'h-10 w-10 text-blue-600'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
]

export default function WhoWeServe() {
  const [selectedIndex, setSelectedIndex] = useState(0)

  return (
    <section className="bg-white py-12 sm:py-16 md:py-20" aria-labelledby="who-we-serve-heading">
      <div className="container-app">
        <ScrollReveal className="text-center mb-8 sm:mb-12">
          <h2 id="who-we-serve-heading" className="text-xl font-bold text-slate-800 sm:text-2xl md:text-3xl">
            Who We Serve
          </h2>
          <div className="mt-3 flex justify-center">
            <span className="h-1 w-16 rounded bg-blue-600" />
          </div>
        </ScrollReveal>

        <ScrollReveal className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-6">
          {serveCards.map((card, index) => {
            const isSelected = selectedIndex === index
            return (
              <button
                key={card.label}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`flex flex-col items-center justify-center gap-2 sm:gap-3 rounded-lg sm:rounded-xl border-2 p-4 sm:p-6 text-center transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isSelected
                    ? 'border-blue-600 bg-blue-600 text-white shadow-lg'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50'
                }`}
              >
                {card.icon(isSelected)}
                <span className="text-sm font-semibold sm:text-base">
                  {card.label}
                </span>
              </button>
            )
          })}
        </ScrollReveal>
      </div>
    </section>
  )
}
