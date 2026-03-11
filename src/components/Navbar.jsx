import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { label: 'HOME', path: '/' },
  { label: 'SERVICE', path: '/service' },
  { label: 'ABOUT', path: '/about' },
  { label: 'PROFILE', path: '/profile' },
  { label: 'CONTACT', path: '/contact' },
]

function LogoIcon() {
  return (
    <svg
      className="h-10 w-10 shrink-0 text-blue-600"
      viewBox="0 0 40 40"
      fill="currentColor"
      aria-hidden
    >
      <circle cx="20" cy="20" r="6" />
      <circle cx="20" cy="8" r="5" />
      <circle cx="28" cy="14" r="5" />
      <circle cx="28" cy="26" r="5" />
      <circle cx="20" cy="32" r="5" />
      <circle cx="12" cy="26" r="5" />
      <circle cx="12" cy="14" r="5" />
    </svg>
  )
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200" role="banner">
      <nav className="container-app" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 sm:h-[4.5rem] md:h-20">
          {/* Logo + Brand + Tagline */}
          <NavLink
            to="/"
            className="flex items-center gap-3"
            onClick={() => setMobileMenuOpen(false)}
          >
            <LogoIcon />
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-slate-900">
                Jasmine travels
              </span>
              <span className="text-xs font-medium text-sky-500 md:text-sm">
                Global reach. local presence
              </span>
            </div>
          </NavLink>

          {/* Desktop nav - uppercase links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-semibold uppercase tracking-wide transition-colors ${
                      isActive
                        ? 'text-blue-600'
                        : 'text-slate-800 hover:text-blue-600'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `block py-3 px-2 text-sm font-semibold uppercase ${
                        isActive ? 'text-blue-600 bg-blue-50' : 'text-slate-800'
                      }`
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
