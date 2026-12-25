import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TypeProfile } from '@/components/mbti/TypeProfile'
import { TYPES, typeByCode } from '@/data/types'

type Props = { params: Promise<{ type: string }> }

export const dynamicParams = false
export const generateStaticParams = () => TYPES.map((t) => ({ type: t.code.toLowerCase() }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = typeByCode((await params).type)
  return t ? { title: `${t.code} – ${t.name}`, description: t.summary } : {}
}

export default async function Page({ params }: Props) {
  const t = typeByCode((await params).type)
  if (!t) notFound()
  const i = TYPES.indexOf(t)
  const prev = TYPES[(i + 15) % 16], next = TYPES[(i + 1) % 16]
  return (
    <>
      <TypeProfile type={t} actions={<Link href="/trac-nghiem" className="btn btn-main">Bạn có phải {t.code}? Làm trắc nghiệm</Link>} />
      <nav aria-label="Nhóm tính cách khác" className="wrap flex justify-between gap-4 py-10 text-lg">
        <Link href={`/kham-pha-mbti/${prev.code.toLowerCase()}`} className="link"><ArrowLeft size={20} /> {prev.code}</Link>
        <Link href="/kham-pha-mbti" className="link">Cả 16 nhóm</Link>
        <Link href={`/kham-pha-mbti/${next.code.toLowerCase()}`} className="link">{next.code} <ArrowRight size={20} /></Link>
      </nav>
    </>
  )
}
