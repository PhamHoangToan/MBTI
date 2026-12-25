'use client'
import { Check } from 'lucide-react'
import { KEYS, useStored } from '@/lib/store'

export function Practice({ slug, title, steps }: { slug: string; title: string; steps: string[] }) {
  const { value, set } = useStored<Record<string, number[]>>(KEYS.practice)
  const done = value?.[slug] ?? []
  const toggle = (i: number) => set({ ...value, [slug]: done.includes(i) ? done.filter((x) => x !== i) : [...done, i] })
  return (
    <section className="rounded-[2rem] bg-sun p-7 md:p-10">
      <h2 className="text-3xl">Thử ngay: {title}</h2>
      <ul className="mt-6 space-y-1">
        {steps.map((s, i) => (
          <li key={s}>
            <label className="flex cursor-pointer items-center gap-4 rounded-2xl py-3 text-lg">
              <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} className="peer sr-only" />
              <span className="grid size-8 shrink-0 place-items-center rounded-full border-[3px] border-navy bg-white text-transparent transition peer-checked:bg-navy peer-checked:text-sun peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-purple"><Check size={18} strokeWidth={4} aria-hidden /></span>
              <span className="peer-checked:line-through peer-checked:decoration-2">{s}</span>
            </label>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-4 font-semibold">{done.length === steps.length ? 'Bạn đã làm xong. Hãy để ý xem mình thấy khác gì.' : `Đã làm ${done.length} trên ${steps.length} bước`}</p>
    </section>
  )
}
