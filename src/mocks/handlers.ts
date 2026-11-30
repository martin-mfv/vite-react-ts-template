import { http, HttpResponse } from 'msw'

import { env } from '@/shared/lib/env'

/** URL đầy đủ của một endpoint backend, để handler khớp đúng request của apiFetch. */
export const apiUrl = (path: string) => new URL(path, env.VITE_API_URL).toString()

/** API giả dùng chung cho dev (trình duyệt) và test (Node). Thêm endpoint mới tại đây. */
export const handlers = [
  http.get(apiUrl('/hello'), () => HttpResponse.json({ message: 'Hello world' })),
]
