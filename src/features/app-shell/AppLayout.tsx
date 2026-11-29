import { Outlet } from '@tanstack/react-router'

/** Khung chung cho mọi màn sau đăng nhập (/app/*). Thêm sidebar, thanh công cụ tại đây. */
export function AppLayout() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Outlet />
    </div>
  )
}
