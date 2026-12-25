import type { Metadata } from 'next'
import { DreamBuilder } from '@/components/dream/DreamBuilder'

export const metadata: Metadata = { title: 'Bản đồ ước mơ', description: 'Viết ước mơ, mục tiêu một năm, ba năm và kỹ năng cần rèn, rồi tải bản đồ của bạn về máy.' }

export default function Page() {
  return (
    <div className="on-navy bg-navy text-cream">
      <div className="wrap pb-10 pt-12 lg:pt-16">
        <h1 className="title-xl max-w-[16ch]">Vẽ đường lên đỉnh núi của bạn</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-cream/80">Bắt đầu từ ước mơ ở trên cao, rồi lần ngược xuống từng bậc thang. Bản đồ thay đổi ngay khi bạn viết.</p>
      </div>
      <DreamBuilder />
    </div>
  )
}
