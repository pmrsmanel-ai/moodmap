
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, AlertCircle, LoaderCircle } from 'lucide-react'

import { getSupabaseClient } from '../../config/supabase'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function AuthCallbackPage() {
  const started = useRef(false)

  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState(
    'Sedang memverifikasi akun MOODMAP...'
  )

  useEffect(() => {
    if (started.current) return

    started.current = true

    async function verifyCallback() {
      try {
        const params = new URLSearchParams(window.location.search)

        const code = params.get('code')
        const callbackError =
          params.get('error_description') ||
          params.get('error')

        if (callbackError) {
          throw new Error(
            callbackError.replace(/\+/g, ' ')
          )
        }

        if (!code) {
          throw new Error(
            'Kode verifikasi tidak ditemukan. Silakan minta email verifikasi baru.'
          )
        }

        const supabase = getSupabaseClient()

        const { error } =
          await supabase.auth.exchangeCodeForSession(code)

        if (error) throw error

        setStatus('success')
        setMessage(
          'Email berhasil diverifikasi! Akun MOODMAP kamu sekarang sudah aktif. Silakan login untuk melanjutkan.'
        )
      } catch (error) {
        console.error(
          '[MOODMAP] Auth callback error:',
          error
        )

        setStatus('error')
        setMessage(
          error.message ||
          'Verifikasi akun gagal. Silakan minta email verifikasi baru.'
        )
      }
    }

    verifyCallback()
  }, [])

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-border bg-white p-6 text-center shadow-card sm:p-8">

        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-soft">
          <img
            src={LOGO_URL}
            alt="Logo MOODMAP"
            className="h-16 w-16 object-contain"
          />
        </div>

        <h1 className="mb-5 text-xl font-bold text-ink">
          Verifikasi Akun MOODMAP
        </h1>

        {status === 'loading' && (
          <div className="mb-4">
            <LoaderCircle
              className="mx-auto animate-spin text-primary"
              size={42}
            />
          </div>
        )}

        {status === 'success' && (
          <div className="mb-4">
            <CheckCircle2
              className="mx-auto text-green-600"
              size={46}
            />
          </div>
        )}

        {status === 'error' && (
          <div className="mb-4">
            <AlertCircle
              className="mx-auto text-danger"
              size={46}
            />
          </div>
        )}

        <p
          role={status === 'error' ? 'alert' : 'status'}
          className="text-sm leading-relaxed text-ink-secondary"
        >
          {message}
        </p>

        {status === 'success' && (
          <Link
            to="/login"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Login ke MOODMAP
          </Link>
        )}

        {status === 'error' && (
          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/login"
              className="flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              Kembali ke Login
            </Link>

            <Link
              to="/"
              className="text-sm font-medium text-primary hover:underline"
            >
              Kembali ke Beranda
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}
