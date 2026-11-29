import { Link } from '@/shared/ui/Link'

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Không tìm thấy trang</h1>
      <p className="mt-4 text-ink-muted">Đường dẫn có thể đã đổi hoặc không tồn tại.</p>
      <Link href="/" variant="primary" className="mt-8">
        Về trang chủ
      </Link>
    </section>
  )
}
