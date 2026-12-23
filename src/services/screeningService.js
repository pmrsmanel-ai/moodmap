import { getSupabaseClient } from '../config/supabase'

const K6_QUESTION_COUNT = 6
const K6_MAX_SCORE = 24
const K6_ELEVATED_THRESHOLD = 13

export function getK6Interpretation(totalScore) {
  if (
    !Number.isInteger(totalScore) ||
    totalScore < 0 ||
    totalScore > K6_MAX_SCORE
  ) {
    throw new Error('Skor skrining K6 tidak valid.')
  }

  if (totalScore >= K6_ELEVATED_THRESHOLD) {
    return 'Skor berada pada atau di atas ambang skrining umum K6 untuk indikasi tekanan psikologis serius. Perlu perhatian dan penilaian lebih lanjut oleh tenaga profesional. Hasil ini bukan diagnosis.'
  }

  return 'Skor berada di bawah ambang skrining umum K6 untuk indikasi tekanan psikologis serius. Hasil ini tidak meniadakan kemungkinan kesulitan emosional dan bukan diagnosis.'
}

export async function getInitialScreening(userId) {
  const supabase = getSupabaseClient()

  if (!userId) {
    throw new Error('ID pengguna tidak ditemukan.')
  }

  const { data, error } = await supabase
    .from('initial_screenings')
    .select('id, total_score, completed_at')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error

  return data
}

export async function saveInitialScreening({ userId, answers }) {
  const supabase = getSupabaseClient()

  if (!userId) {
    throw new Error('Sesi pengguna tidak ditemukan. Silakan login kembali.')
  }

  if (!Array.isArray(answers) || answers.length !== K6_QUESTION_COUNT) {
    throw new Error('Skrining K6 harus terdiri dari 6 jawaban.')
  }

  const validAnswers = answers.every((item, index) =>
    item.question === index + 1 &&
    Number.isInteger(item.score) &&
    item.score >= 0 &&
    item.score <= 4
  )

  if (!validAnswers) {
    throw new Error('Jawaban skrining K6 tidak valid.')
  }

  const totalScore = answers.reduce(
    (total, item) => total + item.score,
    0
  )

  if (totalScore < 0 || totalScore > K6_MAX_SCORE) {
    throw new Error('Perhitungan skor K6 tidak valid.')
  }

  const { data: existing, error: checkError } = await supabase
    .from('initial_screenings')
    .select('id')
    .eq('user_id', userId)
    .maybeSingle()

  if (checkError) throw checkError

  if (existing) {
    throw new Error('Skrining awal akun ini sudah pernah diselesaikan.')
  }

  const { data, error } = await supabase
    .from('initial_screenings')
    .insert({
      user_id: userId,
      answers,
      total_score: totalScore,
      interpretation: getK6Interpretation(totalScore),
      completed_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) throw error

  return data
}
