import { POLES } from '@/data/mbti'
import type { AxisScore } from '@/lib/scoring'

/** Bốn thang nghiêng: thanh màu đi từ vạch giữa về phía bạn thiên hơn. */
export function AxisChart({ axes }: { axes: AxisScore[] }) {
  return (
    <ul className="space-y-7">
      {axes.map((a) => {
        const left = a.winner === a.first
        const lean = a.winnerPercent - 50
        const side = (pole: typeof a.first, on: boolean, pct: number, right?: boolean) => (
          <span className={`${right ? 'text-right' : ''} ${on ? 'font-bold' : 'text-navy-soft'}`}>
            {POLES[pole].vi} ({pole}) <span className="tabular-nums">{pct}%</span>
          </span>
        )
        return (
          <li key={a.axis}>
            <div className="mb-2 flex justify-between gap-3">{side(a.first, left, a.firstPercent)}{side(a.second, !left, 100 - a.firstPercent, true)}</div>
            <div className="relative h-4 rounded-full bg-lavender" aria-hidden>
              <div className={`absolute inset-y-0 bg-purple ${left ? 'right-1/2 rounded-l-full' : 'left-1/2 rounded-r-full'}`} style={{ width: `${lean}%` }} />
              <div className="absolute -inset-y-1 left-1/2 w-0.5 -translate-x-1/2 bg-navy" />
            </div>
            {a.balanced && <p className="mt-2 text-[15px] text-navy-soft">Hai phía khá cân bằng. Bạn nên đọc thêm cả mô tả của chữ {left ? a.second : a.first}.</p>}
          </li>
        )
      })}
    </ul>
  )
}
