import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('Trang công khai', () => {
  test('landing có tiêu đề và nội dung trong HTML prerender', async ({ page, request }) => {
    // HTML gốc (chưa chạy JavaScript) phải có sẵn nội dung cho crawler.
    const html = await (await request.get('/')).text()
    expect(html).toContain('Bắt đầu dự án frontend trong vài phút')
    expect(html).toContain('<link rel="canonical"')

    await page.goto('/')
    await expect(page).toHaveTitle(/Vite React TS Template/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('chuyển trang bằng link không tải lại trang', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('contentinfo').getByRole('link', { name: 'Điều khoản sử dụng' }).click()
    await expect(page).toHaveURL('/terms')
    await expect(page.getByRole('heading', { level: 1, name: 'Điều khoản sử dụng' })).toBeVisible()
  })

  for (const path of ['/', '/terms', '/login']) {
    test(`không có lỗi accessibility: ${path}`, async ({ page }) => {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
      expect(results.violations).toEqual([])
    })

    test(`không có lỗi console (CSP, JavaScript): ${path}`, async ({ page }) => {
      const errors: string[] = []
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })
      page.on('pageerror', (error) => errors.push(error.message))

      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await page.waitForLoadState('networkidle')

      expect(errors).toEqual([])
    })
  }
})
