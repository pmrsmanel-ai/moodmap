
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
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
    <div className="mx-auto w-full max-w-6xl space-y-5 pb-5 sm:space-y-7 sm:pb-8">

      {/* HERO */}
      <PageHero
        eyebrow="Mental Wellness Journey"
        intro={`${getGreeting()},`}
        title={`${loading ? 'Memuat profil' : firstName}!`}
        description="Senang melihatmu kembali. Mari luangkan waktu untuk memahami perasaan dan mengenali dirimu."
        image="moody-main.png"
        meta={
          <span className="inline-flex items-center gap-1.5 text-xs sm:gap-2 sm:text-sm">
            <CalendarDays size={14} />
            {formattedDate}
          </span>
        }
      />

      {/* PROFILE ERROR */}
      {error && (
        <div className="flex flex-col gap-3 rounded-xl border border-warning/30 bg-warning-soft p-3 sm:flex-row sm:items-center sm:justify-between sm:rounded-2xl sm:p-4">
          <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg py-1 text-xs font-semibold text-primary transition hover:opacity-75 sm:text-sm"
          >
            <RefreshCw size={14} />
            Coba lagi
          </button>
        </div>
      )}

      {/* USER PROFILE */}
      <section className="rounded-xl border border-border bg-white p-3 shadow-soft sm:rounded-2xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">

          {profile?.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt="Foto profil"
              className="h-11 w-11 shrink-0 rounded-full object-cover sm:h-14 sm:w-14"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-base font-bold text-primary sm:h-14 sm:w-14 sm:text-xl">
              {firstName.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink sm:text-base">
              {loading ? 'Memuat profil...' : fullName}
            </p>

            <p className="truncate text-[11px] text-ink-muted sm:text-sm">
              {user?.email || 'Email tidak tersedia'}
            </p>

            {profile?.education_level && (
              <p className="mt-0.5 truncate text-[10px] font-medium text-primary sm:mt-1 sm:text-xs">
                {profile.education_level}
              </p>
            )}
          </div>

          <Link
            to="/profile"
            className="shrink-0 rounded-lg bg-primary-soft px-3 py-2 text-[11px] font-semibold text-primary transition hover:bg-primary/10 sm:rounded-xl sm:px-4 sm:text-xs"
          >
            Profil
          </Link>

        </div>
      </section>

      {/* XP PROGRESS */}
      <section>
        <XPProgressCard />
      </section>

      {/* MODULES */}
      <section className="space-y-3 sm:space-y-4">

        <div>
          <h2 className="font-display text-lg font-bold text-ink sm:text-xl">
            Jelajahi MOODMAP
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
            Pilih aktivitas yang ingin kamu lakukan hari ini.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4">

          {modules.map((module) => {
            const Icon = module.icon

            return (
              <Link
                key={module.path}
                to={module.path}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-white p-3 shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-card sm:gap-4 sm:rounded-2xl sm:p-5"
              >

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${module.color}`}
                >
                  <Icon size={21} className="sm:h-[26px] sm:w-[26px]" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-ink sm:text-base">
                    {module.title}
                  </h3>

                  <p className="mt-0.5 text-[11px] leading-relaxed text-ink-muted sm:mt-1 sm:text-xs">
                    {module.description}
                  </p>
                </div>

                <ArrowRight
                  size={17}
                  className="shrink-0 text-ink-muted transition group-hover:translate-x-1 group-hover:text-primary sm:h-[19px] sm:w-[19px]"
                />

              </Link>
            )
          })}

        </div>
      </section>

      {/* DAILY REMINDER */}
      <section className="relative overflow-hidden rounded-xl border border-primary/10 bg-primary-soft/50 p-3.5 sm:rounded-2xl sm:p-6">

        <div className="flex items-start gap-3 sm:gap-4">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-primary sm:h-11 sm:w-11 sm:rounded-xl">
            <Smile size={20} className="sm:h-[23px] sm:w-[23px]" />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-ink sm:text-base">
              Jangan lupa dirimu sendiri 💜
            </h3>

            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:mt-2 sm:text-sm">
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
