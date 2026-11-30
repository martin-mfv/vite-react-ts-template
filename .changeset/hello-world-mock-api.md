---
'vite-react-ts-template': minor
---

Rút template về một trang Hello world, chữ lấy từ API giả (MSW), để tạo dự án mới rồi áp design system riêng. Các lib vẫn cài sẵn, bỏ code mẫu (router, auth demo, các trang, form, component UI). Prerender rút gọn cho trang chủ (meta SEO, 404, sitemap, robots). Docker: image Playwright để chạy e2e trong container, `init: true` cho service `dev`, PROD mặc định bật API giả. `NODE_ENV` đặt theo từng lệnh qua `cross-env`: build là `production`, test là `test`.
