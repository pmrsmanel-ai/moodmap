
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
} from 'lucide-react'
import { registerUser } from '../../services/authService'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function RegisterPage() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (password.length < 8) {
      setError('Password minimal 8 karakter.')
      return
    }

    if (password !== confirmPassword) {
      setError('Konfirmasi password tidak cocok.')
      return
    }

    setLoading(true)

    try {
      const data = await registerUser({
        fullName,
        email,
        password,
      })

      if (data.session) {
        navigate('/dashboard', { replace: true })
      } else {
        setSuccess(
          'Pendaftaran berhasil! Silakan periksa email untuk melakukan verifikasi akun sebelum login.'
        )
      }
    } catch (err) {
      setError(err.message || 'Pendaftaran gagal. Silakan coba lagi.')
    } finally {
      setLoading(false)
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
            Mulai Perjalananmu!
          </h1>

          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
            Buat akun dan mulai mengenali kesehatan emosionalmu.
          </p>
        </div>

        {/* REGISTER CARD */}
        <div className="rounded-2xl border border-border bg-white p-4 shadow-card sm:rounded-card sm:p-8">

          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">

            {/* FULL NAME */}
            <div>
              <label
                htmlFor="register-name"
                className="mb-1.5 block text-xs font-semibold text-ink sm:mb-2 sm:text-sm"
              >
                Nama Lengkap
              </label>

              <div className="relative">
                <UserRound
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  size={18}
                />

                <input
                  id="register-name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama lengkap"
                  className="w-full rounded-xl border border-border bg-background py-3 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 sm:py-3.5"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="register-email"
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
                  id="register-email"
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
              <label
                htmlFor="register-password"
                className="mb-1.5 block text-xs font-semibold text-ink sm:mb-2 sm:text-sm"
              >
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
                  size={18}
                />

                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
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

            {/* CONFIRM PASSWORD */}
            <div>
              <label
                htmlFor="register-confirm-password"
                className="mb-1.5 block text-xs font-semibold text-ink sm:mb-2 sm:text-sm"
              >
                Konfirmasi Password
              </label>

              <input
                id="register-confirm-password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 sm:py-3.5"
              />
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
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60 sm:py-3.5"
            >
              {loading ? 'Membuat Akun...' : 'Daftar Sekarang'}
            </button>

          </form>

          <div className="my-4 border-t border-border sm:my-6" />

          <p className="text-center text-xs text-ink-secondary sm:text-sm">
            Sudah punya akun?{' '}
            <Link
              to="/login"
              className="font-bold text-primary hover:underline"
            >
              Login
            </Link>
          </p>

        </div>

      </div>
    </div>
  )
}
