import Link from 'next/link'
import { NAV } from '@/data/nav'

export function Footer() {
  return (
    <footer className="on-navy bg-navy text-cream">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-3xl font-extrabold tracking-tight">FIND YOURSELF</p>
          <p className="mt-2 text-sun">Khám phá bản thân – Kiến tạo tương lai</p>
          <p className="mt-6 max-w-[56ch] text-[15px] leading-relaxed text-cream/75">
            Bài trắc nghiệm được biên soạn cho mục đích học tập, dựa trên bốn cặp đặc điểm của MBTI. Đây không phải bài MBTI® chính thức và không dùng để chẩn đoán tâm lý hay quyết định nghề nghiệp. Câu trả lời của bạn chỉ được lưu trên thiết bị này.
          </p>
        </div>
        <nav aria-label="Menu cuối trang" className="grid grid-cols-2 content-start gap-x-6 gap-y-1">
          {NAV.map(([href, label]) => <Link key={href} href={href} className="py-2 font-medium text-cream/90 hover:text-sun">{label}</Link>)}
        </nav>
      </div>
    </footer>
  )
}
