/* ===================== COLPI: le Poste di Corso Vittorio e la Banca del Litorale =====================
   Solo in città libera. Di notte si forza la porta: c'è silenzio, l'allarme arriva dopo. Di mattina, a sportelli aperti, si entra con l'arma in mano:
   in cassa c'è quasi il doppio, ma l'allarme suona subito. Più resti dentro, più prendi, più volanti trovi fuori.
   I soldi diventano tuoi solo quando nessuno ti cerca più. Un colpo per posto al giorno. */
const COLPI={poste:{n:'Le Poste',tot:[6000000,9000000],ps:520000,al:4.5,h:[8,14],dentro:'Pacchi, vaglia, pensioni del mese. La cassaforte è dietro lo sportello tre.'},
 banca:{n:'Banca del Litorale',tot:[10000000,14000000],ps:760000,al:2.6,h:[8.5,13.5],dentro:'Marmo, ficus e un ritratto del fondatore che non approva.'}};
let RAP=null;
const sportelli=k=>{const h=oraN(),[a,b]=COLPI[k].h;return h>=a&&h<b};
const GENTE={poste:'Quindici in fila per la pensione. Nessuno perde il posto, neanche adesso.',banca:'Il direttore alza le mani. Una signora continua a contare le monete.'};
function rapinaOfferta(){if(RAP||GIRO||S.ph!=='libero')return false;
 for(const k in COLPI)if(nearPlace(k,1.3)){const C=COLPI[k];if(S.borsa>0)return false;
  const ap=sportelli(k),buio=notteF();if(bussa(C.n+(buio?': forza la porta':ap?': rapina gli sportelli':': chiuso'))){shopCD=1;
   if((S.colpi||{})[k]===notte())toast('Già ripulita da poco: dentro non c\'è più niente. Ripassa domani.');
   else if(!buio&&!ap)toast('Chiuso, e in strada c\'è troppa gente per forzare la porta. Di notte dopo le nove, o di mattina a sportelli aperti.');
   else if(!buio&&curW().id==='mani')toast('Di giorno dentro c\'è gente. A mani vuote ti fanno mettere in fila.');
   else if(lvl()>0)toast('Con le volanti addosso non si forza niente.');
   else{RAP={k,t:0,b:0,g:!buio,tot:Math.round(rnd(...C.tot)*(buio?1:1.8)/10000)*10000,x:PL.x,z:PL.z,hp:S.hp,al:0,bip:0};PL.p.g.visible=false;S.colpi=Object.assign({},S.colpi,{[k]:notte()});sfx.hit&&sfx.hit();toast(buio?C.dentro:GENTE[k])}}return true}
 return false}
function rapinaTick(dt){const R=RAP,C=COLPI[R.k];if(S.ph!=='libero')return rapinaVia();
 R.t+=dt;PL.x=R.x;PL.z=R.z;S.hp=Math.max(S.hp,R.hp);R.b=Math.min(R.tot,R.b+C.ps*(R.g?1.5:1)*dt);const piena=R.b>=R.tot;
 const l=R.g?R.t>11?3:R.t>1.2?2:0:R.t>C.al+15?3:R.t>C.al+7.5?2:R.t>C.al?1:0;if(l>R.al){R.al=l;addHeat(Math.max(0,l-S.heat));if(l===(R.g?2:1))big('ALLARME')}
 if(R.al&&(R.bip-=dt)<=0){R.bip=.42;R.su=!R.su;tone(R.su?980:760,.2,'square',.02)}
 setObj((piena?'La borsa è piena: ':'Riempi la borsa: ')+fmtL(Math.floor(R.b/10000)*10000)+(R.al?' · suona l\'allarme':''));
 setHint(isTouch?'Tocca ESCI per uscire con la borsa':'Esci con la borsa · E');labB='ESCI';
 if(PRESSED('ENTER')&&R.t>.6){S.borsa=Math.floor(R.b/10000)*10000;S.borsaDa=R.k;rapinaVia();shopCD=1;toast(lvl()>0?'Fuori. Adesso seminali: oppure porta la borsa in un rifugio.':'Fuori, e non se n\'è accorto nessuno. Allontanati con calma.')}}
function rapinaVia(){RAP=null;PL.p.g.visible=!PL.car;setObj('')}
/* con la borsa in mano i soldi diventano tuoi in due modi: li semini e ti allontani, oppure la posi in un rifugio (casa tua, Targa & Vernice) */
const RIFUGI={casatua:'casa tua',vernice_n:'Targa & Vernice di Zanni',vernice_s:'Targa & Vernice di San Donato'};
function rifugio(){let k0='casatua',bd=1e9;for(const k in RIFUGI){const q=PLACES[k],d=dist2P(q.x+.5,q.z+.5);if(d<bd){bd=d;k0=k}}return k0}
function incassa(testo){const b=S.borsa;if(!(b>0))return;S.borsa=0;S.lire+=b;setObj('');sfx.jingle();big('+ '+fmtL(b));toast(testo||(S.borsaDa==='banca'?'Domani il direttore dirà ai giornali che mancava il doppio.':'Domani mezza Pescara aspetterà il vaglia. E tu lo sai dov\'è.'))}
function borsaTick(){if(!(S.borsa>0))return false;const q=PLACES[S.borsaDa],via=!q||dist2P(q.x,q.z)>32;
 if(lvl()<1&&via){incassa();return false}
 const k=rifugio(),r=PLACES[k];setObj(lvl()>0?'Semina le volanti, oppure rifugiati: '+RIFUGI[k]:'Allontanati dal posto con la borsa',lvl()>0?r.x+.5:null,lvl()>0?r.z+.5:null);
 if(lvl()>0&&!S.flags.dettoRifugi){S.flags.dettoRifugi=true;toast('Con la borsa hai due rifugi. Targa & Vernice ti cambia faccia all\'auto e spegne la caccia. Casa tua vale se nessuna volante ti vede entrare.')}
 return true}
/* quando la caccia si fa seria, una volta sola: come se ne esce */
function comeSiEsce(){if(S.flags.dettoFuga||lvl()<2||S.borsa>0||S.ph!=='libero')return;S.flags.dettoFuga=true;toast('Per farti dimenticare: sparisci dalla loro vista, cambia auto dove non ti vedono, passa da Targa & Vernice, o chiedi un alibi a Natasha.')}
