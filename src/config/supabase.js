
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey
)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,

        // PKCE: kode autentikasi ditukar secara eksplisit
        // pada halaman AuthCallbackPage.
        flowType: 'pkce',
        detectSessionInUrl: false,
      },
    })
  : null

if (!isSupabaseConfigured && import.meta.env.DEV) {
  console.warn(
    '[MOODMAP] Supabase belum dikonfigurasi. Periksa file .env.local.'
  )
}

export function getSupabaseClient() {
  if (!supabase) {
    throw new Error(
      'Supabase belum dikonfigurasi. Periksa VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.'
    )
  }

  return supabase
}
