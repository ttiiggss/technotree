import { expect, test } from '@playwright/test'

test.beforeEach(({ browserName: _browserName }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'Phone-only behavior.')
})

for (const path of ['/', '/cities', '/machines', '/journey/tb303', '/detroit', '/chicago', '/trance']) {
  test(`locks phone route ${path}`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByText('ERROR 69')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'YOU ARE A NOOB' })).toBeVisible()
    await expect(page.getByText(/larger terminal/i)).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(0)
  })
}
