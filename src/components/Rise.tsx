'use client'
import { motion, MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

export const Motion = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>

/** Trượt nhẹ vào vị trí khi cuộn tới. Không ẩn nội dung, nên chưa có JS vẫn đọc được. */
export function Rise({ children, className, delay = 0, y = 36 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div className={className} initial={{ y }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}
