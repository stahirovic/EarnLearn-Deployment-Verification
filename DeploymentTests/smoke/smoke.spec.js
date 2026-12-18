const { test, expect } = require('@playwright/test');

test.describe('Smoke testovi - Earn&Learn', () => {

  test('S1: Početna stranica se uspješno otvara', async ({ page }) => {
    const response = await page.goto('/');
    expect(response.status()).toBe(200);
    await expect(page).toHaveTitle('Pogresan naslov'); // NAMJERNA GRESKA za demonstraciju neuspjesnog runa
  });

  test('S2: Login stranica je dostupna', async ({ page }) => {
    const response = await page.goto('/Identity/Account/Login');
    expect(response.status()).toBe(200);
    await expect(page).toHaveTitle('Prijava - Earn&Learn');
  });

  test('S3: Osnovni elementi početne stranice su vidljivi', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation');
    await expect(nav.getByRole('link', { name: 'O nama' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Kontakt' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Prijava' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Registracija' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Earn&Learn' }).first()).toBeVisible();
  });

  test('S4: Aplikacija odgovara nakon pokretanja', async ({ request }) => {
    const start = Date.now();
    const response = await request.get('/');
    const elapsed = Date.now() - start;
    expect(response.ok()).toBeTruthy();
    expect(elapsed).toBeLessThan(5000);
  });

});