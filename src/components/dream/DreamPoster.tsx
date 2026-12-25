import { careerBySlug } from '@/data/careers'
import type { Dream } from '@/lib/store'

export const DREAM_SIZE = { width: 1080, height: 1620 }

// Sao cố định (không ngẫu nhiên) để ảnh tải về giống hệt bản xem trước
const STARS = Array.from({ length: 46 }, (_, i) => ({ x: (i * i * 61 + i * 397) % 1080, y: 300 + ((i * i * 37 + i * 211) % 860), r: 1.5 + (i % 4) }))

function Note({ x, y, bg, title, children, dim }: { x: number; y: number; bg: string; title: string; children: string; dim: boolean }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: 400, background: bg, color: '#25263A', borderRadius: 32, padding: '22px 28px 26px', boxShadow: '0 18px 40px rgba(10,10,30,.35)' }}>
      <div style={{ fontSize: 27, fontWeight: 800 }}>{title}</div>
      <div style={{ fontSize: 30, lineHeight: 1.3, marginTop: 6, fontWeight: 500, overflowWrap: 'anywhere', color: dim ? 'rgba(37,38,58,.72)' : undefined }}>{children}</div>
    </div>
  )
}

export function DreamPoster({ d, avatar }: { d: Dream; avatar: string }) {
  const career = careerBySlug(d.career)
  const careerName = career?.name ?? d.otherCareer.trim()
  const dream = d.dream.trim()
  return (
    <div style={{ width: 1080, height: 1620, position: 'relative', overflow: 'hidden', color: '#F8F7F2', background: 'linear-gradient(#25263A 0%, #34365A 62%, #5244A8 100%)' }}>
      <svg width="1080" height="1620" style={{ position: 'absolute', inset: 0 }} aria-hidden>
        {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={i % 5 ? '#E9E5FF' : '#FFE3A8'} opacity={0.35 + (i % 3) * 0.2} />)}
        <ellipse cx="540" cy="1640" rx="820" ry="210" fill="#B9E7DF" />
      </svg>
      <div style={{ position: 'absolute', left: 70, right: 70, top: 56, textAlign: 'center' }}>
        <div style={{ fontSize: 32, fontWeight: 600, color: '#FFE3A8', overflowWrap: 'anywhere' }}>{d.name.trim() ? `Ước mơ của ${d.name.trim()}` : 'Ước mơ của tôi'}</div>
        <div style={{ fontSize: dream.length > 55 ? 48 : 60, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.18, marginTop: 10, overflowWrap: 'anywhere', opacity: dream ? 1 : 0.65 }}>{dream || 'Viết ước mơ của bạn, nó sẽ hiện ở đây'}</div>
      </div>
      {/* eslint-disable @next/next/no-img-element -- ảnh gốc để thư viện xuất PNG nhúng được */}
      <img src="/img/mountain.webp" alt="" width={697} height={1225} style={{ position: 'absolute', left: 192, top: 322, width: 697, height: 1225, maxWidth: 'none' }} />
      <div style={{ position: 'absolute', left: 40, top: 480, width: 390, background: '#FFE3A8', color: '#25263A', borderRadius: 32, padding: '22px 26px', display: 'flex', gap: 16, alignItems: 'center', boxShadow: '0 18px 40px rgba(10,10,30,.35)' }}>
        <img src={career ? `/img/career-${career.slug}.webp` : '/img/topic-orientation.webp'} alt="" style={{ width: 120, height: 120, objectFit: 'contain', flex: 'none' }} />
        <div style={{ minWidth: 0 }}><div style={{ fontSize: 25, fontWeight: 600 }}>Mình muốn làm</div><div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.2, overflowWrap: 'anywhere' }}>{careerName || 'Nghề bạn chọn'}</div></div>
      </div>
      <Note x={640} y={800} bg="#F8F7F2" title="Sau 3 năm" dim={!d.year3.trim()}>{d.year3.trim() || 'Mục tiêu ba năm của bạn'}</Note>
      <Note x={40} y={1030} bg="#E9E5FF" title="Sau 1 năm" dim={!d.year1.trim()}>{d.year1.trim() || 'Mục tiêu một năm của bạn'}</Note>
      <Note x={640} y={1230} bg="#B9E7DF" title="Hôm nay mình rèn" dim={!d.skills.length}>{d.skills.join(', ') || 'Những kỹ năng cần phát triển'}</Note>
      <img src={`/img/type-${avatar}.webp`} alt="" style={{ position: 'absolute', left: 30, top: 1262, width: 330, height: 330, maxWidth: 'none' }} />
      {/* eslint-enable @next/next/no-img-element */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', color: '#25263A', fontSize: 25, fontWeight: 700 }}>FIND YOURSELF</div>
    </div>
  )
}
