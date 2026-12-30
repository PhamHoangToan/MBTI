'use client'
import { Users, X } from 'lucide-react'
import { useRef } from 'react'

const MEMBERS = [
  ['Nguyễn Trần Thanh Phúc', 'GVCN188'],
  ['Bùi Thị Khuyên', 'GV1618'],
  ['Nguyễn Kim Khoa', 'GV1063'],
  ['Lê Thảo Linh', 'GV1517'],
]

export function TeamButton() {
  const ref = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="btn btn-line"><Users size={20} /> Nhóm thực hiện</button>
      <dialog ref={ref} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-labelledby="ten-san-pham"
        className="m-auto w-[min(32rem,calc(100%-1.5rem))] rounded-[2rem] bg-cream p-0 text-navy">
        <div className="relative p-6 md:p-10">
          <button type="button" onClick={() => ref.current?.close()} aria-label="Đóng" className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white hover:bg-lavender"><X /></button>
          <p className="pr-12 font-semibold text-purple-ink">Hạng mục chủ đề: Viết lên ước mơ</p>
          <h2 id="ten-san-pham" className="mt-1 pr-12 text-4xl">La bàn tính cách</h2>
          <p className="mt-6 text-lg">Tên nhóm: <strong>Happyness</strong></p>
          <ul className="mt-3 divide-y divide-navy/15 border-t-2 border-navy text-lg">
            {MEMBERS.map(([name, code]) => <li key={code} className="flex flex-wrap justify-between gap-x-4 py-4"><span className="font-bold">{name}</span><span className="text-navy-soft">{code}</span></li>)}
          </ul>
        </div>
      </dialog>
    </>
  )
}
