
import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { LogOut, UserRound } from 'lucide-react'

import DashboardSidebar from '../components/navigation/DashboardSidebar'
import BottomNavigation from '../components/navigation/BottomNavigation'
import MoodyFloatingGuide from '../components/common/MoodyFloatingGuide'

import { useAuth } from '../contexts/AuthContext'
import { logoutUser } from '../services/authService'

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
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">

        {/* DESKTOP SIDEBAR */}
        <aside className="hidden w-64 shrink-0 border-r border-border bg-white lg:block">
          <div className="sticky top-0 h-screen">
            <DashboardSidebar />
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="min-w-0 flex-1 pb-24 lg:pb-0">

          {/* TOPBAR */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white/95 px-4 backdrop-blur-lg lg:px-8">

            {/* BRANDING */}
            <div>
              {/* Mobile Logo */}
              <div className="flex items-center gap-2 lg:hidden">
                <img
                  src={`${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`}
                  alt="MOODMAP Logo"
                  className="h-9 w-9 shrink-0 object-contain"
                />

                <div className="leading-tight">
                  <p className="font-display text-base font-bold text-primary">
                    MOODMAP
                  </p>
                  <p className="text-[10px] text-ink-muted">
                    Mental Wellness Platform
                  </p>
                </div>
              </div>

              {/* Desktop Subtitle */}
              <p className="hidden text-sm text-ink-muted lg:block">
                Your Mental Wellness Journey
              </p>
            </div>

            {/* USER & LOGOUT */}
            <div className="flex items-center gap-3">

              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-ink">
                  {displayName}
                </p>
                <p className="text-xs text-ink-muted">
                  Pengguna MOODMAP
                </p>
              </div>

              {/* USER AVATAR */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-primary">
                <UserRound size={19} />
              </div>

              {/* LOGOUT BUTTON */}
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2 rounded-xl border border-danger/20 px-3 py-2 text-sm font-semibold text-danger transition hover:bg-danger/10 disabled:opacity-50"
                aria-label="Logout"
              >
                <LogOut size={17} />
                <span className="hidden sm:inline">
                  {loggingOut ? 'Keluar...' : 'Logout'}
                </span>
              </button>

            </div>
          </header>

          {/* PAGE CONTENT */}
          <main className="mx-auto w-full max-w-7xl p-4 sm:p-5 lg:p-8">
            <Outlet />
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
