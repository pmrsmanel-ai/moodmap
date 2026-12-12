import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Heart,
  LoaderCircle,
} from 'lucide-react'

import { useAuth } from '../../contexts/AuthContext'
import { saveInitialScreening } from '../../services/screeningService'

const QUESTIONS = [
  'Saya merasa sedih atau suasana hati saya menurun.',
  'Saya merasa cemas atau khawatir berlebihan terhadap sesuatu.',
  'Saya merasa sulit menenangkan pikiran ketika menghadapi masalah.',
  'Saya kehilangan semangat untuk melakukan aktivitas yang biasanya saya sukai.',
  'Saya mengalami kesulitan berkonsentrasi saat belajar atau melakukan kegiatan.',
  'Saya merasa kelelahan secara emosional meskipun tidak melakukan banyak aktivitas.',
  'Saya mengalami kesulitan tidur atau waktu tidur saya menjadi tidak teratur.',
  'Saya merasa terbebani oleh tuntutan sekolah, keluarga, atau lingkungan sekitar.',
  'Saya merasa kesepian atau kurang memiliki seseorang untuk berbagi cerita.',
  'Kondisi emosional saya mengganggu aktivitas sehari-hari.',
]

const OPTIONS = [
  { label: 'Tidak pernah', score: 0 },
  { label: 'Beberapa hari', score: 1 },
  { label: 'Lebih dari separuh hari', score: 2 },
  { label: 'Hampir setiap hari', score: 3 },
]

export default function InitialScreeningPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [answers, setAnswers] = useState({})
  const [current, setCurrent] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [completed, setCompleted] = useState(false)
  const [finalScore, setFinalScore] = useState(0)

  const question = QUESTIONS[current]
  const selected = answers[current]
  const progress = (Object.keys(answers).length / QUESTIONS.length) * 100

  function chooseAnswer(score) {
    setAnswers((previous) => ({
      ...previous,
      [current]: score,
    }))
    setError('')
  }

  async function handleFinish() {
    if (Object.keys(answers).length !== QUESTIONS.length) {
      setError('Silakan jawab seluruh pertanyaan terlebih dahulu.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const answerData = QUESTIONS.map((text, index) => ({
        question: index + 1,
        answer: answers[index],
        answer_label: OPTIONS.find(
          (option) => option.score === answers[index]
        )?.label,
        score: answers[index],
      }))

      const result = await saveInitialScreening({
        userId: user.id,
        answers: answerData,
      })

      setFinalScore(result.total_score)
      setCompleted(true)
    } catch (err) {
      console.error('[MOODMAP] Screening error:', err)
      setError(err.message || 'Skrining gagal disimpan. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  if (completed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
        <div className="w-full max-w-lg rounded-3xl border border-border bg-white p-6 text-center shadow-card sm:p-9">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50">
            <CheckCircle2 className="text-green-600" size={38} />
          </div>

          <h1 className="text-2xl font-bold text-ink">
            Terima Kasih!
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Kamu sudah menyelesaikan skrining awal MOODY Check.
            Jawabanmu berhasil disimpan.
          </p>

          <div className="my-6 rounded-2xl bg-background p-5">
            <p className="text-xs text-ink-muted">
              Skor refleksi awal
            </p>
            <p className="mt-1 text-4xl font-bold text-primary">
              {finalScore}
              <span className="text-lg font-medium text-ink-muted"> / 30</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Skor ini menggambarkan frekuensi jawabanmu dan bukan diagnosis
              atau penilaian tingkat keparahan gangguan mental.
            </p>
          </div>

          <p className="mb-6 text-sm leading-relaxed text-ink-secondary">
            Terus kenali dirimu, pahami emosimu, dan gunakan fitur MOODMAP
            untuk mendukung keseharianmu.
          </p>

          <button
            onClick={() => navigate('/dashboard', { replace: true })}
            className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            Lanjut ke Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-soft">
            <Heart className="text-primary" size={32} />
          </div>

          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            MOODY CHECK
          </span>

          <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
            Kenali Kondisimu
          </h1>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-secondary">
            Sebelum memulai perjalananmu bersama MOODMAP, mari luangkan
            waktu untuk mengenali pengalaman emosionalmu.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5 shadow-card sm:p-8">

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">
                Pertanyaan {current + 1} dari 10
              </span>
              <span className="text-ink-muted">
                {Math.round(progress)}% selesai
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-background">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mb-6 rounded-xl bg-background p-4 sm:p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">
              Dalam 14 hari terakhir
            </p>

            <h2 className="text-lg font-bold leading-relaxed text-ink sm:text-xl">
              {question}
            </h2>

            <p className="mt-3 text-xs text-ink-muted">
              Seberapa sering kamu mengalaminya?
            </p>
          </div>

          <div className="space-y-3">
            {OPTIONS.map((option) => {
              const isSelected = selected === option.score

              return (
                <button
                  key={option.score}
                  type="button"
                  onClick={() => chooseAnswer(option.score)}
                  className={`flex w-full items-center justify-between rounded-xl border p-4 text-left text-sm transition ${
                    isSelected
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border bg-white text-ink hover:border-primary/50'
                  }`}
                >
                  <span className="font-medium">{option.label}</span>

                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-primary bg-primary'
                        : 'border-border'
                    }`}
                  >
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl bg-danger-soft p-3 text-sm text-danger"
            >
              {error}
            </div>
          )}

          <div className="mt-7 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={current === 0 || loading}
              onClick={() => setCurrent((value) => value - 1)}
              className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-ink transition hover:bg-background disabled:opacity-40"
            >
              <ArrowLeft size={16} />
              Kembali
            </button>

            {current < QUESTIONS.length - 1 ? (
              <button
                type="button"
                disabled={selected === undefined || loading}
                onClick={() => setCurrent((value) => value + 1)}
                className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-40"
              >
                Selanjutnya
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                disabled={selected === undefined || loading}
                onClick={handleFinish}
                className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <ClipboardCheck size={16} />
                    Selesaikan
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-xl text-center text-xs leading-relaxed text-ink-muted">
          Skrining ini merupakan refleksi awal internal MOODMAP, bukan
          diagnosis medis atau psikologis. Jika kamu mengalami kesulitan
          emosional yang mengganggu keseharian, pertimbangkan untuk
          berbicara dengan orang tepercaya atau tenaga profesional.
        </p>
      </div>
    </div>
  )
}
