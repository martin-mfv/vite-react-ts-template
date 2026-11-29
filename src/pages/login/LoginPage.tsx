import { getRouteApi, useRouter } from '@tanstack/react-router'

import { LoginForm, type LoginValues } from '@/features/auth/LoginForm'
import { useAuthClient } from '@/shared/auth/context'
import { safeRedirect } from '@/shared/lib/safeRedirect'

const route = getRouteApi('/login')

export function LoginPage() {
  const auth = useAuthClient()
  const router = useRouter()
  const { redirect } = route.useSearch()

  async function handleLogin({ email }: LoginValues) {
    await auth.signIn(email)
    // Chạy lại beforeLoad của các route để nhận trạng thái đăng nhập mới, rồi quay lại trang cũ.
    await router.invalidate()
    router.history.push(safeRedirect(redirect))
  }

  return (
    <section className="mx-auto max-w-sm px-4 py-20">
      <h1 className="text-3xl font-bold">Đăng nhập</h1>
      <p className="mt-3 text-ink-muted">
        Bản demo: nhập email bất kỳ. Gắn xác thực thật theo hướng dẫn trong README.
      </p>
      <div className="mt-8">
        <LoginForm onSubmit={handleLogin} />
      </div>
    </section>
  )
}
