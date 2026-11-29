/**
 * Biến môi trường của frontend, kiểm tra một lần lúc khởi động.
 * Sai định dạng thì app báo lỗi ngay thay vì chạy sai âm thầm.
 *
 * Cố ý không dùng Zod ở đây: file này nằm trong bundle chính của mọi trang,
 * nên giữ nhỏ. Zod chỉ tải ở trang có form.
 */
function readUrl(name: string, value: string | undefined, fallback: string): string {
  const url = value || fallback
  if (!URL.canParse(url)) throw new Error(`Biến môi trường ${name} không phải URL hợp lệ: "${url}"`)
  return url
}

export const env = {
  VITE_API_URL: readUrl('VITE_API_URL', import.meta.env.VITE_API_URL, 'http://localhost:8000'),
  VITE_SITE_URL: readUrl('VITE_SITE_URL', import.meta.env.VITE_SITE_URL, 'http://localhost:5173'),
  VITE_ENABLE_MOCKS: import.meta.env.VITE_ENABLE_MOCKS === 'true',
} as const
