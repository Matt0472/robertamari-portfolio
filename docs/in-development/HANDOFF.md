# Handoff — sito di Roberta Mari

Aggiornato: 12 dic 2026.

## Obiettivo

Sito-portfolio a **pagina unica** di Roberta Mari (`DES-05`): prima Roberta, poi il libro, le
risorse gratuite e il premio, poi il laboratorio e la collaborazione con Ideando, poi gli eventi,
poi Instagram, e in chiusura il modulo di contatto (solo modulo ed email, niente telefono né
WhatsApp). LUCE è il concetto e lo slogan centrale (`DES-08`).
Direzione grafica: **«la giornata della luce»** (`DES-09`), palette dal riferimento Canopy
(`DES-03`).

## Stato attuale

- **Restyling completo fatto**, in attesa del giudizio dell'utente sulla pagina vera
  (`http://localhost:4334` con `npm run dev -- --port 4334`, o la configurazione `astro-dev-alt`
  in `.claude/launch.json`).
- **Codice e chiavi CMS in inglese** (`CODE-01`, `CMS-05`). Restano in italiano solo i commenti di
  `wrangler.jsonc` e `.gitignore`.
- **Caratteri**: Newsreader per i titoli, DM Sans per il testo. Da far approvare, poi vanno in
  `DES-03`.
- **Animazioni**:
  - comparse `data-reveal` → `.is-visible`;
  - titoli che compaiono parola per parola (`src/components/Heading.astro`);
  - linee del marchio (`src/components/Mark.astro`);
  - Lenis (`window.lenis`), spento con «riduci movimento».
- **Parole in evidenza**: Roberta le segna con `*parola*`; le trasforma `src/lib/emphasis.ts`, solo
  sui campi titolo elencati nelle descrizioni di `.pages.yml` (corsivo colorato) e sulla nota
  d'acquisto del libro (colore e peso, perché la nota è già in corsivo).
- **Foto vere** prese dai post Instagram di Roberta, senza bambini, ritagliate e ripulite dai
  metadati, in `src/assets/images/`. Originali scaricati in `materiali/instagram/` (gitignored).
  - In «Chi sono» c'è `roberta-primo-piano.jpg` (1175×1599, dicembre 2026). La vecchia
    `roberta-sorriso.jpg` (copertina di video da 720 px) resta nella libreria media apposta, non
    usata.
  - Nel libro c'è `libro-in-libreria.jpg`: arriva da WhatsApp, solo 600×800, un po' morbida sugli
    schermi retina. `libro-in-mano.jpg` resta perché la usa la sezione Instagram.
  - `cornaredo-locandina.jpg` è ritagliata per togliere la metà con l'evento di Halloween, che
    non era di Roberta.
- **Immagine social** 1200×630: `src/assets/images/social.jpg`.
- **Libro**:
  - il blocco d'acquisto è una finestrella ad arco con Amazon e la nota sulla libreria;
  - la scheda (editore, collana, età, formati) è tolta dalla pagina.
- **Risorse gratuite** (`src/components/sections/Resources.astro`, tra libro e premio):
  - download libero, nessun dato raccolto;
  - PDF in `public/risorse/` tramite il media `downloads` di Pages CMS;
  - «La mindfulness della lanterna»: sorgente HTML e anteprime in `materiali/risorse/`,
    rigenerabili con Chrome headless;
  - «Le schede della lanterna» (`schede-della-lanterna.pdf`): 22 esercizi a fumetti con Belgiorno e
    Stellafiore da colorare, più un foglio di lanterne da ritagliare. Sorgente in
    `materiali/risorse/esercizi/`: i testi stanno in `genera.py`, che con `modello.html` produce
    `esercizi-della-lanterna.html`, stampato in PDF con Chrome headless;
  - i metadati del PDF sono corretti con PDFKit (autrice Roberta Mari).
- **Collaborazione con Ideando** (12 dic 2026), tra il laboratorio e gli eventi, fuori dal menu:
  Silvia Mannu ha creato a mano marionette, maschere, segnalibri, braccialetti, collane, un gioco
  del tris e confezioni regalo ispirati al libro.
  - Modello dei contenuti pronto: collezione `collaboration` in `src/content.config.ts`, contenuti
    in `src/content/home/collaboration.yml`, voce «7 · Collaborazione» in `.pages.yml` (le voci
    dopo sono rinumerate fino a «10 · Contatti»).
  - Campi: etichetta, titolo, testo, pulsante (`link_label` + `partner_link`), logo con
    descrizione, `photos` per il carosello, ognuna con la sua descrizione.
  - Componente `src/components/sections/Collaboration.astro`: logo piccolo, pulsante «Segui
    @ideando.labart» e carosello a scorrimento con due frecce, senza movimento automatico.
  - Immagini in `src/assets/images/`: 12 foto `ideando-*.jpg` e `ideando-logo.jpg`, dalle foto
    WhatsApp che l'utente ha ricevuto da Silvia, ritagliate e senza metadati. Il logo è tagliato
    sopra email e telefono. Silvia ha dato il consenso a pubblicarli (confermato dall'utente il
    12 dic 2026). Foto, logo e carosello a tutta larghezza approvati dall'utente; il pulsante
    «Segui» è pieno come gli altri, su sua richiesta.
- **Pulsanti Instagram**: il nome del profilo sta dentro il pulsante, «Segui @profilo», mai come
  testo accanto. Vale per la sezione Instagram (`button_label`) e per Ideando (`link_label`).
- **Scala dei fondi** (12 dic 2026, approvata dall'utente): una sola scala dall'alba al piede, un
  passo uguale per ogni sezione, divisa in `oklab` tra mattino e crepuscolo (`DES-09`, token
  `--tint-*` in `global.css`). Il crema scuro di `DES-03` non è più usato da nessun fondo: toglierlo
  dalla palette è da chiedere all'utente.
- **Menu che si accende**: la voce della sezione in vista diventa scura con un piccolo sole sotto
  (`aria-current`); risorse e premio accendono «Il libro», Ideando «Il laboratorio».
- **Piede**: in basso «© Roberta Mari» a sinistra, «Realizzato con ♥» al centro, privacy a destra.
- **Figure da colorare di Belgiorno e Stellafiore** (11 dic 2026): fatte con l'AI partendo dalle
  tavole vere del libro (pp. 19 e 45), con `scripts/generate-colouring-page.mjs`, unica eccezione ammessa
  (`MEDIA-10`). L'utente le ha scelte confrontandole con quelle fatte da sola descrizione.
  - Le immagini generate sono in `materiali/immagini-ai/`; le figure pronte per le schede (linee
    color corteccia su fondo trasparente) in `materiali/risorse/esercizi/img/`.
  - La chiave è nel `.env` (escluso da git); la fatturazione di Google è attiva.
- **Verifiche passate**: `npm run build`, `npm run check` (0 errori) e `npm run check:cms`; il
  worker è provato con `npm run preview:worker`, con tutti gli esiti.
- **Revisioni** di accessibilità, codice e CMS fatte sul restyling; tutte le correzioni applicate.
  Il bloccante (un pulsante con il focus che restava invisibile) è risolto.
- **Repository pubblico** `Matt0472/robertamari-portfolio` (branch `main`).
- **Anteprima su GitHub Pages**: `https://matt0472.github.io/robertamari-portfolio/`, con il
  workflow `.github/workflows/pages.yml` a ogni push su `main`.
  - È statica e senza worker: il modulo dice che l'invio non è ancora attivo e propone l'email.
  - Le pagine restano `noindex`. PDF e immagini invece possono finire su Google, perché in una
    sottocartella `robots.txt` non vale: all'utente va bene (12 dic 2026), sono materiali gratuiti.
  - Il sito vive nella sottocartella grazie a `BASE_PATH` e `withBase()` (`CODE-13`).
  - L'account Cloudflare dell'utente è a disposizione: con il worker, il dominio ed Email Routing
    prenderà il posto di questa anteprima.

## In attesa dell'utente

- Giudizio sul restyling, e approvazione dei caratteri (`DES-03`).
- Riquadri Instagram: quadrati (oggi, testa tagliata nella foto al mare) o 3:4.
- Nome e visibilità del repository GitHub; dominio (ipotesi `robertamari.it`).

## Dati da Roberta

- **Foto originali** in alta risoluzione: la premiazione sul palco e l'originale della foto del
  libro in libreria (oggi 600 px). Quelle di Instagram dei video sono a 720 px.
- **File originale del logo** «Radici e Orizzonti».
- **Date e ordine delle tappe** del percorso; università della laurea; ente del master; ente e
  anno del corso di organizzazione eventi; ente della scuola di coaching.
- **Dettagli del laboratorio**, oggi ipotizzati (durata, materiali, costo). Il gruppo, fino a 50
  bambini, l'ha deciso l'utente il 12 dic 2026.
- **Bozze nostre da confermare**:
  - i titoletti;
  - il testo dei contatti e di Instagram, compreso il pulsante «Segui @piccolicuoriconsapevoli»;
  - «Collaborazioni» con Ideando: etichetta, titolo, testo e testo del pulsante («Segui
    @ideando.labart»), e le descrizioni del logo e delle 12 foto del carosello; l'invito finale a
    scrivere a Silvia su Instagram l'ha chiesto l'utente;
  - la scheda nell'apertura;
  - i testi dei quattro valori;
  - i testi di «Risorse gratuite» (titolo, testo, descrizione del PDF, testo del pulsante) e il PDF
    «La mindfulness della lanterna», approvato dall'utente per ora;
  - titolo, testo e descrizione dell'anteprima de «Le schede della lanterna», e i testi delle
    schede: esercizi approvati dall'utente, da far vedere a Roberta;
  - i testi riscritti a dicembre su indicazione dell'utente, da far rileggere a Roberta: la
    biografia e le tappe di «Chi sono» (Romagna, scuola statale, corso di organizzazione eventi,
    scuola di coaching), sottotitolo, personaggi, valori, origine e nota d'acquisto del libro, il
    testo del premio, il laboratorio (maschere e marionette, quinto obiettivo «I quattro valori
    della lanterna»), la frase dell'apertura (`DES-08`).
- **Eventi** (confermati dall'utente):
  - Bologna, 13 e 15 ottobre;
  - Cornaredo, 31 ottobre, con Roberta;
  - Chieri, 7 novembre, e BREMA, 14 novembre: tolti l'11 dicembre, perché poi non si sono fatti;
  - Cattolica, 16 dicembre, alla serra di piazza del Mercato comunale: da confermare con Roberta,
    con l'indirizzo e un testo diverso da quello di Cornaredo (oggi quasi uguale);
  - Lanternata: 7-8, 14-15 e 21 novembre;
  - premiazione, 21 novembre.

  Mancano eventuali altre scuole.
- **Una citazione dal libro** (`book.quote` è vuoto).

## Dati del libro

- **Editore e ISBN** stanno in `book.publisher` e `book.isbn`: non compaiono sulla pagina, li
  leggono solo i dati strutturati in `Base.astro`.
- **Tolti dalla pagina su richiesta esplicita dell'utente (24 nov 2026)**, non persi per errore
  (prima erano righe di `book.details`, campo eliminato). Se si vogliono rimettere, i valori erano:
  - Collana: «Nuove Voci – Fabulae»;
  - Età di lettura: «Dai 3 anni»;
  - Formati: «Libro cartaceo ed eBook».

## Tolto dal laboratorio

- **La nota finale del laboratorio** (`workshop.note`), tolta con il suo campo su richiesta esplicita
  dell'utente (12 dic 2026), non persa per errore. Il testo era: «È perfetto in autunno e in
  inverno, ma si adatta a ogni periodo dell'anno e a esigenze particolari. Scrivimi e lo
  costruiamo insieme.»

## Cosa ha funzionato

- **Mostrare solo pagine finite e con personalità**: lo scaffold neutro è stato bocciato
  («imbarazzante») ed è finito in `DES-10`.
- **Riferimento dato dall'utente** (Canopy): leggerne i colori esatti dal sito ha chiuso subito la
  scelta della palette.
- **Instagram con il login dell'utente**: post via `og:description`, storie in evidenza viste nel
  browser, foto originali dagli `<img>` della griglia (fino a 3024 px).
- **Squadra di specialisti**: cms → design → revisioni in parallelo (accessibilità, codice, CMS),
  con nomi di file e contratti dei campi decisi in anticipo.

## Trappole

- **Pannello del browser nascosto o scheda in secondo piano**: le animazioni restano in pausa e la
  pagina sembra vuota. Portare la scheda in primo piano (`tabs_select`) prima di giudicare.
- **Lenis blocca lo scorrimento interno** (menu aperto, textarea) se manca `data-lenis-prevent`.
- **Lenis non vede gli scorrimenti nativi** (focus nella testata): risincronizzarlo prima di
  `scrollTo`.
- **Gli elementi `data-reveal`** devono diventare visibili anche quando ricevono il focus.
- **Server di sviluppo di un'altra sessione sulla 4330**: usare la configurazione `astro-dev-alt`
  sulla 4334.
- **Primo caricamento in sviluppo**: l'ottimizzazione delle immagini è lenta, aspettare prima dello
  screenshot.
- **Togliere un campo dal CMS prima del codice che lo legge** rompe la pagina in sviluppo: cambiare
  schema e componenti nello stesso passaggio.
- **Niente poppler sul Mac**: le pagine dei PDF si trasformano in immagini con un piccolo
  programma Swift che usa PDFKit (ricompilarlo, perché la scratchpad non dura).

## File chiave

| File | Cosa contiene |
|---|---|
| `src/styles/global.css` | Token: palette, caratteri, durate, raggi, bagliori |
| `src/layouts/Base.astro` | Meta, JSON-LD, Lenis, comparse, focus sulle ancore |
| `src/components/sections/*` | Una sezione per file, compresa `Instagram.astro` |
| `src/components/{Heading,Mark,FloatingContact,NewTabHint}.astro` | Titoli a parole, linee del marchio, pulsante a galla, avviso «nuova scheda» |
| `src/lib/{content,dates,emphasis,email,images,indexing}.ts` | Helper |
| `src/content.config.ts`, `.pages.yml` | Schema e campi del CMS. Una foto senza descrizione non va online (`describedImage`) |
| `worker/index.ts` | Modulo di contatto |

## Prossimi passi

1. Raccogliere il giudizio dell'utente sul restyling e rifinire.
2. Approvati i caratteri, scriverli in `DES-03`.
3. Seguiti separati (`GIT-06`):
   - JSON-LD con valori fissi in `Base.astro` (`jobTitle`, `genre`, `typicalAgeRange`; `CMS-01`,
     con il `seo-specialist`);
   - ~~editore letto dall'etichetta «Editore»~~: risolto, ora è il campo `book.publisher`;
   - `.header__contact` in `Header.astro` può usare la nuova classe `.button--large`;
   - con 3 risorse a 1024 px la terza resta sola su una nuova riga;
   - la regola `CMS-17` sui file scaricabili in `public/risorse/` va proposta all'utente;
   - il sole della voce di menu accesa (`--sun` in `Header.astro`) copia la misura del puntino di
     `.tag--lit` in `global.css`: farne un token unico;
   - sul telefono il «Contattami» fluttuante può coprire le frecce del carosello di Ideando in certi
     punti dello scorrimento (al tocco; la tastiera è a posto), con il `responsive-specialist`.
4. Seguiti dell'audit del 12 dic (`docs/audits/2026-12-12-sito.md`): impaginazione a 320 px e tra
   960 e 1250 px, nota d'acquisto, Event JSON-LD, caratteri
   Newsreader senza asse ottico (−153 KB), AVIF per apertura e «Chi sono».
5. Cloudflare (worker, dominio, Email Routing, Turnstile) con runbook (`GIT-07`), al posto
   dell'anteprima GitHub Pages. L'account c'è.
6. Pages CMS: collegare `app.pagescms.org` al repository e dare accesso a Roberta. `.pages.yml` è
   pronto e controllato da `npm run check:cms`. Ogni salvataggio di Roberta è un commit su `main`,
   quindi una pubblicazione.
7. Manuale per Roberta (`CMS-12`). Sezioni da scrivere:
   - Instagram, con il pulsante «Segui» a cui il sito aggiunge il nome del profilo;
   - Collaborazione (Ideando): testo, logo, foto del carosello; il pulsante (per un profilo
     Instagram si scrive solo «Segui», il sito aggiunge il nome; per un altro sito il testo intero);
     sul telefono le foto orizzontali vengono più basse; le frecce spariscono se le foto ci stanno
     tutte;
   - il menu in alto: la voce si accende da sola mentre si legge la sua sezione; Risorse gratuite e
     Premio accendono «Il libro», Collaborazioni accende «Il laboratorio»;
   - foto, copertina, ISBN ed editore del libro, e la finestrella d'acquisto (pulsanti e nota);
   - «La tua parola» (LUCE);
   - gli asterischi nei titoli e nella nota d'acquisto;
   - una foto senza descrizione non compare;
   - 404, privacy e scheda dell'apertura;
   - «Risorse gratuite»: caricare un PDF, sostituirlo con una versione nuova, togliere un
     materiale, ricavare l'anteprima dalla prima pagina del PDF.

## Da chiudere prima del go-live

- Foto originali al posto di quelle da 720 px; dati ipotizzati sostituiti (`CMS-10`).
- Dominio, Email Routing e binding `send_email`, chiavi Turnstile. `TURNSTILE_SECRET` e
  `PUBLIC_TURNSTILE_SITE_KEY` vanno impostate insieme: se c'è solo il segreto, ogni invio fallisce.
- `PUBLIC_SITE_INDEXABLE=true` solo sul dominio definitivo (`SEO-10`, `GIT-08`).
- `wrangler.jsonc` senza `routes` pubblica anche su `*.workers.dev`, con il build indicizzabile:
  dichiarare il dominio in `routes` con `custom_domain: true`, oppure `workers_dev: false` e
  `preview_urls: false` (`SEO-10`).
- Turnstile: caricare `api.js` solo quando il modulo si avvicina (`PERF-08`) e usare la misura
  `compact` sotto i 300 px, perché il widget normale esce dal modulo a 320 px (`RESP-02`).
- `/audit` senza bloccanti di accessibilità (`A11Y-01`).
