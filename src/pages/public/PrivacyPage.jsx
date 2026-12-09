import {
  ShieldCheck,
  Database,
  LockKeyhole,
  HeartHandshake,
  UserRoundCheck,
  Eye,
  FileText,
  Info,
  CalendarDays,
  ChevronRight,
} from 'lucide-react'

const privacySections = [
  {
    id: 'data',
    number: '01',
    icon: Database,
    title: 'Informasi yang Dikelola',
    description:
      'MOODMAP dapat mengelola beberapa jenis informasi untuk mendukung pengalaman pengguna.',
    items: [
      'Informasi akun seperti nama dan alamat email.',
      'Informasi profil yang dimasukkan oleh pengguna.',
      'Aktivitas pembelajaran dan perkembangan pengguna.',
      'Data pencapaian seperti XP, level, dan riwayat aktivitas.',
    ],
  },
  {
    id: 'purpose',
    number: '02',
    icon: FileText,
    title: 'Bagaimana Informasi Digunakan?',
    description:
      'Informasi digunakan untuk menyediakan fitur dan meningkatkan pengalaman belajar di MOODMAP.',
    items: [
      'Mengelola proses pendaftaran dan autentikasi akun.',
      'Menampilkan materi dan aktivitas pembelajaran.',
      'Mencatat perkembangan dan pencapaian pengguna.',
      'Mendukung pengembangan dan evaluasi platform.',
    ],
  },
  {
    id: 'security',
    number: '03',
    icon: LockKeyhole,
    title: 'Keamanan Informasi',
    description:
      'Perlindungan informasi menjadi bagian penting dalam pengembangan MOODMAP.',
    items: [
      'Akses informasi perlu dibatasi sesuai kebutuhan dan kewenangan.',
      'Data pengguna perlu dilindungi dari akses yang tidak sah.',
      'Pengamanan database dan konfigurasi aplikasi harus diterapkan.',
      'Informasi sensitif tidak boleh dibagikan sembarangan.',
    ],
  },
  {
    id: 'mental-health',
    number: '04',
    icon: HeartHandshake,
    title: 'Privasi dan Kesehatan Mental',
    description:
      'MOODMAP menyediakan edukasi dan ruang refleksi diri, bukan layanan diagnosis.',
    items: [
      'Aktivitas refleksi bukan pengganti konsultasi profesional.',
      'Hasil aktivitas tidak boleh digunakan untuk memberi label atau menghakimi seseorang.',
      'Informasi terkait kondisi emosional perlu diperlakukan secara hati-hati.',
      'Pengguna dianjurkan untuk tidak memasukkan informasi pribadi yang tidak diperlukan.',
    ],
  },
  {
    id: 'rights',
    number: '05',
    icon: UserRoundCheck,
    title: 'Hak Pengguna',
    description:
      'Pengguna perlu memperoleh kendali yang wajar atas informasi pribadinya.',
    items: [
      'Mengetahui informasi apa saja yang dikelola.',
      'Meminta perbaikan informasi yang tidak tepat.',
      'Meminta penghapusan akun dan data sesuai ketentuan yang berlaku.',
      'Menyampaikan pertanyaan atau keluhan terkait privasi.',
    ],
  },
]

function SectionCard({ section }) {
  const Icon = section.icon

  return (
    <article
      id={section.id}
      className="scroll-mt-28 rounded-2xl border border-border bg-white p-6 shadow-soft sm:p-8"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <Icon size={23} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold tracking-wider text-primary">
              {section.number}
            </span>
            <h2 className="font-display text-lg font-bold text-ink sm:text-xl">
              {section.title}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-ink-muted">
            {section.description}
          </p>

          <ul className="mt-5 space-y-3">
            {section.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <ChevronRight size={13} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section className="px-5 pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-soft">
              <ShieldCheck size={34} />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-2 text-xs font-semibold text-primary">
              <LockKeyhole size={14} />
              MOODMAP PRIVACY
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
              Privasi adalah Hal yang
              <span className="block text-primary">Penting bagi Kami.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Kami ingin kamu merasa aman ketika belajar, mengenali emosi,
              dan membangun kebiasaan positif bersama MOODMAP.
              Kenali bagaimana informasi pengguna perlu dikelola dan dilindungi.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={14} />
                Dokumen demonstrasi
              </span>
              <span className="hidden sm:inline">•</span>
              <span>Versi konsep kebijakan privasi</span>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO NOTICE */}
      <section className="px-5">
        <div className="mx-auto flex max-w-5xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <Info size={21} className="mt-0.5 shrink-0 text-amber-700" />

          <div>
            <h2 className="text-sm font-bold text-amber-900">
              Kebijakan Privasi dalam Tahap Demonstrasi
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-amber-900/80">
              Halaman ini merupakan rancangan kebijakan untuk keperluan
              demonstrasi MOODMAP. Ketentuan final, mekanisme persetujuan,
              pengelolaan hak pengguna, dan implementasi perlindungan data
              harus ditetapkan sebelum platform digunakan secara nyata.
            </p>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="px-5 py-12">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-5 text-center shadow-soft">
            <Eye className="mx-auto text-primary" size={27} />
            <h3 className="mt-3 font-display font-bold text-ink">
              Transparansi
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Pengguna perlu mengetahui bagaimana informasi dikelola.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 text-center shadow-soft">
            <LockKeyhole className="mx-auto text-primary" size={27} />
            <h3 className="mt-3 font-display font-bold text-ink">
              Perlindungan
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Informasi pribadi perlu dijaga dan dibatasi aksesnya.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 text-center shadow-soft">
            <HeartHandshake className="mx-auto text-primary" size={27} />
            <h3 className="mt-3 font-display font-bold text-ink">
              Kepedulian
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Privasi dan kenyamanan pengguna harus dihormati.
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-7">
            <span className="text-xs font-bold tracking-widest text-primary">
              KEBIJAKAN PRIVASI
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Memahami Pengelolaan Informasi
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Berikut prinsip dan ketentuan yang menjadi dasar pengembangan
              perlindungan privasi di MOODMAP.
            </p>
          </div>

          <div className="space-y-5">
            {privacySections.map((section) => (
              <SectionCard key={section.id} section={section} />
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="px-5 pb-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-primary px-6 py-10 text-center text-white sm:px-12 sm:py-14">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <ShieldCheck size={30} />
          </div>

          <h2 className="mt-5 font-display text-2xl font-bold sm:text-3xl">
            Ruang Aman untuk Mengenali Diri
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/85">
            Perjalanan memahami diri seharusnya dimulai dari rasa aman,
            nyaman, dan saling menghargai. Itulah prinsip yang ingin
            dibangun bersama MOODMAP.
          </p>
        </div>
      </section>
    </div>
  )
}
