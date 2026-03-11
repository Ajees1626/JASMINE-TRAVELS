import ScrollReveal from './ScrollReveal'

export default function AboutSection({ imageLeft, imageSrc, imageAlt, title, titleHighlight, children }) {
  const contentBlock = (
    <div className="flex flex-col justify-center">
      <h2 className="text-xl font-bold text-slate-800 sm:text-2xl md:text-3xl">
        {titleHighlight ? (
          <>
            {title.split(titleHighlight)[0]}
            <span className="border-b-4 border-blue-600 pb-0.5">{titleHighlight}</span>
            {title.split(titleHighlight)[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {!titleHighlight && (
        <div className="mt-3 mb-6 h-1 w-16 rounded bg-blue-600" />
      )}
      <div className="mt-4 sm:mt-6 text-slate-600 leading-relaxed text-sm sm:text-base [&>ul]:mt-4 [&>ul]:space-y-2 [&>ul]:list-disc [&>ul]:pl-5">
        {children}
      </div>
    </div>
  )

  const imageBlock = (
    <div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-lg ring-1 ring-slate-200/50">
      <img src={imageSrc} alt={imageAlt} className="h-full w-full object-cover" loading="lazy" />
    </div>
  )

  // Left column = image when imageLeft, else content. Right column = content when imageLeft, else image.
  const leftColumn = imageLeft ? imageBlock : contentBlock
  const rightColumn = imageLeft ? contentBlock : imageBlock

  return (
    <section className="bg-white py-12 sm:py-16 md:py-20">
      <div className="container-app">
        <ScrollReveal className="grid gap-8 sm:gap-10 items-center lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            {leftColumn}
          </div>
          <div className="min-w-0">
            {rightColumn}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
