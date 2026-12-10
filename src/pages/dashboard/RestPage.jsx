
import { useCallback, useEffect, useRef, useState } from 'react'

import {
  Wind,
  Leaf,
  BookOpen,
  Heart,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Trophy,
  Medal,
  Zap,
  Lock,
  Star,
  Gift,
  Volume2,
  VolumeX,
} from 'lucide-react'

import PageHero from './PageHero'
import {
  awardXP as awardXPFromServer,
  getGamificationData,
  getXPHistory,
} from '../../services/gamificationService'

// =====================================================
// CONSTANTS
// =====================================================

const tabs = [
  { id: 'breathing', label: 'Breathing', icon: Wind },
  { id: 'grounding', label: 'Grounding', icon: Leaf },
  { id: 'journal', label: 'Journaling', icon: BookOpen },
  { id: 'selfcare', label: 'Self-Care', icon: Heart },
]

const groundingItems = [
  {
    count: 5,
    label: 'Hal yang bisa kamu lihat',
    example: 'Perhatikan benda di sekitarmu.',
  },
  {
    count: 4,
    label: 'Hal yang bisa kamu sentuh',
    example: 'Rasakan tekstur benda di dekatmu.',
  },
  {
    count: 3,
    label: 'Hal yang bisa kamu dengar',
    example: 'Dengarkan suara di sekitarmu.',
  },
  {
    count: 2,
    label: 'Hal yang bisa kamu cium',
    example: 'Sadari aroma di sekitarmu.',
  },
  {
    count: 1,
    label: 'Hal yang bisa kamu rasakan',
    example: 'Sadari satu sensasi dalam tubuhmu.',
  },
]

const journalPrompts = [
  'Apa satu hal yang membuatmu tersenyum hari ini?',
  'Apa yang sedang kamu rasakan saat ini?',
  'Apa hal yang ingin kamu syukuri hari ini?',
  'Apa satu hal baik yang ingin kamu lakukan untuk dirimu?',
]

const selfCareItems = [
  'Minum segelas air putih',
  'Merapikan tempat istirahat',
  'Berjalan santai sejenak',
  'Mendengarkan musik yang menenangkan',
  'Beristirahat dari layar gadget',
  'Menghubungi seseorang yang kamu percaya',
]

// =====================================================
// GAMIFICATION CONFIGURATION
// =====================================================

const LEVEL_SIZE = 200

const levels = [
  { level: 1, name: 'Wellness Beginner', icon: '\u{1F331}' },
  { level: 2, name: 'Self-Care Explorer', icon: '\u{1F33F}' },
  { level: 3, name: 'Mindful Soul', icon: '\u{1F9D8}' },
  { level: 4, name: 'Wellness Champion', icon: '\u{1F49C}' },
  { level: 5, name: 'MOODY Master', icon: '\u{1F3C6}' },
]

const badgeConfig = [
  {
    id: 'first-step',
    name: 'First Step',
    description: 'Selesaikan aktivitas pertamamu.',
    icon: '\u{1F331}',
    requirement: 10,
  },
  {
    id: 'calm-mind',
    name: 'Calm Mind',
    description: 'Kumpulkan 20 XP.',
    icon: '\u{1F9D8}',
    requirement: 20,
  },
  {
    id: 'self-lover',
    name: 'Self-Lover',
    description: 'Kumpulkan 30 XP.',
    icon: '\u{1F49C}',
    requirement: 30,
  },
  {
    id: 'wellness-star',
    name: 'Wellness Star',
    description: 'Kumpulkan 60 XP.',
    icon: '\u{2B50}',
    requirement: 60,
  },
  {
    id: 'wellness-master',
    name: 'Wellness Master',
    description: 'Kumpulkan 100 XP.',
    icon: '\u{1F3C6}',
    requirement: 100,
  },
]

// =====================================================
// MAIN COMPONENT
// =====================================================

export default function RestPage() {
  const [activeTab, setActiveTab] = useState('breathing')

  // ===================================================
  // GAMIFICATION STATE
  // ===================================================

  const [xp, setXp] = useState(0)

  const [claimedRewards, setClaimedRewards] = useState([])

  const [rewardNotification, setRewardNotification] = useState(null)

  const claimedRewardsRef = useRef(new Set())

  const level = Math.floor(xp / LEVEL_SIZE) + 1
  const levelProgress = ((xp % LEVEL_SIZE) / LEVEL_SIZE) * 100
  const currentLevel = levels[Math.min(level - 1, levels.length - 1)]
  const nextLevel = level < 5

  const earnedBadges = badgeConfig.filter(
    (badge) => xp >= badge.requirement
  )

  // Load the authoritative XP balance and today's claimed Rest rewards.
  useEffect(() => {
    let active = true

    async function loadGamification() {
      try {
        const [summary, history] = await Promise.all([
          getGamificationData(),
          getXPHistory(100),
        ])

        if (!active) return

        setXp(summary.totalXP)

        const today = new Intl.DateTimeFormat('en-CA', {
          timeZone: 'Asia/Jakarta',
        }).format(new Date())

        const activityMap = {
          rest_breathing: 'breathing',
          rest_grounding: 'grounding',
          rest_journal: 'journaling',
          rest_selfcare: 'selfcare',
        }

        const todayClaims = (history ?? [])
          .filter((item) => item.activity_key?.endsWith(`:${today}`))
          .map((item) => activityMap[item.activity_type])
          .filter(Boolean)

        claimedRewardsRef.current = new Set(todayClaims)
        setClaimedRewards(todayClaims)
      } catch (error) {
        console.error('[MOODMAP] Gagal memuat gamifikasi:', error)
      }
    }

    loadGamification()

    return () => {
      active = false
    }
  }, [])

  const awardXP = useCallback(async (activity, title) => {
    if (claimedRewardsRef.current.has(activity)) return

    const sourceMap = {
      breathing: 'rest_breathing',
      grounding: 'rest_grounding',
      journaling: 'rest_journal',
      selfcare: 'rest_selfcare',
    }

    const source = sourceMap[activity]
    if (!source) return

    try {
      const result = await awardXPFromServer(source)

      claimedRewardsRef.current.add(activity)
      setClaimedRewards((current) =>
        current.includes(activity) ? current : [...current, activity]
      )

      setXp(result.total_xp ?? 0)

      if (!result.already_claimed) {
        setRewardNotification({
          id: activity,
          points: result.xp_awarded,
          title,
        })
      }
    } catch (error) {
      console.error('[MOODMAP] XP gagal disimpan:', error)
      setRewardNotification({
        id: `${activity}-error`,
        points: 0,
        title: 'XP belum berhasil disimpan. Coba lagi.',
      })
    }
  }, [])

  useEffect(() => {
    if (!rewardNotification) return

    const timer = setTimeout(() => {
      setRewardNotification(null)
    }, 3500)

    return () => clearTimeout(timer)
  }, [rewardNotification])

  // ===================================================
  // BREATHING SPACE
  // ===================================================

  const [elapsed, setElapsed] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const audioContextRef = useRef(null)
  const breathingSoundRef = useRef(null)

  // Audio dibuat setelah interaksi pengguna agar sesuai kebijakan autoplay browser.
  function prepareBreathingAudio() {
    if (typeof window === 'undefined') return

    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContextClass()
    }

    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume().catch(() => {})
    }
  }

  function stopBreathingSound() {
    const activeSound = breathingSoundRef.current
    if (!activeSound) return

    try {
      activeSound.gain.gain.cancelScheduledValues(audioContextRef.current.currentTime)
      activeSound.gain.gain.setTargetAtTime(
        0,
        audioContextRef.current.currentTime,
        0.08,
      )
      activeSound.source.stop(audioContextRef.current.currentTime + 0.35)
    } catch {
      // Sumber suara mungkin sudah selesai secara alami.
    }

    breathingSoundRef.current = null
  }

  function playBreathingSound(isInhale) {
    const audioContext = audioContextRef.current
    if (!audioContext || audioContext.state !== 'running') return

    stopBreathingSound()

    const duration = isInhale ? 4 : 6
    const sampleRate = audioContext.sampleRate
    const buffer = audioContext.createBuffer(
      1,
      sampleRate * duration,
      sampleRate,
    )
    const channel = buffer.getChannelData(0)

    // Noise berfilter menghasilkan hembusan udara yang halus, tanpa nada tajam.
    for (let index = 0; index < channel.length; index += 1) {
      channel[index] = (Math.random() * 2 - 1) * 0.7
    }

    const source = audioContext.createBufferSource()
    const filter = audioContext.createBiquadFilter()
    const gain = audioContext.createGain()
    const now = audioContext.currentTime

    source.buffer = buffer
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(isInhale ? 850 : 620, now)
    filter.Q.setValueAtTime(0.45, now)

    // Volume dinaikkan agar tetap terdengar jelas di speaker ponsel,
    // dengan fade-in/fade-out supaya suara tidak muncul secara mengejutkan.
    const peakVolume = isInhale ? 0.12 : 0.105

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(peakVolume, now + 0.65)
    gain.gain.setValueAtTime(peakVolume, now + Math.max(0.7, duration - 1))
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(audioContext.destination)

    source.start(now)
    source.stop(now + duration)

    breathingSoundRef.current = { source, gain }
    source.onended = () => {
      if (breathingSoundRef.current?.source === source) {
        breathingSoundRef.current = null
      }
    }
  }

  // Bunyi hanya dimulai pada awal fase tarik (0) dan buang (4) napas.
  useEffect(() => {
    if (!isRunning || !soundEnabled) return

    const phasePosition = elapsed % 10
    if (phasePosition === 0) {
      playBreathingSound(true)
    } else if (phasePosition === 4) {
      playBreathingSound(false)
    }
  }, [elapsed, isRunning, soundEnabled])

  // Hentikan audio seketika saat latihan dijeda atau suara dimatikan.
  useEffect(() => {
    if (!isRunning || !soundEnabled) {
      stopBreathingSound()
    }
  }, [isRunning, soundEnabled])

  useEffect(() => {
    return () => {
      stopBreathingSound()
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {})
        audioContextRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!isRunning) return

    if (elapsed >= 60) {
      setIsRunning(false)

      awardXP(
        'breathing',
        'Breathing Space selesai!'
      )

      return
    }

    const timer = setTimeout(() => {
      setElapsed((current) => current + 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [isRunning, elapsed, awardXP])

  const breathingPhase =
    elapsed % 10 < 4
      ? 'Tarik Napas'
      : 'Hembuskan Napas'

  const remaining = Math.max(0, 60 - elapsed)

  const breathingProgress = (elapsed / 60) * 100

  function startBreathing() {
    if (soundEnabled) {
      prepareBreathingAudio()
    }

    if (elapsed >= 60) {
      setElapsed(0)
    }

    setIsRunning(true)
  }

  function resetBreathing() {
    setIsRunning(false)
    setElapsed(0)
  }

  // ===================================================
  // GROUNDING
  // ===================================================

  const [groundingDone, setGroundingDone] = useState([])

  function toggleGrounding(index) {
    const next = groundingDone.includes(index)
      ? groundingDone.filter((item) => item !== index)
      : [...groundingDone, index]

    setGroundingDone(next)

    if (next.length === 5) {
      awardXP(
        'grounding',
        'Grounding selesai!'
      )
    }
  }

  // ===================================================
  // JOURNALING
  // ===================================================

  const [journal, setJournal] = useState('')
  const [promptIndex, setPromptIndex] = useState(0)
  const [journalCompleted, setJournalCompleted] = useState(false)

  function changePrompt() {
    setPromptIndex(
      (current) => (current + 1) % journalPrompts.length
    )

    setJournal('')
    setJournalCompleted(false)
  }

  function completeJournal() {
    if (!journal.trim()) return

    setJournalCompleted(true)

    awardXP(
      'journaling',
      'Refleksi selesai!'
    )
  }

  // ===================================================
  // SELF CARE
  // ===================================================

  const [careDone, setCareDone] = useState([])

  function toggleCare(index) {
    const next = careDone.includes(index)
      ? careDone.filter((item) => item !== index)
      : [...careDone, index]

    setCareDone(next)

    if (next.length >= 3) {
      awardXP(
        'selfcare',
        'Self-Care challenge selesai!'
      )
    }
  }

  const completedCare = careDone.length

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-3 pb-6 sm:space-y-7 sm:px-0 sm:pb-8">

      {/* =================================================
          REWARD NOTIFICATION
      ================================================= */}

      {rewardNotification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-20 z-50 flex w-[calc(100%-32px)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-2xl border border-primary/20 bg-white p-4 shadow-elevated animate-in fade-in slide-in-from-top-3"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
            <Sparkles className="text-primary" size={25} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-ink">
              {rewardNotification.title}
            </p>

            <p className={`text-xs font-semibold ${
              rewardNotification.points > 0 ? 'text-success' : 'text-danger'
            }`}>
              {rewardNotification.points > 0
                ? `+${rewardNotification.points} XP berhasil diperoleh!`
                : 'Reward belum tersimpan.'}
            </p>
          </div>

          <Zap className="shrink-0 text-primary" size={22} />
        </div>
      )}

      <PageHero
        eyebrow="MOODY Rest"
        title="Ruang Tenangmu"
        description="Tidak apa-apa untuk berhenti sejenak. Luangkan waktu untuk memahami perasaan dan merawat dirimu."
        image="moody-rest.png"
        meta={<span>Breathing Â· Grounding Â· Journaling Â· Self-Care</span>}
      />

      {/* =================================================
          GAMIFICATION DASHBOARD
      ================================================= */}

      <section className="space-y-4">

        <div className="flex items-center justify-between">

          <div>
            <div className="flex items-center gap-2">
              <Trophy className="text-primary" size={20} />

              <h2 className="font-display text-lg font-bold text-ink">
                My Wellness Journey
              </h2>
            </div>

            <p className="mt-1 text-xs text-ink-muted">
              Setiap langkah kecil adalah pencapaian.
            </p>
          </div>

          <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
            Level {level}
          </span>

        </div>

        {/* LEVEL CARD */}

        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-primary to-secondary p-4 text-white shadow-elevated sm:p-7">

          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />

          <div className="relative z-10">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-xs font-medium uppercase tracking-widest text-white/75">
                  Current Level
                </p>

                <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                  {currentLevel.name}
                </h3>

                <p className="mt-1 text-sm text-white/80">
                  Terus rawat dirimu dengan langkah kecil.
                </p>

              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-4xl">
                {currentLevel.icon}
              </div>

            </div>

            <div className="mt-5 sm:mt-7">

              <div className="mb-2 flex items-center justify-between text-xs">

                <span className="text-white/80">
                  Level Progress
                </span>

                <span className="font-bold">
                  {level >= 5
                    ? 'MAX LEVEL'
                    : `${xp % LEVEL_SIZE}/${LEVEL_SIZE} XP`}
                </span>

              </div>

              <div className="h-3 overflow-hidden rounded-full bg-white/20">

                <div
                  className="h-full rounded-full bg-white transition-all duration-700"
                  style={{ width: `${levelProgress}%` }}
                />

              </div>

              <div className="mt-2 flex justify-between text-xs text-white/75">

                <span>
                  {xp} Total XP
                </span>

                {nextLevel && (
                  <span>
                    {LEVEL_SIZE - (xp % LEVEL_SIZE)} XP menuju Level {level + 1}
                  </span>
                )}

                {!nextLevel && (
                  <span>
                    Level maksimum tercapai!
                  </span>
                )}

              </div>

            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-white/15 p-3 sm:mt-6 sm:rounded-2xl sm:p-4">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                  <Zap size={23} />
                </div>

                <div>
                  <p className="text-xs text-white/75">
                    Total Experience
                  </p>

                  <p className="text-xl font-bold">
                    {xp} XP
                  </p>
                </div>

              </div>

              <Sparkles size={25} className="text-white/80" />

            </div>

          </div>

        </div>

        {/* BADGES */}

        <div className="rounded-2xl border border-border bg-white p-4 shadow-soft sm:rounded-3xl sm:p-6">

          <div className="mb-5 flex items-center justify-between">

            <div>
              <div className="flex items-center gap-2">
                <Medal className="text-primary" size={20} />

                <h3 className="font-bold text-ink">
                  My Achievements
                </h3>
              </div>

              <p className="mt-1 text-xs text-ink-muted">
                Kumpulan pencapaian perjalananmu.
              </p>
            </div>

            <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">
              {earnedBadges.length}/{badgeConfig.length}
            </span>

          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">

            {badgeConfig.map((badge) => {

              const unlocked = xp >= badge.requirement

              return (
                <div
                  key={badge.id}
                  className={`relative flex flex-col items-center rounded-xl border p-3 text-center transition sm:rounded-2xl sm:p-4 ${
                    unlocked
                      ? 'border-primary/20 bg-primary-soft'
                      : 'border-border bg-background opacity-65'
                  }`}
                >

                  <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-2xl shadow-sm sm:mb-3 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl">
                    {unlocked ? badge.icon : <Lock size={22} className="text-ink-muted" />}
                  </div>

                  <p className="text-xs font-bold text-ink">
                    {badge.name}
                  </p>

                  <p className="mt-1 text-[10px] leading-relaxed text-ink-muted">
                    {badge.description}
                  </p>

                  <div className="mt-3">

                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-success">
                        <CheckCircle2 size={12} />
                        Unlocked
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-ink-muted">
                        {badge.requirement} XP
                      </span>
                    )}

                  </div>

                </div>
              )
            })}

          </div>

        </div>

        {/* REWARD HISTORY */}

        <div className="flex items-center gap-3 rounded-xl border border-border bg-white p-3 sm:rounded-2xl sm:p-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warning-soft">
            <Gift className="text-warning" size={22} />
          </div>

          <div className="flex-1">

            <p className="text-sm font-bold text-ink">
              Aktivitas Selesai
            </p>

            <p className="text-xs text-ink-muted">
              {claimedRewards.length} dari 4 aktivitas mendapatkan reward.
            </p>

          </div>

          <span className="text-lg font-bold text-primary">
            {claimedRewards.length}/4
          </span>

        </div>

        <p className="text-center text-[11px] leading-relaxed text-ink-muted">
          XP dan pencapaian disimpan pada akun MOODMAP melalui Supabase.
        </p>

      </section>

      {/* =================================================
          ACTIVITY NAVIGATION
      ================================================= */}

      <section className="space-y-3">

        <div>

          <h2 className="font-display text-lg font-bold text-ink">
            Pilih Aktivitasmu
          </h2>

          <p className="text-sm text-ink-muted">
            Apa yang ingin kamu lakukan sekarang?
          </p>

        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">

          {tabs.map((tab) => {

            const Icon = tab.icon
            const active = activeTab === tab.id

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={active}
                className={`flex min-h-12 items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-[11px] font-semibold transition sm:min-h-14 sm:gap-2 sm:px-3 sm:py-3 sm:text-sm ${
                  active
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border bg-white text-ink-secondary hover:border-primary/40'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            )
          })}

        </div>

      </section>

      {/* =================================================
          BREATHING SPACE
      ================================================= */}

      {activeTab === 'breathing' && (

        <section className="rounded-2xl border border-border bg-white p-4 shadow-soft sm:rounded-3xl sm:p-8">

          <div className="mb-6 text-center">

            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Breathing Space
            </span>

            <h2 className="mt-2 font-display text-xl font-bold text-ink">
              Ikuti Ritme Napasmu
            </h2>

            <p className="mt-2 text-sm text-ink-muted">
              Tarik napas perlahan selama 4 detik, kemudian
              hembuskan selama 6 detik.
            </p>

          </div>

          <div className="flex flex-col items-center gap-4 sm:gap-6">

            <button
              type="button"
              onClick={() => {
                setSoundEnabled((current) => !current)
                if (soundEnabled) stopBreathingSound()
                else prepareBreathingAudio()
              }}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Matikan suara napas' : 'Aktifkan suara napas'}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-4 py-2 text-xs font-semibold text-primary transition hover:bg-primary/10"
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              Suara napas {soundEnabled ? 'aktif' : 'nonaktif'}
            </button>

            <div className="relative flex h-52 w-52 items-center justify-center sm:h-64 sm:w-64">

              <div
                className={`absolute h-44 w-44 rounded-full sm:h-52 sm:w-52 bg-primary/10 transition-transform duration-[4000ms] ease-in-out ${
                  isRunning && breathingPhase === 'Tarik Napas'
                    ? 'scale-100'
                    : 'scale-75'
                }`}
              />

              <div
                className={`relative flex h-36 w-36 flex-col items-center justify-center sm:h-40 sm:w-40 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-elevated transition-transform duration-[4000ms] ease-in-out ${
                  isRunning && breathingPhase === 'Tarik Napas'
                    ? 'scale-110'
                    : 'scale-90'
                }`}
              >

                <Wind size={30} />

                <p className="mt-3 text-sm font-semibold">
                  {isRunning
                    ? breathingPhase
                    : elapsed >= 60
                      ? 'Selesai'
                      : 'Siap?'}
                </p>

              </div>

            </div>

            <div className="w-full max-w-xs space-y-3">

              <div className="flex justify-between text-sm">

                <span className="text-ink-secondary">
                  Durasi latihan
                </span>

                <span className="font-bold tabular-nums text-primary">
                  {remaining} detik
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-primary-soft">

                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${breathingProgress}%` }}
                />

              </div>

            </div>

            <div className="flex w-full max-w-xs gap-2 sm:gap-3">

              <button
                type="button"
                onClick={
                  isRunning
                    ? () => setIsRunning(false)
                    : startBreathing
                }
                disabled={claimedRewards.includes('breathing')}
                className="flex items-center gap-2 flex-1 justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold sm:px-6 text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
              >

                {isRunning
                  ? <Pause size={18} />
                  : <Play size={18} />}

                {isRunning
                  ? 'Jeda'
                  : elapsed >= 60
                    ? 'Selesai'
                    : 'Mulai'}

              </button>

              <button
                type="button"
                onClick={resetBreathing}
                disabled={claimedRewards.includes('breathing')}
                className="flex items-center gap-2 shrink-0 rounded-xl border border-border px-4 py-3 text-ink-secondary transition hover:bg-background disabled:opacity-50"
                aria-label="Ulang dari awal"
              >
                <RotateCcw size={18} />
              </button>

            </div>

            {claimedRewards.includes('breathing') && (
              <div className="flex items-center gap-2 rounded-xl bg-success-soft px-4 py-3 text-sm font-semibold text-success">
                <CheckCircle2 size={18} />
                +10 XP telah diperoleh!
              </div>
            )}

            <p className="max-w-sm text-center text-xs leading-relaxed text-ink-muted">
              Lakukan dengan nyaman tanpa memaksakan napas.
              Jika merasa pusing atau tidak nyaman, hentikan latihan
              dan bernapaslah secara normal.
            </p>

          </div>

        </section>
      )}

      {/* =================================================
          GROUNDING
      ================================================= */}

      {activeTab === 'grounding' && (

        <section className="space-y-5 rounded-2xl border border-border bg-white p-4 shadow-soft sm:rounded-3xl sm:p-8">

          <div>

            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Mindful Moments
            </span>

            <h2 className="mt-2 font-display text-xl font-bold text-ink">
              Kenali Lingkungan Sekitarmu
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Latihan 5-4-3-2-1 membantu mengarahkan perhatian
              pada pengalaman indrawi saat ini.
            </p>

          </div>

          <div className="flex items-center justify-between text-xs">

            <span className="font-medium text-ink-secondary">
              Progress Grounding
            </span>

            <span className="font-bold text-primary">
              {groundingDone.length}/5
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-primary-soft">

            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{
                width: `${groundingDone.length * 20}%`,
              }}
            />

          </div>

          <div className="space-y-3">

            {groundingItems.map((item, index) => {

              const done = groundingDone.includes(index)

              return (
                <button
                  type="button"
                  key={item.count}
                  onClick={() => toggleGrounding(index)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition sm:gap-4 sm:rounded-2xl sm:p-4 ${
                    done
                      ? 'border-primary bg-primary-soft'
                      : 'border-border hover:border-primary/40'
                  }`}
                >

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft font-display text-lg sm:h-12 sm:w-12 sm:text-xl font-bold text-primary">
                    {item.count}
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="text-sm font-semibold text-ink">
                      {item.label}
                    </p>

                    <p className="mt-1 text-xs text-ink-muted">
                      {item.example}
                    </p>

                  </div>

                  {done && (
                    <CheckCircle2
                      className="shrink-0 text-primary"
                      size={21}
                    />
                  )}

                </button>
              )
            })}

          </div>

          {groundingDone.length === 5 && (

            <div className="rounded-xl bg-success-soft p-3 text-center sm:rounded-2xl sm:p-4">

              <CheckCircle2
                className="mx-auto text-success"
                size={28}
              />

              <p className="mt-2 font-semibold text-ink">
                Kamu telah menyelesaikan latihan!
              </p>

              <p className="mt-1 text-sm text-ink-secondary">
                Terima kasih sudah meluangkan waktu untuk dirimu.
              </p>

              {claimedRewards.includes('grounding') ? (
                <p className="mt-3 text-sm font-bold text-success">
                  +10 XP berhasil diperoleh!
                </p>
              ) : (
                <p className="mt-3 text-sm font-bold text-primary">
                  Reward +10 XP sedang diproses.
                </p>
              )}

              <button
                type="button"
                onClick={() => setGroundingDone([])}
                className="mt-3 text-sm font-semibold text-primary"
              >
                Ulangi latihan
              </button>

            </div>

          )}

        </section>
      )}

      {/* =================================================
          JOURNALING
      ================================================= */}

      {activeTab === 'journal' && (

        <section className="space-y-5 rounded-2xl border border-border bg-white p-4 shadow-soft sm:rounded-3xl sm:p-8">

          <div>

            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Daily Journaling
            </span>

            <h2 className="mt-2 font-display text-xl font-bold text-ink">
              Ceritakan Harimu
            </h2>

            <p className="mt-2 text-sm text-ink-muted">
              Tidak ada jawaban benar atau salah.
              Tuliskan apa pun yang ingin kamu ungkapkan.
            </p>

          </div>

          <div className="rounded-xl bg-primary-soft p-4 sm:rounded-2xl sm:p-5">

            <Sparkles className="mb-3 text-primary" size={22} />

            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Pertanyaan Refleksi
            </p>

            <p className="mt-2 font-display text-lg font-semibold text-ink">
              {journalPrompts[promptIndex]}
            </p>

            <button
              type="button"
              onClick={changePrompt}
              className="mt-3 text-xs font-semibold text-primary hover:underline"
            >
              Ganti pertanyaan â†’
            </button>

          </div>

          <textarea
            value={journal}
            onChange={(event) => {
              setJournal(event.target.value)
              setJournalCompleted(false)
            }}
            rows={7}
            maxLength={2000}
            placeholder="Tuliskan isi pikiran dan perasaanmu di sini..."
            className="w-full resize-y rounded-xl border border-border bg-background p-3 text-sm sm:rounded-2xl sm:p-4 text-sm leading-relaxed text-ink outline-none transition placeholder:text-ink-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
          />

          <div className="flex justify-between text-xs text-ink-muted">

            <span>Maksimal 2.000 karakter</span>

            <span>{journal.length}/2000</span>

          </div>

          <button
            type="button"
            disabled={!journal.trim() || claimedRewards.includes('journaling')}
            onClick={completeJournal}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
          >

            <CheckCircle2 size={18} />

            {claimedRewards.includes('journaling')
              ? 'Reward Telah Diperoleh'
              : 'Selesaikan Refleksi'}

          </button>

          {journalCompleted && (

            <div className="rounded-xl bg-success-soft p-4 text-sm text-ink-secondary">

              <CheckCircle2
                className="mb-2 text-success"
                size={20}
              />

              Terima kasih sudah meluangkan waktu untuk memahami
              dirimu. Refleksi ini selesai untuk sesi ini.

              {claimedRewards.includes('journaling') && (
                <p className="mt-2 font-bold text-success">
                  +10 XP berhasil diperoleh!
                </p>
              )}

            </div>

          )}

          <p className="text-xs leading-relaxed text-ink-muted">
            Privasi: tulisan ini hanya tersimpan sementara selama halaman
            terbuka. Jangan menuliskan informasi pribadi atau rahasia.
            Penyimpanan permanen belum diaktifkan.
          </p>

        </section>
      )}

      {/* =================================================
          SELF CARE
      ================================================= */}

      {activeTab === 'selfcare' && (

        <section className="space-y-5 rounded-2xl border border-border bg-white p-4 shadow-soft sm:rounded-3xl sm:p-8">

          <div>

            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Self-Care Checklist
            </span>

            <h2 className="mt-2 font-display text-xl font-bold text-ink">
              Hal Kecil, Arti Besar ðŸ’œ
            </h2>

            <p className="mt-2 text-sm text-ink-muted">
              Pilih aktivitas sederhana yang ingin kamu lakukan hari ini.
            </p>

          </div>

          <div className="rounded-2xl bg-primary-soft p-4">

            <div className="flex items-center justify-between">

              <span className="text-sm font-semibold text-ink">
                Perawatan Dirimu
              </span>

              <span className="text-sm font-bold text-primary">
                {completedCare}/{selfCareItems.length}
              </span>

            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">

              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${(completedCare / selfCareItems.length) * 100}%`,
                }}
              />

            </div>

            <p className="mt-2 text-xs text-ink-muted">
              Selesaikan minimal 3 aktivitas untuk mendapatkan 5 XP.
            </p>

          </div>

          <div className="space-y-2">

            {selfCareItems.map((item, index) => {

              const done = careDone.includes(index)

              return (
                <button
                  type="button"
                  key={item}
                  onClick={() => toggleCare(index)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition sm:p-4 ${
                    done
                      ? 'border-success bg-success-soft'
                      : 'border-border hover:border-primary/40'
                  }`}
                >

                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      done
                        ? 'border-success bg-success text-white'
                        : 'border-border'
                    }`}
                  >

                    {done && <CheckCircle2 size={16} />}

                  </div>

                  <span
                    className={`flex-1 text-sm ${
                      done
                        ? 'font-medium text-ink-muted line-through'
                        : 'text-ink'
                    }`}
                  >
                    {item}
                  </span>

                  {done && (
                    <CheckCircle2
                      className="shrink-0 text-success"
                      size={18}
                    />
                  )}

                </button>
              )
            })}

          </div>

          {completedCare >= 3 && (

            <div className="rounded-xl bg-success-soft p-3 text-center sm:rounded-2xl sm:p-4">

              <Sparkles
                className="mx-auto text-success"
                size={28}
              />

              <p className="mt-2 font-semibold text-ink">
                Kamu sudah merawat dirimu hari ini!
              </p>

              <p className="mt-1 text-sm text-ink-secondary">
                Tiga langkah kecil bisa menjadi awal yang baik.
              </p>

              {claimedRewards.includes('selfcare') ? (
                <p className="mt-3 text-sm font-bold text-success">
                  +5 XP berhasil diperoleh!
                </p>
              ) : (
                <p className="mt-3 text-sm font-bold text-primary">
                  Reward +5 XP sedang diproses.
                </p>
              )}

            </div>

          )}

          {completedCare === selfCareItems.length && (

            <div className="rounded-xl border border-primary/20 p-3 text-center sm:rounded-2xl sm:p-4">

              <Star className="mx-auto text-primary" size={25} />

              <p className="mt-2 text-sm font-bold text-ink">
                Semua aktivitas selesai!
              </p>

              <button
                type="button"
                onClick={() => setCareDone([])}
                className="mt-2 text-sm font-semibold text-primary"
              >
                Mulai kembali
              </button>

            </div>

          )}

        </section>
      )}

      {/* =================================================
          FOOTER MESSAGE
      ================================================= */}

      <section className="rounded-2xl border border-border bg-white p-5 text-center">

        <Heart className="mx-auto text-primary" size={25} />

        <h3 className="mt-3 font-display font-bold text-ink">
          Kamu Berharga, Apa Pun yang Kamu Rasakan.
        </h3>

        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ink-muted">
          Tidak apa-apa jika hari ini terasa berat. Kamu boleh
          beristirahat, meminta bantuan, dan mengambil waktu untuk dirimu.
          Jika membutuhkan dukungan, bicaralah dengan orang dewasa
          tepercaya atau tenaga profesional.
        </p>

      </section>

    </div>
  )
}

