import type { Metadata } from 'next'
import { ResultView } from '@/components/mbti/ResultView'

export const metadata: Metadata = { title: 'Kết quả của bạn', robots: { index: false } }
export default function Page() { return <ResultView /> }
