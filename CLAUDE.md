# Pescara Crime: regole di lavoro

Gioco di Nicola. Leggere prima `docs/bibbia.md` (la sezione 9 e "Polizia" prevalgono sul resto) e `docs/tabella-di-marcia.md`.

## Costruire e provare
- `python3 build.py` unisce tutto in `index.html` (un file solo, offline) e in `out/pescara-crime.html`. Non modificare `index.html` a mano.
- Se cambia la mappa: `node mappa.js`, poi `python3 build.py`.
- Il gioco sta in `src/`. I file di `atto3/` sono il motore di Dino Volante HD: non si toccano, si correggono con le sostituzioni in `PATCH` dentro `build.py`.
- Prove (Playwright e Chrome), dalla cartella principale, dopo aver costruito:
  - `test/t_flow2.py` Atto I dall'inizio alla fine
  - `test/t_incastri.py` nessuna auto bloccata (deve dare `tot: 0`)
  - `test/t_corsie.py` traffico in corsia, senza diagonali né giri sul posto
  - `test/t_colpi.py` falegnameria e casa Volante
  - `test/t_fuga.py` inseguimento 3D guidato da solo fino in fondo · `test/t_fallita.py` missione fallita · `test/t_agenti.py` poliziotti a piedi
  - `test/t_caroselli.py` da Casa Volante alla rampa dell'Asse tra i caroselli
  - `test/t_treno.py` treno e passaggi a livello · `test/t_negozi.py` insegne azzurre e tasto con l'auto davanti
  - `test/t_atto2.py` Atto II prima parte e Baretto · `test/t_atto2b.py [n5 n6 n7 n8 n9]` seconda parte, pedinamento compreso · `test/t_save2.py` ripresa dall'Atto II · `test/t_freghete.py` tutte le voci del codice segreto
  - `test/t_avvio.py` la schermata di avvio se ne va da sola
  - `test/t_guidatel.py` svolte con la levetta, con e senza aiuto · `test/t_guida.py [levetta|senza]` guidatore distratto in città · `test/t_strettoie.py` passaggi a livello · `test/t_pulizia.py` ingorghi, casa, oggetti · `test/t_grafica.py` menu grafica e FPS
  - `test/t_auto.py` modelli delle auto, costo in disegni
  - `test/t_mobile.py` quattro misure di telefono: ogni pulsante di ogni schermata si raggiunge
  - `test/t_intro.py [film|salto]` scena iniziale, inquadrature e salto · `test/t_rapine.py` colpi alle Poste e in banca
  - Le prove aprono la pagina con `#senzafilm`: la partita nuova parte senza scena iniziale
  - `test/t_cortile.py [file] [partite]` quanto è dura la difesa del cortile per un giocatore da telefono · `test/t_vita.py` voci e suoni della città
  - `test/t_telefono.py` schermate da telefono, furti e polizia
  - `test/t_match.py` gol al minuto esatto
  - `test/t_coll.py`, `t_dmg.py`, `t_save.py`, `t_traffic.py`, `t_rot.py`, `t_audio.py`
  - `test/t_filmati.py` tutti i filmati visti davvero, con la loro musica, e la missione che va avanti dopo. **Le altre prove usano `#senzafilm` e i filmati non li vedono**
- Prima di caricare: almeno `t_flow2`, `t_incastri`, `t_corsie` e, se si toccano filmati o musiche, `t_filmati`.

## Scelte fatte
- Gioco a sé, d'azione alla GTA 2. Grafica all'altezza di Dino Volante HD, mare e fiume compresi.
- Telefono solo in orizzontale. Testi grandi, un messaggio alla volta, niente che copra la strada.
- Cinque lampeggianti, mai stelline. La polizia reagisce a quello che vede.
- **Piazza Salotto**, mai "Piazza della Rinascita": si usano i nomi che usano i pescaresi.
- **Doppietta**, mai "lupara".
- Città del 1982: stazione vecchia e passaggi a livello, niente Ponte del Mare, sopraelevata dell'Asse già in piedi.
- Personaggi, bande e colpi inventati: nessuna persona reale della cronaca.
- Ostacoli credibili: niente guardie armate dove non avrebbero motivo di stare.
- Testi originali: niente versi di canzoni altrui.
- Schermata iniziale noir in bianco e nero col rosso (`vendor/cover.jpg`), senza nominare un atto.
- Il titolo o il nome di un brano non compare **mai**, da nessuna parte del gioco.
- Testi del gioco in italiano.

## Release Windows e Android
Ogni push su `main` che cambia `index.html` o l'app fa partire `.github/workflows/build.yml`: exe (Setup e Portable) e apk finiscono nella Release `v0.1.N`. L'apk è firmato sempre con `build/android/debug.keystore`, così gli aggiornamenti si installano sopra e i salvataggi restano.

## Posti utili
Ogni posto dove si compra o si fa qualcosa ha luce azzurra e cartello (`src/65_insegne.js`). Se c'è un'auto a portata, E/X è dell'auto e il negozio si apre con Z (sul telefono toccando la scritta).

## Codice segreto
FREGHETE, scritto sul titolo, apre l'elenco dei salti (`src/75_freghete.js`). Ogni missione nuova va aggiunta a `PROVE`. In prova il salvataggio non si tocca.

## Auto
`src/20_cars.js`. `makeCar` crea l'auto, `carDetail(g, vicino)` cambia dettaglio: vicino ha 4 ruote vere, targa e vernice con trasparente; lontano le ruote sono fuse in `dark` (nessun disegno in più). `updateCarWheels`, `setCarBrake`, `carHit`, `setCarPaint` sono l'unico modo per muovere ruote, stop e colore: mai clonare i materiali o cambiarli a mano. Targhe nere fino al 1984, bianche dal 1985, numeri da 900.000 in su (mai esistiti a Pescara).

## Telefono
Ogni schermata deve stare in 640x360 e i pulsanti devono restare sempre in vista: se un testo è lungo scorre lui (`.scr`, `touch-action:pan-y`, scritta SCORRI), mai i pulsanti. Le schede di fine atto si fanno con `schedaFine`. I pulsanti dicono cosa fanno in quel momento (`src/72_tocco.js`): mai scrivere "A" o "B" nei testi. La guida dei primi passi (`PASSI`) compare una volta sola.

## Scena iniziale
`src/74_intro.js`, parte a ogni nuova partita. Le inquadrature stanno in `INTRO_SHOTS`; `cast` mette in scena auto e uomini finti, fuori da traffico e missioni, e li toglie allo stacco. Usa la telecamera libera `HDX.dbgCam`. I filmati si saltano solo **tenendo premuto** un secondo, mai con un tocco; la scena iniziale la prima volta non si salta (`localStorage` `pc-intro`). `vivo` sulla lista di inquadrature lascia musica e tasti com'erano (si usa in gara), `tempo` in un'inquadratura cambia il tempo che fa. `introFine` rimette tutto a posto sia alla fine sia al salto: se si aggiunge qualcosa, va tolto lì.

## Acqua, ponti e rive
Le strade stanno a y=0, l'acqua a `HDX.LIVELLO` (−0,75). Il suolo è bucato sulle caselle S e V (`PATCH` di `hd_31_suolo.js`); muri di banchina, solette e pile dei ponti, battigia sotto il mare e pali dei pontili li costruisce `src/08_world_extra.js`. Tutto quello che galleggia, affonda o schizza parte da `HDX.LIVELLO`, mai da 0.

## Colpi alle Poste e in banca
`src/64_rapine.js`: Poste di Corso Vittorio e Banca del Litorale (inventata), solo in città libera. `COLPI` ha importi, velocità e secondi prima dell'allarme. I soldi stanno in `S.borsa`: diventano tuoi se semini le volanti e ti allontani, oppure subito in un rifugio (`RIFUGI`: casa tua se nessuna volante ti vede entrare, Targa & Vernice in auto). Arresto o ospedale la fanno perdere, e il messaggio dice quanto. Un colpo per posto al giorno (`notte()`).

## Allarme
Un lampeggiante si spegne se nessuna volante o agente sta entro **12 caselle** (scelta di Nicola, prima 15) per 6 secondi al primo livello, 4+3,5×livello agli altri; se ne hai una vicina il conto torna indietro (`heatTick` in `src/40_world.js`).

## Guida sul telefono
`levettaFacile` in `src/70_ui.js` (solo con la levetta; da Pausa → Guida si sceglie AIUTATA, LIBERA o VOLANTE, che è `levettaVolante`: destra e sinistra girano, come in GTA 2): la spinta decide la velocità, frena da sola prima delle curve, segue l'asse della strada, evita gli spigoli e, se chiedi di girare prima dell'incrocio, aspetta l'apertura. Passa `agile` e `presa` a `stepCar`; da tastiera restano 1.

## Grafica sul telefono
I tre livelli hanno numeri propri per gli schermi tattili (`PATCH` di `hd_10_core.js`): meno pixel, ombre più piccole, meno lampioni veri, MSAA 2. La risoluzione automatica sul telefono punta a 50 fotogrammi.

## Atto II, seconda parte
`src/63b_atto2.js`: `n5` il cortile (nei testi del gioco si dice sempre "cortile", non "corte"), `n6` la dedica (tre cabine, indizi dalla radio), `n7` il pedinamento, `n8` il nome, `n9` la cassa e i ponti chiusi, poi `finaleA2`. Scelte salvate in `S.flags`: `difeso`, `corteCivili`, `quaderno`, `nome` (nando, nessuno, gettone), `cesto`, `telefonata`, `gettoni`: servono agli atti dopo.
`autista(modello, colore, x, z, arrivoX, arrivoZ, velocità)` mette in strada un'auto che va da un punto all'altro rispettando corsie e incroci (`v.rot`, `rotteVerso`). `fiuta:true` su un nemico gli fa girare gli angoli per cercarti. `HDX.ferro(anno)` cambia il Ferro di Cavallo: cantiere nel 1982, panni stesi e balconi dal 1984.

`n9` (Bar Totocalcio): il cortile del bar si apre solo a ovest, su x=38. Nemici contati solo se davvero davanti al bar; `S.flags.n9borsa` è un punto di ripresa; `HEATCAP.n9` scende a ogni tentativo; la 131 della banda porta via le volanti (`M.div`). Prove: `test/t_bar.py [volte]`, `test/t_film.py FILM_CASSA` (fotogrammi in /tmp).

Scontri con alleati: `amico()` (cerchio azzurro, i colpi del giocatore non lo toccano) e `nemA2()` (cerchio rosso). Chi cade in `SCONTRI` si rialza lì, senza ospedale. La difesa del cortile è a ondate (`ONDATE`, `TIPI`: pistola, corridore, doppietta, mitra; da arco, scale o auto) e i nostri muoiono davvero: hanno un nome (`delPonte`), finiscono in `S.flags.n5morti` e il Saraceno li nomina alla fine; dalla terza ondata almeno uno cade sempre. Solo nella difesa del cortile, dalla seconda caduta (`S.flags.koA2`), diventa più facile finché non la si supera.

## Atto III
`src/67_atto3.js`, filmati in `src/74b_film3.js`, luoghi in `src/08b_atto3.js` e in fondo a `mappa.js`. Missioni: `v1` corridoio (scelta su Gettone, `S.flags.gett86`: debito, comunita, via), `v2` i Colli, `v3` quattro tavoli, `v3b` il giro della Finanza, `v4` la valigia all'aeroporto, `v5` Roma (si scassina tenendo premuto FUOCO finché la TV urla: `M.noFuoco`), `v6` la firma (`S.flags.firma`: tu, no, nando), `v6b` registro e fuga sul lungomare (`fuga(auto, colore, {mare:true, motto})`), `v7` finale. `S.flags.soffiata`: qualcuno del Circolo telefona alla Finanza, si scopre nell'Atto IV. Prova: `test/t_atto3.py [v1 v2 ...]`, `test/t_fuga.py mare`.
`S.atto` 1, 2, 3 e `ANNI` danno l'anno; `S.flags.a3ph` è la missione da riprendere, `A3BACK` da dove si riparte.
La mappa è più alta della città: fino a `HP` è Pescara, sotto ci sono la pista e, dietro il bosco, un pezzo di Roma (`z > HP+8`). `HDX.BLOCCHI` sono recinzioni e pilastri: si vedono e non si attraversano. La mappa grande mostra una zona sola.
Interni: piccoli set a mezz'aria (`SET3`), solo per la durata dell'inquadratura. Mai aggiungere luci vere: rallentano tutto.
`trattorino` è `fuori:true`: non entra nella collezione né nel traffico.

## Atto IV
`src/67b_atto4.js`, filmati in `src/74c_film4.js`, luoghi in `src/08c_atto4.js` e in fondo a `mappa.js` (x 4–46 Milano, x 74–116 Londra, sotto Roma). Missioni: `w1` il getto, `w2` la gara (`S.flags.gara`: vinta, persa), `w3` Tonino (`tonino88`: coperto, solo; due versioni secondo `gett86`), `w4` tre bugie, `w4b` e `fugaVia` il viadotto (`fuga(auto, colore, {via:true})`), `w5` Milano (`cartella`), `w6` Londra (`londra`: presi, conto), `w7` la finale (`nastro`: ragazzi, maresciallo, faccia; `sar88`: partito, preso, consegnato). A telefonare alla Finanza è il Saraceno. Il perché sta nei filmati: `filmCartella` (dal notaio), `FILM_PARTENZA` (prima di Londra), `filmTaxi` (chi manda i due taxi). A Londra (`w6`, `M.f===3`) i taxi si seminano davvero, hanno cerchio e punta rossi (`segnoCaccia`) e nel traffico non ci sono altri taxi: auto colorate e autobus rossi (`busrosso`, `fuori:true`).
La città ha tre fasi, `HDX.viadotto(0|1|2)`: le decide `mondo88()` a ogni passo da `S.atto` e `S.flags.viad88`, insieme a griglia, treni (`TRENO.fase`) e tempo che fa (`HDX.meteo`: nebbia a Milano, pioggia a Londra). Mai chiamarle altrove. Nel cantiere (fase 1) la vecchia linea a terra c'è ancora, ferma; in fase 2 `HDX.binariVia` ridipinge il suolo senza rotaie (`test/t_binari.py`). Le due case demolite stanno in `demZone` (`build.py`).
Intorno a Milano e Londra ci sono case fitte, mai prati: le mette `src/06b_fuorisede.js`, anche oltre il bordo della mappa. A Londra i passanti parlano inglese (`VOCILONDRA`), a Milano da milanesi (`VOCIMILANO`). A Londra `LANE` tiene la sinistra. La betoniera e il taxi sono `fuori:true`.
`src/47_piloti.js`: `pilota('corre'|'caccia'|'fugge')` mossi da `pilotiTick` dentro la missione, mai da `vehiclesTick`; la gara sta in `src/47b_gara.js`; `ronda`/`rondaTick` guardie con la torcia. Le corse libere sono `garaLibera` (dove finisce il lungomare, dalle 21, dopo `w2`).
Prove: `test/t_atto4.py [w1 ... w7 via gara]`, `test/t_fuga.py via`, `test/t_film.py FILM_VIADOTTO|FILM_TRENO|FILM_MILANO|FILM_LONDRA|FILM_FINE4`.

## La gara clandestina
`src/06c_pista.js` (percorso), `src/47b_gara.js` e `src/47c_cruscotto.js`. Idea di Nicola, alla Need for Speed: tre giri in città (290 caselle a giro, rettilinei fino a 95), i Colli, arrivo al Bar Totocalcio. Si corre nella città vera con la visuale da dietro (`GARA.vista`, tasto V o pulsante VISTA; usa `HDX.dbgCam` e `HDX.fovCam`).
La strada in gara è larga il doppio e la città non cambia: `NASTRO` copre i marciapiedi di asfalto, lampioni e cordoli del percorso stanno in mesh a parte (tipi che finiscono con G e H, `HDX.garaM`), le auto sono in scala `SCALAG` (anche negli urti: `fits` e `collideCars`). In gara niente passanti, niente oggetti da raccogliere e niente alberi a meno di 5 caselle dal percorso (`GP.alberi`, `GP.natura`). Per cambiare tracciato si tocca solo `HDX.GP`, poi `GARA.dev` e gli indici di `garaTick`.
Il salto è una sorpresa: all'ultimo giro la Questura chiude il ponte (`BLOCCO`, filmato `FILM_BLOCCO` solo la prima volta) e resta la rampa. Prima di quel momento nessun testo, cartello o voce parla di salto o di velocità minima.
`TRANS` sono le transenne sulle traverse (fermano chi corre, non la polizia), `SEGNI` cartelli di curva e traguardo, `CRUSC` contagiri e classifica (`body.gara`). In gara niente traffico e la macchina non va a fuoco; la scia (`v.scia`) dà slancio; le volanti restano di là dal fiume (`garaOltre`). Difficoltà: elastico in `corridoreTick` e forze in `RIVALI`, `S.flags.garaKo` la abbassa a ogni sconfitta. Prima di toccarla: `test/t_gara.py 6 bravo medio [--ko]` (il bravo deve vincere quasi sempre, il medio 1 volta su 2) e `test/t_garafine.py`.

## Fuga sul viadotto
`{via:true}` in `55_fuga.js` è una ferrovia, mai una strada: viadotto fino al metro 1500, scalo merci fino al 2600 (`scalo(s)`), poi campagna. Gli ostacoli sono vagoni fermi (`fisso:true`), il treno di prova passa a u=-10,3. In città il treno (`46_treno.js`) in fase 2 passa ogni 30-45 secondi, tetto chiaro e arancione, segnato in arancione sulla minimappa.

## La corsa dei calessi
`src/56_calesse.js`: Carminuccio sta davanti al Bar Sport nell'Atto I (`S.flags.calesse1`, `calRiso` se gli ridi in faccia), in Via Tavo dal II; di notte, nell'Atto IV, propone la corsa sull'Asse Attrezzato col cavallo Ascensore, quello del balcone del Ferro di Cavallo. Si definisce «un Pigro»: è una battuta su di sé, si fa portare; mai farne una caricatura di un gruppo di persone. Nell'alba dell'Atto V invece niente battute sulla pigrizia: resta solo il nome. Ai cavalli non succede mai niente, si rompe il calesse. La corsa è `fuga('calesse', colore, {calesse:true})` (`CAL` in `55_fuga.js`), avversari `kind:'riv'`. Prova: `test/t_calessi.py [0|1]`.

## Il quadernetto del Saraceno
`src/62b_saraceno.js`: tutto quello che lui ricorda di te. `fiducia()` (da -3 a 3) si ricava dalle scelte già in `S.flags` (spartizione dell'Atto I, nome, firma, troppi arresti) e non si mostra mai. Cambia le parole, il pacco di `n1` (3, 4 o 5 milioni), il giubbotto prima del cortile, la parte di Roma (9–17 milioni), i 20 milioni di Milano (15 se hai coperto Tonino). Con la firma sei presidente: busta di L. 800.000 al giorno (`bustaCircolo`), ma le volanti ci mettono di più a scordarti (`oblio`). `viaTavo` e `gettoneSuo` tornano in `w3`, Tonino coperto aiuta in `w7`, dove il quadernetto passa a te. Una scelta nuova va letta almeno una volta in un atto dopo. Le frasi non dicono mai se hai fatto bene. Prova: `test/t_saraceno.py` (tutte le combinazioni).

## Marisa e la Guzzi di Eriberto
`src/68c_marisa.js`: slargo in fondo alla pineta (`slargo` in `mappa.js`), solo dalle 21 alle 6 e dall'Atto III. Adulta, si sale solo in macchina (no moto, scoperte, volanti, ambulanze). La macchina si muove sulle sospensioni (`v.balla`, `ballaTick`), poi stacco a nero: mai altro.
`src/68d_eriberto.js`: Eriberto ai Bagni Albatro dalle 7 a mezzanotte conta i salti del fiume. Con `S.salti>=3` e `S.saltoRec>180`, dall'Atto V aspetta sotto casa con la Moto Guzzi V7 Sport telaio rosso (1971, `v7sport`, `fuori:true`). `S.flags.guzzi`: la moto torna sempre sotto casa se si distrugge, o quando si dorme (`guzziCasa`), mai davanti agli occhi. L'Atto V deve solo mettere `S.atto=5`: il regalo parte da solo (`donoTick`). Da fermi, sopra i 180 sulla rampa ci arrivano solo Ferrari e Countach. Prova: `test/t_pineta.py`.

## Impegni: città libera tra le missioni
`src/68b_impegni.js`. Le missioni non si concatenano: a fine lavoro si chiama `impegno(id)`, che lascia in città libera con `S.next=id`. Il lavoro parte solo a piedi sul cerchio giallo, dopo «Comincia». In alto si legge «Quando vuoi: ...», senza freccia (`OBJ.soft`). Ogni missione nuova che comincia dopo una pausa va in `IMP` (e in `LASCIA` se si può abbandonare dalla pausa). Restano attaccati solo i pezzi della stessa azione (colpo e fuga, tavoli e furgone, Roma e ritorno).
`giorno(n)` e `nuovoGiorno(n)` spostano la data: mai toccare `S.day` a mano, o schedine e colpi notturni si sfasano. Prova: `test/t_impegni.py [id ...]`.

## Salto del fiume
`src/48_rampa.js`: accanto al ponte del parco (largo quattro corsie, come il viale) c'è una rampa. Sopra i 55 km/h di tachimetro il volo è una parabola calcolata alla partenza, che passa sopra l'Asse e finisce a z 149; sotto, l'auto cade in acqua e si va in ospedale. Durante il volo `v.volo` toglie l'auto a guida e urti. Un solo cartello di legno: «ATTENZIONE PERICOLO, ASSOLUTAMENTE VIETATO SALTARE» (voluto da Nicola, senza velocità). Scritta del salto riuscito: NGULO DA PAZZI (voluta da Nicola). La rincorsa sta in `mappa.js` (`rincorsa`). Prova: `test/t_salto.py`.

## Velocità vere
`KMH` in `20_cars.js` ha la velocità massima reale di ogni modello: la usano il tachimetro (`kmhDi`) e gli inseguimenti 3D (`CR`), dove la spinta vale 8,6 m/s in più e sulle auto in `TURBO` arriva in ritardo. Un modello nuovo va aggiunto anche lì e in `TROMBE` (note del clacson). Prova: `test/t_velocita.py`.

## Orologio
In città libera un secondo vale un minuto (24 minuti a giornata) e il tempo non si ferma mai: alba 5:36, tramonto 20:45, la data cambia alle 6 (`passaTempo`, in `60_missions.js`: usare questa per far passare il tempo, mai `S.clock+=`). Fanno eccezione la sera della finale (ferma alle 21:44 finché non si prende l'Alfetta) e i lavori, dove l'orologio va a metà. I lavori hanno la loro ora: `sera:1` o `giorno:1` in `IMP`, e `oraGiusta` aspetta da sola. Circolo, Lulù e Via Tavo dalle 21 alle 6; Poste 8–14 e banca 8:30–13:30 si rapinano armati, di notte si forza la porta, nel resto del giorno no. Prova: `test/t_giorno.py`.

## Aeroporto
`src/67a_aeroporto.js`: aerei fermi, volo di linea che arriva e riparte tra le 6 e le 23:30, due operai. Niente passanti da `zonaVolo`. Durante `v4` sparisce tutto e resta l'aereo della missione. `fondiAereo` unisce le parti in un disegno solo: usarla per ogni aereo nuovo.

## Lungofiume
Il tracciato delle due rive sta in `LF` dentro `mappa.js`: due corsie intere, cambi di riga graduali. Le ringhiere seguono la riva da sole (`07_world_base.js`). Prova: `test/t_lungofiume.py`.

## Vizi, scelte e tavoli da gioco
`src/68_vizi.js` (solo in città libera, stato in `S.vizi`): bar (Bar Corso, Astoria, Bar Sport) con alcol che si sente su passo, mira, sterzo e vista (`CORPO`); oltre 6 ci si sveglia altrove. La donna della stazione (Wanda nel 1982, poi Lulù): adulta, stacco a nero, mai esplicito. Via Tavo dal 1984: per scelta di Nicola le prime due volte la droga aiuta (`su`), dalla terza no (`giu`, `voglia`); si smette con tre notti a casa o tre giorni ai Colli. Mai nomi, dosi, preparazioni o scene d'uso. Ricevitoria di fronte allo stadio: schedina a 13 e scommessa sull'amichevole, risultati il giorno dopo o a fine partita. Amichevole allo stadio: solo racconto, nessun premio, giocatori inventati.
`src/69_azzardo.js`: scopa e sette e mezzo con Peppone (il secondo si sblocca battendolo a scopa), punto e banco e roulette al Circolo. Vengono da Dino Volante. A sette e mezzo il banco decide con `bancoTira`: con 7 sta sempre, a meno che tu abbia dichiarato sette e mezzo. `GIOCO` riceve i tasti e la città resta ferma; ogni tavolo deve stare in 640x360. Il gioco non commenta mai le scelte.
Prove: `test/t_vizi.py`, `test/t_azzardo.py`, `test/t_film.py FILM_PARTITA`.

## Filmati di storia
`filmato(inquadrature, musica)` in `src/74_intro.js` usa il motore della scena iniziale. Ogni inquadratura può avere `voce` e `chi` (sottotitolo), `ora`, `cast`, `fermo`. Quando una missione chiede qualcosa di importante, il perché si racconta così, non in due righe.
Nei set a mezz'aria le pose non si animano: vanno date subito, con `siedi` per chi sta seduto. I volti sono nella `PATCH` di `hd_20_models.js`. Dopo ogni filmato nuovo: `test/t_filmsicuri.py` (nessuna auto o persona su acqua o palazzi).

## Atmosfera
`src/66_vita.js`: suoni d'ambiente per zona (mare, città, cani, motorini, finestre; niente grilli, Nicola non li vuole), `VOCI` dei passanti secondo quartiere e situazione (partita, festa, rapina, pistola in mano, volanti) e `fumetto(chi, testo)`. I testi dei dialoghi devono dire chi, dove e cosa fare: niente frasi da indovinare.

## Garage, Countach, persone con cui parlare
`src/65b_garage.js`: dall'Atto III, accanto all'Autosilo Zanni, si riprende una macchina qualunque della collezione tranne volanti e ambulanze (la Guzzi se Eriberto l'ha data). Una fuori alla volta, colore ricordato in `S.colori`. La Countach è una sola: di notte davanti al Circolo Lungofiume, dall'Atto II; rubata, torna la notte dopo. Il ricettatore, alla voce Collezione, dice dove trovare i modelli che mancano (`DOVE`): un modello nuovo va messo da qualche parte e aggiunto lì.
`src/68e_persone.js`: chi si può fermare a parlare in città libera ha un'**aura azzurra**, uguale per tutti, senza cartelli né altri colori (scelta di Nicola), e un punto azzurro sulla mappa. Un personaggio nuovo va in `CHI`.
Prova: `test/t_garage.py`.

## Comandi prima del via
`src/47d_tasti.js`: nella gara, nelle fughe in 3D e nei calessi, quattro secondi di tasti in trasparenza (`TASTI.su('gara'|'fuga'|'calesse')`), poi 3, 2, 1. Una corsa nuova deve passare di lì.

## Atto V
`src/67c_atto5.js`, filmati in `src/74d_film5.js`. Una notte di luglio (`x0`, `x0b`: l'evasione, vedi sotto) e una d'agosto, 7-8 agosto 1991. Fasi: `x1` la cabina (chi chiama lo decide `chi5()`: gettone se `tonino88` coperto, nessuno se `gett86` via, altrimenti la madre; resta in `S.flags.cab5`), `x2` cinque ponti che si chiudono (`PONTI5`, tempo in `x2`, 15 secondi in più a ogni tentativo), `x3` il semaforo rosso (`SEM5`) e la scelta `S.flags.strada`, poi `xr` Bar Sport a ondate (`ONDE5`, `koXr` la ammorbidisce), `xp` Questura inseguiti dai propri, `xm` lungomare e gozzo di Eriberto. `fine5(k)` segna `S.flags.finali`; dopo ogni finale si può tornare al semaforo (`torna5`). In `NOTTE5` niente traffico né passanti. Tre finali per tre telefonate: nove chiusure.
Prove: `test/t_atto5.py [x1 x2 x3 xr xp xm]`, `test/t_barsport.py [file] [volte]`, `test/t_film.py FILM_RE gettone|madre|nessuno`.

**Fotografia scura** (scelta di Nicola): solo nell'Atto V, piena nei filmati e al 70% in gioco (`HDX.scuroT`, in fondo a `67c`). Sta nello shader finale (`uNoir`, `uCaldo` in `PATCH` di `hd_40_resa`): neri pieni, colori spenti, di notte restano accesi rossi e lampioni, di giorno e all'alba quasi niente. Se un'inquadratura è troppo buia le si dà `luce:n`, non si tocca lo shader. Dopo ogni modifica guardare anche il cortile del carcere da telefono: guardie e fari devono leggersi.

**Luce delle albe**: i riflessi del sole sul mare hanno un tetto (`PATCH` di `hd_31_suolo`), sennò l'alone li allarga su mezza città e la luce trema. Vicino alla cabina non ci sono parcheggi, e `senzaAuto(C, x, z, r)` nasconde le macchine rimaste solo per l'inquadratura. Prova: `test/t_albe.py`.

**L'alba di Carminuccio** (idea di Nicola): `src/67e_carica.js`. Terza ondata di `xr`: Zi' Rocco, poi altri sette (`TANTI5`), poi il sole e i Pigri: dodici, metà in sella (`SELLA`) e metà sulla biga, tutti con la pistola. Epica da cavaliere bianco e vecchio western, ma solo nella messa in scena: **nessun cappello western** (coppole, per tutti: `PATCH` di `hd_20_models`), nessun orario, nessuna battuta o nome di altri film. **Nei dialoghi nessun riferimento alla pigrizia**, solo il nome; alla fine il favore suona anche come una minaccia («Per ora»). «Meeeeeh» è il suo intercalare, solo nel dialogo dopo il filmato. `S.flags.favorePigri`: quale favore non si sa.
La musica è `vendor/musica/cavalli.mp3` (di Nicola), sta fuori da `ORD` del giradischi e parte solo con `JUKE.daCapo`: sempre dal primo secondo, perché comincia col nitrito, e si sente **tutta**. `FILM_CARICA` copre i secondi 0–69,6, poi si combatte con la musica sotto, poi `filmParata(secondo)` arriva all'ultima nota (132,3). Le inquadrature hanno `al` (secondo della canzone) e seguono l'orologio del brano (`shots.brano`, `introTick`): se si cambia una durata, `al` successivo = `al`+`dur`. La prima volta non si salta (`obbligo`).
Il sole di scena è `sole5`+`dietro`+`inq`: sposta anche il disco del cielo (`HDX.soleV`). La duna (`DUNA`) esiste solo durante le sue inquadrature. Telecamere sul lungomare: mai a x < 116,5 (palazzi) e dalla duna usare `DCAM` (niente lampioni davanti). In gioco entrano in cinque: travolgono e sparano (`aiuta`), mai a Zi' Rocco.
`test/t_cavalli.py` controlla che la musica parta da zero, tenga il passo e arrivi in fondo. `test/ciak.py provino [n,n]` fotografa le inquadrature; `test/ciak.py gira DA A FPS CARTELLA` le gira una per una a tempo finto, per farne un video.
Il Bar Sport sta in una strada chiusa a ovest e il bar sporge sulla corsia nord (x 17-21, z 33-34): i nemici arrivano solo dall'incrocio (x 28) o da oltre, e `autista` non può entrare nel tratto chiuso. Prove: `test/t_carica.py [ride|corso|solo]`, `test/t_barsport.py` (deve dire `nemiciDaOvest: False`).

## Il carcere di San Donato e l'evasione
`src/08d_carcere.js` (luogo, dall'Atto I: x 3-18, z 199-218, muri in `BLOCCHI`) e `src/67d_evasione.js` (missione). `HDX.CAR` ha tetto (si toglie quando si gioca in cella), ponteggio (solo Atto V), grata, cancello e fari; lo stato lo tiene solo `EVA`, e `EVA.mondo` richiude tutto quando non si è in `x0`.
`atto5Inizio` porta in cella (28 luglio 1991, Sant'Andrea, `giorno(-10)`), `atto5Cabina` porta a `x1` dieci giorni dopo. `x0`: sbarra, cortile, rete, ponteggio (`S.flags.x0p` punto di ripresa, `koX0` tentativi: dal terzo è più facile). Regola unica: con i fuochi (`M.su`) nessuno vede e nessuno sente. Le armi si lasciano (`EVA.togli`) e tornano fuori (`EVA.rendi`). `x0b`: volanti dietro fino allo slargo della pineta.
`S.flags.cella`: `con`/`solo`, poi `resta` o `via`. Resta: Cesidio al Bar Sport in `xr`. Solo: ne parla il maresciallo in `xp`. Via: ne parla Eriberto in `xm`. Tutto inventato: del fatto vero del gennaio 1985 resta un accenno senza nomi, e nessuna guardia viene ferita. Mai nomi veri.
Prove: `test/t_evasione.py [attento|sbadato|fuga] [volte]`, `test/t_film.py FILM_CARCERE|FILM_MURO`.

## Boom! Sala Giochi
`src/69b_sala.js`, lungomare sud (`PLACES.sala`), dalle 10 alle 3. Due macchine nostre: MARE MOSSO (`mareMosso`, flipper da spiaggia, fisica a 10 passi per fotogramma; i primi 9 secondi la palla torna) e ABUSIVO (`abusivo`, palazzi a pezzi, il piano completo è condonato). Mai nomi, tavoli o grafica di giochi veri. `SALA.apri(gioco)` ha tasti, tocco e uscita: una macchina nuova si aggiunge lì. Record in `S.vizi.sala`.
Cinzia (28 anni): `S.flags.cinzia` 1 conosciuta, 2 insieme, 3 finita. Dopo 48 minuti di gioco (`cinT`, `minuti()`) passa sul cabriolet di Dino Volante; se sei in missione o inseguito `cinziaPronta` aspetta. Mai esplicito, solo stacco a nero. Prova: `test/t_sala.py`.

## Inquadrature aggiunte e scelte che pesano
`src/74e_aggiunte.js`: inquadrature che si sommano ai filmati (scelta di Nicola: aggiungere, mai sostituire). Prologo: città dall'alto con la voce dei televisori, fari sott'acqua (`gocce`), cavallo fermo mentre passa la Pantera. Cortile: dall'alto, PALO, CESTA, CAMBIO GUARDIA, mute. Cartella azzurra: carte e fruscio, poi tre luoghi con un nome (`nomiCartella`, Mimmo può essere morto). `filmSemaforo` parte quando ci si ferma al rosso: niente musica, solo ronzio e relè; il cruscotto si vede se sei in macchina.
`S.flags.voglia` (macchina, via, boh): la domanda del Saraceno alla spartizione, torna nel quadernetto e al semaforo.
Nell'Atto V le scelte non chiudono i finali ma cambiano la fatica: `rimasti5()` alleati al bar, `caccia5()` inseguitori verso la Questura, `blocchi5()` posti di blocco. Zi' Rocco non muore da nemico qualunque: scena sul gradino, `S.flags.rocco91`. Dopo Londra il Saraceno non fa più il maestro: niente sedia, niente battute tra amici.
I nomi degli alleati del 1984 (`NOMI`) e del 1991 (`NOMI5`) non si devono ripetere: i primi possono essere morti.

## Pixel 10 e schede PowerVR: ombre leggere, e il gioco non resta mai congelato
Il driver delle schede PowerVR (Pixel 10, il telefono di Nicola) perde la grafica quando tanti disegni leggono la mappa delle ombre: difetto noto, segnalato anche da altri progetti three.js. Il 28/12/2026 la città si congelava per questo (causa probabile: non riproducibile qui). Con le ombre leggere non si è più bloccato: confermato da Nicola sul telefono il 29/12/2026.
`HDX.noOmbre` (`PATCH` di `hd_10_core`): vero su PowerVR, o come dice `localStorage` `pc-ombre` (0 leggere, 1 complete; voce Ombre nel menu Grafica). Con le ombre leggere `src/09y_ombre.js` spegne `shadowMap`, i palazzi fanno ombra dentro lo shader del suolo (`uOmb`, altezze nel canale alfa di `tType`), gli alberi hanno una macchia. **Nessun programma deve contenere `USE_SHADOWMAP`**: mai accendere `castShadow` su una luce senza guardare `noOmbre` (vale anche per la fuga 3D).
In `src/70_ui.js`: `guasto(e)` annota l'errore e lascia andare avanti i fotogrammi; `graficaPersa()` su `webglcontextlost` salva, avvisa e riavvia più leggero (dopo tre volte in tre minuti chiede di chiudere); `DIARIO` tiene gli ultimi otto guasti, l'ultimo si legge in Pausa → Grafica.
Prova: `test/t_ombre.py`.
Una scena asincrona che si rompe (`unhandledrejection`) lascerebbe `M.t` vero e la missione appesa: ora la missione riparte dal suo inizio. La musica di `filmato(..., musica)` può essere un brano (`notte`, `napoli`, `remix`) o una traccia di `DARK_TRACKS`; `build.py` avvisa con «MUSICA CHE NON ESISTE».
