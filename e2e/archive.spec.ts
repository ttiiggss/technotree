import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page: _page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'Phone behavior is covered by the dedicated lockout tests.')
})

test('global atlas and editions are navigable', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /one circuit/i })).toBeVisible()
  await page.getByTestId('discover-editions').click()
  await expect(page).toHaveURL(/detroit/)
  await page.locator('.site-header nav').getByRole('button', { name: 'Chicago' }).click()
  await expect(page.getByRole('heading', { name: /the house/i })).toBeVisible()
})

test('direct signal links restore the dossier', async ({ page }) => {
  await page.goto('/signal/tb303')
  await expect(page.getByRole('heading', { name: 'Roland TB-303' })).toBeVisible()
})

test('artist deep links load Detroit dossiers', async ({ page }) => {
  await page.goto('/artist/atkins')
  await expect(page.getByRole('heading', { name: 'Juan Atkins' })).toBeVisible()
})

test('Detroit editorial cards open archive dossiers', async ({ page }) => {
  await page.goto('/detroit')
  await expect(page.getByRole('heading', { name: /Detroit is the network/i })).toBeVisible()
  await page.locator('.detroit-editorial').getByRole('button', { name: /^1992 Drexciya/ }).click()
  await expect(page).toHaveURL(/collective\/drexciya/)
  await expect(page.locator('#profile').getByRole('heading', { name: 'Drexciya' })).toBeVisible()
})

test('Chicago cards open shared edition dossiers', async ({ page }) => {
  await page.goto('/chicago')
  await page.locator('.branch-stack').getByRole('button', { name: /Phuture/ }).click()
  await expect(page).toHaveURL(/chicago\/signal\/phuture/)
  await expect(page.locator('#edition-profile').getByRole('heading', { name: 'Phuture' })).toBeVisible()
})

test('Trance has a traceable atlas and direct profiles', async ({ page }) => {
  await page.goto('/trance/signal/hardfloor')
  await expect(page.locator('#edition-profile').getByRole('heading', { name: 'Hardfloor' })).toBeVisible()
  await page.locator('.edition-atlas-toolbar').getByRole('button').click()
  await expect(page.locator('.edition-atlas-toolbar').getByRole('button')).toHaveAttribute('aria-pressed', 'true')
})

test('global archive includes the 303 guided journey', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /the 303 migration/i })).toBeVisible()
  await page.getByRole('button', { name: /next/i }).click()
  await expect(page.getByRole('heading', { name: /Phuture makes it speak/i })).toBeVisible()
})

test('major archives are discoverable from visible navigation', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('discover-machines').click()
  await expect(page).toHaveURL(/machines/)
  await expect(page.getByRole('heading', { name: /machines are not neutral/i })).toBeVisible()
  if (await page.getByRole('button', { name: 'Toggle navigation' }).isVisible()) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click()
    await page.locator('.mobile-menu').getByRole('button', { name: /Journeys/ }).click()
  } else await page.locator('.site-header nav').getByRole('button', { name: 'Journeys' }).click()
  await expect(page).toHaveURL(/journey\/tb303/)
  await expect(page.getByRole('heading', { name: /acid line/i })).toBeVisible()
})

test('machine dossiers and methodology are directly reachable', async ({ page }) => {
  await page.goto('/machines/tr909')
  await expect(page.locator('#machine-dossier').getByRole('heading', { name: 'Roland TR-909' })).toBeVisible()
  if (await page.getByRole('button', { name: 'Toggle navigation' }).isVisible()) {
    await page.getByRole('button', { name: 'Toggle navigation' }).click()
    await page.locator('.mobile-menu').getByRole('button', { name: /Methodology/ }).click()
  } else await page.locator('.site-header nav').getByRole('button', { name: 'Methodology' }).click()
  await expect(page).toHaveURL(/methodology/)
  await expect(page.getByRole('heading', { name: /map is an argument/i })).toBeVisible()
})
test('city archive is discoverable and restores deep links',async({page})=>{await page.goto('/');await page.getByTestId('discover-cities').click();await expect(page).toHaveURL(/cities/);await page.getByRole('button',{name:/Melbourne/}).click();await expect(page).toHaveURL(/cities\/melbourne/);await expect(page.locator('#city-dossier').getByRole('heading',{name:'Melbourne'})).toBeVisible()})

test('machine pages include a live lab panel', async ({ page }) => {
  await page.goto('/machines/tb303')
  await expect(page.locator('#machine-lab')).toBeVisible()
  await expect(page.locator('.acid-console')).toBeVisible()
  await expect(page.getByTestId('machine-play-toggle')).toBeVisible()
  await expect(page.locator('.machine-lab-note')).toBeVisible()
  await expect(page.locator('.acid-console label')).toHaveCount(4)
  await page.goto('/machines/atari-st')
  await expect(page.locator('.breadcrumbs')).toContainText('MACHINES')
  await expect(page.locator('.machine-lab-note > p')).toBeVisible()
  await expect(page.getByTestId('machine-play-toggle')).toBeVisible()
})
