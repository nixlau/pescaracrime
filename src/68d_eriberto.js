/* ===================== ERIBERTO, padrone dei Bagni Albatro, e la moto sotto il telo =====================
   Chi salta il fiume almeno tre volte, di cui una sopra i 180 all'ora, dall'Atto V trova sotto casa la sua Guzzi V7 Sport telaio rosso del 1971.
   Se esplode, affonda o resta in giro, torna sempre sotto casa. S.salti e S.saltoRec li scrive 48_rampa.js. */
const PROVA={n:3,kmh:180},provaFatta=()=>(S.salti||0)>=PROVA.n&&(S.saltoRec||0)>PROVA.kmh;
const LOOKE={shirt:'#f1eee4',pants:'#2f5d8a',hair:'#9a958c',cap:'#d8433b',baffi:true},POSTOG=[40.5,33.5];let ERI=null,GUZ=null,GUZS=null,guzT=0;
const eribertoVia=()=>{if(ERI&&PEDS.includes(ERI))removePed(ERI);ERI=null};
/* detto dopo il salto: quanto manca, senza aprire menu */
function saltoContato(){const F=S.flags;if(F.guzzi)return;if(provaFatta()){if(!F.eriFatta){F.eriFatta=true;setTimeout(()=>toast('Eriberto, dei Bagni Albatro, l\'ha saputo prima che toccassi terra.'),2600)}}
 else if(!F.eriVisto&&!F.eriVoce){F.eriVoce=true;setTimeout(()=>toast('Uno sul ponte: «Diglielo a Eriberto, ai Bagni Albatro! Quello i salti li conta.»'),2600)}}
const guzziViva=()=>VEH.find(v=>v.id==='v7sport'&&v.kind!=='wreck'&&!v.sinking);
function guzziCasa(){for(const v of[...VEH])if(v.id==='v7sport'&&v!==PL.car)killVeh(v);const[x,z]=VEH.some(v=>Math.hypot(v.x-POSTOG[0],v.z-POSTOG[1])<1.5)?freeSpotNear(POSTOG[0]+2,POSTOG[1]):POSTOG;GUZ=newVeh('parked','v7sport','#a4c639',x,z,.5);GUZ.mine=true;return GUZ}
function guzziTick(dt){if(!S||(guzT-=dt)>0)return;guzT=.6;if(GUZS!==S){GUZS=S;GUZ=null}if(S.ph!=='libero'||!S.flags.guzzi||guzziViva())return;
 if(GUZ&&dist2P(...POSTOG)<22&&!fuoriVista(...POSTOG))return; // l'hai appena distrutta sotto casa: non ricompare davanti agli occhi
 const prima=!!GUZ;guzziCasa();if(prima)toast('La Guzzi è di nuovo sotto casa tua. Il nipote di Eriberto non dorme mai.')}
/* il regalo: Eriberto aspetta sotto casa, accanto al telo */
function donoTick(){if(!(S.atto>=5&&provaFatta()&&!S.flags.guzzi))return false;const F=S.flags;if(!F.donoDetto){F.donoDetto=true;setTimeout(()=>toast('Sotto casa tua c\'è Eriberto, quello dei Bagni Albatro. Ha portato qualcosa coperto da un telo.'),1500)}
 if(dist2P(...POSTOG)>30){eribertoVia();return true}if(!ERI||!PEDS.includes(ERI)){const[x,z]=freeSpotNear(POSTOG[0]-1.5,POSTOG[1]);ERI=spawnPed('gett',x,z,{keep:true,look:LOOKE,guardX:x,guardZ:z})}ERI.flee=0;
 if(!PL.car&&dist2P(ERI.x,ERI.z)<1.9&&bussa('Eriberto, con le chiavi in mano')){shopCD=1;dono()}return true}
async function dono(){await say(['«Tre volte sopra il fiume. E una a '+S.saltoRec+' all\'ora. L\'ho scritto sul muro della cabina numero sette.»','«Questa sta sotto il telo dal Settantuno. Guzzi V7 Sport, telaio rosso. Ne hanno fatte poche. Ha compiuto vent\'anni: adesso è d\'epoca, e io pure.»'],'ERIBERTO');
 S.flags.guzzi=true;guzziCasa();sfx.jingle();big('LA GUZZI DI ERIBERTO');await say(['Tira via il telo. Verde chiaro, col telaio rosso. Profuma di olio e di sale.','«Quando le dai gas da ferma si piega a destra. Non è un difetto, è il carattere.»','«E se me la rompi non piangere: mio nipote la rimette in piedi e te la riporta qua sotto. Sempre qua.»'],'ERIBERTO');eribertoVia();if(S.ph==='libero')save()}
/* ai Bagni Albatro, dalle sette a mezzanotte */
function eribertoTick(){if(donoTick())return;const A=PLACES.albatro,h=oraN();if(!A)return;const qui=h>=7&&dist2P(A.x+.5,A.z+.5)<34;if(ERI&&!PEDS.includes(ERI))ERI=null;if(!qui)return eribertoVia();
 if(!ERI){const[x,z]=freeSpotNear(A.x+.5,A.z+1.5);ERI=spawnPed('gett',x,z,{keep:true,look:LOOKE,guardX:x,guardZ:z})}ERI.flee=0;if(!PL.car&&dist2P(ERI.x,ERI.z)<1.8&&bussa('Eriberto, dei Bagni Albatro')){shopCD=1;eriberto()}}
async function eriberto(){const F=S.flags,n=S.salti||0,k=S.saltoRec||0,N='ERIBERTO';
 if(F.guzzi)return say(pick(['«Il minimo tienilo un po\' alto, che la mattina è permalosa.»','«L\'ho vista passare. Cioè, l\'ho sentita. Quando mi sono girato non c\'eri già più.»']),N);
 if(!F.eriVisto){F.eriVisto=true;await say(['Un uomo in canottiera rastrella la sabbia in righe dritte, come un campo.','«Eriberto. Il lido è mio. Il mare me lo prestano.»'],'BAGNI ALBATRO');
  if(!n)await say('«Accanto al ponte del parco, sotto i Colli, c\'è una rampa di legno. L\'ha fatta mio nipote. Ci è saltato una volta sola, e adesso cammina benissimo.»',N)}
 if(provaFatta())return say(['«'+(n>3?n+' volte':'Tre volte')+', e una a '+k+'. Io non dormo più.»',S.atto>=5?'«Passa sotto casa tua. Ti sto cercando io.»':'«Sotto un telo tengo una cosa del Settantuno. Quando fa vent\'anni è tua. Non un giorno prima: ho dato la parola a mia moglie.»'],N);
 return say([n?'«Sul muro della cabina numero sette tengo il conto. Tu stai a '+n+(n===1?' salto':' salti')+', e la volta più forte andavi a '+k+' all\'ora.»':'«Sul muro della cabina numero sette tengo il conto dei salti. Per adesso c\'è il muro.»','«Il fiume lo voglio vedere saltato tre volte, e una sopra i centottanta. Chi ci riesce, un giorno, trova una sorpresa sotto casa.»'],N)}
