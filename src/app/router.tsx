import type { QueryClient } from '@tanstack/react-query'
import {
  createRootRouteWithContext,
  createRoute,
  createRouter,
  lazyRouteComponent,
  redirect,
  type RouterHistory,
} from '@tanstack/react-router'

import { AppLayout } from '@/features/app-shell/AppLayout'
import { NotFoundPage } from '@/pages/not-found/NotFoundPage'
import type { AuthClient } from '@/shared/auth/types'

import { RootLayout } from './RootLayout'

/** Dữ liệu mọi route đọc được qua `context` (beforeLoad, loader). */
export type RouterContext = { auth: AuthClient; queryClient: QueryClient }

const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

// Mỗi trang là một chunk JS riêng (lazyRouteComponent): vào trang nào tải code trang đó.
// Ví dụ thư viện animation chỉ nằm trong chunk landing, màn /app không phải tải.

// ---------- Trang công khai (được prerender, có SEO) ----------

const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: lazyRouteComponent(() => import('@/pages/landing/LandingPage'), 'LandingPage'),
})

const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/terms',
  component: lazyRouteComponent(() => import('@/pages/legal/TermsPage'), 'TermsPage'),
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  // Kiểm tra query string: ?redirect=/app/... (đường dẫn quay lại sau khi đăng nhập).
  // Có thể dùng schema Zod ở đây, nhưng hàm thường giữ Zod ngoài bundle chính.
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => ({
    redirect: typeof search.redirect === 'string' ? search.redirect : undefined,
  }),
  component: lazyRouteComponent(() => import('@/pages/login/LoginPage'), 'LoginPage'),
})

// ---------- Ứng dụng sau đăng nhập (SPA, noindex) ----------

const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/app',
  beforeLoad: ({ context, location }) => {
    if (context.auth.getState().status !== 'authenticated') {
      throw redirect({ to: '/login', search: { redirect: location.href } })
    }
  },
  component: AppLayout,
})

const dashboardRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/',
  // Màn nặng (PDF.js, biểu đồ...) càng nên lazy-load như thế này.
  component: lazyRouteComponent(
    () => import('@/features/dashboard/DashboardPage'),
    'DashboardPage',
  ),
})

export const routeTree = rootRoute.addChildren([
  landingRoute,
  termsRoute,
  loginRoute,
  appRoute.addChildren([dashboardRoute]),
])

export function createAppRouter({
  context,
  history,
  scrollRestoration = true,
}: {
  context: RouterContext
  history?: RouterHistory
  /** Tắt khi prerender: tránh chèn script inline vào HTML (bị CSP chặn). */
  scrollRestoration?: boolean
}) {
  return createRouter({
    routeTree,
    context,
    history,
    // Rê chuột vào link là tải trước code và dữ liệu của trang đích.
    defaultPreload: 'intent',
    scrollRestoration,
  })
}

export type AppRouter = ReturnType<typeof createAppRouter>

declare module '@tanstack/react-router' {
  interface Register {
    router: AppRouter
  }
}
