import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PairExplorer } from '@/components/mbti/PairExplorer'
import { GROUPS } from '@/data/mbti'
import { typeByCode } from '@/data/types'
import { SKIN } from '@/lib/theme'

export const metadata: Metadata = { title: 'Khám phá MBTI', description: 'Bốn cặp đặc điểm E/I, S/N, T/F, J/P và 16 nhóm tính cách MBTI dành cho học sinh.' }

const CROWD = ['entj', 'infp', 'estp', 'isfj', 'entp', 'infj', 'istj', 'esfp', 'intp', 'enfj', 'istp', 'esfj', 'intj', 'enfp', 'estj', 'isfp']

export default function Page() {
  return (
    <>
      <section className="overflow-hidden pt-14 lg:pt-20">
        <div className="wrap lg:text-center">
          <h1 className="title-xl">Gặp 16 người bạn MBTI</h1>
          <p className="mx-auto mt-5 max-w-[62ch] text-lg leading-relaxed text-navy-soft">
            MBTI mô tả cách mỗi người lấy năng lượng, tiếp nhận thông tin, ra quyết định và sắp xếp cuộc sống. Chạm vào một nhân vật để làm quen.
          </p>
        </div>
        <div className="mt-8 overflow-x-auto pb-1 pt-4">
          <ul className="mx-auto flex w-max items-end px-6 [--w:150px] lg:[--w:clamp(118px,11.4vw,190px)]">
            {CROWD.map((c, i) => (
              <li key={c} style={{ zIndex: i % 2 ? 1 : 2 }} className="relative -mx-[calc(var(--w)*0.24)] hover:!z-10 focus-within:!z-10">
                <Link href={`/kham-pha-mbti/${c}`} aria-label={`${c.toUpperCase()}, ${typeByCode(c)!.name}`} className="group pointer-events-none block">
                  <span className="pointer-events-auto absolute inset-x-[24%] inset-y-0 z-10" />
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1 rounded-full bg-navy px-3 py-1 text-sm font-bold text-cream opacity-0 transition group-hover:-translate-y-4 group-hover:opacity-100 group-focus-visible:opacity-100">{c.toUpperCase()}</span>
                  <Image src={`/img/type-${c}.webp`} alt="" width={720} height={720} sizes="190px" loading="eager" className={`w-[var(--w)] max-w-none origin-bottom transition duration-300 ease-out-soft group-hover:scale-110 ${i % 2 ? 'mb-5' : ''}`} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="h-5 bg-lavender" />
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="title-lg max-w-[20ch]">Bốn câu hỏi tạo nên một mã tính cách</h2>
        <p className="mt-4 max-w-[62ch] text-lg text-navy-soft">Mỗi chữ cái trong mã, ví dụ I-N-F-P, là câu trả lời cho một câu hỏi. Chọn từng cặp để thấy hai phía khác nhau ra sao.</p>
        <PairExplorer />
      </section>

      {Object.values(GROUPS).map((g, i) => {
        const skin = SKIN[g.id]
        return (
          <section key={g.id} id={g.id} className={`${skin.band} overflow-hidden`}>
            <div className="wrap pt-16 lg:pt-24">
              <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <Image src={`/img/group-${g.id}.webp`} alt={`Hòn đảo ${g.place} của ${g.vi}`} width={900} height={1060} sizes="(min-width:1024px) 460px, 80vw" className="float mx-auto w-full max-w-[20rem] lg:max-w-[27rem]" />
                <div>
                  <h2 className="title-lg">{g.en}</h2>
                  <p className="mt-1 text-xl font-semibold">{g.vi} ({g.letters})</p>
                  <p className={`mt-5 max-w-[54ch] text-lg leading-relaxed ${skin.soft}`}>{g.about}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">{g.marks.map((m) => <li key={m} className="rounded-full border-2 border-current/25 px-4 py-1.5 font-semibold">{m}</li>)}</ul>
                </div>
              </div>
              <ul className="mt-12 grid grid-cols-2 items-end gap-x-2 gap-y-10 lg:grid-cols-4">
                {g.types.map((code) => {
                  const t = typeByCode(code)!
                  return (
                    <li key={code}>
                      <Link href={`/kham-pha-mbti/${code.toLowerCase()}`} className="group flex h-full flex-col text-center">
                        <span className="text-2xl font-extrabold tracking-tight">{code}</span>
                        <span className="font-semibold">{t.name}</span>
                        <span className={`mx-auto mt-1 block min-h-[3em] max-w-[24ch] mb-8 text-[15px] leading-normal ${skin.soft}`}>{t.tagline}</span>
                        <Image src={`/img/type-${code.toLowerCase()}.webp`} alt={`Nhân vật ${t.name}`} width={720} height={720} sizes="(min-width:1024px) 300px, 50vw" className="-mb-[5%] mt-auto w-full origin-bottom scale-110 transition duration-500 ease-out-soft group-hover:scale-[1.2]" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        )
      })}

      <section className="wrap flex flex-col items-start gap-8 py-20 lg:flex-row lg:items-center lg:justify-between lg:py-28">
        <h2 className="title-lg max-w-[18ch]">Đoán xem bạn là ai trong số này?</h2>
        <Link href="/trac-nghiem" className="btn btn-main px-8 text-lg">Làm trắc nghiệm <ArrowRight size={20} /></Link>
      </section>
    </>
  )
}
