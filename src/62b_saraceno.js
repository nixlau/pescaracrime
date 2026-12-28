/* ===================== IL QUADERNETTO NERO: che cosa ricorda di te il Saraceno, da un atto all'altro =====================
   Niente punteggi a schermo: la fiducia si ricava dalle scelte già salvate in S.flags e si sente nelle parole e nei soldi.
   Atto I: scrive la prima riga (la spartizione). Atti II-IV: la rilegge, paga di più o di meno. Fine dell'Atto IV: il quadernetto passa a te.
   S.flags.saraceno: -1 hai voluto la metà, 2 hai lasciato tutto, niente se hai preso il trenta. */
const SQ=()=>S.flags;
/* da -3 a 3 */
function fiducia(){const F=SQ(),a=S.atto||1;let n=F.saraceno===2?1:F.saraceno===-1?-1:0;if(a>=3){n+=F.nome==='nando'&&F.quaderno?1:F.nome==='nessuno'?-1:0;if((S.busted||0)>=4)n--}if(a>=4)n+=F.firma==='tu'?1:F.firma==='nando'?-1:0;return clamp(n,-3,3)}
/* Atto II: il conto dell'Ottantadue */
const pagaPacco=()=>SQ().saraceno===-1?3:SQ().saraceno===2?5:4,INLET=['zero','un','due','tre','quattro','cinque'];
const sarOttantadue=()=>SQ().saraceno===-1?['Tira fuori un quadernetto nero, con l\'elastico. «Ottantadue. Voleva la metà.» Lo richiude.','Non sono arrabbiato. Io leggo, soltanto.']:SQ().saraceno===2?['Nell\'Ottantadue mi hai lasciato la parte tua. L\'ho raccontato a mia madre. Ha detto: attento a quello lì.','L\'ho scritto sul quadernetto lo stesso. Tra le cose belle. È una pagina corta.']:['Nell\'Ottantadue hai preso il tuo e non hai contato il mio. Sta scritto qui, sul quadernetto nero.','Sono pochi, quelli così. Per questo ti ho chiamato.'];
/* Atto II: il nome, confrontato con quello che avevi detto dieci giorni prima */
const sarNome=c=>{const d=SQ().difeso;return c===2?d===0?['«Gettone dorme da nove giorni.» Me l\'hai detto tu, nel cortile. Adesso è sveglio, a quanto pare.']:null:d===1?[c===0?'«Trovo io chi è stato.» Così hai detto, e così hai fatto. Me lo segno.':'«Trovo io chi è stato.» Così hai detto. Anche questo me lo segno.']:null};
/* Atto III: i morti del cortile, poi il nome */
function sarCortile(){const F=SQ(),D=F.n5morti||[],L=[];if(D.includes('Mimmo'))L.push('La madre di Mimmo mi manda le pizzelle, tutti i Natali. Non so mai se mangiarle.');else if(D.length)L.push('A casa di '+D[0]+' ci porto una busta, il primo del mese. L\'ultima volta ha aperto il figlio. Mi ha chiesto chi ero.');else if(F.corteCivili>0)L.push('La moglie di quello che non c\'entrava niente ha cambiato città. Non ha lasciato l\'indirizzo.');
 if(F.nome==='nando')L.push(F.quaderno?'Su Nando avevi ragione tu, con le carte in mano. Io ho perso un compare. Non te lo perdono, però ti faccio lavorare.':'Su Nando ci ho messo la tua faccia, senza un pezzo di carta. Per adesso regge.');
 else if(F.nome==='gettone')L.push('Il nome del ragazzo me l\'hai dato tu, e io ti ho creduto in fretta. Certe volte fa comodo, credere in fretta.');else L.push('Un nome non me l\'hai portato. Ho smesso di chiedere. Non di pensarci.');return L}
/* chi ci è cascato, lui lo vede. Una volta per atto */
function sarMani(){const v=S.vizi,F=SQ(),k='sarMani'+(S.atto||1);if(!v||!(v.dr>=3)||F[k])return null;F[k]=true;return S.atto>=4?['Ancora ti tremano. Sotto l\'arco di Via Tavo, di notte, quello col giubbino bianco. Lo so perché lavora per me.','Se vuoi smettere, sui Colli c\'è una casa. Io non te l\'ho detto.']:['Ti tremano le mani. Non mi dire dove l\'hai presa, lo so: in Via Tavo, di notte, da quello col giubbino bianco. Da me.','Quella roba si vende. Non si tiene.']}
/* Atto III: la tua parte dei quarantacinque milioni di Roma */
const parteRoma=()=>clamp(13+fiducia()*2,9,17);
const sarRoma=()=>{const n=parteRoma();return n>13?'Tredici sarebbero tuoi. Facciamo '+(n===15?'quindici':'diciassette')+'. Di solito non arrotondo.':n<13?(n===11?'Undici sono tuoi':'Nove sono tuoi')+'. Dovevano essere tredici: il resto lo tengo io, per i dubbi. Sono tutti sul quadernetto.':'Tredici sono tuoi. Quelli giusti, né uno di più.'};
/* Atto IV: la firma di due anni prima. È qui che comincia ad avere paura di te */
const sarFirma=()=>({tu:['Presidente. In due anni non hai fatto neanche una domanda. Ho scritto pure questo.'],nando:['Quel giorno mi hai posato sul tavolo tre pagine di Nando, e mi hai fatto cambiare idea davanti a tutti.','Da allora, quando entri, mi siedo con le spalle al muro. Non ti offendere.'],no:['Due anni fa mi hai lasciato con la penna in mano. Non l\'aveva mai fatto nessuno.','Da allora ti guardo le mani. Non ti offendere.']}[SQ().firma]||['Sei ancora qua. Bene.']);
const sarRagazzo=()=>SQ().tonino88==='coperto'?'«Il ragazzo sta con me.» Venticinque milioni, sulla parola tua. Li ho scritti sul quadernetto, a nome tuo. Me li ridai a rate.':'Del ragazzo non mi hai chiesto più niente. O hai imparato, o hai smesso di guardarmi. Non so quale dei due è peggio.';
const rataMilano=()=>SQ().tonino88==='coperto'?5000000:0;
/* fine dell'Atto IV: quello che c'è scritto. Tutto vero, tutto tuo */
function quadernetto(){const F=SQ(),R=[];R.push('«1982. '+(F.saraceno===-1?'Ha voluto la metà. Gliel\'ho quasi data.':F.saraceno===2?'Mi ha lasciato tutto. O è scemo o è pericoloso.':'Ha preso il suo e non ha contato il mio.')+({macchina:' Vuole una macchina sua.',via:' Dice che se ne va da qui.',boh:' Non sa che vuole. Meglio.'}[F.voglia]||'')+'»');
 R.push('«1984. '+(F.nome==='nando'?F.quaderno?'Ha detto Nando, con le prove. Mi ha tolto un compare.':'Ha detto Nando, senza prove. Era vero.':F.nome==='gettone'?'Ha detto Gettone. Non era lui. Lo sapevo, e l\'ho lasciato dire.':F.quaderno?'Ha detto che non l\'aveva trovato. Il quaderno ce l\'aveva in tasca.':'Ha detto che non l\'aveva trovato. L\'aveva trovato.')+'»');
 R.push('«1986. '+(F.gett86==='comunita'?'Ha portato il ragazzo sui Colli. Ha perso un pomeriggio.':F.gett86==='debito'?'Ha pagato lui per il ragazzo. A me.':'Del ragazzo ha detto che aveva un impegno.')+' '+(F.firma==='tu'?'Poi ha firmato, senza leggere.':F.firma==='nando'?'Poi ha fatto firmare un altro.':'Non ha firmato.')+'»');
 R.push('«1988. '+(F.tonino88==='coperto'?'Ha coperto il ragazzo. I venticinque li avevo io.':'Il ragazzo l\'hanno portato via e lui ha guardato. I venticinque li avevo io.')+' A Londra due taxi non sono bastati.»');return R}
/* presidente del Circolo: ogni giorno una busta, ma il tuo nome sta su una carta e le volanti ci mettono di più a scordarti */
const presidente=()=>S&&(S.atto||1)>=3&&SQ().firma==='tu';
const oblio=()=>presidente()?.72:1;
function bustaCircolo(){if(!presidente()||S.ph!=='libero'||S.flags.sar88)return;S.lire+=800000;toast('Sotto la porta, la busta del Circolo: L. 800.000. Presidente, c\'è scritto.')}
