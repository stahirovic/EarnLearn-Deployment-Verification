const { test, expect } = require('@playwright/test');

const baseURL = process.env.BASE_URL || 'https://localhost:7211';
const loginPath = process.env.LOGIN_PATH || '/Identity/Account/Login';
const profilePath = process.env.PROFILE_PATH || '/Profil';
const email = process.env.TEST_USER_EMAIL;
const password = process.env.TEST_USER_PASSWORD;

async function prijava(page) {
  await page.goto(baseURL + loginPath);
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').fill(password);
  await page.locator('button[type="submit"].btn-prijavi').click();
  await page.waitForURL(/Dashboard/i);
}

test('Uspjesna prijava', async ({ page }) => {
  await prijava(page);
  await expect(page).not.toHaveURL(/Login/i);
});

test('Pogresna lozinka ne dozvoljava prijavu', async ({ page }) => {
  await page.goto(baseURL + loginPath);
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').fill('PogresnaLozinka123!');
  await page.locator('button.btn-prijavi').click();
  await expect(page).toHaveURL(/Login/i);
});

test('Prazna forma ne dozvoljava prijavu', async ({ page }) => {
  await page.goto(baseURL + loginPath);
  await page.locator('button.btn-prijavi').click();
  await expect(page).toHaveURL(/Login/i);
});

test('Nakon prijave moze se otvoriti profil', async ({ page }) => {
  await prijava(page);
  await page.goto(baseURL + profilePath);
  await expect(page.locator('body')).toContainText(/Profil|Profile/i);
});

test('Profil prikazuje prijavljenog korisnika', async ({ page }) => {
  await prijava(page);
  await page.goto(baseURL + profilePath);
  await expect(page.locator('body')).toContainText(email);
});

test('Odjava zavrsava korisnicku sesiju', async ({ page }) => {
  await prijava(page);
  await page.getByRole('button', { name: /odjava|logout/i }).click();
  await page.waitForLoadState('networkidle');
  await page.goto(baseURL + profilePath);
  await expect(page).toHaveURL(/Login/i);
});