const path = require('path');
const { defineConfig } = require('@playwright/test');

// Ucitava BASE_URL, TEST_USER_EMAIL i TEST_USER_PASSWORD iz lokalnog .env fajla.
// Na GitHub Actions .env ne postoji, pa se vrijednosti uzimaju iz Secrets/env workflowa.
require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });

module.exports = defineConfig({
  testDir: '.',
  timeout: 30000,

  // 'list' ispisuje rezultate u terminal, 'html' pravi izvjestaj za pregled i screenshotove
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:5121',
    ignoreHTTPSErrors: true,
    headless: true,
    // Kad test padne, sacuva se screenshot da se vidi sta je bilo na ekranu
    screenshot: 'only-on-failure',
  },

  projects: [
    // Smoke: osnovna dostupnost aplikacije (Rasim) + provjere deploymenta (Hana)
    { name: 'smoke', testMatch: /(smoke|deployment)[\\/].*\.spec\.js/ },

    // Priprema: registracija testnog korisnika prije Sanity testova
    { name: 'setup', testMatch: /.*\.setup\.js/ },

    // Sanity: prijava, profil, odjava (Mehmed) + AI testovi (Sunita)
    { name: 'sanity', testMatch: /(sanity|ai)[\\/].*\.spec\.js/, dependencies: ['setup'] },
  ],
});
