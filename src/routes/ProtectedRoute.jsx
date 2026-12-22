import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useAuth } from '../contexts/AuthContext'
import { getInitialScreening } from '../services/screeningService'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  const [screeningState, setScreeningState] = useState({
    userId: null,
    status: 'checking',
    error: '',
  })

  useEffect(() => {
    let active = true

    async function checkScreening() {
      if (!user?.id) {
        setScreeningState({
          userId: null,
          status: 'unauthenticated',
          error: '',
        })
        return
      }

      setScreeningState({
        userId: user.id,
        status: 'checking',
        error: '',
      })

      try {
        const result = await getInitialScreening(user.id)

        if (!active) return

        setScreeningState({
          userId: user.id,
          status: result ? 'done' : 'required',
          error: '',
        })
      } catch (error) {
        console.error(
          '[MOODMAP] Screening status error:',
          error
        )

        if (!active) return

        setScreeningState({
          userId: user.id,
          status: 'error',
          error:
            error.message ||
            'Gagal memeriksa status skrining.',
        })
      }
    }

    checkScreening()

    return () => {
      active = false
    }
  }, [user?.id])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
          <p className="text-sm text-ink-muted">
            Memeriksa sesi akun...
          </p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    )
  }

  const stateBelongsToCurrentUser =
    screeningState.userId === user.id

  if (
    !stateBelongsToCurrentUser ||
    screeningState.status === 'checking'
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
          <p className="text-sm text-ink-muted">
            Memeriksa status skrining K6...
          </p>
        </div>
      </div>
    )
  }

  if (screeningState.status === 'error') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md rounded-2xl border border-border bg-white p-6 text-center shadow-card">
          <h1 className="text-lg font-bold text-ink">
            Belum dapat memeriksa skrining
          </h1>

          <p className="mt-3 text-sm text-ink-secondary">
            {screeningState.error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    )
  }

  const screeningDone = screeningState.status === 'done'
  const isScreeningPage = location.pathname === '/screening'

  if (!screeningDone && !isScreeningPage) {
    return <Navigate to="/screening" replace />
  }

  if (screeningDone && isScreeningPage) {
    return <Navigate to="/dashboard" replace />
  }

  function completeScreening() {
    setScreeningState({
      userId: user.id,
      status: 'done',
      error: '',
    })
  }

  return (
    <Outlet
      context={{
        completeScreening,
      }}
    />
  )
}