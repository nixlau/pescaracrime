/* ===================== VIZI E SCELTE: bere, giocare, comprare compagnia, Via Tavo, la partita =====================
   Tutto in città libera. Nessun punteggio e nessun commento: le conseguenze si sentono addosso (passo, mano, sterzo, vista) e restano in S.vizi. */
const VZ=()=>S.vizi||(S.vizi={alc:0,bev:0,dr:0,su:0,giu:0,voglia:0,puliti:0,lulu:0,ascolti:0});
const oraN=()=>(S.clock/60)%24,notteF=()=>oraN()>=21||oraN()<5;
const paga=n=>{if(S.lire<n)return false;S.lire-=n;return true};
/* ---------------- quello che senti addosso ---------------- */
const CORPO={t:0,
 ubr:()=>S&&S.vizi?S.vizi.alc:0,
 passo(){const v=S.vizi;if(!v)return 1;return(v.su>0&&v.dr<3?1.32:v.giu>0?.74:v.voglia?.92:1)*(v.alc>3?.86:1)},
 scudo(){const v=S.vizi;return v&&v.su>0&&v.dr<3?.55:1},
 mira(){const v=S.vizi;return v?(Math.random()-.5)*(Math.max(0,v.alc-1)*.13+(v.giu>0?.16:0)):0},
 sterzo(){const a=Math.max(0,this.ubr()-1);return a||S.vizi&&S.vizi.giu>0?Math.sin(this.t*1.7)*.16*a+Math.sin(this.t*.63+1)*.2*a+(S.vizi.giu>0?Math.sin(this.t*2.3)*.14:0):0},
 cammina(x,z){const a=Math.max(0,this.ubr()-1.5);if(!a||!x&&!z)return[x,z];const r=(Math.sin(this.t*1.3)*.22+Math.sin(this.t*.47)*.26)*a*.6,c=Math.cos(r),s=Math.sin(r);return[x*c-z*s,x*s+z*c]}};
let velo='';function vista(){const v=S.vizi,e=$('#c');let f='',tr='';if(v&&S.ph!=='dead'){const a=Math.max(0,v.alc-1);
  if(a>0){tr=`rotate(${(Math.sin(CORPO.t*.8)*.7*a).toFixed(2)}deg) scale(${(1.02+a*.016).toFixed(3)}) translate(${(Math.sin(CORPO.t*.55)*4*a).toFixed(1)}px,${(Math.cos(CORPO.t*.7)*3*a).toFixed(1)}px)`;if(!isTouch&&a>1)f=`blur(${(Math.min(1.6,(a-1)*.5)*(0.6+.4*Math.sin(CORPO.t))).toFixed(1)}px)`}
  if(v.su>0&&v.dr<3)f+=' saturate(1.55) contrast(1.08)';else if(v.giu>0)f+=' saturate(.42) brightness(.84)';else if(v.voglia)f+=' saturate(.8)'}
 const k=f+'|'+tr;if(k!==velo){velo=k;e.style.filter=f.trim();e.style.transform=tr}}
const SOBRI=['Il marciapiede si muove. Ha cominciato lui.','La chiave non entra. Non è casa tua, è una Fiat.','Due lune. Una delle due mente.'];
let zigT=0,ubrT=20;
function viziTick(dt){if(!S)return;CORPO.t+=dt;const v=VZ();vista();
 if(v.alc>0)v.alc=Math.max(0,v.alc-dt/75);
 if(v.alc>=2.2&&(ubrT-=dt)<=0){ubrT=26+Math.random()*20;toast(pick(SOBRI))}
 // al volante, storti, davanti a una pattuglia: se ne accorgono
 if(PL.car&&v.alc>=2&&Math.abs(PL.car.vf)>4&&lvl()<1&&policeNear(9)){if((zigT+=dt)>2.4){zigT=0;toast('Una pattuglia ti ha visto fare la riga bianca con le ruote. «Accosti!»');addHeat(Math.max(0,1-S.heat))}}else zigT=Math.max(0,zigT-dt);
 if(v.su>0&&(v.su-=dt)<=0){v.su=0;v.giu=v.dr<3?14:150;toast(v.dr<3?'Finisce. Resta la strada, uguale a prima.':'È già finito. Non era così, le prime volte.')}
 if(v.giu>0){v.giu=Math.max(0,v.giu-dt);if(v.dr>=3&&S.hp>42)S.hp-=dt*.5;if(!v.giu&&v.dr>=3)toast('Ti è passata. Le mani no.')}
 if(S.ph!=='libero'||RAP||GIRO||busy()||S.dritta!=null)return;
 if(v.alc>=6)return crollo();
 luluTick();sveltoTick();if(PL.car)return;
 for(const k of['bar','astoria'])if(nearPlace(k,1.4)&&bussa(k==='bar'?'Bar Corso':'Bar Astoria')){shopCD=1;return barMenu(k,k==='bar'?[['Carte con Peppone',peppone]]:null)}
 if(nearPlace('bisca',1.3)&&bussa('Circolo Lungofiume')){shopCD=1;return circolo()}
 if(nearPlace('ricev',1.4)&&bussa('Ricevitoria: schedina e scommesse')){shopCD=1;return ricevitoria()}
 if(nearPlace('stadio',1.6)&&bussa('Stadio Adriatico: l\'amichevole')){shopCD=1;return stadioMenu()}
 if(S.atto===3&&nearPlace('comunita',1.5)&&bussa('Casa dei Colli')){shopCD=1;return colliMenu()}}
/* troppo: ti svegli da un'altra parte, con meno soldi */
const SVEGLIE=[[121.6,96,'sulla sabbia, con le scarpe di un altro'],[90,87,'su una panchina di Piazza Salotto. Un cane ti guarda da un po\''],[78.5,81,'alla stazione, sotto il tabellone delle partenze'],[108,218,'in Pineta. Non ci sei arrivato a piedi, ma neanche in macchina']];
async function crollo(){const v=VZ(),[x,z,t]=pick(SVEGLIE),p=Math.min(S.lire,Math.round(S.lire*.08/10000)*10000);S.ph='wait';await loadCard('BUIO','NON SAI CHE ORA È','L\'ultima cosa che ricordi è un bicchiere. Poi un altro, che non ricordi.',2600,()=>{if(PL.car)exitCarForce();v.alc=.9;v.giu=Math.max(v.giu,40);S.heat=0;S.lire-=p;S.clock=Math.min(29*60,S.clock+170);S.hp=Math.min(S.hp,60);placeOnFoot(...freeSpotNear(x,z))});go('libero',true);toast('Ti svegli '+t+'.'+(p?' Nel portafogli mancano '+fmtL(p)+'.':''))}

/* ---------------- i bar ---------------- */
const BERE=[['Caffè',500,-.8,['«Zucchero?» «No.» «Bravo.»','Lo bevi in piedi, in due sorsi. Per un minuto il mondo sta fermo.']],['Birra',1500,1,['Media, fredda, con la goccia sul vetro. Va giù da sola.','Il barista la spilla piano e ti guarda come si guarda uno che ha tempo.']],['Genziana',2000,1.4,['La fa sua zia, a Caramanico. È amara come una lettera dal Comune.','Amara. Poi un po\' meno. Poi ti ricordi perché la bevi.']],['Centerba',2500,2,['Settanta gradi. Il barista fa un passo indietro.','Verde. Brucia in ordine alfabetico: bocca, cuore, gola, piedi.']]];
const SENTI={bar:['«Il treno delle nove è in ritardo dal 1974.»','Due rappresentanti parlano di mogli. Non si capisce se delle loro.','«Quello con la Mercedes? È ragioniere. Dice lui.»','Una signora chiede un latte macchiato e piange un po\', senza disturbare.','«In Svizzera ci sono stato undici anni. Undici anni a dire torno.»'],
 astoria:['Quelli della Questura bevono qui. Hanno il cappotto anche a luglio.','«Collega, il caso è chiuso.» «E chi è stato?» «Ho detto che è chiuso.»','Walter, il rappresentante di gioielli, racconta di un\'Alfetta che gli hanno rubato. Ogni volta ce n\'erano di più, dentro.','«Stasera niente retate. C\'è la partita.»'],
 bar_n:['Il flipper fa tilt da solo. Nessuno ci fa più caso.','«Il Saraceno oggi ha sorriso.» «E chi è morto?»','Uno conta i soldi sotto il tavolo. Li conta male, e ricomincia.','La foto della Nazionale è ancora appesa, storta. Guai a chi la raddrizza.']};
async function barMenu(k,altro){const v=VZ(),nome={bar:'BAR CORSO',astoria:'BAR ASTORIA',bar_n:'BAR SPORT'}[k];for(let n=0;;n++){const o=(n?[]:(altro||[]).map(a=>a[0])).concat(BERE.map(b=>b[0]+' · '+fmtL(b[1])),['Giro per tutti · L. 30.000','Ascoltare','Uscire']),na=n?0:(altro||[]).length;
  const testo=v.alc>=4?'Il barista asciuga lo stesso bicchiere da un po\'. «Un altro. Sicuro?»':n?'«Altro?»':'Il bancone è di zinco, la radio è bassa. «Che ti do?»';const c=await choose(testo,o,nome);
  if(c<na)return altro[c][1]();const i=c-na;
  if(i<BERE.length){const b=BERE[i];if(!paga(b[1])){await say('«Senza soldi c\'è l\'acqua del rubinetto. È buona pure quella.»',nome);continue}v.alc=clamp(v.alc+b[2],0,7);if(b[2]>0)v.bev++;sfx.blip();await say(pick(b[3]),nome);if(v.alc>=6)return;continue}
  if(i===BERE.length){if(!paga(30000)){await say('«Bel pensiero. E i soldi?»',nome);continue}v.giri=(v.giri||0)+1;await say([v.giri===1?'Il bar si gira. Per un attimo sei il cugino di tutti.':'Qualcuno alza il bicchiere senza guardarti. È già un\'abitudine.',pick(['«Uno che offre o ha vinto o ha paura.»','«Alla salute di chi paga!»','Un vecchio ti stringe la mano e non la lascia più. «Mio figlio aveva la faccia tua.»'])],nome);continue}
  if(i===BERE.length+1){v.ascolti++;const L=SENTI[k];await say(L[v.ascolti%L.length],nome);S.clock+=6;continue}return}}
/* il Bar Sport tiene insieme le missioni e il bancone */
function barSportMenu(){const f=S.flags,a=[];if(!(S.atto>=2))a.push(['Il lavoro del Saraceno: Atto II',()=>barSport()]);else if(S.atto===2&&f.atto2a&&!f.atto2)a.push(['Rispondere al telefono: riprendi l\'Atto II',()=>atto2Riprendi()]);else if(S.atto===2&&f.atto2)a.push(['Rispondere al telefono: Atto III',()=>barSport3()]);return barMenu('bar_n',a)}

/* ---------------- la donna della stazione: si può pagare, si può parlare, si può tirare dritto ---------------- */
const LOOKL={shirt:'#b3121e',pants:'#1b1b2a',hair:'#8a3b1a',dress:true};let LUL=null;
const nomeL=()=>(S.atto||1)<2?'WANDA':VZ().lulu>=4?'LUCIANA':'LULÙ';
const STORIEL={1:['«Io faccio la notte da quindici anni. Le infermiere pure, e nessuno le guarda storto.»','«Lo sai chi mi saluta, di giorno? Nessuno. Lo sai chi mi saluta di notte? Tutti, ma piano.»','«Il treno per Bologna passa alle due e dieci. Ogni notte faccio finta che è il mio.»'],
 2:['«Sono tornata. Dicevano che ero morta, che ero ricca, che ero suora. Ero a Rimini.»','«Natasha tiene ancora il mio quaderno? Dille che le pagine buone le ho strappate io.»','«Ho una figlia che studia. Crede che faccio la guardarobiera. È quasi vero: guardo chi si spoglia.»','«Luciana. Mi chiamo Luciana. Lulù l\'ha inventato uno che non sapeva scrivere.»']};
function luluTick(){const qui=notteF()&&dist2P(79.5,82.5)<34;if(LUL&&(!PEDS.includes(LUL)||!qui)){if(PEDS.includes(LUL))removePed(LUL);LUL=null}if(!qui)return;if(!LUL){const[x,z]=freeSpotNear(79.5,82.5);LUL=spawnPed('gett',x,z,{keep:true,look:LOOKL,guardX:x,guardZ:z});LUL.ang=Math.PI}
 LUL.flee=0;const d=dist2P(LUL.x,LUL.z);if(d<1.7&&!PL.car&&bussa(nomeL()==='LUCIANA'?'Luciana':'La donna sotto il lampione')){shopCD=1;return lulu()}
 if(PL.car&&d<3.2&&Math.abs(PL.car.vf)<.8){setHint((isTouch?'Tocca ENTRA: ':'E: ')+'abbassa il finestrino');labB='PARLA';if(PRESSED('ENTER')){shopCD=1;return lulu()}}}
async function lulu(){const v=VZ(),N=nomeL(),L=STORIEL[(S.atto||1)<2?1:2];if(lvl()>0)return say('«Con le guardie dietro? Vai, vai. Io non ti ho visto.»',N);
 if(!v.luluVista){v.luluVista=1;await say(['Ha quarant\'anni e li porta tutti, con il rossetto dello stesso colore del vestito.','Sta sotto l\'unico lampione che funziona. Dice che è una questione di sicurezza.'],'LA STAZIONE')}
 const c=await choose(v.lulu>=4?'«Ciao, '+(S.nick||'bello')+'. Fa freddo, eh?»':'«Cerchi compagnia o cerchi i binari?»',['Andare con lei · L. 50.000','Restare a parlare','Darle cinquantamila lire e basta','Buonanotte'],N);
 if(c===0){if(!paga(50000))return say('«A credito mai. Neanche al sindaco.»',N);v.incontri=(v.incontri||0)+1;S.ph='wait';await loadCard(['UNA STANZA','LA STESSA STANZA','LA STANZA 9'][Math.min(2,v.incontri-1)],'PENSIONE VICINO ALLA STAZIONE',v.incontri<2?'Una lampada, un calendario di due anni fa, il treno che fa tremare il bicchiere sul comodino.':v.incontri<4?'Il calendario è sempre lo stesso. Lei no: stasera ha voglia di stare zitta.':'Non vi dite quasi niente. È diventata la cosa più simile a casa che conosci.',3600,()=>{S.clock=Math.min(29*60,S.clock+50);S.hp=Math.min(100,S.hp+30)});go('libero',true);
  return say(pick(['Si rimette le scarpe seduta sul bordo del letto. «Fai piano, che la signora di sotto si lamenta.»','«Non mi hai chiesto come mi chiamo.» Non è un rimprovero. È una statistica.','Alla finestra c\'è già un altro treno. Lei lo guarda, tu guardi lei, e nessuno dei due parte.']),N)}
 if(c===1){v.lulu++;S.clock=Math.min(29*60,S.clock+12);return say(L[Math.min(v.lulu-1,L.length-1)],N)}
 if(c===2){if(!paga(50000))return say('«Il pensiero l\'ho visto. Tienitelo, che ne hai più bisogno tu.»',N);v.regali=(v.regali||0)+1;return say(v.regali<2?['Guarda i soldi, poi te, poi di nuovo i soldi.','«Nessuno dà niente per niente. Che vuoi?» Non vuoi niente. La cosa la spaventa più del resto.']:['«Un\'altra volta.» Li piega in quattro. «Per i libri di mia figlia. Così almeno servono a qualcuno che legge.»'],N)}
 return say('«Buonanotte. E attento al sottopassaggio.»',N)}

/* ---------------- Via Tavo: le prime due volte aiuta. Poi no. Niente nomi, niente dosi, niente scene ---------------- */
let SVE=null;const PREZZI=[0,0,100000,200000,300000];
function sveltoTick(){const qui=(S.atto||1)>=2&&notteF()&&nearXZ(23,160.6,26);if(SVE&&(!PEDS.includes(SVE)||!qui)){if(PEDS.includes(SVE))removePed(SVE);SVE=null}if(!qui)return;if(!SVE){const[x,z]=freeSpotNear(23.4,160.4);SVE=spawnPed('gett',x,z,{keep:true,look:{shirt:'#dcdcdc',pants:'#26344f',hair:'#c9b26b'},guardX:x,guardZ:z})}
 if(!PL.car&&dist2P(SVE.x,SVE.z)<1.6&&bussa('Uno col giubbino bianco')){shopCD=1;return svelto()}}
async function svelto(){const v=VZ(),p=PREZZI[Math.min(v.dr,4)],N='LO SVELTO';if(lvl()>0)return say('«Con le sirene addosso? Sparisci.»',N);
 const c=await choose(v.dr===0?'«Lavori per il Saraceno e non l\'hai mai provata? La prima te la regalo. È come vedere bene.»':v.dr===1?'«Hai visto? Che ti avevo detto. Pure questa, offro io.»':v.dr===2?'«Adesso però sono centomila. Mica campo d\'aria.»':'Non dice niente. Ti aspettava. «'+fmtL(p)+'.»',[v.dr<2?'Accettare':'Pagare '+fmtL(p),v.dr<3?'«No.»':'Andare via, adesso'],N);
 if(c===1){if(v.dr>=3){v.voglia=1;return say('Fai dieci passi. Poi altri dieci. A ogni passo ti chiama per nome, e tu il nome non gliel\'hai mai detto.','VIA TAVO')}return say(v.dr?'«Torni. Tornano tutti.»':'«Bravo. Dicono tutti no. La prima volta.»',N)}
 if(!paga(p))return say('«E allora che sei venuto a fare?»',N);v.dr++;v.voglia=0;v.puliti=0;S.ph='wait';
 if(v.dr>=6){const q=Math.round(S.lire*.3/10000)*10000;await loadCard('SANTO SPIRITO','PRONTO SOCCORSO','Ti hanno trovato sul marciapiede di Via Tavo. Uno ha chiamato da una cabina e non ha lasciato il nome. Ha chiesto solo se arrivavano in tempo.',5200,()=>{if(PL.car)exitCarForce();v.dr=3;v.su=0;v.giu=120;S.lire-=q;S.hp=45;S.heat=0;S.day=(S.day||0)+1;S.clock=22*60;const o=DOOR('ospedale');placeOnFoot(o.x+.5,o.z+.5)});go('libero',true);S.wasted++;return say(['Lei è un parente?','No. È lei il paziente. Mi scusi, è la forza dell\'abitudine.'],'IL MEDICO DI GUARDIA')}
 await loadCard(['VIA TAVO','VIA TAVO','VIA TAVO, DI NUOVO','VIA TAVO, COME IERI','VIA TAVO'][Math.min(4,v.dr-1)],'DIETRO IL TERZO PORTONE',['Dura poco e sembra tanto. Quando esci i lampioni hanno i bordi.','La seconda volta sai già la strada. È questo che dovrebbe preoccuparti.','La cerchi, quella dell\'altra volta. Non c\'è più. C\'è solo questa.','Nella fila ti hanno fatto passare avanti. Ti conoscono.','Non ricordi se sei appena entrato o appena uscito.'][Math.min(4,v.dr-1)],2800,()=>{S.clock=Math.min(29*60,S.clock+15)});go('libero',true);
 v.su=v.dr<3?80:9;v.giu=0;if(v.dr<3){S.hp=100;toast(v.dr===1?'Vedi tutto. Corri come a sedici anni, e non ti fa male niente.':'Eccola. Quasi come la prima.')}else toast('La roba ti fa gli auguri tutte le mattine. Il regalo sei tu.')}
/* ogni notte passata a casa senza tornarci conta: tre di fila e la voglia si stacca */
function viziNotte(){const v=S.vizi;if(!v)return;v.alc=0;v.su=0;v.giu=0;if(v.dr>=3){v.puliti++;if(v.puliti>=3){v.dr=2;v.voglia=0;v.puliti=0;setTimeout(()=>toast('Terza notte. Hai dormito. Non te lo ricordavi, com\'era.'),2500)}else{v.voglia=1;setTimeout(()=>toast('Ti svegli bagnato di sudore. Via Tavo è a cinque minuti, e lo sai. Notte '+v.puliti+' su 3.'),2500)}}esitiSera()}
async function colliMenu(){const v=VZ(),g=S.flags.gett86==='comunita';if(v.dr<3)return say(g?['Tonino sta nell\'orto. Oggi ha fatto i solchi dritti.','Non ti faccio entrare, però gli dico che sei passato.']:'Qui non si visita. Qui si resta, o si passa.','ALDO, CASA DEI COLLI');
 const c=await choose('Aldo ti guarda le mani, non la faccia. «Le scarpe si lasciano fuori. Tre giorni, per cominciare.»',['Restare tre giorni','Non oggi'],'ALDO, CASA DEI COLLI');if(c)return say('«Va bene. La porta è la stessa anche domani.»','ALDO, CASA DEI COLLI');
 S.ph='wait';await loadCard('TRE GIORNI','CASA DEI COLLI',g?'Il primo giorno Tonino ti ha portato un bicchiere d\'acqua. Il secondo non ha detto niente. Il terzo vi siete messi a zappare.':'Il primo giorno non finisce. Il secondo nemmeno. Il terzo, verso sera, hai fame.',5600,()=>{if(PL.car)exitCarForce();S.day=(S.day||0)+3;S.clock=19*60;v.dr=2;v.voglia=0;v.giu=v.su=v.alc=0;S.hp=100;S.heat=0});go('libero',true);save();return say('«Il pomeriggio è lungo pure qui. Però finisce.»',g?'GETTONE':'ALDO, CASA DEI COLLI')}

/* ---------------- la ricevitoria: schedina a 13, e scommesse sull'amichevole che nessuno registra ---------------- */
const CITTA=['Ascoli','Bari','Lecce','Foggia','Catania','Palermo','Cagliari','Perugia','Ancona','Rimini','Cesena','Modena','Parma','Padova','Vicenza','Brescia','Como','Varese','Monza','Genova','Pisa','Livorno','Arezzo','Siena','Campobasso','Avellino','Salerno','Taranto','Cosenza','Trieste'];
const segnoR=()=>{const r=Math.random();return r<.46?'1':r<.75?'X':'2'};
function concorso(){const L=[...CITTA].sort(()=>Math.random()-.5).slice(0,26);return Array.from({length:13},(_,i)=>[L[i*2],L[i*2+1]])}
async function ricevitoria(){const v=VZ(),N='LA RICEVITORIA';esitiSera();if(v.esito){const e=v.esito;v.esito=null;for(const[t,q]of e){await say(t,N);if(q){S.lire+=q;sfx.jingle();big('+ '+fmtL(q))}}}
 for(;;){const A=amichevole(),c=await choose('Un banco, una finestra con la grata, una Madonna e un calendario del Pescara. «Dica.»',['Compilare la schedina · L. 2.000','Scommettere sull\'amichevole di stasera','Che si dice?','Uscire'],N);
  if(c===0){if(v.sch){await say('«Una a testa, a concorso. La sua sta già nella scatola.»',N);continue}if(!paga(2000)){await say('«Duemila lire. Non è una banca, qui.»',N);continue}
   const P=concorso(),m=await choose('Tredici partite. Chi le mette, le crocette?',['Le metto io','Faccia lei, che ha la mano buona'],N),S13=[];if(m===0){for(let i=0;i<13;i++)S13.push(['1','X','2'][await choose((i+1)+' di 13 · '+P[i][0]+' – '+P[i][1],['1','X','2'],'LA SCHEDINA')])}else for(let i=0;i<13;i++)S13.push(segnoR());
   v.sch={n:notte(),g:S13.join('')};save();await say(['La colonna è '+S13.join(' ')+'.','«Domani esce quella giusta. In bocca al lupo.» Lo dice a tutti con la stessa faccia.'],N);continue}
  if(c===1){if(A.vista){await say('«L\'hanno già giocata. Scommettere sul passato è l\'unico vizio che non trattiamo.»',N);continue}if(v.pun){await say('«Ha già puntato. Se ne fa due, poi si confonde.»',N);continue}
   const s=await choose('Pescara – '+A.avv+'. Il signore dietro la tenda scrive a matita.',['Vince il Pescara, paga 1,9','Pareggio, paga 3,1','Vince '+A.avv+', paga 3,4','Niente'],'IL SIGNORE DIETRO LA TENDA');if(s===3)continue;
   const T=[50000,500000,2000000],t=await choose('«Quanto?»',T.map(fmtL).concat('Ci ho ripensato'),'IL SIGNORE DIETRO LA TENDA');if(t===3)continue;if(!paga(T[t])){await say('«Quelli non ce li ha. Si vede dalle scarpe.»','IL SIGNORE DIETRO LA TENDA');continue}
   v.pun={n:notte(),s:['1','X','2'][s],l:T[t],q:[1.9,3.1,3.4][s]};save();await say('«Segnato. Se vince viene qui. Se perde viene qui lo stesso, che si parla.»','IL SIGNORE DIETRO LA TENDA');continue}
  if(c===2){await say(pick(['«Nel Settantasette uno di Francavilla ha fatto tredici. Il giorno dopo aveva settantadue cugini.»','«La gente gioca l\'uno fisso sul Pescara. È un voto, mica una scommessa.»','«Mia moglie sogna i numeri. Peccato che qui servono le crocette.»']),N);continue}return}}
/* la sera si chiude: si sorteggia la colonna, si paga o si straccia. I soldi si ritirano alla ricevitoria */
function esitiSera(){const v=S.vizi;if(!v)return;const E=v.esito||[],n=notte();
 if(v.sch&&v.sch.n<n){const col=Array.from({length:13},segnoR),ok=[...v.sch.g].filter((c,i)=>c===col[i]).length,q=ok===13?48000000:ok===12?3200000:ok===11?250000:0;E.push(['La colonna vincente è '+col.join(' ')+'. Ne hai prese '+ok+(q?ok===13?'. TREDICI. Il signore dietro la tenda si alza in piedi.':'. Si vince.':'. La schedina serve ancora per accendere la stufa.'),q]);v.sch=null}
 const A=v.am;if(v.pun&&A&&(A.vista||v.pun.n<n)&&A.n===v.pun.n){const r=A.p>A.a?'1':A.p<A.a?'2':'X',ok=r===v.pun.s,q=ok?Math.round(v.pun.l*v.pun.q/1000)*1000:0;E.push(['Pescara – '+A.avv+' è finita '+A.p+' a '+A.a+'. '+(ok?'«Ha visto giusto. Conti pure, io l\'ho già fatto due volte.»':'«Peccato.» Il foglietto finisce in un cassetto pieno di foglietti.'),q]);v.pun=null}
 if(E.length){v.esito=E;if(E.some(e=>e[1])&&!v.avviso){v.avviso=1;toast('Alla ricevitoria vicino allo stadio hanno i risultati.')}}else v.avviso=0}

/* ---------------- l'amichevole: si guarda e basta. Nomi inventati ---------------- */
const AVV=['Dinamo Spalato','Stella di Zara','Selezione Marina Militare','Gran Sasso','Rappresentativa di Chieti','Olimpia Tirana'];
const ROSA=['Gattoni','Ciarlotti','Di Cicchio','Beninati','Boschetti','Gasparoni','Losetti','Paganucci','Rebonetti','Berlingozzi','De Martinis'],FUORI=['Kovačić','Petrić','Barbetti','Marušić','Colantuoni','Hoxhaj'];
function amichevole(){const v=VZ(),n=notte();if(v.am&&v.am.n===n)return v.am;esitiSera();const p=[0,1,1,2,2,3][Math.floor(Math.random()*6)],a=[0,0,1,1,2][Math.floor(Math.random()*5)],G=[];for(let i=0;i<p;i++)G.push(['P',pick(['Rebonetti','Rebonetti','Paganucci','Berlingozzi','Gasparoni','Ciarlotti'])]);for(let i=0;i<a;i++)G.push(['A',pick(FUORI)]);G.sort(()=>Math.random()-.5);return v.am={n,avv:AVV[(n*7+3)%AVV.length],p,a,g:G,vista:false}}
async function stadioMenu(){const A=amichevole(),N='BOTTEGHINO';if(A.vista)return say('I fari si stanno spegnendo uno alla volta. Un uomo raccoglie le bandierine del calcio d\'angolo. Domani se ne gioca un\'altra.','STADIO ADRIATICO');
 if(oraN()<6||S.clock>=24*60)return say('Il cancello è chiuso. Le amichevoli finiscono prima di mezzanotte. Torna domani sera.','STADIO ADRIATICO');
 const c=await choose('Amichevole estiva: Pescara – '+A.avv+'. Metà stadio è qui perché a casa fa caldo.',['Un biglietto di gradinata · L. 8.000','Un\'altra sera'],N);if(c)return;if(!paga(8000))return say('«Ottomila. Lo spettacolo è gratis, è la sedia che costa.»',N);
 S.ph='wait';A.vista=true;await filmato(filmPartita(A),false);S.clock=Math.min(24*60+40,Math.max(S.clock,20*60)+105);go('libero',true);esitiSera();save();
 await say(['Finisce '+A.p+' a '+A.a+'.',A.p>A.a?'Escono tutti piano, contenti di niente. Vincere d\'estate non serve, ed è per questo che è bello.':A.p<A.a?'«È calcio d\'agosto», dice uno. È giugno, ma nessuno lo corregge.':'Un pareggio. Il bambino della fila davanti dorme con la bandiera in mano.'],'STADIO ADRIATICO')}
/* tre storie in gradinata, una per atto: chi parla ti sta seduto accanto */
const GRAD={1:['IL SIGNORE CON IL CUSCINO','Questo cuscino era di mio padre. Lui veniva qui quando c\'erano le pecore, al posto della curva.','Quello col dieci è Berlingozzi. Corre poco, ma quando si ferma si fermano tutti a guardare dove.','Mia moglie dice che spreco le serate. Le ho detto: vieni. È venuta una volta e ha tifato per gli altri.','Lo senti che silenzio, prima di un calcio d\'angolo? Io vengo per quello.','Va bene così. Domani riporto il cuscino a casa, e domenica lo riporto qua.'],
 2:['IL RAGAZZO CON LA RADIOLINA','Mio fratello giocava coi primavera. Terzino. Lo chiamavano il Treno, perché passava una volta all\'ora.','Adesso sta a Rancitelli, non lo vedo mai. Se vinciamo gli telefono. È una scusa.','Rebonetti ha la faccia di uno che segna. Non è bello, è storto. I portieri si confondono.','La radiolina non prende niente, da qui. La porto perché fa compagnia.','Vabbè. Lo chiamo lo stesso, va\'.'],
 3:['LA SIGNORA DELLE GASSOSE','Trent\'anni che vendo gassose e non ho mai visto un gol intero. Li sento. Ormai li riconosco dal rumore.','Il mister nuovo, Galantone, fuma e parla di filosofia. Mio marito dice che andiamo in Serie A. Mio marito dice tante cose.','Quel ragazzino lì, Paganucci, ieri mi ha portato le casse su per le scale. Un gol suo lo guardo.','La gente d\'estate è più buona. O ha solo più sete.','Hanno spento un faro. Vuol dire che è ora: aiutami con le casse, vai.']};
function filmPartita(A){const st=GRAD[S.atto||1],X=97,Z=220,gol=[...A.g],sh=[],P=PARTITA(A),cam=[[[101.6,2,224],[101.6,1.9,222],[96.6,.1,219.6],[96.6,.1,218.6]],[[92.6,1.2,216.5],[92.7,1.1,218],[97,.2,219.4],[97.4,.2,220.4]],[[98.6,.6,217.4],[97.6,.5,217],[96.8,.25,213.4],[96.9,.25,213]],[[100.7,.6,218],[100.5,.55,219],[96.6,.2,219.8],[96.4,.2,220.6]],[[98.6,.6,222.6],[97.6,.5,223],[96.8,.25,226.6],[96.9,.25,227]]];
 const mette=(i,o)=>{const c=cam[i%cam.length];sh.push(Object.assign({da:c[0],a:c[1],guarda:c[2],verso:c[3],dur:6.2,ora:19*60+50,vuota:true,fermo:true,cast:C=>P.scena(C,o.gol)},o))};
 mette(0,{title:'STADIO ADRIATICO',sub:'Pescara – '+A.avv,dur:4.6});let k=1;for(let i=1;i<st.length;i++){mette(k++,{voce:st[i],chi:st[0],dur:Math.max(5.2,2.4+st[i].length*.045)});if(gol.length&&i<st.length-1){const g=gol.shift();P.conta(g);mette(g[0]==='P'?2:4,{gol:g,dur:6,voce:g[0]==='P'?'Rete! '+g[1]+'! '+P.pun():'Segna '+g[1]+'. '+P.pun(),chi:'L\'ALTOPARLANTE'})}}
 while(gol.length){const g=gol.shift();P.conta(g);mette(3,{gol:g,dur:5,voce:g[0]==='P'?'Rete! '+g[1]+'! '+P.pun():'Segna '+g[1]+'. '+P.pun(),chi:'L\'ALTOPARLANTE'})}
 mette(4,{dur:4,voce:'Il triplice fischio. Grazie di essere intervenuti, i cancelli sud sono aperti.',chi:'L\'ALTOPARLANTE'});return sh}
/* ventidue giocatori, un arbitro e un pallone: passaggi, corse, e il gol quando la sceneggiatura lo vuole */
function PARTITA(A){const M0=[93.5,213.6,100.5,226.4],F=[[.5,.04],[.16,.2],[.38,.15],[.62,.15],[.84,.2],[.25,.42],[.5,.36],[.75,.42],[.18,.66],[.5,.72],[.82,.66]],K=.34;let pp=0,aa=0,T0=0;
 return{conta(g){g[0]==='P'?pp++:aa++},pun:()=>'Pescara '+pp+', '+A.avv+' '+aa+'.',
  scena(C,gol){const L=[],pos=(s,i,b)=>{const[f,q]=F[i],x=M0[0]+(M0[2]-M0[0])*f,l=M0[3]-M0[1],z=s?M0[1]+l*q:M0[3]-l*q;return[x+(b?(b.x-97)*.32:0),clamp(z+(b?(b.z-220)*.5:0),M0[1]+.1,M0[3]-.1)]};
   for(const s of[0,1])for(let i=0;i<11;i++){const look=i?s?{shirt:'#c8372d',pants:'#f4f1ea',sleeve:'#c8372d'}:{shirt:i%2?'#5dade2':'#f4f7fa',pants:'#26569a',sleeve:'#5dade2'}:{shirt:s?'#e0b04a':'#3f8f5a',pants:'#1b1b1b'},q=cUomo(C,look,...pos(s,i),97,220);q.g.scale.setScalar(K);L.push({q,s,i,x:q.g.position.x,z:q.g.position.z,f:Math.random()*6})}
   const ar=cUomo(C,{shirt:'#15171c',pants:'#15171c'},97,221,97,220);ar.g.scale.setScalar(K);const pal=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,emissive:0x555555}));pal.castShadow=true;scene.add(pal);C.push(pal);
   const at=gol?(gol[0]==='P'?0:1):Math.random()<.6?0:1,pt=at?M0[3]-.1:M0[1]+.1;let h=L.find(p=>p.s===at&&p.i===(gol?9:6)),b={x:h.x,z:h.z,y:.06},da=null,pas=.7,tg=0,festa=false,r=0;if(gol){h.x=97+(Math.random()-.5)*2;h.z=at?M0[3]-3.6:M0[1]+3.6;b.x=h.x;b.z=h.z}
   return(t,dt)=>{if((r-=dt)<=0){r=.4;noise(.5,500+Math.random()*300,.5,(gol&&festa?.16:.045),'bandpass');if(!gol&&Math.random()<.04)sfx.fischio&&sfx.fischio(.25)}
    if(gol&&t>1.7&&!da&&!festa){da={x0:b.x,z0:b.z,x1:97+(Math.random()<.5?-.55:.55),z1:pt,t:0,d:.55,h:.28,g:1}}
    if(da){da.t+=dt;const k=Math.min(1,da.t/da.d);b.x=da.x0+(da.x1-da.x0)*k;b.z=da.z0+(da.z1-da.z0)*k;b.y=.06+Math.sin(k*Math.PI)*da.h;if(k>=1){if(da.g){festa=true;noise(1.6,900,.4,.3,'bandpass');noise(1.2,420,.5,.25,'bandpass')}else h=da.a;da=null;pas=.5+Math.random()*.9}}
    else if(!festa){b.x+=(h.x-b.x)*Math.min(1,dt*9);b.z+=(h.z+(h.s?.12:-.12)-b.z)*Math.min(1,dt*9);b.y=.06;if(!gol||t<1.2)if((pas-=dt)<=0){const s=Math.random()<.14?1-h.s:h.s,W=L.filter(p=>p!==h&&p.s===s&&p.i&&Math.hypot(p.x-b.x,p.z-b.z)<5.5),a=W.length?pick(W):null;if(a){const d=Math.hypot(a.x-b.x,a.z-b.z);da={x0:b.x,z0:b.z,x1:a.x,z1:a.z,t:0,d:.25+d*.13,h:d>3?.5:.04,a}}else pas=.4}}
    pal.position.set(b.x,b.y,b.z);
    for(const p of L){let[x,z]=pos(p.s,p.i,b);p.f+=dt;x+=Math.sin(p.f*.9)*.28;z+=Math.cos(p.f*.7)*.28;if(p===h&&!da)z+=p.s?1.1:-1.1;if(festa&&p.s===at&&p.i){x=h.x+Math.cos(p.i*.57*2)*.34;z=h.z+Math.sin(p.i*.57*2)*.34}else if(p.i&&!festa&&p!==h&&Math.hypot(p.x-b.x,p.z-b.z)<1.3&&p.s!==h.s){x=b.x;z=b.z}if(!p.i){x=97+clamp((b.x-97)*.35,-.6,.6);z=p.s?M0[1]+.25:M0[3]-.25}
     const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),v=Math.min(1.5,d*2.2);if(d>.04){p.x+=dx/d*v*dt;p.z+=dz/d*v*dt;p.q.g.rotation.y=Math.atan2(-dx,-dz)}p.q.anim(dt,v*2.4);p.q.g.position.set(p.x,festa&&p.s===at?Math.abs(Math.sin(t*9+p.i))*.09:0,p.z)}
    ar.g.position.set(97+(b.x-97)*.6+.9,0,b.z*.6+220*.4)}}}}
