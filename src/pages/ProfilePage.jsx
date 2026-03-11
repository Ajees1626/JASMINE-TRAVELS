import PageHero from '../components/PageHero'
import Footer from '../components/Footer'
import ScrollReveal from '../components/ScrollReveal'

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1" role="main">
        <PageHero
          title="At Jasmine Travels, we pride ourselves on delivering candidates"
          subtitle="Who meet industry benchmarks. Our streamlined quality process ensures reliability, competence, and client satisfaction every time."
          ctaText="Contact us"
          ctaLink="/contact"
          bgImage="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920"
          align="left"
        />
        <section className="container-app py-12 sm:py-16" aria-labelledby="profile-heading">
          <ScrollReveal>
            <h2 id="profile-heading" className="text-xl font-bold text-slate-800 mb-4 sm:text-2xl">Profile</h2>
            <p className="text-slate-600 max-w-2xl text-sm sm:text-base">
            With 20+ years of trusted travel service across India and abroad, Jasmine Travels
            is your licensed partner for seamless journeys. Global reach. Local presence.
            </p>
          </ScrollReveal>
        </section>

        {/* Travel Agency Information */}
        <section className="bg-slate-50 py-12 sm:py-16 md:py-20" aria-labelledby="travel-agency-heading">
          <div className="container-app">
            <ScrollReveal className="text-center mb-8 sm:mb-10">
              <h2 id="travel-agency-heading" className="text-xl font-bold text-slate-800 sm:text-2xl">
                Travel Agency Information
              </h2>
            </ScrollReveal>

            <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-4 sm:p-6 md:p-8">
              <dl className="space-y-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <dt className="font-medium text-slate-600 shrink-0 sm:w-48">Name of Travel Agency:</dt>
                  <dd className="text-slate-800">Jasmine Travels</dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <dt className="font-medium text-slate-600 shrink-0 sm:w-48">Agency License Holder:</dt>
                  <dd className="text-slate-800">Mr. Halimullah Khan</dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <dt className="font-medium text-slate-600 shrink-0 sm:w-48">License Number:</dt>
                  <dd className="text-slate-800">B-1017/TN/PER/100/5/10249/2023</dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <dt className="font-medium text-slate-600 shrink-0 sm:w-48">Address of the Agency:</dt>
                  <dd className="text-slate-800">
                    8/9, F2, Bhagavath Singh Road, Paramakudi – 623707,
                    <br />
                    Ramanathapuram District, Tamil Nadu, India
                  </dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <dt className="font-medium text-slate-600 shrink-0 sm:w-48">Contact Number:</dt>
                  <dd className="text-slate-800">
                    <a href="tel:+919786171465" className="text-blue-600 hover:underline">+91 97861 71465</a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <dt className="font-medium text-slate-600 shrink-0 sm:w-48">TelePhone Number:</dt>
                  <dd className="text-slate-800">
                    <a href="tel:04564230165" className="text-blue-600 hover:underline">04564 230165</a>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <dt className="font-medium text-slate-600 shrink-0 sm:w-48">Email:</dt>
                  <dd className="text-slate-800">
                    <a href="mailto:info@jasminetravels.in" className="text-blue-600 hover:underline">info@jasminetravels.in</a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-10 sm:mt-12 grid gap-6 sm:gap-8 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-4">
                  eMigrate Helpdesk (Government of India Support)
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>
                    <span className="font-medium text-slate-700">Phone:</span>{' '}
                    <a href="tel:+911126885021" className="text-blue-600 hover:underline">+91-11-2688-5021</a>
                  </li>
                  <li>
                    <span className="font-medium text-slate-700">Email:</span>{' '}
                    <a href="mailto:helpdesk@emigrate.gov.in" className="text-blue-600 hover:underline">helpdesk@emigrate.gov.in</a>
                  </li>
                  <li>
                    <span className="font-medium text-slate-700">Website:</span>{' '}
                    <a href="https://www.emigrate.gov.in" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.emigrate.gov.in</a>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
                <h3 className="text-base font-bold text-slate-800 mb-2 sm:text-lg">
                  Protector of Emigrants (POE Office) – Chennai
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Government of India, Ministry of External Affairs,
                </p>
                <ul className="space-y-2 text-slate-600">
                  <li>Rayala Towers, No.2, 4th Floor,</li>
                  <li>Anna Salai, Chennai – 600 002, Tamil Nadu, India</li>
                  <li>
                    <span className="font-medium text-slate-700">Phone:</span>{' '}
                    <a href="tel:+914428525610" className="text-blue-600 hover:underline">+91-44-2852 5610</a>
                    {' · '}
                    <a href="tel:+914428521337" className="text-blue-600 hover:underline">+91-44-2852 1337</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Mode of Payment of Service Charges */}
        <section className="bg-white py-12 sm:py-16 md:py-20" aria-labelledby="payment-heading">
          <div className="container-app">
            <ScrollReveal className="text-center">
              <h2 id="payment-heading" className="text-xl font-bold uppercase tracking-wide text-slate-800 sm:text-2xl md:text-3xl">
                Mode of Payment of Service Charges
              </h2>
              <div className="mt-3 flex justify-center">
                <span className="h-1 w-16 rounded bg-blue-600" />
              </div>
            </ScrollReveal>
            <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
              <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md">
                <div className="mb-4 flex h-14 w-14 items-center justify-center text-blue-600">
                  <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-center font-semibold text-slate-800">Cheque</p>
              </div>
              <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md">
                <div className="mb-4 flex h-14 w-14 items-center justify-center text-blue-600">
                  <svg className="h-10 w-10 sm:h-12 sm:w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <p className="text-center font-semibold text-slate-800">Net banking transfer/NEFT</p>
              </div>
              <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md">
                <div className="mb-4 flex h-14 w-14 items-center justify-center text-blue-600">
                  <svg className="h-10 w-10 sm:h-12 sm:w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-center font-semibold text-slate-800">Deposit in Bank Account</p>
                <p className="mt-2 text-center text-sm text-slate-500">(We do not accept cash transactions)</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
