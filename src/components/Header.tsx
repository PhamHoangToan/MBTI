'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '@/data/nav'
import { Compass } from './Compass'

export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href) || (href === '/trac-nghiem' && path === '/ket-qua'))
  return (
    <header className="sticky top-0 z-40 border-b border-navy/8 bg-cream/90 backdrop-blur-md" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a href="#noi-dung" className="btn btn-dark absolute left-4 top-2 -translate-y-24 focus:translate-y-0">Tới nội dung chính</a>
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 whitespace-nowrap text-lg font-extrabold tracking-tight">
          <Compass className="size-10" /> FIND YOURSELF
        </Link>
        <nav aria-label="Menu chính" className="hidden gap-1 lg:flex">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} aria-current={active(href) ? 'page' : undefined}
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] font-medium transition hover:bg-lavender aria-[current]:bg-navy aria-[current]:text-cream">
              {label}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-di-dong" aria-label={open ? 'Đóng menu' : 'Mở menu'}
          className="grid size-12 place-items-center rounded-full bg-lavender lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="menu-di-dong" aria-label="Menu chính" className="wrap absolute inset-x-0 top-full flex h-[calc(100dvh-72px)] flex-col gap-1 overflow-auto bg-cream py-6 lg:hidden">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active(href) ? 'page' : undefined}
              className="rounded-2xl px-4 py-3.5 text-2xl font-bold tracking-tight aria-[current]:bg-lavender">
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
