import { QueryClient } from '@tanstack/react-query'

import { ApiError } from '@/shared/api/client'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // Lỗi 4xx (sai dữ liệu, hết phiên...) thì không thử lại; lỗi mạng hoặc 5xx thử lại tối đa 2 lần.
        retry: (failureCount, error) =>
          !(error instanceof ApiError && error.status < 500) && failureCount < 2,
      },
    },
  })
}
