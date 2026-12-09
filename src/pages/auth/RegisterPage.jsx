import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserRound, Mail, LockKeyhole, Eye, EyeOff, Sparkles } from 'lucide-react'
import { registerUser } from '../../services/authService'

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
    <div className="min-h-[75vh] bg-background px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-md">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-elevated">
            <Sparkles size={27} />
          </div>

          <h1 className="font-display text-2xl font-bold text-ink">
            Mulai Perjalananmu!
          </h1>

          <p className="mt-2 text-sm text-ink-muted">
            Buat akun dan mulai mengenali kesehatan emosionalmu.
          </p>
        </div>

        <div className="rounded-card border border-border bg-white p-6 shadow-card sm:p-8">

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Nama Lengkap
              </label>

              <div className="relative">
                <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={19} />

                <input
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama lengkap"
                  className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>
            </div>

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
                  className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={19} />

                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-12 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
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

            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Konfirmasi Password
              </label>

              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password"
                className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            {error && (
              <div role="alert" className="rounded-xl bg-danger-soft p-3 text-sm text-danger">
                {error}
              </div>
            )}

            {success && (
              <div role="status" className="rounded-xl bg-success-soft p-3 text-sm text-ink">
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-xl bg-primary py-3.5 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Membuat Akun...' : 'Daftar Sekarang'}
            </button>

          </form>

          <div className="my-6 border-t border-border" />

          <p className="text-center text-sm text-ink-secondary">
            Sudah punya akun?{' '}
            <Link to="/login" className="font-bold text-primary hover:underline">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}
