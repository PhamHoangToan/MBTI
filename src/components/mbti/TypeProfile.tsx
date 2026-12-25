import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Sprout } from 'lucide-react'
import type { ReactNode } from 'react'
import { careersFor } from '@/data/careers'
import { groupOf, POLES } from '@/data/mbti'
import type { TypeInfo } from '@/data/types'
import type { Pole } from '@/lib/scoring'
import { SKIN } from '@/lib/theme'

/** Hồ sơ một nhóm tính cách, dùng cho cả trang giới thiệu lẫn trang kết quả. */
export function TypeProfile({ type, intro, actions, chart }: { type: TypeInfo; intro?: string; actions?: ReactNode; chart?: ReactNode }) {
  const g = groupOf(type.code)
  const skin = SKIN[g.id]
  return (
    <article>
      <header className={`${skin.band} overflow-hidden`}>
        <div className="wrap grid items-end lg:grid-cols-[1.15fr_1fr]">
          <div className="relative z-10 pt-12 lg:self-center lg:py-20">
            {intro && <p className="mb-3 text-lg font-semibold">{intro}</p>}
            <h1>
              <span className="block text-[clamp(5rem,15vw,11rem)] leading-[0.95] tracking-[-0.05em]">{type.code}</span>
              <span className="mt-3 block text-[clamp(1.8rem,3.6vw,2.9rem)]">{type.name}</span>
            </h1>
            <p className="mt-2 text-lg font-semibold"><Link href={`/kham-pha-mbti#${g.id}`} className="underline decoration-2 underline-offset-4">{g.vi} ({g.en})</Link></p>
            <p className={`mt-6 max-w-[56ch] text-lg leading-relaxed ${skin.soft}`}>{type.summary}</p>
            {actions && <div className="mt-8 flex flex-wrap items-center gap-4">{actions}</div>}
          </div>
          <Image src={`/img/type-${type.code.toLowerCase()}.webp`} alt={`Nhân vật đại diện ${type.code}, ${type.name}`} width={720} height={720} priority sizes="(min-width:1024px) 620px, 100vw" className="pointer-events-none -mb-[5%] w-full origin-bottom scale-110 lg:scale-125" />
        </div>
      </header>

      {chart}

      <section className="wrap py-16 lg:py-24">
        <h2 className="title-lg">Đặc điểm nổi bật</h2>
        <dl className="mt-8 grid border-t-2 border-navy sm:grid-cols-2 lg:grid-cols-4">
          {type.traits.map(([t, d]) => <div key={t} className="border-b border-navy/15 py-6 pr-6"><dt className="text-xl font-bold tracking-tight">{t}</dt><dd className="mt-1 text-navy-soft">{d}</dd></div>)}
        </dl>
        <p className="mt-6 text-navy-soft">Mã {type.code} gồm {type.code.split('').map((p) => `${POLES[p as Pole].vi} (${p})`).join(', ')}.</p>
      </section>

      <section className="wrap grid gap-4 pb-16 lg:grid-cols-[1.25fr_1fr] lg:pb-24">
        <div className="rounded-[2rem] bg-mint p-7 lg:p-12">
          <h2 className="text-3xl lg:text-4xl">Thế mạnh</h2>
          <ul className="mt-7 space-y-4">{type.strengths.map((s) => <li key={s} className="flex gap-3 text-lg font-medium leading-snug"><Check className="mt-0.5 shrink-0" strokeWidth={3} size={22} aria-hidden />{s}</li>)}</ul>
        </div>
        <div className="rounded-[2rem] border-2 border-navy/12 p-7 lg:p-10">
          <h2 className="text-2xl lg:text-3xl">Điểm cần cải thiện</h2>
          <ul className="mt-6 space-y-4">{type.improve.map((s) => <li key={s} className="flex gap-3 leading-relaxed"><Sprout className="mt-0.5 shrink-0 text-purple" size={22} aria-hidden />{s}</li>)}</ul>
        </div>
      </section>

      <section className="bg-lavender">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <h2 className="title-lg">Phong cách học tập</h2>
            <ul className="mt-7 divide-y divide-navy/15 text-lg">{type.learning.map((s) => <li key={s} className="py-4 leading-relaxed">{s}</li>)}</ul>
          </div>
          <div>
            <h2 className="title-lg">Khi làm việc nhóm</h2>
            <p className="mt-7 text-2xl font-bold tracking-tight text-purple-ink">Vai trò hợp với bạn: {type.teamRole.charAt(0).toLowerCase() + type.teamRole.slice(1)}</p>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed">{type.teamwork}</p>
          </div>
        </div>
      </section>

      <section className="wrap py-16 lg:py-24">
        <h2 className="title-lg max-w-[20ch]">Gợi ý phát triển bản thân</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {type.growth.map((s, i) => <li key={s}><span className="block text-lg font-bold text-purple-ink">Tuần {i + 1}</span><span className="mt-2 block text-xl font-semibold leading-snug">{s}</span></li>)}
        </ol>
      </section>

      <section className="bg-sun">
        <div className="wrap py-16 lg:py-24">
          <h2 className="title-lg">Nghề để tìm hiểu thêm</h2>
          <p className="mt-4 max-w-[64ch] text-lg text-navy/80">Đây là gợi ý để bạn tham khảo. MBTI không quyết định nghề nghiệp, và bạn có thể làm tốt cả những nghề không có trong danh sách này.</p>
          <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-6">
            {careersFor(type.code).map((c) => (
              <li key={c.slug} className="w-[calc(50%-0.5rem)] sm:w-40">
                <Link href={`/nghe-nghiep?nghe=${c.slug}`} className="group block text-center font-semibold">
                  <Image src={`/img/career-${c.slug}.webp`} alt="" width={420} height={420} sizes="160px" className="mx-auto w-32 transition duration-300 group-hover:-translate-y-2" />
                  <span className="mt-2 block underline decoration-transparent underline-offset-4 group-hover:decoration-current">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`/nghe-nghiep?nhom=${type.code}`} className="btn btn-dark mt-10">Xem nghề gợi ý cho {type.code} <ArrowRight size={20} /></Link>
        </div>
      </section>
    </article>
  )
}
