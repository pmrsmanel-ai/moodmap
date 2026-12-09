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

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* HERO */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-xs font-semibold text-primary">
              <Sparkles size={15} />
              ABOUT MOODMAP
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Mengenal Diri,
              <span className="block text-primary">
                Memahami Emosi,
              </span>
              <span className="block">Bertumbuh Bersama.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              MOODMAP merupakan platform edukasi dan pengembangan
              kesadaran diri yang dirancang untuk menemani remaja
              memahami emosi, belajar tentang kesehatan mental,
              dan membangun kebiasaan positif.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary shadow-soft">
                Mental Wellness Education
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary shadow-soft">
                Self-Awareness
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary shadow-soft">
                Positive Habits
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-primary-soft via-white to-secondary-soft p-8 sm:p-12">
            <div className="mx-auto flex max-w-sm flex-col items-center text-center">
             
<div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-card">
  <img
    src={`${import.meta.env.BASE_URL}assets/moody/moodmap-logo.png`}
    alt="MOODMAP Logo"
    className="h-20 w-20 object-contain"
  />
</div>


              <h2 className="mt-7 font-display text-3xl font-extrabold text-primary">
                MOODMAP
              </h2>

              <p className="mt-2 text-sm font-semibold text-ink">
                Your Mental Wellness Journey
              </p>

              <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                Setiap perasaan memiliki cerita.
                Setiap langkah kecil berarti.
                Mari mulai perjalanan memahami diri.
              </p>

              <div className="mt-7 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-soft">
                <Sparkles size={17} />
                Hello, I'm MOODY!
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* BACKGROUND */}
      <section className="bg-white px-5 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">

          <div>
            <span className="text-xs font-bold tracking-widest text-primary">
              LATAR BELAKANG
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink">
              Remaja dan Perjalanan Memahami Kesehatan Mental
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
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
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-primary">
              TUJUAN MOODMAP
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              Apa yang Ingin Kami Bangun?
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Membantu remaja memiliki pemahaman yang lebih baik
              tentang dirinya melalui pengalaman belajar yang positif.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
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
            ].map((item) => {
              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-white px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-10 text-center">
            <span className="text-xs font-bold tracking-widest text-primary">
              FITUR UTAMA
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              Satu Platform, Beragam Pengalaman
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Setiap fitur dirancang untuk mendukung perjalanan
              mengenali diri dan membangun kebiasaan positif.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-border bg-background p-6 transition hover:border-primary/30 hover:shadow-card"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </p>
                </article>
              )
            })}
          </div>

        </div>
      </section>

      {/* VALUES */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="mb-10 text-center">
            <span className="text-xs font-bold tracking-widest text-primary">
              NILAI KAMI
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              Prinsip dalam Perjalanan MOODMAP
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon

              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-border bg-white p-6 text-center shadow-soft"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-4 font-display font-bold text-ink">
                    {value.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="px-5 pb-16">
        <div className="mx-auto flex max-w-6xl items-start gap-4 rounded-2xl border border-primary/15 bg-primary-soft p-6">
          <ShieldCheck size={25} className="mt-0.5 shrink-0 text-primary" />

          <div>
            <h2 className="font-display font-bold text-ink">
              Edukasi dan Dukungan Awal
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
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
