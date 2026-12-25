'use client'
import { Download, LoaderCircle } from 'lucide-react'
import { useState, type RefObject } from 'react'
import { exportPng } from '@/lib/export-png'

export function DownloadButton({ target, width, height, filename, className, disabled, children }: { target: RefObject<HTMLElement | null>; width: number; height: number; filename: string; className: string; disabled?: boolean; children: string }) {
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle')
  const run = async () => {
    if (!target.current) return
    setState('busy')
    try { await exportPng(target.current, width, height, filename); setState('done') } catch (e) { console.error(e); setState('error') }
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <button type="button" onClick={run} disabled={disabled || state === 'busy'} className={`btn ${className}`}>
        {state === 'busy' ? <LoaderCircle size={20} className="animate-spin" /> : <Download size={20} />}{state === 'busy' ? 'Đang tạo ảnh…' : children}
      </button>
      <span role="status" className="text-[15px] font-medium">{state === 'done' ? 'Đã tải ảnh về máy.' : state === 'error' ? 'Chưa tạo được ảnh. Bạn thử lại hoặc chụp màn hình nhé.' : ''}</span>
    </span>
  )
}
