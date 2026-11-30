import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'

import { apiUrl } from '@/mocks/handlers'
import { server } from '@/mocks/server'
import { findA11yViolations } from '@/test/axe'

import { App } from './App'

function renderApp() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  )
}

test('hiện chữ Hello world lấy từ API', async () => {
  renderApp()
  expect(await screen.findByRole('heading', { level: 1, name: 'Hello world' })).toBeInTheDocument()
})

test('hiện câu lỗi khi API lỗi', async () => {
  server.use(http.get(apiUrl('/hello'), () => new HttpResponse(null, { status: 500 })))
  renderApp()
  expect(await screen.findByRole('alert')).toHaveTextContent('Không tải được dữ liệu.')
})

test('không có lỗi accessibility', async () => {
  const { container } = renderApp()
  await screen.findByRole('heading', { level: 1 })
  expect(await findA11yViolations(container)).toEqual([])
})
