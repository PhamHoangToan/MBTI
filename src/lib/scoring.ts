import type { Question } from '../data/questions.ts'

export const AXES = ['EI', 'SN', 'TF', 'JP'] as const
export type Axis = (typeof AXES)[number]
export type Pole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'
/** 0 = rất giống vế trái, 1 = hơi giống trái, 2 = hơi giống phải, 3 = rất giống vế phải */
export type Answer = 0 | 1 | 2 | 3
export type Answers = Record<number, Answer>

export type AxisScore = {
  axis: Axis
  first: Pole
  second: Pole
  /** Phần trăm nghiêng về chữ cái đầu; chữ còn lại là 100 trừ đi số này */
  firstPercent: number
  winner: Pole
  winnerPercent: number
  balanced: boolean
}
export type Result = { code: string; axes: AxisScore[] }

// Khi hai bên bằng điểm tuyệt đối, dùng quy ước cố định để kết quả luôn nhất quán.
const TIE: Record<Axis, Pole> = { EI: 'I', SN: 'N', TF: 'F', JP: 'P' }

/** Mỗi câu chia 3 điểm cho hai vế: 3-0, 2-1, 1-2 hoặc 0-3. */
export function score(questions: Question[], answers: Answers): Result {
  const axes = AXES.map((axis): AxisScore => {
    const [first, second] = axis.split('') as [Pole, Pole]
    const own = questions.filter((q) => q.axis === axis)
    let points = 0
    for (const q of own) {
      const a = answers[q.id]
      if (a === undefined) throw new Error(`Thiếu câu trả lời cho câu ${q.id}`)
      points += q.left === first ? 3 - a : a
    }
    const max = own.length * 3
    const tie = points * 2 === max
    const winner = tie ? TIE[axis] : points * 2 > max ? first : second
    // Lệch dù chỉ 1 điểm cũng không được làm tròn thành 50/50
    const raw = Math.round((points / max) * 100)
    const firstPercent = tie ? 50 : winner === first ? Math.max(51, raw) : Math.min(49, raw)
    const winnerPercent = winner === first ? firstPercent : 100 - firstPercent
    return { axis, first, second, firstPercent, winner, winnerPercent, balanced: winnerPercent <= 55 }
  })
  return { code: axes.map((a) => a.winner).join(''), axes }
}
