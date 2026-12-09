import { getSupabaseClient } from '../config/supabase'

// ==========================================
// AWARD XP + SYNC ACHIEVEMENTS
// ==========================================

export async function awardXP(source, reference = null) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.rpc(
    'award_gamification_xp',
    {
      p_source: source,
      p_reference: reference,
    }
  )

  if (error) {
    console.error('[MOODMAP XP]', error)
    throw error
  }

  // Pencapaian diperiksa setelah transaksi XP berhasil.
  // Kegagalan sinkronisasi badge tidak membatalkan reward XP.
  try {
    const { error: achievementError } = await supabase.rpc(
      'sync_user_achievements'
    )

    if (achievementError) {
      console.warn(
        '[MOODMAP Rewards] XP tersimpan, tetapi sinkronisasi badge tertunda:',
        achievementError
      )
    }
  } catch (achievementError) {
    console.warn(
      '[MOODMAP Rewards] XP tersimpan, tetapi sinkronisasi badge tertunda:',
      achievementError
    )
  }

  return data
}

// ==========================================
// GET USER GAMIFICATION
// ==========================================

export async function getGamificationData() {
  const supabase = getSupabaseClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError) throw authError
  if (!user) throw new Error('User belum login.')

  const { data, error } = await supabase
    .from('user_gamification')
    .select('total_xp')
    .eq('user_id', user.id)
    .maybeSingle()

  if (error) throw error

  const totalXP = data?.total_xp ?? 0
  const level = Math.floor(totalXP / 200) + 1
  const currentLevelXP = totalXP % 200
  const nextLevelXP = 200

  return {
    totalXP,
    level,
    currentLevelXP,
    nextLevelXP,
    progress: (currentLevelXP / nextLevelXP) * 100,
  }
}

// ==========================================
// GET XP HISTORY
// ==========================================

export async function getXPHistory(limit = 20) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase
    .from('xp_transactions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error

  return data ?? []
}
