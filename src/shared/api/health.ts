import { queryOptions } from '@tanstack/react-query'

import { apiFetch } from './client'

export type HealthResponse = { status: 'ok' | 'degraded' }

/** Ví dụ một query: khai báo key và hàm gọi ở một chỗ, dùng lại bằng useQuery hoặc loader. */
export const healthQuery = queryOptions({
  queryKey: ['health'],
  queryFn: () => apiFetch<HealthResponse>('/health'),
})
