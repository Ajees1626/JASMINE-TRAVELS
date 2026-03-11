import { useState } from 'react'
import PageHero from '../components/PageHero'
import ScrollReveal from '../components/ScrollReveal'
import Footer from '../components/Footer'

const MAP_EMBED_SRC = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.3482099999997!2d78.5892!3d9.5450!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00f15e5a0b4b0f%3A0x2e7b5b5b5b5b5b5b!2sParamakudi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Add your form submission logic here
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1" role="main">
        <PageHero
          title="We are a dedicated team of talent acquisition specialists"
          subtitle="Ready to connect you with the right people. Get in touch with us today!"
          ctaText="Contact us"
          ctaLink="#contact-section"
          bgImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920"
          align="left"
        />

        {/* Contact section: info cards + form */}
        <section id="contact-section" className="container-app py-12 sm:py-16 md:py-20" aria-labelledby="contact-heading">
          <ScrollReveal className="text-center">
            <h2 id="contact-heading" className="text-xl font-bold uppercase tracking-wide text-slate-800 sm:text-2xl md:text-3xl">
              Contact
            </h2>
            <div className="mt-3 flex justify-center">
              <span className="h-1 w-16 rounded bg-blue-600" />
            </div>
          </ScrollReveal>

          <div className="mt-8 sm:mt-12 grid gap-6 sm:gap-8 lg:grid-cols-5 lg:gap-12">
            {/* Left: 4 contact cards (2x2) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:col-span-2">
              <div className="rounded-lg sm:rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
                <div className="mb-3 text-blue-600">
                  <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="font-bold text-slate-800 text-sm sm:text-base">Mobile</h3>
                <p className="mt-1 text-sm text-slate-600"><a href="tel:+919786171465" className="hover:text-blue-600">+91 97861 71465</a></p>
                <p className="text-sm text-slate-600"><a href="tel:04564230165" className="hover:text-blue-600">04564 230165</a></p>
              </div>
              <div className="rounded-lg sm:rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
                <div className="mb-3 text-blue-600">
                  <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="font-bold text-slate-800 text-sm sm:text-base">Email</h3>
                <p className="mt-1 text-sm text-slate-600"><a href="mailto:info@jasminetravels.in" className="hover:text-blue-600">info@jasminetravels.in</a></p>
              </div>
              <div className="rounded-lg sm:rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
                <div className="mb-3 text-blue-600">
                  <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <h3 className="font-bold text-slate-800 text-sm sm:text-base">Location</h3>
                <p className="mt-1 text-sm text-slate-600">Paramakudi (Ramanathapuram),<br />Tamil Nadu</p>
              </div>
              <div className="rounded-lg sm:rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
                <div className="mb-3 text-blue-600">
                  <svg className="h-6 w-6 sm:h-8 sm:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="font-bold text-slate-800 text-sm sm:text-base">Working Hours</h3>
                <p className="mt-1 text-sm text-slate-600">Mon - Sat: 10:00 AM - 7:00 PM</p>
              </div>
            </div>

            {/* Right: Contact form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="rounded-lg sm:rounded-xl border border-slate-200 bg-white p-4 sm:p-6 md:p-8 shadow-sm" aria-label="Contact form">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <div className="mt-4">
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 sm:w-auto"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Map section */}
        <section className="bg-slate-100 py-10 sm:py-12 md:py-16" aria-labelledby="find-us-heading">
          <div className="container-app">
            <ScrollReveal className="text-center mb-4 sm:mb-6">
              <h2 id="find-us-heading" className="text-lg font-bold text-slate-800 sm:text-xl">Find Us</h2>
            </ScrollReveal>
            <div className="overflow-hidden rounded-lg sm:rounded-xl border border-slate-200 bg-white shadow-sm aspect-video max-w-5xl mx-auto min-h-[240px] sm:min-h-[320px]">
              <iframe
                title="Jasmine Travels - Paramakudi"
                src={MAP_EMBED_SRC}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
