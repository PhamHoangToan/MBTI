import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Practice } from '@/components/topics/Practice'
import { TOPICS } from '@/data/topics'

type Props = { params: Promise<{ slug: string }> }
const find = async (p: Props['params']) => { const { slug } = await p; return TOPICS.find((t) => t.slug === slug) }

export const dynamicParams = false
export const generateStaticParams = () => TOPICS.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await find(params)
  return t ? { title: t.title, description: t.intro } : {}
}

export default async function Page({ params }: Props) {
  const t = await find(params)
  if (!t) notFound()
  return (
    <article>
      <header className="bg-mint">
        <div className="wrap grid items-center gap-6 py-10 lg:grid-cols-[1.4fr_1fr] lg:py-14">
          <div>
            <Link href="/goc-kien-thuc" className="link"><ArrowLeft size={18} /> Góc kiến thức</Link>
            <h1 className="title-xl mt-6">{t.title}</h1>
            <p className="mt-4 text-xl font-semibold">{t.hook}</p>
          </div>
          <Image src={`/img/topic-${t.img}.webp`} alt="" width={640} height={640} priority sizes="(min-width:1024px) 400px, 60vw" className="mx-auto max-h-96 w-3/5 object-contain lg:w-full" />
        </div>
      </header>
      <div className="mx-auto max-w-[46rem] px-5 py-14 lg:py-20">
        <p className="text-xl font-medium leading-relaxed lg:text-2xl lg:leading-relaxed">{t.intro}</p>
        {t.sections.map((s) => (
          <section key={s.h} className="mt-12">
            <h2 className="text-2xl lg:text-3xl">{s.h}</h2>
            <p className="mt-3 text-lg leading-[1.75]">{s.p}</p>
            {s.list && <ul className="mt-4 list-disc space-y-2.5 pl-6 text-lg leading-relaxed marker:text-purple">{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
          </section>
        ))}
        {t.note && <p className="mt-12 rounded-[1.5rem] bg-lavender p-6 text-lg font-semibold leading-relaxed">{t.note}</p>}
        <div className="mt-14"><Practice slug={t.slug} {...t.practice} /></div>
        <Link href={t.next.href} className="btn btn-main mt-10">{t.next.label} <ArrowRight size={20} /></Link>
      </div>
    </article>
  )
}
