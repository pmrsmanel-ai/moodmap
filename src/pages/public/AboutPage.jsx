
import {
  Heart,
  Brain,
  BookOpen,
  Target,
  HeartHandshake,
  Users,
  Sparkles,
  ShieldCheck,
  Compass,
  GraduationCap,
  Trophy,
  Wind,
} from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: 'MOODY Learn',
    description:
      'Ruang belajar interaktif untuk mengenali emosi, memahami stres, membangun kesadaran diri, dan mempelajari kesehatan mental.',
  },
  {
    icon: Target,
    title: 'MOODY Quest',
    description:
      'Aktivitas dan tantangan reflektif untuk membantu membangun kebiasaan positif dalam kehidupan sehari-hari.',
  },
  {
    icon: Wind,
    title: 'MOODY Rest',
    description:
      'Ruang untuk beristirahat sejenak melalui latihan relaksasi, pernapasan, dan aktivitas perawatan diri.',
  },
  {
    icon: HeartHandshake,
    title: 'MOODY Konsul',
    description:
      'Informasi dan pengenalan akses dukungan profesional serta orang-orang yang dapat dipercaya.',
  },
  {
    icon: Trophy,
    title: 'Progress & Rewards',
    description:
      'Pantau perkembangan aktivitas dan raih pencapaian sebagai bentuk apresiasi atas langkah positifmu.',
  },
]

const values = [
  {
    icon: Heart,
    title: 'Peduli',
    description:
      'Menghargai setiap perasaan dan pengalaman tanpa menghakimi.',
  },
  {
    icon: Brain,
    title: 'Mengenal Diri',
    description:
      'Mendorong remaja untuk memahami emosi dan kebutuhan dirinya.',
  },
  {
    icon: ShieldCheck,
    title: 'Aman dan Bertanggung Jawab',
    description:
      'Mengutamakan edukasi, privasi, dan penggunaan teknologi secara bijak.',
  },
  {
    icon: Users,
    title: 'Bertumbuh Bersama',
    description:
      'Mendorong kebiasaan positif dan keberanian mencari dukungan.',
  },
]

const purposes = [
  {
    icon: Brain,
    title: 'Kesadaran Diri',
    description:
      'Membantu remaja mengenali emosi, pikiran, dan pengalaman dirinya.',
  },
  {
    icon: GraduationCap,
    title: 'Edukasi Mental',
    description:
      'Menyediakan informasi kesehatan mental dengan bahasa yang mudah dipahami.',
  },
  {
    icon: Heart,
    title: 'Kebiasaan Positif',
    description:
      'Mendorong aktivitas sederhana untuk merawat diri dan kesejahteraan.',
  },
  {
    icon: Compass,
    title: 'Refleksi Diri',
    description:
      'Menyediakan ruang untuk mengevaluasi pengalaman dan perkembangan pribadi.',
  },
  {
    icon: Users,
    title: 'Dukungan',
    description:
      'Mengenalkan pentingnya mencari bantuan dari orang tepercaya dan tenaga profesional.',
  },
  {
    icon: Sparkles,
    title: 'Motivasi',
    description:
      'Menghadirkan pengalaman belajar yang menyenangkan melalui gamifikasi.',
  },
]

function SectionLabel({ children }) {
  return (
    <span className="text-[10px] font-bold tracking-widest text-primary sm:text-xs">
      {children}
    </span>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* HERO */}
      <section className="px-4 py-10 sm:px-5 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-7 sm:gap-10 lg:grid-cols-2">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-[10px] font-semibold text-primary sm:px-4 sm:py-2 sm:text-xs">
              <Sparkles size={14} />
              ABOUT MOODMAP
            </span>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink sm:mt-6 sm:text-5xl">
              Mengenal Diri,
              <span className="block text-primary">
                Memahami Emosi,
              </span>
              <span className="block">Bertumbuh Bersama.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:mt-6 sm:text-lg">
              MOODMAP merupakan platform edukasi dan pengembangan
              kesadaran diri yang dirancang untuk menemani remaja
              memahami emosi, belajar tentang kesehatan mental,
              dan membangun kebiasaan positif.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">
              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-primary shadow-soft sm:px-4 sm:py-2 sm:text-xs">
                Mental Wellness Education
              </span>
              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-primary shadow-soft sm:px-4 sm:py-2 sm:text-xs">
                Self-Awareness
              </span>
              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-primary shadow-soft sm:px-4 sm:py-2 sm:text-xs">
                Positive Habits
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary-soft via-white to-secondary-soft p-5 sm:rounded-[32px] sm:p-12">
            <div className="mx-auto flex max-w-sm flex-col items-center text-center">

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-card sm:h-24 sm:w-24 sm:rounded-3xl">
                <img
                  src={`${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`}
                  alt="MOODMAP Logo"
                  className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                />
              </div>

              <h2 className="mt-5 font-display text-2xl font-extrabold text-primary sm:mt-7 sm:text-3xl">
                MOODMAP
              </h2>

              <p className="mt-1 text-xs font-semibold text-ink sm:mt-2 sm:text-sm">
                Your Mental Wellness Journey
              </p>

              <p className="mt-4 text-xs leading-relaxed text-ink-muted sm:mt-5 sm:text-sm">
                Setiap perasaan memiliki cerita.
                Setiap langkah kecil berarti.
                Mari mulai perjalanan memahami diri.
              </p>

              <div className="mt-5 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-primary shadow-soft sm:mt-7 sm:px-5 sm:py-3 sm:text-sm">
                <Sparkles size={16} />
                Hello, I'm MOODY!
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BACKGROUND */}
      <section className="bg-white px-4 py-10 sm:px-5 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-5 sm:gap-10 md:grid-cols-2 md:items-center">

          <div>
            <SectionLabel>LATAR BELAKANG</SectionLabel>

            <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-ink sm:mt-3 sm:text-3xl">
              Remaja dan Perjalanan Memahami Kesehatan Mental
            </h2>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:space-y-4 sm:text-base">
            <p>
              Masa remaja merupakan periode penting dalam proses
              perkembangan diri. Pada masa ini, seseorang menghadapi
              berbagai perubahan, pengalaman sosial, tuntutan belajar,
              serta tantangan dalam mengenali dan mengelola emosi.
            </p>

            <p>
              Tidak semua remaja memiliki ruang dan pengetahuan yang
              cukup untuk memahami apa yang sedang mereka rasakan.
              Karena itu, edukasi kesehatan mental dan kesadaran diri
              perlu disampaikan dengan cara yang mudah dipahami,
              menarik, dan dekat dengan kehidupan sehari-hari.
            </p>

            <p>
              MOODMAP dikembangkan sebagai salah satu upaya menghadirkan
              ruang belajar digital yang mendukung proses tersebut.
            </p>
          </div>

        </div>
      </section>

      {/* PURPOSE */}
      <section className="px-4 py-10 sm:px-5 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-12">
            <SectionLabel>TUJUAN MOODMAP</SectionLabel>

            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:mt-3 sm:text-3xl">
              Apa yang Ingin Kami Bangun?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:mt-4">
              Membantu remaja memiliki pemahaman yang lebih baik
              tentang dirinya melalui pengalaman belajar yang positif.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {purposes.map((item) => {
              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-4 shadow-soft transition hover:-translate-y-1 hover:shadow-card sm:p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary sm:h-12 sm:w-12">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-3 font-display text-base font-bold text-ink sm:mt-5 sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white px-4 py-10 sm:px-5 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-7 text-center sm:mb-10">
            <SectionLabel>FITUR UTAMA</SectionLabel>

            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:mt-3 sm:text-3xl">
              Satu Platform, Beragam Pengalaman
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:mt-4">
              Setiap fitur dirancang untuk mendukung perjalanan
              mengenali diri dan membangun kebiasaan positif.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-border bg-background p-4 transition hover:border-primary/30 hover:shadow-card sm:p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary sm:h-12 sm:w-12">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-3 font-display text-base font-bold text-ink sm:mt-5 sm:text-lg">
                    {feature.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                    {feature.description}
                  </p>
                </article>
              )
            })}
          </div>

        </div>
      </section>

      {/* VALUES */}
      <section className="px-4 py-10 sm:px-5 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-7 text-center sm:mb-10">
            <SectionLabel>NILAI KAMI</SectionLabel>

            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:mt-3 sm:text-3xl">
              Prinsip dalam Perjalanan MOODMAP
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-border bg-white p-4 text-center shadow-soft sm:p-6"
                >
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-3 font-display text-sm font-bold text-ink sm:mt-4 sm:text-base">
                    {value.title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-ink-muted sm:mt-2 sm:text-xs">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="px-4 pb-10 sm:px-5 sm:pb-16">
        <div className="mx-auto flex max-w-6xl items-start gap-3 rounded-2xl border border-primary/15 bg-primary-soft p-4 sm:gap-4 sm:p-6">
          <ShieldCheck
            size={23}
            className="mt-0.5 shrink-0 text-primary sm:h-6 sm:w-6"
          />

          <div>
            <h2 className="font-display text-sm font-bold text-ink sm:text-base">
              Edukasi dan Dukungan Awal
            </h2>

            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:mt-2 sm:text-sm">
              MOODMAP merupakan platform edukasi dan pengembangan
              kesadaran diri. Platform ini bukan alat diagnosis,
              bukan pengganti psikolog atau tenaga kesehatan,
              dan tidak dimaksudkan untuk menentukan kondisi
              kesehatan mental seseorang.
            </p>
          </div>
        </div>
      </section>

    </div>
  )
}
