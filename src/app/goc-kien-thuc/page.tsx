import type { Metadata } from 'next'
import { TopicList } from '@/components/topics/TopicList'

export const metadata: Metadata = { title: 'Góc kiến thức', description: 'Bài đọc ngắn cho học sinh về giao tiếp, cảm xúc, làm việc nhóm, tư duy tích cực và định hướng nghề nghiệp.' }

export default function Page() {
  return (
    <section className="bg-mint">
      <div className="wrap py-12 lg:py-20">
        <h1 className="title-xl">Góc kiến thức</h1>
        <p className="mb-12 mt-5 max-w-[56ch] text-lg leading-relaxed text-navy/80">Sáu bài đọc ngắn, mỗi bài có một việc nhỏ để bạn thử ngay trong ngày.</p>
        <TopicList />
      </div>
    </section>
  )
}
