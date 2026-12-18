# Earn&Learn 🎓
---

##  O aplikaciji

**Earn&Learn** je platforma namijenjena olakšavanju procesa učenja za studente ETF-a. Glavni ciljevi aplikacije su:
* **Povezivanje studenata:** Omogućava studentima koji imaju poteškoće s određenim gradivom da brzo pronađu adekvatnog tutora među svojim kolegama.
* **Zarada kroz znanje:** Pruža priliku studentima s odličnim poznavanjem određenih oblasti da pruže podršku drugima i ostvare zaradu.
* **Fleksibilnost:** Jednostavan pregled dostupnih termina, predmeta i ocjena tutora radi lakšeg odabira idealnog mentora.

---

## Hostovana aplikacija

Aplikacija je aktivna i može joj se pristupiti putem sljedećeg linka:
👉 **http://ooad5353-001-site1.jtempurl.com/**

###  Podaci za pristup hostingu/serveru
* **Username:** `11307776`
* **Password:** `60-dayfreetrial`

---

##  Testni korisnički računi

Za potrebe testiranja funkcionalnosti sistema unutar same aplikacije, kreirani su sljedeći korisnički profili sa različitim ulogama (rolama):

| Uloga | Email | Lozinka  |
| :--- | :--- | :--- |
| **Administrator** | `admin@etf.unsa.ba` | `Admin123` |
| **Student** | `student@etf.unsa.ba` | `Student123` |
| **Tutor** | `tutor@etf.unsa.ba` | `Tutor123` |

---

##  Konfiguracija baze podataka


```json
"ConnectionStrings": {
    "DefaultConnection": "Server=MYSQL1001.site4now.net;Database=db_ac8b00_ooad535;User=ac8b00_ooad535;Password=ooad5353;"
}
```

---

## Deployment Verification – automatizovani Smoke i Sanity testovi

Playwright testovi za verifikaciju isporuke nalaze se u folderu `DeploymentTests`, a automatski se izvršavaju kroz GitHub Actions nakon svakog push-a i pull requesta prema `main` grani.

### Struktura

```
DeploymentTests/
├── smoke/smoke.spec.js            # Smoke testovi (Rasim)
├── deployment/deployment.spec.js  # Provjere deploymenta: /health i dostupnost stranica (Hana)
├── setup/korisnik.setup.js        # Priprema: registracija testnog korisnika prije Sanity testova
├── sanity/sanity.spec.js          # Sanity testovi (Mehmed)
├── ai/ai-generated.spec.js        # AI-generisani Smoke i Sanity testovi (Sunita)
├── playwright.config.js           # Zajednicka konfiguracija (projekti smoke, setup, sanity)
└── package.json
.github/workflows/deployment-tests.yml   # GitHub Actions workflow
```

### Preduslovi

* Node.js (LTS) i npm
* .NET 10 SDK

### Instalacija

```bash
cd DeploymentTests
npm install
npx playwright install chromium
```

### Konfiguracija (`.env`)

U folderu `DeploymentTests` napraviti fajl `.env` (Git ga ignoriše, ne commitati ga):

```
BASE_URL=http://localhost:5121
TEST_USER_EMAIL=<email testnog korisnika, mora zavrsavati na @etf.unsa.ba>
TEST_USER_PASSWORD=<lozinka: najmanje 6 znakova, veliko i malo slovo, broj>
```

Testni korisnik se automatski registruje prije Sanity testova (`setup/korisnik.setup.js`), pa baza može biti prazna.

### Lokalno pokretanje

1. Pokrenuti aplikaciju (iz korijena repozitorija):
   ```bash
   dotnet run --project "Earn&Learn/Earn&Learn.csproj" --launch-profile http
   ```
2. U drugom terminalu, u folderu `DeploymentTests`:
   ```bash
   npm run test:smoke    # Smoke testovi + provjere deploymenta
   npm run test:sanity   # priprema korisnika + Sanity + AI testovi
   npm test              # svi testovi
   npm run report        # HTML izvjestaj posljednjeg izvrsavanja
   ```

### GitHub Actions

Workflow `.github/workflows/deployment-tests.yml` na svakom izvršavanju:

1. instalira .NET 10, izgradi i pokrene Earn&Learn aplikaciju;
2. čeka da `/health` endpoint odgovori;
3. instalira npm pakete i Chromium;
4. izvršava Smoke testove, a zatim Sanity testove (Sanity se preskače ako Smoke testovi padnu);
5. čuva `smoke-report`, `sanity-report` i `app-log` kao artefakte izvršavanja.

Podaci testnog korisnika čitaju se iz GitHub Secrets `TEST_USER_EMAIL` i `TEST_USER_PASSWORD` (*Settings → Secrets and variables → Actions*). Workflow se može pokrenuti i ručno, dugmetom **Run workflow** u tabu *Actions*.
