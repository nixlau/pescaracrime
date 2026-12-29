# Pescara Crime · Bibbia di Gioco & Specifica Tecnica (v2.1)

> **Sottotitolo:** *Cronaca Nera Adriatica (1974–1991)*\
> **Documento di handover per sviluppo su base `atto3.html` (*Dino Volante*)**

---

## 1. Concept, Tono e Direzione Artistica

**Pescara Crime** è uno spin-off crime/action autonomo costruito sopra il motore WebGL/Three.js di `atto3.html`, pensato nello spirito di *GTA 2* / *Chinatown Wars* ma interamente calato nella Pescara tra gli anni '70 e i primi anni '90.

* **Direzione artistica — "Poliziottesco Adriatico":** svolta netta rispetto al look pulito/cartolina di *Dino Volante*.
  * Cielo e nebbia crepuscolare/notturna blu-ardesia sporco (`0x0d111a`, `FogExp2 0x111520`).
  * `ACESFilmicToneMapping` con esposizione `0.92`, luce emisferica fredda (`0x6d7f99`) e luce direzionale ambra bassa (`0xffb366`).
  * Lampioni **ambra/sodio** sui viali; riflessi freddi **ciano/rosso** riservati solo a sirene e insegne al neon.
  * Leggero *vignetting* fisso ai bordi dello schermo (`#pcVignette`).
  * HUD in stile *bollettino della Questura / cronaca nera anni '70–'80* (zero stelline `★`).
* **Satira e legal-safe:** fatti e luoghi storici (Mondiali di Spagna 1982, Domenica di Austerity, lavori del viadotto FS 1988, Rancitelli, San Donato, Zanni, Ospedale Santo Spirito) fanno da cornice autentica; nomi, volti, batterie e singoli colpi sono completamente romanzati con ironia cinica abruzzese.

---

## 2. Mappa Reale Espansa (`136×233`, `OX=64, OZ=38`, `TS=17`)

La griglia originale di `atto3.html` (`72×195`) viene estesa verso **Nord** e **Ovest/Sud-Ovest** usando offset fissi `OX = 64`, `OZ = 38` (`W = 136`, `H = 233`). Con `TS = Math.min(24, Math.floor(4096 / Math.max(W, H))) = 17 px/tile`, il canvas del suolo resta `2312×3961 px`, dentro il limite WebGL di `4096 px`.

| Quartiere / Nodo | Coordinate (`x, z`) | Fazione / Controllo | Ruolo di Gameplay & Landmark |
| :--- | :--- | :--- | :--- |
| **Ospedale Santo Spirito** | `x=47..66, z=62..86` (edificio `50..62, 66..77`) | Civile / Servizi | A **ovest di Pescara Centrale**, lungo **Via Fonte Romana**. Respawn quando vai **KO** (`hp=0`) e punto dove rubare l'**Ambulanza** (sirena anti-blocco). |
| **Quartiere Zanni** | `x=8..112, z=4..49` | Indipendenti / Officine | A nord di Viale Bovio. **Autosilo Zanni** (`87,26`) per gestire i 19 modelli auto, **Targa & Vernice Nord** (`35,20`), **Officina Lo Zio** (`54,20`) per armi/giubbotto. |
| **Colli / Raccordo Nord** | `x=4..46, z=50..137` | Neutrale | Raccordo ovest, **Deposito Colli / Radio Libera** (`24,114`), strade veloci di aggiramento. |
| **Asse Attrezzato** | `z=148..150` (`x=0..99`) | Arteria veloce | Riva sud del fiume Pescara, percorribile dal Centro fino al **Casello A25 · Direzione Roma** (`3,149`) e al **Terminal Voli** (`16,151`). |
| **Rancitelli · Via Tavo** | `x=4..37, z=152..212` | Batteria del Ferro | **Ferro di Cavallo** a **U** (`14..28, 162..174`) con corte interna **solo pedonale/stretta** (`17..25, 162..171`): le volanti si incastrano fuori, ci passa solo la **Vespa PX 125**. |
| **San Donato** | `x=38..63, z=152..220` | Clan di San Donato | Sull'asse di **Via Tiburtina Valeria**, tra Rancitelli e Portanuova/Stadio. **Bar Totocalcio** (`44,174`), **Targa & Vernice Sud** (`54,184`), **Sarteria Blindata** (`42,193`). |
| **Centro / Corso / Porto** | `x=64..135, z=38..232` | Questura / "Pescara per bene" | Mappa storica di `atto3.html` traslata di `(64,38)`: Stazione Centrale, Questura, Bisca sul lungofiume, Porto Canale, Stadio e Pineta. |

---

## 3. Sistema "Calore" — 5 Lampeggianti della Gazzella (NO Stelline)

Al posto delle classiche stelline `★`, l'HUD mostra **5 lampeggianti a goccia rosso/blu** pulsanti con la didascalia progressiva della Questura:

| Livello | Didascalia HUD | Risposta Forze dell'Ordine |
| :---: | :--- | :--- |
| **0** | `NESSUNA SEGNALAZIONE` | Traffico civile e batterie rivali nei cortili. |
| **1** | `SOTTO TIRO` | 1 **Alfa "Pantera" 113** (Polizia). |
| **2** | `FERMATE I PONTI` | 2 **Pantere 113** che stringono sui ponti del fiume Pescara. |
| **3** | `BLOCCO STRADALE` | 1 **Pantera 113** + 2 **Gazzelle (Carabinieri)** che aprono il fuoco. |
| **4** | `CACCIA ALL'UOMO` | 2 **Gazzelle CC** + **Furgone Blindato / Guardia di Finanza** (si attiva più in fretta se hai `>= 50.000.000 L.` in contanti o rubi un portavalori). |
| **5** | `CODICE ROSSO` | Assedio totale sui ponti e sull'Asse Attrezzato. |

---

## 4. Parco Veicoli Differenziato — 19 Modelli Distinti

Ogni veicolo in `TRAF`, `PARKED` e `POLICE` ha forma 3D procedurale dedicata, dimensioni/collisioni reali, fisica distinta (`vmax`, `acc`, `brake`, `turn`, `grip`, `mass`, `ramDmg`), `hp` con danni progressivi (fumo `<50%`, fiamme `<25%`, esplosione), palette di fabbrica, audio motore Web Audio dedicato e sagoma OutRun 2D. I modelli rispettano anche l'anno di uscita (`minYear`).

| Categoria | Modelli (`id`) | Note Tattiche / Uniche |
| :--- | :--- | :--- |
| **Utilitarie** | `fiat500` (1972), `fiat127` (1972), `a112` (1974), `golfgti` (1976) | Agili nei vicoli; A112 e Golf GTI perfette per scatti brevi in periferia. |
| **Berline** | `giulia` (1972), `alfetta` (1974), `fiat131` (1975), `bmw320` (1977), `mercedes` (1976), `alfa75` (1985+) | Equilibrio tra fuga, massa e resistenza ai colpi; Mercedes 280E ottima per speronare. |
| **Sportive** | `ferrari308` (1976), `countach` (1982+), `deltahf` (1986+) | Top speed sull'Asse Attrezzato; Delta HF Integrale ha il grip più alto (`13.8`). |
| **Furgoni** | `fiat238` (1972), `portavalori` (1976) | Arieti pesanti per sfondare blocchi stradali (`hp` 220–320, `ramDmg` fino a `2.6`). |
| **Emergenza** | `pantera` (Polizia 113), `gazzella` (Carabinieri), `ambulanza` (S. Spirito) | Dotate di sirena/lampeggianti; aprono i blocchi dell'Austerity e attirano calore se rubate. |
| **Due ruote** | `vespa` (Piaggio Vespa PX 125, 1977) | Unico mezzo con `narrowAccess: true`: entra nella corte interna pedonale del **Ferro di Cavallo**. |

---

## 5. Movimento, Arsenale & IA Stradale

* **Movimento continuo a piedi (360°):** sostituisce lo scatto a caselle di `atto3.html` con coordinate continue `(P.fx, P.fz)`, collisione circolare (`r=0.28`) contro `HDX.world.bid` e sprint (`Shift`).
* **Arsenale (4 slot):**
  1. `mani` — **Cric / Mani** (silenzioso, `dmg: 26`, `range: 1.7`, no drive-by).
  2. `pist` — **Pistola 9mm** (`dmg: 28`, `range: 14`, `cd: 0.28`, drive-by attivo).
  3. `lup` — **Doppietta** da caccia; la porta solo Vincenzo, si compra dallo Zio (`dmg: 20×5` pallini, `range: 7.8`, `cd: 0.85`, letale nei cortili).
  4. `mitra` — **Mitra** (`dmg: 16`, `range: 12`, `cd: 0.11`, drive-by attivo).
* **Mira:** mouse 360° su piano `y=0` su PC (`Raycaster`), auto-lock sul nemico ostile più vicino entro cono/LOS su touch (`#bFire`, `#bWep`).
* **Feedback & IA:** pool fisso di `48` proiettili, singolo `PointLight` riciclato per muzzle flash, screen-shake, NPC con stati `idle / alert / combat / flee` e Line-of-Sight su griglia.

---

## 6. Colonna Sonora Gangsta/Dark Anni '70–'80 & Satira

* **5 tracce Web Audio originali** (zero musichette allegre, neutralizzano `TRK` di `atto3.html` rispettando `musicOn` e `SET.mv`):
  1. `poliziottesco74` (114 BPM, funk-noir in Dm) — giorno in Centro.
  2. `ferro78` (92 BPM, beat pesante in Cm) — Rancitelli, San Donato, Zanni.
  3. `asse84` (118 BPM, dark synthwave anni '80 in Am) — guida notturna / Asse Attrezzato.
  4. `questura` (138 BPM, tensione in Fm Frigio) — Wanted `>= 3` o sparatoria attiva.
  5. `londraNoir` (84 BPM, noir piovoso in Em) — notte fonda / Soho.
* **Eventi d'epoca & satira:**
  * **Notte dei Mondiali 1982 (11 luglio):** caroselli di clacson, euforia in centro, calore della polizia ridotto del `-50%`.
  * **Domenica di Austerity:** targhe alterne (`pari` / `dispari`) sui ponti del fiume Pescara; risolvibile passando ai garage *Targa & Vernice* o rubando un'Ambulanza.
  * **Radio Pescara Cronaca Nera:** bollettini surreali su gettoni SIP, Totocalcio di San Donato, lavori eterni del viadotto e televendite notturne.

---

## 7. Zone-Colpo Compatte (Roma · Milano · Londra)

Per non appesantire la mappa principale con città intere, ogni trasferta fuori Pescara carica **un solo isolato 3D ultraleggero (\~28×28 o 32×28)** in una `THREE.Scene` separata (con `dispose()` pulito all'uscita):

* **Roma (`casello_roma` -> A25):** *Autorimessa Tiburtina* — piazzale recintato, caveau ricettatore (`45.000.000 L.`), fuga su `alfetta`.
* **Milano (`aeroporto`):** *Quadrilatero Blindato* — galleria in marmo scuro, colonne, studio del notaio (`65.000.000 L.`), fuga su `mercedes`.
* **Londra (`aeroporto`):** *Soho Backroom* — vicolo bagnato con pioggia particellare e nebbia fitta (`80.000.000 L.`), fuga su `bmw320`.

---

## 8. Cronologia & Arco Narrativo (1982–1991)

1. **Atto I · "Italia Campione" (Luglio 1982, Zanni & San Donato):** copertura dei caroselli per la finale di Spagna '82, primo colpo di periferia e fuga verso l'Autosilo di Zanni.
2. **Atto II · "Il Ferro di Cavallo" (1984, Rancitelli):** ingresso nella batteria di Via Tavo, sparatorie nella corte interna a U, taglio in Vespa PX 125.
3. **Atto III · "Soldi di Velluto" (1986, Centro, Ospedale & Roma):** recupero all'Ospedale Santo Spirito a ovest della stazione, riciclaggio alla bisca e prima trasferta sull'Asse Attrezzato verso Roma.
4. **Atto IV · "Il Viadotto" (1988, La Spaccatura):** scatta il cambio urbanistico (`aggiorna1988()`), spariscono i passaggi a livello a raso e si aprono i colpi a Milano e Londra.
   * *Fatto:* sette missioni (il getto, la gara, Tonino, tre bugie, Milano, Londra, la finale). Il Saraceno è quello che telefonava alla Finanza: ogni società aveva il nome di un altro. Restano per l'Atto V: chi ha la cartella (`nastro`), che fine ha fatto lui (`sar88`), se Tonino è stato coperto (`tonino88`), dove sono gli ottanta milioni (`londra`).
5. **Atto V · "L'Ultimo Semaforo" (1991, Resa dei Conti):** assedio sui ponti del Pescara in *Codice Rosso* con 3 finali basati sul Rispetto di quartiere (*Re della Costa*, *Patto di Sangue*, *Fuga dal Molo*).
   * *Fatto:* si apre con l'evasione dal carcere di San Donato, la notte dei fuochi di Sant'Andrea (28 luglio 1991), con Cesidio, ventidue anni, compagno di cella. Personaggi e fatti inventati; dell'evasione vera del gennaio 1985 resta solo un accenno senza nomi.

---

## 9. Aggiornamenti decisi in corso d'opera

* È un gioco a sé: non una patch di `atto3.html`. Dino Volante compare solo come bersaglio dell'Atto I.
* L'arma `lup` si chiama **Doppietta**: "lupara" è siciliano e i banditi pescaresi girano con pistola e mitra.
* Sul telefono si gioca solo in orizzontale.
* La sopraelevata dell'Asse Attrezzato c'è già nel 1982.
* Nuovo personaggio per gli Atti II-V: vedi `personaggio-gettone.md`.

### Polizia: la regola dei testimoni
* Rubare un'auto parcheggiata non attira nessuno, a meno che una pattuglia lo veda da vicino. Le auto rubate in corsa si sommano: alla terza di fila scatta il primo lampeggiante.
* Nel traffico gira ogni tanto una Pantera di pattuglia. Durante la finale no: sono tutti davanti al televisore.
* Dal primo lampeggiante all'arrivo della prima volante passano almeno 5 secondi.
* La caccia cresce con la storia: massimo 1 lampeggiante fino all'Alfetta di Walter, 2 dopo la rapina, tutti e 5 a città libera.

### Atto I, missione 2
L'auto per il colpo in casa di Dino Volante non è più di Vincenzo: è l'Alfetta blu di Walter, rappresentante di gioielli, parcheggiata fuori dal Bar Astoria. Vincenzo esce con la doppietta quando gli rubi la Spider.

### Traffico
Corsie di destra, strade strette a senso unico, curve ad arco, precedenza agli incroci. Codice in `src/45_traffico.js`.

### Ostacoli credibili
Niente sgherri armati senza motivo. Falegnameria: c'è solo Vincenzo, che sente se corri. Bar Astoria: Walter gira armato per i gioielli, gli amici no. Casa Volante: vuota, con un custode disarmato che corre al telefono. Le armi vere arrivano con San Donato e con la polizia.

### La fuga (Atto I, dopo il colpo)
Due tempi. Primo: fischio finale, la città è piena di caroselli e bisogna arrivare alla rampa dell'Asse; col clacson le auto accostano e lasciano un varco. Secondo: inseguimento in 3D dietro l'auto verso Chieti: `src/55_fuga.js`. Turbo che surriscalda, volanti da stringere contro il guardrail, due posti di blocco. È riutilizzabile negli atti successivi: `fuga(modello, colore)`.

### Missione fallita
Se l'auto brucia o ti prendono con la refurtiva a bordo, la refurtiva è persa: il gioco lo dice e fa ripartire da un punto preciso, con soldi e armi di quel momento. Mai far rubare due volte la stessa cosa come se niente fosse.

### Polizia a piedi
Se sei a piedi la volante inchioda, scendono in due, corrono (più piano di te se corri) e girano gli angoli. Se risali in auto tornano alla volante.

### Asse Attrezzato
Sopraelevata del 1978, quindi nel 1982 c'è. Dalla rampa segue la riva sud in quota ed esce dal bordo ovest della mappa, verso Chieti. È disegnata in arancione sulle mappe.

### Dopo la fuga
Si rientra dal confine sud-ovest (Rancitelli), non dalla rampa. Sulla Tiburtina quelli di San Donato hanno messo due auto di traverso: si sfonda, si spara o si gira al largo. Se ne restano in piedi più di uno, due ti aspettano al porto.

### Il treno
Passa sulla linea a raso ogni 30-60 secondi, nei due sensi. Sbarre, campanella, traffico fermo. Chi sta sui binari non ne esce bene.

### Il Baretto e Natasha
In Pineta, da Dino Volante. Natasha è maggiorenne, sa tutto di tutti e lo vende: chiacchiere, Negroni (salute), alibi (spegne la caccia se non hai agenti vicini), una dritta per notte, un giro in macchina fino ai Bagni Albatro. Ha il quaderno di Lulù, quella della locanda della stazione. Codice in `src/62_baretto.js`.

### Città libera
I caroselli finiscono a notte fonda. Poi le notti si susseguono (alle 5 si salta alla sera dopo) e tornano le pattuglie.

### Piazza Salotto
Due palme sul lato sud.

### Regole per ogni missione nuova
Luogo, bersaglio e mezzo diversi dalla missione prima. Quartiere controllato sulla mappa prima di scrivere i dialoghi. Scontri armati solo in periferia, in posti chiusi o con la polizia a caccia alta. Il dialogo dice perché si va lì e chi c'è.

### Guida e tolleranza
Le strade sono strette, quindi il traffico contro il giocatore è di cartone: pesa poco, ha sagome più piccole, si scansa se spingi e dopo mezzo secondo ti lascia passare. I muri usano una sagoma più stretta. Con la sirena accesa (ambulanza, volanti) chi è davanti accosta. I passanti si buttano di lato.
Un incidente non è un delitto: il primo davanti a una pattuglia dà un avviso, il secondo in mezzo minuto un lampeggiante.
Ingorghi e incidenti restano finché li vedi; si puliscono da soli quando non sono inquadrati né stanno per esserlo (`fuoriVista`), prima se sei sull'altra sponda del fiume. Vale in tutti gli atti.
Se il muso resta contro uno spigolo, dopo mezzo secondo l'auto ci scivola attorno (`aggira`).

### Casa
Casa tua è a Zanni (36,33), due passi dal Bar Sport. Il giorno cambia solo dormendo lì: all'alba, se sei in giro, resti sveglio.

### Fiume e ponti
Il Pescara scorre incassato, quasi tre metri sotto la strada: muri di sponda in pietra, ponti con soletta e piloni, barche in basso accanto alla banchina. L'acqua all'altezza della strada vorrebbe dire alluvione.

### Poste e banca
Le Poste stanno su Corso Vittorio Emanuele, la Banca del Litorale (nome inventato) a due isolati. In città libera, di notte, si forza la porta: più resti dentro più la borsa si riempie, ma dopo qualche secondo suona l'allarme e le volanti aumentano. I soldi diventano tuoi solo quando nessuno ti cerca più. Niente guardie armate dentro: il rischio è il tempo.

### Scena iniziale
La sera della finale, poi un passo indietro di tre giorni: due col passamontagna escono dalle Poste, la Giulia scappa sul lungomare con la Pantera dietro, e la sera finisce nel canale. Poi Rancitelli, il Saraceno, e si gioca.

### Come si spegne la caccia
Quattro modi: sparire dalla vista delle volanti, cambiare auto dove nessuno vede (un lampeggiante in meno), Targa & Vernice, l'alibi di Natasha. Con la borsa di un colpo casa tua e Targa & Vernice fanno da rifugio: i soldi diventano tuoi lì, anche a caccia aperta.

### Atto II, chi ha parlato
San Donato si prende la corte alle undici, quando cambia il palo. L'ora gliela passa Nando, il ragioniere del Saraceno, con le dediche a Radio Libera: ha debiti alla bisca del lungofiume e San Donato li ha comprati. Il Saraceno invece è convinto che sia stato Gettone. Il giocatore sa la verità e sceglie se dirla: Nando, nessuno, o Gettone. Il gioco non dà punti e non commenta. All'alba la corte è del Ponte e la fila c'è ancora: ha cambiato portone.
Zi' Rocco è il capo di San Donato. Loredana è la voce di Radio Libera. Tutti inventati.

### Il cavallo al balcone
Nella scena iniziale, la sera della finale, c'è un cavallo affacciato a un balcone del Ferro di Cavallo. Nessuno ci fa caso. Due anni dopo Gettone racconta che una ha giurato di averlo visto. Lo dice una volta sola e non se ne parla più.

### Perché il cortile va difeso
Lo racconta il Saraceno in un filmato prima dello scontro: un solo ingresso, le volanti si vedono dai balconi, le auto non entrano, e per questo si spaccia lì. Chi tiene il cortile prende i soldi del quartiere. Qui il giocatore scopre che il pacco dello stadio non era zucchero, e può dire che in quella fila c'era Gettone.
Quelli del Ponte hanno la camicia chiara, quelli di San Donato la maglia verde.

### Il quadernetto nero
Il Saraceno scrive una riga su di te alla spartizione dell'Ottantadue e lo riapre a ogni atto: prima è un conto, poi rispetto, poi paura. Alla fine dell'Atto IV passa a te, con l'ultima riga lasciata a metà. Codice in `src/62b_saraceno.js`.

### Eriberto e Marisa
Eriberto è il padrone dei Bagni Albatro: conta i salti del fiume sul muro della cabina numero sette e tiene una Guzzi V7 Sport del 1971 sotto un telo. La regala nel 1991, quando compie vent'anni. Marisa sta in fondo alla pineta di notte, con una sedia pieghevole e un thermos: ex sarta, giudica gli uomini dagli ammortizzatori.
