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
  - Lenis (`window.smoothScroll`), spento con «riduci movimento».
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
    in `src/content/home/collaboration.yml`, voce «7 · Collaborazioni» in `.pages.yml` (le voci
    dopo sono rinumerate fino a «10 · Contatti»).
  - Campi: etichetta, titolo, testo, pulsante (`link_label` + `partner_link`), logo con
    descrizione, `photos` per il carosello, ognuna con la sua descrizione.
  - Componente `src/components/sections/Collaboration.astro`: logo piccolo, pulsante «Segui
    @ideando.labart» e carosello a scorrimento con due frecce. Niente scorrimento automatico:
    l'utente l'ha chiesto, poi ha scelto di toglierlo il 12 dic 2026 piuttosto che mostrare un
    pulsante di pausa (WCAG 2.2.2). Sotto le foto, una linea si accende fino all'ultima foto in
    vista, con il sole in punta (niente tacche, scartate dall'utente). Ogni foto si apre in grande
    sopra la pagina (`<dialog>`), con frecce, «n di 12» e la descrizione scritta sotto.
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
- **Favicon** (12 dic 2026, approvata dall'utente): ridotta dal segno delle radici del piede, brace
  su crema e oro sul fondo radici con lo schema scuro; `apple-touch-icon.png` crema. Sostituisce la
  lanterna blu della prima versione (`DES-10`). Quando arriva il logo originale di Roberta, va
  confrontata con il suo sole e il suo orizzonte (`MEDIA-08`).
- **Simboli degli obiettivi del laboratorio** (12 dic 2026, approvati dall'utente): ogni obiettivo
  ha il suo simbolo, scelto nel CMS (`goals[].symbol`); vuoto, compare il germoglio.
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
- Dominio: `robertamari.it` comprato dall'utente su register.it il 12 dic 2026 (intestato a lui),
  ancora con i nameserver di register.it e senza DNSSEC; il passaggio a Cloudflare segue il
  runbook (`GIT-07`).

## Dati da Roberta

- **Foto originali** in alta risoluzione: la premiazione sul palco e l'originale della foto del
  libro in libreria (oggi 600 px). Quelle di Instagram dei video sono a 720 px.
- **File originale del logo** «Radici e Orizzonti».
- **Date e ordine delle tappe** del percorso; università della laurea; ente del master; ente e
  anno del corso di organizzazione eventi; ente della scuola di coaching.
- **Dettagli del laboratorio**, oggi ipotizzati (durata, materiali, spazio, costo). Il gruppo, fino a 50
  bambini, l'ha deciso l'utente il 12 dic 2026.
- **Bozze nostre da confermare**:
  - la descrizione per Google, riscritta nell'audit del 12 dic 2026 (151 caratteri, con il premio
    e la zona: «Romagna e Milano»);
  - i dati per Google che non compaiono sulla pagina: mestiere «Autrice», genere «Favola
    illustrata», età di lettura «Dai 3 anni» (quella dell'editore);
  - l'informativa privacy: tempo di conservazione dei messaggi (oggi 24 mesi) e fornitore di posta;
  - la riga sopra il nome nell'apertura e la riga sotto il nome («Autrice · Letture animate e
    laboratori per bambini»);
  - l'introduzione, le fasi e gli obiettivi del laboratorio, che descrivono come lo conduce
    («gioco di respiro», «in cerchio»);
  - i testi della pagina 404 («Ti sei perso nel *bosco*?»), che stanno nel CMS;
  - i titoli delle pagine dopo l'invio, scritti nel codice come testi d'interfaccia (`CMS-02`):
    «Il messaggio è *partito*» con l'etichetta «Messaggio inviato», e «Il messaggio non è
    *partito*»;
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
  - la frase d'apertura della biografia («Sono l'autrice de…»), la chiusa della biografia che non
    la ripete più («…ovunque ci siano bambini e adulti pronti ad ascoltare») e la voce «Zona» nelle
    informazioni pratiche del laboratorio, aggiunte nell'audit del 12 dic 2026 per farsi citare
    dagli assistenti AI (`SEO-08`), approvate dall'utente;
  - i 18 testi corretti nell'audit del 12 dic 2026 (ripetizioni e frasi zoppicanti, «fiaba» →
    «favola»), approvati dall'utente: prima e dopo in `docs/audits/2026-12-12-sito-2.md`;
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
    con l'indirizzo; il testo nuovo («Lettura animata de…, poi ognuno costruisce e decora la sua
    lanterna»), approvato dall'utente il 12 dic, è da far rileggere a lei;
  - Lanternata: 7-8, 14-15 e 21 novembre;
  - premiazione, 21 novembre.

  Mancano eventuali altre scuole.
- **Una citazione dal libro** (`book.quote` è vuoto).

## Dati del libro

- **Editore, ISBN, genere ed età di lettura** stanno in `book.publisher`, `book.isbn`,
  `book.genre` e `book.reading_age`: non compaiono sulla pagina, li leggono solo i dati strutturati
  in `Base.astro`.
- **Tolti dalla pagina su richiesta esplicita dell'utente (24 nov 2026)**, non persi per errore
  (prima erano righe di `book.details`, campo eliminato). Se si vogliono rimettere, i valori erano:
  - Collana: «Nuove Voci – Fabulae»;
  - Età di lettura: «Dai 3 anni» (oggi sta in `book.reading_age`, solo come dato per i motori di
    ricerca);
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
| `src/lib/{contact,content,dates,emphasis,images,indexing}.ts` | Helper |
| `src/content.config.ts`, `.pages.yml` | Schema e campi del CMS. Una foto senza descrizione non va online (`describedImage`) |
| `worker/index.ts` | Modulo di contatto |

## Prossimi passi

1. Raccogliere il giudizio dell'utente sul restyling e rifinire.
2. Approvati i caratteri, scriverli in `DES-03`.
3. Seguiti separati (`GIT-06`):
   - ~~JSON-LD con valori fissi in `Base.astro`~~: risolto nell'audit del 12 dic, ora sono i campi
     `settings.job_title`, `book.genre` e `book.reading_age`;
   - ~~editore letto dall'etichetta «Editore»~~: risolto, ora è il campo `book.publisher`;
   - `.header__contact` in `Header.astro` può usare la nuova classe `.button--large`;
   - con 3 risorse a 1024 px la terza resta sola su una nuova riga;
   - la regola `CMS-17` sui file scaricabili in `public/risorse/` va proposta all'utente;
   - ~~il sole della voce di menu accesa copia la misura del puntino di `.tag--lit`~~: risolto, è il
     token `--sun`;
   - sul telefono il «Contattami» fluttuante può coprire le frecce del carosello di Ideando in certi
     punti dello scorrimento (al tocco; la tastiera è a posto), con il `responsive-specialist`.
4. Seguiti dell'audit del 12 dic (`docs/audits/2026-12-12-sito.md`): impaginazione a 320 px e tra
   960 e 1250 px, nota d'acquisto, ~~Event JSON-LD~~ (fatto il 12 dic), AVIF per apertura e «Chi
   sono». Newsreader resta con l'asse ottico: scelta dell'utente il 12 dic (debito noto).
5. Cloudflare (worker, dominio, Email Routing, Turnstile) con runbook (`GIT-07`), al posto
   dell'anteprima GitHub Pages. L'account c'è.
6. Pages CMS: collegare `app.pagescms.org` al repository e dare accesso a Roberta. `.pages.yml` è
   pronto e controllato da `npm run check:cms`. Ogni salvataggio di Roberta è un commit su `main`,
   quindi una pubblicazione.
7. Manuale per Roberta (`CMS-12`). Sezioni da scrivere:
   - apertura: la riga sopra il nome, la frase, la foto (cornice ad arco, verticale, viso al centro
     e un po' di spazio sopra la testa), «La tua parola» e la scheda;
   - Instagram, con il pulsante «Segui» a cui il sito aggiunge il nome del profilo; i post: ritaglio
     quadrato preso un po' sotto il centro, sei post (ad arco, o righe da tre), l'indirizzo del post
     copiato da Instagram;
   - Collaborazione (Ideando): testo, logo, foto del carosello; il pulsante (per un profilo
     Instagram si scrive solo «Segui», il sito aggiunge il nome; per un altro sito il testo intero);
     le foto non si muovono mai da sole, si scorrono con le frecce o con il dito; sul telefono le
     foto orizzontali vengono più basse; le frecce spariscono se le foto ci stanno tutte; ogni foto si apre in grande con la sua descrizione scritta sotto, quindi la descrizione
     si legge anche;
   - i simboli: «Tipo di tappa» nel percorso e «Simbolo» negli obiettivi del laboratorio (meglio uno
     diverso per obiettivo; se è vuoto compare il germoglio);
   - il menu in alto: la voce si accende da sola mentre si legge la sua sezione; Risorse gratuite e
     Premio accendono «Il libro», Collaborazioni accende «Il laboratorio»;
   - foto, copertina, ISBN ed editore del libro, e la finestrella d'acquisto (pulsanti e nota);
   - «La tua parola» (LUCE);
   - gli asterischi: funzionano nei titoli e nei titoletti delle sezioni, nel titolo del premio e
     nei titoli di 404 e privacy; nella nota d'acquisto danno colore e peso, non il corsivo; nei
     titoli delle tre schede del laboratorio non si vedono; nel titolo del libro compaiono come
     sono; nel link alla privacy in fondo alla pagina e nel titolo della scheda del browser
     spariscono;
   - una foto senza descrizione non compare;
   - 404 e privacy, con «Descrizione della pagina» (il testo per la condivisione; se è vuota non
     c'è) e «Ultimo aggiornamento»;
   - «Risorse gratuite»: caricare un PDF, sostituirlo con una versione nuova, togliere un
     materiale, ricavare l'anteprima dalla prima pagina del PDF;
   - come funziona: accesso da app.pagescms.org; ogni salvataggio è una pubblicazione e il sito si
     aggiorna da solo in pochi minuti; i campi obbligatori (se uno resta vuoto il sito non si
     aggiorna); come tornare a una versione precedente; le librerie «Immagini» e «PDF da scaricare»;
   - impostazioni: nome, riga sotto il nome, «Contattami» unico per tutto il sito; l'email (i
     messaggi del modulo arrivano alla casella impostata dal tecnico: cambiarla qui non li sposta);
     profilo Instagram, zona (scritta anche in «Zona» nelle informazioni pratiche del laboratorio:
     se cambia, aggiornarle entrambe), partita IVA; descrizione per Google (circa 155 caratteri); il
     mestiere per Google, che non compare sulla pagina; immagine social 1200×630, con la copertina
     al suo posto se manca;
   - le etichette delle sezioni sono le voci del menu: se un'etichetta è vuota, la voce sparisce;
   - Chi sono: biografia a paragrafi (il primo più grande), formazione, percorso dalla tappa più
     vecchia alla più recente (l'ultima si illumina);
   - il libro: titolo senza asterischi, sottotitolo, trama (il primo paragrafo più grande),
     personaggi, «Com'è nato», citazione senza virgolette, valori brevi e di lunghezza simile; i
     pulsanti d'acquisto (il primo è quello in evidenza ed è il link che Google collega al libro;
     ogni pulsante vuole testo e indirizzo); genere ed età di lettura (in cifre), che non compaiono
     sulla pagina;
   - il premio: foto verticale 9:16; la sezione sparisce se è tutta vuota;
   - il laboratorio: fasi e obiettivi (con un numero dispari l'ultimo obiettivo occupa la riga), «Per
     chi è» e «Dove si può fare», informazioni pratiche (servono etichetta e valore), foto;
   - foto con bambini solo con il consenso scritto dei genitori, meglio mani e lanterne che volti
     (`MEDIA-02`);
   - eventi: aggiungerne uno, «Data» (il primo giorno) e «Data da mostrare», l'orario che sparisce
     negli eventi passati, il passaggio da solo tra i passati, la locandina intera con la sua
     descrizione, il «Link per informazioni» e il testo del link (se è vuoto compare il nome del
     sito), «Bozza» per nasconderlo, la sezione che esce dal menu senza eventi;
   - contatti: pulsante email, scelte di «Cosa ti interessa», nota sotto il pulsante, messaggio
     dopo l'invio.

## Da chiudere prima del go-live

- Foto originali al posto di quelle da 720 px; dati ipotizzati sostituiti (`CMS-10`).
- **Sito online su https://robertamari.it dal 12 dic 2026, ancora `noindex`** (runbook `GIT-07`
  percorso con l'utente):
  - Cloudflare, fatto dall'utente: zona attiva (record di register.it tolti, tenuto `_dmarc`);
    Email Routing (MX, SPF, DKIM) e `roberta.mari1993@gmail.com` verificata; dominio abilitato
    all'invio (Email Sending, record su `cf-bounce`); widget Turnstile Managed con il solo
    hostname `robertamari.it`; Worker `robertamari` collegato al repository (build
    `npm run build`, deploy `npx wrangler deploy`, Preview builds spente), variabile di build
    `PUBLIC_TURNSTILE_SITE_KEY`, segreto `TURNSTILE_SECRET`; `www` (AAAA `100::` proxied) con
    redirect 301 al dominio senza `www`; «Always Use HTTPS» acceso; Bot Preference Sync e «Share
    site and page insights» spenti fino al lancio. **Ogni push su `main` va in produzione.**
  - verificato: home 200, `noindex` e `robots.txt` chiuso, cache di `/_astro/*` a un anno, 404,
    redirect di `http` e `www` con percorso e query; prova vera del modulo fatta dall'utente,
    arrivata nella posta in arrivo di Roberta.
  - Turnstile rifiuta i browser automatici (errore 600010): la prova del modulo dal vivo la fa una
    persona, non un agente.
  - DMARC: è ancora il nostro `p=none` (Cloudflare proponeva `p=reject`). Se «Mostra originale»
    sul messaggio di prova dà SPF, DKIM e DMARC PASS, passare a `p=reject` con l'ok dell'utente.
  - poi: spegnere l'anteprima GitHub Pages (`.github/workflows/pages.yml` e Pages nelle
    impostazioni del repository) e togliere la riga di debito `SEO-10` nel README; al lancio,
    variabile di build `PUBLIC_SITE_INDEXABLE=true` (`SITE_URL` non serve: il predefinito è già
    `https://robertamari.it`).
- Invio delle email (verificato sulla documentazione Cloudflare, 12 dic 2026): verso un indirizzo
  verificato l'invio è gratuito anche su Workers Free, senza quota («0 / ∞» nel pannello). Se
  l'invio non è pronto (dominio non abilitato, destinatario non verificato) il worker risponde
  `not_configured` e il modulo propone l'email.
- `PUBLIC_SITE_INDEXABLE=true` solo sul dominio definitivo (`SEO-10`, `GIT-08`).
- `/audit` senza bloccanti di accessibilità (`A11Y-01`).
- Manuale di Roberta pubblicato nel percorso riservato e consegnato (`CMS-12`, `CMS-13`).
- Pages CMS collegato e accesso di Roberta provato con un salvataggio vero; controllare allora che
  il nome dei file nuovi degli eventi segua la data dell'evento e non il giorno di creazione
  (`filename` in `.pages.yml`).
- **Motori di ricerca, il giorno del lancio** (chiesto dall'utente il 12 dic 2026):
  - Google Search Console: verificare il dominio (record DNS su Cloudflare) e inviare la sitemap.
  - Bing Webmaster Tools: importare il sito da Search Console e inviare la sitemap. Bing alimenta
    anche Copilot, DuckDuckGo ed Ecosia, e la ricerca di ChatGPT.
  - IndexNow: chiave in un file statico in `public/` (non è un segreto) e un avviso a ogni
    pubblicazione, perché Bing e Yandex ricevano subito le pagine nuove o cambiate. Da decidere
    come: il tasto «Crawler Hints» di Cloudflare lo fa da solo, altrimenti un passo dopo il build.
    Da progettare con il `seo-specialist` e da scrivere nel canone (`SEO-09`) con l'ok dell'utente.
- **Risposte AI** (AI Mode e AI Overviews di Google, ChatGPT, Perplexity, Copilot): il sito deve
  poter essere citato (`SEO-08`, `SEO-09`). In produzione `robots.txt` deve ammettere anche i
  crawler AI, e Cloudflare non deve bloccarli: l'opzione «Block AI bots» e il «robots.txt gestito»
  vanno lasciati spenti, da controllare nel runbook. I testi devono dire in frasi chiare chi è
  Roberta, cosa fa, per chi e dove (bozze già proposte nell'audit del 12 dic, da far approvare a
  Roberta). Dopo il lancio si controlla a mano che le risposte AI citino il sito per «Roberta Mari»
  e «Il richiamo delle lanterne».
