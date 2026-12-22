
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  RefreshCw,
} from 'lucide-react'

import {
  loginUser,
  resendSignupVerification,
  signInAsGuest,
} from '../../services/authService'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [guestLoading, setGuestLoading] = useState(false)
  const [resending, setResending] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [needsVerification, setNeedsVerification] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    setError('')
    setSuccess('')
    setNeedsVerification(false)
    setLoading(true)

    try {
      await loginUser({ email, password })

      const destination = location.state?.from
      const target = destination?.pathname || '/dashboard'

      navigate(target, { replace: true })
    } catch (err) {
      const message = err.message || ''

      if (message.toLowerCase().includes('email not confirmed')) {
        setError(
          'Email kamu belum diverifikasi. Silakan periksa email atau kirim ulang tautan verifikasi.'
        )
        setNeedsVerification(true)
      } else if (
        message === 'Invalid login credentials'
      ) {
        setError('Email atau password tidak sesuai.')
      } else {
        setError(message || 'Terjadi kesalahan. Silakan coba lagi.')
      }
    } finally {
      setLoading(false)
    }
  }

  async function handleGuestLogin() {
    setError('')
    setSuccess('')
    setGuestLoading(true)

    try {
      await signInAsGuest()
      navigate('/screening', { replace: true })
    } catch (err) {
      console.error('[MOODMAP] Guest login error:', err)
      setError(
        err.message || 'Mode tamu belum tersedia. Silakan coba kembali.'
      )
    } finally {
      setGuestLoading(false)
    }
  }
  async function handleResendVerification() {
    if (!email.trim()) {
      setError('Masukkan alamat email terlebih dahulu.')
      return
    }

    setError('')
    setSuccess('')
    setResending(true)

    try {
      await resendSignupVerification(email)

      setSuccess(
        'Email verifikasi baru berhasil diminta. Silakan periksa kotak masuk atau folder spam.'
      )
    } catch (err) {
      setError(
        err.message || 'Gagal mengirim ulang email verifikasi. Silakan coba lagi nanti.'
      )
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="flex min-h-[75vh] items-center bg-background px-4 py-7 sm:py-12">
      <div className="mx-auto w-full max-w-md">

        {/* HEADER */}
        <div className="mb-5 text-center sm:mb-7">
          <Link
            to="/"
            className="mx-auto mb-3 flex h-[76px] w-[76px] items-center justify-center rounded-2xl bg-white shadow-soft sm:mb-4 sm:h-24 sm:w-24"
            aria-label="MOODMAP Beranda"
          >
            <img
              src={LOGO_URL}
              alt="Logo MOODMAP"
              className="h-16 w-16 object-contain sm:h-20 sm:w-20"
            />
          </Link>

          <h1 className="font-display text-xl font-bold text-ink sm:text-2xl">
            Selamat Datang Kembali!
          </h1>

          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
            Lanjutkan perjalanan mengenali dirimu bersama MOODMAP.
          </p>
        </div>

        {/* LOGIN CARD */}
        <div className="rounded-2xl border border-border bg-white p-4 shadow-card sm:rounded-card sm:p-8">

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

            {/* EMAIL */}
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-semibold text-ink sm:mb-2 sm:text-sm"
              >
                Email
              </label>

              <div className="relative">
                <Mail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  size={18}
                />

                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 sm:py-3.5"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="mb-1.5 flex items-center justify-between sm:mb-2">
                <label
                  htmlFor="login-password"
                  className="text-xs font-semibold text-ink sm:text-sm"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-[11px] font-semibold text-primary hover:underline sm:text-xs"
                >
                  Lupa password?
                </Link>
              </div>

              <div className="relative">
                <LockKeyhole
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  size={18}
                />

                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 sm:py-3.5"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted transition hover:text-primary"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div
                role="alert"
                className="rounded-xl bg-danger-soft p-3 text-xs leading-relaxed text-danger sm:text-sm"
              >
                {error}
              </div>
            )}

            {/* RESEND VERIFICATION */}
            {needsVerification && (
              <button
                type="button"
                onClick={handleResendVerification}
                disabled={resending || !email.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={resending ? 'animate-spin' : ''}
                />
                {resending
                  ? 'Mengirim Email...'
                  : 'Kirim Ulang Email Verifikasi'}
              </button>
            )}

            {/* SUCCESS */}
            {success && (
              <div
                role="status"
                className="rounded-xl bg-success-soft p-3 text-xs leading-relaxed text-ink sm:text-sm"
              >
                {success}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading || resending}
              className="flex w-full items-center justify-center rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60 sm:py-3.5"
            >
              {loading ? 'Memproses...' : 'Masuk ke MOODMAP'}
            </button>

          </form>

          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-ink-muted">ATAU</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <button
            type="button"
            onClick={handleGuestLogin}
            disabled={guestLoading || loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {guestLoading ? 'Menyiapkan Mode Demo...' : 'Coba MOODMAP sebagai Tamu'}
          </button>

          <p className="mt-2 text-center text-[11px] leading-relaxed text-ink-muted">
            Tanpa registrasi dan verifikasi email.
          </p>

          <div className="my-4 border-t border-border sm:my-6" />

          <p className="text-center text-xs text-ink-secondary sm:text-sm">
            Belum punya akun?{' '}
            <Link
              to="/register"
              className="font-bold text-primary hover:underline"
            >
              Daftar Sekarang
            </Link>
          </p>
        </div>

        <p className="mt-4 text-center text-[10px] text-ink-muted sm:mt-6 sm:text-xs">
          Kenali emosimu, temukan keseimbanganmu.
        </p>

      </div>
    </div>
  )
}
