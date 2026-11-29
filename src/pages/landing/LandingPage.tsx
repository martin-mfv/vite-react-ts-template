import { Accessibility, Gauge, Search } from 'lucide-react'

import { Link } from '@/shared/ui/Link'
import { Reveal } from '@/shared/ui/Reveal'

const features = [
  {
    icon: Search,
    title: 'SEO sẵn',
    body: 'Trang công khai được prerender thành HTML tĩnh với title, description, canonical và Open Graph.',
  },
  {
    icon: Accessibility,
    title: 'Accessibility',
    body: 'Component từ React Aria: bàn phím, focus và ARIA đúng chuẩn. Có kiểm tra axe trong test.',
  },
  {
    icon: Gauge,
    title: 'Nhẹ và nhanh',
    body: 'Vite build, lazy-load màn nặng, host miễn phí trên Cloudflare Pages.',
  },
]

export function LandingPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Bắt đầu dự án frontend trong vài phút
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-ink-muted">
          React, TypeScript, Tailwind CSS và React Aria Components, cấu hình sẵn lint, test, Docker
          và deploy.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/login" variant="primary">
            Dùng thử
          </Link>
          <Link href="/terms" variant="secondary">
            Điều khoản
          </Link>
        </div>
      </section>

      <section aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 pb-24">
        <h2 id="features-title" className="sr-only">
          Tính năng
        </h2>
        <ul className="grid gap-6 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, body }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.08}>
                <article className="h-full rounded-control border border-border bg-surface p-6">
                  <Icon aria-hidden="true" className="size-6 text-primary" />
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-ink-muted">{body}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
