import type { Metadata } from 'next'
import { Quiz } from '@/components/quiz/Quiz'

export const metadata: Metadata = { title: 'Trắc nghiệm MBTI', description: '40 tình huống đời thường giúp học sinh khám phá nhóm tính cách của mình.' }
export default function Page() { return <Quiz /> }
