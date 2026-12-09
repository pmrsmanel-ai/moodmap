
import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'
import { AuthProvider } from './contexts/AuthContext'
import { isSupabaseConfigured } from './config/supabase'

import './index.css'

if (import.meta.env.DEV) {
  console.info(
    '[MOODMAP] Supabase:',
    isSupabaseConfigured ? 'Configured' : 'Not configured'
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
)
