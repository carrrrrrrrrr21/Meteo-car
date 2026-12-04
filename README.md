# Meteo Car — Modern Edition

Dashboard meteo responsive in stile moderno, pronta per GitHub e Cloudflare Pages.

## Funzioni incluse
- Meteo attuale, sensazione termica, umidità, vento e pressione
- Previsioni orarie per le prossime 24 ore
- Previsioni giornaliere per 7 giorni
- Radar precipitazioni Windy.com su mappa Leaflet/OpenStreetMap
- Mappe dinamiche vento e temperatura tramite apertura della vista Windy
- Qualità dell'aria (European AQI, PM2.5, PM10, NO2, O3)
- Indicatori meteo automatici basati su soglie e previsione
- Ricerca località e geolocalizzazione facoltativa
- °C / °F
- PWA: manifest, service worker, installazione su smartphone e cache base

## Fonti e limiti
- Meteo e geocoding: Open-Meteo, senza API key per l'uso standard.
- Qualità dell'aria: Open-Meteo Air Quality.
- Radar: Windy.com.
- Cartografia: OpenStreetMap / Leaflet.
- Layer vento e temperatura: link a mappa interattiva Windy.

Gli indicatori mostrati nella sezione avvisi sono calcoli automatici basati sui dati previsionali: **non sono allerte ufficiali**. Per avvisi ufficiali in Italia consultare Protezione Civile e ARPA regionali. La disponibilità/precisione dei servizi esterni dipende dai rispettivi provider e dalla copertura geografica.

La PWA richiede HTTPS per installazione e geolocalizzazione (Cloudflare Pages lo fornisce). Il service worker memorizza i file dell'app, ma i dati meteo necessitano di connessione.

## Pubblicazione su GitHub + Cloudflare Pages

1. Crea un repository GitHub, ad esempio `meteo-car`.
2. Carica tutti i file di questa cartella nella root del repository.
3. In Cloudflare apri **Workers & Pages → Create → Pages → Connect to Git**.
4. Collega GitHub e seleziona `meteo-car`.
5. Impostazioni build:
   - Framework preset: **None**
   - Build command: lasciare vuoto
   - Build output directory: `/` oppure `.` se la dashboard lo richiede
6. Salva e avvia il deploy. Cloudflare fornirà un indirizzo `*.pages.dev`.
7. Ogni push sul branch collegato avvierà un nuovo deploy.

## Test locale

Con Python:
```bash
python -m http.server 8000
```
Apri `http://localhost:8000`. Alcune funzioni PWA/geolocalizzazione richiedono localhost o HTTPS.

## Personalizzazione
- Colori e layout: `style.css`
- Struttura: `index.html`
- API, avvisi e mappe: `app.js`
- Cache offline: `sw.js`
