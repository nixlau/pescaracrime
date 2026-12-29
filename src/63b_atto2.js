/* ===================== Atto II · Il Ferro di Cavallo, seconda parte (luglio 1984) =====================
   San Donato si prende il cortile, qualcuno ha detto l'ora, e bisogna decidere che cosa raccontare al Saraceno. */
Object.assign(A2BACK,{n5:'n5',n6:'n6',n7:'n7',n8:'n8',n9:'n9'});
Object.assign(HEATCAP,{n5:.9,n6:1.9,n7:1.9,n8:1.9,n9:3.4});
const MARCHI=[];// segni in più sulla minimappa
const SARA={shirt:'#7c1d1d',pants:'#111',hair:'#1a1a1a',baffi:true},PONTE={shirt:'#dfe9f7',pants:'#2b3a55',sleeve:'#dfe9f7'},SDON={shirt:'#27b34f',pants:'#1f2937',sleeve:'#27b34f'},NANDO={shirt:'#c9c4b4',pants:'#4a4438',hair:'#6b6256',sleeve:'#c9c4b4'};
const RADIO=()=>PLACES.radio,BST=()=>PLACES.bar_sd;
const saraceno=(x,z)=>spawnPed('gang',x,z,{keep:true,look:SARA,wep:'pist',hostile:false,guardX:x,guardZ:z});
const aPiedi=()=>!PL.car;
/* pulizia tra una missione e l'altra: via comparse e segni, le auto della missione diventano auto qualsiasi */
function sgombra(auto){MARCHI.length=0;for(const k in M){const v=M[k];if(Array.isArray(v)){for(const p of v)if(p&&p.g&&VEH.includes(p))killVeh(p);else if(p&&p.sp&&PICKS.includes(p))takePick(p);else if(p&&p.p&&PEDS.includes(p)){if(p.dead)p.keep=false;else removePed(p)}}else if(v&&v.p&&PEDS.includes(v))removePed(v);else if(v&&v.g&&VEH.includes(v)){if(auto&&v!==PL.car)killVeh(v);else v.mission=false}delete M[k]}cabineVia()}
/* quando va storta: si dice perché e si riparte da un punto preciso */
async function rifaiQui(testo,ph,x,z){if(M.failing)return;M.failing=true;S.ph='wait';big('MISSIONE FALLITA');await new Promise(r=>setTimeout(r,1700));const c=await choose(testo,LASCIA[ph]?['Riprova','Lascia perdere, per ora']:['Riprova'],'MISSIONE FALLITA');if(PL.car)exitCarForce();sgombra(true);S.hp=Math.max(S.hp,80);S.heat=0;S.calmT=0;for(const v of[...VEH])if(v.kind==='police')killVeh(v);placeOnFoot(...freeSpotNear(x,z));if(c)return impegno(LASCIA[ph]);go(ph)}
function atto2Parte2(){return(async()=>{await loadCard('NOVE GIORNI DOPO','PESCARA · LUGLIO 1984','San Donato si è preso il cortile del Ferro di Cavallo. È entrato alle undici in punto, proprio mentre cambiava la guardia. Il Saraceno lo rivuole stanotte, e ti ha fatto chiamare.',5600,()=>{if(PL.car)exitCarForce();sgombra(true);S.heat=0;S.calmT=0;S.hp=100;giorno(30);S.clock=22*60+20;placeOnFoot(...freeSpotNear(27.5,157.5))});go('n5')})()}

/* gli uomini del Ponte: ti seguono dove serve, sparano davvero e tengono impegnati i nemici. I tuoi colpi non li toccano */
/* cerchio sotto i piedi: azzurro i tuoi, rosso i nemici */
const segnoG=new THREE.RingGeometry(.36,.5,28).rotateX(-Math.PI/2),segnoM={a:new THREE.MeshBasicMaterial({color:0x39c6ff,transparent:true,opacity:.95,depthWrite:false,toneMapped:false}),n:new THREE.MeshBasicMaterial({color:0xff3344,transparent:true,opacity:.95,depthWrite:false,toneMapped:false})};
function segno(p,k){const r=new THREE.Mesh(segnoG,segnoM[k]);r.position.y=.05;r.renderOrder=3;p.p.g.add(r);p.onDeath=()=>{r.visible=false};return p}
/* solo nella difesa del cortile: dalla seconda volta che cadi diventa più facile, finché non la superi */
const cadute=()=>S.ph==='n5'?S.flags.koA2||0:S.ph==='n9'?S.flags.koA9||0:S.ph==='xr'?S.flags.koXr||0:0,facile=()=>cadute()>=2;
const amico=(x,z,gx,gz,look)=>{const p=spawnPed('gang',x,z,{keep:true,look:look||PONTE,wep:'pist',hostile:false,amico:true,hp:200,guardX:gx==null?x:gx,guardZ:gz==null?z:gz});return segno(p,'a')};
function alleati(dt){const k=facile()?1.6:1;for(const a of M.ami||[]){if(a.dead)continue;const gx=a.guardX-a.x,gz=a.guardZ-a.z;if(Math.hypot(gx,gz)>.6)stepPed(a,gx,gz,2.9,dt);
  a.sp=(a.sp==null?.4+Math.random():a.sp)-dt;if(a.sp>0)continue;let b=null,bd=13;for(const p of M.nem||[]){if(p.dead)continue;const d=Math.hypot(p.x-a.x,p.z-a.z);if(d<bd&&losClear(a.x,a.z,p.x,p.z)){bd=d;b=p}}a.sp=b?.85+Math.random()*.6:.25;if(!b)continue;
  a.ang=Math.atan2(-(b.x-a.x),-(b.z-a.z));a.p.aim=.5;sfx.gun('pist',.35);const ok=Math.random()<.36*k,j=()=>ok?0:(Math.random()-.5)*1.4;TRC.add(a.x,a.z,b.x+j(),b.z+j());b.alert=true;
  if(ok)pedHurt(b,11*k,false,[(b.x-a.x)/bd,(b.z-a.z)/bd])}
 // i nemici sparano anche ai tuoi, e fanno male: chi mira a loro in quel momento non mira a te
 for(const b of M.nem||[]){if(b.dead||!b.alert)continue;b.ta=(b.ta==null?.6+Math.random():b.ta)-dt;if(b.ta>0)continue;b.ta=1+Math.random()*.7;const mani=b.wep==='mani';let a=null,ad=mani?1.3:10;for(const q of M.ami||[]){if(q.dead)continue;const d=Math.hypot(q.x-b.x,q.z-b.z);if(d<ad&&losClear(b.x,b.z,q.x,q.z)){ad=d;a=q}}
  {const q=M.destino;if(q&&!q.dead&&!mani&&losClear(b.x,b.z,q.x,q.z)){a=q;ad=Math.hypot(q.x-b.x,q.z-b.z)||1}}
  if(!a||a!==M.destino&&Math.random()>.5)continue;b.cd=Math.max(b.cd,.8);b.ang=Math.atan2(-(a.x-b.x),-(a.z-b.z));b.p.aim=.4;const fine=M.destino===a,ok=fine||Math.random()<(facile()?.25:.42),j=()=>ok?0:(Math.random()-.5)*1.4;
  if(mani)sfx.punch();else{TRC.add(b.x,b.z,a.x+j(),a.z+j());sfx.gun(b.wep,.3)}if(ok)pedHurt(a,fine?999:b.wep==='lup'?26:15,false,[(a.x-b.x)/ad,(a.z-b.z)/ad])}}
/* nemici alla portata di uno solo: mirano peggio, e ancora peggio se sei già caduto qui */
const miraA2=()=>facile()?.12:(isTouch?.4:.46)-cadute()*.06;
const nemA2=(x,z,o)=>segno(spawnPed('sd',x,z,Object.assign({keep:true,guardX:x,guardZ:z,acc:miraA2(),hp:facile()?42:70,look:SDON},o||{})),'n');
const fiato=n=>{S.hp=Math.min(100,S.hp+(n||50));S.ammo.pist=Math.max(S.ammo.pist||0,60);S.own.pist=true;for(const p of[...PICKS])if(p.a2)takePick(p);M.cura=[addPick('hp',17.6,171.3,0,{life:Infinity,a2:1}),addPick('arm',25.4,171.3,0,{life:Infinity,a2:1})]};
/* a terra durante uno scontro dell'Atto II: niente ospedale e niente conto, si riparte da lì */
const SCONTRI={n5:['Ti hanno steso nel cortile. I tuoi ti hanno tirato fuori per la giacca.',21.5,161.5],n9:['Ti hanno steso davanti al Bar Totocalcio. I tuoi ti hanno caricato in macchina.',38.5,191.5]};
async function rialzati(ph){const[t,x,z]=SCONTRI[ph];if(ph==='n5')S.flags.koA2=(S.flags.koA2||0)+1;if(ph==='n9')S.flags.koA9=(S.flags.koA9||0)+1;if(ph==='xr')S.flags.koXr=(S.flags.koXr||0)+1;scene.remove(PL.p.g);PL.p=makePerson({shirt:'#c98a2e',pants:'#26344f',hair:'#141414',skin:'#d9a57c'});scene.add(PL.p.g);if(PL.car)exitCarForce();PL.car=null;S.ph='wait';S.loot=0;placeOnFoot(x,z);
 await choose(ph==='n5'&&S.flags.koA2>=2?t+' Stavolta il Saraceno manda altri due uomini, e a te un giubbotto nuovo.':t,['Riprova da qui'],'A TERRA');sgombra(true);S.hp=100;S.arm=ph==='n5'&&S.flags.koA2>=2?100:Math.max(S.arm,50);S.heat=0;S.calmT=0;for(const v of[...VEH])if(v.kind==='police')killVeh(v);for(const p of[...PEDS])if(p.team==='cop')removePed(p);placeOnFoot(...freeSpotNear(x,z));go(ph)}

/* il cortile vive: i tuoi si chiamano per nome, i vicini gridano dai balconi, chi sta di guardia fischia */
const NOMI=['Mimmo','Peppe','Zampetta','il Sordo','Remo','lo Svizzero','Lelio','il Barbiere','Ginetto','Vittorio'];
const BALC=()=>({x:Math.random()<.5?17.3:25.7,y:2.2+Math.random()*2.2,z:163.5+Math.random()*7});
const GRIDA={dentro:['«Piano. Guarda i balconi.»','«Io a destra, tu a sinistra.»'],spara:['«Dietro! Uno dietro!»','«Coprimi!»','«Sta\' basso, scemo!»'],giu:['«Uno in meno!»','«Questo non torna.»','«E due!»'],morto:['«Hanno preso NOME! NOME!»','«NOME! Rispondi! ...Bastardi.»','«NOME è andato. Non ti fermare, spara!»'],scale:['«Le scale! Escono dalle scale!»','«Dietro, dietro! Dal portone in fondo!»'],
 male:['«Stai perdendo sangue! Dietro di noi!»','«Vieni qua, ti copro io!»'],
 nem:['«Il cortile è nostro!»','«Uscite, morti di fame!»','«Rocco vi saluta!»'],balc:['«Fatela finita! C\'è una creatura che dorme!»','«Chiudi la finestra, Antonie\'! Chiudi!»','«Sparate a casa vostra!»','«Ho chiamato i Carabinieri! ...Non rispondono.»','«Via dalla finestra, tutti per terra!»'],
 calma:['«È finita?» «Statti giù.»','«Mimmo, tua madre ti cerca. Pure adesso.»','«Domani chi li raccoglie, i vetri?»']};
const morto=(a)=>{const n=a.nome||'uno dei nostri';(S.flags.n5morti=S.flags.n5morti||[]).push(n);toast(n+' è a terra. Non si rialza.');M.gr=3.5;const v=pick(alive(M.ami).filter(q=>q!==a));if(v)fumetto(v,pick(GRIDA.morto).replace(/NOME/g,n),3.4,'amico')};
/* uno del Ponte nel cortile: ha un nome, e può morire */
const delPonte=(x,z,gx,gz)=>{const via=(S.flags.n5morti||[]).concat((M.ami||[]).map(a=>a.nome)),a=amico(x,z,gx,gz),giu=a.onDeath;a.hp=facile()?190:125;a.nome=NOMI.find(n=>!via.includes(n))||'Un ragazzo di Via Tavo';a.onDeath=()=>{giu();morto(a)};return a};
let ultimeG=[];function grida(k,chi,cls){if(!chi)return;const L=GRIDA[k].filter(t=>!ultimeG.includes(t)),t=pick(L.length?L:GRIDA[k]);ultimeG.push(t);if(ultimeG.length>9)ultimeG.shift();fumetto(chi,t,null,cls)}
function cortileVivo(dt,n){const A=alive(M.ami),N=alive(M.nem).filter(p=>p.alert);M.gr=(M.gr==null?1.5:M.gr)-dt;if(M.nP!=null&&n<M.nP){grida('giu',pick(A),'amico');M.gr=3}M.nP=n;if(S.hp<38&&!M.gm){M.gm=true;grida('male',pick(A),'amico')}if(S.hp>70)M.gm=false;
 if(M.gr>0)return;M.gr=3.2+Math.random()*2.6;const q=Math.random();if(!n||!N.length){if(M.f>1&&q<.7)grida('calma',BALC(),'balc');return}if(q<.38)grida('balc',BALC(),'balc');else if(q<.7)grida('spara',pick(A),'amico');else grida('nem',pick(N.filter(p=>dist2P(p.x,p.z)<12)),'nem')}
/* ---------------------------------------------------------------- N5 · Il cortile: riprenderlo e tenerlo. Punti di ripresa: S.flags.n5w (1 = cortile ripreso, 2 = prima auto respinta) */
const nellaCorte=(x,z)=>x>16.5&&x<26&&z>160&&z<172;
const POSTI=[[19.6,164],[23.6,164],[21.6,162.6],[18.6,166.6],[24.6,166.6],[21.5,165.4]];
/* le ondate: chi arriva e da dove. p pistola, c corridore a mani nude, d doppietta, m mitra. Da: arco (a piedi), scale (dal portone in fondo), auto */
const ONDATE=[
 {da:[['arco','ppcp']],t:'San Donato torna a piedi, dall\'arco.'},
 {da:[['auto','ppcc'],['arco','p',9]],t:'Una macchina, dalla Tiburtina.'},
 {da:[['scale','cpc'],['arco','ppd',5]],t:'Sono passati dalle cantine: occhio alle scale in fondo.'},
 {da:[['auto','pdcp',0,1],['scale','cp',10]],t:'Un furgone. E altri dalle scale.'},
 {da:[['arco','ppc'],['scale','dcp',6],['auto','mpp',12]],t:'Vengono tutti. È l\'ultima.'}];
const TIPI={p:{},c:{wep:'mani',spd:3.7,hp:48,look:{shirt:'#7fd64a',pants:'#1f2937',sleeve:'#d9a57c'}},d:{wep:'lup',hp:95,spd:2.2,look:{shirt:'#1c7a38',pants:'#15171c',cap:'#15171c',sleeve:'#1c7a38'}},m:{wep:'mitra',hp:165,spd:2.3,look:{shirt:'#e6dcc6',pants:'#2a2a2a',hair:'#1a1a1a',sleeve:'#27b34f'}}};
function arriva(t,x,z){const o=Object.assign({alert:true,fiuta:true},TIPI[t]);if(facile()&&o.hp)o.hp*=.65;const[a,b]=freeSpotNear(x,z),p=nemA2(a,b,o);if(t==='m')p.acc*=.8;M.nem.push(p);return p}
function ondata(w){M.coda=[];M.wt=0;const O=ONDATE[w-1];for(const[da,chi,dopo,lato]of O.da){let L=[...chi];if(facile())L=L.slice(0,Math.max(1,Math.ceil(L.length*.65)));if(da==='auto')M.coda.push({t:dopo||0,da,L,lato});else L.forEach((c,i)=>M.coda.push({t:(dopo||0)+i*.9,da,L:[c],i}))}M.att0=O.da.reduce((n,d)=>n+d[1].length,0)}
STEPS.n5={setup(){const w=S.flags.n5vista?S.flags.n5w||0:0;M.f=!S.flags.n5vista?0:w?2:1;M.w=Math.min(w||1,ONDATE.length);M.civ0=S.civ||0;M.nem=[];M.ami=[];M.coda=null;M.bfs=0;M.at=5;setMusic('ferro78');fiato();if(!w)S.flags.n5morti=[];
  M.sar=saraceno(28.6,157.5);M.sar.amico=true;
  if(w)for(let i=0;i<3;i++)M.ami.push(delPonte(...POSTI[i]));else for(const[x,z]of[[27.4,160.5],[29.4,160.4],[30.6,160.5]])M.ami.push(delPonte(x,z));
  if(facile())for(let i=0;i<2;i++)M.ami.push(w?delPonte(...POSTI[3+i]):delPonte(26+i*.9,160.5));
  if(!w)for(const[x,z,t]of[[18.6,164.8,'p'],[24.4,165.6,'p'],[21.5,167.4,'c'],[19.6,169.4,'p'],[23.4,170,'d']])M.nem.push(nemA2(x,z,Object.assign({leash:[21.5,166.5,8.5]},TIPI[t])));
  if(!VEH.some(v=>v.mission))vicino('fiat131','#8a1c1c',31,157.5);if(!w){setObj('Rancitelli: parla con il Saraceno',M.sar.x,M.sar.z);big('IL FERRO DI CAVALLO')}},
 tick(dt){if(busy())return;const vivi=alive(M.nem),n=vivi.length,nn=n+(n===1?' nemico':' nemici');
  if(M.f===0){setObj('Rancitelli: parla con il Saraceno',M.sar.x,M.sar.z);if(M.t||!aPiedi()||!nearXZ(M.sar.x,M.sar.z,2))return;M.t=true;(async()=>{
    await say('Prima di mandarti là dentro voglio che tu sappia per cosa rischi. Guarda bene.','IL SARACENO');await filmato(FILM_CORTILE);
    const c=await choose('Adesso lo sai. Hai qualcosa da dire?',['«In quella fila c\'era anche Gettone»','«Chi gli ha detto l\'ora?»','«Dimmi che devo fare»'],'IL SARACENO');S.flags.detto=c;
    await say(c===0?'Gettone è uno che paga. Se non compra da noi compra da San Donato. Per lui non cambia niente. Per te sì.':c===1?'Uno dei nostri, di sicuro. Chi è lo scopriamo dopo. Prima ci riprendiamo il cortile.':'Così mi piaci.','IL SARACENO');
    await say(['Dentro sono in cinque, in maglia verde. I nostri hanno la camicia chiara: Mimmo, Peppe e Zampetta vengono con te.','Prima li cacciate. Poi resti nel cortile, perché torneranno, e non una volta sola. Se tieni fino alla fine, è nostro.','E guardami i ragazzi. Mimmo ha ventun anni.'],'IL SARACENO');
    if(!(S.ammo.pist>60)){giveWeapon('pist',72);toast('Ricevuto: BERETTA 9MM · 72 colpi')}if(S.flags.saraceno===2&&!S.flags.giubSar){S.flags.giubSar=true;S.arm=100;await say('Si sfila il giubbotto e te lo mette addosso. È ancora caldo. «Questo me lo riporti tu. Di persona.»','IL SARACENO')}S.flags.n5vista=true;S.flags.n5w=0;M.f=1;save()})();return}
  if((M.bfs-=dt)<=0){M.bfs=.5;const[px,pz]=ppos();bfsW(Math.floor(px),Math.floor(pz))}
  if(!M.av&&M.f===1&&nearXZ(21.5,161,6)){M.av=true;toast('Cerchio azzurro: i tuoi. Cerchio rosso: San Donato.');M.ami.forEach((a,i)=>{a.guardX=19.8+i*.9;a.guardZ=160.6})}
  if(M.av&&!M.dentro&&nellaCorte(PL.x,PL.z)&&PL.z>162&&aPiedi()){M.dentro=true;M.ami.forEach((a,i)=>{[a.guardX,a.guardZ]=POSTI[i%6]});for(const p of vivi)if(dist2P(p.x,p.z)<9)p.alert=true;setMusic('questura');fumetto(alive(M.ami)[0],'«Io a destra. Tu resta in mezzo.»',null,'amico');for(let i=0;i<4;i++)setTimeout(()=>sfx.tapparella(.8),500+i*420)}
  alleati(dt);cortileVivo(dt,n);M.mus=n&&(M.dentro||M.f>1)?'questura':M.f===1?'ferro78':null;
  if(M.f===1){setObj('Entra nel cortile e caccia San Donato · '+nn,21.5,167);if(!n){M.f=2;M.w=1;M.at=9;S.flags.n5w=1;fiato();save();big('CORTILE RIPRESO');toast('Il cortile è di nuovo del Ponte. Resta dentro: adesso tornano, a ondate.')}return}
  if(M.f===2){const tot=ONDATE.length,O=ONDATE[M.w-1],TT='Ondata '+M.w+' di '+tot;
   if(!nearXZ(21.5,166,30)){M.fuga=(M.fuga||0)+dt;if(M.fuga>1)setHint('Torna nel cortile, o se lo riprendono');if(M.fuga>14)return rifaiQui('Ti sei allontanato e San Donato si è ripreso il cortile.','n5',21.5,161.5)}else M.fuga=0;
   if(!M.coda){setObj(TT+' tra '+Math.max(1,Math.ceil(M.at))+' secondi: resta nel cortile',21.5,167);M.at-=dt;
    if(!M.fi&&M.at<3.4){M.fi=true;sfx.fischio();fumetto({x:25.6,y:4.2,z:164},O.da[0][0]==='auto'?'«Arrivano! Una macchina, dalla Tiburtina!»':O.da[0][0]==='scale'?'«Le cantine! Ho sentito la porta delle cantine!»':'«Eccoli! Tornano dall\'arco!»',3,'balc')}
    if(M.at<=0){M.fi=false;big('ONDATA '+M.w+' DI '+tot);toast(O.t);ondata(M.w);
     // alla quarta arrivano i rinforzi del Ponte
     if(M.w===4)M.rin=4;if(M.w>=3&&!(S.flags.n5morti||[]).length)M.dT=facile()?1e9:5}return}
   M.wt+=dt;if(M.dT>0&&(M.dT-=dt)<=0&&!(S.flags.n5morti||[]).length)M.destino=alive(M.ami)[0];if(M.destino&&M.destino.dead)M.destino=null;
   if(M.rin>0&&(M.rin-=dt)<=0){big('ARRIVANO I NOSTRI');toast('Il Saraceno ha mandato altri tre uomini. Entrano adesso dall\'arco.');for(let i=0;i<3;i++){const a=delPonte(20.2+i*1.3,159.8,...POSTI[3+i]);M.ami.push(a);if(!i)fumetto(a,'«Il Ponte! È arrivato il Ponte!»',null,'amico')}}
   for(let i=0;i<M.coda.length;i++){const q=M.coda[i];if(q.auto){q.arr-=dt;const v=q.auto,ok=VEH.includes(v),qui=ok&&Math.hypot(v.x-21.5,v.z-158.6)<8;if(!qui&&ok&&q.arr>0)continue;let x=q.lato?16:27,z=158.6;if(ok){x=v.x;z=v.z;v.kind='parked';v.rot=null;v.vf=v.vl=0;v.J=0}q.L.forEach((c,k)=>arriva(c,x+(k%2?1.4:-1.4),z+1.4+(k>1?.8:0)));M.coda.splice(i--,1);continue}
    if(M.wt<q.t||n>=(isTouch?7:9))continue;
    if(q.da==='auto'){const v=autista(q.lato?'fiat238':'fiat131',q.lato?'#3f5a45':'#1f7a4d',q.lato?6:50,158.5,q.lato?17:26,158.6,6.6);if(!v){q.da='arco';continue}q.auto=v;q.arr=13;M.auto=M.auto&&VEH.includes(M.auto)?M.auto:v;(M.aut2=M.aut2||[]).push(v);continue}
    if(q.da==='scale'&&!q.i){sfx.crash(.2);const a=pick(alive(M.ami));if(a)fumetto(a,pick(GRIDA.scale),2.6,'amico')}
    arriva(q.L[0],q.da==='scale'?(q.i%2?24.6:18.4):20.4+q.i%3,q.da==='scale'?171.2:159.2);M.coda.splice(i--,1)}
   // chi resta incastrato o se ne va rientra dall'arco, mai sotto i tuoi occhi: l'ondata deve poter finire
   for(const p of alive(M.nem)){const v=losClear(p.x,p.z,...ppos())&&dist2P(p.x,p.z)<12;p.pe=v?0:(p.pe||0)+dt;if(p.pe>12&&dist2P(p.x,p.z)>7){p.pe=0;[p.x,p.z]=freeSpotNear(20.4+Math.random()*2.4,159.6)}}
   const m=n+M.coda.reduce((k,q)=>k+q.L.length,0);setObj(TT+' · '+(m===1?'ne resta uno':'ne restano '+m),21.5,167);
   if(!M.coda.length&&!alive(M.nem).length){M.coda=null;if(M.w>=tot){M.f=4;fiato();S.flags.koA2=0;big('IL CORTILE È NOSTRO')}else{M.w++;M.at=M.w===5?11:8;S.flags.n5w=M.w;fiato(35);save();toast('Respinti. Le cure e il giubbotto sono in fondo al cortile. Ne arrivano altri.')}}return}
  if(M.f===4){const v=M.auto&&VEH.includes(M.auto)?M.auto:{x:17,z:158.6};setObj('L\'auto di San Donato ha la radio accesa: vai a sentire',v.x,v.z);if(!nearXZ(v.x,v.z,2.6)||M.t2)return;M.t2=true;(async()=>{
    await say(['È Radio Libera, il programma delle dediche.','«...e questa, come ogni notte, è per gli amici di Via Tavo. Alle undici in punto. Da chi vi vuole bene.»'],'L\'AUTORADIO');
    await say(['Le undici. L\'ora in cui cambia la nostra guardia. È così che li avvisano: con una dedica alla radio.','Secondo me a parlare è Gettone. Sta in ospedale, ha bisogno di soldi e un telefono nel corridoio.'],'IL SARACENO');
    const c=await choose('Vuole sapere se sei d\'accordo.',['«Gettone dorme da nove giorni»','«Trovo io chi è stato»','Non dire niente'],'IL SARACENO');S.flags.difeso=c;
    await say(c===0?'Allora portami il nome di quello vero. Comincia dalla radio.':c===1?'Allora muoviti con calma, che chi ha fretta si fa vedere. Comincia dalla radio.':'Allora vai alla radio e fatti dire chi manda quella dedica. Voglio esserne sicuro.','IL SARACENO');
    {const D=S.flags.n5morti||[];if(D.length)await say([D.length===1?D[0]+' è rimasto là sotto. Lo hanno coperto con un lenzuolo steso ad asciugare.':D.slice(0,-1).join(', ')+' e '+D[D.length-1]+' sono rimasti là sotto. Li hanno coperti con le lenzuola stese ad asciugare.',D.includes('Mimmo')?'Mimmo aveva ventun anni. Dalla madre ci vado io, e tu vieni con me.':'Alle famiglie ci penso io. Così si dice.'],'IL SARACENO')}
    const g=(S.civ||0)-M.civ0;S.flags.corteCivili=g;if(g>0)await say('E stanotte è morto uno che abitava qui e non c\'entrava niente. Alla moglie ci devo parlare io.','IL SARACENO');
    S.lire+=3000000;big('+ L. 3.000.000');const q=freeSpotNear(31,157.5);sgombra(false);vicino('a112','#f2c230',q[0],q[1]);impegno('n6')})()}}};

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
    const p=[v.x,v.z];M.merc=null;v.mission=false;S.flags.n8vista=false;sgombra(false);impegno('n8');toast('Il Saraceno mangia sul molo nord, al trabocco. Vuole un nome.')})()}}};

/* ---------------------------------------------------------------- N8 · Un nome: cosa si racconta al Saraceno, sul molo */
const MOLO=[125.5,151.6];
STEPS.n8={setup(){sgombraPed();M.sar=saraceno(...MOLO);setMusic('ferro78');setObj('Il Saraceno ti aspetta sul molo nord, al trabocco',...MOLO);if(!PL.car&&!VEH.some(v=>v.mine&&dist2P(v.x,v.z)<20))vicino('fiat131','#8a1c1c',PL.x,PL.z);if(!S.flags.n8vista){S.flags.n8vista=true;toast('Il Saraceno mangia sul molo, al trabocco. Vuole un nome prima del secondo.')}},
 tick(){if(busy())return;setObj('Il Saraceno ti aspetta sul molo nord, al trabocco',M.sar.x,M.sar.z);if(M.t||!aPiedi()||!nearXZ(M.sar.x,M.sar.z,2))return;if(lvl()>0){setHint('Con una volante dietro no: prima seminala');return}M.t=true;(async()=>{
   await say(['Siediti. Le vongole sono finite, ma il vino no.','Allora. Chi è che manda le dediche?'],'IL SARACENO');
   const o=['«Nando.»','«Non l\'ho trovato.»','«Gettone.»'],c=await choose(S.flags.quaderno?'Il quaderno è nella tua giacca. Lui non lo sa.':'La bisca, i debiti, Zi\' Rocco sulla porta. Lo sai solo tu.',o,'IL SARACENO');S.flags.nome=['nando','nessuno','gettone'][c];{const r=sarNome(c);if(r)await say(r,'IL SARACENO')}
   if(c===0){await say(S.flags.quaderno?['Sfoglia. Legge le tre pagine, piano, fino in fondo. Poi chiude.','Dodici anni. Mi ha tenuto a battesimo la femmina.']:['Nando. Mi ha tenuto a battesimo la femmina.','Se me lo dici senza un pezzo di carta, me lo dici sulla tua faccia. Va bene. Ci metto la tua faccia.'],'IL SARACENO')}
   else if(c===1)await say(['Non l\'hai trovato. Tu, che hai trovato una Spider sotto un telo.','Allora per adesso il nome resta quello che avevo io. Un letto d\'ospedale non scappa.'],'IL SARACENO');
   else await say(['Non chiede niente. Si versa il vino e annuisce, come uno che aveva ragione da nove giorni.','Bravo. Quando esce ne parliamo. Se esce.'],'IL SARACENO');
   await say(['Adesso San Donato. Al Bar Totocalcio tengono la cassa della settimana: venti milioni, in un borsone da calcio.','Quando sei pronto vai là: quattro dei nostri ti aspettano vicino al bar. Adesso ti spiego come si torna a casa.'],'IL SARACENO');await filmato(FILM_CASSA);
   if(!(S.ammo.mitra>30)){giveWeapon('mitra',84);toast('Ricevuto: MITRA · 84 colpi')}impegno('n9')})()}};

/* ---------------------------------------------------------------- N9 · La cassa di San Donato e i ponti chiusi */
const PONTI=[[82,144.4],[68,144.4]];
/* la borsa presa è un punto di ripresa: se cadi o ti arrestano dopo, si riparte con la borsa in mano. Ogni volta che va male, una volante in meno */
const OVEST=[48,143];
STEPS.n9={setup(){sgombraPed();sgombra(false);for(const v of[...VEH])if(v.bloc)killVeh(v);S.loot=0;M.nem=[];M.ami=[];M.bfs=0;const ko=cadute(),borsa=!!S.flags.n9borsa;M.f=borsa?1:0;HEATCAP.n9=ko>1?1.9:ko?2.4:3.4;
   if(borsa){if(!nearPlace('bar_sd',14)){if(PL.car)exitCarForce();placeOnFoot(...freeSpotNear(38.5,189.5))}this.presa()}
   else{for(const[x,z,o]of[[40.6,185.6],[44.6,186.4],[39.4,187.3],[42.6,185.5,{look:{shirt:'#e6dcc6',pants:'#2a2a2a',hair:'#bdbdbd'},hp:90}]])M.nem.push(nemA2(x,z,Object.assign({leash:[42,186,9]},o||{})));
    for(const[x,z]of[[38.5,189.4],[38.5,190.4],[38.4,191.4],[38.6,192.4]]){const a=amico(x,z);a.hp=ko?380:260;M.ami.push(a)}}
   if(S.flags.koA2||ko){S.ammo.mitra=Math.max(S.ammo.mitra||0,56);S.own.mitra=true}
   if(!PL.car&&!VEH.some(v=>v.mine&&dist2P(v.x,v.z)<20))vicino('alfetta','#2b2f38',PL.x,PL.z);if(!borsa){setMusic('questura');big('LA CASSA');objAt('bar_sd','Bar Totocalcio, San Donato: prendi il borsone con la cassa')}},
 presa(){const ko=cadute();M.f=1;S.loot=20000000;S.heat=0;addHeat(ko>1?1:ko?2:3);spawnCD=6;M.div=ko?4:7;
   M.blc=[];for(const[x,z]of PONTI)for(const[dx,id]of[[-.6,'pantera'],[.9,'gazzella']]){const v=newVeh('parked',id,null,x,z+dx,1.35);v.mission=v.bloc=true;M.blc.push(v)}},
 tick(dt){if(busy())return;const q=BST(),vivi=alive(M.nem).filter(p=>Math.hypot(p.x-q.x-.5,p.z-q.z-.5)<10&&(losClear(p.x,p.z,q.x+.5,q.z+.5)||dist2P(p.x,p.z)<8&&losClear(p.x,p.z,...ppos()))); /* contano solo quelli davvero davanti al bar */if((M.bfs-=dt)<=0){M.bfs=.5;const[px,pz]=ppos();if(nearPlace('bar_sd',40))bfsW(Math.floor(px),Math.floor(pz))}
  if(M.f===0){alleati(dt);if(!M.al&&nearPlace('bar_sd',9)){M.al=true;[[39.6,186.2],[39.7,187.6],[40.8,187.7],[38.6,186.9]].forEach(([x,z],i)=>{M.ami[i].guardX=x;M.ami[i].guardZ=z});for(const p of vivi)p.alert=true;toast('«Quello è del Ponte! Rocco, è del Ponte!»');fumetto(M.ami[0],'«Vai alla porta! Qui ci stiamo noi!»',null,'amico')}
   objAt('bar_sd',vivi.length>1?'Bar Totocalcio: caccia San Donato · '+vivi.length+' nemici':'Prendi il borsone davanti alla porta del bar');
   if(!aPiedi()||!nearPlace('bar_sd',1.5))return;if(vivi.length>1){setHint('Troppi, qui davanti: prima fai spazio');return}
   setHint(isTouch?'Tocca ENTRA: prendi il borsone':'Prendi il borsone · E');labB='PRENDI';if(!PRESSED('ENTER'))return;
   S.flags.n9borsa=true;this.presa();save();sfx.jingle();big('BLOCCO STRADALE');toast('Venti milioni in un borsone da calcio. Hanno chiamato i Carabinieri: passa il fiume dal ponte a ovest.');return}
  // la seconda macchina della banda si porta via le volanti
  if(M.div>0&&PL.car&&(M.div-=dt)<=0){const[px,pz]=ppos();M.esca=autista('fiat131','#8a1c1c',px,pz,37,212,8.5);big('CI PENSIAMO NOI');toast('La 131 della banda suona, sgomma e va a sud: due volanti le corrono dietro. Tu vai al ponte.');sfx.horn(1);let k=2;for(const v of VEH.filter(v=>v.kind==='police').sort((a,b)=>dist2P(b.x,b.z)-dist2P(a.x,a.z)))if(k-->0&&(dist2P(v.x,v.z)>8||S.heat>=2))killVeh(v);S.heat=Math.min(S.heat,1.6);HEATCAP.n9=2.4;spawnCD=9}
  const[ppx,ppz]=ppos();if(!M.oltre&&ppz<139)M.oltre=true;if(!M.oltre){setObj('Passa il fiume dal ponte a ovest: quelli del centro sono chiusi',...OVEST);return}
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
 await say(['Il cortile è del Ponte. L\'hai ripreso tu.','La fila c\'è ancora. Ha solo cambiato portone.'],'VIA TAVO');
 await say(S.flags.telefonata?['Dal balcone coi gerani una donna ti chiede se sei quello dell\'ospedale. Il figlio le ha telefonato, dice. Una volta. Si sentiva che sorrideva.']:['Dal balcone coi gerani una donna ti chiede se conosci Tonino. È da maggio che non chiama. Dici che adesso c\'è un telefono, nel corridoio dove sta.'],'LA MADRE DI GETTONE');
 const c=await choose('In tasca hai otto milioni.',['Lasciarle una parte nel cesto','Darle solo un gettone','Andare via'],'');S.flags.cesto=c;
 if(c===0){S.lire=Math.max(0,S.lire-2000000);await say('Il cesto sale piano. Lei guarda dentro, poi guarda te. Non ringrazia, e fa bene.','')}else if(c===1){S.flags.gettoni=(S.flags.gettoni||0)+1;await say('«E mo\' a chi lo chiamo?» Però lo stringe.','LA MADRE DI GETTONE')}else await say('Arrivi all\'arco. Nella fila qualcuno si sposta per farti passare, come si fa con quelli importanti.','');
 S.flags.atto2=true;sgombra(true);go('libero',true);S.clock=29*60;const N={nando:'Hai fatto il nome di Nando.',nessuno:'Non hai fatto nomi.',gettone:'Hai fatto il nome di Gettone.'}[S.flags.nome]||'';
 schedaFine('ATTO II · IL FERRO DI CAVALLO','Pescara, luglio 1984. Il cortile è tornato al Ponte e la cassa di San Donato ha cambiato quartiere. '+N,[['Lire in tasca',fmtL(S.lire)],['Gettoni dati',S.flags.gettoni||0],['Collezione',S.coll.length+'/'+NMOD],['Arresti · Ricoveri',S.busted+' · '+S.wasted]],
  'L\'Atto III sarà nel 1986: il corridoio del Santo Spirito, la bisca del lungofiume e un conto da pagare. Le tue scelte contano. Se resti nel 1984, l\'Atto III ti aspetta al Bar Sport.',[['bAtto3','ATTO III · DUE ANNI DOPO',()=>{JUKE.stop(1200);chiudiFine();atto3Inizio()}],['bEnd','RESTA NEL 1984',()=>{JUKE.stop(1200);chiudiFine()}]])}
