import { useState } from 'react'
import { useNavigate, useOutletContext } from 'react-router-dom'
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
  'Seberapa sering kamu merasa gugup?',
  'Seberapa sering kamu merasa putus asa?',
  'Seberapa sering kamu merasa gelisah atau tidak bisa diam?',
  'Seberapa sering kamu merasa sangat sedih sehingga tidak ada sesuatu yang dapat membuatmu merasa lebih baik?',
  'Seberapa sering kamu merasa bahwa segala sesuatu membutuhkan usaha yang sangat besar?',
  'Seberapa sering kamu merasa tidak berharga?',
]

const OPTIONS = [
  { label: 'Tidak pernah', score: 0 },
  { label: 'Sedikit waktu', score: 1 },
  { label: 'Sebagian waktu', score: 2 },
  { label: 'Hampir sepanjang waktu', score: 3 },
  { label: 'Sepanjang waktu', score: 4 },
]

export default function InitialScreeningPage() {
  const { user } = useAuth()
  const { completeScreening } = useOutletContext()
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

    if (!user?.id) {
      setError('Sesi akun tidak ditemukan. Silakan login kembali.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const answerData = QUESTIONS.map((text, index) => ({
        question: index + 1,
        question_text: text,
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
      console.error('[MOODMAP] K6 screening error:', err)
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

          <span className="rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            MOODY CHECK · K6
          </span>

          <h1 className="mt-4 text-2xl font-bold text-ink">
            Skrining Selesai!
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Terima kasih telah meluangkan waktu untuk mengenali pengalaman
            emosionalmu. Jawaban skrining awal berhasil disimpan.
          </p>

          <div className="my-6 rounded-2xl bg-background p-5">
            <p className="text-xs text-ink-muted">
              Total skor K6
            </p>
            <p className="mt-1 text-4xl font-bold text-primary">
              {finalScore}
              <span className="text-lg font-medium text-ink-muted"> / 24</span>
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Skor merupakan hasil skrining awal dan bukan diagnosis.
              Interpretasi lebih lanjut perlu mempertimbangkan kondisi
              dan kebutuhan masing-masing individu.
            </p>
          </div>

          <p className="mb-6 text-sm leading-relaxed text-ink-secondary">
            Kamu dapat melanjutkan perjalanan mengenali diri dan menjaga
            kesejahteraan emosional bersama MOODMAP.
          </p>

          <button
            type="button"
            onClick={() => {
              completeScreening()
              navigate('/dashboard', { replace: true })
            }}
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
            MOODY CHECK · K6
          </span>

          <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
            Kenali Kondisi Emosionalmu
          </h1>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-secondary">
            Sebelum memulai perjalananmu bersama MOODMAP, mari mengenali
            pengalaman emosional yang mungkin kamu alami.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5 shadow-card sm:p-8">
          <div className="mb-6 rounded-xl border border-primary/10 bg-primary-soft/40 p-4">
            <h2 className="text-sm font-bold text-ink">
              Petunjuk pengisian
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Pertanyaan berikut berkaitan dengan pengalamanmu selama
              30 hari terakhir. Pilih jawaban yang paling sesuai dengan
              seberapa sering kamu merasakan hal tersebut.
            </p>
          </div>

          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">
                Pertanyaan {current + 1} dari 6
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
              Dalam 30 hari terakhir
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
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${
                    isSelected
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border bg-white text-ink hover:border-primary/50'
                  }`}
                >
                  <span className="font-medium">{option.label}</span>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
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
                    Selesaikan Skrining
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-xl text-center text-xs leading-relaxed text-ink-muted">
          K6 merupakan instrumen skrining tekanan psikologis. Hasilnya
          bukan diagnosis medis atau psikologis dan tidak menggantikan
          konsultasi dengan tenaga profesional. Jika kamu merasa kesulitan,
          bicaralah dengan orang tepercaya atau tenaga profesional.
        </p>
      </div>
    </div>
  )
}
