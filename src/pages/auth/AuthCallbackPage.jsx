import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from 'lucide-react'

import { getSupabaseClient } from '../../config/supabase'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function AuthCallbackPage() {
  const started = useRef(false)

  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState(
    'Sedang memverifikasi email kamu...'
  )

  useEffect(() => {
    if (started.current) return
    started.current = true

    async function verifyCallback() {
      try {
        const params = new URLSearchParams(window.location.search)

        const tokenHash = params.get('token_hash')
        const type = params.get('type')
        const callbackError =
          params.get('error_description') || params.get('error')

        if (callbackError) {
          throw new Error(callbackError.replace(/\+/g, ' '))
        }

        if (!tokenHash) {
          throw new Error(
            'Token verifikasi tidak ditemukan. Silakan minta email verifikasi baru.'
          )
        }

        if (type !== 'email') {
          throw new Error('Jenis verifikasi email tidak valid.')
        }

        const supabase = getSupabaseClient()

        const { data, error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: 'email',
        })

        if (error) throw error

        if (!data?.session) {
          throw new Error(
            'Email berhasil diverifikasi, tetapi sesi belum terbentuk. Silakan login.'
          )
        }

        // Hapus token dari URL setelah proses verifikasi.
        window.history.replaceState(
          {},
          document.title,
          window.location.pathname + window.location.hash
        )

        setStatus('success')
        setMessage(
          'Email berhasil diverifikasi! Akun MOODMAP kamu sudah aktif. Silakan lanjut ke skrining awal.'
        )
      } catch (error) {
        console.error('[MOODMAP] Email verification error:', error)

        setStatus('error')
        setMessage(
          error.message ||
          'Verifikasi email gagal. Silakan minta email verifikasi baru.'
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
          <LoaderCircle
            className="mx-auto mb-4 animate-spin text-primary"
            size={46}
          />
        )}

        {status === 'success' && (
          <CheckCircle2
            className="mx-auto mb-4 text-green-600"
            size={46}
          />
        )}

        {status === 'error' && (
          <AlertCircle
            className="mx-auto mb-4 text-danger"
            size={46}
          />
        )}

        <p
          role={status === 'error' ? 'alert' : 'status'}
          className="text-sm leading-relaxed text-ink-secondary"
        >
          {message}
        </p>

        {status === 'success' && (
          <Link
            to="/screening"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Lanjut ke MOODY Check
          </Link>
        )}

        {status === 'error' && (
          <Link
            to="/login"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Kembali ke Login
          </Link>
        )}

      </div>
    </div>
  )
}
