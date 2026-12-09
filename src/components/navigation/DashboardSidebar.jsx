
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
    <aside className="flex h-full w-full flex-col bg-white">

      {/* BRAND LOGO */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-border px-6">
        <img
          src={LOGO_URL}
          alt="MOODMAP Logo"
          className="h-11 w-11 shrink-0 object-contain"
        />

        <div className="min-w-0">
          <h1 className="font-display text-lg font-bold text-ink">
            MOODMAP
          </h1>
          <p className="text-[10px] text-ink-muted">
            Mental Wellness Platform
          </p>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 space-y-7 overflow-y-auto px-4 py-7">

        {navigation.map((group) => (
          <div key={group.label}>
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-ink-muted">
              {group.label}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'bg-primary-soft text-primary'
                          : 'text-ink-secondary hover:bg-background hover:text-primary'
                      }`
                    }
                  >
                    <Icon size={19} />
                    {item.name}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}

      </div>

      {/* PROFILE */}
      <div className="shrink-0 border-t border-border p-4">
        <NavLink
          to="/profile"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl p-3 transition ${
              isActive
                ? 'bg-primary-soft text-primary'
                : 'hover:bg-background'
            }`
          }
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-soft text-primary">
            <UserRound size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-ink">
              My Profile
            </p>
            <p className="text-xs text-ink-muted">
              Pengaturan akun
            </p>
          </div>
        </NavLink>
      </div>

    </aside>
  )
}
