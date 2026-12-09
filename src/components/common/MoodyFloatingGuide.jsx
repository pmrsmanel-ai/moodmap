import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X, Sparkles } from 'lucide-react'

const PAGE_MOOD = [
  {
    match: (path) => path.startsWith('/login') || path.startsWith('/register') || path.startsWith('/forgot-password') || path.startsWith('/reset-password'),
    image: 'moody-happy.png',
    title: 'Senang bertemu lagi!',
    message: 'Pelan-pelan saja. Kamu bisa melanjutkan perjalananmu di sini.',
  },
  {
    match: (path) => path.startsWith('/about') || path.startsWith('/privacy'),
    image: 'moody-info.png',
    title: 'Kenali MOODMAP',
    message: 'Ruang belajar dan refleksi untuk membantu kamu memahami diri.',
  },
  {
    match: (path) => path.startsWith('/learn'),
    image: 'moody-learn.png',
    title: 'Waktunya belajar',
    message: 'Belajar sedikit demi sedikit juga merupakan kemajuan.',
  },
  {
    match: (path) => path.startsWith('/quest'),
    image: 'moody-quest.png',
    title: 'Siap menyelesaikan misi?',
    message: 'Kerjakan tantangan dengan santai. Tidak perlu membandingkan dirimu.',
  },
  {
    match: (path) => path.startsWith('/rest'),
    image: 'moody-rest.png',
    title: 'Tarik napas perlahan',
    message: 'Berikan dirimu waktu untuk beristirahat dan kembali tenang.',
  },
  {
    match: (path) => path.startsWith('/konsul'),
    image: 'moody-konsul.png',
    title: 'Kamu tidak sendiri',
    message: 'Mencari dukungan adalah hal yang baik. Kamu berhak didengarkan.',
  },
  {
    match: (path) => path.startsWith('/rewards'),
    image: 'moody-rewards.png',
    title: 'Rayakan progresmu!',
    message: 'Apresiasi setiap usaha kecil yang sudah kamu lakukan.',
  },
  {
    match: (path) => path.startsWith('/progress'),
    image: 'moody-think.png',
    title: 'Lihat perjalananmu',
    message: 'Perkembangan tidak selalu lurus. Yang penting, terus mencoba.',
  },
  {
    match: (path) => path.startsWith('/profile'),
    image: 'moody-calm.png',
    title: 'Ini ruang pribadimu',
    message: 'Pastikan informasi akunmu tetap sesuai dan aman.',
  },
]

const DEFAULT_MOOD = {
  image: 'moody-think.png',
  title: 'Aku menemanimu',
  message: 'Jelajahi MOODMAP sesuai kebutuhan dan kenyamananmu.',
}

export default function MoodyFloatingGuide() {
  const { pathname } = useLocation()
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    setDismissed(false)
  }, [pathname])

  // Landing dan Dashboard sudah memiliki karakter utama.
  // Hindari menampilkan karakter dua kali.
  if (pathname === '/dashboard') {
    return null
  }

  if (dismissed) return null

  const mood =
    PAGE_MOOD.find((item) => item.match(pathname)) || DEFAULT_MOOD

  const assetBase = `${import.meta.env.BASE_URL}assets/moody/`

  return (
    <aside
      className="fixed bottom-24 right-3 z-[60] flex max-w-[calc(100vw-1.5rem)] items-end gap-1.5 sm:bottom-5 sm:right-5 sm:gap-2"
      aria-label="Teman MOODY"
    >
      <div className="mb-1 w-[min(210px,calc(100vw-112px))] rounded-2xl border border-primary/15 bg-white/95 px-3 py-2.5 shadow-xl backdrop-blur sm:mb-2 sm:w-64 sm:px-4 sm:py-3">
        <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-ink sm:text-sm">
          <Sparkles size={14} className="shrink-0 text-primary" />
          <span className="min-w-0 flex-1">{mood.title}</span>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="shrink-0 rounded-full p-1 text-ink-muted transition hover:bg-background hover:text-ink"
            aria-label="Tutup MOODY"
          >
            <X size={14} />
          </button>
        </div>

        <p className="text-[11px] leading-relaxed text-ink-muted sm:text-xs">
          {mood.message}
        </p>
      </div>

      <img
        src={`${assetBase}${mood.image}`}
        alt="MOODY, teman refleksi MOODMAP"
        className="h-20 w-20 shrink-0 object-contain drop-shadow-lg sm:h-28 sm:w-28"
        loading="lazy"
        decoding="async"
      />
    </aside>
  )
}


