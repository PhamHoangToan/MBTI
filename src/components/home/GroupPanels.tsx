'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { GROUPS } from '@/data/mbti'
import { SKIN } from '@/lib/theme'

/** Bốn cánh cửa: chạm hoặc rê chuột để mở rộng một nhóm. */
export function GroupPanels() {
  const [open, setOpen] = useState('analysts')
  return (
    <div className="flex flex-col gap-3 lg:h-[600px] lg:flex-row">
      {Object.values(GROUPS).map((g) => {
        const on = open === g.id
        return (
          <section key={g.id} onMouseEnter={() => matchMedia('(min-width: 1024px)').matches && setOpen(g.id)}
            className={`${SKIN[g.id].band} relative overflow-hidden rounded-[2rem] transition-[flex-grow,height] duration-700 ease-out-soft lg:h-full lg:basis-0 ${on ? 'h-[540px] lg:grow-[3.4]' : 'h-24 lg:grow'}`}>
            <Image src={`/img/group-${g.id}.webp`} alt="" width={900} height={1060} sizes="(min-width:1024px) 420px, 280px"
              className={`absolute transition-all duration-700 ease-out-soft ${on ? 'bottom-6 right-1/2 w-60 translate-x-1/2 lg:right-6 lg:w-[23rem] lg:translate-x-0' : 'bottom-[-60px] right-2 w-28 translate-x-0 lg:bottom-6 lg:right-1/2 lg:w-48 lg:translate-x-1/2'}`} />
            <button type="button" onClick={() => setOpen(g.id)} aria-expanded={on} className="absolute inset-x-0 top-0 z-10 p-6 text-left focus-visible:outline-offset-[-6px] lg:p-8">
              <span className="block text-2xl font-extrabold tracking-tight lg:text-[1.7rem]">{g.en}</span>
              <span className={`block font-medium ${SKIN[g.id].soft}`}>{g.vi}</span>
            </button>
            <div className={`absolute left-6 right-6 top-[6.2rem] transition duration-500 lg:left-8 lg:right-auto lg:top-32 lg:w-60 ${on ? 'delay-200' : 'pointer-events-none invisible opacity-0'}`}>
              <p className="text-lg font-semibold leading-snug">{g.line}</p>
              <p className={`mt-2 ${SKIN[g.id].soft}`}>{g.types.join(', ')}</p>
              <Link href={`/kham-pha-mbti#${g.id}`} className="link mt-4">Gặp cả nhóm <ArrowRight size={18} /></Link>
            </div>
          </section>
        )
      })}
    </div>
  )
}
