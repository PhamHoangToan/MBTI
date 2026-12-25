'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ArrowRight, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { CAREERS, careerBySlug, FIELDS, type Career } from '@/data/careers'
import { GROUPS } from '@/data/mbti'
import { typeByCode } from '@/data/types'
import { KEYS, useStored, type Dream } from '@/lib/store'

/** Bỏ dấu để gõ "bac si" vẫn tìm ra "Bác sĩ". */
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
const haystack = new Map(CAREERS.map((c) => [c.slug, plain([c.name, c.field, c.short, c.about, ...c.skills, ...c.subjects].join(' '))]))

export function CareerExplorer() {
  const params = useSearchParams()
  const path = usePathname()
  const router = useRouter()
  const nhom = params.get('nhom')?.toUpperCase() ?? ''
  const type = typeByCode(nhom) ? nhom : ''
  const field = params.get('linh-vuc') ?? ''
  const open = careerBySlug(params.get('nghe') ?? '')
  const [query, setQuery] = useState('')

  const set = (key: string, value: string) => {
    const p = new URLSearchParams(params)
    if (value) p.set(key, value); else p.delete(key)
    router.replace(p.size ? `${path}?${p}` : path, { scroll: false })
  }

  const words = plain(query).split(/\s+/).filter(Boolean)
  const list = CAREERS.filter((c) => (!field || c.field === field) && (!type || c.types.includes(type)) && words.every((w) => haystack.get(c.slug)!.includes(w)))
  const filtered = !!(field || type || words.length)
  const clear = () => { setQuery(''); router.replace(path, { scroll: false }) }

  return (
    <div className="wrap pb-24">
      <div className="relative z-10 -mt-8 grid gap-3 rounded-[2rem] bg-white p-4 shadow-[0_18px_50px_-24px_rgb(37_38_58/0.4)] md:grid-cols-[1fr_300px] md:p-5">
        <label className="relative block">
          <span className="sr-only">Tìm nghề nghiệp</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-soft" size={22} aria-hidden />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm theo tên nghề, kỹ năng, môn học" className="field !pl-12" />
        </label>
        <label className="block">
          <span className="sr-only">Lọc theo nhóm tính cách</span>
          <select value={type} onChange={(e) => set('nhom', e.target.value)} className="field">
            <option value="">Mọi nhóm tính cách</option>
            {Object.values(GROUPS).map((g) => <optgroup key={g.id} label={g.vi}>{g.types.map((t) => <option key={t} value={t}>{t} – {typeByCode(t)!.name}</option>)}</optgroup>)}
          </select>
        </label>
        <div className="flex flex-wrap gap-2 md:col-span-2" role="group" aria-label="Lọc theo lĩnh vực">
          {['', ...FIELDS].map((f) => <button key={f} type="button" aria-pressed={field === f} onClick={() => set('linh-vuc', f)} className="min-h-11 rounded-full bg-cream px-4 font-medium transition hover:bg-lavender aria-pressed:bg-navy aria-pressed:text-cream">{f || 'Tất cả'}</button>)}
        </div>
      </div>

      <div className="mt-8 flex min-h-12 flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-lg"><strong>{list.length} nghề</strong>{type && ` gợi ý cho ${type}`}</p>
        {filtered && <button type="button" onClick={clear} className="link"><X size={18} /> Bỏ bộ lọc</button>}
      </div>

      {list.length ? (
        <ul className="mt-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {list.map((c) => (
            <li key={c.slug}>
              <button type="button" onClick={() => set('nghe', c.slug)} className="group flex h-full w-full flex-col text-center">
                {/* Món đồ đứng trên một tấm kệ liền mạch */}
                <span className="block w-full border-b-[14px] border-sun px-4 pt-8">
                  <Image src={`/img/career-${c.slug}.webp`} alt="" width={420} height={420} sizes="200px" className="mx-auto w-full max-w-48 origin-bottom transition duration-400 ease-out-soft group-hover:-translate-y-2 group-hover:scale-105" />
                </span>
                <span className="mt-4 block px-2 text-lg font-bold leading-snug tracking-tight underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-purple">{c.name}</span>
                <span className="mt-1 block px-3 pb-4 text-[15px] text-navy-soft">{c.short}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-16 text-center">
          <Image src="/img/career-data.webp" alt="" width={420} height={420} sizes="180px" className="mx-auto w-44" />
          <p className="mt-4 text-xl font-bold">Chưa có nghề nào khớp với lựa chọn này</p>
          <button type="button" onClick={clear} className="btn btn-main mt-5">Xem lại tất cả nghề</button>
        </div>
      )}
      <CareerDialog career={open} type={type} onClose={() => set('nghe', '')} />
    </div>
  )
}

function CareerDialog({ career, type, onClose }: { career?: Career; type: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const router = useRouter()
  const dream = useStored<Dream>(KEYS.dream)
  useEffect(() => {
    const d = ref.current!
    if (career && !d.open) d.showModal()
    if (!career && d.open) d.close()
  }, [career])
  const choose = () => {
    if (!career) return
    dream.set({ name: '', dream: '', year1: '', year3: '', skills: [], ...dream.value, otherCareer: '', career: career.slug })
    router.push('/ban-do-uoc-mo')
  }
  return (
    <dialog ref={ref} onClose={() => career && onClose()} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-labelledby="ten-nghe"
      className="m-auto max-h-[92dvh] w-[min(60rem,calc(100%-1.5rem))] overflow-auto overscroll-contain rounded-[2rem] bg-cream p-0 text-navy">
      {career && (
        <div className="grid md:grid-cols-[0.8fr_1.2fr]">
          <button type="button" onClick={() => ref.current?.close()} aria-label="Đóng" className="absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full bg-white hover:bg-lavender"><X /></button>
          <div className="grid place-items-center bg-sun p-6"><Image src={`/img/career-${career.slug}.webp`} alt="" width={420} height={420} sizes="340px" className="w-44 md:w-full" /></div>
          <div className="p-6 md:p-10">
            <p className="font-semibold text-purple-ink">{career.field}</p>
            <h2 id="ten-nghe" className="mt-1 pr-12 text-3xl md:text-4xl">{career.name}</h2>
            <p className="mt-4 text-lg leading-relaxed">{career.about}</p>
            <dl className="mt-6 space-y-5">
              <div><dt className="font-bold">Một ngày làm việc</dt><dd className="mt-1 leading-relaxed text-navy-soft">{career.day}</dd></div>
              <div><dt className="font-bold">Kỹ năng cần thiết</dt><dd className="mt-2 flex flex-wrap gap-2">{career.skills.map((s) => <span key={s} className="rounded-full bg-mint px-3.5 py-1.5 font-medium">{s}</span>)}</dd></div>
              <div><dt className="font-bold">Môn học liên quan</dt><dd className="mt-1 text-navy-soft">{career.subjects.join(', ')}</dd></div>
              <div><dt className="font-bold">Nhóm tính cách thường thấy hứng thú</dt><dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">{career.types.map((t) => <Link key={t} href={`/kham-pha-mbti/${t.toLowerCase()}`} className={`link py-1 ${t === type ? 'text-purple-ink' : ''}`}>{t}</Link>)}</dd></div>
            </dl>
            <p className="mt-5 text-[15px] text-navy-soft">Không thấy mã của mình ở đây? Không sao cả. Sở thích, năng lực và sự rèn luyện mới là điều quyết định.</p>
            <button type="button" onClick={choose} className="btn btn-main mt-6">Đưa vào bản đồ ước mơ <ArrowRight size={20} /></button>
          </div>
        </div>
      )}
    </dialog>
  )
}
