import { env } from '@/shared/lib/env'

/** Lỗi trả về từ backend. `code` là mã lỗi nghiệp vụ (ví dụ `JOB_ALREADY_RUNNING`) nếu có. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string | undefined

  constructor(status: number, message: string, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

type ApiRequestInit = Omit<RequestInit, 'body'> & { body?: unknown }

/**
 * Điểm duy nhất gọi backend. Feature không gọi `fetch` trực tiếp.
 * Gửi kèm cookie (phiên đăng nhập httpOnly), tự chuyển body sang JSON và ném `ApiError` khi lỗi.
 */
export async function apiFetch<T>(path: string, init: ApiRequestInit = {}): Promise<T> {
  const { body, headers, ...rest } = init
  const requestHeaders = new Headers(headers)
  requestHeaders.set('Accept', 'application/json')
  if (body !== undefined) requestHeaders.set('Content-Type', 'application/json')

  const response = await fetch(new URL(path, env.VITE_API_URL), {
    credentials: 'include',
    ...rest,
    headers: requestHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      message?: string
      code?: string
    } | null
    throw new ApiError(response.status, data?.message ?? response.statusText, data?.code)
  }

  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}
