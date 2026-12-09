
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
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

const INITIAL_GAMIFICATION = {
  totalXP: 0,
  level: 1,
  currentLevelXP: 0,
  nextLevelXP: LEVEL_SIZE,
  progress: 0,
}

export function GamificationProvider({ children }) {
  const [gamification, setGamification] = useState(
    INITIAL_GAMIFICATION
  )

  const [xpHistory, setXPHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)

  // Mencegah hasil request lama menimpa data terbaru.
  const requestIdRef = useRef(0)

  // Menyimpan user yang sedang aktif.
  const activeUserIdRef = useRef(null)

  const resetGamification = useCallback(() => {
    setGamification(INITIAL_GAMIFICATION)
    setXPHistory([])
    setError(null)
  }, [])

  const refreshGamification = useCallback(async () => {
    if (!supabase) {
      resetGamification()
      setError('Supabase belum dikonfigurasi.')
      setLoading(false)
      setRefreshing(false)
      return null
    }

    const currentRequestId = ++requestIdRef.current

    setRefreshing(true)
    setError(null)

    try {
      // Periksa sesi terlebih dahulu.
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession()

      if (sessionError) {
        throw sessionError
      }

      // Pengguna belum login.
      if (!session?.user) {
        activeUserIdRef.current = null
        resetGamification()
        return null
      }

      const userId = session.user.id

      // Pastikan request ini masih request terbaru.
      if (currentRequestId !== requestIdRef.current) {
        return null
      }

      activeUserIdRef.current = userId

      // Ambil data XP hanya jika sesi tersedia.
      const [summary, history] = await Promise.all([
        getGamificationData(),
        getXPHistory(100),
      ])

      // Periksa apakah request sudah kedaluwarsa.
      if (currentRequestId !== requestIdRef.current) {
        return null
      }

      // Pastikan pengguna belum berganti akun.
      if (activeUserIdRef.current !== userId) {
        return null
      }

      setGamification(summary)
      setXPHistory(history)

      return summary
    } catch (err) {
      // Abaikan hasil dari request yang sudah tidak berlaku.
      if (currentRequestId !== requestIdRef.current) {
        return null
      }

      console.error(
        '[MOODMAP] Gamification error:',
        err
      )

      setError(
        err?.message || 'Gagal memuat data XP.'
      )

      return null
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false)
        setRefreshing(false)
      }
    }
  }, [resetGamification])

  const awardXP = useCallback(
    async (source, reference = null) => {
      if (!supabase) {
        throw new Error('Supabase belum dikonfigurasi.')
      }

      // Pastikan pengguna masih memiliki sesi login.
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession()

      if (sessionError) {
        throw sessionError
      }

      if (!session?.user) {
        throw new Error(
          'Sesi login tidak ditemukan. Silakan login kembali.'
        )
      }

      try {
        // Berikan XP melalui service dan RPC yang sudah ada.
        const result = await awardXPService(
          source,
          reference
        )

        // Muat ulang data dari database.
        await refreshGamification()

        return result
      } catch (err) {
        console.error(
          '[MOODMAP] Gagal memberikan XP:',
          err
        )

        throw err
      }
    },
    [refreshGamification]
  )

  useEffect(() => {
    if (!supabase) {
      resetGamification()
      setError('Supabase belum dikonfigurasi.')
      setLoading(false)
      setRefreshing(false)
      return
    }

    let mounted = true

    // Muat data awal setelah provider aktif.
    refreshGamification()

    // Dengarkan perubahan status autentikasi.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!mounted) return

        // Jika logout, reset seluruh data XP.
        if (event === 'SIGNED_OUT' || !session?.user) {
          requestIdRef.current += 1
          activeUserIdRef.current = null

          resetGamification()
          setLoading(false)
          setRefreshing(false)

          return
        }

        // Jika login atau sesi berubah, muat ulang.
        // Ditunda agar tidak menjalankan query Supabase
        // langsung di dalam callback auth.
        Promise.resolve().then(() => {
          if (mounted) {
            refreshGamification()
          }
        })
      }
    )

    return () => {
      mounted = false

      // Batalkan validitas request yang masih berjalan.
      requestIdRef.current += 1

      subscription.unsubscribe()
    }
  }, [refreshGamification, resetGamification])

  const value = useMemo(() => {
    return {
      ...gamification,

      xpHistory,

      loading,
      refreshing,
      error,

      awardXP,
      refreshGamification,

      levelProgress: gamification.progress,

      xpToNextLevel: Math.max(
        0,
        LEVEL_SIZE - gamification.currentLevelXP
      ),
    }
  }, [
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
