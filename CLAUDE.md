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
  - `test/t_atto2.py` Atto II e Baretto · `test/t_save2.py` ripresa dall'Atto II · `test/t_freghete.py` tutte le voci del codice segreto
  - `test/t_avvio.py` la schermata di avvio se ne va da sola
  - `test/t_guida.py` guidatore distratto in città · `test/t_strettoie.py` passaggi a livello · `test/t_pulizia.py` ingorghi, casa, oggetti · `test/t_grafica.py` menu grafica e FPS
  - `test/t_auto.py` modelli delle auto, costo in disegni
  - `test/t_mobile.py` quattro misure di telefono: ogni pulsante di ogni schermata si raggiunge
  - `test/t_telefono.py` schermate da telefono, furti e polizia
  - `test/t_match.py` gol al minuto esatto
  - `test/t_coll.py`, `t_dmg.py`, `t_save.py`, `t_traffic.py`, `t_rot.py`, `t_audio.py`
- Prima di caricare: almeno `t_flow2`, `t_incastri` e `t_corsie`.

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
