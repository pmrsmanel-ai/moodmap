
import { Outlet } from 'react-router-dom'

import PublicNavbar from '../components/navigation/PublicNavbar'
import MoodyFloatingGuide from '../components/common/MoodyFloatingGuide'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-background">
      {/* PUBLIC NAVBAR */}
      <PublicNavbar />

      {/* PAGE CONTENT */}
      <main>
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border bg-white px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

          {/* BRANDING */}
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`}
              alt="MOODMAP Logo"
              className="h-12 w-12 shrink-0 object-contain"
            />

            <div>
              <p className="font-display font-bold text-primary">
                MOODMAP
              </p>

              <p className="text-xs text-ink-muted">
                Kenali Emosimu, Temukan Keseimbanganmu.
              </p>
            </div>
          </div>

          {/* COPYRIGHT */}
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} MOODMAP. All rights reserved.
          </p>

        </div>
      </footer>

      {/* FLOATING MOODY */}
      <MoodyFloatingGuide />
    </div>
  )
}
