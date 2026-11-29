/// <reference types="vite/client" />

/** Khai báo kiểu cho biến VITE_* trong .env. Thêm biến mới: thêm vào đây và vào .env.example. */
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_ENABLE_MOCKS?: 'true' | 'false'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
