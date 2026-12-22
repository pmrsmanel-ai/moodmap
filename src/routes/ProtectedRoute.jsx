import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '../contexts/AuthContext'
import { getInitialScreening } from '../services/screeningService'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  const [screeningDone, setScreeningDone] = useState(false)
  const [checkingScreening, setCheckingScreening] = useState(true)
  const [screeningError, setScreeningError] = useState('')

  useEffect(() => {
    let active = true

    async function checkScreening() {
      if (!user) {
        setCheckingScreening(false)
        return
      }

      setCheckingScreening(true)
      setScreeningError('')

      try {
        const result = await getInitialScreening(user.id)

        if (!active) return

        setScreeningDone(Boolean(result))
      } catch (error) {
        console.error('[MOODMAP] Screening status error:', error)

        if (!active) return

        setScreeningError(
          error.message || 'Gagal memeriksa status skrining.'
        )
      } finally {
        if (active) setCheckingScreening(false)
      }
    }

    checkScreening()

    return () => {
      active = false
    }
  }, [user?.id])

  if (loading || (user && checkingScreening)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
          <p className="text-sm text-ink-muted">
            Memeriksa akun dan skrining...
          </p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (screeningError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md rounded-2xl border border-border bg-white p-6 text-center shadow-card">
          <h1 className="text-lg font-bold text-ink">
            Belum dapat memeriksa skrining
          </h1>
          <p className="mt-3 text-sm text-ink-secondary">
            {screeningError}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    )
  }

  const isScreeningPage = location.pathname === '/screening'

  if (!screeningDone && !isScreeningPage) {
    return <Navigate to="/screening" replace />
  }

  if (screeningDone && isScreeningPage) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet context={{ completeScreening: () => setScreeningDone(true) }} />
}
