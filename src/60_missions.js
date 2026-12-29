/* ===================== Atto I · Italia Campione (domenica 11 luglio 1982) ===================== */
const M={};// entità della missione in corso
const DOOR=k=>PLACES[k];
const nearPlace=(k,r)=>{const q=PLACES[k];if(!q)return false;const[px,pz]=ppos();return Math.hypot(q.x+.5-px,q.z+.5-pz)<r};
const OBJ={};// destinazione e testo
function setObj(txt,tx,tz){OBJ.soft=false;OBJ.txt=txt;OBJ.x=tx;OBJ.z=tz;const o=$('#obj');o.hidden=!txt;const t=$('#objt');if(t.textContent!==(txt||''))t.textContent=txt||''}
const objAt=(k,txt)=>{const q=PLACES[k];setObj(txt,q.x+.5,q.z+.5)};
/* la finale del Bernabéu minuto per minuto (ora italiana: calcio d'inizio alle 20:00, intervallo di un quarto d'ora) */
const MATCH=[
 {t:20*60,big:"CALCIO D'INIZIO",txt:"Madrid, Bernabéu: Italia – Germania Ovest. Pescara è chiusa in casa davanti al televisore.",radio:"Fischio d'inizio della finale del Mundial"},
 {t:20*60+25,big:"25' · RIGORE SBAGLIATO",txt:"Rigore per l'Italia: Cabrini lo manda fuori. Ancora 0-0.",radio:"25' · Cabrini sbaglia il rigore, 0-0"},
 {t:20*60+46,big:"FINE PRIMO TEMPO · 0-0",txt:"Intervallo. Qualcuno esce sul balcone a fumare.",radio:"Fine primo tempo: Italia 0 – Germania Ovest 0"},
 {t:21*60+1,big:"SECONDO TEMPO",txt:"Si riparte. Le strade tornano vuote.",radio:"Inizia il secondo tempo"},
 {t:21*60+12,big:"57' · GOL DI PAOLO ROSSI!",txt:"Italia 1 – Germania Ovest 0. Di testa, su cross di Gentile.",radio:"57' · ROSSI! Italia 1-0",goal:1},
 {t:21*60+24,big:"69' · GOL DI TARDELLI!",txt:"Italia 2 – Germania Ovest 0. Sinistro dal limite, e poi quell'urlo.",radio:"69' · TARDELLI! Italia 2-0",goal:1},
 {t:21*60+36,big:"81' · GOL DI ALTOBELLI!",txt:"Italia 3 – Germania Ovest 0. Pertini in tribuna è in piedi.",radio:"81' · ALTOBELLI! Italia 3-0",goal:1},
 {t:21*60+38,big:"83' · BREITNER, 3-1",txt:"Breitner accorcia per la Germania Ovest. Italia 3 – 1.",radio:"83' · Breitner: Italia 3-1"},
 {t:21*60+47,big:"CAMPIONI DEL MONDO!",txt:"Fischio finale: Italia campione del mondo! Pescara si riversa in strada: caroselli, clacson, bandiere.",radio:"Campioni del mondo! Campioni del mondo! Campioni del mondo!",final:1}];
const matchOn=()=>S&&!S.day&&!(S.atto>=2)&&S.clock>=20*60&&S.clock<21*60+47;
const STEPS={};// fasi: setup e tick
const go=(ph,silent)=>{if(ph==='m2'||ph==='m2b'||ph==='m2fuga')snap(ph);if(ph!=='libero')S.next=null;S.ph=ph;const st=STEPS[ph];if(st&&st.setup)st.setup(silent);save()};
function findFree(x,z,r){for(let t=0;t<80;t++){const a=Math.random()*6.283,d=Math.random()*r,tx=Math.floor(x+Math.cos(a)*d),tz=Math.floor(z+Math.sin(a)*d);if(walkable(tx,tz)&&!TREES.has(tz*W+tx)&&!vehAt(tx+.5,tz+.5,0.3)&&T(tx,tz)!=='R')return[tx+.5,tz+.5]}return freeSpotNear(x,z)}
function parkMission(id,c,k,near){const q=PLACES[k],p=parkNear(q.x+.5,q.z+.5,near||9);let v;if(p){p.used=true;v=newVeh('parked',id,c,p.x,p.z,p.ang)}else{const[x,z]=freeSpotNear(q.x+2,q.z+1);v=newVeh('parked',id,c,x,z,0)}v.mission=true;return v}
const crew=(team,k,n,o)=>{const q=PLACES[k],out=[];for(let i=0;i<n;i++){const[x,z]=findFree(q.x+.5,q.z+.5,4);out.push(spawnPed(team,x,z,Object.assign({keep:true,guardX:x,guardZ:z},o||{})))}return out};
const alive=a=>(a||[]).filter(p=>!p.dead&&!p.remove);
function clearMission(){for(const k in M){const v=M[k];if(Array.isArray(v))for(const p of v){if(p&&p.p)p.keep=false}else if(v&&v.g&&v.kind!=='player'&&!v.mine){}delete M[k]}}
/* ---------------- intro al Bar Sport ---------------- */
STEPS.intro={setup(){const q=DOOR('bar_n');placeOnFoot(q.x+.5,q.z+.5);
 M.sar=spawnPed('gang',q.x-.9,q.z+.5,{keep:true,look:{shirt:'#7c1d1d',pants:'#111',hair:'#1a1a1a',baffi:true},wep:'pist',hostile:false});M.sar.ang=Math.PI/2;M.sar.guardX=M.sar.x;M.sar.guardZ=M.sar.z;
 objAt('bar_n','Parla con il Saraceno, davanti al Bar Sport');M.talk=false},
 tick(){if(M.sar)setObj(OBJ.txt,M.sar.x,M.sar.z);if(M.talk||!M.sar||busy())return;if(Math.hypot(M.sar.x-PL.x,M.sar.z-PL.z)<1.8&&!PL.car){M.talk=true;(async()=>{
  await say(['Eccoti. Siediti, no anzi, resta in piedi: non c\'è tempo.','Stasera tutta Pescara sta incollata alla televisione. Le volanti pure.','Le strade sono vuote fino al fischio finale. E noi lavoriamo.'],'IL SARACENO');
  const n=await choose('Come ti chiamano, al Ponte?',['il Biondo','Zampa','Tarzan','il Ragioniere'],'IL SARACENO');S.nick=['il Biondo','Zampa','Tarzan','il Ragioniere'][n];
  await say(['Bene, '+S.nick+'. Primo lavoro facile: in centro, lungo i binari, vicino a Via Teramo, c\'è la falegnameria di Vincenzo.','Ha un\'Alfa Spider rossa sotto il telo, se la tiene come una sposa. Me la porti all\'Autosilo di Zanni.','Tieni questa. È una Beretta. Non fare il fenomeno.'],'IL SARACENO');
  giveWeapon('pist',36);toast('Ricevuto: BERETTA 9MM · 36 colpi');sfx.jingle();go('m1')})()}}};
/* ---------------- M1: l'Alfa Spider della falegnameria ---------------- */
/* bottega chiusa, nessuna guardia: c'è solo Vincenzo che lavora dentro. Se corri o spari ti sente ed esce prima */
function vincenzoEsce(){if(M.vinOut)return;M.vinOut=true;const q=DOOR('falegnameria');M.vin=spawnPed('vincenzo',q.x+.5,q.z+.5,{keep:true,alert:true,guardX:q.x+.5,guardZ:q.z+.5,leash:[q.x,q.z,9]})}
STEPS.m1={setup(){M.spider=parkMission('spider','#c1121f','falegnameria',6);M.rum=0;objAt('falegnameria','Falegnameria di Vincenzo: ruba l\'Alfa Spider rossa');big('LA SPIDER ROSSA')},
 tick(dt){const sp=M.spider;if(!sp)return;OBJ.x=sp.x;OBJ.z=sp.z;const d=dist2P(sp.x,sp.z);
  if(d<15&&!M.warned){M.warned=true;toast('Bottega chiusa, ma la luce è accesa: Vincenzo è dentro, con la radio. Cammina, non correre.')}
  if(d<8&&!M.vinOut){if(fireCD>0&&curW().id!=='mani')M.rum=9;else if(PL.run&&!PL.car)M.rum+=dt;if(M.rum>0.7){vincenzoEsce();toast('«Chi c\'è là fuori?!» Vincenzo ti ha sentito. E ha la doppietta da caccia.')}}
  if(sp.kind==='wreck'||sp.sinking)return fail('La Spider è distrutta. Il Saraceno non sarà contento.','m1');
  if(PL.car===sp)go('m1b')}};
STEPS.m1b={setup(){objAt('autosilo','Porta la Spider all\'Autosilo di Zanni');toast('Il telo vola via. La Spider è tua.');M.callT=12;if(!M.vinOut)setTimeout(()=>{if(S&&S.ph==='m1b'){vincenzoEsce();toast('Vincenzo riconosce il motore ed esce con la doppietta. Via, via!')}},1500)},
 tick(dt){const sp=M.spider;if(!sp||sp.kind==='wreck')return fail('La Spider è distrutta.','m1');if(PL.car!==sp){OBJ.x=sp.x;OBJ.z=sp.z;setObj('Torna sulla Spider',sp.x,sp.z);return}
  // la prima volante: arriva dopo un po', una sola, e serve a imparare a seminarla
  if(M.callT>0&&(M.callT-=dt)<=0&&!nearPlace('autosilo',14)){toast('Da Via Teramo hanno chiamato il 113: una Pantera ti cerca.');addHeat(Math.max(0,1-S.heat))}
  objAt('autosilo','Porta la Spider all\'Autosilo di Zanni'+(lvl()?' · prima seminale volanti':''));
  if(nearPlace('autosilo',3.2)&&Math.abs(sp.vf)<1.5){if(lvl()>0){setHint('Con le volanti alle calcagna il garage non apre');return}
   S.ph='wait';exitCar();killVeh(sp);M.spider=null;S.lire+=2000000;sfx.jingle();big('+ L. 2.000.000');
   (async()=>{await say(['Bella. Il garagista la smonta stanotte, domani è un\'altra macchina.','Adesso il lavoro vero, quando te la senti. Dino Volante, quello della televisione, tiene una cassaforte in casa, sul lungomare.','Ti serve una macchina seria, col bagagliaio grande. Al Bar Astoria c\'è Walter, rappresentante di gioielli: ha un\'Alfetta blu parcheggiata fuori. Sì, sta di fronte alla Questura. Appunto: chi vuoi che ci provi?','Lui sta dentro, davanti al televisore. Occhio che gira armato, per via del campionario.','La città stasera è vuota: girala, se vuoi. Quando sei pronto vai all\'Astoria e cominciamo.'],'IL SARACENO (al telefono del garage)');impegno('m2')})()}}};
/* ---------------- M2: l'Alfetta di Walter al Bar Astoria e la cassaforte di Dino Volante ---------------- */
STEPS.m2={setup(){M.alf=parkMission('alfetta','#1e293b','astoria',9);const q=DOOR('astoria');M.bar=crew('bar','astoria',2,{hostile:false,leash:[q.x,q.z,11]});M.walT=0;
 objAt('astoria','Bar Astoria: ruba l\'Alfetta blu di Walter');big('L\'ALFETTA DEL BAR ASTORIA')},
 tick(dt){const a=M.alf;if(!a)return;OBJ.x=a.x;OBJ.z=a.z;if(a.kind==='wreck')return fail('Hai distrutto l\'Alfetta.','m2');
  // ti avvicini: i due che fumano fuori se ne accorgono, poi esce Walter
  if(!M.visto&&dist2P(a.x,a.z)<6){M.visto=true;M.walT=2.5;for(const p of alive(M.bar)){p.hostile=true;p.alert=true}toast('«Walter! Esci, che ti stanno a guardare la macchina!»')}
  if(M.walT>0&&(M.walT-=dt)<=0){const q=DOOR('astoria');M.wal=spawnPed('walter',q.x+.5,q.z+.5,{keep:true,alert:true,guardX:q.x+.5,guardZ:q.z+.5,leash:[q.x,q.z,12]});toast('«Oh! C\'è il campionario là dentro!»')}
  if(PL.car===a)go('m2b')}};
STEPS.m2b={setup(){objAt('casa','Parcheggia l\'Alfetta davanti a Casa Volante, sul lungomare');if(M.alf)M.alf.mission=true;toast('Le chiavi nel cruscotto, il campionario sul sedile. Orologi. Falsi.')},
 tick(){const a=M.alf;if(!a||a.kind==='wreck')return fail('Hai distrutto l\'Alfetta.','m2');const q=DOOR('casa');
  if(Math.hypot(a.x-q.x-.5,a.z-q.z-.5)<4.5&&Math.abs(a.vf||0)<1){if(PL.car===a){setHint('Scendi dall\'Alfetta'+(isTouch?'':' (E)'));return}go('m2c')}
  else if(PL.car!==a)setObj('Torna sull\'Alfetta',a.x,a.z);else objAt('casa','Parcheggia l\'Alfetta davanti a Casa Volante, sul lungomare')}};
/* la casa è vuota: Dino Volante è fuori a vedere la finale. In giro c'è solo il custode, disarmato: se ti vede corre al telefono */
STEPS.m2c={setup(){const q=DOOR('casa');M.lav={x:q.x+.5,z:q.z+.5,t:0};M.giro=[];for(let i=0;i<5;i++)M.giro.push(findFree(q.x+.5,q.z+.5,7));
 let tel=null;for(let i=0;i<40;i++){const f=findFree(q.x+.5,q.z+.5,12);if(!tel||Math.abs(Math.hypot(f[0]-q.x,f[1]-q.z)-10)<Math.abs(Math.hypot(tel[0]-q.x,tel[1]-q.z)-10))tel=f}M.tel=tel;
 const g=M.giro.reduce((a,b)=>Math.hypot(b[0]-PL.x,b[1]-PL.z)>Math.hypot(a[0]-PL.x,a[1]-PL.z)?b:a);M.cus=spawnPed('cust',g[0],g[1],{keep:true,guardX:g[0],guardZ:g[1]});M.gi=0;M.cusT=0;
 objAt('casa','Casa Volante è vuota: apri la cassaforte dalla porta');big('RAPINA IN CASA VOLANTE');toast('Dino Volante è fuori a vedere la finale. C\'è solo il custode che fa il giro: non farti vedere.');setMusic('poliziottesco74')},
 tick(dt){const a=M.alf;if(!a||a.kind==='wreck')return fail('L\'Alfetta è distrutta: la cassaforte non entra in nient\'altro.','m2');
  const c=M.cus,L=M.lav;OBJ.x=L.x;OBJ.z=L.z;
  if(c&&!c.dead&&!M.chiamato){const dx=PL.x-c.x,dz=PL.z-c.z,d=Math.hypot(dx,dz),front=d>0.01?(-Math.sin(c.ang)*dx-Math.cos(c.ang)*dz)/d:1;
   if(!M.beccato){if(Math.hypot(c.guardX-c.x,c.guardZ-c.z)<0.6){M.cusT-=dt;if(M.cusT<=0){M.cusT=1.6;M.gi=(M.gi+1)%M.giro.length;c.guardX=M.giro[M.gi][0];c.guardZ=M.giro[M.gi][1]}}
    if(!PL.car&&(c.hp<TEAMS.cust.hp||(d<1.6||d<5.5&&front>0.35)&&losClear(c.x,c.z,PL.x,PL.z))){M.beccato=true;c.guardX=M.tel[0];c.guardZ=M.tel[1];toast('«Oh! E tu chi sei? Mo\' chiamo il 113!» Fermalo prima che arrivi al telefono.')}}
   else{stepPed(c,c.guardX-c.x,c.guardZ-c.z,1.9,dt);if(Math.hypot(c.guardX-c.x,c.guardZ-c.z)<0.7&&(M.cusT+=dt)>2.5){M.chiamato=true;addHeat(Math.max(0,1-S.heat));toast('Il custode ha chiamato il 113. Sbrigati.')}}}
  if(PL.car||Math.hypot(PL.x-L.x,PL.z-L.z)>1.7){if(L.t>0)L.t=Math.max(0,L.t-dt*0.5);return}
  // durante un gol tutta la città urla: si può fare rumore e si lavora più in fretta
  const urlo=MATCH.some(e=>e.goal&&S.clock>=e.t&&S.clock<e.t+4);L.t+=dt*(urlo?3:1);setHint((urlo?'GOL! Nessuno ti sente: ':'Apri la cassaforte: ')+Math.min(99,Math.round(L.t/9*100))+'% · resta sulla porta');
  if(L.t>=9){S.loot=30000000;toast('La cassaforte! Pesa come un morto.');go('m2d')}}};
STEPS.m2d={setup(){const a=M.alf;setObj('Carica la cassaforte nel bagagliaio dell\'Alfetta',a.x,a.z);PL.heavy=true},
 tick(){const a=M.alf;if(!a||a.kind==='wreck')return fail('L\'Alfetta è distrutta.','m2');OBJ.x=a.x;OBJ.z=a.z;if(PL.car===a){PL.heavy=false;S.ph='m2fuga';addHeat(Math.max(0,(M.beccato?2:1)-S.heat));toast(M.beccato?'«Ladri! Hanno svaligiato Dino Volante!»':'Lavoro pulito. Solo una vicina ha visto la cassaforte nel bagagliaio.');go('m2fuga')}}};
/* si raggiunge la rampa dell'Asse Attrezzato, poi l'inseguimento in 3D (55_fuga.js) */
const caroselliTxt=()=>'Fatti largo tra i caroselli fino alla rampa dell\'Asse Attrezzato · '+(isTouch?'CLACSON':'H')+' per farti aprire';
STEPS.m2fuga={setup(){objAt('asse','Raggiungi la rampa dell\'Asse Attrezzato');M.inF=false;
  // mentre carichi la cassaforte finisce la partita: un attimo dopo la città è in strada
  if(S.clock>=21*60+47)S.festa=true;if(!S.festa){S.clock=21*60+45.8;toast('Ma che ore sono? In casa Volante il tempo è volato: la finale sta finendo.')}for(let i=VEH.filter(v=>v.kind==='traffic').length;i<(isTouch?16:26);i++){const v=spawnTraffic(false);if(v&&S.festa)addFlag(v.g)}},
 tick(){const a=M.alf;if(M.inF)return;if(!a||a.kind==='wreck')return fail('L\'Alfetta e la cassaforte sono andate.','m2');
  if(PL.car!==a){setObj('Torna sull\'Alfetta: dentro c\'è la cassaforte',a.x,a.z);return}
  objAt('asse',S.festa?caroselliTxt():'Raggiungi la rampa dell\'Asse Attrezzato');if(!nearPlace('asse',4.5))return;M.inF=true;corriFuga(a)}};
async function corriFuga(a){_setMusic(null);let n=0;for(;;){n++;await loadCard('LA FUGA','ASSE ATTREZZATO · DIREZIONE CHIETI','Cinque chilometri con le volanti addosso. Stringile contro il guardrail, occhio ai posti di blocco e non far bollire il motore.',2600,()=>{},'napoli');
  JUKE.play('napoli');const r=await fuga('alfetta',a.col);if(r.win){a.hp=Math.max(a.s.hp*.35,a.s.hp*r.hp/100);break}
  const c=await choose(r.hp<=0?'L\'Alfetta è distrutta, e la cassaforte con lei.':'Ti hanno chiuso contro il guardrail, con la cassaforte nel bagagliaio.',n>1?['Riprova la fuga','Salta la fuga']:['Riprova la fuga'],'MISSIONE FALLITA');if(c===1)break}
 JUKE.stop(1500);S.heat=0;for(const v of[...VEH])if(v.kind==='police')killVeh(v);for(const p of PEDS)if(p.team==='cop')p.gone=true;const q=freeRoadNear({x:8,z:158});a.x=q[0];a.z=q[1];a.ang=-Math.PI/2;a.vf=a.vl=0;a.fireT=0;turnCar(a,a.ang);
 M.inF=false;toast('Esci a Chieti Scalo, luci spente, e rientri da sud-ovest, per la Tiburtina. Le volanti cercano ancora verso Roma.');go('m3')}
const freeRoadNear=q=>{for(let r=0;r<10;r++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(roadOK(q.x+dx,q.z+dz)&&!VEH.some(v=>v!==M.alf&&Math.hypot(v.x-q.x-dx-.5,v.z-q.z-dz-.5)<2))return[q.x+dx+.5,q.z+dz+.5];return[q.x+.5,q.z+.5]};
/* ---------------- M3: l'Alfetta nel Porto Canale e l'agguato di San Donato ---------------- */
/* si rientra dal confine sud-ovest: per tornare verso il porto si passa da San Donato, e lì aspettano la cassaforte */
STEPS.m3={setup(){objAt('porto','Attraversa San Donato e butta l\'Alfetta nel Porto Canale');M.amb=null;const[px,pz]=ppos();
  if(px<34&&pz>150){M.blc=[newVeh('parked','fiat131','#1f7a4d',42.6,159,0.12),newVeh('parked','fiat238','#3f5a45',44.9,158.9,-0.1)];for(const v of M.blc)v.mission=true;M.amb=[];
   for(const[x,z,t]of[[41.4,157.6,'sd'],[43.8,160.4,'sd'],[46.2,157.5,'sd'],[46.4,159.6,'sd_boss']])M.amb.push(spawnPed(t,x,z,{keep:true,guardX:x,guardZ:z,leash:[44,159,15]}))}
  else toast('Il Saraceno alla radio di bordo: «Svuota il bagagliaio e falla sparire in acqua.»')},
 tick(){const a=M.alf;if(!a||a.kind==='wreck'&&!a.sinking){if(S.loot>0&&!M.lost&&!M.sunk){M.lost=true;toast('Bruciata... ma la cassaforte l\'hai tirata fuori in tempo.')}}
  if(M.amb&&!M.agg&&dist2P(43,159)<15){M.agg=true;for(const p of alive(M.amb))p.alert=true;big('AGGUATO DI SAN DONATO!');toast('«La cassaforte la volevamo noi, ragazzino.» Sfonda, spara o gira al largo.');setMusic('questura')}
  if(M.agg&&!M.oltre&&dist2P(43,159)>24){M.oltre=true;if(alive(M.amb).length)toast('Li hai lasciati in mezzo alla Tiburtina. Il Saraceno: «Adesso falla sparire in acqua.»')}
  // se ne hai lasciati in piedi più di uno, due ti hanno preceduto al porto
  if(M.agg&&!M.por&&nearPlace('porto',18)){M.por=true;const q=DOOR('porto');if(alive(M.amb).length>1){M.amb2=crew('sd','porto',2,{alert:true,leash:[q.x,q.z,14]});toast('Due di San Donato ti hanno preceduto sulla banchina.')}}
  const vivi=alive(M.amb2).length,via=M.sunk||!a||a.kind==='wreck';
  if(a&&a.kind!=='wreck'&&PL.car!==a&&!a.sinking){if(nearPlace('porto',4)&&Math.hypot(a.x-DOOR('porto').x,a.z-DOOR('porto').z)<4.5){sinkCar(a);toast('L\'Alfetta scivola nel canale. Glu glu.');M.sunk=true}else setObj('Torna sull\'Alfetta',a.x,a.z)}
  else if(a&&PL.car===a)objAt('porto',nearPlace('porto',20)?'Fermati sulla banchina e scendi: l\'Alfetta va in acqua':'Attraversa San Donato e butta l\'Alfetta nel Porto Canale');
  if(via&&!vivi&&!M.done){M.done=true;impegno('m3b')}
  else if(via&&vivi)setObj('Quelli di San Donato: '+vivi+' rimasti. O scappi, o li finisci.');
  if(via&&vivi&&!nearPlace('porto',32)&&!M.done){M.done=true;toast('Li hai lasciati al porto a bestemmiare.');impegno('m3b')}}};
STEPS.m3b={setup(){objAt('bar_n','Torna al Bar Sport per la spartizione');setMusic('ferro78')},
 tick(){if(busy()||PL.car||!nearPlace('bar_n',1.6))return;if(lvl()>0){setHint('Prima seminale volanti');return}M.split=true;S.ph='finale';(async()=>{
  await say(['Trenta milioni. In una sera. Con l\'Italia campione del mondo.','Il Ponte prende il settanta. Tu il trenta. Le regole le sai.'],'IL SARACENO');
  const c=await choose('La tua parte?',['Il trenta va bene','Voglio la metà','Tieni tutto, mi basta il rispetto']);
  if(c===0){S.lire+=9000000;await say('Bravo. Chi sa contare campa cento anni.','IL SARACENO')}
  else if(c===1){S.lire+=12000000;S.flags.saraceno=-1;await say(['...','Va bene. Stasera va bene. Però me lo segno.'],'IL SARACENO')}
  else{S.lire+=2000000;S.flags.saraceno=2;await say('Questo sì che è parlare. Il Ponte non se lo scorda.','IL SARACENO')}
  const v=await choose('E coi soldi, che ci fai?',['«Una macchina mia»','«Me ne vado da qui»','«Non lo so»'],'IL SARACENO');S.flags.voglia=['macchina','via','boh'][v];await say(['Una. Poi vedi che ne vuoi due.','Lo dicono tutti. Poi il giorno dopo mi chiedono a che ora si comincia.','Uno che non lo sa lavora bene.'][v],'IL SARACENO');
  await say('Da una tasca tira fuori un quadernetto nero, con l\'elastico. Scrive una riga. Non te la fa leggere.','');
  S.loot=0;S.flags.atto1=true;clearMission();go('libero',true);endCard()})()}};
/* ---------------- città libera: ordini dell'Autosilo, negozi ---------------- */
STEPS.libero={setup(){if(!S.next)S.next=prossimo();setObj('');setMusic('asse84');if(!S.flags.sdGuards)S.flags.sdGuards=true},tick(){comeSiEsce();if(RAP||GIRO||borsaTick())return;if(S.dritta!=null&&drittaTick())return;freeTick()}};
STEPS.finale={tick(){}};STEPS.wait={};
/* ---------------- missione fallita: si dice cosa è andato perso e si riparte da un punto preciso, con soldi e armi di allora ---------------- */
const CKP={};const snap=ph=>{CKP[ph]=JSON.parse(JSON.stringify({lire:S.lire,arm:S.arm,ammo:S.ammo,own:S.own,wep:S.wep,clock:S.clock,festa:S.festa}))};
function riparti(ph){for(const v of[...VEH])if(v.kind==='police'||v===M.alf||v===M.spider||v.mission){if(PL.car===v)PL.car=null;killVeh(v)}for(const p of[...PEDS])if(p.team!=='civ')removePed(p);clearMission();
 Object.assign(S,JSON.parse(JSON.stringify(CKP[ph]||{})));S.hp=100;S.heat=0;S.calmT=0;PL.heavy=false;S.loot=ph==='m2fuga'?30000000:0;
 if(ph==='m2'){const[x,z]=freeSpotNear(DOOR('astoria').x+.5,DOOR('astoria').z+9);placeOnFoot(x,z)}else{M.alf=parkMission('alfetta','#1e293b','casa',10);M.alf.mine=true;const[x,z]=freeSpotNear(M.alf.x+1.2,M.alf.z);placeOnFoot(x,z)}go(ph)}
async function fallita(testo,ph){M.failing=true;S.ph='wait';const punti=ph==='m2fuga'?[['m2fuga','Riprova dalla fuga'],['m2','Rifai tutto il colpo']]:[['m2b','Riprova da Casa Volante'],['m2','Rifai tutto il colpo']];
 const c=await choose(testo,punti.map(p=>p[1]).concat('Lascia perdere, per ora'),'MISSIONE FALLITA');if(c===2){riparti('m2');sgombra(true);S.festa=false;S.clock=Math.min(S.clock,21*60+44);return impegno('m2')}riparti(punti[c][0])}
const COLPO={m2b:1,m2c:1,m2d:1,m2fuga:1};
function fail(msg,back){if(M.failing)return;if(COLPO[S.ph]&&back==='m2'){const ph=S.ph;M.failing=true;big('MISSIONE FALLITA');setTimeout(()=>{if(S.ph===ph)fallita(ph==='m2fuga'?'L\'Alfetta è esplosa. Tu te la sei cavata a piedi, ma la cassaforte era nel bagagliaio: trenta milioni in fumo.':'L\'Alfetta è distrutta, e senza macchina il colpo salta.',ph)},2200);return}M.failing=true;const ph0=S.ph;big('MISSIONE FALLITA');toast(msg);setTimeout(()=>{M.failing=false;if(S.ph!==ph0)return;const keepAlf=back==='m2'?null:M.alf;clearMission();if(keepAlf)M.alf=keepAlf;go(back)},2200)}
function sinkCar(v){v.sinking=1;v.kind='wreck';const q=DOOR('porto');let tx=q.x+.5,tz=q.z+.5;for(const[dx,dz]of DIRS)if(T(q.x+dx,q.z+dz)==='V'){tx+=dx*1.6;tz+=dz*1.6}v.sinkTo=[tx,tz];sfx.splash()}
/* ordinazioni del ricettatore all'Autosilo */
function newOrder(){const ids=Object.keys(MODELS).filter(k=>spec(k).minYear<=YEAR&&!['pantera','gazzella','portavalori','ambulanza','spider'].includes(k)&&!(k==='countach'&&(S.atto||1)<2));const id=pick(ids),s=spec(id);
 S.order={id,pay:Math.round(s.cost*0.35/100000)*100000};return S.order}
async function autosiloMenu(){const o=S.order;const opts=['Ordinazione del ricettatore','Collezione ('+S.coll.length+'/'+NMOD+')','Niente, grazie'];const c=await choose(o?'Il ricettatore aspetta: '+spec(o.id).n+' · paga '+fmtL(o.pay):'Autosilo di Zanni. Il ricettatore mastica una gomma.',opts,'AUTOSILO ZANNI');
 if(c===0){if(!o){const n=newOrder();await say(['Mi serve una '+spec(n.id).n+'. Pulita, senza buchi.','Pago '+fmtL(n.pay)+'. Portala qui dentro.'],'IL RICETTATORE')}else await say('Ancora niente? La '+spec(o.id).n+' non si ruba da sola.','IL RICETTATORE')}
 else if(c===1){const m=mancano(),R=[];for(let i=0;i<m.length;i+=3)R.push((i?'':'Ti mancano '+m.length+' modelli. ')+m.slice(i,i+3).join('. ')+'.');await say([S.coll.map(id=>spec(id).n).join(' · ')||'Niente.'].concat(m.length?R:'Ci sono tutti. Il ricettatore si toglie il cappello.'),'COLLEZIONE')}}
async function zioMenu(){const opts=WEAPONS.filter(w=>w.cost).map(w=>S.own[w.id]?'Colpi '+w.n+' ('+w.ammo+') · '+fmtL(w.ammoCost):w.n+' · '+fmtL(w.cost));opts.push('Giubbotto antiproiettile · '+fmtL(800000),'Esci');
 const c=await choose('Officina Lo Zio. Dietro il motore di una 131 ci sono le cose serie.',opts,'LO ZIO');const ws=WEAPONS.filter(w=>w.cost);
 if(c<ws.length){const w=ws[c],price=S.own[w.id]?w.ammoCost:w.cost;if(S.lire<price)return say('Senza soldi niente ferro, nipote.','LO ZIO');S.lire-=price;if(S.own[w.id])S.ammo[w.id]+=w.ammo;else giveWeapon(w.id,w.ammo*2);sfx.jingle();toast(w.n+' · '+S.ammo[w.id]+' colpi')}
 else if(c===ws.length){if(S.lire<800000)return say('Il giubbotto costa. La vita di più, ma costa.','LO ZIO');S.lire-=800000;S.arm=100;sfx.jingle();toast('Giubbotto antiproiettile')}}
let shopCD=0;
/* casa: si dorme fino a sera o fino al mattino. La notte conta solo se in mezzo c'è un'alba */
async function casaTua(){if(lvl()>0){if(policeNear(15))return say('Con le volanti sotto casa? Falle allontanare un attimo, poi sali.','CASA TUA');
  S.heat=0;S.calmT=0;for(const v of[...VEH])if(v.kind==='police')killVeh(v);await say(['Luce spenta, tapparella giù. Le sirene passano sotto e tirano dritto.'].concat(S.borsa>0?['Vuoti la borsa sul letto e conti due volte.']:[]),'CASA TUA')}
 if(S.borsa>0)incassa('La borsa finisce sotto il letto. Adesso è roba tua.');
 const giorno0=S.next==='m1'||S.next==='m2',q=S.clock>=360&&S.clock<1200?'stasera':'domani sera',c=await choose('Una stanza al terzo piano, il ventilatore, la finestra sul cortile. La padrona non fa domande.',['Dormire fino a '+q,'Dormire fino al mattino','Riposare un\'ora','Uscire'],'CASA TUA');if(c===3)return;if(c<2&&giorno0)return say('Stasera no. Tutta Pescara è sveglia, e tu hai un\'Alfetta da prendere.','CASA TUA');
 await loadCard(c<2?'DORMI':'TI RIPOSI','CASA TUA · ZANNI',c===0?'Il ventilatore gira, le serrande sono giù. Quando apri gli occhi è di nuovo sera.':c===1?'Dormi come un sasso. Ti svegliano il camion della nettezza e una radio al piano di sotto.':'Ti lavi la faccia, ti siedi sul letto, conti i soldi. Tornano sempre meno di quelli che ricordavi.',1800,()=>{S.hp=100;S.calmT=0;S.heat=0;if(c<2){fineCaroselli();const m=c===0?20*60+30:8*60;if(S.clock>=360&&S.clock<1200&&c===0)S.clock=m;else{nuovoGiorno(1);S.clock=m;viziNotte()}if(S.flags.guzzi)guzziCasa()}else passaTempo(60)});
 save();toast('Salute piena. Partita salvata.')}
function shopsTick(dt){shopCD-=dt;if(busy()||shopCD>0||RAP)return;
 if(impegnoTick())return;
 // a piedi
 if(garageTick())return;
 if(!PL.car){
  if(S.ph==='libero'&&!GIRO&&nearPlace('casatua',1.3)){if(bussa(S.borsa>0?'Casa tua: posa la borsa':lvl()>0?'Casa tua: nasconditi':'Casa tua: dormi e salva')){shopCD=1;casaTua()}return}
  if(S.ph==='libero'&&!GIRO&&nearPlace('bar_n',1.3)){if(bussa('Bar Sport')){shopCD=1;barSportMenu()}return}
  if(rapinaOfferta())return;
  if(nearPlace('zio',1.2)){if(bussa('Officina Lo Zio')){shopCD=1;zioMenu()}return}
  if(nearPlace('sarto',1.2)){if(bussa('Sarteria Blindata, giubbotto '+fmtL(800000))){shopCD=1;if(S.arm>=100)toast('Il giubbotto ce l\'hai già.');else if(S.lire<800000)toast('Non hai abbastanza lire.');else{S.lire-=800000;S.arm=100;sfx.jingle();toast('Il sarto ti prende le misure. Giubbotto antiproiettile.')}}return}
  if(nearPlace('ospedale',1.4)){if(bussa('Pronto soccorso, '+fmtL(150000))){shopCD=1;if(S.hp>=100)toast('Stai benissimo. Tornatene a casa.');else if(S.lire<150000)toast('Non hai 150 mila lire.');else{S.lire-=150000;S.hp=100;sfx.jingle();toast('Medicato e rattoppato.')}}return}
  if(nearPlace('autosilo',1.4)&&S.ph==='libero'){if(bussa('Autosilo Zanni')){shopCD=1;autosiloMenu()}return}}
 // in macchina
 else{const v=PL.car;if(Math.abs(v.vf)>1.5)return;
  for(const k of['vernice_n','vernice_s'])if(nearPlace(k,2.6)){if(v.mission&&M.alf===v)return;if(S.ph==='n9'){setHint('La serranda è giù. Stanotte niente vernice.');return}setHint('Targa & Vernice: '+fmtL(500000)+(isTouch?'':' · E'));labB='ENTRA';if(PRESSED('ENTER')){shopCD=1;
   if(S.lire+(S.borsa||0)<500000)toast('Senza 500 mila lire niente vernice.');else{if(S.lire<500000)S.borsa-=500000;else S.lire-=500000;const c=pick(v.s.colors.filter(c=>c!==v.col))||v.col;v.col=c;(S.colori=S.colori||{})[v.id]=c;setCarPaint(v.g,c);v.hp=v.s.hp;S.heat=0;S.calmT=0;sfx.jingle();big('TARGA NUOVA, COLORE NUOVO');toast('Per la Questura sei un\'altra macchina.');if(S.borsa>0)setTimeout(()=>incassa('Il verniciatore non guarda nella borsa. Fa parte del prezzo.'),900)}}return}
  if(nearPlace('autosilo',3)&&S.order&&v.id===S.order.id&&S.ph==='libero'){setHint('Consegna la '+spec(v.id).n+(isTouch?'':' · E'));labB='DAI';if(PRESSED('ENTER')){shopCD=1;const pay=Math.round(S.order.pay*clamp(v.hp/v.s.hp,0.3,1)/1000)*1000;exitCar();killVeh(v);S.lire+=pay;S.orders++;S.order=null;sfx.jingle();big('+ '+fmtL(pay))}return}}}
function freeTick(){if(!S.order&&S.orders<1&&!S.flags.orderHint){S.flags.orderHint=true;toast('Il ricettatore dell\'Autosilo di Zanni cerca macchine.')}
 if(S.order)setObj('Ordinazione: '+spec(S.order.id).n+' all\'Autosilo di Zanni · '+fmtL(S.order.pay),DOOR('autosilo').x+.5,DOOR('autosilo').z+.5);else impegnoObj()}
/* ---------------- arrestato, ammazzato ---------------- */
let downT=0;
function busted(){if(S.ph==='dead'||S.ph==='wait')return;if(S.ph==='x0b')return rifaiQui('Ti hanno ripreso, a trecento metri dal muro. Stavolta erano in otto, e uno rideva.','x0b',8.4,220.4);const prev=S.ph;S.busted++;downT=3;S.ph='dead';big('ARRESTATO');sfx.carosello&&tone(300,0.5,'square',0.05);
 setTimeout(()=>respawn('questura','Due ore di Questura, un avvocato di Chieti e una multa salata.',prev),2600)}
function wasted(){if(S.ph==='dead')return;const prev=S.ph;S.wasted++;S.ph='dead';PL.p.die();big('SEI A TERRA');tone(110,0.8,'sawtooth',0.06);if(SCONTRI[prev]){setTimeout(()=>rialzati(prev),1900);return}
 setTimeout(()=>respawn('ospedale','Ti hanno ricucito al Santo Spirito. Il conto lo paghi tu.',prev),2600)}
function respawn(k,msg,prev){if(GARA.on||M.G)garaChiudi();if(RAP||S.borsa>0){const b=Math.floor(RAP?RAP.b:S.borsa);RAP=null;S.borsa=0;msg+=' In borsa c\'erano '+fmtL(Math.floor(b/10000)*10000)+': persi, non erano ancora tuoi.'}if(PL.car){const v=PL.car;exitCar();if(v.mission&&M.alf!==v)killVeh(v)}const q=DOOR(k);PL.p.g.rotation.set(0,0,0);PL.p.g.position.y=0;PL.p=Object.assign(PL.p,{dead:false});
 scene.remove(PL.p.g);PL.p=makePerson({shirt:'#c98a2e',pants:'#26344f',hair:'#141414',skin:'#d9a57c'});scene.add(PL.p.g);placeOnFoot(q.x+.5,q.z+.5);
 const fee=k==='ospedale'?1000000:Math.max(1000000,Math.round(S.lire*0.25/1000)*1000);S.lire=Math.max(0,S.lire-fee);S.hp=100;S.arm=0;S.heat=0;S.calmT=0;
 if(k==='questura'){for(const w of WEAPONS)if(w.cost){S.own[w.id]=false;S.ammo[w.id]=0}S.wep=0}
 for(let i=VEH.length-1;i>=0;i--)if(VEH[i].kind==='police')killVeh(VEH[i]);for(const p of PEDS.slice())if(p.team==='cop')removePed(p);
 toast(msg+' (−'+fmtL(fee)+')');
 if(COLPO[prev]){fallita(prev==='m2fuga'?(k==='questura'?'Ti hanno preso con la cassaforte nel bagagliaio. Torna a Dino Volante, con tante scuse.':'Ti hanno ricucito al Santo Spirito. La cassaforte era nell\'Alfetta, e l\'Alfetta non c\'è più.'):(k==='questura'?'Preso prima ancora di aprire la cassaforte.':'Ti hanno ricucito al Santo Spirito. Il colpo è saltato.'),prev);return}
 // la missione riparte dall'ultimo punto sicuro
 const back={intro:'intro',m1:'m1',m1b:'m1',m2:'m2',m2b:'m2',m2c:'m2',m2d:'m2',m2fuga:'m2',m3:'m3',m3b:'m3b',libero:'libero',finale:'libero'}[prev]||A2BACK[prev]||A3BACK[prev]||A5BACK[prev]||'libero';
 if(back==='m3'){S.loot=S.loot||30000000}
 const keep=back==='m3'||back==='m3b';if(!keep||back==='m3'){for(const k2 in M){const v=M[k2];if(v&&v.g&&VEH.includes(v)&&v!==PL.car)killVeh(v);if(Array.isArray(v))for(const p of v)if(p&&p.p)removePed(p)}if(M.vin)removePed(M.vin);if(M.sar)removePed(M.sar);if(M.safe)takePick(M.safe);for(const k2 in M)delete M[k2]}
 if(back==='m3'){M.alf=parkMission('alfetta','#1e293b',k,10);toast('Qualcuno della banda ti ha riportato l\'Alfetta.')}
 if(back==='intro'){S.ph='intro';STEPS.intro.setup();return}
 S.ph=back;if(STEPS[back].setup)STEPS[back].setup(true)}
/* ---------------- orologio e finale ----------------
   In città libera un secondo vale un minuto: un giorno intero dura 24 minuti, con alba, giorno e tramonto. Alle sei cambia la data.
   Durante i lavori l'orologio va a metà e si ferma prima dell'alba. La sera della finale resta ferma finché non prendi l'Alfetta. */
function fineCaroselli(){S.festa=false;S.fineFesta=0;for(const v of VEH)if(v.kind==='traffic'&&v.g.userData.flag)v.g.userData.flag.visible=false}
function passaTempo(m){S.clock+=m;while(S.clock>=30*60){S.clock-=1440;nuovoGiorno(1);if(S.festa)fineCaroselli();esitiSera();bustaCircolo()}}
/* quanta gente c'è in giro a quest'ora: solo in città libera */
const affollata=()=>{if(!S||S.ph!=='libero'||S.festa||seraFinale())return 1;const h=oraN();return h>=1.5&&h<6?.4:h>=6&&h<7.5||h>=23||h<1.5?.75:1.1};
const seraFinale=()=>S.next==='m1'||S.next==='m2';
function clockTick(dt){if(!S||S.ph==='dead')return;if(S.ph==='wait')return;const before=S.clock;const cap=['intro','m1','m1b','m2','m2b','m2c','m2d'].includes(S.ph)||seraFinale()?21*60+44:24*60+50,libero=S.ph==='libero'&&!seraFinale();
 if(libero||/^v[67]/.test(S.ph)){const k=libero&&!S.festa?1:.5;if(libero)passaTempo(dt*k);else S.clock+=dt*k}else S.clock=cap<1400?Math.min(cap,S.clock+dt/2):Math.max(S.clock,Math.min(cap,S.clock+dt/2));
 if(S.ph==='libero'){if(S.festa&&S.clock>=(S.fineFesta||(S.fineFesta=Math.max(1500,S.clock+90)))){fineCaroselli();toast('Le bandiere tornano a casa. In strada restano i tassisti, i cani e le volanti.')}}
 for(const e of S.day||S.atto>=2?[]:MATCH)if(before<e.t&&S.clock>=e.t){big(e.big);toast(e.txt);if(e.radio)radioSay(e.radio);
  if(e.goal){for(let i=0;i<5;i++)setTimeout(()=>sfx.horn(0.45,['fiat127','fiat500','alfetta'][i%3]),i*240);sfx.firework&&sfx.firework()}
  if(e.final&&!S.festa){S.festa=true;for(const v of VEH)if(v.kind==='traffic')addFlag(v.g);for(let i=0;i<8;i++)setTimeout(()=>sfx.carosello&&sfx.carosello(),i*500)}}}
/* schede di fine atto: su telefono due colonne, pulsanti sempre in vista */
function schedaFine(titolo,testo,righe,nota,bott){_setMusic(null);JUKE.play('remix');const e=$('#end');
 e.innerHTML=`<div class="box"><h1>${titolo}</h1><div class="due"><div class="sx"><p>${testo}</p>${righe.length?'<table>'+righe.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')+'</table>':''}</div><div class="dx"><p class="small">${nota}</p><div class="bt">${bott.map((b,i)=>`<button class="btn${i&&bott.length>1?' alt':''}" id="${b[0]}">${b[1]}</button>`).join('')}</div></div></div></div>`;
 for(const[id,,f]of bott)$('#'+id).onclick=f;e.hidden=false;document.body.classList.add('fine');save()}
const chiudiFine=()=>{$('#end').hidden=true;document.body.classList.remove('fine');PRESS.length=0};
function endCard(){schedaFine('ATTO I · ITALIA CAMPIONE',`Pescara, notte tra l'11 e il 12 luglio 1982. L'Italia è campione del mondo. ${S.nick} è entrato nella Banda del Ponte.`,
 [['Lire in tasca',fmtL(S.lire)],['Auto rubate',S.stolen],['Collezione',S.coll.length+'/'+NMOD],['Calore massimo',WANTED_LABELS[Math.floor(S.maxHeat)]],['Arresti · Ricoveri',S.busted+' · '+S.wasted]],
 'La storia continua nel 1984, con l\'Atto II. Oppure resta ancora nell\'estate dell\'82: ordini dell\'Autosilo, Baretto in Pineta, negozi. L\'Atto II ti aspetta al Bar Sport, quando vuoi.',
 [['bAtto2','ATTO II · DUE ANNI DOPO',()=>{S.flags.atto1=true;chiudiFine();atto2Inizio()}],['bEnd','RESTA NEL 1982',()=>{JUKE.stop(1200);chiudiFine()}]])}
/* salvataggio */
function save(){if(!S||S.prova||S.ph==='dead')return;const[px,pz]=ppos();S.px=px;S.pz=pz;try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(_){}}
function missionTick(dt){const st=STEPS[S.ph];if(st&&st.tick)st.tick(dt);if(S.ph!=='dead')shopsTick(dt)}
