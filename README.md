# vite-react-ts-template

Template khởi tạo frontend **React + TypeScript + Tailwind CSS**, dựng bằng **Vite**, host miễn phí trên **Cloudflare Pages**.

Template chỉ có một trang Hello world, chữ lấy từ API giả (MSW), được prerender thành HTML tĩnh có meta SEO. Mục đích: tạo dự án mới từ template rồi áp design system riêng của dự án. Template có sẵn:

- **Lib đã cài sẵn:** TanStack Query (đang dùng cho trang Hello world), TanStack Router, React Aria Components, React Hook Form + Zod, lucide-react, Motion. Các lib chưa dùng thì chưa nối vào code.
- **SEO:** trang chủ được prerender, có title, description, canonical, Open Graph, `sitemap.xml`, `robots.txt` và trang 404 thật.
- **Gọi API:** `apiFetch`, `ApiError`, cấu hình TanStack Query và API giả MSW cho dev, test.
- **Công cụ phát triển:** lint, format, unit test, e2e trên 3 trình duyệt, kiểm tra accessibility bằng axe, Docker DEV/PROD, CI GitHub Actions và Dependabot.

---

## Mục lục

1. [Tech stack](#1-tech-stack)
2. [Tạo dự án mới từ template](#2-tạo-dự-án-mới-từ-template)
3. [Chạy dự án](#3-chạy-dự-án)
4. [Các lệnh npm](#4-các-lệnh-npm)
5. [Cấu trúc thư mục](#5-cấu-trúc-thư-mục)
6. [SEO và prerender](#6-seo-và-prerender)
7. [Gọi API](#7-gọi-api)
8. [Giao diện và lib cài sẵn](#8-giao-diện-và-lib-cài-sẵn)
9. [Biến môi trường](#9-biến-môi-trường)
10. [Test](#10-test)
11. [Docker](#11-docker)
12. [Deploy lên Cloudflare Pages](#12-deploy-lên-cloudflare-pages)
13. [CI và cập nhật dependency](#13-ci-và-cập-nhật-dependency)
14. [Quy ước code](#14-quy-ước-code)
15. [Ghi chú về lựa chọn kỹ thuật](#15-ghi-chú-về-lựa-chọn-kỹ-thuật)
16. [Release chuyên nghiệp (Changesets)](#16-release-chuyên-nghiệp-changesets)
17. [Xử lý sự cố](#17-xử-lý-sự-cố)

---

## 1. Tech stack

Phiên bản dưới đây là bản đã cài lúc tạo template, khóa trong `package-lock.json`.

| Hạng mục             | Công nghệ                                                              | Phiên bản   |
| -------------------- | ---------------------------------------------------------------------- | ----------- |
| Runtime              | Node.js LTS (`.nvmrc`)                                                 | 26          |
| Package manager      | npm                                                                    | đi kèm Node |
| Ngôn ngữ             | TypeScript (strict)                                                    | 6.0         |
| UI                   | React                                                                  | 19.3        |
| Build                | Vite (Rolldown)                                                        | 8.4         |
| CSS                  | Tailwind CSS                                                           | 4.3         |
| Component accessible | React Aria Components                                                  | 1.22        |
| Routing              | TanStack Router                                                        | 1.170       |
| Dữ liệu từ server    | TanStack Query                                                         | 5.108       |
| Form và validate     | React Hook Form + Zod                                                  | 7.92 / 4.6  |
| Icon                 | lucide-react                                                           | 1.84        |
| Animation            | Motion                                                                 | 14.14       |
| Lint                 | ESLint (flat config) + typescript-eslint + react-hooks + react-refresh | 10.16       |
| Format               | Prettier + prettier-plugin-tailwindcss                                 | 3.10        |
| Unit test            | Vitest + React Testing Library + jsdom                                 | 5.1         |
| Mock API             | MSW                                                                    | 3.0         |
| Accessibility test   | axe-core, @axe-core/playwright                                         | 4.14        |
| E2E test             | Playwright (Chromium, Firefox, WebKit)                                 | 1.65        |
| Chạy thử             | Docker multi-stage (image Playwright Node 26, nginx unprivileged)      |             |
| Hosting              | Cloudflare Pages                                                       |             |

---

## 2. Tạo dự án mới từ template

**Cách 1: trên GitHub.** Bấm **Use this template → Create a new repository**, đặt tên, rồi clone repo mới về máy.

**Cách 2: bằng GitHub CLI.**

```bash
gh repo create ten-du-an-moi --template martin-mfv/vite-react-ts-template --private --clone
```

Sau khi tạo, đổi những chỗ mang tên template:

| File                          | Đổi gì                                  |
| ----------------------------- | --------------------------------------- |
| `package.json`                | `name`                                  |
| `src/app/seo.ts`              | `SITE_NAME`, mô tả trang chủ            |
| `public/favicon.svg`          | Logo                                    |
| `src/shared/styles/index.css` | Design token của dự án trong `@theme`   |
| `src/app/App.tsx`             | Thay trang Hello world bằng app của bạn |
| `LICENSE`                     | Tên chủ sở hữu, nếu cần                 |

Template là bản sao. Khi template được sửa, các dự án đã tạo trước đó không tự nhận thay đổi. Nếu muốn lấy một cải tiến, hãy so sánh và chép tay phần cần thiết.

---

## 3. Chạy dự án

Có hai cách. Chọn một.

### Cách A: Docker (không cần cài Node)

Cần Docker Desktop hoặc Docker Engine có Compose.

```bash
cp .env.example .env
```

```bash
docker compose up dev
```

Mở <http://localhost:5173>. Sửa file trong `src/` thì trình duyệt tự cập nhật.

### Cách B: Node trên máy

Cần Node **22.12 trở lên** (khuyên dùng bản trong `.nvmrc`). Nếu dùng `fnm` hoặc `nvm`:

```bash
fnm use
```

```bash
npm ci
```

```bash
cp .env.example .env
```

```bash
npm run dev
```

Mở <http://localhost:5173>, trang hiện chữ **Hello world**. Chữ này lấy từ `GET /hello` của API giả trong `src/mocks/handlers.ts` (cần `VITE_ENABLE_MOCKS=true`, có sẵn trong `.env.example`).

---

## 4. Các lệnh npm

| Lệnh                                      | Việc làm                                                         |
| ----------------------------------------- | ---------------------------------------------------------------- |
| `npm run dev`                             | Chạy Vite dev server ở cổng 5173                                 |
| `npm run build`                           | Kiểm tra kiểu, build production, prerender trang chủ vào `dist/` |
| `npm run build:spa`                       | Build không prerender (debug nhanh)                              |
| `npm run preview`                         | Phục vụ `dist/` ở cổng 4173 để xem bản build                     |
| `npm run typecheck`                       | Kiểm tra kiểu TypeScript                                         |
| `npm run lint` / `npm run lint:fix`       | Chạy ESLint / tự sửa lỗi sửa được                                |
| `npm run format` / `npm run format:check` | Định dạng code bằng Prettier / chỉ kiểm tra                      |
| `npm run test`                            | Chạy unit test một lần                                           |
| `npm run test:watch`                      | Chạy unit test và chạy lại khi sửa file                          |
| `npm run test:coverage`                   | Unit test kèm báo cáo coverage (`coverage/`)                     |
| `npm run test:e2e`                        | Chạy e2e Playwright (cần `npm run build` trước)                  |
| `npm run check`                           | typecheck + lint + format:check + test, chạy trước khi đẩy code  |

Mỗi lệnh tự đặt `NODE_ENV` qua `cross-env` (chạy được cả trên Windows): build là `production`, test là `test`, dev server là `development`.

---

## 5. Cấu trúc thư mục

```
.
├── .github/
│   ├── workflows/ci.yml        # CI: check, e2e, build Docker
│   └── dependabot.yml          # Tự mở PR cập nhật dependency
├── docker/
│   ├── nginx.conf              # nginx cho bản PROD, mô phỏng Cloudflare Pages
│   └── security-headers.inc    # Header bảo mật dùng chung
├── e2e/                        # Test Playwright
├── public/
│   ├── _headers                # Header HTTP trên Cloudflare Pages (CSP, cache)
│   ├── favicon.svg
│   └── mockServiceWorker.js    # Sinh bởi MSW, không sửa tay
├── scripts/
│   └── prerender.ts            # Sinh index.html, 404.html, sitemap, robots sau khi build
├── src/
│   ├── app/
│   │   ├── App.tsx             # Trang Hello world
│   │   ├── queryClient.ts      # Cấu hình TanStack Query
│   │   └── seo.ts              # Meta SEO của trang chủ và trang 404
│   ├── shared/
│   │   ├── api/                # apiFetch, ApiError, query mẫu (hello.ts)
│   │   ├── lib/                # env, zod
│   │   └── styles/index.css    # Tailwind + chỗ đặt design token
│   ├── mocks/                  # API giả bằng MSW (dev và test)
│   ├── test/                   # Cấu hình test, helper axe
│   ├── entry-server.tsx        # Entry dùng khi prerender
│   └── main.tsx                # Entry trình duyệt: bật API giả, gắn QueryClientProvider
├── compose.yml
├── Dockerfile                  # Multi-stage: base, deps, dev, build, prod
├── eslint.config.js
├── index.html
├── playwright.config.ts
├── tsconfig*.json
└── vite.config.ts              # Cấu hình Vite, Vitest, alias @, tách chunk
```

Alias `@/` trỏ tới `src/`, ví dụ `import { apiFetch } from '@/shared/api/client'`.

---

## 6. SEO và prerender

`npm run build` chạy ba bước:

1. `vite build` sinh bundle cho trình duyệt vào `dist/`.
2. `vite build --ssr src/entry-server.tsx` sinh bản render dùng lúc build.
3. `node scripts/prerender.ts` render trang chủ thành HTML và ghi vào `dist/`.

| File               | Dùng cho                                                    |
| ------------------ | ----------------------------------------------------------- |
| `dist/index.html`  | Trang chủ, có sẵn title, description, canonical, Open Graph |
| `dist/404.html`    | Trang không tìm thấy, HTML thuần, trả mã 404 thật           |
| `dist/sitemap.xml` | Danh sách trang cho công cụ tìm kiếm                        |
| `dist/robots.txt`  | Trỏ tới sitemap                                             |

Crawler và mạng xã hội (Facebook, Zalo) thường không chạy JavaScript, nên chúng đọc thẳng meta trong HTML này. Chữ Hello world lấy từ API lúc chạy, nên HTML tĩnh chỉ có trạng thái "Đang tải…". Nội dung muốn crawler đọc được thì viết thẳng trong component, không lấy từ API.

Kiểm tra nhanh:

```bash
npm run build && npm run preview
```

```bash
curl -s http://localhost:4173/ | grep -E "<title>|description|canonical"
```

`VITE_SITE_URL` phải là domain thật khi build bản production, vì canonical và sitemap dùng giá trị này.

---

## 7. Gọi API

Mọi lời gọi backend đi qua `apiFetch` trong `src/shared/api/client.ts`. ESLint chặn dùng `fetch` trực tiếp ngoài thư mục này.

`apiFetch` tự gửi cookie phiên (`credentials: 'include'`), tự chuyển body sang JSON, và ném `ApiError` (gồm `status`, `code`) khi lỗi.

Khai báo query một lần bằng `queryOptions`, rồi dùng lại ở bất kỳ đâu:

```ts
// src/shared/api/jobs.ts
export const jobQuery = (id: string) =>
  queryOptions({
    queryKey: ['jobs', id],
    queryFn: () => apiFetch<Job>(`/jobs/${id}`),
  })
```

```tsx
const job = useQuery(jobQuery(id))
```

Gửi dữ liệu dùng `useMutation`:

```tsx
const createJob = useMutation({
  mutationFn: (body: NewJob) => apiFetch<Job>('/jobs', { method: 'POST', body }),
})
```

Bắt mã lỗi nghiệp vụ:

```ts
if (error instanceof ApiError && error.code === 'JOB_ALREADY_RUNNING') { ... }
```

`src/app/queryClient.ts` cấu hình để không thử lại với lỗi 4xx, còn lỗi mạng hoặc 5xx thử lại tối đa 2 lần.

### API giả (MSW)

Khi `VITE_ENABLE_MOCKS=true`, trình duyệt dùng API giả trong `src/mocks/handlers.ts`. Unit test luôn dùng các handler này. Thêm endpoint mới:

```ts
http.get(apiUrl('/jobs/:id'), ({ params }) => HttpResponse.json({ id: params.id, status: 'done' })),
```

Khi đã có backend thật, đặt `VITE_ENABLE_MOCKS=false`.

---

## 8. Giao diện và lib cài sẵn

Đặt design token của dự án trong `@theme` của `src/shared/styles/index.css`. Mỗi biến sinh ra class Tailwind tương ứng, ví dụ `--color-primary` cho `bg-primary`, `text-primary`, `border-primary`. Prettier tự sắp xếp class Tailwind khi định dạng.

Các lib đã cài nhưng chưa nối vào code, dùng khi cần:

| Lib                   | Dùng cho                                                         |
| --------------------- | ---------------------------------------------------------------- |
| TanStack Router       | Định tuyến khi app có nhiều trang                                |
| React Aria Components | Component accessible (Button, Dialog, Select...), tự lo bàn phím |
| React Hook Form + Zod | Form và validate. Import `z` từ `@/shared/lib/zod`               |
| lucide-react          | Icon                                                             |
| Motion                | Animation                                                        |

Accessibility được kiểm tra bằng axe trong unit test (`src/test/axe.ts`) và e2e (`@axe-core/playwright`, chuẩn WCAG 2 A/AA, gồm độ tương phản màu). Công cụ chỉ bắt được một phần lỗi. Hãy tự thử: đi hết luồng bằng Tab, Enter, Space, và nghe bằng VoiceOver hoặc NVDA.

---

## 9. Biến môi trường

Sao chép `.env.example` thành `.env`. Biến khai báo kiểu ở `src/vite-env.d.ts` và được kiểm tra ở `src/shared/lib/env.ts`.

| Biến                | Mặc định                | Ý nghĩa                                                   |
| ------------------- | ----------------------- | --------------------------------------------------------- |
| `VITE_API_URL`      | `http://localhost:8000` | Địa chỉ backend                                           |
| `VITE_SITE_URL`     | `http://localhost:5173` | Domain công khai, dùng cho canonical, Open Graph, sitemap |
| `VITE_ENABLE_MOCKS` | `false`                 | `true` thì dùng API giả MSW                               |

Mọi biến `VITE_*` được đóng vào bundle lúc build và **ai cũng xem được trong trình duyệt**. Không đặt secret, API key riêng tư hay mật khẩu vào đây.

Thêm biến mới: thêm vào `.env.example`, `src/vite-env.d.ts` và `src/shared/lib/env.ts`.

---

## 10. Test

### Unit và component (Vitest)

Test đặt cạnh file được test, đuôi `.test.ts(x)`.

```bash
npm run test:watch
```

- Truy vấn theo cách người dùng thấy: `getByRole`, `getByLabelText`. Nếu không tìm được phần tử theo role, thường là markup chưa đúng accessibility.
- Mô phỏng thao tác bằng `userEvent`.
- Kiểm tra accessibility: `expect(await findA11yViolations(container)).toEqual([])`.
- API giả tự chạy cho mọi test. Request nào không có handler sẽ làm test lỗi, nên test không bao giờ gọi mạng thật. Ghi đè cho một test bằng `server.use(...)` như trong `client.test.ts`.

### E2E (Playwright)

Test chạy trên bản build (build với `VITE_ENABLE_MOCKS=true` để có API giả):

```bash
npx playwright install
```

```bash
npm run build && npm run test:e2e
```

Bộ e2e có sẵn kiểm tra: HTML prerender có meta SEO, trang hiện chữ Hello world lấy từ API giả, không có lỗi axe, không có lỗi console (gồm vi phạm CSP).

Chạy e2e trong container DEV (đang chạy `docker compose up dev`), không cần cài trình duyệt trên máy. Image DEV dựng từ image Playwright nên có sẵn Chromium, Firefox, WebKit:

```bash
docker compose exec dev sh -c 'npm run build && npm run test:e2e'
```

Chạy e2e vào bản Docker PROD (giống production nhất, có CSP thật), không cần cài trình duyệt trên máy:

```bash
docker compose up -d --build prod
```

```bash
docker run --rm --ipc=host --add-host=host.docker.internal:host-gateway -v "$PWD":/app -w /app -e E2E_BASE_URL=http://host.docker.internal:8080 mcr.microsoft.com/playwright:v1.65.1-noble npx playwright test
```

Phiên bản image Playwright (ở lệnh trên và `ARG PLAYWRIGHT_VERSION` trong `Dockerfile`) phải trùng với `@playwright/test` trong `package-lock.json`.

---

## 11. Docker

Một `Dockerfile` multi-stage:

| Stage   | Nội dung                                          | Dùng khi                |
| ------- | ------------------------------------------------- | ----------------------- |
| `base`  | Image Playwright (Node 26, 3 trình duyệt)         | Dùng chung              |
| `deps`  | `npm ci` theo lockfile                            | Dùng chung, có cache    |
| `dev`   | Vite dev server, cổng 5173                        | Phát triển              |
| `build` | `npm run build`                                   | Trung gian              |
| `prod`  | Chỉ file tĩnh + nginx, cổng 8080, không chạy root | Chạy thử bản production |

```bash
docker compose up dev
```

```bash
docker compose up --build prod
```

- **DEV:** mount thư mục code vào container để hot reload. `node_modules` nằm trong volume riêng của container. Sau khi sửa `package.json`, chạy `docker compose build dev` rồi `docker compose up dev -V` để cài lại. Chạy e2e trong container bằng `docker compose exec dev sh -c 'npm run build && npm run test:e2e'` (mục 10). `init: true` trong `compose.yml` dọn tiến trình zombie sau mỗi lần chạy, nếu thiếu thì lần chạy sau Vite báo `Found another Vite preview process`.
- **PROD:** nginx mô phỏng Cloudflare Pages: trang prerender, đường dẫn lạ trả 404 thật, header bảo mật giống `public/_headers`. Mặc định bật API giả (`VITE_ENABLE_MOCKS=true`) để trang Hello world chạy được ngay. Riêng `connect-src` trong `docker/security-headers.inc` cho phép thêm `http://localhost:8000` (`VITE_API_URL` mặc định), vì CSP chặn request tới API khác domain kể cả khi API giả đã bật.
- Biến `VITE_*` của PROD truyền qua build-arg, ví dụ khi đã có backend thật:

  ```bash
  VITE_API_URL=https://api.example.com VITE_SITE_URL=https://example.com VITE_ENABLE_MOCKS=false docker compose build prod
  ```

Docker PROD dùng để chạy thử. Bản thật deploy lên Cloudflare Pages (mục 12).

---

## 12. Deploy lên Cloudflare Pages

1. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**, chọn repo.
2. Cấu hình build:

   | Mục                    | Giá trị         |
   | ---------------------- | --------------- |
   | Framework preset       | None            |
   | Build command          | `npm run build` |
   | Build output directory | `dist`          |

3. **Environment variables** (Production và Preview):

   | Biến                | Ví dụ                     |
   | ------------------- | ------------------------- |
   | `NODE_VERSION`      | `26`                      |
   | `VITE_API_URL`      | `https://api.example.com` |
   | `VITE_SITE_URL`     | `https://example.com`     |
   | `VITE_ENABLE_MOCKS` | `false`                   |

4. **Custom domains** → thêm domain của bạn. Gói miễn phí có SSL tự động.
5. Sửa `connect-src` trong `public/_headers` (và `docker/security-headers.inc`) để thêm domain API thật, nếu không trình duyệt sẽ chặn request tới API.

Sau lần deploy đầu, kiểm tra trên domain thật:

- `/` trả HTML có meta SEO (xem nguồn trang).
- `/duong-dan-la` trả mã 404.
- Không có lỗi CSP trong console.

Mỗi pull request sẽ có một bản Preview riêng trên Cloudflare Pages, rất tiện để review.

---

## 13. CI và cập nhật dependency

`.github/workflows/ci.yml` chạy trên mọi PR và mỗi lần push lên `main`:

| Job      | Việc làm                                                              |
| -------- | --------------------------------------------------------------------- |
| `check`  | typecheck, lint, format:check, unit test, build                       |
| `e2e`    | build có mock, chạy Playwright trên 3 trình duyệt, lưu báo cáo 7 ngày |
| `docker` | build image `dev` và `prod`                                           |

Nên bật branch protection cho `main` để bắt buộc các job này xanh trước khi merge.

`.github/dependabot.yml` mở PR cập nhật mỗi tuần cho npm (gom bản nhỏ vào một PR, bản lớn tách riêng) và mỗi tháng cho GitHub Actions và Docker. CI chạy trên PR đó, xanh thì merge. Riêng `typescript` major hiện được ignore do `typescript-eslint` chưa hỗ trợ TypeScript 7.

---

## 14. Quy ước code

| Quy ước                                                       | Kiểm tra bằng                  |
| ------------------------------------------------------------- | ------------------------------ |
| Gọi backend qua `apiFetch`, không gọi `fetch` trực tiếp       | ESLint `no-restricted-globals` |
| Import `z` từ `@/shared/lib/zod`, không từ `'zod'`            | ESLint `no-restricted-imports` |
| Hook React đúng luật                                          | ESLint `react-hooks`           |
| File component chỉ export component (để hot reload chạy đúng) | ESLint `react-refresh`         |
| Định dạng code thống nhất                                     | Prettier, CI `format:check`    |
| Màu và khoảng cách lấy từ token                               | Review                         |
| Component mới có test axe                                     | Review                         |

VS Code: cài các extension được gợi ý khi mở dự án (`.vscode/extensions.json`). Code được tự định dạng và sửa lỗi ESLint khi lưu.

---

## 15. Ghi chú về lựa chọn kỹ thuật

- **TypeScript 6.0, chưa lên 7.** TypeScript 7 đã ra, nhưng typescript-eslint hiện chỉ hỗ trợ dưới 6.1. Lên 7 khi typescript-eslint hỗ trợ.
- **Không dùng `eslint-plugin-jsx-a11y`.** Plugin này không có bản mới từ 10/2024 và không hỗ trợ ESLint 10. Accessibility được kiểm tra bằng axe-core trong unit test và e2e, và cả hai đều được duy trì tích cực.
- **Zod chạy chế độ `jitless`.** Zod 4 thử dùng `eval` để validate nhanh hơn, nhưng CSP của site chặn `eval` và trình duyệt báo lỗi. `src/shared/lib/zod.ts` tắt việc này, nên mọi nơi phải import `z` từ file đó.
- **`env.ts` không dùng Zod**, để bundle chính nhỏ.
- **Prerender rồi vẽ lại, không hydrate.** Trình duyệt dùng `createRoot` thay vì `hydrateRoot`. Cách này đơn giản và tránh lỗi lệch HTML giữa hai lần render. HTML prerender có trạng thái "Đang tải…", trùng với lần vẽ đầu trên trình duyệt, nên trang không nháy.
- **Tách chunk thư viện** (`vite.config.ts`): React, TanStack, React Aria, Motion, form nằm ở các file riêng. Khi bạn sửa code app, trình duyệt không phải tải lại thư viện.
- **`mockServiceWorker.js` có trong bản build** nhưng chỉ được đăng ký khi `VITE_ENABLE_MOCKS=true`.

---

## 16. Release chuyên nghiệp (Changesets)

Template dùng **Changesets** để quản lý version và changelog theo chuẩn release:

1. Khi thay đổi cần release, chạy:

   ```bash
   npm run changeset
   ```

   Chọn loại bump (`patch` / `minor` / `major`) và ghi mô tả ngắn.

2. Commit cả file trong `.changeset/*.md` cùng code thay đổi.
3. Khi merge vào `main`, workflow `.github/workflows/release.yml` sẽ:
   - mở/cập nhật PR `chore(release): version packages` (bump version + cập nhật `CHANGELOG.md`);
   - sau khi PR release được merge, tự tạo tag và GitHub Release.

Lệnh liên quan:

- `npm run changeset`: tạo changeset mới
- `npm run version-packages`: áp changeset vào `package.json`, `package-lock.json` + changelog
- `npm run release`: publish/tag qua Changesets action

## 17. Xử lý sự cố

| Triệu chứng                                                    | Cách xử lý                                                                                                                                   |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Vite requires Node.js version 20.19+ or 22.12+`               | Node trên máy quá cũ. Dùng Node 26 (`fnm use`) hoặc chạy bằng Docker                                                                         |
| Docker DEV sửa file không thấy cập nhật                        | `compose.yml` đã bật `VITE_USE_POLLING=true`. Kiểm tra file nằm trong thư mục được mount                                                     |
| Docker DEV báo thiếu package sau khi thêm dependency           | `docker compose build dev` rồi `docker compose up dev -V`                                                                                    |
| `npm ci` báo thiếu binding của Rolldown hoặc Tailwind trên máy | Xóa `node_modules` rồi chạy `npm ci` lại. Nếu vẫn lỗi: `npm install` để npm bổ sung package cho nền tảng của bạn                             |
| Trang báo "Không tải được dữ liệu."                            | Chưa bật API giả (`VITE_ENABLE_MOCKS=true`) hoặc backend ở `VITE_API_URL` chưa chạy                                                          |
| Gọi API bị chặn, console báo vi phạm `connect-src`             | Thêm domain API vào `connect-src` trong `public/_headers`                                                                                    |
| Console báo vi phạm CSP                                        | Thư viện mới dùng `eval` hoặc script inline. Tìm cấu hình tắt tính năng đó, không nới CSP                                                    |
| Console báo `[mock] Không bật được API giả (MSW)`              | Trình duyệt chặn Service Worker (chế độ riêng tư, trình duyệt nhúng). App vẫn chạy nhưng không có API giả. Mở bằng cửa sổ trình duyệt thường |
| Cổng 5173 hoặc 8080 đang bận                                   | Đổi cổng bên trái trong `compose.yml`, ví dụ `'5174:5173'`                                                                                   |
| E2E không tìm thấy trình duyệt                                 | `npx playwright install` hoặc chạy e2e bằng image Playwright (mục 10)                                                                        |

---

## License

[MIT](LICENSE)
