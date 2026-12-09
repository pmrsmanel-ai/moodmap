
import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { LogOut, UserRound } from 'lucide-react'

import DashboardSidebar from '../components/navigation/DashboardSidebar'
import BottomNavigation from '../components/navigation/BottomNavigation'
import MoodyFloatingGuide from '../components/common/MoodyFloatingGuide'

import { useAuth } from '../contexts/AuthContext'
import { logoutUser } from '../services/authService'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function DashboardLayout() {
  const [loggingOut, setLoggingOut] = useState(false)

  const { user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    if (loggingOut) return

    try {
      setLoggingOut(true)
      await logoutUser()
      navigate('/login', { replace: true })
    } catch (error) {
      console.error('[MOODMAP] Logout error:', error)
      alert('Gagal keluar. Silakan coba kembali.')
      setLoggingOut(false)
    }
  }

  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'

  return (
    <div className="min-h-screen min-h-dvh bg-background">

      <div className="flex min-h-screen min-h-dvh">

        {/* DESKTOP SIDEBAR */}
        <aside className="hidden w-64 shrink-0 border-r border-border bg-white lg:block">
          <div className="sticky top-0 h-screen">
            <DashboardSidebar />
          </div>
        </aside>

        {/* MAIN AREA */}
        <div className="flex min-w-0 flex-1 flex-col">

          {/* TOPBAR */}
          <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-border bg-white/95 px-3 backdrop-blur-lg sm:h-16 sm:px-5 lg:px-8">

            {/* BRANDING */}
            <div className="min-w-0">

              {/* MOBILE BRAND */}
              <div className="flex items-center gap-2 lg:hidden">
                <img
                  src={LOGO_URL}
                  alt="MOODMAP Logo"
                  className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
                />

                <div className="min-w-0 leading-tight">
                  <p className="font-display text-sm font-bold text-primary sm:text-base">
                    MOODMAP
                  </p>

                  <p className="truncate text-[9px] text-ink-muted sm:text-[10px]">
                    Mental Wellness Platform
                  </p>
                </div>
              </div>

              {/* DESKTOP BRAND */}
              <p className="hidden text-sm text-ink-muted lg:block">
                Your Mental Wellness Journey
              </p>

            </div>

            {/* USER & LOGOUT */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">

              {/* USER NAME */}
              <div className="hidden text-right sm:block">
                <p className="max-w-36 truncate text-sm font-semibold text-ink">
                  {displayName}
                </p>

                <p className="text-[10px] text-ink-muted sm:text-xs">
                  Pengguna MOODMAP
                </p>
              </div>

              {/* USER AVATAR */}
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-primary sm:h-9 sm:w-9">
                <UserRound size={18} />
              </div>

              {/* LOGOUT BUTTON */}
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex h-9 items-center justify-center gap-1.5 rounded-xl border border-danger/20 px-2.5 text-xs font-semibold text-danger transition hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10 sm:gap-2 sm:px-3 sm:text-sm"
                aria-label={loggingOut ? 'Sedang keluar' : 'Logout'}
              >
                <LogOut size={16} />

                <span className="hidden sm:inline">
                  {loggingOut ? 'Keluar...' : 'Logout'}
                </span>
              </button>

            </div>
          </header>

          {/* PAGE CONTENT */}
          <main className="min-w-0 flex-1 px-3 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-4 sm:px-5 sm:pb-28 sm:pt-5 lg:px-8 lg:pb-8 lg:pt-8">
            <div className="mx-auto w-full max-w-7xl">
              <Outlet />
            </div>
          </main>

        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <div className="lg:hidden">
        <BottomNavigation />
      </div>

      {/* FLOATING MOODY */}
      <MoodyFloatingGuide />

    </div>
  )
}
