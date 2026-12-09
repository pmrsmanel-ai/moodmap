
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { loginUser } from '../../services/authService'

const LOGO_URL = `${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await loginUser({ email, password })

      const destination = location.state?.from
      const target = destination?.pathname || '/dashboard'

      navigate(target, { replace: true })
    } catch (err) {
      setError(
        err.message === 'Invalid login credentials'
          ? 'Email atau password tidak sesuai.'
          : err.message || 'Terjadi kesalahan. Silakan coba lagi.'
      )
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

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60 sm:py-3.5"
            >
              {loading ? 'Memproses...' : 'Masuk ke MOODMAP'}
            </button>

          </form>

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
