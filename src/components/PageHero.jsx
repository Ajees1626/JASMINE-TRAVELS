import { Link } from 'react-router-dom'

const DEFAULT_BG = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920'

export default function PageHero({ title, subtitle, ctaText = 'Contact us', ctaLink = '/contact', bgImage = DEFAULT_BG, align = 'center' }) {
  const isLeft = align === 'left'
  return (
    <section className="relative h-[50vh] min-h-[320px] sm:h-[52vh] sm:min-h-[360px] md:h-[55vh] md:min-h-[380px] w-full overflow-hidden" aria-label="Page hero">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-slate-900/60" />
      <div className={`relative z-10 flex h-full items-center ${isLeft ? 'justify-start' : 'justify-center'}`}>
        <div className={`container-app ${isLeft ? 'text-left' : 'text-center'}`}>
          <h1 className="text-2xl font-bold leading-tight text-white drop-shadow-lg sm:text-3xl md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className={`mt-3 max-w-2xl text-base text-white/95 sm:mt-4 sm:text-lg md:text-xl ${isLeft ? '' : 'mx-auto'}`}>
              {subtitle}
            </p>
          )}
          {ctaText && (
            <Link
              to={ctaLink}
              className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-blue-700 sm:mt-6 sm:px-6 sm:py-3 sm:text-base"
            >
              {ctaText}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
