const { test, expect } = require('@playwright/test');

// Priprema prije Sanity testova: osigurava da testni korisnik postoji.
// U novom okruzenju (npr. GitHub Actions) baza je prazna, pa korisnika registrujemo kroz formu.
const email = process.env.TEST_USER_EMAIL;
const password = process.env.TEST_USER_PASSWORD;

test('Priprema: testni korisnik postoji i moze se prijaviti', async ({ page }) => {
  // Prvo otvaranje stranica nakon pokretanja aplikacije zna biti sporo, pa priprema dobija vise vremena
  test.setTimeout(90000);

  expect(email, 'TEST_USER_EMAIL nije postavljen (.env ili GitHub Secrets)').toBeTruthy();
  expect(password, 'TEST_USER_PASSWORD nije postavljen (.env ili GitHub Secrets)').toBeTruthy();

  // 1. Registracija. Ako korisnik vec postoji, forma javi gresku i to je u redu.
  await page.goto('/Identity/Account/Register');
  await page.locator('input[name="Input.Ime"]').fill('Testni');
  await page.locator('input[name="Input.Prezime"]').fill('Korisnik');
  await page.locator('input[name="Input.Email"]').fill(email);
  await page.locator('input[name="Input.Password"]').fill(password);
  await page.locator('input[name="Input.ConfirmPassword"]').fill(password);
  await page.getByRole('button', { name: 'Registruj se' }).click();
  await page.waitForLoadState('networkidle');

  // 2. Provjera: odjava (brisanje kolacica) pa prijava s istim podacima.
  await page.context().clearCookies();
  await page.goto('/Identity/Account/Login');
  await page.locator('input[name="Input.Email"]').fill(email);
  await page.locator('input[name="Input.Password"]').fill(password);
  await page.getByRole('button', { name: 'Prijavi se' }).click();

  // Student se nakon prijave preusmjerava na svoj Dashboard
  await expect(page).toHaveURL(/Dashboard/i);
});
