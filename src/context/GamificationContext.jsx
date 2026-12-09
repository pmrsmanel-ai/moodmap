import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

import { supabase } from '../config/supabase'

import {
  awardXP as awardXPService,
  getGamificationData,
  getXPHistory,
} from '../services/gamificationService'

const GamificationContext = createContext(null)

const LEVEL_SIZE = 200

const INITIAL_DATA = {
  totalXP: 0,
  level: 1,
  currentLevelXP: 0,
  nextLevelXP: LEVEL_SIZE,
  progress: 0,
}

export function GamificationProvider({ children }) {
  const [gamification, setGamification] = useState(INITIAL_DATA)
  const [xpHistory, setXPHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)

  const resetGamification = useCallback(() => {
    setGamification(INITIAL_DATA)
    setXPHistory([])
  }, [])

  const refreshGamification = useCallback(async () => {
    if (!supabase) {
      resetGamification()
      setError('Supabase belum dikonfigurasi.')
      setLoading(false)
      setRefreshing(false)
      return null
    }

    setRefreshing(true)
    setError(null)

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser()

      if (authError) throw authError

      if (!user) {
        resetGamification()
        return null
      }

      const [summary, history] = await Promise.all([
        getGamificationData(),
        getXPHistory(100),
      ])

      setGamification(summary)
      setXPHistory(history)

      return summary
    } catch (err) {
      console.error('[MOODMAP] Gamification error:', err)

      setError(err.message || 'Gagal memuat data XP.')

      return null
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [resetGamification])

  const awardXP = useCallback(async (source, reference = null) => {
    const result = await awardXPService(source, reference)

    await refreshGamification()

    return result
  }, [refreshGamification])

  useEffect(() => {
    if (!supabase) {
      resetGamification()
      setError('Supabase belum dikonfigurasi.')
      setLoading(false)
      return
    }

    refreshGamification()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      Promise.resolve().then(() => {
        refreshGamification()
      })
    })

    return () => subscription.unsubscribe()
  }, [refreshGamification, resetGamification])

  const value = useMemo(() => ({
    ...gamification,
    xpHistory,
    loading,
    refreshing,
    error,
    awardXP,
    refreshGamification,
    levelProgress: gamification.progress,
    xpToNextLevel: LEVEL_SIZE - gamification.currentLevelXP,
  }), [
    gamification,
    xpHistory,
    loading,
    refreshing,
    error,
    awardXP,
    refreshGamification,
  ])

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  )
}

export function useGamification() {
  const context = useContext(GamificationContext)

  if (!context) {
    throw new Error(
      'useGamification harus digunakan di dalam GamificationProvider.'
    )
  }

  return context
}
