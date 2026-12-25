import type { GroupId } from '@/data/mbti'

/** Màu riêng của từng nhóm, dùng xuyên suốt website và ảnh xuất ra. */
export const SKIN: Record<GroupId, { band: string; soft: string; bg: string; ink: string; sub: string; accent: string }> = {
  analysts: { band: 'bg-lavender text-navy', soft: 'text-navy/80', bg: '#E9E5FF', ink: '#25263A', sub: '#55566E', accent: '#7565C9' },
  diplomats: { band: 'bg-mint text-navy', soft: 'text-navy/80', bg: '#B9E7DF', ink: '#25263A', sub: '#41515B', accent: '#7565C9' },
  sentinels: { band: 'bg-navy text-cream on-navy', soft: 'text-cream/85', bg: '#25263A', ink: '#F8F7F2', sub: '#CFCDE0', accent: '#FFE3A8' },
  explorers: { band: 'bg-sun text-navy', soft: 'text-navy/80', bg: '#FFE3A8', ink: '#25263A', sub: '#5C5344', accent: '#7565C9' },
}
