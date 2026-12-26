/* ===================== COLPI NOTTURNI: le Poste di Corso Vittorio e la Banca del Litorale =====================
   Città libera, dove è sempre sera o notte. Si forza la porta e si riempie la borsa: più resti dentro, più prendi, più volanti trovi fuori.
   I soldi diventano tuoi solo quando nessuno ti cerca più. Un colpo per posto a notte. */
const COLPI={poste:{n:'Le Poste',tot:[6000000,9000000],ps:520000,al:4.5,dentro:'Pacchi, vaglia, pensioni del mese. La cassaforte è dietro lo sportello tre.'},
 banca:{n:'Banca del Litorale',tot:[10000000,14000000],ps:760000,al:2.6,dentro:'Marmo, ficus e un ritratto del fondatore che non approva.'}};
let RAP=null;
function rapinaOfferta(){if(RAP||GIRO||S.ph!=='libero')return false;
 for(const k in COLPI)if(nearPlace(k,1.3)){const C=COLPI[k];if(S.borsa>0)return false;
  if(bussa(C.n+': forza la porta')){shopCD=1;
   if((S.colpi||{})[k]===notte())toast('Già ripulita stanotte. Ci vuole un\'altra notte: vai a dormire a casa.');
   else if(lvl()>0)toast('Con le volanti addosso non si forza niente.');
   else{RAP={k,t:0,b:0,tot:Math.round(rnd(...C.tot)/10000)*10000,x:PL.x,z:PL.z,hp:S.hp,al:0,bip:0};PL.p.g.visible=false;S.colpi=Object.assign({},S.colpi,{[k]:notte()});sfx.hit&&sfx.hit();toast(C.dentro)}}return true}
 return false}
function rapinaTick(dt){const R=RAP,C=COLPI[R.k];if(S.ph!=='libero')return rapinaVia();
 R.t+=dt;PL.x=R.x;PL.z=R.z;S.hp=Math.max(S.hp,R.hp);R.b=Math.min(R.tot,R.b+C.ps*dt);const piena=R.b>=R.tot;
 const l=R.t>C.al+15?3:R.t>C.al+7.5?2:R.t>C.al?1:0;if(l>R.al){R.al=l;addHeat(Math.max(0,l-S.heat));if(l===1)big('ALLARME')}
 if(R.al&&(R.bip-=dt)<=0){R.bip=.42;R.su=!R.su;tone(R.su?980:760,.2,'square',.02)}
 setObj((piena?'La borsa è piena: ':'Riempi la borsa: ')+fmtL(Math.floor(R.b/10000)*10000)+(R.al?' · suona l\'allarme':''));
 setHint(isTouch?'Tocca ENTRA per uscire con la borsa':'Esci con la borsa · E');labB='ESCI';
 if(PRESSED('ENTER')&&R.t>.6){S.borsa=Math.floor(R.b/10000)*10000;S.borsaDa=R.k;rapinaVia();shopCD=1;toast(lvl()>0?'Fuori. Adesso seminali: i soldi sono tuoi solo quando smettono di cercarti.':'Fuori, e non se n\'è accorto nessuno. Allontanati con calma.')}}
function rapinaVia(){RAP=null;PL.p.g.visible=!PL.car;setObj('')}
/* con la borsa in mano: niente volanti addosso e lontano dal posto → incassa */
function borsaTick(){if(!(S.borsa>0))return false;const q=PLACES[S.borsaDa],[x,z]=ppos(),via=!q||Math.hypot(x-q.x,z-q.z)>32;
 if(lvl()<1&&via){const b=S.borsa;S.borsa=0;S.lire+=b;setObj('');sfx.jingle();big('+ '+fmtL(b));toast(S.borsaDa==='banca'?'Domani il direttore dirà ai giornali che mancava il doppio.':'Domani mezza Pescara aspetterà il vaglia. E tu lo sai dov\'è.');return false}
 setObj((lvl()>0?'Semina le volanti':'Allontanati dal posto')+' · in borsa '+fmtL(S.borsa));return true}
