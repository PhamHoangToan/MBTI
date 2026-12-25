'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { PAIRS, POLES } from '@/data/mbti'

const TONE = [
  ['bg-sun', 'bg-lavender'],
  ['bg-mint', 'bg-sun'],
  ['bg-lavender', 'bg-mint'],
  ['bg-sun', 'bg-mint'],
]

/** Một tình huống, hai cách phản ứng. Chọn cặp, rồi chọn phía để xem kỹ hơn. */
export function PairExplorer() {
  const [i, setI] = useState(0)
  const [side, setSide] = useState(0)
  const pair = PAIRS[i]
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[300px_1fr] lg:gap-10">
      <div className="grid grid-cols-4 gap-2 lg:grid-cols-1 lg:content-start lg:gap-0">
        {PAIRS.map((p, k) => (
          <button key={p.axis} type="button" aria-pressed={k === i} onClick={() => { setI(k); setSide(0) }}
            className="rounded-2xl py-3 text-center transition hover:bg-lavender/60 aria-pressed:bg-navy aria-pressed:text-cream lg:px-5 lg:py-5 lg:text-left">
            <span className="block text-2xl font-extrabold">{p.axis[0]} / {p.axis[1]}</span>
            <span className="mt-0.5 hidden opacity-80 lg:block">{p.question}</span>
          </button>
        ))}
      </div>
      <div>
        <p className="mb-4 text-lg"><strong>{pair.question}</strong> <span className="text-navy-soft">Tình huống: {pair.scene.charAt(0).toLowerCase() + pair.scene.slice(1)}.</span></p>
        <div className="flex flex-col gap-3 md:h-[440px] md:flex-row">
          {pair.sides.map((s, k) => {
            const on = side === k
            return (
              <motion.button key={s.pole} type="button" aria-pressed={on} onClick={() => setSide(k)} animate={{ flexGrow: on ? 2.1 : 1 }} transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                className={`${TONE[i][k]} relative flex flex-col items-start justify-start overflow-hidden rounded-[2rem] p-7 text-left md:basis-0`}>
                <span className="flex items-baseline gap-3">
                  <span className="text-6xl font-extrabold leading-none tracking-tighter md:text-8xl">{s.pole}</span>
                  <span className="text-xl font-bold">{POLES[s.pole].vi}<span className="block text-sm font-medium text-navy/75">{POLES[s.pole].en}</span></span>
                </span>
                {on ? (
                  <motion.span key={pair.axis} initial={{ y: 16 }} animate={{ y: 0 }} className="mt-6 block md:w-[26rem] md:max-w-[92%]">
                    <span className="block text-lg leading-relaxed">{s.about}</span>
                    <span className="mt-5 block rounded-3xl rounded-bl-md bg-white p-5 font-medium leading-relaxed">“{s.quote}”</span>
                    <span className="mt-4 block text-navy/80">{s.signs.map((x, n) => (n ? x.charAt(0).toLowerCase() + x.slice(1) : x)).join(', ')}</span>
                  </motion.span>
                ) : <span className="mt-4 block font-semibold underline decoration-2 underline-offset-4 md:absolute md:bottom-7 md:mt-0">Xem phía {s.pole}</span>}
              </motion.button>
            )
          })}
        </div>
        <p className="mt-4 text-navy-soft">Không ai chỉ có một phía. Ai cũng dùng cả hai, chỉ là quen dùng một bên hơn, giống như thuận tay trái hay tay phải.</p>
      </div>
    </div>
  )
}
