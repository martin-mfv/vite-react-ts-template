import { useQuery } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'

import { healthQuery } from '@/shared/api/health'
import { useAuth, useAuthClient } from '@/shared/auth/context'
import { Button } from '@/shared/ui/Button'

export function DashboardPage() {
  const auth = useAuth()
  const authClient = useAuthClient()
  const router = useRouter()
  const health = useQuery(healthQuery)

  async function handleSignOut() {
    await authClient.signOut()
    await router.invalidate()
    await router.navigate({ to: '/login' })
  }

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Bảng điều khiển</h1>
      {auth.status === 'authenticated' && (
        <p>
          Đang đăng nhập: <strong>{auth.user.email}</strong>
        </p>
      )}

      <div className="rounded-control border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">Trạng thái API</h2>
        {/* aria-live: trình đọc màn hình đọc lại khi trạng thái thay đổi. */}
        <p aria-live="polite" className="mt-2">
          {health.isPending && 'Đang kiểm tra...'}
          {health.isError && <span className="text-danger">Không kết nối được API.</span>}
          {health.isSuccess && <span className="text-success">API: {health.data.status}</span>}
        </p>
      </div>

      <div>
        <Button variant="secondary" onPress={handleSignOut}>
          Đăng xuất
        </Button>
      </div>
    </section>
  )
}
