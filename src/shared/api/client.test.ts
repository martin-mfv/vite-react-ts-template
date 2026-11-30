import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { apiUrl } from '@/mocks/handlers'
import { server } from '@/mocks/server'

import { ApiError, apiFetch } from './client'

describe('apiFetch', () => {
  it('trả về dữ liệu JSON khi thành công', async () => {
    await expect(apiFetch('/hello')).resolves.toEqual({ message: 'Hello world' })
  })

  it('ném ApiError kèm mã lỗi nghiệp vụ khi backend báo lỗi', async () => {
    // Ghi đè handler cho riêng test này (tự reset sau mỗi test).
    server.use(
      http.post(apiUrl('/jobs'), () =>
        HttpResponse.json(
          { code: 'JOB_ALREADY_RUNNING', message: 'Đang có job chạy' },
          { status: 409 },
        ),
      ),
    )

    const error = await apiFetch('/jobs', { method: 'POST', body: {} }).catch((e: unknown) => e)

    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ status: 409, code: 'JOB_ALREADY_RUNNING' })
  })
})
