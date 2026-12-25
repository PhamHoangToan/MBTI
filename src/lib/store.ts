'use client'
import { useCallback, useMemo, useSyncExternalStore } from 'react'
import type { Answers } from './scoring'

export type QuizState = { answers: Answers; index: number }
export type Dream = { name: string; dream: string; career: string; otherCareer: string; year1: string; year3: string; skills: string[] }

export const KEYS = { quiz: 'fy:quiz', result: 'fy:result', dream: 'fy:dream', practice: 'fy:practice' } as const

// Dự phòng khi trình duyệt chặn localStorage (chế độ riêng tư): vẫn dùng được trong phiên hiện tại.
const memory = new Map<string, string | null>()
const listeners = new Set<() => void>()

function read(key: string): string | null {
  if (memory.has(key)) return memory.get(key)!
  try { return localStorage.getItem(key) } catch { return null }
}
function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
    memory.delete(key)
  } catch { memory.set(key, value) }
  listeners.forEach((l) => l())
}
function subscribe(l: () => void) {
  listeners.add(l)
  window.addEventListener('storage', l)
  return () => { listeners.delete(l); window.removeEventListener('storage', l) }
}

/** Trạng thái lưu trên máy. `ready` là false khi đang dựng ở máy chủ. */
export function useStored<T>(key: string) {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => undefined)
  const value = useMemo<T | null>(() => {
    if (!raw) return null
    try { return JSON.parse(raw) as T } catch { return null }
  }, [raw])
  const set = useCallback((v: T | null) => write(key, v === null ? null : JSON.stringify(v)), [key])
  return { value, set, ready: raw !== undefined }
}
