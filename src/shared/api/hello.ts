import { queryOptions } from '@tanstack/react-query'

import { apiFetch } from './client'

export type HelloResponse = { message: string }

/** Ví dụ một query: khai báo key và hàm gọi ở một chỗ, dùng lại bằng useQuery. */
export const helloQuery = queryOptions({
  queryKey: ['hello'],
  queryFn: () => apiFetch<HelloResponse>('/hello'),
})
