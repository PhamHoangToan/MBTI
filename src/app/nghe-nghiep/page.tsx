import type { Metadata } from 'next'
import Image from 'next/image'
import { Suspense } from 'react'
import { CareerExplorer } from '@/components/careers/CareerExplorer'

export const metadata: Metadata = { title: 'Định hướng nghề nghiệp', description: 'Tìm hiểu 24 nghề: công việc hằng ngày, kỹ năng cần thiết và gợi ý theo nhóm tính cách.' }

export default function Page() {
  return (
    <>
      <section className="overflow-hidden bg-sun">
        <div className="wrap grid items-center gap-4 pb-20 pt-12 lg:grid-cols-[1.4fr_1fr] lg:pb-24 lg:pt-14">
          <div>
            <h1 className="title-xl">Tủ trưng bày nghề nghiệp</h1>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-navy/80">Mỗi món đồ là một nghề. Mở ra xem người làm nghề đó làm gì mỗi ngày và cần rèn kỹ năng nào.</p>
            <p className="mt-6 max-w-[56ch] rounded-2xl bg-white/70 p-4 font-medium leading-relaxed">MBTI chỉ là công cụ tham khảo, không quyết định nghề nghiệp của bạn. Nhóm tính cách nào cũng có người thành công ở mọi nghề.</p>
          </div>
          <div className="relative mx-auto hidden h-80 w-full max-w-md lg:block">
            <Image src="/img/career-founder.webp" alt="" width={420} height={420} priority sizes="260px" className="float absolute right-0 top-0 w-64" />
            <Image src="/img/career-teacher.webp" alt="" width={420} height={420} priority sizes="210px" className="absolute bottom-0 left-0 w-52" />
          </div>
        </div>
      </section>
      <Suspense fallback={<div className="min-h-screen" />}><CareerExplorer /></Suspense>
    </>
  )
}
