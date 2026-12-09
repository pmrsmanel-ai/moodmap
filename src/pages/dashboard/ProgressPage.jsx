import { useMemo, useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  Heart,
  RefreshCw,
  Sparkles,
  Target,
  Trophy,
  Wind,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from './PageHero'
import { useGamification } from '../../contexts/GamificationContext'

const DAY_MS = 24 * 60 * 60 * 1000

function getSource(row) {
  const rawSource = String(
    row.activity_type ??
    row.source_type ??
    row.source ??
    row.type ??
    ''
  ).toLowerCase()

  // Sebagian transaksi menyimpan sumber sebagai "learn:slug"
  // atau "rest_breathing:YYYY-MM-DD".
  return rawSource.includes(':') ? rawSource.split(':')[0] : rawSource
}

function getReference(row) {
  const explicitReference =
    row.activity_key ??
    row.source_id ??
    row.reference ??
    row.reference_id

  if (explicitReference !== null && explicitReference !== undefined && explicitReference !== '') {
    return String(explicitReference)
  }

  const rawSource = String(row.source_type ?? row.source ?? '')
  return rawSource.includes(':') ? rawSource.slice(rawSource.indexOf(':') + 1) : ''
}

function getAmount(row) {
  // xp_transactions pada database MOODMAP menggunakan kolom xp_earned.
  const value = Number(
    row.xp_earned ??
    row.amount ??
    row.xp_amount ??
    row.xp_awarded ??
    row.xp ??
    0
  )
  return Number.isFinite(value) ? value : 0
}

function getDate(row) {
  const value = row.created_at ?? row.completed_at ?? row.inserted_at
  if (!value) return null

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

function getActivityMeta(row) {
  const source = getSource(row)
  const reference = getReference(row)

  if (source.includes('learn') || source.includes('lesson')) {
    return {
      title: 'MOODY Learn',
      description: reference || 'Aktivitas pembelajaran',
      icon: BookOpen,
      tone: 'text-indigo-600 bg-indigo-50',
    }
  }

  if (source.includes('quest')) {
    return {
      title: 'MOODY Quest',
      description: 'Tantangan dan refleksi harian',
      icon: Target,
      tone: 'text-orange-600 bg-orange-50',
    }
  }

  if (
    source.includes('rest') ||
    source.includes('breathing') ||
    source.includes('grounding') ||
    source.includes('journal') ||
    source.includes('selfcare')
  ) {
    return {
      title: 'MOODY Rest',
      description: reference || 'Aktivitas perawatan diri',
      icon: Heart,
      tone: 'text-pink-600 bg-pink-50',
    }
  }

  return {
    title: row.description || row.title || 'Aktivitas MOODMAP',
    description: reference || 'Aktivitas tercatat',
    icon: Activity,
    tone: 'text-primary bg-primary/10',
  }
}

function formatDate(date) {
  if (!date) return 'Tanggal tidak tersedia'

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function formatShortDay(date) {
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
  }).format(date)
}

function getJakartaDayKey(date) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function getLastSevenDays(history) {
  const now = new Date()
  const todayKey = getJakartaDayKey(now)
  const days = []

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(now.getTime() - offset * DAY_MS)
    const key = getJakartaDayKey(date)

    const xp = history.reduce((sum, row) => {
      const createdAt = getDate(row)
      if (!createdAt || getJakartaDayKey(createdAt) !== key) return sum
      return sum + Math.max(0, getAmount(row))
    }, 0)

    days.push({
      key,
      label: offset === 0 ? 'Hari ini' : formatShortDay(date),
      xp,
      isToday: key === todayKey,
    })
  }

  return days
}

function StatCard({ icon: Icon, label, value, helper, tone = 'text-primary bg-primary/10' }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-ink-muted">{label}</p>
          <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
          {helper && <p className="mt-1 text-xs text-ink-muted">{helper}</p>}
        </div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
          <Icon size={21} />
        </span>
      </div>
    </section>
  )
}

function WeeklyChart({ days }) {
  const maxXP = Math.max(20, ...days.map((day) => day.xp))

  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-bold text-ink">Perkembangan 7 hari</h2>
          <p className="mt-1 text-sm text-ink-muted">
            XP yang tercatat setiap hari dari aktivitasmu.
          </p>
        </div>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          7 hari terakhir
        </span>
      </div>

      <div className="mt-7 grid grid-cols-7 items-end gap-2 sm:gap-4">
        {days.map((day) => {
          const height = day.xp > 0 ? Math.max(8, (day.xp / maxXP) * 132) : 4

          return (
            <div key={day.key} className="flex min-w-0 flex-col items-center gap-2">
              <span className="h-4 text-[10px] font-semibold text-ink-muted sm:text-xs">
                {day.xp > 0 ? day.xp : ''}
              </span>
              <div className="flex h-36 w-full items-end justify-center rounded-xl bg-background px-1 pb-1">
                <div
                  className={`w-full max-w-10 rounded-lg transition-all ${
                    day.isToday ? 'bg-primary' : 'bg-secondary'
                  }`}
                  style={{ height: `${height}px` }}
                  title={`${day.label}: ${day.xp} XP`}
                />
              </div>
              <span className={`text-[10px] sm:text-xs ${day.isToday ? 'font-bold text-primary' : 'text-ink-muted'}`}>
                {day.label}
              </span>
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-ink-muted">
        Hari tanpa transaksi ditampilkan dengan batang kosong.
      </p>
    </section>
  )
}

function ActivityRow({ row }) {
  const meta = getActivityMeta(row)
  const Icon = meta.icon
  const date = getDate(row)
  const amount = getAmount(row)

  return (
    <div className="flex items-center gap-3 py-4">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.tone}`}>
        <Icon size={19} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink">{meta.title}</p>
        <p className="truncate text-xs text-ink-muted">{meta.description}</p>
        <p className="mt-1 text-[11px] text-ink-muted">{formatDate(date)}</p>
      </div>
      <span className={`shrink-0 text-sm font-bold ${amount >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
        {amount > 0 ? '+' : ''}{amount} XP
      </span>
    </div>
  )
}

export default function ProgressPage() {
  const {
    totalXP,
    level,
    currentLevelXP,
    nextLevelXP,
    progress,
    xpHistory = [],
    loading,
    refreshing,
    error,
    refreshGamification,
  } = useGamification()

  const [filter, setFilter] = useState('all')

  const normalizedHistory = useMemo(() => {
    return [...xpHistory]
      .filter((row) => getDate(row) || getAmount(row) !== 0)
      .sort((a, b) => {
        const dateA = getDate(a)?.getTime() ?? 0
        const dateB = getDate(b)?.getTime() ?? 0
        return dateB - dateA
      })
  }, [xpHistory])

  const weeklyDays = useMemo(
    () => getLastSevenDays(normalizedHistory),
    [normalizedHistory]
  )

  const completedLessons = useMemo(() => {
    const slugs = new Set()

    normalizedHistory.forEach((row) => {
      const source = getSource(row)
      const reference = getReference(row)

      if (
        (source.includes('learn') || source.includes('lesson')) &&
        reference
      ) {
        slugs.add(reference)
      }
    })

    return slugs.size
  }, [normalizedHistory])

  const totalActivities = normalizedHistory.length
  const weeklyXP = weeklyDays.reduce((sum, day) => sum + day.xp, 0)

  const filteredHistory = useMemo(() => {
    if (filter === 'all') return normalizedHistory

    return normalizedHistory.filter((row) => {
      const source = getSource(row)

      if (filter === 'learn') {
        return source.includes('learn') || source.includes('lesson')
      }

      if (filter === 'quest') return source.includes('quest')

      if (filter === 'rest') {
        return (
          source.includes('rest') ||
          source.includes('breathing') ||
          source.includes('grounding') ||
          source.includes('journal') ||
          source.includes('selfcare')
        )
      }

      return true
    })
  }, [filter, normalizedHistory])

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl py-16 text-center">
        <RefreshCw className="mx-auto animate-spin text-primary" size={28} />
        <p className="mt-3 text-sm text-ink-muted">Memuat perjalananmu...</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl space-y-7 pb-10">
      <PageHero
        eyebrow="Your Journey"
        title="Progress perjalananmu"
        description="Lihat perkembangan kecil yang sudah kamu kumpulkan selama menggunakan MOODMAP."
        image="moody-think.png"
        meta={
          <span>
            Level {level} · {totalXP.toLocaleString('id-ID')} XP terkumpul · {Math.max(0, nextLevelXP - currentLevelXP)} XP menuju level berikutnya
          </span>
        }
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => refreshGamification()}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
          Perbarui
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Data gamifikasi belum dapat dimuat sepenuhnya: {error}
        </div>
      )}

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Progress level</p>
            <p className="mt-1 text-lg font-bold text-ink">Level {level}</p>
            <p className="mt-1 text-sm text-ink-muted">{currentLevelXP} / {nextLevelXP} XP · {Math.max(0, nextLevelXP - currentLevelXP)} XP lagi</p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-2 text-sm font-bold text-primary">
            {totalXP.toLocaleString('id-ID')} XP total
          </span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-primary/10">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Sparkles}
          label="Total XP"
          value={`${totalXP.toLocaleString('id-ID')} XP`}
          helper="Akumulasi seluruh reward"
        />
        <StatCard
          icon={CalendarDays}
          label="XP 7 hari terakhir"
          value={`${weeklyXP} XP`}
          helper="Berdasarkan transaksi yang tersedia"
          tone="text-violet-600 bg-violet-50"
        />
        <StatCard
          icon={BookOpen}
          label="Materi diselesaikan"
          value={completedLessons}
          helper="Materi unik dalam riwayat yang dimuat"
          tone="text-indigo-600 bg-indigo-50"
        />
        <StatCard
          icon={Activity}
          label="Aktivitas tercatat"
          value={totalActivities}
          helper="Transaksi dalam riwayat yang dimuat"
          tone="text-emerald-600 bg-emerald-50"
        />
      </section>

      <WeeklyChart days={weeklyDays} />

      <section className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-ink">Riwayat aktivitas</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Reward yang tercatat pada akunmu.
            </p>
          </div>
          <span className="text-xs text-ink-muted">
            Maksimal {xpHistory.length} transaksi yang dimuat
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            ['all', 'Semua'],
            ['learn', 'MOODY Learn'],
            ['quest', 'MOODY Quest'],
            ['rest', 'MOODY Rest'],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                filter === value
                  ? 'bg-primary text-white'
                  : 'bg-background text-ink-muted hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {filteredHistory.length > 0 ? (
          <div className="mt-2 divide-y divide-line">
            {filteredHistory.map((row, index) => (
              <ActivityRow
                key={row.id ?? `${getSource(row)}-${getReference(row)}-${getDate(row)?.getTime() ?? index}`}
                row={row}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-ink-muted">
              <Clock3 size={22} />
            </span>
            <h3 className="mt-3 font-semibold text-ink">Belum ada aktivitas</h3>
            <p className="mx-auto mt-1 max-w-sm text-sm text-ink-muted">
              Aktivitas yang menghasilkan XP akan muncul di sini setelah berhasil tercatat.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link to="/learn" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white">
                Mulai belajar
              </Link>
              <Link to="/quest" className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink">
                Lihat Quest
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Link to="/learn" className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <BookOpen size={20} />
          </span>
          <h3 className="mt-4 font-bold text-ink">MOODY Learn</h3>
          <p className="mt-1 text-sm text-ink-muted">Lanjutkan perjalanan belajarmu.</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Buka materi <ArrowUpRight size={15} />
          </span>
        </Link>

        <Link to="/quest" className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
            <Target size={20} />
          </span>
          <h3 className="mt-4 font-bold text-ink">MOODY Quest</h3>
          <p className="mt-1 text-sm text-ink-muted">Selesaikan tantangan kecil hari ini.</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Lihat tantangan <ArrowUpRight size={15} />
          </span>
        </Link>

        <Link to="/rest" className="group rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
            <Heart size={20} />
          </span>
          <h3 className="mt-4 font-bold text-ink">MOODY Rest</h3>
          <p className="mt-1 text-sm text-ink-muted">Luangkan waktu untuk merawat diri.</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Mulai istirahat <ArrowUpRight size={15} />
          </span>
        </Link>
      </section>

      <p className="text-center text-xs text-ink-muted">
        Progress menggambarkan aktivitas aplikasi, bukan penilaian atau diagnosis kondisi kesehatan mental.
      </p>
    </main>
  )
}
