import ScrollReveal from './ScrollReveal'

// Replace with your client logo image paths (in public/) or external URLs
const clients = [
  { name: 'Noble Venture', logo: null },
  { name: 'Noble Venture', logo: null },
  { name: 'Noble Venture', logo: null },
  { name: 'Noble Venture', logo: null },
  { name: 'Noble Venture', logo: null },
  { name: 'Noble Venture', logo: null },
]

function PlaceholderLogo({ name }) {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <span className="text-xl font-bold text-slate-800">
        Nob<span className="inline-block w-2 align-middle text-slate-500">le</span>
      </span>
      <span className="text-xs font-medium uppercase tracking-wider text-slate-500 mt-0.5">
        Venture
      </span>
    </div>
  )
}

function ClientCard({ client }) {
  return (
    <div className="flex h-16 w-32 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50/50 px-4 transition-colors hover:border-slate-300 hover:bg-slate-50">
      {client.logo ? (
        <img
          src={client.logo}
          alt={client.name}
          className="max-h-12 w-full object-contain object-center"
        />
      ) : (
        <PlaceholderLogo name={client.name} />
      )}
    </div>
  )
}

export default function OurClientele() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20" aria-labelledby="clientele-heading">
      <div className="container-app">
        <ScrollReveal className="text-center mb-8 sm:mb-12">
          <h2 id="clientele-heading" className="text-xl font-bold tracking-wide text-slate-800 uppercase sm:text-2xl md:text-3xl">
            Our Clientele
          </h2>
          <div className="mt-3 flex justify-center">
            <span className="h-1 w-16 rounded bg-blue-600" />
          </div>
        </ScrollReveal>

        <div className="overflow-hidden -mx-4 sm:mx-0">
          <div
            className="flex items-center gap-6 sm:gap-10 md:gap-14 lg:gap-16 w-max"
            style={{
              animation: 'marquee-left 25s linear infinite',
            }}
          >
            {[...clients, ...clients].map((client, index) => (
              <ClientCard key={index} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
