/**
 * Entry chỉ dùng lúc build để prerender trang chủ thành HTML tĩnh (scripts/prerender.ts).
 * Không chạy trên server thật: kết quả là file .html deploy lên Cloudflare Pages.
 */
import { QueryClientProvider } from '@tanstack/react-query'
import { renderToString } from 'react-dom/server'

import { App } from '@/app/App'
import { createQueryClient } from '@/app/queryClient'
import { env } from '@/shared/lib/env'

export { homeMeta, notFoundMeta } from '@/app/seo'

export const siteUrl = env.VITE_SITE_URL

/** HTML của trang chủ. Chữ lấy từ API lúc chạy, nên HTML tĩnh có trạng thái đang tải. */
export function render(): string {
  return renderToString(
    <QueryClientProvider client={createQueryClient()}>
      <App />
    </QueryClientProvider>,
  )
}
