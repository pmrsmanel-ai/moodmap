import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  BookOpen,
  Target,
  Heart,
  Users,
  ArrowRight,
  CalendarDays,
  Smile,
  RefreshCw,
} from 'lucide-react'

import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../config/supabase'
import XPProgressCard from '../../components/gamification/XPProgressCard'
import PageHero from './PageHero'

const modules = [
  {
    title: 'MOODY Quest',
    description: 'Tantangan kecil untuk mengenali dirimu.',
    path: '/quest',
    icon: Target,
    color: 'bg-orange-50 text-orange-500',
  },
  {
    title: 'MOODY Learn',
    description: 'Belajar memahami kesehatan mental.',
    path: '/learn',
    icon: BookOpen,
    color: 'bg-indigo-50 text-indigo-500',
  },
  {
    title: 'MOODY Konsul',
    description: 'Temukan informasi bantuan profesional.',
    path: '/konsul',
    icon: Users,
    color: 'bg-pink-50 text-pink-500',
  },
  {
    title: 'MOODY Rest',
    description: 'Luangkan waktu untuk merawat diri.',
    path: '/rest',
    icon: Heart,
    color: 'bg-purple-50 text-purple-500',
  },
]

function getGreeting() {
  const hour = new Date().getHours()

  if (hour < 11) return 'Selamat Pagi'
  if (hour < 15) return 'Selamat Siang'
  if (hour < 18) return 'Selamat Sore'

  return 'Selamat Malam'
}

export default function DashboardPage() {
  const { user } = useAuth()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true

    async function fetchProfile() {
      if (!user?.id || !supabase) {
        if (mounted) {
          setLoading(false)
          setError('Data akun belum tersedia.')
        }
        return
      }

      try {
        setLoading(true)
        setError('')

        const { data, error } = await supabase
          .from('profiles')
          .select(`
            id,
            full_name,
            username,
            avatar_url,
            education_level
          `)
          .eq('id', user.id)
          .maybeSingle()

        if (error) throw error

        if (mounted) {
          setProfile(data)
        }
      } catch (err) {
        console.error('[MOODMAP] Profile error:', err)

        if (mounted) {
          setError('Tidak dapat mengambil data profil.')
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    fetchProfile()

    return () => {
      mounted = false
    }
  }, [user?.id])

  const fullName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Pengguna'

  const firstName = fullName.trim().split(/\s+/)[0]

  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">

      <PageHero
        eyebrow="Mental Wellness Journey"
        intro={`${getGreeting()},`}
        title={`${loading ? 'Memuat profil' : firstName}!`}
        description="Senang melihatmu kembali. Mari luangkan waktu untuk memahami perasaan dan mengenali dirimu."
        image="moody-main.png"
        meta={
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={14} />
            {formattedDate}
          </span>
        }
      />

      {/* PROFILE STATUS */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-warning/30 bg-warning-soft p-4">
          <p className="text-sm text-ink-secondary">
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="flex shrink-0 items-center gap-2 text-sm font-semibold text-primary"
          >
            <RefreshCw size={15} />
            Coba lagi
          </button>
        </div>
      )}

      {/* USER PROFILE */}
      <section className="rounded-2xl border border-border bg-white p-5 shadow-soft">

        <div className="flex items-center gap-4">

          {profile?.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt="Foto profil"
              className="h-14 w-14 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xl font-bold text-primary">
              {firstName.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="font-semibold text-ink">
              {loading ? 'Memuat profil...' : fullName}
            </p>

            <p className="truncate text-sm text-ink-muted">
              {user?.email}
            </p>

            {profile?.education_level && (
              <p className="mt-1 text-xs text-primary">
                {profile.education_level}
              </p>
            )}
          </div>

          <Link
            to="/profile"
            className="rounded-xl bg-primary-soft px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/10"
          >
            Profil
          </Link>

        </div>
      </section>

      {/* GAMIFICATION - XP PROGRESS */}
      <section>
        <XPProgressCard />
      </section>

      {/* MODULES */}
      <section className="space-y-4">

        <div>
          <h2 className="font-display text-xl font-bold text-ink">
            Jelajahi MOODMAP
          </h2>

          <p className="mt-1 text-sm text-ink-muted">
            Pilih aktivitas yang ingin kamu lakukan hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {modules.map((module) => {
            const Icon = module.icon

            return (
              <Link
                key={module.path}
                to={module.path}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 shadow-soft transition duration-250 hover:-translate-y-1 hover:shadow-card"
              >

                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${module.color}`}>
                  <Icon size={26} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-ink">
                    {module.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {module.description}
                  </p>
                </div>

                <ArrowRight
                  size={19}
                  className="shrink-0 text-ink-muted transition group-hover:translate-x-1 group-hover:text-primary"
                />

              </Link>
            )
          })}

        </div>
      </section>

      {/* DAILY REMINDER */}
      <section className="relative overflow-hidden rounded-2xl border border-primary/10 bg-primary-soft/50 p-5 sm:p-6">

        <div className="flex items-start gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary">
            <Smile size={23} />
          </div>

          <div>
            <h3 className="font-semibold text-ink">
              Jangan lupa dirimu sendiri 💜
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Tidak apa-apa jika hari ini terasa berat.
              Kenali emosimu, hargai prosesmu, dan berikan
              dirimu waktu untuk bertumbuh.
            </p>
          </div>

        </div>
      </section>

    </div>
  )
}



