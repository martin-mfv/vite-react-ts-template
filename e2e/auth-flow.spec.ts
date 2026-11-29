import { expect, test } from '@playwright/test'

test('chưa đăng nhập vào /app bị chuyển sang /login, đăng nhập xong quay lại', async ({ page }) => {
  await page.goto('/app')
  await expect(page).toHaveURL(/\/login\?redirect=/)

  await page.getByLabel('Email').fill('co.giao@vidu.com')
  await page.getByRole('button', { name: 'Đăng nhập' }).click()

  await expect(page).toHaveURL('/app')
  await expect(page.getByRole('heading', { name: 'Bảng điều khiển' })).toBeVisible()
  await expect(page.getByText('co.giao@vidu.com')).toBeVisible()

  await page.getByRole('button', { name: 'Đăng xuất' }).click()
  await expect(page).toHaveURL('/login')
})

test('form đăng nhập dùng được hoàn toàn bằng bàn phím', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').focus()
  await page.keyboard.type('co.giao@vidu.com')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL('/app')
})
