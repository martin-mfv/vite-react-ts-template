/**
 * Chỉ cho phép chuyển hướng về đường dẫn nội bộ ("/app", "/app/x?y=1").
 * Chặn "//evil.com" hay "https://evil.com" để tránh lỗ hổng open redirect sau đăng nhập.
 */
export function safeRedirect(target: string | undefined, fallback = '/app'): string {
  if (!target || !target.startsWith('/') || target.startsWith('//') || target.startsWith('/\\')) {
    return fallback
  }
  return target
}
