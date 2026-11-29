import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '@/app/App'
import { createQueryClient } from '@/app/queryClient'
import { createAppRouter } from '@/app/router'
import { createDemoAuth } from '@/shared/auth/demoAuth'
import { env } from '@/shared/lib/env'

import '@/shared/styles/index.css'

async function enableMocking() {
  if (!env.VITE_ENABLE_MOCKS) return
  try {
    const { worker } = await import('@/mocks/browser')
    await worker.start({ onUnhandledFrame: 'bypass', quiet: true })
  } catch (error) {
    // Một số trình duyệt (chế độ riêng tư, trình duyệt nhúng) chặn Service Worker.
    // Khi đó vẫn chạy app, chỉ là các request API sẽ đi tới backend thật.
    console.warn('[mock] Không bật được API giả (MSW), app vẫn chạy không có mock.', error)
  }
}

async function start() {
  await enableMocking()

  const queryClient = createQueryClient()
  // Chỗ cắm xác thực: thay createDemoAuth() bằng client thật (xem README).
  const auth = createDemoAuth()
  const router = createAppRouter({ context: { auth, queryClient } })

  // Tải xong code của trang hiện tại rồi mới vẽ, để HTML prerender không bị nháy trắng.
  await router.load()

  const container = document.getElementById('root')
  if (!container) throw new Error('Không tìm thấy #root trong index.html')

  // Trang prerender đã có HTML sẵn; React vẽ lại toàn bộ với cùng nội dung.
  createRoot(container).render(
    <StrictMode>
      <App router={router} queryClient={queryClient} auth={auth} />
    </StrictMode>,
  )
}

void start()
