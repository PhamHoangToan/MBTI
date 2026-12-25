'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useMemo, useRef } from 'react'
import { DownloadButton } from '@/components/DownloadButton'
import { ScaledStage } from '@/components/ScaledStage'
import { QUESTIONS } from '@/data/questions'
import { typeByCode } from '@/data/types'
import { score, type Answers } from '@/lib/scoring'
import { KEYS, useStored } from '@/lib/store'
import { AxisChart } from './AxisChart'
import { POSTER, ResultPoster } from './ResultPoster'
import { TypeProfile } from './TypeProfile'

export function ResultView() {
  const { value, ready } = useStored<Answers>(KEYS.result)
  const poster = useRef<HTMLDivElement>(null)
  // Luôn chấm lại từ câu trả lời đã lưu, nên kết quả không thể lệch với bài làm.
  const result = useMemo(() => { try { return value ? score(QUESTIONS, value) : null } catch { return null } }, [value])

  if (!ready) return <div className="min-h-[80svh]" aria-busy="true" />
  if (!result) return (
    <section className="wrap flex min-h-[calc(100svh-72px)] flex-col items-center justify-center py-16 text-center">
      <Image src="/img/topic-orientation.webp" alt="" width={640} height={800} sizes="240px" className="w-60" />
      <h1 className="title-lg mt-6">Bạn chưa có kết quả nào</h1>
      <p className="mt-3 max-w-[46ch] text-lg text-navy-soft">Làm bài trắc nghiệm trên máy này, kết quả sẽ hiện ở đây.</p>
      <Link href="/trac-nghiem" className="btn btn-main mt-7">Làm trắc nghiệm</Link>
    </section>
  )

  const type = typeByCode(result.code)!
  const file = `find-yourself-${result.code}.png`
  return (
    <>
      <TypeProfile
        type={type}
        intro="La bàn của bạn chỉ về"
        actions={<>
          <DownloadButton target={poster} {...POSTER} filename={file} className="btn-main">Tải kết quả (PNG)</DownloadButton>
          <a href="#bieu-do" className="link">Xem biểu đồ</a>
        </>}
        chart={
          <section id="bieu-do" className="bg-white">
            <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:py-24">
              <div>
                <h2 className="title-lg">Bạn nghiêng về phía nào?</h2>
                <p className="mb-10 mt-4 max-w-[58ch] text-lg text-navy-soft">Thanh càng dài, sở thích của bạn ở cặp đó càng rõ. Con số cho biết mức độ thiên về một phía, không phải điểm giỏi hay kém.</p>
                <AxisChart axes={result.axes} />
              </div>
              <div className="mx-auto w-full max-w-[400px]">
                <div className="rounded-[1.75rem] shadow-[0_24px_60px_-24px_rgb(37_38_58/0.45)]"><ScaledStage {...POSTER} stageRef={poster} label={`Tấm thẻ kết quả ${type.code}`}><ResultPoster type={type} axes={result.axes} /></ScaledStage></div>
              </div>
            </div>
          </section>
        }
      />
      <section className="wrap flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-24">
        <h2 className="title-lg max-w-[20ch]">Đã hiểu mình hơn, giờ hãy đặt một mục tiêu</h2>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/ban-do-uoc-mo" className="btn btn-main">Vẽ bản đồ ước mơ <ArrowRight size={20} /></Link>
          <Link href="/trac-nghiem" className="link">Làm lại trắc nghiệm</Link>
        </div>
      </section>
    </>
  )
}
