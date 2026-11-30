import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('HTML prerender có sẵn meta SEO', async ({ request }) => {
  // HTML gốc (chưa chạy JavaScript) phải có sẵn meta cho crawler.
  const html = await (await request.get('/')).text()
  expect(html).toContain('<meta name="description"')
  expect(html).toContain('<link rel="canonical"')
})

test('hiện chữ Hello world lấy từ API giả', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Vite React TS Template')
  await expect(page.getByRole('heading', { level: 1, name: 'Hello world' })).toBeVisible()
})

test('không có lỗi accessibility', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  expect(results.violations).toEqual([])
})

test('không có lỗi console (CSP, JavaScript)', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.waitForLoadState('networkidle')

  expect(errors).toEqual([])
})
