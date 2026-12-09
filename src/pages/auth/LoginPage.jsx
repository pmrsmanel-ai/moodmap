import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LockKeyhole, Mail, Sparkles } from 'lucide-react'
import { loginUser } from '../../services/authService'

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
    <div className="min-h-[75vh] bg-background px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-md">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-elevated">
            <Sparkles size={27} />
          </div>

          <h1 className="font-display text-2xl font-bold text-ink">
            Selamat Datang Kembali!
          </h1>

          <p className="mt-2 text-sm text-ink-muted">
            Lanjutkan perjalanan mengenali dirimu bersama MOODMAP.
          </p>
        </div>

        <div className="rounded-card border border-border bg-white p-6 shadow-card sm:p-8">

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={19} />

                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-ink">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Lupa password?
                </Link>
              </div>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={19} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted"
                  aria-label="Tampilkan password"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="rounded-xl bg-danger-soft p-3 text-sm text-danger">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-primary py-3.5 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Memproses...' : 'Masuk ke MOODMAP'}
            </button>

          </form>

          <div className="my-6 border-t border-border" />

          <p className="text-center text-sm text-ink-secondary">
            Belum punya akun?{' '}
            <Link to="/register" className="font-bold text-primary hover:underline">
              Daftar Sekarang
            </Link>
          </p>

        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          Kenali emosimu, temukan keseimbanganmu.
        </p>

      </div>
    </div>
  )
}


