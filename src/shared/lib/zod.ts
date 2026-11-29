import { z } from 'zod'

// Zod 4 thử dùng eval (new Function) để validate nhanh hơn. CSP của site chặn eval
// (script-src 'self'), trình duyệt sẽ báo lỗi console. jitless tắt hẳn việc này.
// Luôn import z từ file này (ESLint chặn import trực tiếp 'zod').
z.config({ jitless: true })

export { z }
