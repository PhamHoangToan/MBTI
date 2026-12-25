'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

const STOPS = [
  { href: '/trac-nghiem', img: 'topic-self', title: 'Soi mình', text: 'Trả lời 40 tình huống quen thuộc ở trường và ở nhà.', pos: 'lg:left-0 lg:top-[190px]' },
  { href: '/kham-pha-mbti', img: 'topic-positive', title: 'Hiểu mình', text: 'Đọc về thế mạnh, điểm cần cải thiện và cách học hợp với bạn.', pos: 'lg:left-[26%] lg:top-[10px]' },
  { href: '/nghe-nghiep', img: 'topic-orientation', title: 'Nhìn ra thế giới', text: 'Tìm hiểu 24 nghề, công việc hằng ngày và kỹ năng cần có.', pos: 'lg:left-[52%] lg:top-[210px]' },
  { href: '/ban-do-uoc-mo', img: 'career-founder', title: 'Cất cánh', text: 'Vẽ bản đồ ước mơ với mục tiêu một năm và ba năm.', pos: 'lg:left-[77%] lg:top-0' },
]

export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.65'] })
  const draw = useSpring(scrollYProgress, { stiffness: 70, damping: 22 })
  const scaleY = useTransform(draw, [0, 1], [0.04, 1])
  return (
    <div ref={ref} className="relative mt-12 lg:mt-6 lg:h-[600px]">
      <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="absolute inset-0 hidden size-full lg:block" aria-hidden>
        <path d="M100 300C230 300 250 130 420 130S600 330 750 330 900 120 1060 120" fill="none" stroke="#E9E5FF" strokeWidth="26" strokeLinecap="round" />
        <motion.path d="M100 300C230 300 250 130 420 130S600 330 750 330 900 120 1060 120" fill="none" stroke="#7565C9" strokeWidth="6" strokeLinecap="round" style={{ pathLength: draw }} />
      </svg>
      <div className="absolute bottom-24 left-[52px] top-10 w-2 rounded-full bg-lavender lg:hidden"><motion.div className="size-full origin-top rounded-full bg-purple" style={{ scaleY }} /></div>
      <ol className="space-y-8 lg:space-y-0">
        {STOPS.map((s) => (
          <li key={s.href} className={`relative lg:absolute lg:w-[23%] ${s.pos}`}>
            <Link href={s.href} className="group flex items-center gap-5 lg:block">
              <Image src={`/img/${s.img}.webp`} alt="" width={420} height={420} sizes="210px" className="size-28 shrink-0 object-contain transition duration-500 ease-out-soft group-hover:-translate-y-2 group-hover:rotate-3 lg:size-52" />
              <span className="block">
                <span className="block text-xl font-bold tracking-tight underline decoration-transparent decoration-2 underline-offset-4 transition group-hover:decoration-purple lg:mt-4 lg:text-2xl">{s.title}</span>
                <span className="mt-1 block leading-relaxed text-navy-soft lg:max-w-[25ch]">{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
