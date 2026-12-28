# Pescara Crime

Gioco d'azione 3D visto dall'alto, ambientato a Pescara. Cinque atti: **Italia Campione** (1982), **Il Ferro di Cavallo** (1984), **Soldi di Velluto** (1986), **Il Viadotto** (1988), **L'Ultimo Semaforo** (1991).

**Per giocare:** nella pagina [Releases](https://github.com/nixlau/pescaracrime/releases/latest) ci sono la versione Windows (da installare o portatile) e quella Android. In alternativa scarica `index.html` e aprilo nel browser: è un file solo e funziona senza internet. Sul telefono si gioca in orizzontale.

| | Computer | Telefono |
| :--- | :--- | :--- |
| Muoversi e guidare | WASD o frecce | levetta |
| Correre / freno a mano | Shift | A |
| Salire, scendere, entrare | E o X | B |
| Entrare in un negozio con l'auto accanto | Z | tocca la scritta |
| Sparare · cambiare arma | Spazio · Q | FUOCO · ARMA |
| Clacson · mappa · pausa | H · M · Esc | CLACSON · menu · MENU |

## Cartelle
- `src/` il gioco; `atto3/` il motore grafico, da Dino Volante HD; `vendor/` three.js, caratteri, musica, copertina
- `docs/` bibbia di gioco e personaggi
- `test/` prove automatiche (Playwright e Chrome), da lanciare dalla cartella principale: `python3 test/t_flow2.py`

## Costruire
`python3 build.py` unisce tutto in `index.html`. Se cambi la mappa, prima `node mappa.js`.

## Note
Musiche originali di Nicola.
Nomi, personaggi, bande e colpi sono inventati.
