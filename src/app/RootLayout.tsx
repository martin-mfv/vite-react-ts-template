import {
  type NavigateOptions,
  Outlet,
  type ToOptions,
  useRouter,
  useRouterState,
} from '@tanstack/react-router'
import { useMemo } from 'react'
import { RouterProvider as AriaRouterProvider } from 'react-aria-components'

import { useAuth } from '@/shared/auth/context'
import { useDocumentMeta } from '@/shared/hooks/useDocumentMeta'
import { Link } from '@/shared/ui/Link'

import { getMetaForPath, SITE_NAME } from './seo'

// href của Link/Button React Aria chỉ nhận đường dẫn có trong router: gõ sai là báo lỗi khi viết code.
// routerOptions: truyền thêm tuỳ chọn của TanStack Router (replace, search...).
declare module 'react-aria-components' {
  interface RouterConfig {
    href: NonNullable<ToOptions['to']>
    routerOptions: Omit<NavigateOptions, 'to' | 'from'>
  }
}

export function RootLayout() {
  const router = useRouter()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const meta = useMemo(() => getMetaForPath(pathname), [pathname])
  const auth = useAuth()
  useDocumentMeta(meta)

  return (
    // Cho Link/Button của React Aria điều hướng bằng TanStack Router (không tải lại trang).
    <AriaRouterProvider
      navigate={(href, options) => router.navigate({ ...options, to: href })}
      useHref={(href) => router.buildLocation({ to: href }).href}
    >
      <>
        <a
          href="#main"
          className="sr-only rounded-control bg-surface focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2"
        >
          Bỏ qua tới nội dung chính
        </a>
        <div className="flex min-h-dvh flex-col">
          <header className="border-b border-border bg-surface">
            <nav
              aria-label="Điều hướng chính"
              className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4"
            >
              <Link href="/" className="text-base font-bold text-ink">
                {SITE_NAME}
              </Link>
              {auth.status === 'authenticated' ? (
                <Link href="/app">Vào ứng dụng</Link>
              ) : (
                <Link href="/login">Đăng nhập</Link>
              )}
            </nav>
          </header>
          <main id="main" className="flex-1">
            <Outlet />
          </main>
          <footer className="border-t border-border py-6 text-center text-sm text-ink-muted">
            <Link href="/terms">Điều khoản sử dụng</Link>
          </footer>
        </div>
      </>
    </AriaRouterProvider>
  )
}
