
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
      <section className="overflow-hidden px-5 py-8 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-7 sm:gap-10 lg:grid-cols-2 lg:gap-14">

          {/* HERO TEXT */}
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-2 text-xs font-semibold text-primary sm:mb-6 sm:px-4">
              <Sparkles size={15} />
              Your Mental Wellness Companion
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Kenali Emosimu,
              <span className="block text-primary">
                Temukan Keseimbanganmu.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:mt-6 sm:text-lg">
              MOODMAP hadir untuk menemani perjalananmu memahami diri,
              belajar tentang kesehatan mental, dan membangun kebiasaan positif.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-button bg-primary px-5 py-3 text-sm font-semibold text-white shadow-elevated transition hover:bg-primary-dark sm:px-6 sm:py-3.5 sm:text-base"
              >
                Mulai Perjalanan
                <ArrowRight size={18} />
              </Link>

              <a
                href="#about"
                className="rounded-button border border-border bg-white px-5 py-3 text-sm font-semibold text-ink-secondary transition hover:border-primary hover:text-primary sm:px-6 sm:py-3.5 sm:text-base"
              >
                Pelajari MOODMAP
              </a>
            </div>

            <p className="mt-4 text-[11px] text-ink-muted sm:mt-6 sm:text-xs">
              Platform edukasi dan dukungan awal, bukan alat diagnosis.
            </p>
          </div>

          {/* MOODY MASCOT */}
          <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary-soft via-white to-secondary-soft px-3 py-5 sm:min-h-[460px] sm:rounded-[32px] sm:px-8 sm:py-8">

            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-purple-200/40 blur-2xl" />

            <Sparkles
              size={25}
              className="absolute right-[15%] top-[15%] text-primary/50 sm:h-[30px] sm:w-[30px]"
            />

            <Sparkles
              size={18}
              className="absolute bottom-[20%] left-[13%] text-primary/40 sm:h-5 sm:w-5"
            />

            <MoodyCharacter
              expression="wave"
              size="hero"
              title="Hello, I'm MOODY!"
              message="Let's explore your feelings together."
              priority
              className="relative z-10 w-full"
              imageClassName="max-h-[210px] sm:max-h-[340px] lg:max-h-[370px]"
              bubbleClassName="max-w-xs border-white/70 bg-white/85 backdrop-blur-sm"
            />
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="scroll-mt-20 bg-white px-5 py-12 sm:py-20"
      >
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-xs font-semibold text-primary sm:text-sm">
            ABOUT MOODMAP
          </span>

          <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-ink sm:mt-3 sm:text-3xl">
            Perjalanan Memahami Diri Dimulai dari Sini
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:mt-5 sm:text-base">
            Setiap orang memiliki emosi dan pengalaman yang berbeda.
            MOODMAP menyediakan ruang edukasi untuk membantu remaja
            mengenali emosi, memahami diri, dan membangun kebiasaan
            positif dalam kehidupan sehari-hari.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-5 py-12 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 text-center sm:mb-12">
            <span className="text-xs font-semibold text-primary sm:text-sm">
              OUR FEATURES
            </span>

            <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-ink sm:mt-3 sm:text-3xl">
              Temukan Pengalamanmu Bersama MOODMAP
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3 sm:gap-6">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-card sm:rounded-card sm:p-7"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary sm:mb-5 sm:h-12 sm:w-12">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:mt-3">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-5 pb-12 sm:pb-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-primary px-6 py-9 text-center text-white sm:rounded-[28px] sm:px-12 sm:py-14">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Mulai Kenali Dirimu Hari Ini
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-4">
            Setiap langkah kecil adalah bagian dari perjalanan
            memahami dan merawat diri.
          </p>

          <Link
            to="/register"
            className="mt-6 inline-flex items-center gap-2 rounded-button bg-white px-6 py-3 font-semibold text-primary transition hover:bg-primary-soft sm:mt-8 sm:py-3.5"
          >
            Mulai Sekarang
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
