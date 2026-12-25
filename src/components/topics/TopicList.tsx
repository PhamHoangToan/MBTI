'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { TOPICS } from '@/data/topics'

/** Mục lục chữ lớn; hình minh họa đổi theo dòng đang chọn. */
export function TopicList() {
  const [on, setOn] = useState(0)
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
      <ul className="border-t-2 border-navy">
        {TOPICS.map((t, i) => (
          <li key={t.slug} className="border-b border-navy/20">
            <Link href={`/goc-kien-thuc/${t.slug}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className="group flex items-center gap-4 py-5 lg:py-6">
              <Image src={`/img/topic-${t.img}.webp`} alt="" width={640} height={640} sizes="80px" className="size-20 shrink-0 object-contain lg:hidden" />
              <span className="grow transition-transform duration-300 ease-out-soft lg:group-hover:translate-x-4">
                <span className="block text-[clamp(1.4rem,3.2vw,2.6rem)] font-extrabold leading-tight tracking-tight">{t.title}</span>
                <span className="mt-1 block text-lg text-navy/75">{t.hook}</span>
              </span>
              <span className="shrink-0 self-start pt-2 font-medium text-navy/75">{t.minutes} phút</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden aspect-square lg:block" aria-hidden>
        {TOPICS.map((t, i) => <Image key={t.slug} src={`/img/topic-${t.img}.webp`} alt="" fill loading={i ? 'lazy' : 'eager'} sizes="440px" className={`object-contain transition duration-500 ease-out-soft ${i === on ? '' : 'translate-y-8 scale-90 opacity-0'}`} />)}
      </div>
    </div>
  )
}
