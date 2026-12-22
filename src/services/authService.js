import { getSupabaseClient } from '../config/supabase'

// URL callback untuk verifikasi email.
// Menggunakan query parameter agar tidak bertabrakan
// dengan fragment yang digunakan HashRouter.
function getAuthRedirectUrl() {
  return `${window.location.origin}${window.location.pathname}?auth_callback=1#/auth/callback`
}

// REGISTER USER
export async function registerUser({ fullName, email, password }) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: {
      data: {
        full_name: fullName.trim(),
      },
      emailRedirectTo: getAuthRedirectUrl(),
    },
  })

  if (error) throw error
  return data
}

// RESEND SIGNUP VERIFICATION
export async function resendSignupVerification(email) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.resend({
    type: 'signup',
    email: email.trim().toLowerCase(),
    options: {
      emailRedirectTo: getAuthRedirectUrl(),
    },
  })

  if (error) throw error
  return data
}

// LOGIN USER
export async function loginUser({ email, password }) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  })

  if (error) throw error
  return data
}

// ANONYMOUS GUEST LOGIN
export async function signInAsGuest() {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.signInAnonymously({
    options: {
      data: {
        full_name: 'Pengguna Demo MOODMAP',
        account_type: 'demo',
      },
    },
  })

  if (error) throw error

  if (!data.user || !data.session) {
    throw new Error('Sesi demo gagal dibuat. Silakan coba kembali.')
  }

  return data
}
// LOGOUT USER
export async function logoutUser() {
  const supabase = getSupabaseClient()

  const { error } = await supabase.auth.signOut()

  if (error) throw error
}

// SEND PASSWORD RESET
export async function sendPasswordReset(email) {
  const supabase = getSupabaseClient()

  const redirectTo =
    `${window.location.origin}${window.location.pathname}#/reset-password`

  const { data, error } =
    await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      { redirectTo }
    )

  if (error) throw error
  return data
}

// UPDATE USER PASSWORD
export async function updateUserPassword(password) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.updateUser({
    password,
  })

  if (error) throw error
  return data
}
