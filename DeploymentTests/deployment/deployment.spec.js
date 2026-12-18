const { test, expect } = require('@playwright/test');

// Provjere deploymenta (Hana): da li je pokrenuta aplikacija ispravno dostupna.
// Koriste se HTTP zahtjevi bez browsera, jer provjeravamo samo da server odgovara.

test('D1: Health endpoint vraca status Healthy', async ({ request }) => {
  const odgovor = await request.get('/health');
  expect(odgovor.status()).toBe(200);
  expect(await odgovor.text()).toBe('Healthy');
});

test('D2: Kljucne stranice su dostupne nakon pokretanja', async ({ request }) => {
  const stranice = ['/', '/Identity/Account/Login', '/Identity/Account/Register'];

  for (const stranica of stranice) {
    const odgovor = await request.get(stranica);
    expect(odgovor.status(), `Stranica ${stranica} ne odgovara ispravno`).toBeLessThan(400);
  }
});
