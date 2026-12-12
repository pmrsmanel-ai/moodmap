import { getSupabaseClient } from '../config/supabase'

export async function getInitialScreening(userId) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase
    .from('initial_screenings')
    .select('id, total_score, completed_at')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error

  return data
}

export async function saveInitialScreening({
  userId,
  answers,
}) {
  const supabase = getSupabaseClient()

  if (!userId) {
    throw new Error('Sesi pengguna tidak ditemukan. Silakan login kembali.')
  }

  if (!Array.isArray(answers) || answers.length !== 10) {
    throw new Error('Seluruh 10 pertanyaan harus dijawab.')
  }

  const totalScore = answers.reduce(
    (total, item) => total + item.score,
    0
  )

  if (totalScore < 0 || totalScore > 30) {
    throw new Error('Perhitungan skor tidak valid.')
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
      interpretation:
        'Hasil refleksi awal MOODY Check. Skor ini bukan diagnosis klinis.',
      completed_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) throw error

  return data
}
