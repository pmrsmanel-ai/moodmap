
import { Outlet } from 'react-router-dom'
import PublicNavbar from '../components/navigation/PublicNavbar'
import MoodyFloatingGuide from '../components/common/MoodyFloatingGuide'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">

      {/* NAVBAR */}
      <PublicNavbar />

      {/* MAIN CONTENT */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-border bg-white px-4 py-5 sm:px-5 sm:py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

          <div className="flex items-center gap-2.5">
            <img
              src={LOGO_URL}
              alt="MOODMAP Logo"
              className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
            />

            <div className="text-left">
              <p className="font-display text-sm font-bold text-primary sm:text-base">
                MOODMAP
              </p>

              <p className="text-[10px] leading-relaxed text-ink-muted sm:text-xs">
                Kenali Emosimu, Temukan Keseimbanganmu.
              </p>
            </div>
          </div>

          <p className="text-[10px] text-ink-muted sm:text-xs">
            © {new Date().getFullYear()} MOODMAP. All rights reserved.
          </p>

        </div>
      </footer>

      {/* FLOATING MOODY GUIDE */}
      <MoodyFloatingGuide />

    </div>
  )
}
