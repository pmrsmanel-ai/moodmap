
import {
  Sparkles,
  Trophy,
  ArrowUpRight,
  Star,
} from 'lucide-react'

import { useGamification } from '../../contexts/GamificationContext'
import './xp-progress-card.css'

export default function XPProgressCard() {
  const {
    totalXP,
    level,
    currentLevelXP,
    levelProgress,
    xpToNextLevel,
    loading,
    error,
    refreshGamification,
  } = useGamification()

  const safeProgress = Math.min(
    100,
    Math.max(0, Number(levelProgress) || 0)
  )

  if (loading) {
    return (
      <section
        className="xp-card xp-card-loading"
        aria-live="polite"
      >
        <div className="xp-card-skeleton">
          <div className="xp-skeleton-heading" />
          <div className="xp-skeleton-number" />
          <div className="xp-skeleton-track" />
        </div>
        <p>Memuat perjalananmu...</p>
      </section>
    )
  }

  if (error) {
    return (
      <section className="xp-card xp-card-error">
        <div className="xp-error-icon">
          <Sparkles size={22} />
        </div>

        <p>Progres belum dapat dimuat.</p>

        <button
          type="button"
          onClick={refreshGamification}
        >
          Coba lagi
        </button>
      </section>
    )
  }

  return (
    <section className="xp-card">

      {/* HEADER */}
      <div className="xp-card-header">
        <div className="xp-card-heading">
          <span className="xp-card-icon">
            <Sparkles size={20} />
          </span>

          <div className="xp-card-title">
            <span className="xp-card-eyebrow">
              YOUR JOURNEY
            </span>

            <h3>Perjalanan kecilmu</h3>
          </div>
        </div>

        <div className="xp-level-badge">
          <Trophy size={15} />
          <span>Level {level}</span>
        </div>
      </div>

      {/* TOTAL XP */}
      <div className="xp-total">
        <div>
          <strong>
            {(Number(totalXP) || 0).toLocaleString('id-ID')}
          </strong>

          <span>XP terkumpul</span>
        </div>

        <div className="xp-total-star">
          <Star size={25} />
        </div>
      </div>

      {/* LEVEL PROGRESS */}
      <div className="xp-progress-info">
        <span>Menuju Level {Number(level || 0) + 1}</span>

        <strong>
          {Number(currentLevelXP) || 0} / 200 XP
        </strong>
      </div>

      <div
        className="xp-progress-track"
        role="progressbar"
        aria-label="Progres menuju level berikutnya"
        aria-valuenow={Math.round(safeProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="xp-progress-fill"
          style={{
            width: `${safeProgress}%`,
          }}
        />
      </div>

      {/* FOOTER */}
      <div className="xp-card-footer">
        <span className="xp-next-level">
          {Number(xpToNextLevel) || 0} XP menuju level berikutnya
        </span>

        <span className="xp-card-motivation">
          Terus bertumbuh
          <ArrowUpRight size={14} />
        </span>
      </div>

    </section>
  )
}
