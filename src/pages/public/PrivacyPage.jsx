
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
      className="scroll-mt-24 rounded-2xl border border-border bg-white p-4 shadow-soft sm:scroll-mt-28 sm:p-8"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary sm:h-12 sm:w-12">
          <Icon size={21} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-wider text-primary sm:text-xs">
              {section.number}
            </span>
            <h2 className="font-display text-base font-bold text-ink sm:text-xl">
              {section.title}
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
            {section.description}
          </p>

          <ul className="mt-3 space-y-2.5 sm:mt-5 sm:space-y-3">
            {section.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:gap-3 sm:text-sm"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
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
      <section className="px-4 pb-7 pt-9 sm:px-5 sm:pb-16 sm:pt-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary shadow-soft sm:mb-6 sm:h-16 sm:w-16 sm:rounded-2xl">
              <ShieldCheck size={27} className="sm:h-[34px] sm:w-[34px]" />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1.5 text-[10px] font-semibold text-primary sm:px-4 sm:py-2 sm:text-xs">
              <LockKeyhole size={13} />
              MOODMAP PRIVACY
            </span>

            <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight text-ink sm:mt-5 sm:text-4xl lg:text-5xl">
              Privasi adalah Hal yang
              <span className="block text-primary">Penting bagi Kami.</span>
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-ink-muted sm:mt-5 sm:text-base">
              Kami ingin kamu merasa aman ketika belajar, mengenali emosi,
              dan membangun kebiasaan positif bersama MOODMAP.
              Kenali bagaimana informasi pengguna perlu dikelola dan dilindungi.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[10px] text-ink-muted sm:mt-6 sm:gap-3 sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={13} />
                Dokumen demonstrasi
              </span>
              <span className="hidden sm:inline">•</span>
              <span>Versi konsep kebijakan privasi</span>
            </div>

          </div>
        </div>
      </section>

      {/* DEMO NOTICE */}
      <section className="px-4 sm:px-5">
        <div className="mx-auto flex max-w-5xl items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:gap-3 sm:p-5">
          <Info size={19} className="mt-0.5 shrink-0 text-amber-700 sm:h-[21px] sm:w-[21px]" />

          <div>
            <h2 className="text-xs font-bold text-amber-900 sm:text-sm">
              Kebijakan Privasi dalam Tahap Demonstrasi
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-amber-900/80 sm:text-sm">
              Halaman ini merupakan rancangan kebijakan untuk keperluan
              demonstrasi MOODMAP. Ketentuan final, mekanisme persetujuan,
              pengelolaan hak pengguna, dan implementasi perlindungan data
              harus ditetapkan sebelum platform digunakan secara nyata.
            </p>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="px-4 py-7 sm:px-5 sm:py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-2.5 sm:gap-4">

          <div className="rounded-xl border border-border bg-white p-3 text-center shadow-soft sm:rounded-2xl sm:p-5">
            <Eye className="mx-auto text-primary" size={23} />
            <h3 className="mt-2 text-xs font-bold text-ink sm:mt-3 sm:text-base">
              Transparansi
            </h3>
            <p className="mt-1.5 text-[10px] leading-relaxed text-ink-muted sm:mt-2 sm:text-xs">
              Pengguna perlu mengetahui bagaimana informasi dikelola.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-3 text-center shadow-soft sm:rounded-2xl sm:p-5">
            <LockKeyhole className="mx-auto text-primary" size={23} />
            <h3 className="mt-2 text-xs font-bold text-ink sm:mt-3 sm:text-base">
              Perlindungan
            </h3>
            <p className="mt-1.5 text-[10px] leading-relaxed text-ink-muted sm:mt-2 sm:text-xs">
              Informasi pribadi perlu dijaga dan dibatasi aksesnya.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-white p-3 text-center shadow-soft sm:rounded-2xl sm:p-5">
            <HeartHandshake className="mx-auto text-primary" size={23} />
            <h3 className="mt-2 text-xs font-bold text-ink sm:mt-3 sm:text-base">
              Kepedulian
            </h3>
            <p className="mt-1.5 text-[10px] leading-relaxed text-ink-muted sm:mt-2 sm:text-xs">
              Privasi dan kenyamanan pengguna harus dihormati.
            </p>
          </div>

        </div>
      </section>

      {/* CONTENT */}
      <section className="px-4 pb-10 sm:px-5 sm:pb-16">
        <div className="mx-auto max-w-5xl">

          <div className="mb-5 sm:mb-7">
            <span className="text-[10px] font-bold tracking-widest text-primary sm:text-xs">
              KEBIJAKAN PRIVASI
            </span>

            <h2 className="mt-2 font-display text-xl font-bold text-ink sm:text-3xl">
              Memahami Pengelolaan Informasi
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Berikut prinsip dan ketentuan yang menjadi dasar pengembangan
              perlindungan privasi di MOODMAP.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-5">
            {privacySections.map((section) => (
              <SectionCard key={section.id} section={section} />
            ))}
          </div>

        </div>
      </section>

      {/* CLOSING */}
      <section className="px-4 pb-10 sm:px-5 sm:pb-16">
        <div className="mx-auto max-w-5xl rounded-2xl bg-primary px-5 py-7 text-center text-white sm:rounded-3xl sm:px-12 sm:py-14">

          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 sm:h-14 sm:w-14 sm:rounded-2xl">
            <ShieldCheck size={25} />
          </div>

          <h2 className="mt-4 font-display text-xl font-bold sm:mt-5 sm:text-3xl">
            Ruang Aman untuk Mengenali Diri
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-white/85 sm:mt-3 sm:text-sm">
            Perjalanan memahami diri seharusnya dimulai dari rasa aman,
            nyaman, dan saling menghargai. Itulah prinsip yang ingin
            dibangun bersama MOODMAP.
          </p>

        </div>
      </section>

    </div>
  )
}
