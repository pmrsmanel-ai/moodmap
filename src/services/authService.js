import { getSupabaseClient } from '../config/supabase'

// ==========================================
// REGISTER USER
// ==========================================
export async function registerUser({ fullName, email, password }) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: {
      data: {
        full_name: fullName.trim(),
      },
      emailRedirectTo: `${window.location.origin}${window.location.pathname}#/login`,
    },
  })

  if (error) throw error

  return data
}

// ==========================================
// LOGIN USER
// ==========================================
export async function loginUser({ email, password }) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  })

  if (error) throw error

  return data
}

// ==========================================
// LOGOUT USER
// ==========================================
export async function logoutUser() {
  const supabase = getSupabaseClient()

  const { error } = await supabase.auth.signOut()

  if (error) throw error
}

// ==========================================
// SEND PASSWORD RESET
// ==========================================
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

// ==========================================
// UPDATE USER PASSWORD
// ==========================================
export async function updateUserPassword(password) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.updateUser({
    password,
  })

  if (error) throw error

  return data
}
