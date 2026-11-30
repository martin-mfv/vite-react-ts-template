# vite-react-ts-template

Template khởi tạo frontend **React + TypeScript + Tailwind CSS**, dựng bằng **Vite**, host miễn phí trên **Cloudflare Pages**.

Template có sẵn:

- **SEO cho trang công khai:** trang công khai được prerender thành HTML tĩnh, có title, description, canonical, Open Graph, `sitemap.xml` và `robots.txt`.
- **Phần ứng dụng sau đăng nhập** chạy dạng SPA và được gắn `noindex`.
- **Accessibility:** component dùng React Aria, có kiểm tra axe trong cả unit test và e2e.
- **Công cụ phát triển:** lint, format, unit test, e2e trên 3 trình duyệt, Docker DEV/PROD, CI GitHub Actions và Dependabot.
- **Chỗ cắm xác thực:** gắn SuperTokens, Cloudflare Access hoặc dịch vụ khác mà không phải sửa router và các màn hình.

---

## Mục lục

1. [Tech stack](#1-tech-stack)
2. [Tạo dự án mới từ template](#2-tạo-dự-án-mới-từ-template)
3. [Chạy dự án](#3-chạy-dự-án)
4. [Các lệnh npm](#4-các-lệnh-npm)
5. [Cấu trúc thư mục](#5-cấu-trúc-thư-mục)
6. [Thêm trang mới](#6-thêm-trang-mới)
7. [SEO và prerender](#7-seo-và-prerender)
8. [Gọi API](#8-gọi-api)
9. [Form và validate](#9-form-và-validate)
10. [Giao diện, accessibility, animation](#10-giao-diện-accessibility-animation)
11. [Gắn xác thực thật](#11-gắn-xác-thực-thật)
12. [Biến môi trường](#12-biến-môi-trường)
13. [Test](#13-test)
14. [Docker](#14-docker)
15. [Deploy lên Cloudflare Pages](#15-deploy-lên-cloudflare-pages)
16. [CI và cập nhật dependency](#16-ci-và-cập-nhật-dependency)
17. [Quy ước code](#17-quy-ước-code)
18. [Ghi chú về lựa chọn kỹ thuật](#18-ghi-chú-về-lựa-chọn-kỹ-thuật)
19. [Release chuyên nghiệp (Changesets)](#19-release-chuyên-nghiệp-changesets)
20. [Xử lý sự cố](#20-xử-lý-sự-cố)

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

| File                          | Đổi gì                                            |
| ----------------------------- | ------------------------------------------------- |
| `package.json`                | `name`                                            |
| `src/app/seo.ts`              | `SITE_NAME`, mô tả từng trang trong `publicPages` |
| `index.html`                  | `<title>` mặc định                                |
| `public/favicon.svg`          | Logo                                              |
| `src/shared/styles/index.css` | Màu, font, bo góc trong `@theme`                  |
| `src/pages/*`                 | Nội dung landing, điều khoản                      |
| `LICENSE`                     | Tên chủ sở hữu, nếu cần                           |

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

### Thử nhanh luồng có sẵn

1. Vào `/` (landing có animation), `/terms`, `/login`.
2. Vào `/app`. Vì chưa đăng nhập, bạn bị chuyển sang `/login?redirect=...`.
3. Nhập email bất kỳ (bản demo), bạn được đưa về `/app`. Ô "Trạng thái API" lấy dữ liệu từ API giả (MSW).
4. Bấm "Đăng xuất".

---

## 4. Các lệnh npm

| Lệnh                                      | Việc làm                                                               |
| ----------------------------------------- | ---------------------------------------------------------------------- |
| `npm run dev`                             | Chạy Vite dev server ở cổng 5173                                       |
| `npm run build`                           | Kiểm tra kiểu, build production, prerender trang công khai vào `dist/` |
| `npm run build:spa`                       | Build không prerender (debug nhanh)                                    |
| `npm run preview`                         | Phục vụ `dist/` ở cổng 4173 để xem bản build                           |
| `npm run typecheck`                       | Kiểm tra kiểu TypeScript                                               |
| `npm run lint` / `npm run lint:fix`       | Chạy ESLint / tự sửa lỗi sửa được                                      |
| `npm run format` / `npm run format:check` | Định dạng code bằng Prettier / chỉ kiểm tra                            |
| `npm run test`                            | Chạy unit test một lần                                                 |
| `npm run test:watch`                      | Chạy unit test và chạy lại khi sửa file                                |
| `npm run test:coverage`                   | Unit test kèm báo cáo coverage (`coverage/`)                           |
| `npm run test:e2e`                        | Chạy e2e Playwright (cần `npm run build` trước)                        |
| `npm run check`                           | typecheck + lint + format:check + test, chạy trước khi đẩy code        |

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
│   ├── _headers                # Header HTTP trên Cloudflare Pages (CSP, cache, noindex)
│   ├── _redirects              # /app/* -> app-shell.html
│   ├── favicon.svg
│   └── mockServiceWorker.js    # Sinh bởi MSW, không sửa tay
├── scripts/
│   └── prerender.ts            # Sinh HTML tĩnh, sitemap, robots sau khi build
├── src/
│   ├── app/                    # Lắp ráp ứng dụng
│   │   ├── App.tsx             # Gắn provider (Query, Auth, Router)
│   │   ├── RootLayout.tsx      # Header, footer, cập nhật meta khi chuyển trang
│   │   ├── router.tsx          # Khai báo route, chặn /app khi chưa đăng nhập
│   │   ├── queryClient.ts      # Cấu hình TanStack Query
│   │   └── seo.ts              # Meta SEO của từng trang
│   ├── pages/                  # Trang công khai, được prerender
│   │   ├── landing/
│   │   ├── legal/
│   │   ├── login/
│   │   └── not-found/
│   ├── features/               # Tính năng, chủ yếu sau đăng nhập
│   │   ├── app-shell/          # Khung chung của /app
│   │   ├── auth/               # Form đăng nhập
│   │   └── dashboard/          # Ví dụ màn lazy-load có gọi API
│   ├── shared/                 # Dùng chung, không phụ thuộc feature
│   │   ├── api/                # apiFetch, ApiError, query mẫu
│   │   ├── auth/               # Chỗ cắm xác thực (interface + bản demo)
│   │   ├── hooks/
│   │   ├── lib/                # env, zod, safeRedirect
│   │   ├── styles/index.css    # Tailwind + design token
│   │   └── ui/                 # Button, Link, TextField, Reveal (bọc React Aria)
│   ├── mocks/                  # API giả bằng MSW (dev và test)
│   ├── test/                   # Cấu hình test, helper axe
│   ├── entry-server.tsx        # Entry dùng khi prerender
│   └── main.tsx                # Entry trình duyệt
├── compose.yml
├── Dockerfile                  # Multi-stage: dev, build, prod
├── eslint.config.js
├── index.html
├── playwright.config.ts
├── tsconfig*.json
└── vite.config.ts              # Cấu hình Vite, Vitest, alias @, tách chunk
```

Luật phụ thuộc: `pages/` và `features/` được import `shared/`. `shared/` không import `pages/` hay `features/`. Chỉ `app/` lắp ráp mọi thứ lại với nhau.

Alias `@/` trỏ tới `src/`, ví dụ `import { Button } from '@/shared/ui/Button'`.

---

## 6. Thêm trang mới

### Trang công khai (có SEO)

1. Tạo component trong `src/pages/ten-trang/TenTrangPage.tsx`.
2. Khai báo route trong `src/app/router.tsx`:

   ```tsx
   const pricingRoute = createRoute({
     getParentRoute: () => rootRoute,
     path: '/pricing',
     component: lazyRouteComponent(() => import('@/pages/pricing/PricingPage'), 'PricingPage'),
   })
   ```

   Rồi thêm `pricingRoute` vào `rootRoute.addChildren([...])`.

3. Thêm meta vào `publicPages` trong `src/app/seo.ts`:

   ```ts
   { path: '/pricing', title: `Bảng giá – ${SITE_NAME}`, description: '...', index: true },
   ```

4. Chạy `npm run build`. File `dist/pricing/index.html` được sinh ra, và trang tự có mặt trong `sitemap.xml`.

### Trang trong ứng dụng (sau đăng nhập, noindex)

Khai báo route con của `appRoute`. Mọi đường dẫn dưới `/app` đều tự được chặn khi chưa đăng nhập và tự có `noindex`:

```tsx
const settingsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/settings',
  component: lazyRouteComponent(() => import('@/features/settings/SettingsPage'), 'SettingsPage'),
})
```

Rồi thêm vào `appRoute.addChildren([dashboardRoute, settingsRoute])`.

### Link giữa các trang

Dùng `Link` trong `@/shared/ui/Link`. Nó render thẻ `<a href>` thật (crawler đọc được) và chuyển trang không tải lại. `href` được kiểm tra kiểu theo danh sách route, nên gõ sai đường dẫn sẽ báo lỗi ngay trong editor.

```tsx
<Link href="/terms">Điều khoản</Link>
<Link href="/login" variant="primary">Dùng thử</Link>
```

Mỗi trang là một chunk JavaScript riêng nhờ `lazyRouteComponent`. Màn nặng (PDF.js, biểu đồ, editor) luôn nên làm theo cách này.

---

## 7. SEO và prerender

### Cách hoạt động

`npm run build` chạy ba bước:

1. `vite build` sinh bundle cho trình duyệt vào `dist/`.
2. `vite build --ssr src/entry-server.tsx` sinh bản render dùng lúc build.
3. `node scripts/prerender.ts` render từng trang trong `publicPages` thành HTML và ghi vào `dist/`.

Kết quả:

| File                                                                | Dùng cho                                         |
| ------------------------------------------------------------------- | ------------------------------------------------ |
| `dist/index.html`, `dist/terms/index.html`, `dist/login/index.html` | Trang công khai, có sẵn nội dung và meta         |
| `dist/app-shell.html`                                               | Khung rỗng có `noindex`, trả về cho mọi `/app/*` |
| `dist/404.html`                                                     | Trang không tìm thấy, trả mã 404 thật            |
| `dist/sitemap.xml`                                                  | Chỉ chứa trang có `index: true`                  |
| `dist/robots.txt`                                                   | Chặn `/app`, trỏ tới sitemap                     |

Crawler và mạng xã hội (Facebook, Zalo) thường không chạy JavaScript, nên chúng đọc thẳng HTML này. Khi người dùng mở trang, React vẽ lại cùng nội dung và từ đó trang chạy như SPA.

### Kiểm tra nhanh

```bash
npm run build && npm run preview
```

```bash
curl -s http://localhost:4173/terms | grep -E "<title>|description|canonical"
```

### Thêm ảnh Open Graph

Đặt ảnh 1200×630 vào `public/og.png`, rồi trong `scripts/prerender.ts` (hàm `headTags`) thêm:

```ts
tags.push(`<meta property="og:image" content="${siteUrl}/og.png" />`)
```

### Ba lớp noindex cho `/app`

1. Thẻ `<meta name="robots" content="noindex">` trong `app-shell.html`.
2. Header `X-Robots-Tag: noindex` trong `public/_headers`.
3. `Disallow: /app` trong `robots.txt`.

`VITE_SITE_URL` phải là domain thật khi build bản production, vì canonical và sitemap dùng giá trị này.

---

## 8. Gọi API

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

## 9. Form và validate

Xem ví dụ đầy đủ ở `src/features/auth/LoginForm.tsx`. Cách làm:

1. Khai báo schema Zod. Luôn import `z` từ `@/shared/lib/zod`, không import thẳng từ `'zod'` (lý do ở [mục 18](#18-ghi-chú-về-lựa-chọn-kỹ-thuật)).
2. `useForm` với `zodResolver(schema)`.
3. Bọc `TextField` trong `Controller`, truyền `errorMessage={fieldState.error?.message}`.

`TextField` tự nối label, mô tả và lỗi với input, nên trình đọc màn hình đọc đúng. Nên tách form thành component thuần, chỉ nhận `onSubmit`, để test dễ như trong `LoginForm.test.tsx`.

---

## 10. Giao diện, accessibility, animation

### Design token

Sửa trong `@theme` của `src/shared/styles/index.css`. Mỗi biến sinh ra class Tailwind tương ứng, ví dụ `--color-primary` cho `bg-primary`, `text-primary`, `border-primary`. Không hardcode mã màu trong component.

Prettier tự sắp xếp class Tailwind khi định dạng.

### Component

`src/shared/ui/` bọc React Aria Components và áp style Tailwind. React Aria xử lý bàn phím, focus, ARIA và trạng thái. Style theo trạng thái dùng variant `data-*`:

```tsx
className =
  'bg-primary data-hovered:bg-primary-hover data-pressed:bg-primary-pressed data-focus-visible:outline-2'
```

Dùng `onPress` thay `onClick` cho `Button`.

Khi cần component mới (Dialog, Select, Slider, DropZone, Toast...), lấy từ `react-aria-components`, bọc vào `shared/ui/` với style của dự án, rồi viết test có kiểm tra axe như `Button.test.tsx`.

### Accessibility có sẵn

- Link "Bỏ qua tới nội dung chính" (hiện khi bấm Tab).
- Vòng focus rõ ràng cho người dùng bàn phím.
- Vùng `aria-live` cho trạng thái thay đổi (xem `DashboardPage`).
- Icon trang trí có `aria-hidden`.
- Kiểm tra axe trong unit test (`src/test/axe.ts`) và e2e (`@axe-core/playwright`, chuẩn WCAG 2 A/AA, gồm độ tương phản màu).

Công cụ chỉ bắt được một phần lỗi. Hãy tự thử: đi hết luồng bằng Tab, Enter, Space, và nghe bằng VoiceOver hoặc NVDA.

### Animation

Dùng `Reveal` trong `@/shared/ui/Reveal` cho hiệu ứng khi cuộn tới:

```tsx
<Reveal delay={0.1}>
  <Card />
</Reveal>
```

- Chỉ dịch chuyển vị trí, không làm mờ nội dung, nên chữ luôn có trong HTML prerender.
- Tự tắt khi người dùng bật "giảm chuyển động" trong hệ điều hành.
- Thư viện Motion chỉ tải ở trang dùng `Reveal`. Màn `/app` không phải tải nó.
- Hiệu ứng nhỏ như hover, chuyển màu thì dùng class Tailwind `transition`, không cần Motion.

---

## 11. Gắn xác thực thật

Template không có xác thực thật. Nó có một **chỗ cắm**: interface `AuthClient` trong `src/shared/auth/types.ts`.

```ts
interface AuthClient {
  getState(): AuthState // { status: 'anonymous' } | { status: 'authenticated', user }
  signIn(email: string): Promise<void>
  signOut(): Promise<void>
  subscribe(listener: () => void): () => void
}
```

Mặc định `src/main.tsx` dùng `createDemoAuth()`: nhập email nào cũng đăng nhập được, lưu trong `sessionStorage`. **Không dùng bản demo cho production.**

Router (`beforeLoad` của `/app`), `useAuth()` và các màn hình chỉ biết interface này. Để gắn xác thực thật:

1. Tạo file mới, ví dụ `src/shared/auth/supertokensAuth.ts`, trả về một object đúng `AuthClient`.
2. Bên trong, gọi SDK của dịch vụ bạn chọn: kiểm tra phiên, gửi mã OTP, xác nhận mã, đăng xuất. Mỗi khi trạng thái đổi thì gọi các `listener` đã `subscribe`.
3. Trong `src/main.tsx`, thay `createDemoAuth()` bằng client mới.
4. Nếu luồng đăng nhập có nhiều bước (ví dụ nhập email rồi nhập mã OTP), mở rộng `AuthClient` với các hàm cần thiết và sửa `LoginPage`.

Gợi ý theo trường hợp:

- **SuperTokens (email OTP):** dùng SDK frontend chính thức của SuperTokens. Phiên nằm trong cookie httpOnly, nên `apiFetch` đã gửi kèm cookie sẵn. Xem cách gọi trong tài liệu SuperTokens cho đúng phiên bản bạn cài.
- **Cloudflare Access (trang admin):** Cloudflare đã chặn ở cổng vào, nên `getState()` chỉ cần gọi một endpoint backend trả về người dùng hiện tại. `signIn` và `signOut` chuyển trang tới URL của Access.

Dù dùng dịch vụ nào, **backend vẫn phải tự kiểm tra quyền**. Chặn ở frontend chỉ là để trải nghiệm tốt hơn, không phải lớp bảo mật.

Sau đăng nhập, `LoginPage` chuyển về `?redirect=...`. Hàm `safeRedirect` chỉ chấp nhận đường dẫn nội bộ để tránh lỗ hổng open redirect.

---

## 12. Biến môi trường

Sao chép `.env.example` thành `.env`. Biến khai báo kiểu ở `src/vite-env.d.ts` và được kiểm tra ở `src/shared/lib/env.ts`.

| Biến                | Mặc định                | Ý nghĩa                                                   |
| ------------------- | ----------------------- | --------------------------------------------------------- |
| `VITE_API_URL`      | `http://localhost:8000` | Địa chỉ backend                                           |
| `VITE_SITE_URL`     | `http://localhost:5173` | Domain công khai, dùng cho canonical, Open Graph, sitemap |
| `VITE_ENABLE_MOCKS` | `false`                 | `true` thì dùng API giả MSW                               |

Mọi biến `VITE_*` được đóng vào bundle lúc build và **ai cũng xem được trong trình duyệt**. Không đặt secret, API key riêng tư hay mật khẩu vào đây.

Thêm biến mới: thêm vào `.env.example`, `src/vite-env.d.ts` và `src/shared/lib/env.ts`.

---

## 13. Test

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

Test chạy trên bản build:

```bash
npx playwright install
```

```bash
npm run build && npm run test:e2e
```

Bộ e2e có sẵn kiểm tra: HTML prerender có nội dung, chuyển trang, chặn `/app` khi chưa đăng nhập, form dùng được bằng bàn phím, không có lỗi axe, không có lỗi console (gồm vi phạm CSP).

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

## 14. Docker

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

- **DEV:** mount thư mục code vào container để hot reload. `node_modules` nằm trong volume riêng của container. Sau khi sửa `package.json`, chạy `docker compose build dev` rồi `docker compose up dev -V` để cài lại. Chạy e2e trong container bằng `docker compose exec dev sh -c 'npm run build && npm run test:e2e'` (mục 13). `init: true` trong `compose.yml` dọn tiến trình zombie sau mỗi lần chạy, nếu thiếu thì lần chạy sau Vite báo `Found another Vite preview process`.
- **PROD:** nginx mô phỏng Cloudflare Pages: trang prerender, `/app/*` trả `app-shell.html`, đường dẫn lạ trả 404 thật, header bảo mật giống `public/_headers`.
- Biến `VITE_*` của PROD truyền qua build-arg, ví dụ:

  ```bash
  VITE_API_URL=https://api.example.com VITE_SITE_URL=https://example.com docker compose build prod
  ```

Docker PROD dùng để chạy thử. Bản thật deploy lên Cloudflare Pages (mục 15).

---

## 15. Deploy lên Cloudflare Pages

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

- `/` và `/terms` trả HTML có nội dung (xem nguồn trang).
- `/app/bat-ky` trả trang có `noindex`, header `X-Robots-Tag: noindex`.
- `/duong-dan-la` trả mã 404.
- Không có lỗi CSP trong console.

`public/_redirects` dùng quy tắc rewrite `200` để trả `app-shell.html` cho `/app/*`. Hành vi này đã được kiểm tra bằng nginx trong Docker, nhưng chưa kiểm tra trên Cloudflare Pages thật. Hãy xác nhận ở lần deploy đầu.

Mỗi pull request sẽ có một bản Preview riêng trên Cloudflare Pages, rất tiện để review.

---

## 16. CI và cập nhật dependency

`.github/workflows/ci.yml` chạy trên mọi PR và mỗi lần push lên `main`:

| Job      | Việc làm                                                              |
| -------- | --------------------------------------------------------------------- |
| `check`  | typecheck, lint, format:check, unit test, build                       |
| `e2e`    | build có mock, chạy Playwright trên 3 trình duyệt, lưu báo cáo 7 ngày |
| `docker` | build image `dev` và `prod`                                           |

Nên bật branch protection cho `main` để bắt buộc các job này xanh trước khi merge.

`.github/dependabot.yml` mở PR cập nhật mỗi tuần cho npm (gom bản nhỏ vào một PR, bản lớn tách riêng) và mỗi tháng cho GitHub Actions và Docker. CI chạy trên PR đó, xanh thì merge. Riêng `typescript` major hiện được ignore do `typescript-eslint` chưa hỗ trợ TypeScript 7.

---

## 17. Quy ước code

| Quy ước                                                       | Kiểm tra bằng                  |
| ------------------------------------------------------------- | ------------------------------ |
| Gọi backend qua `apiFetch`, không gọi `fetch` trực tiếp       | ESLint `no-restricted-globals` |
| Import `z` từ `@/shared/lib/zod`, không từ `'zod'`            | ESLint `no-restricted-imports` |
| Hook React đúng luật                                          | ESLint `react-hooks`           |
| File component chỉ export component (để hot reload chạy đúng) | ESLint `react-refresh`         |
| Định dạng code thống nhất                                     | Prettier, CI `format:check`    |
| `shared/` không import `pages/` hay `features/`               | Review                         |
| Màu và khoảng cách lấy từ token                               | Review                         |
| Màn nặng dùng `lazyRouteComponent`                            | Review                         |
| Component mới trong `shared/ui/` có test axe                  | Review                         |

VS Code: cài các extension được gợi ý khi mở dự án (`.vscode/extensions.json`). Code được tự định dạng và sửa lỗi ESLint khi lưu.

---

## 18. Ghi chú về lựa chọn kỹ thuật

- **TypeScript 6.0, chưa lên 7.** TypeScript 7 đã ra, nhưng typescript-eslint hiện chỉ hỗ trợ dưới 6.1. Lên 7 khi typescript-eslint hỗ trợ.
- **Không dùng `eslint-plugin-jsx-a11y`.** Plugin này không có bản mới từ 10/2024 và không hỗ trợ ESLint 10. Accessibility được kiểm tra bằng axe-core trong unit test và e2e, và cả hai đều được duy trì tích cực.
- **Zod chạy chế độ `jitless`.** Zod 4 thử dùng `eval` để validate nhanh hơn, nhưng CSP của site chặn `eval` và trình duyệt báo lỗi. `src/shared/lib/zod.ts` tắt việc này, nên mọi nơi phải import `z` từ file đó.
- **Zod không nằm trong bundle chính.** `env.ts` và `validateSearch` của `/login` cố ý không dùng Zod, để trang không có form không phải tải Zod.
- **Prerender rồi vẽ lại, không hydrate.** Trình duyệt dùng `createRoot` thay vì `hydrateRoot`. Cách này đơn giản và tránh lỗi lệch HTML giữa hai lần render. Đổi lại React vẽ lại toàn bộ trang một lần lúc tải. `main.tsx` chờ tải xong code của trang hiện tại (`router.load()`) rồi mới vẽ, nên trang không nháy trắng.
- **Định tuyến khai báo bằng code**, không theo file (file-based routing). Toàn bộ route nằm trong `src/app/router.tsx`, dễ đọc cho người mới. Nếu số trang lớn, có thể chuyển sang file-based routing của TanStack Router.
- **Tách chunk thư viện** (`vite.config.ts`): React, TanStack, React Aria, Motion, form nằm ở các file riêng. Khi bạn sửa code app, trình duyệt không phải tải lại thư viện.
- **`mockServiceWorker.js` có trong bản build** nhưng chỉ được đăng ký khi `VITE_ENABLE_MOCKS=true`.

---

## 19. Release chuyên nghiệp (Changesets)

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
- `npm run version-packages`: áp changeset vào `package.json` + changelog
- `npm run release`: publish/tag qua Changesets action

## 20. Xử lý sự cố

| Triệu chứng                                                    | Cách xử lý                                                                                                                                   |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Vite requires Node.js version 20.19+ or 22.12+`               | Node trên máy quá cũ. Dùng Node 26 (`fnm use`) hoặc chạy bằng Docker                                                                         |
| Docker DEV sửa file không thấy cập nhật                        | `compose.yml` đã bật `VITE_USE_POLLING=true`. Kiểm tra file nằm trong thư mục được mount                                                     |
| Docker DEV báo thiếu package sau khi thêm dependency           | `docker compose build dev` rồi `docker compose up dev -V`                                                                                    |
| `npm ci` báo thiếu binding của Rolldown hoặc Tailwind trên máy | Xóa `node_modules` rồi chạy `npm ci` lại. Nếu vẫn lỗi: `npm install` để npm bổ sung package cho nền tảng của bạn                             |
| Trang `/app` gọi API bị chặn                                   | Thêm domain API vào `connect-src` trong `public/_headers`                                                                                    |
| Console báo vi phạm CSP                                        | Thư viện mới dùng `eval` hoặc script inline. Tìm cấu hình tắt tính năng đó, không nới CSP                                                    |
| Console báo `[mock] Không bật được API giả (MSW)`              | Trình duyệt chặn Service Worker (chế độ riêng tư, trình duyệt nhúng). App vẫn chạy nhưng không có API giả. Mở bằng cửa sổ trình duyệt thường |
| Cổng 5173 hoặc 8080 đang bận                                   | Đổi cổng bên trái trong `compose.yml`, ví dụ `'5174:5173'`                                                                                   |
| E2E không tìm thấy trình duyệt                                 | `npx playwright install` hoặc chạy e2e bằng image Playwright (mục 13)                                                                        |

---

## License

[MIT](LICENSE)
