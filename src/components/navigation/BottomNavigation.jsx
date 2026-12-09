
import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  Target,
  Heart,
  MoreHorizontal,
  Users,
  ChartNoAxesCombined,
  Trophy,
  UserRound,
  X,
} from 'lucide-react'

const mainNavigation = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Learn', path: '/learn', icon: BookOpen },
  { name: 'Quest', path: '/quest', icon: Target },
  { name: 'Rest', path: '/rest', icon: Heart },
  { name: 'Konsul', path: '/konsul', icon: Users },
]

const moreNavigation = [
  { name: 'Progress', path: '/progress', icon: ChartNoAxesCombined },
  { name: 'Rewards', path: '/rewards', icon: Trophy },
  { name: 'Profil', path: '/profile', icon: UserRound },
]

export default function BottomNavigation() {
  const [moreOpen, setMoreOpen] = useState(false)
  const { pathname } = useLocation()

  const moreActive = moreNavigation.some(
    (item) =>
      pathname === item.path ||
      pathname.startsWith(`${item.path}/`)
  )

  useEffect(() => {
    setMoreOpen(false)
  }, [pathname])

  return (
    <>
      {/* OVERLAY */}
      {moreOpen && (
        <button
          type="button"
          aria-label="Tutup menu lainnya"
          onClick={() => setMoreOpen(false)}
          className="fixed inset-0 z-[39] bg-black/20 lg:hidden"
        />
      )}

      {/* MORE MENU */}
      {moreOpen && (
        <div
          className="fixed bottom-[calc(64px+env(safe-area-inset-bottom)+0.5rem)] right-3 z-50 w-56 rounded-2xl border border-border bg-white p-2 shadow-xl sm:right-5 lg:hidden"
          role="menu"
          aria-label="Menu lainnya"
        >
          <div className="flex items-center justify-between px-3 py-2">
            <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Menu lainnya
            </p>

            <button
              type="button"
              onClick={() => setMoreOpen(false)}
              aria-label="Tutup menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition hover:bg-background"
            >
              <X size={16} />
            </button>
          </div>

          {moreNavigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                role="menuitem"
                onClick={() => setMoreOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-primary-soft text-primary'
                      : 'text-ink-secondary hover:bg-background'
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            )
          })}
        </div>
      )}

      {/* BOTTOM NAVIGATION */}
      <nav
        aria-label="Navigasi utama"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(30,25,70,0.06)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-6">

          {/* MAIN MENU */}
          {mainNavigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/dashboard'}
                className={({ isActive }) =>
                  `flex min-w-0 flex-col items-center justify-center gap-1 transition ${
                    isActive
                      ? 'text-primary'
                      : 'text-ink-muted hover:text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex h-8 w-10 items-center justify-center rounded-2xl transition ${
                        isActive ? 'bg-primary-soft' : ''
                      }`}
                    >
                      <Icon
                        size={20}
                        strokeWidth={isActive ? 2.5 : 1.8}
                      />
                    </span>

                    <span
                      className={`whitespace-nowrap text-[9px] ${
                        isActive ? 'font-bold' : 'font-medium'
                      }`}
                    >
                      {item.name}
                    </span>
                  </>
                )}
              </NavLink>
            )
          })}

          {/* MORE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMoreOpen((value) => !value)}
            aria-expanded={moreOpen}
            aria-haspopup="true"
            aria-label="Menu lainnya"
            className={`flex min-w-0 flex-col items-center justify-center gap-1 transition ${
              moreActive || moreOpen
                ? 'text-primary'
                : 'text-ink-muted hover:text-primary'
            }`}
          >
            <span
              className={`flex h-8 w-10 items-center justify-center rounded-2xl transition ${
                moreActive || moreOpen ? 'bg-primary-soft' : ''
              }`}
            >
              {moreOpen ? (
                <X size={21} />
              ) : (
                <MoreHorizontal size={22} />
              )}
            </span>

            <span
              className={`whitespace-nowrap text-[9px] ${
                moreActive || moreOpen
                  ? 'font-bold'
                  : 'font-medium'
              }`}
            >
              Lainnya
            </span>
          </button>

        </div>
      </nav>
    </>
  )
}
