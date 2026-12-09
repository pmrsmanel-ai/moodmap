import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  UserRound,
  Mail,
  GraduationCap,
  Save,
  LoaderCircle,
  LogOut,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react'

import PageHero from './PageHero'
import { supabase } from '../../config/supabase'
import { useAuth } from '../../contexts/AuthContext'
import { logoutUser } from '../../services/authService'

export default function ProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [message, setMessage] = useState(null)

  const [form, setForm] = useState({
    full_name: '',
    username: '',
    education_level: '',
  })

  useEffect(() => {
    let active = true

    async function loadProfile() {
      if (!supabase || !user?.id) {
        setLoading(false)
        return
      }

      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('full_name, username, education_level')
          .eq('id', user.id)
          .single()

        if (error) throw error

        if (active && data) {
          setForm({
            full_name: data.full_name ?? '',
            username: data.username ?? '',
            education_level: data.education_level ?? '',
          })
        }
      } catch (error) {
        console.error('[MOODMAP] Profile:', error)

        if (active) {
          setMessage({
            type: 'error',
            text: 'Gagal mengambil data profil. Silakan coba kembali.',
          })
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [user?.id])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSave(event) {
    event.preventDefault()
    setMessage(null)

    if (!form.full_name.trim()) {
      setMessage({
        type: 'error',
        text: 'Nama lengkap wajib diisi.',
      })
      return
    }

    if (!supabase || !user?.id) return

    setSaving(true)

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: form.full_name.trim(),
          username: form.username.trim() || null,
          education_level: form.education_level || null,
        })
        .eq('id', user.id)

      if (error) throw error

      setMessage({
        type: 'success',
        text: 'Profil berhasil diperbarui!',
      })
    } catch (error) {
      console.error('[MOODMAP] Update profile:', error)

      setMessage({
        type: 'error',
        text: error.message || 'Gagal memperbarui profil.',
      })
    } finally {
      setSaving(false)
    }
  }

  async function handleLogout() {
    setLoggingOut(true)

    try {
      await logoutUser()
      navigate('/login', { replace: true })
    } catch (error) {
      console.error('[MOODMAP] Logout:', error)
      setMessage({
        type: 'error',
        text: 'Gagal keluar. Silakan coba kembali.',
      })
      setLoggingOut(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle className="animate-spin text-primary" size={32} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">

      <PageHero
        eyebrow="My Account"
        title="Profil Saya"
        description="Kelola informasi akun dan data pribadimu."
        image="moody-main.png"
        meta={<span>Pengaturan akun · Informasi pengguna</span>}
      />

      <div className="mx-auto w-full max-w-3xl rounded-card border border-border bg-white p-5 shadow-soft sm:p-7">

        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
            <UserRound size={30} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate font-display text-lg font-bold text-ink">
              {form.full_name || 'Pengguna MOODMAP'}
            </h2>

            <p className="truncate text-sm text-ink-muted">
              {user?.email}
            </p>

            <span className="mt-2 inline-flex rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-green-700">
              Akun Terdaftar
            </span>
          </div>
        </div>

        {message && (
          <div className={`mb-5 flex items-start gap-2 rounded-xl p-3 text-sm ${
            message.type === 'success'
              ? 'bg-success-soft text-green-700'
              : 'bg-danger-soft text-red-600'
          }`}>
            {message.type === 'success'
              ? <CheckCircle2 size={18} className="shrink-0" />
              : <AlertCircle size={18} className="shrink-0" />
            }
            <p>{message.text}</p>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Nama Lengkap
            </label>

            <div className="relative">
              <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={19} />

              <input
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                required
                className="w-full rounded-xl border border-border bg-background py-3.5 pl-12 pr-4 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Username
            </label>

            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Contoh: moodmap_user"
              className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Email
            </label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={19} />

              <input
                value={user?.email ?? ''}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-border bg-gray-100 py-3.5 pl-12 pr-4 text-sm text-ink-muted"
              />
            </div>

            <p className="mt-1.5 text-xs text-ink-muted">
              Email terhubung dengan akun autentikasi.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Jenjang Pendidikan
            </label>

            <div className="relative">
              <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={19} />

              <select
                name="education_level"
                value={form.education_level}
                onChange={handleChange}
                className="w-full appearance-none rounded-xl border border-border bg-background py-3.5 pl-12 pr-4 text-sm text-ink outline-none focus:border-primary"
              >
                <option value="">Pilih jenjang pendidikan</option>
                <option value="SMP">SMP</option>
                <option value="SMA">SMA / SMK</option>
                <option value="Perguruan Tinggi">Perguruan Tinggi</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving
              ? <LoaderCircle size={19} className="animate-spin" />
              : <Save size={19} />
            }
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>

        </form>
      </div>

      <div className="rounded-card border border-danger/20 bg-white p-5">
        <h3 className="font-bold text-ink">Keluar dari Akun</h3>

        <p className="mt-1 text-sm text-ink-muted">
          Akhiri sesi penggunaan MOODMAP pada perangkat ini.
        </p>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-danger/30 py-3 text-sm font-semibold text-danger transition hover:bg-danger-soft disabled:opacity-60"
        >
          {loggingOut
            ? <LoaderCircle size={18} className="animate-spin" />
            : <LogOut size={18} />
          }
          {loggingOut ? 'Keluar...' : 'Logout'}
        </button>
      </div>

    </div>
  )
}
