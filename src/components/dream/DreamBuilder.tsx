'use client'
import { Plus, X } from 'lucide-react'
import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { DownloadButton } from '@/components/DownloadButton'
import { ScaledStage } from '@/components/ScaledStage'
import { CAREERS, careerBySlug, FIELDS } from '@/data/careers'
import { QUESTIONS } from '@/data/questions'
import { score, type Answers } from '@/lib/scoring'
import { KEYS, useStored, type Dream } from '@/lib/store'
import { DREAM_SIZE, DreamPoster } from './DreamPoster'

const EMPTY: Dream = { name: '', dream: '', career: '', otherCareer: '', year1: '', year3: '', skills: [] }
const MAX_SKILLS = 5
const COMMON = ['Tiếng Anh', 'Giao tiếp', 'Quản lý thời gian', 'Tự học', 'Làm việc nhóm']

function Step({ mark, title, hint, children }: { mark: string; title: string; hint: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-cream/20 py-7">
      <legend className="float-left mb-1 w-full text-2xl font-bold tracking-tight"><span className={`mr-3 inline-block size-4 rounded-full ${mark}`} aria-hidden />{title}</legend>
      <p className="clear-both mb-4 text-cream/75">{hint}</p>
      {children}
    </fieldset>
  )
}

export function DreamBuilder() {
  const stored = useStored<Dream>(KEYS.dream)
  const answers = useStored<Answers>(KEYS.result)
  const d: Dream = { ...EMPTY, ...stored.value, skills: Array.isArray(stored.value?.skills) ? stored.value.skills : [] }
  const [skill, setSkill] = useState('')
  const [asking, setAsking] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const avatar = useMemo(() => { try { return answers.value ? score(QUESTIONS, answers.value).code.toLowerCase() : 'enfp' } catch { return 'enfp' } }, [answers.value])

  const patch = (p: Partial<Dream>) => stored.set({ ...d, ...p })
  const add = (s: string) => {
    const v = s.trim()
    if (v && d.skills.length < MAX_SKILLS && !d.skills.some((x) => x.toLowerCase() === v.toLowerCase())) patch({ skills: [...d.skills, v] })
    setSkill('')
  }
  const suggestions = [...new Set([...(careerBySlug(d.career)?.skills ?? []), ...COMMON])].filter((s) => !d.skills.includes(s)).slice(0, 7)
  const count = (s: string, n: number) => <span className="mt-1 block text-right text-sm tabular-nums text-cream/70">{s.length}/{n}</span>
  const full = d.skills.length >= MAX_SKILLS

  return (
    <div className="wrap grid gap-12 pb-24 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-16">
      <form onSubmit={(e: FormEvent) => e.preventDefault()} aria-busy={!stored.ready}>
        <Step mark="bg-sun" title="Ước mơ" hint="Cứ viết điều bạn thật sự muốn, dù nó lớn đến đâu.">
          <label className="block"><span className="mb-1.5 block font-semibold">Tên của bạn (không bắt buộc)</span>
            <input className="field" value={d.name} maxLength={30} autoComplete="given-name" onChange={(e) => patch({ name: e.target.value })} /></label>
          <label className="mt-4 block"><span className="mb-1.5 block font-semibold">Ước mơ của bạn là gì?</span>
            <textarea className="field resize-none" rows={2} maxLength={90} value={d.dream} placeholder="Ví dụ: Xây một phòng khám miễn phí cho trẻ em vùng cao" onChange={(e) => patch({ dream: e.target.value })} />{count(d.dream, 90)}</label>
          <label className="mt-1 block"><span className="mb-1.5 block font-semibold">Nghề nghiệp mong muốn</span>
            <select className="field" value={d.career} onChange={(e) => patch({ career: e.target.value })}>
              <option value="">Nghề khác hoặc chưa chắc chắn</option>
              {FIELDS.map((f) => <optgroup key={f} label={f}>{CAREERS.filter((c) => c.field === f).map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</optgroup>)}
            </select></label>
          {!d.career && <label className="mt-3 block"><span className="mb-1.5 block font-semibold">Hoặc tự nhập tên nghề</span>
            <input className="field" value={d.otherCareer} maxLength={32} placeholder="Ví dụ: Nhà thiên văn học" onChange={(e) => patch({ otherCareer: e.target.value })} /></label>}
        </Step>

        <Step mark="bg-cream" title="Sau 3 năm" hint="Bạn muốn mình đang ở đâu, làm được điều gì?">
          <label className="block"><span className="sr-only">Mục tiêu trong 3 năm</span>
            <textarea className="field resize-none" rows={2} maxLength={80} value={d.year3} placeholder="Ví dụ: Đỗ khối B và đạt IELTS 6.5" onChange={(e) => patch({ year3: e.target.value })} />{count(d.year3, 80)}</label>
        </Step>

        <Step mark="bg-lavender" title="Sau 1 năm" hint="Chọn một việc đo đếm được, để cuối năm biết mình đã làm xong chưa.">
          <label className="block"><span className="sr-only">Mục tiêu trong 1 năm</span>
            <textarea className="field resize-none" rows={2} maxLength={80} value={d.year1} placeholder="Ví dụ: Điểm trung bình môn Sinh từ 8,5 trở lên" onChange={(e) => patch({ year1: e.target.value })} />{count(d.year1, 80)}</label>
        </Step>

        <Step mark="bg-mint" title="Kỹ năng cần phát triển" hint={`Chọn tối đa ${MAX_SKILLS} kỹ năng để bắt đầu rèn từ hôm nay.`}>
          {d.skills.length > 0 && <ul className="mb-4 flex flex-wrap gap-2">{d.skills.map((s) => <li key={s}><button type="button" onClick={() => patch({ skills: d.skills.filter((x) => x !== s) })} aria-label={`Bỏ kỹ năng ${s}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-mint px-4 font-semibold text-navy hover:bg-white">{s}<X size={17} /></button></li>)}</ul>}
          <div className="flex gap-2">
            <input aria-label="Thêm kỹ năng khác" className="field" value={skill} maxLength={24} disabled={full} placeholder={full ? 'Đã đủ kỹ năng' : 'Tự nhập kỹ năng khác'} onChange={(e) => setSkill(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); add(skill) } }} />
            <button type="button" onClick={() => add(skill)} disabled={full || !skill.trim()} className="btn btn-sun shrink-0">Thêm</button>
          </div>
          {!full && <div className="mt-3 flex flex-wrap gap-2">{suggestions.map((s) => <button key={s} type="button" onClick={() => add(s)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-cream/30 px-4 font-medium hover:border-mint hover:text-mint"><Plus size={17} />{s}</button>)}</div>}
        </Step>
      </form>

      <div className="lg:sticky lg:top-[88px] lg:self-start">
        <div className="mx-auto lg:max-w-[calc((100svh-190px)*0.667)]">
          <div className="rounded-[1.75rem] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] ring-1 ring-cream/20"><ScaledStage {...DREAM_SIZE} stageRef={stage} label="Bản đồ ước mơ, xem trước"><DreamPoster d={d} avatar={avatar} /></ScaledStage></div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <DownloadButton target={stage} {...DREAM_SIZE} filename="ban-do-uoc-mo.png" className="btn-sun" disabled={!d.dream.trim()}>Tải bản đồ (PNG)</DownloadButton>
            {asking ? (
              <span className="flex items-center gap-4">Xóa hết nội dung?
                <button type="button" className="link" onClick={() => { stored.set(null); setAsking(false) }}>Xóa</button>
                <button type="button" className="link" onClick={() => setAsking(false)}>Giữ lại</button>
              </span>
            ) : <button type="button" onClick={() => setAsking(true)} className="link">Làm bản đồ mới</button>}
          </div>
          <p className="mt-3 text-[15px] text-cream/75">{d.dream.trim() ? 'Nội dung được tự động lưu trên máy này.' : 'Viết ước mơ của bạn trước để tải được bản đồ.'}</p>
        </div>
      </div>
    </div>
  )
}
