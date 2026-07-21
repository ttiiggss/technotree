import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.beforeEach(({ browserName: _browserName }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'Phone behavior is covered by the dedicated mobile suite.')
})

for (const path of ['/', '/cities/melbourne', '/machines/tr808', '/journey/tb303', '/detroit', '/chicago', '/trance', '/methodology']) {
  test(`critical accessibility rules pass on ${path}`, async ({ page }) => {
    await page.goto(path)
    const results = await new AxeBuilder({ page })
      .withRules(['aria-allowed-attr', 'aria-valid-attr-value', 'button-name', 'color-contrast', 'label', 'region'])
      .analyze()
    expect(results.violations).toEqual([])
  })
}

test('global atlas filters and signal buttons work with the keyboard', async ({ page }) => {
  await page.goto('/')
  const search = page.getByRole('textbox', { name: 'Search global archive' })
  await search.fill('Hardfloor')
  await expect(page.locator('#global-atlas-status')).toContainText('Showing 1')
  const hardfloor = page.locator('.global-node').filter({ hasText: 'Hardfloor' })
  await hardfloor.focus()
  await hardfloor.press('Enter')
  await expect(page).toHaveURL(/signal\/hardfloor/)
  await expect(page.locator('.global-dossier').getByRole('heading', { name: 'Hardfloor' })).toBeVisible()
})

test('Detroit index exposes filtered keyboard selection', async ({ page }) => {
  await page.goto('/detroit')
  const filter = page.getByRole('button', { name: 'First wave', exact: true })
  await filter.focus()
  await filter.press('Enter')
  await expect(filter).toHaveAttribute('aria-pressed', 'true')
  const may = page.locator('#archive').getByRole('button', { name: /Derrick May/ })
  await may.focus()
  await may.press('Enter')
  await expect(page).toHaveURL(/artist\/may/)
  await expect(page.locator('#profile').getByRole('heading', { name: 'Derrick May' })).toBeVisible()
})

test('machine lab controls expose units and playback state', async ({ page }) => {
  await page.goto('/machines/tr909')
  const tempo = page.getByRole('slider', { name: 'TEMPO' })
  await expect(tempo).toHaveAttribute('aria-valuetext', '128 BPM')
  await tempo.focus()
  await tempo.press('ArrowRight')
  await expect(tempo).toHaveAttribute('aria-valuetext', '129 BPM')
  const toggle = page.getByTestId('machine-play-toggle')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  await toggle.focus()
  await toggle.press('Enter')
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await toggle.press('Space')
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
})
