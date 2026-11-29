import { QueryClientProvider, type QueryClient } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'

import { AuthProvider } from '@/shared/auth/AuthProvider'
import type { AuthClient } from '@/shared/auth/types'

import type { AppRouter } from './router'

type AppProps = { router: AppRouter; queryClient: QueryClient; auth: AuthClient }

/** Gốc của ứng dụng: gắn các provider dùng chung. Dùng cho cả trình duyệt và prerender. */
export function App({ router, queryClient, auth }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider client={auth}>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryClientProvider>
  )
}
