import { useMemo, useState } from 'react'
import PageHero from './PageHero'
import {
  Sparkles,
  Target,
  Heart,
  CheckCircle2,
  Circle,
  Trophy,
  RefreshCw,
  Lightbulb,
  ShieldCheck,
  CalendarDays,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { useGamification } from '../../contexts/GamificationContext'

const DAILY_QUESTS = [
  {
    title: 'Kenali perasaanmu hari ini',
    description:
      'Luangkan waktu sejenak untuk mengenali emosi yang sedang kamu rasakan tanpa menghakimi diri sendiri.',
    prompt: 'Apa satu kata yang paling menggambarkan perasaanmu hari ini?',
    action: 'Berhenti sejenak, beri nama pada perasaanmu, lalu pikirkan apa yang mungkin kamu butuhkan.',
    icon: Heart,
  },
  {
    title: 'Berikan apresiasi untuk dirimu',
    description:
      'Sadari satu hal kecil yang sudah kamu usahakan hari ini. Kemajuan tidak harus selalu besar.',
    prompt: 'Hal kecil apa yang ingin kamu apresiasi dari dirimu hari ini?',
    action: 'Tuliskan satu usaha atau langkah kecil yang sudah kamu lakukan.',
    icon: Sparkles,
  },
  {
    title: 'Ambil jeda yang bermakna',
    description:
      'Berikan ruang bagi pikiran dan tubuh untuk beristirahat dari aktivitas yang padat.',
    prompt: 'Jeda sederhana apa yang bisa kamu berikan untuk dirimu hari ini?',
    action: 'Pilih jeda singkat yang aman dan realistis, misalnya meregangkan tubuh atau menghirup udara segar.',
    icon: Lightbulb,
  },
  {
    title: 'Bangun koneksi positif',
    description:
      'Hubungan yang sehat dapat dimulai dari tindakan sederhana seperti mendengarkan dan menghargai.',
    prompt: 'Siapa orang yang ingin kamu sapa atau apresiasi hari ini?',
    action: 'Pikirkan satu cara sederhana untuk menunjukkan perhatian tanpa memaksakan diri.',
    icon: Heart,
  },
  {
    title: 'Kenali hal yang bisa kamu kendalikan',
    description:
      'Tidak semua hal berada dalam kendali kita. Mengenali batas kendali dapat membantu menentukan langkah berikutnya.',
    prompt: 'Apa satu hal kecil yang bisa kamu kendalikan hari ini?',
    action: 'Fokus pada satu tindakan realistis yang dapat kamu lakukan sekarang.',
    icon: Target,
  },
  {
    title: 'Latih rasa syukur',
    description:
      'Perhatikan satu hal baik, sekecil apa pun, yang hadir dalam keseharianmu.',
    prompt: 'Apa satu hal yang kamu syukuri hari ini?',
    action: 'Luangkan waktu untuk menyebutkan atau menuliskan satu hal yang terasa berarti.',
    icon: Sparkles,
  },
  {
    title: 'Berani meminta dukungan',
    description:
      'Meminta bantuan saat dibutuhkan merupakan bentuk kepedulian terhadap diri sendiri.',
    prompt: 'Dukungan seperti apa yang mungkin kamu butuhkan saat ini?',
    action: 'Jika diperlukan, pikirkan orang tepercaya yang dapat kamu ajak berbicara.',
    icon: ShieldCheck,
  },
]

function getJakartaDateKey() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
  return `${values.year}-${values.month}-${values.day}`
}

function getTodayQuest(dateKey) {
  // Rotasi deterministik: pengguna melihat quest yang sama sepanjang tanggal Jakarta.
  const dayNumber = Number(dateKey.replaceAll('-', ''))
  return DAILY_QUESTS[dayNumber % DAILY_QUESTS.length]
}

export default function QuestPage() {
  const {
    totalXP,
    level,
    xpHistory,
    loading,
    error,
    awardXP,
    refreshGamification,
  } = useGamification()

  const [completedLocally, setCompletedLocally] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [notice, setNotice] = useState(null)

  const todayKey = getJakartaDateKey()
  const quest = useMemo(() => getTodayQuest(todayKey), [todayKey])
  const QuestIcon = quest.icon

  const alreadyClaimed = useMemo(() => {
    return xpHistory.some((item) => {
      if (item.activity_type !== 'daily_quest') return false
      return String(item.activity_key || '').endsWith(`:${todayKey}`)
    })
  }, [xpHistory, todayKey])

  const isCompleted = alreadyClaimed || completedLocally

  async function handleCompleteQuest() {
    if (submitting || alreadyClaimed || completedLocally) return

    setSubmitting(true)
    setNotice(null)

    try {
      const result = await awardXP('daily_quest')
      const wasAlreadyClaimed =
        result?.already_claimed === true ||
        result?.data?.already_claimed === true

      setCompletedLocally(true)
      setNotice(
        wasAlreadyClaimed
          ? {
              type: 'info',
              text: 'Quest hari ini sudah pernah diklaim. XP tidak ditambahkan lagi.',
            }
          : {
              type: 'success',
              text: 'Quest selesai! Reward +10 XP berhasil diproses.',
            }
      )
    } catch (err) {
      console.error('[MOODMAP] Daily Quest error:', err)
      setNotice({
        type: 'error',
        text: err?.message || 'Reward belum berhasil disimpan. Silakan coba lagi.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-5 pb-6 sm:space-y-7 sm:pb-10">
      <PageHero
        eyebrow="MOODY Quest"
        title="Satu langkah kecil setiap hari"
        description="Lakukan tantangan refleksi sederhana untuk mengenali diri, membangun kebiasaan positif, dan merawat kesejahteraanmu."
        image="moody-quest.png"
        meta={
          <>
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={14} />
              {todayKey}
            </span>
            <span className="inline-flex items-center gap-2">
              <Trophy size={14} />
              Reward +10 XP
            </span>
          </>
        }
      />

      {/* XP SUMMARY */}
      <section className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="rounded-xl border border-border bg-white p-3 shadow-soft sm:rounded-2xl sm:p-4">
          <p className="text-[11px] text-ink-muted sm:text-xs">Total XP</p>
          <p className="mt-1 text-lg font-bold text-primary sm:text-2xl">
            {loading ? '...' : `${totalXP.toLocaleString('id-ID')} XP`}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-white p-3 shadow-soft sm:rounded-2xl sm:p-4">
          <p className="text-[11px] text-ink-muted sm:text-xs">Level saat ini</p>
          <p className="mt-1 text-lg font-bold text-ink sm:text-2xl">
            {loading ? '...' : `Level ${level}`}
          </p>
        </div>
      </section>

      {/* DAILY QUEST */}
      <section className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
        <div className="flex items-center justify-between gap-3 border-b border-border p-4 sm:p-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-primary sm:text-xs">
              Tantangan hari ini
            </p>
            <h2 className="mt-1 font-display text-base font-bold leading-snug text-ink sm:text-xl">
              {quest.title}
            </h2>
          </div>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary sm:h-12 sm:w-12 sm:rounded-2xl">
            <QuestIcon size={25} />
          </div>
        </div>

        <div className="space-y-4 p-4 sm:space-y-5 sm:p-7">
          <p className="text-xs leading-6 text-ink-secondary sm:text-sm sm:leading-7">
            {quest.description}
          </p>

          <div className="rounded-xl bg-background p-3.5 sm:p-4">
            <div className="flex items-center gap-2 text-primary">
              <Lightbulb size={18} />
              <h3 className="text-sm font-bold">Langkah kecilmu</h3>
            </div>
            <p className="mt-2 text-xs leading-6 text-ink-secondary sm:text-sm">
              {quest.action}
            </p>
          </div>

          <div className="rounded-xl border border-primary/15 p-3.5 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-wide text-primary sm:text-xs">
              Pertanyaan refleksi
            </p>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-ink sm:text-base">
              {quest.prompt}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-ink-muted sm:text-xs">
              Kamu boleh merenungkannya dalam hati atau menuliskannya
              secara pribadi. Jawaban tidak dikirim atau disimpan oleh aplikasi.
            </p>
          </div>

          {notice && (
            <div
              role="status"
              className={`rounded-xl border p-3 text-xs sm:p-4 sm:text-sm ${
                notice.type === 'success'
                  ? 'border-green-200 bg-green-50 text-green-800'
                  : notice.type === 'error'
                    ? 'border-red-200 bg-red-50 text-red-700'
                    : 'border-blue-200 bg-blue-50 text-blue-800'
              }`}
            >
              {notice.text}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-warning/30 bg-warning-soft p-3 text-xs leading-relaxed text-ink-secondary sm:text-sm text-ink-secondary">
              Data XP belum dapat dimuat. Kamu masih dapat membaca quest,
              tetapi periksa koneksi sebelum mengklaim reward.
              <button
                type="button"
                onClick={refreshGamification}
                className="ml-2 inline-flex items-center gap-1 font-semibold text-primary"
              >
                <RefreshCw size={14} />
                Muat ulang
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleCompleteQuest}
            disabled={loading || submitting || isCompleted || Boolean(error)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:py-3.5 sm:text-sm"
          >
            {submitting ? (
              <>
                <RefreshCw size={17} className="animate-spin" />
                Menyimpan reward...
              </>
            ) : isCompleted ? (
              <>
                <CheckCircle2 size={18} />
                Quest hari ini sudah selesai
              </>
            ) : (
              <>
                <Circle size={18} />
                Tandai Quest Selesai · +10 XP
              </>
            )}
          </button>

          {isCompleted && (
            <p className="text-center text-xs text-ink-muted">
              <CheckCircle2 size={14} className="mr-1 inline text-green-600" />
              Klaim harian sudah tercatat atau berhasil diproses.
            </p>
          )}
        </div>
      </section>

      {/* NEXT STEPS */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/learn"
          className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card sm:rounded-2xl sm:p-5"
        >
          <div>
            <p className="font-semibold text-ink">Lanjutkan belajar</p>
            <p className="mt-1 text-xs text-ink-muted">
              Baca materi edukasi di MOODY Learn.
            </p>
          </div>
          <ArrowRight size={19} className="text-primary transition group-hover:translate-x-1" />
        </Link>

        <Link
          to="/rest"
          className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-border bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card sm:rounded-2xl sm:p-5"
        >
          <div>
            <p className="font-semibold text-ink">Luangkan waktu untuk diri</p>
            <p className="mt-1 text-xs text-ink-muted">
              Coba aktivitas relaksasi di MOODY Rest.
            </p>
          </div>
          <ArrowRight size={19} className="text-primary transition group-hover:translate-x-1" />
        </Link>
      </section>

      {/* K6 SEPARATION NOTICE */}
      <section className="flex items-start gap-3 rounded-xl border border-primary/10 bg-primary-soft/50 p-4 sm:rounded-2xl sm:p-5">
        <ShieldCheck size={22} className="mt-0.5 shrink-0 text-primary" />
        <div>
          <h3 className="font-bold text-ink">Tentang refleksi dan skrining</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
            Quest ini merupakan aktivitas refleksi dan bukan tes atau diagnosis
            kesehatan mental. Fitur skrining K6 akan disediakan terpisah setelah
            instrumen, petunjuk, dan skoringnya diverifikasi.
          </p>
        </div>
      </section>
    </main>
  )
}
