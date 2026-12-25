'use client'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Compass } from '@/components/Compass'
import { QUESTIONS } from '@/data/questions'
import type { Answer, Answers } from '@/lib/scoring'
import { KEYS, useStored, type QuizState } from '@/lib/store'

const TOTAL = QUESTIONS.length
const SKY = ['#E9E5FF', '#D9EFEA', '#FFF0CF', '#F1EEFF'] // nền đổi sau mỗi 10 câu để thấy mình đang tiến lên
const SIDES = [
  { key: 'a', tone: 'bg-mint', options: [[0, 'Rất giống mình'], [1, 'Hơi giống mình']] },
  { key: 'b', tone: 'bg-sun', options: [[3, 'Rất giống mình'], [2, 'Hơi giống mình']] },
] as const

export function Quiz() {
  const router = useRouter()
  const saved = useStored<QuizState>(KEYS.quiz)
  const result = useStored<Answers>(KEYS.result)
  const [stage, setStage] = useState<'intro' | 'run' | 'review'>('intro')
  const [dir, setDir] = useState(1)
  const heading = useRef<HTMLHeadingElement>(null)

  const answers = saved.value?.answers ?? {}
  const index = Math.min(Math.max(saved.value?.index ?? 0, 0), TOTAL - 1)
  const q = QUESTIONS[index]
  const picked = answers[q.id]
  const done = QUESTIONS.filter((x) => answers[x.id] !== undefined).length

  // Đưa tiêu điểm về câu hỏi mới để bàn phím và trình đọc màn hình theo kịp
  useEffect(() => { if (stage !== 'intro') { heading.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'instant' }) } }, [stage, index])

  const go = (i: number) => { setDir(i >= index ? 1 : -1); saved.set({ answers, index: i }); setStage('run') }
  const pick = (a: Answer) => saved.set({ answers: { ...answers, [q.id]: a }, index })
  const next = () => {
    if (picked === undefined) return
    if (index < TOTAL - 1 && done < TOTAL) go(index + 1)
    else setStage('review')
  }
  const finish = () => {
    if (done < TOTAL) return
    result.set(answers); saved.set(null); router.push('/ket-qua')
  }

  if (stage === 'intro') {
    const resume = saved.ready && done > 0
    return (
      <section className="overflow-hidden bg-lavender">
        <div className="wrap grid min-h-[calc(100svh-72px)] items-center gap-6 py-12 lg:grid-cols-2">
          <div>
            <h1 className="title-xl">Chiếc la bàn của bạn đang chỉ về đâu?</h1>
            <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-navy/80">{TOTAL} tình huống, khoảng 7 phút. Mỗi tình huống có hai cách phản ứng, bạn chọn bên giống mình hơn và mức độ giống.</p>
            <ul className="mt-6 space-y-3 text-lg">
              {['Không có đáp án đúng hay sai', 'Chọn điều bạn thường làm, không phải điều bạn nghĩ mình nên làm', 'Có thể quay lại đổi đáp án bất cứ lúc nào'].map((t) => <li key={t} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-purple" strokeWidth={3} aria-hidden />{t}</li>)}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {resume ? (
                <>
                  <button type="button" onClick={() => setStage(done === TOTAL ? 'review' : 'run')} className="btn btn-main px-8 text-lg">Làm tiếp ({done}/{TOTAL} câu)</button>
                  <button type="button" onClick={() => { saved.set({ answers: {}, index: 0 }); setStage('run') }} className="btn btn-line">Làm lại từ đầu</button>
                </>
              ) : <button type="button" disabled={!saved.ready} onClick={() => go(0)} className="btn btn-main px-8 text-lg">Bắt đầu <ArrowRight size={20} /></button>}
              {result.value && <button type="button" onClick={() => router.push('/ket-qua')} className="link">Xem kết quả lần trước</button>}
            </div>
          </div>
          <Image src="/img/topic-self.webp" alt="Chiếc gương mỉm cười" width={640} height={700} priority sizes="(min-width:1024px) 460px, 70vw" className="float mx-auto w-3/5 lg:w-4/5" />
        </div>
      </section>
    )
  }

  if (stage === 'review') {
    const missing = TOTAL - done
    return (
      <section className="bg-lavender">
        <div className="wrap min-h-[calc(100svh-72px)] py-12 lg:py-16">
          <h1 ref={heading} tabIndex={-1} className="title-lg outline-none">{missing ? `Còn ${missing} câu chưa trả lời` : 'Bạn đã sẵn sàng xem kết quả chưa?'}</h1>
          <p className="mt-4 max-w-[60ch] text-lg text-navy/80">Đây là các lựa chọn của bạn. Chạm vào một câu nếu muốn đổi đáp án. Khi thấy ổn, hãy bấm hoàn thành.</p>
          <div className="sticky top-[72px] z-10 -mx-2 mt-6 flex flex-wrap gap-3 bg-lavender px-2 py-4">
            <button type="button" onClick={finish} disabled={missing > 0} className="btn btn-main px-8 text-lg">Hoàn thành và xem kết quả</button>
            <button type="button" onClick={() => go(TOTAL - 1)} className="btn btn-line"><ArrowLeft size={20} /> Quay lại câu cuối</button>
          </div>
          <ol className="mt-4 grid gap-x-10 md:grid-cols-2">
            {QUESTIONS.map((x, i) => {
              const a = answers[x.id]
              return (
                <li key={x.id} className="border-b border-navy/12">
                  <button type="button" onClick={() => go(i)} className="grid w-full grid-cols-[2.2rem_1fr] rounded-xl py-3.5 text-left transition hover:bg-white/60">
                    <span className="font-bold tabular-nums text-purple-ink">{i + 1}</span>
                    <span><span className="block text-[15px] text-navy-soft">{x.situation}</span><span className="block font-semibold">{a === undefined ? 'Chưa trả lời' : `${a < 2 ? x.a : x.b} (${a === 0 || a === 3 ? 'rất giống' : 'hơi giống'})`}</span></span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <section data-immersive className="transition-colors duration-1000" style={{ background: SKY[Math.floor(index / (TOTAL / 4))] }}>
      <div className="wrap flex min-h-[calc(100svh-72px)] flex-col pt-6 lg:pt-8">
        <div className="flex items-center gap-4">
          <Compass turn={index / TOTAL} className="size-14 shrink-0" />
          <div className="grow">
            <p className="mb-2 font-semibold">Câu <span className="tabular-nums">{index + 1}</span> trên {TOTAL}</p>
            <div role="progressbar" aria-label="Tiến độ bài trắc nghiệm" aria-valuemin={0} aria-valuemax={TOTAL} aria-valuenow={done} className="h-3 overflow-hidden rounded-full bg-white">
              <motion.div className="h-full origin-left rounded-full bg-purple" initial={false} animate={{ width: `${(done / TOTAL) * 100}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
            </div>
          </div>
        </div>

        <div className="my-auto overflow-x-clip py-8">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div key={q.id} custom={dir} variants={{ from: (d: number) => ({ x: 60 * d, opacity: 0 }), on: { x: 0, opacity: 1 }, off: (d: number) => ({ x: -60 * d, opacity: 0 }) }} initial="from" animate="on" exit="off" transition={{ duration: 0.22 }}>
              <h1 ref={heading} tabIndex={-1} id="cau-hoi" className="mx-auto max-w-[24ch] text-center text-[clamp(1.6rem,3.6vw,2.9rem)] outline-none">{q.situation}…</h1>
              <div role="radiogroup" aria-labelledby="cau-hoi" className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-2 lg:mt-10">
                {SIDES.map((s) => {
                  const mine = s.options.some(([v]) => v === picked)
                  return (
                    <div key={s.key} className={`${s.tone} flex flex-col justify-between gap-5 rounded-[2rem] p-5 ring-navy transition duration-300 md:p-8 ${mine ? 'ring-[3px]' : picked !== undefined ? 'opacity-65' : ''}`}>
                      <p id={`y-${s.key}`} className="text-lg font-semibold leading-snug md:min-h-[4.2em] md:text-2xl md:leading-snug">{q[s.key]}</p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {s.options.map(([v, label]) => (
                          <label key={v} className="relative flex min-h-13 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2.5 text-center text-[15px] font-semibold transition hover:bg-navy hover:text-cream has-checked:bg-navy has-checked:text-cream has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-purple md:text-base">
                            <input type="radio" name={`cau-${q.id}`} value={v} checked={picked === v} onChange={() => pick(v)} aria-describedby={`y-${s.key}`} className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none" />
                            {picked === v && <Check size={18} strokeWidth={3} className="max-md:hidden" aria-hidden />}{label}
                          </label>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="sticky bottom-0 -mx-2 flex items-center justify-between gap-3 px-2 py-5" style={{ background: 'inherit' }}>
          <button type="button" onClick={() => (index ? go(index - 1) : setStage('intro'))} className="btn btn-line"><ArrowLeft size={20} /> Quay lại</button>
          <p aria-live="polite" className="hidden text-navy-soft sm:block">{picked === undefined ? 'Chọn một đáp án để tiếp tục' : 'Bạn có thể đổi đáp án'}</p>
          <button type="button" onClick={next} disabled={picked === undefined} className="btn btn-main">{index === TOTAL - 1 || done === TOTAL ? 'Xem lại bài' : 'Tiếp tục'} <ArrowRight size={20} /></button>
        </div>
      </div>
    </section>
  )
}
