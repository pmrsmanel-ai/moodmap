
import { useMemo, useState } from 'react'
import { useGamification } from '../../contexts/GamificationContext'
import { Link, useParams } from 'react-router-dom'
import {
  BookOpen,
  Search,
  Heart,
  Brain,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Clock,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
  X,
  Play,
  ExternalLink,
  Video,
} from 'lucide-react'
import PageHero from './PageHero'

// ======================================================
// CATEGORIES
// ======================================================

const categories = [
  'Semua',
  'Emosi',
  'Kesehatan Mental',
  'Self Care',
  'Relasi Sosial',
]

// ======================================================
// VIDEO DATABASE
// videoId berasal dari referensi video yang ditemukan.
// ======================================================

const videoLibrary = {
  emotions: {
    id: 'StHporHcrbo',
    title: 'Mengelola Emosi',
    source: 'Ayo Sehat - Kementerian Kesehatan RI',
    description:
      'Materi edukasi untuk mengenali dan mengelola emosi.',
  },
  emotions2: {
    id: 'oW3qmUjFOYk',
    title: 'Belajar Mengenal Emosi',
    source: 'Referensi edukasi Kemendikdasmen',
    description:
      'Mengenali berbagai perasaan dan belajar mengelolanya.',
  },
  stress: {
    id: 'lx_A5qSKkPI',
    title: 'Saling Jaga Kesehatan Mental Remaja',
    source: 'CNN Indonesia',
    description:
      'Membahas tantangan kesehatan mental yang dihadapi remaja.',
  },
  stress2: {
    id: 'guRWBxkllAo',
    title: 'Teknik STOP',
    source: 'Referensi pembelajaran Kemendikdasmen',
    description:
      'Mengenal teknik sederhana untuk mengambil jeda dan mengelola respons.',
  },
  mentalHealth: {
    id: '9GCMey-QvaU',
    title: 'Edukasi Kesehatan Mental Remaja',
    source: 'Referensi pembelajaran Kemendikdasmen',
    description:
      'Referensi video untuk mengenal kesehatan mental pada remaja.',
  },
}

// ======================================================
// LEARNING MATERIALS
// ======================================================

const materials = [
  {
    id: 1,
    slug: 'mengenal-emosi',
    title: 'Mengenal dan Memahami Emosi',
    category: 'Emosi',
    duration: '5 menit',
    level: 'Pemula',
    icon: Heart,
    color: 'bg-pink-50 text-pink-500',

    description:
      'Belajar mengenali berbagai emosi dan memahami pesan di balik perasaanmu.',

    introduction:
      'Emosi adalah respons alami manusia terhadap pengalaman, situasi, dan lingkungan. Setiap emosi memiliki fungsi dan tidak ada emosi yang perlu dianggap sebagai sesuatu yang memalukan.',

    videos: [
      videoLibrary.emotions,
      videoLibrary.emotions2,
      videoLibrary.stress,
    ],

    sections: [
      {
        heading: 'Apa itu emosi?',
        body:
          'Emosi merupakan perasaan yang muncul sebagai respons terhadap sesuatu yang kita alami. Bahagia, sedih, takut, marah, dan kecewa adalah contoh emosi yang umum dialami manusia.',
      },
      {
        heading: 'Mengapa penting mengenali emosi?',
        body:
          'Dengan mengenali emosi, kita dapat memahami kebutuhan diri, mengomunikasikan perasaan dengan lebih baik, dan memilih respons yang lebih sehat ketika menghadapi situasi sulit.',
      },
      {
        heading: 'Cara mengenali emosi',
        body:
          'Berhenti sejenak dan tanyakan kepada diri sendiri: Apa yang sedang aku rasakan? Apa yang memicu perasaan ini? Apa yang aku butuhkan sekarang?',
      },
    ],

    tips: [
      'Berikan nama pada perasaan yang sedang muncul.',
      'Jangan menghakimi diri sendiri karena memiliki emosi tertentu.',
      'Tuliskan perasaanmu dalam jurnal harian.',
    ],

    summary:
      'Mengenali emosi adalah langkah awal untuk memahami diri sendiri dan membangun kesehatan emosional.',
  },

  {
    id: 2,
    slug: 'memahami-stres',
    title: 'Memahami Stres pada Remaja',
    category: 'Kesehatan Mental',
    duration: '7 menit',
    level: 'Pemula',
    icon: Brain,
    color: 'bg-orange-50 text-orange-500',

    description:
      'Kenali penyebab stres dan cara mengelolanya dalam kehidupan sehari-hari.',

    introduction:
      'Stres merupakan respons tubuh dan pikiran ketika menghadapi tekanan atau tuntutan. Stres dapat muncul dalam kehidupan sekolah, keluarga, pertemanan, maupun lingkungan sosial.',

    videos: [
      videoLibrary.stress,
      videoLibrary.stress2,
      videoLibrary.mentalHealth,
    ],

    sections: [
      {
        heading: 'Apa penyebab stres?',
        body:
          'Tugas sekolah, ujian, konflik pertemanan, ekspektasi keluarga, dan perubahan kehidupan dapat menjadi sumber tekanan bagi remaja.',
      },
      {
        heading: 'Mengenali tanda stres',
        body:
          'Stres dapat memengaruhi pikiran, emosi, perilaku, dan kondisi fisik. Contohnya sulit berkonsentrasi, mudah merasa lelah, perubahan pola tidur, atau merasa kewalahan.',
      },
      {
        heading: 'Mengelola stres',
        body:
          'Cobalah membagi tugas menjadi bagian kecil, menjaga rutinitas tidur, beristirahat, melakukan aktivitas menyenangkan, dan berbicara dengan orang yang dipercaya.',
      },
    ],

    tips: [
      'Buat daftar prioritas kegiatan.',
      'Ambil jeda ketika merasa kewalahan.',
      'Mintalah bantuan ketika tekanan terasa sulit dihadapi sendiri.',
    ],

    summary:
      'Stres adalah bagian dari kehidupan. Mengenali pemicunya membantu kita menemukan cara mengelolanya secara sehat.',
  },

  {
    id: 3,
    slug: 'self-awareness',
    title: 'Mengenal Diri Sendiri',
    category: 'Self Care',
    duration: '6 menit',
    level: 'Pemula',
    icon: Sparkles,
    color: 'bg-violet-50 text-violet-500',

    description:
      'Bangun kesadaran diri dengan memahami kekuatan, kebutuhan, dan batasan pribadi.',

    introduction:
      'Self-awareness atau kesadaran diri adalah kemampuan memahami pikiran, perasaan, nilai, dan perilaku diri sendiri.',

    videos: [
      videoLibrary.emotions2,
      videoLibrary.emotions,
      videoLibrary.mentalHealth,
    ],

    sections: [
      {
        heading: 'Mengapa mengenal diri itu penting?',
        body:
          'Kesadaran diri membantu kita memahami apa yang membuat nyaman, apa yang menjadi tantangan, serta bagaimana kita merespons berbagai situasi.',
      },
      {
        heading: 'Memahami kekuatan dan batasan',
        body:
          'Setiap orang mempunyai kelebihan dan keterbatasan. Memahaminya membantu kita membangun harapan yang realistis dan menghargai proses perkembangan diri.',
      },
      {
        heading: 'Melatih kesadaran diri',
        body:
          'Luangkan waktu untuk refleksi, menulis jurnal, memperhatikan respons emosional, dan menerima masukan yang membangun.',
      },
    ],

    tips: [
      'Tuliskan tiga hal yang kamu syukuri.',
      'Kenali aktivitas yang membuatmu merasa nyaman.',
      'Hargai kemajuan kecil yang sudah kamu capai.',
    ],

    summary:
      'Mengenal diri merupakan perjalanan berkelanjutan untuk memahami dan menghargai diri sendiri.',
  },

  {
    id: 4,
    slug: 'self-care',
    title: 'Pentingnya Self Care',
    category: 'Self Care',
    duration: '5 menit',
    level: 'Pemula',
    icon: Heart,
    color: 'bg-rose-50 text-rose-500',

    description:
      'Pelajari cara merawat kesehatan fisik, emosional, dan sosial.',

    introduction:
      'Self care adalah aktivitas yang dilakukan untuk menjaga kesejahteraan fisik, emosional, dan sosial.',

    videos: [
      videoLibrary.stress,
      videoLibrary.stress2,
      videoLibrary.mentalHealth,
    ],

    sections: [
      {
        heading: 'Self care bukan egois',
        body:
          'Merawat diri bukan berarti mengabaikan orang lain. Kita membutuhkan waktu dan perhatian untuk menjaga kesejahteraan diri.',
      },
      {
        heading: 'Bentuk self care',
        body:
          'Self care dapat berupa tidur cukup, makan teratur, bergerak aktif, beristirahat, melakukan hobi, dan menjaga hubungan sosial yang sehat.',
      },
      {
        heading: 'Mulai dari langkah kecil',
        body:
          'Kamu tidak perlu melakukan perubahan besar sekaligus. Pilih satu kebiasaan sederhana dan lakukan secara konsisten.',
      },
    ],

    tips: [
      'Luangkan waktu untuk beristirahat.',
      'Jaga pola tidur dan aktivitas fisik.',
      'Lakukan kegiatan yang kamu sukai.',
    ],

    summary:
      'Merawat diri merupakan bagian penting dalam menjaga kesejahteraan dan keseimbangan hidup.',
  },

  {
    id: 5,
    slug: 'hubungan-sehat',
    title: 'Membangun Hubungan yang Sehat',
    category: 'Relasi Sosial',
    duration: '8 menit',
    level: 'Menengah',
    icon: Heart,
    color: 'bg-blue-50 text-blue-500',

    description:
      'Mengenal komunikasi sehat, empati, dan batasan dalam pertemanan.',

    introduction:
      'Hubungan sosial yang sehat dibangun melalui rasa saling menghargai, kepercayaan, komunikasi, dan batasan yang jelas.',

    videos: [
      videoLibrary.stress,
      videoLibrary.emotions,
      videoLibrary.mentalHealth,
    ],

    sections: [
      {
        heading: 'Komunikasi yang sehat',
        body:
          'Sampaikan pendapat dan perasaan dengan jujur tanpa merendahkan orang lain. Dengarkan juga sudut pandang orang lain.',
      },
      {
        heading: 'Menghargai batasan',
        body:
          'Setiap orang memiliki hak untuk menyampaikan batasan pribadi. Menghormati batasan merupakan bagian penting dari hubungan yang sehat.',
      },
      {
        heading: 'Menjadi teman yang suportif',
        body:
          'Berikan perhatian, dengarkan tanpa menghakimi, dan tawarkan dukungan tanpa memaksakan solusi.',
      },
    ],

    tips: [
      'Belajar mendengarkan secara aktif.',
      'Hargai perbedaan pendapat.',
      'Berani menyampaikan batasan pribadi.',
    ],

    summary:
      'Hubungan yang sehat tumbuh melalui komunikasi, empati, dan rasa saling menghargai.',
  },

  {
    id: 6,
    slug: 'mencari-bantuan',
    title: 'Berani Mencari Bantuan',
    category: 'Kesehatan Mental',
    duration: '6 menit',
    level: 'Pemula',
    icon: ShieldCheck,
    color: 'bg-emerald-50 text-emerald-600',

    description:
      'Memahami kapan dan bagaimana meminta dukungan dari orang lain.',

    introduction:
      'Meminta bantuan bukan tanda kelemahan. Setiap orang dapat membutuhkan dukungan ketika menghadapi situasi yang sulit.',

    videos: [
      videoLibrary.stress,
      videoLibrary.mentalHealth,
      videoLibrary.stress2,
    ],

    sections: [
      {
        heading: 'Kapan perlu mencari bantuan?',
        body:
          'Ketika perasaan atau masalah mulai mengganggu aktivitas sehari-hari, hubungan sosial, pembelajaran, atau kesejahteraan diri, mencari dukungan dapat menjadi langkah yang baik.',
      },
      {
        heading: 'Kepada siapa meminta bantuan?',
        body:
          'Kamu dapat memulai dengan orang dewasa yang dipercaya, orang tua, guru BK, konselor sekolah, atau tenaga profesional kesehatan mental.',
      },
      {
        heading: 'Tidak harus menghadapi semuanya sendiri',
        body:
          'Berbagi cerita dapat membantu kita memperoleh perspektif dan dukungan. Pilih orang yang aman, dapat dipercaya, dan menghargai privasi.',
      },
    ],

    tips: [
      'Mulai dengan menceritakan apa yang kamu rasakan.',
      'Pilih orang yang kamu percaya.',
      'Jangan ragu mencari bantuan profesional jika diperlukan.',
    ],

    summary:
      'Meminta bantuan adalah bentuk kepedulian terhadap diri sendiri, bukan kelemahan.',
  },
]

// ======================================================
// YOUTUBE PLAYER
// ======================================================

function YouTubePlayer({ material, activeVideo, onSelectVideo }) {
  if (!material.videos?.length) return null

  return (
    <section className="overflow-hidden rounded-card border border-border bg-white shadow-soft">

      {/* PLAYER HEADER */}
      <div className="flex items-center justify-between gap-3 border-b border-border p-4 sm:p-5">

        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
            <Video size={23} />
          </div>

          <div className="min-w-0">
            <h2 className="font-display font-bold text-ink">
              Video Pembelajaran
            </h2>
            <p className="text-xs text-ink-muted">
              Belajar melalui video edukasi
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-primary-soft px-3 py-1.5 text-[10px] font-bold text-primary">
          MOODY VIDEO
        </span>

      </div>

      {/* YOUTUBE EMBED */}
      {activeVideo && (
        <>
          <div className="relative aspect-video w-full overflow-hidden bg-black">

            <iframe
              key={activeVideo.id}
              src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?rel=0`}
              title={activeVideo.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />

          </div>

          {/* VIDEO INFORMATION */}
          <div className="space-y-2 p-4 sm:p-5">

            <h3 className="font-display font-bold leading-snug text-ink">
              {activeVideo.title}
            </h3>

            <p className="text-xs text-ink-muted">
              Sumber: {activeVideo.source}
            </p>

            <p className="text-sm leading-relaxed text-ink-secondary">
              {activeVideo.description}
            </p>

            <a
              href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pt-2 text-xs font-bold text-primary hover:underline"
            >
              Buka di YouTube
              <ExternalLink size={14} />
            </a>

          </div>
        </>
      )}

      {/* RELATED VIDEOS */}
      <div className="border-t border-border p-4 sm:p-5">

        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-ink">
              Video Terkait
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              Pilih video untuk melanjutkan pembelajaran
            </p>
          </div>

          <Video size={20} className="text-primary" />
        </div>

        <div className="flex snap-x gap-3 overflow-x-auto pb-2">

          {material.videos.map((video) => {
            const isActive = activeVideo.id === video.id

            return (
              <button
                key={video.id}
                type="button"
                onClick={() => onSelectVideo(video.id)}
                aria-pressed={isActive}
                className={`w-56 shrink-0 snap-start overflow-hidden rounded-xl border text-left transition ${
                  isActive
                    ? 'border-primary bg-primary-soft ring-1 ring-primary/20'
                    : 'border-border bg-white hover:border-primary'
                }`}
              >

                {/* THUMBNAIL */}
                <div className="relative aspect-video bg-gray-100">

                  <img
                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                    alt={`Thumbnail ${video.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/35">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-primary shadow-lg">
                      {isActive ? (
                        <CheckCircle2 size={21} />
                      ) : (
                        <Play size={21} fill="currentColor" />
                      )}
                    </div>
                  </div>

                </div>

                {/* VIDEO TITLE */}
                <div className="space-y-1 p-3">

                  <p className="line-clamp-2 text-xs font-bold leading-relaxed text-ink">
                    {video.title}
                  </p>

                  <p className="line-clamp-1 text-[10px] text-ink-muted">
                    {video.source}
                  </p>

                  {isActive && (
                    <span className="inline-block pt-1 text-[10px] font-bold text-primary">
                      Sedang diputar
                    </span>
                  )}

                </div>

              </button>
            )
          })}

        </div>
      </div>

      {/* INFORMATION */}
      <div className="flex items-start gap-2 border-t border-border bg-background p-3">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-primary" />
        <p className="text-[11px] leading-relaxed text-ink-muted">
          Video merupakan materi pendukung edukasi. Konten video berasal
          dari YouTube dan mengikuti kebijakan serta ketersediaan
          masing-masing pemilik video.
        </p>
      </div>

    </section>
  )
}

// ======================================================
// MAIN LEARN PAGE
// ======================================================

export default function LearnPage() {
  const { slug } = useParams()
  const {
    awardXP: awardGamificationXP,
    xpHistory,
    refreshGamification,
  } = useGamification()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Semua')

  // Menyimpan video yang dipilih berdasarkan slug materi.
  // Dengan demikian, pilihan video setiap materi tidak tertukar.
  const [selectedVideos, setSelectedVideos] = useState({})
  const [claimingSlug, setClaimingSlug] = useState(null)
  const [claimedMaterials, setClaimedMaterials] = useState({})
  const [claimMessages, setClaimMessages] = useState({})

  // Pulihkan status selesai dari riwayat XP Supabase.
  // Dengan begitu, status tombol tetap benar setelah refresh atau navigasi ulang.
  const isMaterialClaimed = (materialSlug) => {
    const existsInHistory = (xpHistory || []).some((item) => {
      if (item.activity_type !== 'learn') return false

      const activityKey = String(item.activity_key || '')
      return (
        activityKey === materialSlug ||
        activityKey.endsWith(`:${materialSlug}`)
      )
    })

    return Boolean(claimedMaterials[materialSlug] || existsInHistory)
  }

  const handleCompleteMaterial = async (currentMaterial) => {
    if (!currentMaterial || claimingSlug) return

    setClaimingSlug(currentMaterial.slug)
    setClaimMessages((previous) => ({
      ...previous,
      [currentMaterial.slug]: '',
    }))

    try {
      // XP ditentukan dan divalidasi oleh RPC di Supabase.
      // Satu materi hanya dapat memberikan XP satu kali per akun.
      const result = await awardGamificationXP(
        'learn',
        currentMaterial.slug
      )

      if (
        result?.already_claimed === true ||
        result?.data?.already_claimed === true
      ) {
        setClaimedMaterials((previous) => ({
          ...previous,
          [currentMaterial.slug]: true,
        }))
        setClaimMessages((previous) => ({
          ...previous,
          [currentMaterial.slug]:
            'Materi ini sudah pernah diselesaikan. XP tidak diberikan dua kali.',
        }))
        await refreshGamification?.()
        return
      }

      if (result?.success === false) {
        throw new Error('Reward belum berhasil disimpan. Silakan coba lagi.')
      }

      setClaimedMaterials((previous) => ({
        ...previous,
        [currentMaterial.slug]: true,
      }))
      setClaimMessages((previous) => ({
        ...previous,
        [currentMaterial.slug]:
          `Selamat! Kamu mendapatkan ${result?.xp_awarded ?? result?.data?.xp_awarded ?? 20} XP dari materi ini.`,
      }))

      // Sinkronkan riwayat dari server agar status selesai persisten.
      await refreshGamification?.()
    } catch (error) {
      console.error('[MOODMAP] Gagal mengklaim XP MOODY Learn:', error)
      setClaimMessages((previous) => ({
        ...previous,
        [currentMaterial.slug]:
          error?.message || 'Reward belum berhasil disimpan. Silakan coba lagi.',
      }))
    } finally {
      setClaimingSlug(null)
    }
  }

  const material = materials.find((item) => item.slug === slug)

  const activeVideo = material
    ? material.videos.find(
        (video) => video.id === selectedVideos[material.slug]
      ) || material.videos[0]
    : null

  const handleSelectVideo = (videoId) => {
    if (!material) return

    setSelectedVideos((previous) => ({
      ...previous,
      [material.slug]: videoId,
    }))
  }

  // FILTER MATERIAL
  const filteredMaterials = useMemo(() => {
    return materials.filter((item) => {
      const matchesCategory =
        category === 'Semua' || item.category === category

      const query = search.trim().toLowerCase()

      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [category, search])

  // ====================================================
  // MATERIAL DETAIL
  // ====================================================

  if (slug) {
    if (!material) {
      return (
        <div className="py-16 text-center">

          <BookOpen
            size={40}
            className="mx-auto text-primary"
          />

          <h2 className="mt-4 font-bold text-ink">
            Materi tidak ditemukan
          </h2>

          <p className="mt-2 text-sm text-ink-muted">
            Materi yang kamu cari belum tersedia.
          </p>

          <Link
            to="/learn"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-primary"
          >
            <ArrowLeft size={17} />
            Kembali ke MOODY Learn
          </Link>

        </div>
      )
    }

    const Icon = material.icon

    return (
      <article className="mx-auto w-full max-w-3xl space-y-4 pb-6 sm:space-y-6 sm:pb-10">

        {/* BACK BUTTON */}
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft size={18} />
          Kembali ke materi
        </Link>

        {/* MATERIAL HERO */}
        <div className="relative overflow-hidden rounded-2xl bg-primary p-4 text-white sm:rounded-card sm:p-9">

          <div className="relative z-10">

            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl">
              <Icon size={28} />
            </div>

            <span className="text-xs font-semibold text-white/80">
              {material.category}
            </span>

            <h1 className="mt-2 font-display text-xl font-bold leading-tight sm:mt-3 sm:text-3xl">
              {material.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-white/85">
              {material.introduction}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-white/80">

              <span className="flex items-center gap-1">
                <Clock size={15} />
                {material.duration}
              </span>

              <span className="rounded-full bg-white/15 px-3 py-1">
                {material.level}
              </span>

              <span className="flex items-center gap-1">
                <Video size={15} />
                {material.videos.length} video edukasi
              </span>

            </div>

          </div>

          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-16 h-40 w-40 rounded-full bg-white/10" />

        </div>

        {/* YOUTUBE PLAYER */}
        <YouTubePlayer
          material={material}
          activeVideo={activeVideo}
          onSelectVideo={handleSelectVideo}
        />

        {/* LEARNING CONTENT */}
        <div className="space-y-4 rounded-2xl border border-border bg-white p-4 sm:space-y-5 sm:rounded-card sm:p-8">

          <div className="flex items-center gap-2 border-b border-border pb-4">
            <BookOpen size={21} className="text-primary" />
            <h2 className="font-display font-bold text-ink">
              Materi Pembelajaran
            </h2>
          </div>

          {material.sections.map((section, index) => (
            <section key={section.heading}>

              <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-lg">
                {index + 1}. {section.heading}
              </h3>

              <p className="mt-2 text-sm leading-7 text-ink-secondary">
                {section.body}
              </p>

            </section>
          ))}

        </div>

        {/* PRACTICAL TIPS */}
        <div className="rounded-2xl border border-primary/10 bg-primary-soft p-4 sm:rounded-card sm:p-7">

          <div className="flex items-center gap-2 text-primary">
            <Lightbulb size={21} />

            <h2 className="font-display font-bold">
              Tips Praktis
            </h2>
          </div>

          <ul className="mt-4 space-y-3">

            {material.tips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-3 text-sm text-ink"
              >

                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-primary"
                />

                <span>{tip}</span>

              </li>
            ))}

          </ul>

        </div>

        {/* SUMMARY */}
        <div className="rounded-2xl border border-border bg-white p-4 sm:rounded-card sm:p-5">

          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-primary" />

            <h2 className="font-display font-bold text-ink">
              Kesimpulan
            </h2>
          </div>

          <p className="mt-2 text-sm leading-7 text-ink-secondary">
            {material.summary}
          </p>

        </div>

        {/* COMPLETE MATERIAL & CLAIM XP */}
        <section className="rounded-2xl border border-primary/15 bg-white p-4 shadow-soft sm:rounded-card sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-primary" />
                <h2 className="font-display font-bold text-ink">
                  Selesaikan Materi
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Tandai materi ini selesai untuk mengklaim reward pembelajaran.
              </p>
              <p className="mt-2 text-sm font-bold text-primary">
                Reward: +20 XP
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleCompleteMaterial(material)}
              disabled={claimingSlug === material.slug || isMaterialClaimed(material.slug)}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {claimingSlug === material.slug ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Memproses...
                </>
              ) : isMaterialClaimed(material.slug) ? (
                <>
                  <CheckCircle2 size={17} />
                  Materi Selesai
                </>
              ) : (
                <>
                  <CheckCircle2 size={17} />
                  Tandai Selesai
                </>
              )}
            </button>
          </div>

          {claimMessages[material.slug] && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-4 rounded-xl px-4 py-3 text-sm ${
                isMaterialClaimed(material.slug)
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              {claimMessages[material.slug]}
            </p>
          )}
        </section>

        {/* NEXT MATERIAL */}
        <div className="rounded-card bg-background p-5 text-center">

          <Sparkles
            className="mx-auto text-primary"
            size={25}
          />

          <p className="mt-3 font-semibold text-ink">
            Satu langkah kecil untuk mengenal dirimu lebih baik.
          </p>

          <Link
            to="/learn"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-primary"
          >
            Pelajari materi lainnya
            <ArrowRight size={17} />
          </Link>

        </div>

      </article>
    )
  }

  // ====================================================
  // MATERIAL LIST
  // ====================================================

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 pb-5 sm:space-y-7 sm:pb-8">

      <PageHero
        eyebrow="MOODY Learn"
        title="Kenali Dirimu, Pahami Emosimu"
        description="Temukan pengetahuan dan wawasan untuk memahami kesehatan mental serta membangun kebiasaan positif."
        image="moody-learn.png"
        meta={
          <>
            <span className="inline-flex items-center gap-2">
              <BookOpen size={15} />
              {materials.length} materi pembelajaran
            </span>
            <span className="inline-flex items-center gap-2">
              <Video size={15} />
              Video edukasi tersedia
            </span>
          </>
        }
      />

      {/* SEARCH */}
      <section>

        <div className="mb-4">

          <h2 className="font-display text-lg font-bold text-ink">
            Jelajahi Materi
          </h2>

          <p className="mt-1 text-sm text-ink-muted">
            Pilih topik yang ingin kamu pelajari.
          </p>

        </div>

        <div className="relative">

          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
            size={19}
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari materi pembelajaran..."
            className="w-full rounded-xl border border-border bg-white py-3 pl-11 pr-10 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 sm:py-3.5"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted hover:text-primary"
              aria-label="Hapus pencarian"
            >
              <X size={18} />
            </button>
          )}

        </div>

      </section>

      {/* CATEGORIES */}
      <section>

        <div className="mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Kategori Materi
          </h3>
        </div>

        <div className="flex snap-x gap-2 overflow-x-auto overscroll-x-contain pb-2">

          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`shrink-0 snap-start rounded-full px-3.5 py-2 text-[11px] font-semibold transition sm:px-4 sm:text-xs ${
                category === item
                  ? 'bg-primary text-white shadow-elevated'
                  : 'border border-border bg-white text-ink-secondary hover:border-primary hover:text-primary'
              }`}
            >
              {item}
            </button>
          ))}

        </div>

      </section>

      {/* MATERIAL CARDS */}
      <section>

        <div className="mb-4 flex items-center justify-between">

          <h2 className="font-display font-bold text-ink">
            Materi Pembelajaran
          </h2>

          <span className="text-xs text-ink-muted">
            {filteredMaterials.length} materi
          </span>

        </div>

        {filteredMaterials.length === 0 ? (

          <div className="rounded-card border border-border bg-white p-10 text-center">

            <Search
              className="mx-auto text-ink-muted"
              size={32}
            />

            <p className="mt-3 font-semibold text-ink">
              Materi tidak ditemukan
            </p>

            <p className="mt-1 text-sm text-ink-muted">
              Coba kata kunci atau kategori lainnya.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setCategory('Semua')
              }}
              className="mt-4 text-sm font-bold text-primary"
            >
              Reset pencarian
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">

            {filteredMaterials.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.id}
                  to={`/learn/${item.slug}`}
                  className="group min-w-0 rounded-2xl border border-border bg-white p-4 shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-card sm:rounded-card sm:p-5"
                >

                  <div className="flex items-start justify-between">

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon size={23} />
                    </div>

                    <span className="rounded-full bg-background px-3 py-1 text-[10px] font-semibold text-ink-muted">
                      {item.level}
                    </span>

                  </div>

                  <p className="mt-4 text-[11px] font-semibold text-primary sm:mt-5 sm:text-xs">
                    {item.category}
                  </p>

                  <h3 className="mt-1.5 font-display text-sm font-bold leading-snug text-ink transition group-hover:text-primary sm:mt-2 sm:text-base">
                    {item.title}
                  </h3>

                  <p className="mt-2 min-h-10 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center gap-3">

                    <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                      <Clock size={14} />
                      {item.duration}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                      <Video size={14} />
                      {item.videos.length} video
                    </span>

                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">

                    <span className="text-xs text-ink-muted">
                      Materi edukasi
                    </span>

                    <span className="flex items-center gap-1 text-xs font-bold text-primary">
                      Pelajari
                      <ArrowRight size={15} />
                    </span>

                  </div>

                </Link>
              )
            })}

          </div>

        )}

      </section>

      {/* SAFE LEARNING */}
      <section className="rounded-2xl border border-primary/10 bg-primary-soft p-4 sm:rounded-card sm:p-5">

        <div className="flex items-start gap-3">

          <ShieldCheck
            className="shrink-0 text-primary"
            size={23}
          />

          <div>

            <h3 className="font-bold text-ink">
              Ruang Belajar yang Aman
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
              Materi MOODY Learn bertujuan memberikan edukasi dan
              meningkatkan kesadaran diri, bukan untuk mendiagnosis
              kondisi kesehatan mental. Jika membutuhkan bantuan,
              hubungi orang yang dipercaya atau tenaga profesional.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}
