/** La bàn nhỏ: logo và chỉ báo tiến độ của bài trắc nghiệm. */
export function Compass({ turn = 0.1, className = '' }: { turn?: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="22" fill="#25263A" />
      <circle cx="24" cy="24" r="17.5" fill="#F8F7F2" />
      <path d="M24 24V6.5A17.5 17.5 0 0 1 41.5 24Z" fill="#E9E5FF" />
      <path d="M24 24V6.5A17.5 17.5 0 0 0 6.5 24Z" fill="#B9E7DF" />
      <path d="M24 24v17.5A17.5 17.5 0 0 1 6.5 24Z" fill="#FFE3A8" />
      <g style={{ transform: `rotate(${turn}turn)`, transformOrigin: '24px 24px', transition: 'transform .7s cubic-bezier(.22,1,.36,1)' }}>
        <path d="M24 9.5 28 24h-8Z" fill="#FF8F7A" />
        <path d="M24 38.5 28 24h-8Z" fill="#7565C9" />
      </g>
      <circle cx="24" cy="24" r="2.6" fill="#25263A" />
    </svg>
  )
}
