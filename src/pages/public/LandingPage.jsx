import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Heart,
  Sparkles,
  Target,
} from 'lucide-react'
import MoodyCharacter from '../../components/common/MoodyCharacter'

const features = [
  {
    icon: BookOpen,
    title: 'MOODY Learn',
    description: 'Pelajari kesehatan mental melalui materi yang mudah dipahami.',
  },
  {
    icon: Target,
    title: 'MOODY Quest',
    description: 'Bangun kebiasaan positif melalui aktivitas menyenangkan.',
  },
  {
    icon: Heart,
    title: 'MOODY Rest',
    description: 'Luangkan waktu untuk relaksasi dan merawat diri.',
  },
]

export default function LandingPage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="overflow-hidden px-5 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* HERO TEXT */}
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-xs font-semibold text-primary">
              <Sparkles size={15} />
              Your Mental Wellness Companion
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Kenali Emosimu,
              <span className="block text-primary">
                Temukan Keseimbanganmu.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              MOODMAP hadir untuk menemani perjalananmu memahami diri,
              belajar tentang kesehatan mental, dan membangun kebiasaan positif.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-button bg-primary px-6 py-3.5 font-semibold text-white shadow-elevated transition hover:bg-primary-dark"
              >
                Mulai Perjalanan
                <ArrowRight size={18} />
              </Link>

              <a
                href="#about"
                className="rounded-button border border-border bg-white px-6 py-3.5 font-semibold text-ink-secondary transition hover:border-primary hover:text-primary"
              >
                Pelajari MOODMAP
              </a>
            </div>

            <p className="mt-6 text-xs text-ink-muted">
              Platform edukasi dan dukungan awal, bukan alat diagnosis.
            </p>
          </div>

          {/* MOODY MASCOT */}
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[32px] bg-gradient-to-br from-primary-soft via-white to-secondary-soft px-4 py-8 sm:min-h-[460px] sm:px-8">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-purple-200/40 blur-2xl" />

            <Sparkles
              size={30}
              className="absolute right-[15%] top-[15%] text-primary/50"
            />

            <Sparkles
              size={20}
              className="absolute bottom-[20%] left-[13%] text-primary/40"
            />

            <MoodyCharacter
              expression="wave"
              size="hero"
              title="Hello, I'm MOODY!"
              message="Let's explore your feelings together."
              priority
              className="relative z-10 w-full"
              imageClassName="max-h-[280px] sm:max-h-[340px] lg:max-h-[370px]"
              bubbleClassName="max-w-xs border-white/70 bg-white/85 backdrop-blur-sm"
            />
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-4xl text-center">

          <span className="text-sm font-semibold text-primary">
            ABOUT MOODMAP
          </span>

          <h2 className="mt-3 font-display text-3xl font-bold text-ink">
            Perjalanan Memahami Diri Dimulai dari Sini
          </h2>

          <p className="mt-5 leading-relaxed text-ink-muted">
            Setiap orang memiliki emosi dan pengalaman yang berbeda.
            MOODMAP menyediakan ruang edukasi untuk membantu remaja
            mengenali emosi, memahami diri, dan membangun kebiasaan
            positif dalam kehidupan sehari-hari.
          </p>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <span className="text-sm font-semibold text-primary">
              OUR FEATURES
            </span>

            <h2 className="mt-3 font-display text-3xl font-bold text-ink">
              Temukan Pengalamanmu Bersama MOODMAP
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="rounded-card border border-border bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon size={24} />
                  </div>

                  <h3 className="font-display text-lg font-bold text-ink">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-primary px-7 py-14 text-center text-white sm:px-12">

          <h2 className="font-display text-3xl font-bold">
            Mulai Kenali Dirimu Hari Ini
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80">
            Setiap langkah kecil adalah bagian dari perjalanan
            memahami dan merawat diri.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-button bg-white px-6 py-3.5 font-semibold text-primary transition hover:bg-primary-soft"
          >
            Mulai Sekarang
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>
    </div>
  )
}
