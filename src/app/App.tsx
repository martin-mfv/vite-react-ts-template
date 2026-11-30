import { useQuery } from '@tanstack/react-query'

import { helloQuery } from '@/shared/api/hello'

/** Trang Hello world: chữ lấy từ API (API giả MSW khi VITE_ENABLE_MOCKS=true). */
export function App() {
  const { data, isPending, isError } = useQuery(helloQuery)

  return (
    <main className="grid min-h-dvh place-items-center">
      {isPending ? (
        <p>Đang tải…</p>
      ) : isError ? (
        <p role="alert">Không tải được dữ liệu.</p>
      ) : (
        <h1 className="text-3xl">{data.message}</h1>
      )}
    </main>
  )
}
