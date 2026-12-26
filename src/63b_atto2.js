/* ===================== Atto II · Il Ferro di Cavallo, seconda parte (luglio 1984) =====================
   San Donato si prende la corte, qualcuno ha detto l'ora, e bisogna decidere che cosa raccontare al Saraceno. */
Object.assign(A2BACK,{n5:'n5',n6:'n6',n7:'n7',n8:'n8',n9:'n9'});
Object.assign(HEATCAP,{n5:1.9,n6:1.9,n7:1.9,n8:1.9});
const MARCHI=[];// segni in più sulla minimappa
const SARA={shirt:'#7c1d1d',pants:'#111',hair:'#1a1a1a'},PONTE={shirt:'#3b2f2a',pants:'#1f2937'},NANDO={shirt:'#c9c4b4',pants:'#4a4438',hair:'#6b6256',sleeve:'#c9c4b4'};
const RADIO=()=>PLACES.radio,BST=()=>PLACES.bar_sd;
const saraceno=(x,z)=>spawnPed('gang',x,z,{keep:true,look:SARA,wep:'pist',hostile:false,guardX:x,guardZ:z});
const aPiedi=()=>!PL.car;
/* pulizia tra una missione e l'altra: via comparse e segni, le auto della missione diventano auto qualsiasi */
function sgombra(auto){MARCHI.length=0;for(const k in M){const v=M[k];if(Array.isArray(v)){for(const p of v)if(p&&p.g&&VEH.includes(p))killVeh(p);else if(p&&p.sp&&PICKS.includes(p))takePick(p);else if(p&&p.p&&PEDS.includes(p)){if(p.dead)p.keep=false;else removePed(p)}}else if(v&&v.p&&PEDS.includes(v))removePed(v);else if(v&&v.g&&VEH.includes(v)){if(auto&&v!==PL.car)killVeh(v);else v.mission=false}delete M[k]}cabineVia()}
/* quando va storta: si dice perché e si riparte da un punto preciso */
async function rifaiQui(testo,ph,x,z){if(M.failing)return;M.failing=true;S.ph='wait';big('MISSIONE FALLITA');await new Promise(r=>setTimeout(r,1700));await choose(testo,['Riprova'],'MISSIONE FALLITA');if(PL.car)exitCarForce();sgombra(true);S.hp=Math.max(S.hp,80);S.heat=0;S.calmT=0;for(const v of[...VEH])if(v.kind==='police')killVeh(v);placeOnFoot(...freeSpotNear(x,z));go(ph)}
function atto2Parte2(){return(async()=>{await loadCard('NOVE GIORNI DOPO','PESCARA · LUGLIO 1984','San Donato si è preso la corte del Ferro di Cavallo in mezz\'ora, alle undici in punto, nell\'unico momento in cui sotto l\'arco non c\'era nessuno. Il Saraceno non crede ai momenti.',5600,()=>{if(PL.car)exitCarForce();sgombra(true);S.heat=0;S.calmT=0;S.hp=100;S.day=Math.max(S.day||0,30);S.clock=22*60+20;placeOnFoot(...freeSpotNear(27.5,157.5))});go('n5')})()}
async function atto2Riprendi(){const c=await choose('Il telefono del bar ha squillato tre volte in un\'ora. Cercano te, da Rancitelli.',['Vai a Rancitelli','Non ancora'],'BAR SPORT');if(c===0)atto2Parte2()}

/* ---------------------------------------------------------------- N5 · La corte: riprenderla e tenerla */
const nellaCorte=(x,z)=>x>16.5&&x<26&&z>160&&z<172;
function alleati(dt){for(const a of M.ami||[]){if(a.dead)continue;a.sp=(a.sp==null?1+Math.random():a.sp)-dt;if(a.sp>0)continue;let b=null,bd=10;for(const p of M.nem||[]){if(p.dead)continue;const d=Math.hypot(p.x-a.x,p.z-a.z);if(d<bd&&losClear(a.x,a.z,p.x,p.z)){bd=d;b=p}}a.sp=b?.9+Math.random()*.7:.3;if(!b)continue;
  a.ang=Math.atan2(-(b.x-a.x),-(b.z-a.z));a.p.aim=.5;sfx.gun('pist',.35);const ok=Math.random()<.45,j=()=>ok?0:(Math.random()-.5)*1.4;TRC.add(a.x,a.z,b.x+j(),b.z+j());if(ok)pedHurt(b,13,false,[(b.x-a.x)/bd,(b.z-a.z)/bd])}}
STEPS.n5={setup(){M.f=S.flags.n5vista?1:0;M.civ0=S.civ||0;M.nem=[];M.bfs=0;setMusic('ferro78');
  M.sar=saraceno(28.6,157.5);M.ami=[[27.4,160.5],[29.4,160.4]].map(([x,z])=>spawnPed('gang',x,z,{keep:true,look:PONTE,wep:'pist',hostile:false,guardX:x,guardZ:z}));
  for(const[x,z,t]of[[18.6,164.6,'sd'],[24.4,165.4,'sd'],[19.4,168.8,'sd'],[23.6,169.4,'sd'],[21.4,170.6,'sd_boss']])M.nem.push(spawnPed(t,x,z,{keep:true,guardX:x,guardZ:z,leash:[21.5,166.5,8.5]}));
  for(const p of[...PICKS])if(p.a2)takePick(p);M.cura=[addPick('hp',17.6,171.3,0,{life:Infinity,a2:1}),addPick('arm',25.4,171.3,0,{life:Infinity,a2:1})];
  if(!VEH.some(v=>v.mission))vicino('fiat131','#8a1c1c',31,157.5);setObj('Via Tavo: parla con il Saraceno',M.sar.x,M.sar.z);big('LA CORTE È LORO')},
 tick(dt){if(busy())return;const vivi=alive(M.nem);
  if(M.f===0){setObj('Via Tavo: parla con il Saraceno',M.sar.x,M.sar.z);if(M.t||!aPiedi()||!nearXZ(M.sar.x,M.sar.z,2))return;M.t=true;(async()=>{
    await say(['Alle undici cambia il palo. Tre minuti, e sotto l\'arco non c\'è nessuno. San Donato è entrato in quei tre minuti.','Stanotte la corte torna del Ponte. Sono in cinque, armati, e là sopra ci abita la gente: guarda dove spari.'],'IL SARACENO');
    const c=await choose('Entri per primo tu.',['«E gli altri?»','«Lo sapevano, a che ora»','Andare'],'IL SARACENO');await say(c===0?'Gli altri stanno sull\'arco e ti coprono. Gli altri hanno famiglia.':c===1?'Lo sapevano. Una cosa alla volta: prima la corte, poi la lingua.':'Così mi piaci.','IL SARACENO');
    if(!(S.ammo.pist>40)){giveWeapon('pist',60);toast('Ricevuto: BERETTA 9MM · 60 colpi')}S.flags.n5vista=true;M.f=1;save()})();return}
  // il fronte: gli uomini del Ponte avanzano fin sotto l'arco quando entri
  if((M.bfs-=dt)<=0){M.bfs=.5;const[px,pz]=ppos();bfsW(Math.floor(px),Math.floor(pz))}
  if(M.f>=1&&!M.av&&nearXZ(21.5,161,5)){M.av=true;M.ami.forEach((a,i)=>{a.guardX=20.4+i*2.2;a.guardZ=161.6})}
  if(M.av)alleati(dt);
  if(M.f===1){const n=vivi.length;setObj(n?'Riprendi la corte: '+n+(n===1?' rimasto':' rimasti'):'',21.5,167);if(nellaCorte(PL.x,PL.z)&&aPiedi()&&!M.al){M.al=true;for(const p of vivi)if(Math.hypot(p.x-PL.x,p.z-PL.z)<9)p.alert=true;setMusic('questura')}
   if(!n){M.f=2;M.at=5;toast('Alle finestre si spengono le luci, una dopo l\'altra. Nella corte resta solo l\'odore.');setObj('Resta nella corte: tornano',21.5,167)}return}
  // due ondate, una per lato della Tiburtina: arrivano in macchina e scendono all'arco
  if(M.f===2||M.f===3){const w=M.f===2?0:1;setObj(vivi.length?'Tieni la corte: '+vivi.length+' ancora in piedi':'Tieni la corte: arrivano da '+(w?'Portanuova':'San Donato'),21.5,167);
   if(M.at>0){if((M.at-=dt)<=0){big(w?'ANCORA LORO':'ARRIVANO GLI ALTRI');M.auto=autista(w?'fiat238':'fiat131',w?'#3f5a45':'#1f7a4d',w?6:50,158.5,w?17:26,158.6,6.6);M.arr=13}return}
   if(M.arr>0){M.arr-=dt;const v=M.auto,ok=v&&VEH.includes(v),qui=ok&&Math.hypot(v.x-21.5,v.z-158.6)<8;if(qui||M.arr<=0||!ok){M.arr=0;let x=w?16:27,z=158.6;if(ok){x=v.x;z=v.z;v.kind='parked';v.rot=null;v.vf=v.vl=0;v.J=0}
     for(let i=0;i<(w?4:3);i++){const[a,b]=freeSpotNear(x+(i%2?1.4:-1.4),z+1.4+(i>1?.8:0));M.nem.push(spawnPed(i===3?'sd_boss':'sd',a,b,{keep:true,alert:true,fiuta:true}))}}return}
   if(!vivi.length){if(!w){M.f=3;M.at=6;toast('Dieci secondi di silenzio. Qualcuno al terzo piano rimette a posto i gerani.')}else M.f=4}
   else if(!nearXZ(21.5,166,30)){M.fuga=(M.fuga||0)+dt;if(M.fuga>1)setHint('Torna nella corte, o se la riprendono');if(M.fuga>14)return rifaiQui('Hai lasciato la corte. San Donato ci ha messo due minuti, stavolta senza bisogno dell\'orologio.','n5',30,157.5)}else M.fuga=0;return}
  if(M.f===4){const v=M.auto&&VEH.includes(M.auto)?M.auto:{x:17,z:158.6};setObj('Una radio è rimasta accesa: vai all\'auto di San Donato',v.x,v.z);if(!nearXZ(v.x,v.z,2.6)||M.t2)return;M.t2=true;(async()=>{
    await say(['Il quadro è acceso. Radio Libera, le dediche della notte.','«...e questa, come ogni notte, è per gli amici di Via Tavo. Alle undici in punto. Da chi vi vuole bene.»'],'L\'AUTORADIO');
    await say(['Hai capito come glielo dicono? Con le dediche. Come i fidanzati.','E io so pure chi. Il ragazzo del gettone, che sta in ospedale con la bocca aperta e niente da fare.'],'IL SARACENO');
    const c=await choose('Ti guarda. Aspetta che tu dica di sì.',['«Gettone dorme da nove giorni»','«Trovo io chi parla»','Non dire niente'],'IL SARACENO');S.flags.difeso=c;
    await say(c===0?'Uno che dorme non fa telefonate. Forse. Portami un nome migliore, allora.':c===1?'Hai tempo fino a domani notte. Poi un nome lo trovo io, e il suo è già scritto.':'Chi sta zitto è già d\'accordo. Però vai a sentire, alla radio. Voglio essere educato.','IL SARACENO');
    const g=(S.civ||0)-M.civ0;S.flags.corteCivili=g;if(g>0)await say('E hai preso uno che abitava qui. Quello non me lo chiede San Donato: me lo chiede sua moglie.','IL SARACENO');
    S.lire+=3000000;big('+ L. 3.000.000');const q=freeSpotNear(31,157.5);sgombra(false);vicino('a112','#f2c230',q[0],q[1]);go('n6')})()}}};

/* ---------------------------------------------------------------- N6 · La dedica: una voce al telefono, tre cabine */
const CABT=[],CABD=[
 {k:'staz',n:'la stazione',x:79.5,z:78.8,i:['«Scusa, parla più forte, qui c\'è un chiasso.»','Sotto la voce c\'è una campanella che non smette, e poi un treno. La stazione.']},
 {k:'lung',n:'il lungomare',x:119.2,z:109.5,i:['«C\'è un vento che mi porta via le parole.»','Sotto la voce c\'è il mare, e un juke-box di stabilimento. Il lungomare.']},
 {k:'piaz',n:'Piazza Salotto',x:90.5,z:90.5,i:['«Aspetta, c\'è gente che passa.»','Sotto la voce ci sono bambini, un pallone, un cameriere che chiama i tavoli. Piazza Salotto.']}];
function cabineVia(){for(const c of CABT)scene.remove(c.g);CABT.length=0;MARCHI.length=0}
function cabine(){cabineVia();for(const d of CABD){const[x,z]=freeSpotNear(d.x,d.z),g=new THREE.Group(),b=(w,h,p,y,c,e)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,p),new THREE.MeshStandardMaterial({color:c,roughness:.5,emissive:e||0,emissiveIntensity:e?.9:0,transparent:!!e,opacity:e?.55:1}));m.position.y=y;m.castShadow=true;g.add(m)};
  b(.86,.1,.86,.05,0x8c8f94);b(.78,1.75,.78,.97,0xbfd8e6,0x4a6a78);b(.88,.2,.88,1.94,0xd9a520);
  const cv=canvas(256,72),q=cv.getContext('2d');q.font='34px Bungee,sans-serif';q.fillStyle='rgba(8,12,22,.92)';q.fillRect(28,6,200,58);q.strokeStyle='#ffd166';q.lineWidth=4;q.strokeRect(28,6,200,58);q.fillStyle='#ffd166';q.textAlign='center';q.textBaseline='middle';q.fillText('CABINA',128,36);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(cv),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));s.scale.set(3.4,.96,1);s.position.y=3;s.renderOrder=20;g.add(s);g.position.set(x,0,z);scene.add(g);CABT.push({d,x,z,g,s,visto:false})}}
STEPS.n6={setup(){sgombraPed();cabineVia();M.f=S.flags.n6vista?1:0;const q=RADIO();setMusic('londraNoir');if(!M.lor||!PEDS.includes(M.lor))M.lor=spawnPed('gett',q.x+.5,q.z-.4,{keep:true,guardX:q.x+.5,guardZ:q.z-.4,look:{shirt:'#d8566a',pants:'#22304a',hair:'#2a1712'}});big('LA DEDICA');objAt('radio','Radio Libera, sui Colli: chiedi chi manda le dediche')},
 tick(dt){if(busy())return;const L=M.lor;if(M.f<2){objAt('radio',M.f?'Torna a Radio Libera: la telefonata sta per arrivare':'Radio Libera, sui Colli: chiedi chi manda le dediche');if(M.t||!aPiedi()||!nearXZ(L.x,L.z,2))return;M.t=true;(async()=>{
    if(!S.flags.n6vista){await say(['Se sei della SIAE non c\'è nessuno. Se sei uno che chiede le dediche, siamo pieni fino ad agosto.'],'LOREDANA');const c=await choose('Ha trent\'anni, le cuffie al collo e un mixer tenuto insieme col nastro.',['«Chi chiama per Via Tavo?»','«C\'è gente che si è fatta male»'],'LOREDANA');
     await say(c===0?'Uno educato. Chiama ogni notte, dice due parole e riattacca. Io leggo quello che mi dicono, non faccio la spia.':'...Io pensavo che fosse una storia d\'amore. Giuro.','LOREDANA')}
    await say(['Chiama sempre da una cabina, mai la stessa: si sente la moneta che cade. In giro ce ne sono tre: stazione, lungomare, Piazza Salotto.','Tra un minuto telefona. Io lo tengo in linea quanto posso, tu ascolta la radio e corri. Dai rumori si capisce dov\'è.'],'LOREDANA');
    S.flags.n6vista=true;save();cabine();for(const c of CABT)MARCHI.push({x:c.x,z:c.z,t:'T',col:'#ffd166',c});M.giusta=CABT[Math.floor(Math.random()*3)];M.t0=0;M.f=2;M.tm=150;if(!PL.car&&!VEH.some(v=>v.mission&&dist2P(v.x,v.z)<25))vicino('a112','#f2c230',PL.x,PL.z);big('È IN LINEA')})();return}
  M.t0+=dt;M.tm-=dt;const s=Math.max(0,Math.ceil(M.tm)),T=Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),I=M.giusta.d.i;
  if(M.t0>5&&!M.i1){M.i1=true;toast('Radio Libera, la voce al telefono: '+I[0])}if(M.t0>24&&!M.i2){M.i2=true;toast(I[1])}
  if(M.t0>58&&!M.i3){M.i3=true;toast('Loredana, in onda: «E dimmi, com\'è la serata lì da te?» La voce ride, ma ha fretta.')}
  setObj('Trova la cabina prima che riattacchi · '+T+(M.i2?' · '+M.giusta.d.n:' · ascolta la radio'),M.i2?M.giusta.x:null,M.i2?M.giusta.z:null);
  if(M.tm<=0){const q=RADIO();return rifaiQui('Ha riattaccato. Loredana ha messo su un lento, che dura quattro minuti e non serve a niente.','n6',q.x-2,q.z)}
  for(const c of CABT)if(!c.visto&&nearXZ(c.x,c.z,4.2)){if(c!==M.giusta){c.visto=true;c.s.visible=false;MARCHI.splice(MARCHI.findIndex(m=>m.c===c),1);toast('La cornetta è al suo posto. Qui stasera non ha chiamato nessuno.');continue}
   S.flags.cab=c.d.k;(async()=>{S.ph='wait';M.con=spawnPed('gett',c.x+.9,c.z+.3,{keep:true,look:NANDO,guardX:c.x+.9,guardZ:c.z+.3});await say(['Un uomo in camicia chiara riattacca, conta le monete rimaste e se le rimette in tasca una per una.','Lo conosci. È Nando, quello che tiene i conti del Saraceno. Dodici anni di quaderni senza una macchia.'],'');removePed(M.con);M.con=null;cabineVia();go('n7')})();return}}};
function sgombraPed(){for(const k of['sar','get','lor','con']){const p=M[k];if(p&&p.p&&PEDS.includes(p))removePed(p);if(k!=='lor')delete M[k]}for(const k of['ami','nem'])if(M[k]){for(const p of M[k])if(PEDS.includes(p)){if(p.dead)p.keep=false;else removePed(p)}delete M[k]}}

/* ---------------------------------------------------------------- N7 · Il ragioniere: seguirlo senza farsi vedere */
const postoCab=()=>{const d=CABD.find(c=>c.k===S.flags.cab)||CABD[0];return[d.x,d.z]};
STEPS.n7={setup(){const[x,z]=postoCab();sgombraPed();if(M.merc&&VEH.includes(M.merc)&&M.merc!==PL.car)killVeh(M.merc);M.sosp=0;M.perso=0;M.via=false;M.fr=0;setMusic('londraNoir');
   M.giri=[[37,185.5]];M.t0=0;M.merc=autista('mercedes','#1f3a5f',x,z,117.5,126,4.9);if(M.merc){M.merc.kind='parked';M.merc.hp0=M.merc.hp}
   if(!PL.car&&!VEH.some(v=>v!==M.merc&&v.mine&&dist2P(v.x,v.z)<22))vicino('a112','#f2c230',PL.x,PL.z);big('IL RAGIONIERE')},
 tick(dt){const v=M.merc;if(busy())return;if(!v||!VEH.includes(v)||v.kind==='wreck'||v.kind==='player')return rifaiQui('Nando non arriva da nessuna parte, così. E tu non saprai mai dove stava andando.','n7',...postoCab());
  const d=dist2P(v.x,v.z);if(M.via&&v.rot&&v.end&&M.giri.length&&v.rot[LANE.key(...v.end)]<=1){v.rot=rotteVerso(...M.giri.shift());toast('Allunga dal lungomare. O gli piace il mare, o controlla se qualcuno lo segue.')}
  if(!M.via){setObj(PL.car?'Avvicinati alla Mercedes blu di Nando':'Prendi una macchina: Nando sta per partire',v.x,v.z);if(PL.car&&d<17&&(M.att=(M.att||0)+dt)>1.2){M.via=true;v.kind='traffic';v.spd=0;toast('Parte. Stagli dietro, ma non addosso: guarda sempre lo specchietto.')}return}
  if(v.kind==='parked'&&!M.arr)return rifaiQui('L\'hai tamponato. Nando è sceso, ti ha guardato in faccia, e domani lo sa anche il Saraceno.','n7',...postoCab());
  if(v.hp<v.hp0-3){v.hp0=v.hp;M.sosp+=.45;toast('L\'hai toccato. Nando ha alzato gli occhi allo specchietto.')}
  M.t0+=dt;if(M.t0<6);else if(PL.car&&d<4.6)M.sosp+=dt*.22;else if(d<6.5)M.sosp+=dt*.03;else M.sosp=Math.max(0,M.sosp-dt*.08);if(lvl()>0)M.sosp+=dt*.05;
  if(d>30)M.perso+=dt;else M.perso=Math.max(0,M.perso-dt*2);
  const st=d<4.6?'troppo vicino':d>24?'lo stai perdendo':'distanza giusta';setObj('Segui Nando: '+st+(M.sosp>.35?' · sospetto '+Math.min(99,Math.round(M.sosp*100))+'%':''),v.x,v.z);
  if(M.sosp>=1)return rifaiQui('Ha fatto tre volte il giro dello stesso isolato e poi è tornato a casa. Ti ha visto.','n7',...postoCab());
  if(M.perso>9)return rifaiQui('Hai perso la Mercedes. Ce n\'è una uguale ogni due medici.','n7',...postoCab());
  const F=[[75,'Guida come tiene i conti: piano, dritto, senza un errore.'],[45,'Portanuova finisce qui. Casa sua era due strade fa.'],[20,'San Donato. Uno del Ponte, qui, di notte, da solo.']],r=v.end?v.rot[LANE.key(...v.end)]:0;if(!M.giri.length&&M.fr<F.length&&r>=0&&r<F[M.fr][0]){toast(F[M.fr][1]);M.fr++}
  if(!M.giri.length&&Math.hypot(v.x-37,v.z-185.5)<4.5&&!M.arr){M.arr=true;v.kind='parked';v.rot=null;v.vf=v.vl=0;v.J=0;S.ph='wait';if(PL.car)PL.car.vf=0;(async()=>{
    await say(['Si ferma davanti al Bar Totocalcio. Scende con una busta sotto il braccio.','Sulla porta c\'è Zi\' Rocco, che a San Donato non si alza in piedi per nessuno. Stasera s\'è alzato.'],'SAN DONATO');
    await say(['La Mercedes è rimasta aperta. Sul sedile c\'è un quaderno: di qua i turni di Via Tavo, con gli orari. Di là, tre pagine di debiti alla bisca del lungofiume.','In fondo, un\'altra calligrafia: «Comprato tutto noi. San Donato.»'],'IL QUADERNO');
    const c=await choose('Dodici anni di quaderni, e l\'ultimo è questo.',['Prendere il quaderno','Lasciarlo dov\'è'],'');S.flags.quaderno=c===0;await say(c===0?'Pesa come un quaderno di scuola.':'Un uomo così non ha bisogno che gli si rubi anche questo.','');
    const p=[v.x,v.z];M.merc=null;v.mission=false;S.flags.n8vista=false;sgombra(false);go('n8')})()}}};

/* ---------------------------------------------------------------- N8 · Un nome: cosa si racconta al Saraceno, sul molo */
const MOLO=[125.5,151.6];
STEPS.n8={setup(){sgombraPed();M.sar=saraceno(...MOLO);setMusic('ferro78');setObj('Il Saraceno ti aspetta sul molo nord, al trabocco',...MOLO);if(!PL.car&&!VEH.some(v=>v.mine&&dist2P(v.x,v.z)<20))vicino('fiat131','#8a1c1c',PL.x,PL.z);if(!S.flags.n8vista){S.flags.n8vista=true;toast('Il Saraceno mangia sul molo, al trabocco. Vuole un nome prima del secondo.')}},
 tick(){if(busy())return;setObj('Il Saraceno ti aspetta sul molo nord, al trabocco',M.sar.x,M.sar.z);if(M.t||!aPiedi()||!nearXZ(M.sar.x,M.sar.z,2))return;if(lvl()>0){setHint('Con una volante dietro no: prima seminala');return}M.t=true;(async()=>{
   await say(['Siediti. Le vongole sono finite, ma il vino no.','Allora. Chi è che manda le dediche?'],'IL SARACENO');
   const o=['«Nando.»','«Non l\'ho trovato.»','«Gettone.»'],c=await choose(S.flags.quaderno?'Il quaderno è nella tua giacca. Lui non lo sa.':'La bisca, i debiti, Zi\' Rocco sulla porta. Lo sai solo tu.',o,'IL SARACENO');S.flags.nome=['nando','nessuno','gettone'][c];
   if(c===0){await say(S.flags.quaderno?['Sfoglia. Legge le tre pagine, piano, fino in fondo. Poi chiude.','Dodici anni. Mi ha tenuto a battesimo la femmina.']:['Nando. Mi ha tenuto a battesimo la femmina.','Se me lo dici senza un pezzo di carta, me lo dici sulla tua faccia. Va bene. Ci metto la tua faccia.'],'IL SARACENO')}
   else if(c===1)await say(['Non l\'hai trovato. Tu, che hai trovato una Spider sotto un telo.','Allora per adesso il nome resta quello che avevo io. Un letto d\'ospedale non scappa.'],'IL SARACENO');
   else await say(['Non chiede niente. Si versa il vino e annuisce, come uno che aveva ragione da nove giorni.','Bravo. Quando esce ne parliamo. Se esce.'],'IL SARACENO');
   await say(['Adesso San Donato. Al Bar Totocalcio tengono la cassa della settimana: venti milioni, in un borsone da calcio.','Li prendi stanotte. Non per i soldi: per l\'orologio. Voglio che anche loro si chiedano chi ha parlato.'],'IL SARACENO');
   if(!(S.ammo.mitra>30)){giveWeapon('mitra',84);toast('Ricevuto: MITRA · 84 colpi')}M.sar.keep=false;delete M.sar;go('n9')})()}};

/* ---------------------------------------------------------------- N9 · La cassa di San Donato e i ponti chiusi */
const PONTI=[[81.5,144.5],[68.5,144.5]];
STEPS.n9={setup(){sgombraPed();sgombra(false);for(const v of[...VEH])if(v.bloc)killVeh(v);S.loot=0;M.f=0;M.nem=[];M.bfs=0;const q=BST();
   for(const[x,z,t]of[[40.6,185.6,'sd'],[44.6,186.4,'sd'],[43.4,187.4,'sd'],[39.4,187.3,'sd'],[42.6,185.5,'sd_boss']])M.nem.push(spawnPed(t,x,z,{keep:true,guardX:x,guardZ:z,leash:[42,186,9],look:t==='sd_boss'?{shirt:'#e6dcc6',pants:'#2a2a2a',hair:'#bdbdbd'}:undefined}));
   if(!PL.car&&!VEH.some(v=>v.mine&&dist2P(v.x,v.z)<20))vicino('alfetta','#2b2f38',PL.x,PL.z);setMusic('questura');big('LA CASSA');objAt('bar_sd','Bar Totocalcio, San Donato: prendi il borsone con la cassa')},
 tick(dt){if(busy())return;const q=BST(),vivi=alive(M.nem);if((M.bfs-=dt)<=0){M.bfs=.5;const[px,pz]=ppos();if(nearPlace('bar_sd',40))bfsW(Math.floor(px),Math.floor(pz))}
  if(M.f===0){if(!M.al&&nearPlace('bar_sd',9)){M.al=true;for(const p of vivi)p.alert=true;toast('«Quello è del Ponte! Rocco, è del Ponte!»')}
   objAt('bar_sd',vivi.length>1?'Bar Totocalcio: '+vivi.length+' di San Donato in piedi':'Prendi il borsone davanti alla porta del bar');
   if(!aPiedi()||!nearPlace('bar_sd',1.5))return;if(vivi.length>1){setHint('Troppi, qui davanti: prima fai spazio');return}
   setHint(isTouch?'Tocca ENTRA: prendi il borsone':'Prendi il borsone · E');labB='PRENDI';if(!PRESSED('ENTER'))return;
   M.f=1;S.loot=20000000;sfx.jingle();big('BLOCCO STRADALE');addHeat(Math.max(0,3-S.heat));spawnCD=4;toast('Un borsone da calcio, venti milioni e una maglia sudata. Qualcuno, da una finestra, ha chiamato i Carabinieri.');
   setTimeout(()=>{if(S&&S.ph==='n9')toast('Hanno chiuso il ponte del Corso e quello della stazione. Per passare il fiume restano i ponti dell\'ovest, o il porto. Le carrozzerie stanotte hanno la serranda giù.')},5200);
   M.blc=[];for(const[x,z]of PONTI)for(const[dx,id]of[[-.6,'pantera'],[.9,'gazzella']]){const v=newVeh('parked',id,null,x+dx,z+dx*.9,1.35);v.mission=v.bloc=true;M.blc.push(v)}return}
  // si torna a Zanni: l'Autosilo apre anche con le volanti in giro, purché nessuna ti veda entrare
  const v=PL.car,qui=nearPlace('autosilo',4);
  setObj('Porta la cassa all\'Autosilo di Zanni'+(lvl()>0?' senza volanti addosso':''),DOOR('autosilo').x+.5,DOOR('autosilo').z+.5);
  if(!qui||v&&Math.abs(v.vf)>1.5||M.fine)return;if(lvl()>0&&policeNear(11)){setHint('Ti vedono entrare: portale via di qui e torna');return}
  M.fine=true;S.ph='wait';S.heat=0;for(const o of[...VEH])if(o.kind==='police')killVeh(o);for(const p of[...PEDS])if(p.team==='cop')removePed(p);(async()=>{
   await say(['La serranda scende dietro di te. Le sirene passano, rallentano, vanno via.','Venti milioni. E una maglia col sette. Questa la tieni tu.'],'IL SARACENO');S.loot=0;S.lire+=8000000;big('+ L. 8.000.000');
   const N=S.flags.nome;await say(N==='nando'?['Nando stasera non è venuto a chiudere i conti. Ha lasciato le chiavi e gli occhiali. Ho mandato uno a casa sua: c\'era il caffè sul fuoco.','Se n\'è andato con le sue gambe. Dodici anni valgono questo. Uno di più, no.']:N==='nessuno'?['Nando dice che i conti tornano. Dice che non ha mai visto una settimana così pulita.','Lo ascolti parlare. Ti guarda una volta sola, e sorride come uno che ha visto una Mercedes nello specchietto.']:['Nando chiude il quaderno nuovo e dice che i conti tornano.','Il Saraceno ha chiesto a qualcuno il numero della stanza, al Santo Spirito. Così, per mandare dei fiori.'],N==='nando'?'IL SARACENO':'AUTOSILO ZANNI');
   await finaleA2()})()}};
async function finaleA2(){await loadCard('L\'ALBA','RANCITELLI · VIA TAVO','Alle cinque e mezza i lampioni si spengono tutti insieme. Sotto l\'arco c\'è già qualcuno.',3800,()=>{if(PL.car)exitCarForce();sgombra(true);S.heat=0;S.clock=29*60;S.hp=100;setObj('');placeOnFoot(22.2,162.8);
   M.fila=[];[{shirt:'#5b6472'},{shirt:'#7b5a44'},{shirt:'#3f5d4d'},{shirt:'#8a8f98'},{shirt:'#54476b'},{shirt:'#6b4a3a'},{shirt:'#4a5a6b'}].forEach((l,i)=>{const p=spawnPed('gett',24.4,162.6+i*.85,{keep:true,guardX:24.4,guardZ:162.6+i*.85,look:Object.assign({pants:'#2b2f38'},l)});p.ang=Math.PI;M.fila.push(p)})});
 await say(['La corte è del Ponte. L\'hai ripresa tu.','La fila c\'è ancora. Ha solo cambiato portone.'],'VIA TAVO');
 await say(S.flags.telefonata?['Dal balcone coi gerani una donna ti chiede se sei quello dell\'ospedale. Il figlio le ha telefonato, dice. Una volta. Si sentiva che sorrideva.']:['Dal balcone coi gerani una donna ti chiede se conosci Tonino. È da maggio che non chiama. Dici che adesso c\'è un telefono, nel corridoio dove sta.'],'LA MADRE DI GETTONE');
 const c=await choose('In tasca hai otto milioni.',['Lasciarle una parte nel cesto','Darle solo un gettone','Andare via'],'');S.flags.cesto=c;
 if(c===0){S.lire=Math.max(0,S.lire-2000000);await say('Il cesto sale piano. Lei guarda dentro, poi guarda te. Non ringrazia, e fa bene.','')}else if(c===1){S.flags.gettoni=(S.flags.gettoni||0)+1;await say('«E mo\' a chi lo chiamo?» Però lo stringe.','LA MADRE DI GETTONE')}else await say('Arrivi all\'arco. Nella fila qualcuno si sposta per farti passare, come si fa con quelli importanti.','');
 S.flags.atto2=true;sgombra(true);go('libero',true);S.clock=29*60;const N={nando:'Hai fatto il nome di Nando.',nessuno:'Non hai fatto nomi.',gettone:'Hai fatto il nome di Gettone.'}[S.flags.nome]||'';
 schedaFine('ATTO II · IL FERRO DI CAVALLO','Pescara, luglio 1984. La corte è tornata al Ponte e la cassa di San Donato ha cambiato quartiere. '+N,[['Lire in tasca',fmtL(S.lire)],['Gettoni dati',S.flags.gettoni||0],['Collezione',S.coll.length+'/'+NMOD],['Arresti · Ricoveri',S.busted+' · '+S.wasted]],
  'L\'Atto III sarà nel 1986: il corridoio del Santo Spirito, la bisca del lungofiume e un conto da pagare. Le tue scelte restano nel salvataggio. Intanto Pescara, estate 1984, è tua.',[['bEnd','RESTA NEL 1984',()=>{JUKE.stop(1200);chiudiFine()}]])}
