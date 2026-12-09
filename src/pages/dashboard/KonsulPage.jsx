import { useMemo, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, Building2, CalendarDays,
  Check, ChevronDown, ChevronLeft, ChevronRight, Copy, GraduationCap,
  Heart, Info, LockKeyhole, MapPin, MessageCircle, Search,
  ShieldCheck, SlidersHorizontal, Stethoscope, Users, Video, X,
} from 'lucide-react'


// Data lokal fiktif untuk demonstrasi MOODMAP. Bukan daftar tenaga profesional nyata.
import PageHero from './PageHero'

const DEMO_PSYCHOLOGISTS = [
  {
    id: 'demo-001', name: 'Nadia Putri Maharani', initials: 'NP',
    title: 'Psikolog (Profil Simulasi)', location: 'Selong, Lombok Timur',
    address: 'Alamat praktik simulasi untuk demonstrasi.',
    description: 'Profil fiktif untuk memperlihatkan contoh informasi layanan dukungan psikologis. Bukan identitas atau penawaran layanan profesional sungguhan.',
    education: 'Ilustrasi: Magister Psikologi Profesi', experience: 'Ilustrasi: 5 tahun',
    specialties: ['Kesehatan Mental Remaja', 'Manajemen Stres', 'Pengembangan Diri'],
    services: ['Pengenalan emosi', 'Edukasi pengelolaan stres', 'Konseling (simulasi)'],
    consultationMethods: ['Online', 'Tatap muka (simulasi)'],
    schedule: [{ day: 'Seninâ€“Rabu', time: '09.00â€“12.00 (simulasi)' }],
    priceLabel: 'Informasi biaya simulasi', whatsapp: '',
    isDemo: true, isVerified: false, isPublished: false, contactEnabled: false,
  },
  {
    id: 'demo-002', name: 'Aditya Pratama, M.Psi.', initials: 'AP',
    title: 'Psikolog (Profil Simulasi)', location: 'Mataram, Nusa Tenggara Barat',
    address: 'Alamat praktik simulasi untuk demonstrasi.',
    description: 'Profil fiktif untuk demonstrasi fitur direktori dan halaman detail.',
    education: 'Ilustrasi: Magister Psikologi Profesi', experience: 'Ilustrasi: 7 tahun',
    specialties: ['Kecemasan', 'Regulasi Emosi', 'Konseling Remaja'],
    services: ['Edukasi kesehatan mental', 'Keterampilan regulasi emosi'],
    consultationMethods: ['Online'],
    schedule: [{ day: 'Selasaâ€“Kamis', time: '10.00â€“14.00 (simulasi)' }],
    priceLabel: 'Informasi biaya simulasi', whatsapp: '',
    isDemo: true, isVerified: false, isPublished: false, contactEnabled: false,
  },
  {
    id: 'demo-003', name: 'Salsabila Rahma, M.Psi.', initials: 'SR',
    title: 'Psikolog (Profil Simulasi)', location: 'Aikmel, Lombok Timur',
    address: 'Alamat praktik simulasi untuk demonstrasi.',
    description: 'Profil fiktif untuk contoh informasi dukungan kesejahteraan remaja.',
    education: 'Ilustrasi: Magister Psikologi Profesi', experience: 'Ilustrasi: 4 tahun',
    specialties: ['Kepercayaan Diri', 'Relasi Sosial', 'Self-awareness'],
    services: ['Edukasi pengembangan diri', 'Pendampingan (simulasi)'],
    consultationMethods: ['Online', 'Tatap muka (simulasi)'],
    schedule: [{ day: 'Seninâ€“Kamis', time: '09.00â€“12.00 (simulasi)' }],
    priceLabel: 'Informasi biaya simulasi', whatsapp: '',
    isDemo: true, isVerified: false, isPublished: false, contactEnabled: false,
  },
  {
    id: 'demo-004', name: 'Dewi Anggraini, M.Psi.', initials: 'DA',
    title: 'Psikolog (Profil Simulasi)', location: 'Pringgabaya, Lombok Timur',
    address: 'Alamat praktik simulasi untuk demonstrasi.',
    description: 'Profil fiktif untuk contoh bidang dukungan dan metode konsultasi.',
    education: 'Ilustrasi: Magister Psikologi Profesi', experience: 'Ilustrasi: 6 tahun',
    specialties: ['Keluarga', 'Manajemen Stres', 'Kesejahteraan Remaja'],
    services: ['Edukasi komunikasi keluarga', 'Strategi mengelola stres'],
    consultationMethods: ['Online'],
    schedule: [{ day: 'Rabuâ€“Sabtu', time: '13.00â€“16.00 (simulasi)' }],
    priceLabel: 'Informasi biaya simulasi', whatsapp: '',
    isDemo: true, isVerified: false, isPublished: false, contactEnabled: false,
  },
  {
    id: 'demo-005', name: 'Rizky Maulana, M.Psi.', initials: 'RM',
    title: 'Psikolog (Profil Simulasi)', location: 'Praya, Lombok Tengah',
    address: 'Alamat praktik simulasi untuk demonstrasi.',
    description: 'Profil fiktif untuk demonstrasi pencarian berdasarkan lokasi dan spesialisasi.',
    education: 'Ilustrasi: Magister Psikologi Profesi', experience: 'Ilustrasi: 3 tahun',
    specialties: ['Adaptasi Sekolah', 'Motivasi Belajar', 'Pengembangan Diri'],
    services: ['Edukasi adaptasi sekolah', 'Strategi belajar sehat'],
    consultationMethods: ['Online', 'Tatap muka (simulasi)'],
    schedule: [{ day: 'Seninâ€“Jumat', time: '08.00â€“11.00 (simulasi)' }],
    priceLabel: 'Informasi biaya simulasi', whatsapp: '',
    isDemo: true, isVerified: false, isPublished: false, contactEnabled: false,
  },
]

const supportOptions = [
  {
    id: 'trusted',
    title: 'Orang Terdekat',
    subtitle: 'Orang tua, keluarga, atau pembina',
    detail: 'Kamu bisa berbicara dengan orang tua/wali, anggota keluarga, guru, pembina, atau orang dewasa lain yang kamu percaya. Pilih seseorang yang membuatmu merasa aman dan nyaman untuk bercerita.',
    icon: Users,
  },
  {
    id: 'school',
    title: 'Guru BK atau Konselor',
    subtitle: 'Dukungan melalui lingkungan sekolah',
    detail: 'Guru BK atau konselor sekolah dapat menjadi tempat awal untuk bercerita dan membantu mencari dukungan yang sesuai. Kamu bisa menanyakan jadwal serta prosedur layanan di sekolahmu.',
    icon: BookOpen,
  },
  {
    id: 'health',
    title: 'Fasilitas Kesehatan',
    subtitle: 'Puskesmas, klinik, atau rumah sakit',
    detail: 'Kamu dapat meminta bantuan orang dewasa tepercaya untuk menghubungi puskesmas, klinik, rumah sakit, atau fasilitas kesehatan terdekat dan menanyakan layanan kesehatan jiwa yang tersedia.',
    icon: Stethoscope,
  },
]

const suggestedMessages = [
  'Aku sedang menghadapi sesuatu dan ingin bercerita. Apakah kamu punya waktu untuk mendengarkanku?',
  'Akhir-akhir ini aku merasa kewalahan. Aku ingin meminta bantuan untuk mencari orang yang tepat untuk diajak bicara.',
  'Aku belum tahu harus mulai dari mana, tetapi aku merasa membutuhkan dukungan. Bisa temani aku?',
]

function canUseWhatsApp(person) {
  const phone = String(person.whatsapp || '').replace(/\D/g, '')
  return !person.isDemo && person.isVerified && person.isPublished &&
    person.contactEnabled && phone.length >= 10 && phone.length <= 15
}

function PsychologistDetail({ person, onBack }) {
  const phone = String(person.whatsapp || '').replace(/\D/g, '')
  const canContact = canUseWhatsApp(person)

  function handleWhatsApp() {
    if (!canContact) return
    const message = encodeURIComponent(
      'Halo, saya menemukan profil Anda melalui aplikasi MOODMAP. Saya ingin bertanya mengenai layanan konsultasi yang tersedia. Apakah saya boleh mendapatkan informasi lebih lanjut?'
    )
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-4 px-3 pb-6 sm:space-y-6 sm:px-0 sm:pb-10">
      <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft size={17} /> Kembali ke daftar psikolog
      </button>

      <section className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:rounded-3xl sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl sm:h-24 sm:w-24 sm:rounded-3xl bg-primary/10 text-2xl font-bold text-primary">
            {person.photo
              ? <img src={person.photo} alt={`Foto ${person.name}`} className="h-full w-full object-cover" />
              : (person.initials || person.name?.slice(0, 2) || 'PS')}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="break-words break-words text-lg font-bold text-ink sm:text-xl sm:text-2xl">{person.name}</h1>
              {person.isDemo && <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700"><Info size={14}/> Profil Simulasi</span>}
            </div>
            <p className="mt-1 text-ink-muted">{person.title}</p>
            <div className="mt-3 flex flex-col gap-2 text-xs text-ink-muted sm:flex-row sm:flex-wrap sm:gap-4 sm:text-sm">
              <span className="inline-flex items-center gap-1"><MapPin size={15}/>{person.location || 'Lokasi belum tersedia'}</span>
              <span className="inline-flex items-center gap-1"><GraduationCap size={15}/>{person.experience || 'Pengalaman belum tersedia'}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-5">
        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-white p-4 sm:p-5">
            <h2 className="mb-3 flex items-center gap-2 font-bold text-ink"><Heart size={18} className="text-primary"/> Tentang Psikolog</h2>
            <p className="text-sm leading-7 text-ink-muted">{person.description || 'Belum ada deskripsi profil.'}</p>
          </section>

          <section className="rounded-2xl border border-line bg-white p-4 sm:p-5">
            <h2 className="mb-3 flex items-center gap-2 font-bold text-ink"><ShieldCheck size={18} className="text-primary"/> Bidang Keahlian</h2>
            <div className="flex flex-wrap gap-2">
              {(person.specialties || []).length
                ? person.specialties.map((item) => <span key={item} className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">{item}</span>)
                : <p className="text-sm text-ink-muted">Informasi keahlian belum tersedia.</p>}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-4 sm:p-5">
            <h2 className="mb-4 flex items-center gap-2 font-bold text-ink"><GraduationCap size={18} className="text-primary"/> Pendidikan dan Pengalaman</h2>
            <div className="space-y-3 text-sm">
              <div><p className="text-xs text-ink-muted">Pendidikan</p><p className="font-medium text-ink">{person.education || 'Belum tersedia'}</p></div>
              <div><p className="text-xs text-ink-muted">Pengalaman</p><p className="font-medium text-ink">{person.experience || 'Belum tersedia'}</p></div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-4 sm:p-5">
            <h2 className="mb-3 flex items-center gap-2 font-bold text-ink"><Heart size={18} className="text-primary"/> Layanan Konsultasi</h2>
            <ul className="space-y-2 text-sm text-ink-muted">
              {(person.services || []).length
                ? person.services.map((item) => <li key={item} className="flex gap-2"><Check size={16} className="shrink-0 text-emerald-600"/>{item}</li>)
                : <li>Informasi layanan belum tersedia.</li>}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {(person.consultationMethods || []).map((method) => <span key={method} className="inline-flex items-center gap-1 rounded-lg bg-background px-3 py-2 text-xs text-ink-muted">{method === 'Online' ? <Video size={14}/> : <Building2 size={14}/>} {method}</span>)}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="h-fit rounded-2xl border border-line bg-white p-4 sm:p-5">
            <p className="text-[11px] font-bold tracking-wider text-primary">BIAYA KONSULTASI</p>
            <p className="mt-2 break-words text-lg font-bold text-ink sm:text-xl">{person.priceLabel || 'Hubungi penyedia layanan'}</p>
            <div className="my-5 border-t border-line"/>
            <h3 className="mb-3 flex items-center gap-2 font-bold text-ink"><CalendarDays size={17}/> Jadwal Layanan</h3>
            <div className="space-y-2 text-sm">
              {(person.schedule || []).length
                ? person.schedule.map((item, index) => <div key={`${item.day}-${index}`} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3"><span className="text-ink-muted">{item.day}</span><strong className="text-ink">{item.time}</strong></div>)
                : <p className="text-ink-muted">Jadwal belum tersedia.</p>}
            </div>
            <div className="my-5 border-t border-line"/>
            <h3 className="mb-2 flex items-center gap-2 font-bold text-ink"><MapPin size={17}/> Lokasi Praktik</h3>
            <p className="text-sm font-medium text-ink">{person.location || 'Lokasi belum tersedia'}</p>
            <p className="mt-1 text-xs leading-5 text-ink-muted">{person.address || 'Alamat praktik belum tersedia'}</p>
            <button onClick={handleWhatsApp} disabled={!canContact} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray-300">
              <MessageCircle size={18}/> {person.isDemo ? 'Kontak Tidak Tersedia (Demo)' : canContact ? 'Hubungi via WhatsApp' : 'Kontak Belum Tersedia'}
            </button>
            <p className="mt-3 flex gap-2 text-xs leading-5 text-ink-muted"><Info size={14} className="mt-0.5 shrink-0"/>{person.isDemo ? 'Profil fiktif ini hanya untuk demonstrasi. Tidak ada kontak atau layanan nyata.' : !person.isVerified ? 'Identitas belum diverifikasi.' : !person.contactEnabled ? 'Kontak belum diaktifkan pengelola.' : !canContact ? 'Nomor kontak belum valid.' : 'Pastikan biaya dan ketentuan layanan dikonfirmasi langsung.'}</p>
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <div className="flex items-center gap-2 font-bold"><Info size={17}/> Profil simulasi</div>
            <p className="mt-2 leading-6">Seluruh informasi pada profil ini bersifat fiktif dan hanya digunakan untuk demonstrasi MOODMAP. Profil ini bukan layanan profesional nyata dan tidak menyediakan konsultasi.</p>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default function KonsulPage() {
  const [psychologists] = useState(DEMO_PSYCHOLOGISTS)
  const [query, setQuery] = useState('')
  const [specialty, setSpecialty] = useState('Semua')
  const [showSpecialties, setShowSpecialties] = useState(false)
  const [selected, setSelected] = useState(null)
  const [support, setSupport] = useState(null)
  const [showMessages, setShowMessages] = useState(false)
  const [messageIndex, setMessageIndex] = useState(0)
  const [copied, setCopied] = useState(false)



  const specialties = useMemo(() => (
    ['Semua', ...new Set(psychologists.flatMap((p) => p.specialties || []))]
  ), [psychologists])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return psychologists.filter((p) => {
      const matchSpecialty = specialty === 'Semua' || (p.specialties || []).includes(specialty)
      const haystack = [p.name, p.title, p.location, p.description, ...(p.specialties || []), ...(p.consultationMethods || [])].join(' ').toLowerCase()
      return matchSpecialty && (!q || haystack.includes(q))
    })
  }, [psychologists, query, specialty])

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(suggestedMessages[messageIndex])
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  if (selected) {
    return <PsychologistDetail person={selected} onBack={() => setSelected(null)}/>
  }

  if (support) {
    const Icon = support.icon
    return (
      <div className="mx-auto w-full max-w-3xl space-y-4 px-3 pb-6 sm:space-y-5 sm:px-0 sm:pb-10">
        <button onClick={() => setSupport(null)} className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft size={17}/> Kembali ke MOODY Konsul</button>
        <div className="rounded-2xl border border-line bg-white p-4 sm:rounded-3xl sm:p-7">
          <span className="mb-4 inline-flex rounded-2xl bg-primary/10 p-4 text-primary"><Icon size={28}/></span>
          <p className="text-xs font-bold tracking-widest text-primary">DUKUNGAN TERDEKAT</p>
          <h1 className="mt-2 break-words break-words text-lg font-bold text-ink sm:text-xl sm:text-2xl">{support.title}</h1>
          <p className="mt-3 leading-7 text-ink-muted">{support.detail}</p>
          <div className="mt-5 rounded-xl bg-background p-4 sm:mt-6 sm:rounded-2xl sm:p-5">
            <p className="font-semibold text-ink">Contoh kalimat untuk memulai percakapan</p>
            <p className="mt-3 text-sm leading-6 text-ink-muted">{suggestedMessages[messageIndex]}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button onClick={() => setMessageIndex((i) => (i + suggestedMessages.length - 1) % suggestedMessages.length)} className="rounded-lg border border-line bg-white p-2"><ChevronLeft size={17}/></button>
              <span className="text-xs text-ink-muted">{messageIndex + 1}/{suggestedMessages.length}</span>
              <button onClick={() => setMessageIndex((i) => (i + 1) % suggestedMessages.length)} className="rounded-lg border border-line bg-white p-2"><ChevronRight size={17}/></button>
              <button onClick={copyMessage} className="ml-auto inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white"><Copy size={14}/>{copied ? 'Tersalin' : 'Salin contoh pesan'}</button>
            </div>
          </div>
          <p className="mt-5 flex gap-2 text-xs leading-5 text-ink-muted"><LockKeyhole size={14} className="shrink-0"/> Kamu tidak perlu menuliskan cerita pribadi di aplikasi ini. Bagikan hanya kepada orang yang kamu percaya.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-3 pb-6 sm:space-y-8 sm:px-0 sm:pb-10">
      <PageHero
        eyebrow="MOODY Konsul Â· Ruang Dukungan"
        title="Kamu tidak harus menghadapi semuanya sendiri."
        description="Jelajahi contoh direktori psikolog dan temukan informasi dukungan dari orang yang kamu percaya."
        image="moody-konsul.png"
        meta={<span>Informasi dukungan Â· Direktori profesional</span>}
      />

      <section className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950 sm:rounded-2xl sm:p-4 sm:text-sm" role="note">
        <ShieldCheck className="mt-0.5 shrink-0" size={21}/>
        <div><strong>Butuh bantuan segera?</strong><p className="mt-1 leading-6">Jika kamu merasa tidak aman atau berada dalam bahaya, segera dekati orang dewasa tepercaya dan minta mereka menemanimu ke IGD atau fasilitas kesehatan terdekat. Jangan menunggu balasan aplikasi.</p></div>
      </section>

      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold tracking-widest text-primary">TEMUKAN TENAGA PROFESIONAL</p>
          <h2 className="mt-1 break-words break-words text-lg font-bold text-ink sm:text-xl sm:text-2xl">Cari Psikolog</h2>
          <p className="mt-1 text-sm text-ink-muted">Direktori ini menggunakan data psikolog fiktif khusus demonstrasi. Semua profil diberi label Profil Simulasi.</p>
        </div>

        <label className="flex min-w-0 items-center gap-2 rounded-xl border border-line bg-white px-3 py-3 sm:gap-3 sm:px-4">
          <Search size={18} className="text-ink-muted"/>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari nama, lokasi, atau spesialisasi..." className="w-full min-w-0 bg-transparent text-sm outline-none"/>
          {query && <button onClick={() => setQuery('')} aria-label="Hapus pencarian"><X size={16}/></button>}
        </label>

        <div className="relative z-20 w-full max-w-xl">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label className="text-xs font-bold uppercase tracking-wider text-ink-muted">
              Filter kategori
            </label>
            <span className="text-xs text-ink-muted">
              {specialties.length - 1} kategori tersedia
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowSpecialties((open) => !open)}
            aria-expanded={showSpecialties}
            aria-haspopup="listbox"
            className={`flex w-full min-w-0 items-center gap-2 rounded-xl border bg-white px-3 py-3 text-left text-sm sm:gap-3 sm:px-4 shadow-sm transition hover:border-primary/40 ${
              showSpecialties || specialty !== 'Semua'
                ? 'border-primary/40 ring-2 ring-primary/10'
                : 'border-line'
            }`}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <SlidersHorizontal size={17} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-[11px] text-ink-muted">
                Kategori dipilih
              </span>
              <span className="block truncate font-semibold text-ink">
                {specialty}
              </span>
            </span>

            {specialty !== 'Semua' && (
              <span
                onClick={(event) => {
                  event.stopPropagation()
                  setSpecialty('Semua')
                  setShowSpecialties(false)
                }}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10"
              >
                Reset
              </span>
            )}

            <ChevronDown
              size={18}
              className={`shrink-0 text-ink-muted transition-transform ${
                showSpecialties ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showSpecialties && (
            <div
              role="listbox"
              aria-label="Pilih kategori psikolog"
              className="absolute left-0 right-0 top-full mt-2 max-h-64 overflow-y-auto rounded-xl sm:rounded-2xl border border-line bg-white p-2 shadow-xl"
            >
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                {specialties.map((item) => {
                  const active = specialty === item

                  return (
                    <button
                      key={item}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSpecialty(item)
                        setShowSpecialties(false)
                      }}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${
                        active
                          ? 'bg-primary text-white'
                          : 'text-ink-secondary hover:bg-primary/5 hover:text-primary'
                      }`}
                    >
                      <span>{item}</span>
                      {active && <Check size={15} className="shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {filtered.length ? (
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
            {filtered.map((person) => (
              <article key={person.id} className="rounded-2xl border border-line bg-white p-4 sm:p-5 shadow-sm">
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-16 sm:w-16 sm:rounded-2xl bg-primary/10 font-bold text-primary">
                    {person.photo ? <img src={person.photo} alt={person.name} className="h-full w-full object-cover"/> : (person.initials || person.name.slice(0,2))}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-ink">{person.name}</h3><span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-700"><Info size={13}/> Profil Simulasi</span></div>
                    <p className="mt-1 text-sm text-ink-muted">{person.title}</p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-ink-muted"><MapPin size={13}/>{person.location || 'Lokasi belum tersedia'}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">{(person.specialties || []).slice(0,3).map((tag) => <span key={tag} className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] text-primary">{tag}</span>)}</div>
                <button onClick={() => setSelected(person)} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl sm:mt-5 border border-primary/20 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5">Lihat profil psikolog <ArrowRight size={16}/></button>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-white p-6 text-center sm:p-10">
            <Users size={32} className="mx-auto text-primary"/>
            <h3 className="mt-3 font-bold text-ink">Belum ada psikolog yang tersedia</h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-ink-muted">Profil yang ditampilkan merupakan data simulasi untuk presentasi MOODMAP, bukan daftar psikolog sungguhan.</p>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div><p className="text-xs font-bold tracking-widest text-primary">TIDAK HARUS SELALU KE PSIKOLOG</p><h2 className="mt-1 break-words break-words text-lg font-bold text-ink sm:text-xl sm:text-2xl">Dukungan Terdekat</h2><p className="mt-1 text-sm text-ink-muted">Kamu juga bisa mulai dari orang yang kamu percaya.</p></div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 md:grid-cols-3">
          {supportOptions.map((item) => { const Icon = item.icon; return <button key={item.id} onClick={() => setSupport(item)} className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-white p-3 text-left sm:rounded-2xl sm:p-4 hover:border-primary/30"><span className="rounded-xl bg-primary/10 p-3 text-primary"><Icon size={21}/></span><span className="min-w-0 flex-1"><strong className="block text-sm text-ink">{item.title}</strong><small className="text-xs text-ink-muted">{item.subtitle}</small></span><ArrowRight size={17} className="text-ink-muted"/></button> })}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-4 sm:p-5 sm:p-6">
        <div className="flex items-start gap-3"><MessageCircle size={22} className="mt-1 text-primary"/><div className="flex-1"><p className="text-xs font-bold tracking-widest text-primary">BANTUAN TAMBAHAN</p><h2 className="mt-1 font-bold text-ink">Bingung harus mulai bicara dari mana?</h2><p className="mt-1 text-sm text-ink-muted">Gunakan contoh kalimat untuk membantu menyampaikan apa yang kamu rasakan.</p><button onClick={() => setShowMessages((v) => !v)} className="mt-3 text-sm font-semibold text-primary">{showMessages ? 'Tutup contoh pesan' : 'Lihat contoh pesan'}</button>
          {showMessages && <div className="mt-4 rounded-xl bg-background p-4"><p className="text-sm leading-6 text-ink">{suggestedMessages[messageIndex]}</p><div className="mt-3 flex items-center gap-2"><button onClick={() => setMessageIndex((i) => (i + suggestedMessages.length - 1) % suggestedMessages.length)} className="rounded-lg border border-line bg-white p-2"><ChevronLeft size={16}/></button><span className="text-xs text-ink-muted">{messageIndex + 1}/{suggestedMessages.length}</span><button onClick={() => setMessageIndex((i) => (i + 1) % suggestedMessages.length)} className="rounded-lg border border-line bg-white p-2"><ChevronRight size={16}/></button><button onClick={copyMessage} className="ml-auto inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white"><Copy size={14}/>{copied ? 'Tersalin' : 'Salin contoh pesan'}</button></div></div>}
        </div></div>
      </section>

      <section className="flex items-start gap-3 rounded-xl border border-line bg-white p-3 text-xs leading-6 sm:p-4 text-ink-muted"><Info size={17} className="mt-0.5 shrink-0"/><p><strong>Informasi layanan:</strong> MOODY Konsul merupakan sarana informasi dan akses dukungan, bukan pengganti diagnosis atau pemeriksaan langsung oleh tenaga profesional.</p></section>
      <p className="flex items-center justify-center gap-2 text-center text-xs text-ink-muted"><ShieldCheck size={14}/> Kamu tidak perlu mengisi MOODY Quest terlebih dahulu untuk mengakses MOODY Konsul.</p>
    </div>
  )
}

