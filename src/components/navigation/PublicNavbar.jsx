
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

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-5 lg:px-8">

        {/* BRAND LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5"
          aria-label="MOODMAP Beranda"
        >
          <img
            src={LOGO_URL}
            alt="MOODMAP Logo"
            className="h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11"
          />

          <div>
            <h1 className="font-display text-lg font-bold leading-tight text-ink sm:text-xl">
              MOODMAP
            </h1>
            <p className="text-[9px] leading-tight text-ink-muted sm:text-[10px]">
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
            className="rounded-button px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary-soft"
          >
            Masuk
          </Link>

          <Link
            to="/register"
            className="rounded-button bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-dark"
          >
            Mulai Sekarang
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-ink transition hover:bg-primary-soft md:hidden"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-border bg-white px-4 py-4 shadow-soft md:hidden"
        >
          <div className="flex flex-col gap-1">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-soft text-primary'
                      : 'text-ink-secondary hover:bg-background hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* MOBILE AUTH BUTTONS */}
            <div className="mt-3 flex gap-3 border-t border-border pt-4">
              <Link
                to="/login"
                onClick={closeMenu}
                className="flex-1 rounded-button border border-border py-3 text-center text-sm font-semibold text-primary transition hover:bg-primary-soft"
              >
                Masuk
              </Link>

              <Link
                to="/register"
                onClick={closeMenu}
                className="flex-1 rounded-button bg-primary py-3 text-center text-sm font-semibold text-white transition hover:bg-primary-dark"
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
