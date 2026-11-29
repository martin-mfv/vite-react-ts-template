/**
 * Entry chỉ dùng lúc build để prerender trang công khai thành HTML tĩnh (scripts/prerender.ts).
 * Không chạy trên server thật: kết quả là file .html deploy lên Cloudflare Pages.
 */
import { createMemoryHistory } from '@tanstack/react-router'
import { renderToString } from 'react-dom/server'

import { App } from '@/app/App'
import { createQueryClient } from '@/app/queryClient'
import { createAppRouter } from '@/app/router'
import { anonymousAuth } from '@/shared/auth/demoAuth'
import { env } from '@/shared/lib/env'

export { appMeta, notFoundMeta, publicPages } from '@/app/seo'

export const siteUrl = env.VITE_SITE_URL

export async function render(url: string): Promise<string> {
  const queryClient = createQueryClient()
  const router = createAppRouter({
    context: { auth: anonymousAuth, queryClient },
    history: createMemoryHistory({ initialEntries: [url] }),
    scrollRestoration: false,
  })
  await router.load()
  return renderToString(<App router={router} queryClient={queryClient} auth={anonymousAuth} />)
}
