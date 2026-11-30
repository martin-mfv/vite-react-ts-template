# syntax=docker/dockerfile:1
#
# Một Dockerfile, nhiều stage:
#   docker build --target dev  -t app:dev  .   -> Vite dev server, hot reload (cổng 5173)
#   docker build --target prod -t app:prod .   -> build tĩnh, phục vụ bằng nginx (cổng 8080)
# Thường không cần gõ lệnh trên: dùng `docker compose` (xem compose.yml và README).

# Image Playwright có sẵn Node 26 (khớp .nvmrc) và Chromium, Firefox, WebKit để chạy e2e trong container.
# Phiên bản phải trùng với @playwright/test trong package-lock.json.
ARG PLAYWRIGHT_VERSION=1.65.1

# ---------- base: Node + trình duyệt Playwright + thư mục làm việc ----------
FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble AS base
WORKDIR /app

# ---------- deps: cài dependency theo lockfile (cache lại khi package*.json không đổi) ----------
FROM base AS deps
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci --no-fund --no-audit

# ---------- dev: chạy Vite dev server ----------
FROM deps AS dev
ENV NODE_ENV=development
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# ---------- build: build bản production (giống Cloudflare Pages) ----------
FROM deps AS build
# Biến VITE_* được đóng vào bundle lúc build, nên truyền bằng build-arg.
ARG VITE_API_URL=http://localhost:8000
ARG VITE_SITE_URL=http://localhost:8080
ARG VITE_ENABLE_MOCKS=false
ENV VITE_API_URL=${VITE_API_URL} \
    VITE_SITE_URL=${VITE_SITE_URL} \
    VITE_ENABLE_MOCKS=${VITE_ENABLE_MOCKS}
COPY . .
RUN npm run build

# ---------- prod: chỉ chứa file tĩnh + nginx, không có Node ----------
FROM nginxinc/nginx-unprivileged:stable-alpine AS prod
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.inc /etc/nginx/conf.d/security-headers.inc
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:8080/ >/dev/null || exit 1
