/**
 * Meta SEO, dùng lúc build (scripts/prerender.ts) để sinh HTML tĩnh có sẵn <title>, description,
 * canonical, Open Graph. Đổi tên site và mô tả của dự án tại đây.
 */
export const SITE_NAME = 'Vite React TS Template'

export type PageMeta = { title: string; description?: string; index: boolean }

export const homeMeta: PageMeta = {
  title: SITE_NAME,
  description: 'Template React + TypeScript + Tailwind CSS, deploy Cloudflare Pages.',
  index: true,
}

export const notFoundMeta: PageMeta = { title: `Không tìm thấy trang – ${SITE_NAME}`, index: false }
