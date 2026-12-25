'use client'
import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'

/** Khung có kích thước cố định, tự thu nhỏ cho vừa màn hình. `stageRef` trỏ tới bản gốc để xuất PNG. */
export function ScaledStage({ width, height, stageRef, label, children }: { width: number; height: number; stageRef: Ref<HTMLDivElement>; label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.35)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / width))
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [width])
  return (
    <div ref={box} role="group" aria-label={label} className="relative w-full overflow-hidden rounded-[1.75rem]" style={{ aspectRatio: `${width}/${height}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width, height, transform: `scale(${scale})` }}>
        <div ref={stageRef} style={{ width, height, position: 'relative', overflow: 'hidden' }}>{children}</div>
      </div>
    </div>
  )
}
