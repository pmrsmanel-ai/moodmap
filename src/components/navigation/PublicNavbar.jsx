
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { label: 'Beranda', path: '/' },
    { label: 'Tentang', path: '/about' },
    { label: 'Privasi', path: '/privacy' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* BRAND LOGO */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="MOODMAP Beranda"
        >
          <img
            src={LOGO_URL}
            alt="MOODMAP Logo"
            className="h-11 w-11 shrink-0 object-contain"
          />

          <div>
            <h1 className="font-display text-xl font-bold text-ink">
              MOODMAP
            </h1>
            <p className="text-[10px] text-ink-muted">
              Your Mental Wellness Journey
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary'
                    : 'text-ink-secondary hover:text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* DESKTOP AUTH BUTTONS */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-button px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary-soft"
          >
            Masuk
          </Link>

          <Link
            to="/register"
            className="rounded-button bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-primary-dark"
          >
            Mulai Sekarang
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-ink md:hidden"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav className="border-t border-border bg-white p-5 md:hidden">
          <div className="flex flex-col gap-4">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-medium ${
                    isActive
                      ? 'text-primary'
                      : 'text-ink-secondary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="flex gap-3 pt-3">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-button border border-border py-3 text-center text-sm font-semibold"
              >
                Masuk
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-button bg-primary py-3 text-center text-sm font-semibold text-white"
              >
                Daftar
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
