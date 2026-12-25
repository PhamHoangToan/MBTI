import Image from 'next/image'
import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[calc(100svh-72px)] flex-col items-center justify-center py-16 text-center">
      <Image src="/img/topic-orientation.webp" alt="" width={640} height={800} sizes="240px" className="w-60" />
      <h1 className="title-lg mt-6">La bàn không tìm thấy trang này</h1>
      <Link href="/" className="btn btn-main mt-7">Về trang chủ</Link>
    </section>
  )
}
