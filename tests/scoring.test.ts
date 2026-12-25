import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { AXES, score, type Answer, type Answers } from '../src/lib/scoring.ts'
import { QUESTIONS } from '../src/data/questions.ts'
import { TYPES } from '../src/data/types.ts'
import { CAREERS, FIELDS, careersFor } from '../src/data/careers.ts'
import { TOPICS } from '../src/data/topics.ts'
import { GROUPS } from '../src/data/mbti.ts'

const fill = (pick: (q: (typeof QUESTIONS)[number]) => number): Answers =>
  Object.fromEntries(QUESTIONS.map((q) => [q.id, pick(q) as Answer]))

test('ít nhất 40 câu, chia đều 4 cặp, mỗi vế nằm bên trái một nửa số lần', () => {
  assert.ok(QUESTIONS.length >= 40)
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length)
  for (const axis of AXES) {
    const own = QUESTIONS.filter((q) => q.axis === axis)
    assert.equal(own.length, QUESTIONS.length / 4)
    assert.equal(own.filter((q) => q.left === axis[0]).length, own.length / 2)
    assert.ok(own.every((q) => axis.includes(q.left)))
  }
})

test('trả lời nhất quán theo từng mã thì ra đúng mã đó, 100%', () => {
  for (const { code } of TYPES) {
    const r = score(QUESTIONS, fill((q) => (code.includes(q.left) ? 0 : 3)))
    assert.equal(r.code, code)
    assert.ok(r.axes.every((a) => a.winnerPercent === 100))
  }
})

test('chọn "hơi giống" cho kết quả nghiêng nhẹ hơn', () => {
  const r = score(QUESTIONS, fill((q) => ('ENFP'.includes(q.left) ? 1 : 2)))
  assert.equal(r.code, 'ENFP')
  assert.ok(r.axes.every((a) => a.winnerPercent === 67))
})

test('luôn chọn một bên màn hình thì hòa và dùng quy ước cố định', () => {
  const r = score(QUESTIONS, fill(() => 0))
  assert.equal(r.code, 'INFP')
  assert.ok(r.axes.every((a) => a.firstPercent === 50 && a.balanced))
})

test('thiếu câu trả lời thì báo lỗi, không đoán', () => {
  const a = fill(() => 1); delete a[7]
  assert.throws(() => score(QUESTIONS, a), /câu 7/)
})

test('dữ liệu đủ 16 nhóm, đủ nghề và đủ hình', () => {
  assert.deepEqual(TYPES.map((t) => t.code).sort(), Object.values(GROUPS).flatMap((g) => g.types).sort())
  assert.equal(new Set(TYPES.map((t) => t.summary)).size, 16)
  const img = (n: string) => assert.ok(existsSync(new URL(`../public/img/${n}.webp`, import.meta.url)), n)
  for (const t of TYPES) { assert.ok(careersFor(t.code).length >= 4, t.code); img('type-' + t.code.toLowerCase()) }
  for (const f of FIELDS) assert.ok(CAREERS.some((c) => c.field === f))
  CAREERS.forEach((c) => img('career-' + c.slug)); TOPICS.forEach((t) => img('topic-' + t.img)); Object.keys(GROUPS).forEach((g) => img('group-' + g))
})
