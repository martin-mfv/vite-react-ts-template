import { motion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * Hiệu ứng trượt nhẹ khi phần tử cuộn vào màn hình.
 * - Chỉ dịch chuyển vị trí, KHÔNG làm mờ (opacity), nên chữ luôn hiện trong HTML prerender
 *   và crawler vẫn đọc được.
 * - reducedMotion="user": người dùng bật "giảm chuyển động" trong hệ điều hành thì không có hiệu ứng.
 * - Chỉ trang nào dùng Reveal mới tải thư viện Motion (landing), màn /app không bị ảnh hưởng.
 */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ y: 24 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.5, ease: 'easeOut', delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  )
}
