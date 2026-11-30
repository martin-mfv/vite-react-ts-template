import { QueryClientProvider } from '@tanstack/react-query'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '@/app/App'
import { createQueryClient } from '@/app/queryClient'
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

  const container = document.getElementById('root')
  if (!container) throw new Error('Không tìm thấy #root trong index.html')

  createRoot(container).render(
    <StrictMode>
      <QueryClientProvider client={createQueryClient()}>
        <App />
      </QueryClientProvider>
    </StrictMode>,
  )
}

void start()
