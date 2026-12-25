// node tools/webp.mjs <thư mục png>: cắt sát hình và xuất webp vào public/img
import { readdirSync, mkdirSync } from 'node:fs'
import sharp from 'sharp'
const src = process.argv[2], out = new URL('../public/img/', import.meta.url).pathname
mkdirSync(out, { recursive: true })
const width = { career: 420, topic: 640, group: 900, hero: 1500, mountain: 900, type: 720 }
await Promise.all(readdirSync(src).filter((f) => f.endsWith('.png')).map(async (f) => {
  const kind = f.split(/[-.]/)[0]
  // Nhân vật giữ nguyên khung để đứng cùng một đường chân và cùng tỉ lệ
  const img = kind === 'type' ? sharp(src + '/' + f) : sharp(await sharp(src + '/' + f).trim({ background: '#00000000', threshold: 4 }).toBuffer())
  const box = kind === 'career' ? { width: 420, height: 420, fit: 'contain', position: 'south', background: '#00000000' } : { width: width[kind] }
  await img.resize(box).webp({ quality: 86 }).toFile(out + f.replace('.png', '.webp'))
}))
