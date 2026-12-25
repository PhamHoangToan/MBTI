import { groupOf, POLES } from '@/data/mbti'
import type { TypeInfo } from '@/data/types'
import type { AxisScore } from '@/lib/scoring'
import { SKIN } from '@/lib/theme'

export const POSTER = { width: 1080, height: 1350 }

/** Tấm thẻ kết quả 4:5 để tải về hoặc chia sẻ. */
export function ResultPoster({ type, axes }: { type: TypeInfo; axes: AxisScore[] }) {
  const g = groupOf(type.code)
  const s = SKIN[g.id]
  return (
    <div style={{ width: 1080, height: 1350, background: s.bg, color: s.ink, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 72, top: 60, right: 72, display: 'flex', justifyContent: 'space-between', fontSize: 28, fontWeight: 700 }}><span>FIND YOURSELF</span><span>{g.vi}</span></div>
      <div style={{ position: 'absolute', left: 64, top: 118, fontSize: 290, fontWeight: 800, letterSpacing: '-0.055em', lineHeight: 1 }}>{type.code}</div>
      <div style={{ position: 'absolute', left: 72, top: 418, width: 470 }}>
        <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}>{type.name}</div>
        <div style={{ fontSize: 31, marginTop: 14, maxWidth: 400, lineHeight: 1.35, color: s.sub, fontWeight: 500 }}>{type.tagline}</div>
        <div style={{ marginTop: 32, fontSize: 28, fontWeight: 600, lineHeight: 1.3 }}>{type.strengths.map((x) => <div key={x} style={{ padding: '12px 0', borderTop: `2px solid ${s.ink}26` }}>{x}</div>)}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ảnh gốc để thư viện xuất PNG nhúng được */}
      <img src={`/img/type-${type.code.toLowerCase()}.webp`} alt="" width={720} height={720} style={{ position: 'absolute', right: -80, top: 340, width: 720, height: 720, maxWidth: 'none' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 330, background: '#FFFFFF', color: '#25263A', borderRadius: '56px 56px 0 0', padding: '44px 72px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '26px 56px', alignContent: 'start' }}>
        {axes.map((a) => {
          const left = a.winner === a.first
          return (
            <div key={a.axis}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 27, fontWeight: 700 }}><span>{POLES[a.winner].vi} ({a.winner})</span><span>{a.winnerPercent}%</span></div>
              <div style={{ position: 'relative', height: 18, marginTop: 12, borderRadius: 9, background: '#E9E5FF' }}>
                <div style={{ position: 'absolute', top: 0, bottom: 0, [left ? 'right' : 'left']: '50%', width: `${a.winnerPercent - 50}%`, background: '#7565C9', borderRadius: left ? '9px 0 0 9px' : '0 9px 9px 0' }} />
                <div style={{ position: 'absolute', top: -4, bottom: -4, left: 'calc(50% - 1.5px)', width: 3, background: '#25263A' }} />
              </div>
            </div>
          )
        })}
        <div style={{ gridColumn: '1 / -1', fontSize: 23, color: '#55566E', textAlign: 'center' }}>Khám phá bản thân – Kiến tạo tương lai. Kết quả chỉ để tham khảo.</div>
      </div>
    </div>
  )
}
