# Tolguard, website

De website van Tolguard. Alles in de map `public` komt live op https://tolguard.com.

## Zo werkt het

- De site is één pagina: `public/index.html`, met het logo in `public/img/` en de lettertypen in `public/fonts/`.
- De site draait bij Cloudflare als Worker `tolguard`. Er is geen build-stap: de map `public` wordt geplaatst zoals hij is.
- `src/index.js` kijkt bij elk bezoek eerst mee en stuurt de www-variant, andere domeinen en onbeveiligde bezoeken (http) door naar https://tolguard.com.
- `wrangler.jsonc` vertelt Cloudflare welke map de site is en waar het script staat. De naam in dat bestand moet gelijk blijven aan de naam van de Worker.
- Deze repository is in Cloudflare aan de Worker gekoppeld (Settings, Builds). Elke wijziging op de branch `main` komt automatisch live, meestal binnen een minuut of twee.

## Domein en e-mail

- tolguard.com is het hoofddomein. www.tolguard.com verwijst daarnaar door, met het pad erbij. Elk domein moet in Cloudflare als Custom Domain aan de Worker hangen (Settings, Domains & Routes), anders komt het verkeer niet bij de Worker.
- hello@tolguard.com komt binnen via Email Routing in Cloudflare, met een catch-all voor alle andere adressen op het domein.

## Aanpassen

- **Tekst:** staat in `public/index.html`, alleen in het Engels.
- **Kleuren:** staan bovenaan `index.html`. Oranje (`--orange`, `#FF5A1F`) is alleen voor de afwijkende container en de knoppen. IJsblauw (`--ice`, `#B0E2DE`) en petrol (`--petrol`, `#0C2E36`) staan voor data. Diep petrol (`--deep`, `#08222A`) is de footer. Nachtzwart (`--night`, `#060A0D`) is de achtergrond van de foto; verander je die kleur, dan sluit de foto niet meer naadloos aan. `404.html` heeft zijn eigen kopie van de kleuren.
- **Hero-foto:** `public/img/hero-3840.webp` (groot), `hero-1920.webp` (gewoon) en `hero-phone.webp` (telefoon). Links de echte foto, rechts een digitaal model van hetzelfde schip.
- **Veld met 8.000 containers:** wordt getekend door `public/field.js`. Bovenin dat bestand staan het aantal (`TOTAL`), de plek van de twee oranje containers (`PICKED`) en de kleuren. Verander je het aantal, pas dan ook `COLUMNS` aan (elk getal daarin moet het aantal precies delen) en de tekst in `index.html`.
- **Deelplaatje:** `public/og.jpg` verschijnt als je de link deelt. Pas het aan als de kop of het logo verandert.
- **Cijfers:** de drie cijfers op de site hebben elk een bron onder de kaartjes. Verander je een cijfer, pas dan ook de bron aan.

## Goed om te weten

- De site laadt niets van buiten: geen externe lettertypen, geen trackers, geen cookies. `public/_headers` staat dat ook niet toe. Komt er iets van buiten bij, zoals statistieken, pas dan de regel `Content-Security-Policy` in dat bestand aan.
- De lettertypen zijn Inter en IBM Plex Mono (SIL Open Font License, zie `public/fonts/OFL.txt`).
- De foto is van Razvan Mirel (Unsplash License, https://unsplash.com/photos/cargo-ship-on-dock-during-night-time-lkf7R1hMF7Y). Hij is bewerkt: de merknamen op schip en containers zijn verwijderd, er zijn containers bijgetekend zodat het schip vol geladen is, en de rechterhelft is omgezet in een digitaal model.
