
const { test, expect } = require('@playwright/test');

const baseURL = process.env.BASE_URL;
const loginPath = process.env.LOGIN_PATH || '/Identity/Account/Login';
const profilePath = process.env.PROFILE_PATH || '/Student/Profil';

const email = process.env.TEST_USER_EMAIL;
const password = process.env.TEST_USER_PASSWORD;
const userId = process.env.TEST_USER_ID;

// Pomoćna funkcija za prijavu
async function prijava(page, lozinka) {
    await page.goto(baseURL + loginPath);

    await page.locator('input[type="email"]').fill(email);
    await page.locator('input[type="password"]').fill(lozinka);

    await page.locator(
        'button[type="submit"], input[type="submit"]'
    ).first().click();
}

// ========================
// AI SMOKE TESTOVI
// ========================

test('AI Smoke 1 - početna stranica vraća HTTP 200',
    async ({ page }) => {
        const response = await page.goto(baseURL);

        expect(response).not.toBeNull();
        expect(response.status()).toBe(200);
    });

test('AI Smoke 2 - početna stranica prikazuje naslov',
    async ({ page }) => {
        await page.goto(baseURL);

        const naslov = page.locator('h1').first();

        await expect(naslov).toBeVisible();
        await expect(naslov).not.toHaveText('');
    });

test('AI Smoke 3 - login stranica se otvara',
    async ({ page }) => {
        await page.goto(baseURL + loginPath);

        await expect(page).toHaveURL(/Identity\/Account\/Login/i);
        await expect(page.locator('body')).toBeVisible();
    });

test('AI Smoke 4 - login forma prikazuje obavezne kontrole',
    async ({ page }) => {
        await page.goto(baseURL + loginPath);

        const emailPolje = page.locator(
            'input[type="email"]'
        );

        const lozinkaPolje = page.locator(
            'input[type="password"]'
        );

        const dugme = page.locator(
            'button[type="submit"]'
        );

        await expect(emailPolje).toBeVisible();
        await expect(lozinkaPolje).toBeVisible();
        await expect(dugme).toBeVisible();
    });

// ========================
// AI SANITY TESTOVI
// ========================

test('AI Sanity 1 - pogrešna lozinka ne dozvoljava prijavu',
    async ({ page }) => {
        expect(email).toBeTruthy();

        await prijava(page, 'PogresnaLozinka123!');

        await expect(page).toHaveURL(/Identity\/Account\/Login/i);

        await expect(page.locator('body')).toContainText(
            /pogrešan email ili šifra/i
        );
    });

test('AI Sanity 2 - profil prikazuje email nakon prijave',
    async ({ page }) => {
        expect(email).toBeTruthy();
        expect(password).toBeTruthy();

        await prijava(page, password);

        // Provjera da je prijava uspješna
        await expect(page).not.toHaveURL(
            /Identity\/Account\/Login/i
        );

        // Otvaranje profila prijavljenog korisnika
        // (ispravka: profil po ID-u ne radi u CI-ju jer se ID mijenja sa svakom novom bazom)
        await page.goto(`${baseURL}/Profil`);

        await expect(page.locator('body')).toContainText(email);
    });
