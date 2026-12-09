import { useCallback, useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Edit3, Plus, RefreshCw, ShieldCheck, Trash2, X } from 'lucide-react'
import { supabase } from '../../config/supabase'

const EMPTY_FORM = {
  name: '', title: 'Psikolog', initials: '', photo_url: '', description: '',
  specialtiesText: '', education: '', experience: '', servicesText: '',
  methodsText: 'Online', location: '', address: '', scheduleText: '',
  price_label: 'Hubungi penyedia layanan', whatsapp: '',
  is_demo: true, is_verified: false, is_published: false, contact_enabled: false,
}

const splitLines = (value) => value.split('\n').map((v) => v.trim()).filter(Boolean)
const splitComma = (value) => value.split(',').map((v) => v.trim()).filter(Boolean)

function toForm(row) {
  return {
    ...EMPTY_FORM,
    ...row,
    photo_url: row.photo_url || '',
    specialtiesText: (row.specialties || []).join(', '),
    servicesText: (row.services || []).join('\n'),
    methodsText: (row.consultation_methods || []).join(', '),
    scheduleText: (row.schedule || []).map((v) => `${v.day} | ${v.time}`).join('\n'),
  }
}

function toPayload(form, userId) {
  const schedule = splitLines(form.scheduleText).map((line) => {
    const [day, ...time] = line.split('|')
    return { day: day.trim(), time: time.join('|').trim() }
  }).filter((v) => v.day && v.time)

  return {
    name: form.name.trim(),
    title: form.title.trim(),
    initials: form.initials.trim() || form.name.trim().slice(0, 2).toUpperCase(),
    photo_url: form.photo_url.trim() || null,
    description: form.description.trim(),
    specialties: splitComma(form.specialtiesText),
    education: form.education.trim(),
    experience: form.experience.trim(),
    services: splitLines(form.servicesText),
    consultation_methods: splitComma(form.methodsText),
    location: form.location.trim(),
    address: form.address.trim(),
    schedule,
    price_label: form.price_label.trim(),
    whatsapp: form.whatsapp.replace(/\D/g, '') || null,
    is_demo: Boolean(form.is_demo),
    is_verified: Boolean(form.is_verified) && !form.is_demo,
    is_published: Boolean(form.is_published) && Boolean(form.is_verified) && !form.is_demo,
    contact_enabled: Boolean(form.contact_enabled) && Boolean(form.is_verified) && !form.is_demo,
    created_by: userId,
  }
}

export default function AdminKonsulPage() {
  const [user, setUser] = useState(null)
  const [rows, setRows] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const isAdmin = user?.app_metadata?.role === 'admin'

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    if (!supabase) {
      setError('Supabase belum dikonfigurasi.')
      setLoading(false)
      return
    }
    const { data: authData, error: authError } = await supabase.auth.getUser()
    if (authError || !authData?.user) {
      setError('Silakan login kembali.')
      setLoading(false)
      return
    }
    setUser(authData.user)
    if (authData.user.app_metadata?.role !== 'admin') {
      setLoading(false)
      return
    }
    const { data, error: queryError } = await supabase
      .from('psychologists').select('*').order('created_at', { ascending: false })
    if (queryError) setError(queryError.message)
    else setRows(data || [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  function startCreate() {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setShowForm(true)
    setNotice('')
  }

  function startEdit(row) {
    setEditingId(row.id)
    setForm(toForm(row))
    setShowForm(true)
    setNotice('')
  }

  async function save(event) {
    event.preventDefault()
    if (!form.name.trim()) {
      setError('Nama psikolog wajib diisi.')
      return
    }
    setSaving(true)
    setError('')
    setNotice('')
    const payload = toPayload(form, user.id)
    const query = editingId
      ? supabase.from('psychologists').update(payload).eq('id', editingId)
      : supabase.from('psychologists').insert(payload)
    const { error: saveError } = await query
    if (saveError) setError(saveError.message)
    else {
      setNotice(editingId ? 'Profil berhasil diperbarui.' : 'Profil berhasil ditambahkan.')
      setShowForm(false)
      setEditingId(null)
      setForm(EMPTY_FORM)
      await load()
    }
    setSaving(false)
  }

  async function remove(row) {
    if (!window.confirm(`Hapus profil "${row.name}"? Tindakan ini tidak dapat dibatalkan.`)) return
    const { error: deleteError } = await supabase.from('psychologists').delete().eq('id', row.id)
    if (deleteError) setError(deleteError.message)
    else {
      setNotice('Profil berhasil dihapus.')
      await load()
    }
  }

  async function updateFlags(row, changes) {
    const safeChanges = { ...changes }
    if (row.is_demo) {
      safeChanges.is_verified = false
      safeChanges.is_published = false
      safeChanges.contact_enabled = false
    }
    if (safeChanges.is_verified === false) {
      safeChanges.is_published = false
      safeChanges.contact_enabled = false
    }
    const { error: updateError } = await supabase.from('psychologists').update(safeChanges).eq('id', row.id)
    if (updateError) setError(updateError.message)
    else {
      setNotice('Status profil diperbarui.')
      await load()
    }
  }

  if (loading) return <div className="py-16 text-center text-sm text-ink-muted">Memeriksa akses administrasi...</div>

  if (!isAdmin) return (
    <div className="mx-auto max-w-xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
      <ShieldCheck className="mx-auto text-amber-700" size={32}/>
      <h1 className="mt-3 text-xl font-bold text-ink">Akses admin diperlukan</h1>
      <p className="mt-2 text-sm leading-6 text-ink-muted">Halaman ini hanya dapat digunakan oleh akun yang memiliki role admin pada Supabase app_metadata. Hubungi pengelola MOODMAP jika kamu membutuhkan akses.</p>
    </div>
  )

  return (
    <main className="mx-auto max-w-6xl space-y-6 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="text-xs font-bold tracking-widest text-primary">PENGELOLAAN DIREKTORI</p><h1 className="mt-2 text-2xl font-bold text-ink">Admin MOODY Konsul</h1><p className="mt-1 text-sm text-ink-muted">Kelola profil, verifikasi, publikasi, dan akses kontak psikolog.</p></div>
        <button onClick={startCreate} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white"><Plus size={17}/> Tambah psikolog</button>
      </header>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
      {notice && <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"><CheckCircle2 size={17}/>{notice}</div>}

      {showForm && (
        <form onSubmit={save} className="space-y-5 rounded-2xl border border-line bg-white p-5">
          <div className="flex items-center justify-between"><h2 className="font-bold text-ink">{editingId ? 'Edit profil psikolog' : 'Tambah psikolog'}</h2><button type="button" onClick={() => setShowForm(false)}><X size={19}/></button></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1 text-sm">Nama lengkap<input required value={form.name} onChange={(e) => setForm({...form,name:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Gelar / profesi<input value={form.title} onChange={(e) => setForm({...form,title:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">URL foto profil<input value={form.photo_url} onChange={(e) => setForm({...form,photo_url:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Lokasi<input value={form.location} onChange={(e) => setForm({...form,location:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm sm:col-span-2">Alamat praktik<input value={form.address} onChange={(e) => setForm({...form,address:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm sm:col-span-2">Deskripsi<textarea rows={3} value={form.description} onChange={(e) => setForm({...form,description:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Pendidikan<input value={form.education} onChange={(e) => setForm({...form,education:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Pengalaman<input value={form.experience} onChange={(e) => setForm({...form,experience:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Keahlian (pisahkan koma)<input value={form.specialtiesText} onChange={(e) => setForm({...form,specialtiesText:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Metode konsultasi (pisahkan koma)<input value={form.methodsText} onChange={(e) => setForm({...form,methodsText:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Layanan (satu per baris)<textarea rows={3} value={form.servicesText} onChange={(e) => setForm({...form,servicesText:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Jadwal (Hari | Jam, satu per baris)<textarea rows={3} value={form.scheduleText} onChange={(e) => setForm({...form,scheduleText:e.target.value})} placeholder={'Senin | 09.00–12.00'} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">Biaya konsultasi<input value={form.price_label} onChange={(e) => setForm({...form,price_label:e.target.value})} className="w-full rounded-lg border border-line px-3 py-2"/></label>
            <label className="space-y-1 text-sm">WhatsApp (format internasional)<input value={form.whatsapp || ''} onChange={(e) => setForm({...form,whatsapp:e.target.value})} placeholder="62812..." className="w-full rounded-lg border border-line px-3 py-2"/></label>
          </div>

          <div className="grid gap-3 rounded-xl bg-background p-4 sm:grid-cols-2">
            {[
              ['is_demo','Profil DEMO / simulasi'],
              ['is_verified','Identitas sudah diverifikasi'],
              ['is_published','Setujui publikasi'],
              ['contact_enabled','Aktifkan kontak WhatsApp'],
            ].map(([key,label]) => <label key={key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(form[key])} onChange={(e) => setForm({...form,[key]:e.target.checked})}/>{label}</label>)}
            <p className="text-xs leading-5 text-ink-muted sm:col-span-2">Profil DEMO tidak dapat diverifikasi, dipublikasikan, atau dihubungi. Publikasi dan kontak memerlukan status verifikasi.</p>
          </div>
          <div className="flex flex-wrap justify-end gap-2"><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-line px-4 py-2 text-sm">Batal</button><button disabled={saving} className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-60">{saving ? 'Menyimpan...' : 'Simpan profil'}</button></div>
        </form>
      )}

      <section className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line p-4"><div><h2 className="font-bold text-ink">Daftar profil psikolog</h2><p className="text-xs text-ink-muted">{rows.length} profil terdaftar</p></div><button onClick={load} className="rounded-lg border border-line p-2" aria-label="Muat ulang"><RefreshCw size={16}/></button></div>
        {rows.length === 0 ? <div className="p-10 text-center text-sm text-ink-muted">Belum ada profil psikolog. Tambahkan profil pertama untuk memulai.</div> : (
          <div className="divide-y divide-line">
            {rows.map((row) => <article key={row.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><strong className="text-sm text-ink">{row.name}</strong>{row.is_demo && <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">DEMO</span>}{row.is_verified && <span className="text-xs text-emerald-700">Terverifikasi</span>}{row.is_published && <span className="text-xs text-primary">Publik</span>}</div><p className="mt-1 text-xs text-ink-muted">{row.title} · {row.location || 'Lokasi belum diisi'}</p></div>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => startEdit(row)} className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-2 text-xs"><Edit3 size={14}/> Edit</button>
                <button onClick={() => updateFlags(row,{is_verified:!row.is_verified})} disabled={row.is_demo} className="rounded-lg border border-line px-3 py-2 text-xs disabled:opacity-40">{row.is_verified ? 'Batalkan verifikasi' : 'Verifikasi'}</button>
                <button onClick={() => updateFlags(row,{is_published:!row.is_published})} disabled={row.is_demo || !row.is_verified} className="rounded-lg border border-line px-3 py-2 text-xs disabled:opacity-40">{row.is_published ? 'Tarik publikasi' : 'Publikasikan'}</button>
                <button onClick={() => updateFlags(row,{contact_enabled:!row.contact_enabled})} disabled={row.is_demo || !row.is_verified} className="rounded-lg border border-line px-3 py-2 text-xs disabled:opacity-40">{row.contact_enabled ? 'Nonaktifkan kontak' : 'Aktifkan kontak'}</button>
                <button onClick={() => remove(row)} className="rounded-lg border border-rose-200 px-3 py-2 text-xs text-rose-700"><Trash2 size={14}/></button>
              </div>
            </article>)}
          </div>
        )}
      </section>
    </main>
  )
}
