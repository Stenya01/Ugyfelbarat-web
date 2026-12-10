# Ügyfélbarát Ingatlan Iroda – weboldal

Pápai ingatlaniroda saját weboldala. [Astro](https://astro.build), statikus, gyors, ingyenes hostingon fut (Netlify).

## Mit hol szerkessz?

| Mit | Hol |
|---|---|
| Telefonszám, e-mail, cím, nyitvatartás, előnyök, jogi szöveg | `src/data/site.json` |
| Csapat (név, szerep, bemutatkozás, fotó) | `src/data/team.json` (fotó: tedd a `public/img/` mappába, és írd be: `/img/nev.jpg`) |
| Értékelések | `src/data/reviews.json` |
| Támogatási oldalak (Wekerle Plusz, CSOK Plusz…) | `src/content/tamogatasok/*.md` (új támogatás = új fájl) |
| Rólunk szöveg, YouTube-videók | `src/pages/rolunk.astro` |
| Színek | `src/styles/global.css` legteteje |

**Legegyszerűbb mód:** GitHubon nyisd meg a fájlt, kattints a ceruza ikonra, írd át, „Commit changes”. A Netlify pár perc alatt kiteszi az élő oldalra.
Böngészős szerkesztőnek a [Pages CMS](https://pagescms.org) is be van készítve (`.pages.yml`).

## Hirdetések (ingatlanszoftver.hu)

A hirdetéseket továbbra is az ingatlanszoftver.hu-ba töltjük fel. Az oldal építéskor olvassa be őket:

- `LISTINGS_SOURCE=sample` → mintaadat (`src/data/sample-listings.json`). **Most ez megy.**
- `LISTINGS_SOURCE=xml` + `LISTINGS_XML_URL=…` → az ingatlanszoftver.hu XML exportja.

Ha megjön a feed leírása, csak a `src/lib/listings/xml.ts` tetején lévő mezőtáblát kell hozzáigazítani. Az oldalak nem változnak.
A napi frissítéshez Netlifyban egy *Build hook* kell, amit naponta egyszer meghív egy ütemező (pl. GitHub Actions cron vagy cron-job.org).

## Leadek (űrlapok)

Minden űrlap a Netlify Forms-ba fut (`ajanlatkeres` és `ertekbecsles`), a `forras` mező mutatja, honnan jött (kalkulátor, kvíz, adatlap…). Netlifyban: *Forms → Form notifications* → e-mail értesítés beállítása.

## Fejlesztés

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # kész oldal a dist/ mappában
```

## Élesítés előtt (ellenőrizendő)

- [ ] Valódi telefonszám a `site.json`-ban
- [ ] Hitelközvetítői nyilatkozat (MNB-státusz, reprezentatív THM)
- [ ] Támogatási feltételek ellenőrzése, `ellenorizve: true`
- [ ] Teljes adatkezelési tájékoztató (`src/pages/adatvedelem.astro`)
- [ ] Valódi értékelések a mintaszövegek helyett
- [ ] Csapatfotók
- [ ] Domain és e-mail (MX) átállítás egyeztetése az ingatlanszoftver.hu-val
- [ ] Régi hirdetés-linkek átirányítása (`netlify.toml`)
