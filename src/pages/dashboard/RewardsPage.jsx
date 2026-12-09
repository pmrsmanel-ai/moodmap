import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Award,
  BookOpen,
  Check,
  Compass,
  Footprints,
  Heart,
  LockKeyhole,
  RefreshCw,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { supabase } from '../../config/supabase'
import PageHero from './PageHero'
import { useGamification } from '../../contexts/GamificationContext'

const ICONS = {
  footprints: Footprints,
  'book-open': BookOpen,
  'graduation-cap': Award,
  compass: Compass,
  heart: Heart,
  sparkles: Sparkles,
  trophy: Trophy,
}

const CATEGORY_LABELS = {
  xp: 'Pengumpulan XP',
  learn: 'MOODY Learn',
  quest: 'MOODY Quest',
  rest: 'MOODY Rest',
  general: 'Pencapaian',
}

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function getCriteriaText(achievement) {
  switch (achievement.criteria_type) {
    case 'total_xp':
      return `Kumpulkan ${achievement.criteria_value} XP`
    case 'learn_count':
      return `Selesaikan ${achievement.criteria_value} materi unik`
    case 'quest_count':
      return `Selesaikan ${achievement.criteria_value} tantangan Quest`
    case 'rest_count':
      return `Selesaikan ${achievement.criteria_value} aktivitas Rest`
    default:
      return 'Selesaikan kriteria pencapaian'
  }
}

function BadgeCard({ achievement, unlocked }) {
  const Icon = ICONS[achievement.icon] || Award

  return (
    <article
      className={`relative min-w-0 rounded-2xl border p-3 transition sm:p-5 ${
        unlocked
          ? 'border-primary/20 bg-white shadow-sm'
          : 'border-line bg-background/70'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 sm:rounded-2xl ${
            unlocked
              ? 'bg-primary/10 text-primary'
              : 'bg-gray-200/70 text-gray-400'
          }`}
        >
          <Icon size={23} className="sm:hidden" /><Icon size={27} className="hidden sm:block" />
        </span>

        {unlocked ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <Check size={13} /> Terbuka
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-500">
            <LockKeyhole size={12} /> Terkunci
          </span>
        )}
      </div>

      <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-primary sm:mt-4 sm:text-[11px]">
        {CATEGORY_LABELS[achievement.category] || 'Pencapaian'}
      </p>
      <h3 className="mt-1 break-words text-sm font-bold text-ink sm:text-base">{achievement.name}</h3>
      <p className="mt-1 min-h-10 text-xs leading-relaxed text-ink-muted sm:text-sm">
        {achievement.description}
      </p>

      <div className="mt-3 border-t border-line pt-2.5 sm:mt-4 sm:pt-3">
        <p className="text-xs text-ink-muted">
          {unlocked
            ? `Diperoleh ${formatDate(unlocked.unlocked_at)}`
            : getCriteriaText(achievement)}
        </p>
      </div>
    </article>
  )
}

export default function RewardsPage() {
  const { totalXP, loading: gamificationLoading } = useGamification()
  const [achievements, setAchievements] = useState([])
  const [owned, setOwned] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadRewards = useCallback(async ({ showRefresh = false } = {}) => {
    if (!supabase) {
      setError('Supabase belum dikonfigurasi.')
      setLoading(false)
      return
    }

    if (showRefresh) setRefreshing(true)
    else setLoading(true)

    setError('')
    setNotice('')

    try {
      // The RPC validates criteria and inserts earned badges server-side.
      const { data: syncData, error: syncError } = await supabase.rpc(
        'sync_user_achievements'
      )

      if (syncError) throw syncError

      const [masterResult, ownedResult] = await Promise.all([
        supabase
          .from('achievements')
          .select('id, code, name, description, icon, category, criteria_type, criteria_value, sort_order')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabase
          .from('user_achievements')
          .select('achievement_id, unlocked_at'),
      ])

      if (masterResult.error) throw masterResult.error
      if (ownedResult.error) throw ownedResult.error

      setAchievements(masterResult.data || [])
      setOwned(ownedResult.data || [])

      const newlyUnlocked = (syncData || []).filter((item) => item.newly_unlocked)
      if (newlyUnlocked.length > 0) {
        setNotice(
          newlyUnlocked.length === 1
            ? `Selamat! Badge "${newlyUnlocked[0].name}" berhasil dibuka.`
            : `Hebat! ${newlyUnlocked.length} badge baru berhasil dibuka.`
        )
      }
    } catch (err) {
      console.error('[MOODMAP Rewards]', err)
      setError(
        err.message ||
        'Gagal memuat pencapaian. Pastikan SQL verifikasi Rewards sudah dijalankan.'
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    loadRewards()
  }, [loadRewards])

  const ownedMap = useMemo(
    () => new Map(owned.map((item) => [item.achievement_id, item])),
    [owned]
  )

  const unlockedCount = owned.length
  const totalCount = achievements.length
  const percent = totalCount > 0 ? (unlockedCount / totalCount) * 100 : 0

  if (loading || gamificationLoading) {
    return (
      <main className="mx-auto w-full max-w-6xl px-3 py-12 text-center sm:px-0 sm:py-16">
        <RefreshCw className="mx-auto animate-spin text-primary" size={28} />
        <p className="mt-3 text-sm text-ink-muted">Memuat koleksi pencapaian...</p>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-5 px-3 pb-6 sm:space-y-7 sm:px-0 sm:pb-10">
      <PageHero
        eyebrow="Your Achievements"
        title="MOODY Rewards"
        description="Setiap langkah kecil layak diapresiasi. Kumpulkan XP dan buka pencapaianmu."
        image="moody-rewards.png"
        meta={
          <span>
            {unlockedCount} dari {totalCount} badge terbuka · {Math.round(percent)}% pencapaian
          </span>
        }
      />

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => loadRewards({ showRefresh: true })}
          disabled={refreshing}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 text-xs sm:px-4 sm:text-sm font-semibold text-ink transition hover:bg-background disabled:opacity-60"
        >
          <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
          Perbarui
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs sm:p-4 sm:text-sm text-rose-700">
          {error}
        </div>
      )}

      {notice && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs sm:items-center sm:p-4 sm:text-sm font-medium text-emerald-800">
          <Sparkles size={18} /> {notice}
        </div>
      )}

      <section className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Progress koleksi</p>
            <p className="mt-1 text-base font-bold text-ink sm:text-lg">{unlockedCount} / {totalCount} badge</p>
            <p className="mt-1 text-sm text-ink-muted">Total perjalananmu: {Number(totalXP || 0).toLocaleString('id-ID')} XP</p>
          </div>
          <span className="text-xl font-extrabold text-primary sm:text-2xl">{Math.round(percent)}%</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-primary/10">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
        </div>
      </section>

      {achievements.length > 0 ? (
        <section>
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2 sm:mb-4 sm:items-end">
            <div>
              <h2 className="text-base font-bold text-ink sm:text-lg">Koleksi badge</h2>
              <p className="mt-1 text-sm text-ink-muted">
                Badge terbuka tersimpan di akunmu.
              </p>
            </div>
            <p className="text-xs text-ink-muted">
              {unlockedCount} sudah terbuka · {totalCount - unlockedCount} terkunci
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <BadgeCard
                key={achievement.id}
                achievement={achievement}
                unlocked={ownedMap.get(achievement.id)}
              />
            ))}
          </div>
        </section>
      ) : (
        !error && (
          <div className="rounded-2xl border border-line bg-white p-6 text-center sm:p-10">
            <Award className="mx-auto text-primary" size={30} />
            <p className="mt-3 font-semibold text-ink">Belum ada badge aktif</p>
            <p className="mt-1 text-sm text-ink-muted">
              Badge akan muncul setelah data pencapaian tersedia.
            </p>
          </div>
        )
      )}

      <p className="text-center text-xs text-ink-muted">
        Pencapaian MOODMAP mengapresiasi aktivitas belajar dan perawatan diri. Badge bukan penilaian kondisi kesehatan mental.
      </p>
    </main>
  )
}
