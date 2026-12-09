
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  Target,
  Heart,
  Users,
  ChartNoAxesCombined,
  Trophy,
  UserRound,
  ChevronRight,
} from 'lucide-react'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

const navigation = [
  {
    label: 'Menu Utama',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'MOODY Learn', path: '/learn', icon: BookOpen },
      { name: 'MOODY Quest', path: '/quest', icon: Target },
      { name: 'MOODY Rest', path: '/rest', icon: Heart },
      { name: 'MOODY Konsul', path: '/konsul', icon: Users },
    ],
  },
  {
    label: 'Perkembangan',
    items: [
      { name: 'Progress', path: '/progress', icon: ChartNoAxesCombined },
      { name: 'Rewards', path: '/rewards', icon: Trophy },
    ],
  },
]

export default function DashboardSidebar({ onNavigate }) {
  return (
    <aside className="flex h-full w-full flex-col overflow-hidden bg-white">

      {/* BRAND */}
      <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-border px-5">
        <img
          src={LOGO_URL}
          alt="MOODMAP Logo"
          className="h-10 w-10 shrink-0 object-contain"
        />

        <div className="min-w-0">
          <h1 className="font-display text-base font-bold leading-tight text-primary">
            MOODMAP
          </h1>
          <p className="mt-0.5 text-[10px] text-ink-muted">
            Mental Wellness Platform
          </p>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav
        aria-label="Navigasi dashboard"
        className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-3 py-5"
      >
        {navigation.map((group) => (
          <div key={group.label}>

            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-ink-muted">
              {group.label}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/dashboard'}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `group flex min-h-10 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                        isActive
                          ? 'bg-primary-soft font-semibold text-primary'
                          : 'font-medium text-ink-secondary hover:bg-background hover:text-primary'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={19}
                          strokeWidth={isActive ? 2.4 : 1.8}
                          className="shrink-0"
                        />

                        <span className="min-w-0 flex-1">
                          {item.name}
                        </span>

                        {isActive && (
                          <ChevronRight
                            size={15}
                            className="shrink-0 text-primary"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                )
              })}
            </div>

          </div>
        ))}
      </nav>

      {/* PROFILE */}
      <div className="shrink-0 border-t border-border bg-white p-3">
        <NavLink
          to="/profile"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl p-3 transition ${
              isActive
                ? 'bg-primary-soft text-primary'
                : 'text-ink-secondary hover:bg-background'
            }`
          }
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-primary">
            <UserRound size={20} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">
              My Profile
            </p>
            <p className="text-xs text-ink-muted">
              Pengaturan akun
            </p>
          </div>

          <ChevronRight size={16} className="shrink-0 text-ink-muted" />
        </NavLink>
      </div>

    </aside>
  )
}
