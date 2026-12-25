import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { GroupPanels } from '@/components/home/GroupPanels'
import { Journey } from '@/components/home/Journey'
import { TeamButton } from '@/components/home/TeamButton'
import { Rise } from '@/components/Rise'
import { careerBySlug } from '@/data/careers'

// Vị trí thả các món đồ nghề trên nền vàng (màn hình lớn)
const TOYS: [slug: string, place: string][] = [
  ['robotics', 'lg:left-[2%] lg:top-[4%] lg:w-52'], ['chef', 'lg:left-[27%] lg:top-[0%] lg:w-40'], ['pilot', 'lg:left-[50%] lg:top-[6%] lg:w-56'], ['designer', 'lg:left-[79%] lg:top-[0%] lg:w-44'],
  ['doctor', 'lg:left-[16%] lg:top-[48%] lg:w-48'], ['film', 'lg:left-[39%] lg:top-[45%] lg:w-44'], ['vet', 'lg:left-[63%] lg:top-[50%] lg:w-48'], ['scientist', 'lg:left-[84%] lg:top-[46%] lg:w-40'],
]

export default function Home() {
  return (
    <>
      <section className="overflow-hidden rounded-b-[2.5rem] bg-lavender lg:rounded-b-[4rem]">
        <div className="wrap grid items-center gap-6 pb-12 pt-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1fr_1.12fr] lg:gap-0 lg:py-8">
          <div className="relative z-10">
            <p className="mb-4 text-lg font-bold text-purple-ink">La bàn tính cách – FIND YOURSELF</p>
            <h1 className="text-[clamp(2.5rem,4.9vw,4.6rem)]">Đã bao giờ bạn thực sự hiểu chính mình?</h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-navy/80">
              Trả lời 40 tình huống đời thường, nhận chiếc la bàn tính cách của riêng bạn và bắt đầu vẽ con đường đi tới ước mơ.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/trac-nghiem" className="btn btn-main px-8 text-lg">Bắt đầu khám phá <ArrowRight size={20} /></Link>
              <Link href="/kham-pha-mbti" className="link">Xem 16 nhóm tính cách</Link>
              <TeamButton />
            </div>
          </div>
          <Image src="/img/hero.webp" alt="Bốn bạn học sinh đứng trên một chiếc la bàn khổng lồ, mỗi bạn ở một màu khác nhau" width={1500} height={1116} priority sizes="(min-width:1024px) 720px, 100vw"
            className="float w-full lg:-mr-24 lg:w-[calc(100%+6rem)] lg:max-w-none" />
        </div>
      </section>

      <section className="wrap grid gap-8 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-28">
        <h2 className="title-lg">FIND YOURSELF là góc nhỏ để học sinh THCS và THPT nhìn lại mình và nghĩ về ngày mai.</h2>
        <div className="space-y-4 self-end text-lg leading-relaxed text-navy-soft">
          <p>Bạn không cần tài khoản. Bài trắc nghiệm mất khoảng 7 phút, không có câu trả lời đúng hay sai.</p>
          <p>Mọi điều bạn viết chỉ được lưu trên máy của bạn.</p>
        </div>
      </section>

      <section className="wrap pb-20 lg:pb-28">
        <Rise>
          <h2 className="title-lg max-w-[18ch]">Bốn vùng đất, mười sáu kiểu người</h2>
          <p className="mb-10 mt-4 max-w-[60ch] text-lg text-navy-soft">MBTI chia tính cách thành 16 nhóm nhỏ, gom lại trong bốn nhóm lớn. Bạn thấy mình thuộc về nơi nào?</p>
        </Rise>
        <GroupPanels />
      </section>

      <section className="wrap pb-20 lg:pb-24">
        <h2 className="title-lg lg:text-center">Hành trình của bạn đi qua bốn chặng</h2>
        <Journey />
      </section>

      <section className="overflow-hidden bg-sun py-20 lg:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <h2 className="title-lg">Lớn lên mình sẽ làm gì nhỉ?</h2>
            <p className="text-lg leading-relaxed text-navy/80">Chọn một món đồ để xem nghề phía sau nó. MBTI chỉ gợi ý để bạn tham khảo, còn người quyết định vẫn là bạn.</p>
          </div>
          <div className="relative -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:mt-14 lg:block lg:h-[560px] lg:overflow-visible lg:p-0">
            {TOYS.map(([slug, place]) => (
              <Link key={slug} href={`/nghe-nghiep?nghe=${slug}`} className={`group w-40 shrink-0 snap-center text-center lg:absolute ${place}`}>
                <Image src={`/img/career-${slug}.webp`} alt="" width={420} height={420} sizes="224px" className="w-full transition duration-500 ease-out-soft group-hover:-translate-y-3 group-hover:-rotate-6 group-hover:scale-110" />
                <span className="mt-2 inline-block rounded-full px-3 py-1 font-semibold transition group-hover:bg-navy group-hover:text-cream">{careerBySlug(slug)!.name}</span>
              </Link>
            ))}
          </div>
          <Link href="/nghe-nghiep" className="btn btn-dark mt-8">Xem tất cả nghề nghiệp <ArrowRight size={20} /></Link>
        </div>
      </section>

      <section className="on-navy overflow-hidden bg-navy text-cream">
        <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-0">
          <Rise>
            <h2 className="title-lg">Ước mơ sẽ gần hơn khi bạn nhìn thấy từng bậc thang</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-cream/80">Viết ra điều bạn muốn trở thành, mục tiêu của một năm và ba năm tới, cùng những kỹ năng cần luyện. Bản đồ sẽ tự hiện lên để bạn tải về và dán ở góc học tập.</p>
            <Link href="/ban-do-uoc-mo" className="btn btn-sun mt-8">Vẽ bản đồ của tôi <ArrowRight size={20} /></Link>
          </Rise>
          <div className="relative mx-auto w-full max-w-[430px] lg:py-10">
            <Image src="/img/mountain.webp" alt="Ngọn núi ba bậc với cầu thang xoắn dẫn lên lá cờ ở đỉnh" width={900} height={1582} sizes="430px" className="w-full" />
            {([['Ước mơ', 'left-[2%] top-[8%] bg-sun'], ['3 năm', 'right-[2%] top-[42%] bg-cream'], ['1 năm', 'left-0 top-[60%] bg-lavender'], ['Hôm nay', 'right-0 top-[86%] bg-mint']] as const).map(([t, c]) => (
              <span key={t} className={`absolute rounded-full px-4 py-1.5 font-bold text-navy ${c}`}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24 text-center lg:py-32">
        <blockquote className="mx-auto max-w-[30ch] text-[clamp(1.6rem,3.4vw,2.75rem)] font-bold leading-[1.3] tracking-tight">
          “Mỗi nhóm tính cách là một chiếc la bàn riêng – hãy lắng nghe chính mình qua MBTI để nhận rõ thế mạnh, hoàn thiện điểm yếu và vững vàng đi tới ước mơ.”
        </blockquote>
        <Link href="/trac-nghiem" className="btn btn-main mt-10 px-8 text-lg">Bắt đầu khám phá <ArrowRight size={20} /></Link>
      </section>
    </>
  )
}
