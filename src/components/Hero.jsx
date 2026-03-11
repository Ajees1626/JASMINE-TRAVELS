import { useState, useEffect, useCallback } from 'react'

const slides = [
  {
    headline: 'Your Trusted Partner for Every Journey',
    subheadline: 'Expert Travel Planning for Families, Corporates & Pilgrims.',
    cta: 'Contact us',
    bgImage: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920',
  },
  {
    headline: '20+ Years of Trusted Travel Service Across India & Abroad',
    subheadline: 'Your Licensed Partner in Seamless Journeys',
    cta: 'Contact us',
    bgImage: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=1920',
  },
  {
    headline: "From Tamil Nadu to the World, We've Got You Covered",
    subheadline: 'Reliable Travel Support with Clear, Ethical Practices',
    cta: 'Contact us',
    bgImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920',
  },
]

const AUTOPLAY_INTERVAL = 5000

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(goToNext, AUTOPLAY_INTERVAL)
    return () => clearInterval(timer)
  }, [goToNext])

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  return (
    <section className="relative h-[60vh] min-h-[360px] sm:h-[65vh] sm:min-h-[400px] md:h-[70vh] md:min-h-[420px] w-full overflow-hidden" aria-label="Hero carousel">
      {slides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{
            opacity: index === currentIndex ? 1 : 0,
            zIndex: index === currentIndex ? 1 : 0,
          }}
          aria-hidden={index !== currentIndex}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.bgImage})` }}
          />
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]" />
          <div className="relative z-10 flex h-full items-center">
            <div className="container-app">
              <div className="max-w-2xl">
                <h1 className="text-2xl font-bold leading-tight text-white drop-shadow-lg sm:text-3xl md:text-4xl lg:text-5xl">
                  {slide.headline}
                </h1>
                <p className="mt-3 text-base text-white/95 sm:mt-4 sm:text-lg md:text-xl">
                  {slide.subheadline}
                </p>
                <a
                  href="/contact"
                  className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-blue-700 sm:mt-6 sm:px-6 sm:py-3 sm:text-base"
                >
                  {slide.cta}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Previous / Next arrows */}
      <button
        type="button"
        onClick={goToPrev}
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/35 sm:left-4 md:left-6"
        aria-label="Previous slide"
      >
        <svg className="h-6 w-6 md:h-8 md:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={goToNext}
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition-colors hover:bg-white/35 sm:right-4 md:right-6"
        aria-label="Next slide"
      >
        <svg className="h-6 w-6 md:h-8 md:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-6" role="tablist" aria-label="Slide indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            className={`h-2 w-2 rounded-full transition-all md:h-2.5 md:w-2.5 ${
              index === currentIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
