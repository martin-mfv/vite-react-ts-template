/**
 * Meta SEO của từng trang. Dùng ở hai nơi:
 * - lúc build (scripts/prerender.ts) để sinh HTML tĩnh có sẵn <title>, description, canonical, Open Graph;
 * - lúc chạy (useDocumentMeta) để cập nhật tiêu đề tab khi chuyển trang.
 */
export type PageMeta = {
  title: string
  description?: string
  /** false: thêm robots noindex, không đưa vào sitemap. */
  index: boolean
}

export type PublicPage = PageMeta & { path: string }

export const SITE_NAME = 'Vite React TS Template'

/** Trang công khai được prerender. Thêm trang mới: thêm route + thêm một dòng ở đây. */
export const publicPages: PublicPage[] = [
  {
    path: '/',
    title: SITE_NAME,
    description:
      'Template React + TypeScript + Tailwind CSS, prerender sẵn cho SEO, deploy Cloudflare Pages.',
    index: true,
  },
  {
    path: '/terms',
    title: `Điều khoản sử dụng – ${SITE_NAME}`,
    description: 'Điều khoản sử dụng mẫu.',
    index: true,
  },
  {
    path: '/login',
    title: `Đăng nhập – ${SITE_NAME}`,
    description: 'Đăng nhập bằng email.',
    index: true,
  },
]

/** Mọi trang dưới /app: sau đăng nhập, không index. */
export const appMeta: PageMeta = { title: `Ứng dụng – ${SITE_NAME}`, index: false }

export const notFoundMeta: PageMeta = { title: `Không tìm thấy trang – ${SITE_NAME}`, index: false }

export function getMetaForPath(pathname: string): PageMeta {
  if (pathname === '/app' || pathname.startsWith('/app/')) return appMeta
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return publicPages.find((page) => page.path === normalized) ?? notFoundMeta
}
