const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  timeout: 30000,
  use: {
    baseURL: 'https://localhost:7211',
    ignoreHTTPSErrors: true,
    headless: true,
  },
});