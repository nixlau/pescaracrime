/* ===================== interfaccia, telecamera, ciclo principale ===================== */
let FR=new Set();const PRESSED=k=>{if(FR.has(k)){FR.delete(k);return true}return false};
/* ---------------- veicoli: un passo per tutti ---------------- */
function vehiclesTick(dt){const[px,pz]=ppos(),now=performance.now()/1000;let sirK=0;const act=[];
 for(let i=VEH.length-1;i>=0;i--){const v=VEH[i];const d=Math.hypot(v.x-px,v.z-pz);v.hitCD-=dt;v.heatCD=(v.heatCD||0)-dt;
  if(v.sinking!=null&&v.sinking!==false){v.sinking-=dt*0.45;const[tx,tz]=v.sinkTo;v.x+=(tx-v.x)*Math.min(1,dt*1.5);v.z+=(tz-v.z)*Math.min(1,dt*1.5);v.g.position.set(v.x,-(1-Math.max(0,v.sinking))*2,v.z);v.g.rotation.z=(1-v.sinking)*0.25;
   if(Math.random()<dt*20)sp3(v.x+rnd(-.6,.6),HDX.LIVELLO,v.z+rnd(-.6,.6),0,0.6,0,0.75,0.85,0.95,0.15,0.6,1);if(v.sinking<=0)killVeh(v);continue}
  if(v.kind==='traffic'&&d>42&&!v.rot){killVeh(v);continue}
  if(v.kind==='wreck'){v.wreckT=(v.wreckT||0)+dt;if(v.wreckT>45&&d>30||v.wreckT>10&&!v.mission&&fuoriVista(v.x,v.z)){killVeh(v);continue}}
  if(v.fireT>0){v.fireT-=dt;if(v.fireT<=0){explodeVeh(v);continue}}
  // finché siete uno dentro l'altro il permesso di passare non scade
  if(v.offeso>0)v.offeso-=dt;if(v.passa>0&&(v.passa-=dt)<=0&&PL.car&&v!==PL.car&&satMTV(obb(v,.86),obb(PL.car,.86)))v.passa=0.3;
  if((v===PL.car||v.tipo==='corre')&&(v.volo||rampaStacca(v,dt))){if(v.tipo==='corre'&&v.volo)carDetail(v.g,true);voloTick(v,dt);if(!VEH.includes(v))continue;if(v.g.userData.body)v.g.userData.body.rotation.x=0;updateCarWheels(v.g,v.volo&&!v.volo.ok?0:v.vf,0,dt);continue}
  if(d<40){smokeFor(v,dt);act.push(v)}
  if(v.balla){}else if(v.kind==='player')carControl(v,dt);else if(v.kind==='police'){policeAI(v,dt);sirK=Math.max(sirK,lvl()>=1?clamp(1-d/34,0,1):0)}else if(v.kind==='traffic'){trafficAI(v,dt)}
  else if(v.kind==='parked'||v.kind==='wreck'){if(v.pvx||v.pvz){const nx=v.x+v.pvx*dt,nz=v.z+v.pvz*dt;if(fitsV(v,nx,nz,v.ang)){v.x=nx;v.z=nz}else{v.pvx*=-0.3;v.pvz*=-0.3}const k=Math.exp(-3*dt);v.pvx*=k;v.pvz*=k;if(Math.abs(v.pvx)+Math.abs(v.pvz)<0.03)v.pvx=v.pvz=0}
   if(v.pva){if(fitsV(v,v.x,v.z,v.ang+v.pva*dt))v.ang+=v.pva*dt;v.pva*=Math.exp(-3*dt);if(Math.abs(v.pva)<0.02)v.pva=0}}
  // ruote, stop e livello di dettaglio
  {const sp=v.kind==='traffic'?v.spd:v.vf||0,me=v===PL.car,g=v.g;if(v.kind==='wreck')carDetail(g,false);else carDetail(g,me||d<(g.userData.near?15:12.5));
   if(!me){const giu=((v.spP==null?sp:v.spP)-sp)/dt;v.frT=giu>2.5&&sp>-0.2?0.25:Math.max(0,(v.frT||0)-dt);const da=wrapA(v.ang-(v.angP==null?v.ang:v.angP))/dt;v.volante=Math.abs(sp)>0.4?clamp(da/Math.max(1.2,Math.abs(sp))*1.1*Math.sign(sp),-1,1):0}
   setCarBrake(g,me?!!v.frena:v.kind==='traffic'?v.frT>0||sp<0.15:v.kind==='police'&&v.frT>0,dt);updateCarWheels(g,sp,v.volante||0,dt);v.spP=sp;v.angP=v.ang}
  {const ry=rampaY(v.x,v.z);v.g.position.set(v.x,ry+(GARA.on&&GP.su(v.x,v.z)?.05:0),v.z);v.g.rotation.y=v.ang;if(ry>0||v.inRampa){v.inRampa=ry>0;v.g.rotation.order='YXZ';v.g.rotation.x=ry>0&&v.z<RAMPA.zb?.33*-Math.cos(v.ang):0}}const b=v.g.userData.body;b.rotation.z=clamp((v.vl||0)*0.012,-0.06,0.06);b.rotation.x=clamp(-(v.acc||0)*0.002,-0.03,0.03);if(v.balla)ballaTick(v,dt);
  const u=v.g.userData;if(u.sir.length){const on=v.kind==='police'&&lvl()>=1||(v===PL.car&&v.sirOn);for(const q of u.sir)q.mt.emissiveIntensity=on?(Math.sin(now*14+q.ph*Math.PI)>0?3:0.1):0}}
 sirenaApre(dt);pulisciLontano(dt);collideCars(act);if(PL.car&&PL.car.sirOn)sirK=1;sirenUpdate(sirK,dt);
 TRENO.tick(dt);
 // traffico vivo intorno
 const caos=S.ph==='m2fuga'&&S.festa,want=(caos?1.25:S.festa?1.1:matchOn()?0.55:1)*(isTouch?13:20)*(GARA.on||NOTTE5[S.ph]?0:ppos()[1]>HP+44?(S.ph==='w6'&&M.f===3?.35:.55):1),n=VEH.filter(v=>v.kind==='traffic').length;if(n<want&&Math.random()<dt*(caos?12:4)){const v=spawnTraffic(false);if(v&&S.festa)addFlag(v.g)}}
let noseT=0,backT=0,ancX=0,ancZ=0,ancT=0;
/* ultima risorsa: gas premuto da oltre 3 secondi senza spostarsi (incuneata tra alberi o muretti) → torna sulla strada più vicina */
function rescueCar(v,gas,dt){if(Math.abs(gas)<0.3||Math.hypot(v.x-ancX,v.z-ancZ)>0.5){ancX=v.x;ancZ=v.z;ancT=0;return}ancT+=dt;if(S.festa&&ancT>1.2)for(const o of VEH)if(o.kind==='traffic'&&!(o.varco>0.5)&&Math.hypot(o.x-v.x,o.z-v.z)<6)o.varco=3.2;if(ancT<3.2)return;ancT=0;
 if(VEH.some(o=>o!==v&&Math.hypot(o.x-v.x,o.z-v.z)<(o.s.l+v.s.l)/2+0.25))return; // tamponata da altre auto: non è un incastro
 for(let r=0;r<18;r++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dz))!==r)continue;const x=Math.floor(v.x)+dx,z=Math.floor(v.z)+dz;if(!roadOK(x,z))continue;
  for(const a of[v.ang,0,Math.PI/2])if(fitsV(v,x+.5,z+.5,a)&&!VEH.some(o=>o!==v&&Math.hypot(o.x-x-.5,o.z-z-.5)<2)){v.x=x+.5;v.z=z+.5;v.ang=a;v.vf=v.vl=v.pvx=v.pvz=0;return}}}
/* se spingi e non ti muovi, il mondo collabora: dopo un attimo le auto attorno accostano, poi ti lasciano passare e basta */
let spX=0,spZ=0;function spingi(v,gas,dt){if(Math.abs(gas)<0.3||Math.hypot(v.x-spX,v.z-spZ)>0.45){spX=v.x;spZ=v.z;v.incT=Math.max(0,(v.incT||0)-dt*3);return}v.incT=(v.incT||0)+dt;
 if(v.incT>0.5)for(const o of VEH)if(o!==v&&o.kind!=='police'&&Math.hypot(o.x-v.x,o.z-v.z)<(o.s.l+v.s.l)/2+0.5){if(o.kind==='traffic'){o.angry=0;o.varco=Math.max(o.varco||0,2);if(v.incT>0.6)o.sfila=Math.max(o.sfila||0,1.6)}if(v.incT>0.6)o.passa=1.6}
 if(v.incT>1.6)for(const o of VEH)if(o.kind==='police'&&Math.hypot(o.x-v.x,o.z-v.z)<3)o.passa=1.6}
/* muso contro lo spigolo: dopo mezzo secondo l'auto scivola attorno all'ostacolo verso dove vuoi andare, girandosi quel tanto che serve */
function aggira(v,gas,steer,dt){if(!(v.incT>0.55)||Math.abs(gas)<0.3)return;let dx,dz;
 if(JOY.on&&JOY.m>0.15&&guidaTel()!=='volante'){const m=Math.hypot(JOY.x,JOY.y)||1;dx=JOY.x/m;dz=JOY.y/m}else{const a=v.ang+steer*0.7*Math.sign(gas),s=Math.sign(gas);dx=-Math.sin(a)*s;dz=-Math.cos(a)*s}
 const k=Math.min(2.6,1.2+v.incT*0.5)*dt,w=Math.atan2(-dx,-dz);let da=wrapA(w-v.ang);if(Math.abs(da)>Math.PI/2)da=wrapA(da+Math.PI);const g=clamp(da,-1.6*dt,1.6*dt);
 if(v.agLato==null||!(v.agT>0)){v.agLato=v.agLato===1?-1:1;v.agT=0.9}v.agT-=dt;
 for(const o of[0,.5,-.5,1,-1,1.5,-1.5,2.1,-2.1]){const r=o*v.agLato,c=Math.cos(r),s=Math.sin(r),x=v.x+(dx*c-dz*s)*k,z=v.z+(dx*s+dz*c)*k;for(const a of[v.ang+g,v.ang,v.ang-g])if(fitsV(v,x,z,a)){v.x=x;v.z=z;v.ang=wrapA(a);return}}
 if(fitsV(v,v.x,v.z,v.ang+g))v.ang=wrapA(v.ang+g)}
/* guida aiutata, solo con la levetta: la spinta decide la velocità, prima delle curve si frena da sola, la strada fa da binario e gli spigoli si evitano.
   Se chiedi di girare prima dell'incrocio, l'auto aspetta l'apertura e svolta lì. Si spegne dalla pausa. */
const guidaTel=()=>SET.guida||(SET.aiuto===false?'diretta':'aiutata'),aiutata=()=>guidaTel()==='aiutata';
const GUIDE_TEL={aiutata:'AIUTATA',diretta:'LIBERA',volante:'VOLANTE'},guidaCambia=()=>{const K=Object.keys(GUIDE_TEL);SET.guida=K[(K.indexOf(guidaTel())+1)%3];saveSet();toast({aiutata:'Punta dove vuoi andare: l\'auto segue la strada e frena nelle curve.',diretta:'Punta dove vuoi andare: l\'auto ci va senza aiuti.',volante:'Come in GTA 2: destra e sinistra girano il volante, su accelera, giù frena e fa retromarcia.'}[SET.guida])};
/* la levetta fa da volante: conta il muso dell'auto, non lo schermo */
function levettaVolante(v,hand){const x=JOY.x,y=JOY.y,su=y<.45||Math.abs(x)>y*1.6;const gas=su?clamp(JOY.m*1.15,0,1)*(Math.abs(x)>.8&&y>-.25?.75:1):-clamp((y-.2)*1.6,0,1),s=Math.abs(x)<.14?0:Math.sign(x)*Math.pow((Math.abs(x)-.14)/.86,1.35);return{gas,steer:-s,agile:hand?1.1:1.45,presa:hand?1:1.8}}
function viaLibera(v,a,L){for(const k of[.35,.7,1]){const x=v.x-Math.sin(a)*L*k,z=v.z-Math.cos(a)*L*k;if(!fitsV(v,x,z,a))return false}return true}
function levettaFacile(v,ta,hand){const m=JOY.m,fretta=lvl()>0||S.ph==='m2fuga';let da=wrapA(ta-v.ang);
 // una levetta quasi dritta segue l'asse della strada
 const q=Math.PI/2,ax=Math.round(ta/q)*q,d=wrapA(ta-ax);if(Math.abs(d)<.34)ta=ax+d*clamp((Math.abs(d)-.17)/.17,0,1);da=wrapA(ta-v.ang);
 let curva=Math.abs(da),attesa=false;
 if(curva<.95){const L=clamp(v.vf*.4,1.3,5);for(const o of[0,.09,-.09,.18,-.18,.3,-.3,.45,-.45,.65,-.65])if(viaLibera(v,ta+o,L)){da=wrapA(ta+o-v.ang);break}}
 else if(curva<2.3&&v.vf>.6&&!viaLibera(v,ta,2.5)){const fa=Math.round(v.ang/q)*q;if(viaLibera(v,fa,1.6)){attesa=true;da=wrapA(fa-v.ang)}}
 const top=v.s.vmax*SPEEDK*(fretta?.97:.84)*(.22+.78*Math.pow(m,1.4)),vt=attesa?Math.min(top,5.6):Math.max(Math.min(top,3.6),top*(1-.68*clamp((curva-.2)/1.0,0,1)));
 const gas=v.vf<vt?clamp((vt-v.vf)/2.5,.12,1)*(fretta?.85:.6):v.vf>vt+.8?-clamp((v.vf-vt)/5,.15,1):.05;
 return{gas,steer:clamp(da*3,-1,1),agile:hand?1.15:1.95,presa:hand?1:2.6}}
function carControl(v,dt){let gas=0,steer=0,agile=1,presa=1;const hand=held('RUN');
 if(JOY.on&&JOY.m>0.15&&(guidaTel()==='volante'||GARA.vista)){({gas,steer,agile,presa}=levettaVolante(v,hand))}
 else if(JOY.on&&JOY.m>0.15){const ta=Math.atan2(-JOY.x,-JOY.y),da=wrapA(ta-v.ang);
  v.retro=Math.abs(da)>(v.retro?1.7:2.2)&&v.vf<4;if(v.retro){const da2=wrapA(ta+Math.PI-v.ang);gas=-JOY.m;steer=-clamp(da2*2.5,-1,1)}else if(aiutata()){({gas,steer,agile,presa}=levettaFacile(v,ta,hand))}else{gas=JOY.m*(Math.abs(da)>1.3?0.55:1);steer=clamp(da*2.6,-1,1)}
  // muso contro un ostacolo: con la levetta l'auto fa da sola una breve retromarcia girando verso dove punti
  if(backT>0){backT-=dt;gas=-0.8;steer=-clamp(da*2.6,-1,1)}else if(gas>0&&Math.abs(v.vf)<0.7){noseT+=dt;if(noseT>0.7&&!VEH.some(o=>o!==v&&Math.hypot(o.x-v.x,o.z-v.z)<(o.s.l+v.s.l)/2+0.3)){noseT=0;backT=0.55}}else noseT=0}
 else{gas=(held('U')?1:0)-(held('D')?1:0);steer=(held('L')?1:0)-(held('R')?1:0)}
 if(GARA.on){agile=Math.max(agile,1.65-.5*clamp(Math.abs(v.vf)/v.s.vmax,0,1));presa=Math.max(presa,1.6)} // gomme da gara: le curve del centro sono strette
 if(Math.abs(v.vf)>1.5)steer=clamp(steer+CORPO.sterzo(),-1,1); // quello che hai bevuto
 rescueCar(v,gas,dt);spingi(v,gas,dt);aggira(v,gas,steer,dt);const was=v.vf;stepCar(v,{gas,steer,hand,agile,presa},dt);v.acc=(v.vf-was)/dt;v.gas=gas;
 v.frena=(gas<0&&v.vf>0.5)||hand;v.volante=steer;
 if(hand&&Math.abs(v.vl)>3&&Math.random()<dt*30)sp3(v.x+rnd(-.4,.4),0.1,v.z+rnd(-.4,.4),0,0.3,0,0.7,0.7,0.7,0.35,0.8,0);
 if(v.fireT>0)setHint('VA A FUOCO! ESCI!'+(isTouch?'':' (E)'))}
/* ---------------- telecamera: quella dell'HD di Dino Volante (quasi dall'alto, si porta avanti in velocità; se un palazzo copre, si vede la sagoma) ---------------- */
function camTick(dt){const[px,pz]=ppos(),F=WORLD.FOLLOW;F.title=false;F.fight=!PL.car&&PEDS.some(p=>!p.dead&&p.alert&&p.team!=='civ'&&hostileTo(p)&&dist2P(p.x,p.z)<12);shakeK=Math.max(0,shakeK-dt*1.8);F.x=px;F.z=pz;F.shakeX=(Math.random()-.5)*shakeK;F.shakeZ=(Math.random()-.5)*shakeK;
 boomK=Math.max(0,boomK-dt*3);boom.intensity=boomK*9;
 const v=PL.car;WORLD.update({min:S.clock,inCar:!!v,cx:v?v.x:PL.x,cz:v?v.z:PL.z,ang:v?v.ang:PL.ang,spd:v?v.vf:0,lat:v?v.vl:0,dino:PL.p.g,myCar:v?v.g:null,auto:v?v.id:''})}
/* ---------------- mini-mappa e mappa grande ---------------- */
const MCOL={R:'#4a4d55',X:'#8a7d40','.':'#9c9384',P:'#b9ab90',B:'#6d6458',G:'#4f7a35',A:'#2f5a28',Y:'#d9c48f',S:'#14466a',V:'#1f5a75',F:'#6b5d4f',Q:'#8b877f'};
const MINI=(()=>{const c=canvas(W,H),g=c.getContext('2d'),img=g.createImageData(W,H);const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];const cc={};for(const k in MCOL)cc[k]=hex(MCOL[k]);
 for(let z=0;z<H;z++)for(let x=0;x<W;x++){const c0=cc[G[z][x]]||[80,80,80],i=(z*W+x)*4;img.data[i]=c0[0];img.data[i+1]=c0[1];img.data[i+2]=c0[2];img.data[i+3]=255}g.putImageData(img,0,0);
 {g.strokeStyle='#e8a33d';g.lineWidth=1.4;g.lineJoin='round';g.beginPath();WORLD.ASSE.forEach(([x,z],i)=>g[i?'lineTo':'moveTo'](x+.5,z+.5));g.stroke()} // il viadotto dell'Asse Attrezzato
 g.fillStyle='#b8b2a4';for(const[x,z,w,h]of[[3,199,16,1],[3,218,16,1],[3,199,1,20],[18,199,1,20]])g.fillRect(x,z,w,h);// il muro del carcere
 for(const k in LM){const[x0,z0,x1,z1]=LM[k].r;g.fillStyle=k==='questura'?'#3d7bd9':k==='ospedale'?'#e05555':k==='carcere'?'#8b8370':'#c9a227';g.fillRect(x0,z0,x1-x0+1,z1-z0+1)}return c})();
const ICONS={sala:['J','#ff4f8b'],garage:['P','#4cc9f0'],casatua:['C','#7dffb0'],bar_n:['B','#ffd166'],autosilo:['A','#4cc9f0'],zio:['$','#ff4f8b'],sarto:['G','#9b5de5'],ospedale:['+','#ef476f'],questura:['Q','#3d7bd9'],vernice_n:['V','#06d6a0'],vernice_s:['V','#06d6a0'],bar_sd:['S','#1f7a4d'],carcere:['#','#b8b2a4'],ricev:['X','#ffd23f'],stadio:['⚽','#ffffff'],bar:['b','#ffb35c'],astoria:['b','#ffb35c'],bisca:['♠','#ffd98a'],aeroporto:['✈','#bfe0ff'],comunita:['♥','#9fd08a'],casa:['D','#ffd166'],poste:['P','#ffd23f'],banca:['£','#ffd23f']};
const miniC=$('#mini'),miniG=miniC.getContext('2d');
function drawMini(){const R=isTouch?20:26,sz=miniC.width,sc=sz/(R*2),[px,pz]=ppos();const g=miniG;g.save();g.clearRect(0,0,sz,sz);g.beginPath();g.arc(sz/2,sz/2,sz/2,0,6.283);g.clip();g.fillStyle='#0b1320';g.fillRect(0,0,sz,sz);
 g.imageSmoothingEnabled=false;g.drawImage(MINI,px-R,pz-R,R*2,R*2,0,0,sz,sz);const P=(x,z)=>[(x-px+R)*sc,(z-pz+R)*sc];
 for(const k in ICONS){const q=PLACES[k];if(!q||k==='garage'&&!garageAperto())continue;const[x,y]=P(q.x+.5,q.z+.5);if(x<-6||y<-6||x>sz+6||y>sz+6)continue;g.fillStyle='#000a';g.beginPath();g.arc(x,y,7,0,6.283);g.fill();g.fillStyle=ICONS[k][1];g.font='bold 10px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ICONS[k][0],x,y+0.5)}
 for(const q of MARCHI.concat(impMarchio(),garaMarchio(),carMarchio(),personeMarchi())){let[x,y]=P(q.x,q.z);if(q.imp){const a=x-sz/2,b=y-sz/2,m=Math.hypot(a,b),L=sz/2-10;if(m>L){x=sz/2+a/m*L;y=sz/2+b/m*L}}if(x<-6||y<-6||x>sz+6||y>sz+6)continue;g.fillStyle='#000c';g.beginPath();g.arc(x,y,8,0,6.283);g.fill();g.fillStyle=q.col;g.font='bold 11px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(q.t,x,y+0.5)}
 const blink=Math.floor(performance.now()/250)%2;for(const v of VEH){if(v.kind!=='police')continue;const[x,y]=P(v.x,v.z);g.fillStyle=blink?'#ff2d55':'#29b6f6';g.fillRect(x-3,y-3,6,6)}for(const v of PIL.L){if(v.kind!=='pilota'||v.tipo!=='caccia'||!VEH.includes(v))continue;const[x,y]=P(v.x,v.z);g.fillStyle='#ff4f4f';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.arc(x,y,4,0,6.283);g.fill();g.stroke()}
 if(TRENO.on){const[a,b]=TRENO.span(),A=P(TRENO.RX,a),B=P(TRENO.RX,b);g.strokeStyle='#ff8a2a';g.lineWidth=5;g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}
 for(const p of PEDS){if(p.dead||!p.hostile&&!(p.team==='cop'&&lvl()))continue;const[x,y]=P(p.x,p.z);g.fillStyle='#ff4f4f';g.beginPath();g.arc(x,y,2.5,0,6.283);g.fill()}
 for(const p of PEDS)if(p.amico&&!p.dead){const[x,y]=P(p.x,p.z);g.fillStyle='#39c6ff';g.beginPath();g.arc(x,y,2.6,0,6.283);g.fill()}
 if(OBJ.txt&&OBJ.x!=null&&!OBJ.soft){let[x,y]=P(OBJ.x,OBJ.z);const dx=x-sz/2,dy=y-sz/2,m=Math.hypot(dx,dy),lim=sz/2-8;if(m>lim){x=sz/2+dx/m*lim;y=sz/2+dy/m*lim}g.fillStyle='#ffd166';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.arc(x,y,5+blink,0,6.283);g.fill();g.stroke()}
 const a=PL.car?PL.car.ang:PL.ang;g.translate(sz/2,sz/2);g.rotate(-a);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-7);g.lineTo(5,5);g.lineTo(0,2);g.lineTo(-5,5);g.closePath();g.fill();g.stroke();g.restore()}
/* indirizzo: la via solo se ci sei sopra davvero, altrimenti il quartiere */
let curSt='',stT=0;
function streetTick(dt){stT-=dt;if(stT>0)return;stT=0.3;const[px,pz]=ppos();const n=streetAt(px,pz),q=quartiere(px,pz),t=n&&n!==q?n+' · '+q:q;
 if(t!==curSt){curSt=t;const e=$('#street');e.textContent=t;e.style.opacity=1;e._t=n?3.2:2.2}}
const ZONES=[['ZANNI',40,22],['COLLI',22,96],['FONTE ROMANA',55,100],['PIAZZA SALOTTO',90,91],['CENTRO',98,102],['PORTA NUOVA',96,185],['RANCITELLI',22,186],['SAN DONATO',50,214],['ASSE ATTREZZATO',30,RZ1+5],['PINETA',100,222],['LUNGOMARE',121,60],['AEROPORTO',36,229],['VIA TIBURTINA',24,HP+22.6],['CORSO VENEZIA',25,HP+58],['SOHO',95,HP+58]];
/* la mappa grande mostra Pescara, oppure solo il pezzo di Roma se ci sei dentro */
function drawBigMap(){const[qx,qz]=ppos(),fuori=qz>HP+44?(qx<60?'MILANO':'LONDRA'):qz>HP+8?'ROMA':'';$('#mapw .t').textContent=(fuori||'PESCARA')+' · '+ANNI[S.atto||1];const Z0=fuori==='ROMA'?HP+11:fuori?HP+46:0,ZH=fuori==='ROMA'?29:fuori?30:HP,X0=fuori==='LONDRA'?70:0,XW=fuori==='ROMA'?64:fuori?50:W,c=$('#mapc'),s=Math.max(2,Math.floor(Math.min(innerWidth*0.94/XW,innerHeight*0.86/ZH)*2)/2);c.width=XW*s;c.height=ZH*s;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.translate(-X0*s,-Z0*s);g.drawImage(MINI,0,0,W*s,H*s);
 g.font=`bold ${Math.max(9,s*4.2)}px Bungee, sans-serif`;g.textAlign='center';g.textBaseline='middle';for(const[n,x,z]of ZONES){g.lineWidth=3;g.strokeStyle='#000c';g.strokeText(n,x*s,z*s);g.fillStyle='#fff';g.fillText(n,x*s,z*s)}
 g.font=`${Math.max(8,s*2.6)}px Pixelify Sans, sans-serif`;for(const k in LM){const L=LM[k];if(!L.n)continue;const[x0,z0,x1]=L.r;g.lineWidth=2.5;g.strokeStyle='#000c';g.strokeText(L.n,(x0+x1+1)/2*s,(z0-1.2)*s);g.fillStyle=ICONS[k]?ICONS[k][1]:'#ffe8b0';g.fillText(L.n,(x0+x1+1)/2*s,(z0-1.2)*s)}
 {const q=PLACES.casatua;g.lineWidth=2.5;g.strokeStyle='#000c';g.strokeText('CASA TUA',(q.x+.5)*s,(q.z+2.6)*s);g.fillStyle='#7dffb0';g.fillText('CASA TUA',(q.x+.5)*s,(q.z+2.6)*s)}
 if(OBJ.txt&&OBJ.x!=null){g.fillStyle='#ffd166';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.arc(OBJ.x*s,OBJ.z*s,s*2.2,0,6.283);g.fill();g.stroke()}
 for(const q of MARCHI.concat(impMarchio(),garaMarchio(),carMarchio(),personeMarchi())){g.fillStyle=q.col;g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.arc(q.x*s,q.z*s,s*1.9,0,6.283);g.fill();g.stroke()}
 const[px,pz]=ppos();g.fillStyle='#fff';g.strokeStyle='#ff2d55';g.lineWidth=3;g.beginPath();g.arc(px*s,pz*s,s*2,0,6.283);g.fill();g.stroke()}
/* ---------------- obiettivo: freccia 3D sopra il giocatore, colonna di luce sul posto, freccia sul bordo dello schermo ---------------- */
const MPT=20; // metri per casella (Corso Umberto dalla stazione al mare: circa 40 caselle, 800 metri)
const fmtM=m=>m<1000?Math.round(m/10)*10+' m':(m/1000).toFixed(1).replace('.',',')+' km';
const GUIDE=(()=>{const sh=new THREE.Shape();sh.moveTo(0,-0.62);sh.lineTo(0.42,0.0);sh.lineTo(0.15,0.0);sh.lineTo(0.15,0.5);sh.lineTo(-0.15,0.5);sh.lineTo(-0.15,0.0);sh.lineTo(-0.42,0.0);sh.closePath();
 const geo=new THREE.ExtrudeGeometry(sh,{depth:0.09,bevelEnabled:true,bevelSize:0.025,bevelThickness:0.025,bevelSegments:1});geo.rotateX(Math.PI/2);geo.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({color:col('#ffd166'),emissive:col('#ffb000'),emissiveIntensity:1.1,roughness:0.35,metalness:0.1});
 const edge=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x1a1204,side:THREE.BackSide}));edge.scale.setScalar(1.12);
 const arrow=new THREE.Group(),a=new THREE.Mesh(geo,mat);a.castShadow=true;arrow.add(a,edge);arrow.visible=false;scene.add(arrow);
 // colonna di luce sul posto da raggiungere (come in Dino Volante)
 const ct=canvas(16,128),cg=ct.getContext('2d'),gr=cg.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(255,209,102,0)');gr.addColorStop(0.7,'rgba(255,209,102,.55)');gr.addColorStop(1,'rgba(255,209,102,.95)');cg.fillStyle=gr;cg.fillRect(0,0,16,128);
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,9,16,1,true),new THREE.MeshBasicMaterial({map:tex(ct),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));beam.position.y=4.5;
 const ring=new THREE.Mesh(new THREE.RingGeometry(0.55,0.75,32).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd166,transparent:true,opacity:0.85,depthWrite:false}));ring.position.y=0.06;
 const spot=new THREE.Group();spot.add(beam,ring);spot.visible=false;scene.add(spot);
 return{arrow,spot,beam,ring}})();
const tgtEl=$('#tgt'),tgtArrow=$('#tgtA'),tgtDist=$('#tgtD');const _v3=new THREE.Vector3();
function guideTick(dt){const has=OBJ.txt&&OBJ.x!=null&&S&&S.ph!=='dead';const[px,pz]=ppos();
 if(!has){GUIDE.arrow.visible=GUIDE.spot.visible=false;tgtEl.hidden=true;$('#objd').textContent='';return}
 const dx=OBJ.x-px,dz=OBJ.z-pz,d=Math.hypot(dx,dz),t=performance.now()/1000;
 $('#objd').textContent=d>1.5?' · '+fmtM(d*MPT):'';
 // freccia che gira attorno al giocatore (davanti alla macchina), sempre puntata sull'obiettivo: non lo copre mai
 const A=GUIDE.arrow;A.visible=d>2.2&&!OBJ.soft&&!GARA.vista;const inCar=!!PL.car,ux=dx/(d||1),uz=dz/(d||1),r=inCar?1.75:1.05;
 A.position.set(px+ux*r,(inCar?1.35:0.95)+Math.sin(t*4)*0.07,pz+uz*r);A.rotation.y=Math.atan2(-dx,-dz);A.scale.setScalar(inCar?1.15:0.8);
 GUIDE.spot.visible=!OBJ.soft||d<60;GUIDE.beam.visible=d>3.2&&!DLG;GUIDE.spot.position.set(OBJ.x,0,OBJ.z);GUIDE.beam.material.opacity=0.65+Math.sin(t*3)*0.2;GUIDE.ring.scale.setScalar(1+((t*0.8)%1)*0.6);GUIDE.ring.material.opacity=0.9*(1-((t*0.8)%1));
 // fuori dallo schermo: freccia sul bordo, girata verso l'obiettivo, con la distanza
 _v3.set(OBJ.x,0.5,OBJ.z).project(cam);const W2=innerWidth/2,H2=innerHeight/2;let sx=_v3.x*W2,sy=-_v3.y*H2;const behind=_v3.z>1;
 const mx=W2-46,my=H2-(isTouch?70:58),off=behind||Math.abs(sx)>mx||Math.abs(sy)>my;
 if(!off||OBJ.soft){tgtEl.hidden=true;return}
 if(behind){sx=-sx;sy=-sy}const k=Math.min(mx/Math.max(1e-3,Math.abs(sx)),my/Math.max(1e-3,Math.abs(sy)),1e9);const ex=sx*Math.min(1,k),ey=sy*Math.min(1,k);
 tgtEl.hidden=false;tgtEl.style.transform=`translate(${(W2+ex).toFixed(0)}px,${(H2+ey).toFixed(0)}px)`;tgtArrow.style.transform=`rotate(${Math.atan2(ey,ex)*180/Math.PI+90}deg)`;tgtDist.textContent=fmtM(d*MPT)}
/* ---------------- HUD ---------------- */
const SIRS=[];{const box=$('#sirens');for(let i=0;i<5;i++){const d=document.createElement('div');d.className='sir';box.appendChild(d);SIRS.push(d)}}
const setT=(sel,t)=>{const e=$(sel);if(e._t!==t){e._t=t;e.textContent=t}};
let radioT=0;function radioSay(t){radioT=6;setT('#radio','RADIO · '+t)}
const _setMusic=setMusic; // il nome del brano non compare mai a schermo
function hudTick(dt){mondo88();streetTick(dt);{const e=$('#street');if(e._t>0){e._t-=dt;if(e._t<0.6)e.style.opacity=Math.max(0,e._t/0.6)}}const h=Math.floor(S.clock/60)%24,m=Math.floor(S.clock%60);setT('#date',dataTxt());setT('#clock',String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'));setT('#money',fmtL(S.lire));setT('#nick',S.nick||'');{const b=RAP?Math.floor(RAP.b/10000)*10000:S.borsa||0;setT('#borsa',b>0?'in borsa '+fmtL(b):'')}
 const l=lvl(),bl=Math.floor(performance.now()/200)%2;SIRS.forEach((d,i)=>{const c=i<l?((i+bl)%2?'sir r':'sir b'):'sir';if(d.className!==c)d.className=c});const wl=$('#wlab');wl.hidden=l<1;if(l)setT('#wlab',l+' SU 5 · '+WANTED_LABELS[l]);
 $('#hpb').style.width=clamp(S.hp,0,100)+'%';$('#arb').style.width=clamp(S.arm,0,100)+'%';const w=curW();setT('#wep',w.n+(w.id==='mani'?'':' · '+(S.ammo[w.id]||0)));
 const ve=$('#veh');ve.hidden=!PL.car;if(PL.car){const v=PL.car;setT('#veh',spec(v.id).n+' · '+Math.round(Math.abs(v.vf)/v.s.vmax*kmhDi(v.id))+' km/h · '+Math.max(0,Math.round(v.hp/v.s.hp*100))+'%')}
 const ev=$('#evt');ev.hidden=!S.festa;if(S.festa)setT('#evt','CAROSELLI · calore dimezzato');
 radioT-=dt;$('#radio').hidden=radioT<=0;bigT-=dt;if(bigT<0.6)$('#big').style.opacity=Math.max(0,bigT/0.6);
 const hn=$('#hint');hn.hidden=!hintTxt;if(hintTxt)setT('#hint',hintTxt);hintTxt=null;hintNow=labB||hintAct==='OK'||!PL.car&&nearestEnterable()?hintAct:'';etichette();labB='';hintAct='ENTER';PASSO.tick(Math.min(.1,(performance.now()-(PASSO.l||0))/1000));PASSO.l=performance.now();
 guideTick(dt);INSEGNE.tick();CARTIMP.tick();PERSONE.tick();GARAGE.mondo();countachTick(dt);CAB5.mondo();SEM5.tick();EVA.mondo(dt);CARICA.mondo();cinziaTick(dt);vitaTick(dt);
 miniT-=dt;if(miniT<=0){miniT=0.06;drawMini()}}
let miniT=0;
const GG=['DOM','LUN','MAR','MER','GIO','VEN','SAB'],MM=['GEN','FEB','MAR','APR','MAG','GIU','LUG','AGO','SET','OTT','NOV','DIC'];
function dataTxt(){const d=S.atto===5?new Date(1991,7,7):S.atto===4?new Date(1988,0,25):S.atto===3?new Date(1986,4,3):S.atto===2?new Date(1984,5,15):new Date(1982,6,11);d.setDate(d.getDate()+(S.day||0)+(S.clock>=1440?1:0));return GG[d.getDay()]+' '+d.getDate()+' '+MM[d.getMonth()]+' '+d.getFullYear()}
/* ---------------- un fotogramma di gioco ---------------- */
let musicCD=0;
function gameTick(dt){
 FR=new Set(PRESS.splice(0));
 if(FR.has('MAP')){const mw=$('#mapw');mw.hidden=!mw.hidden;if(!mw.hidden)drawBigMap();return}
 if(FR.has('MENU')){pauseMenu();return}
 if(S.ph==='dead'){vehiclesTick(dt);combatTick(dt);PART.tick(dt);return}
 // mondo
 clockTick(dt);if(RAP)rapinaTick(dt);heatTick(dt);missionTick(dt);barettoTick(dt);viziTick(dt);voliTick(dt);guzziTick(dt);garaLibera(dt);carminTick(dt);calessiAvviso(dt);
 if(RAP){vehiclesTick(dt);combatTick(dt);PART.tick(dt);engineUpdate(null,0,0,false);return}
 if(PRESSED('WEP'))nextWeapon();
 if(CLX&&((clxT+=dt)>.24&&!held('HORN')||clxT>5||!PL.car)){CLX();CLX=null}
 if(PRESSED('HORN')){if(PL.car){if(PL.car.g.userData.sir.length){PL.car.sirOn=!PL.car.sirOn;toast(PL.car.sirOn?'Sirena accesa: il traffico si scansa':'Sirena spenta')}else{if(CLX)CLX();CLX=clacson(1,PL.car.id,0,0);clxT=0}for(const v of VEH)if(v.kind==='traffic'&&dist2P(v.x,v.z)<7&&!(v.angry>0))v.ghost=1;
  // nei caroselli il clacson è una lingua: chi ti sta davanti accosta e lascia un varco in mezzo
  if(PL.car&&S.festa)for(const v of VEH)if(v.kind==='traffic'&&!(v.varco>0.5)){const dx=v.x-PL.car.x,dz=v.z-PL.car.z,av=-Math.sin(PL.car.ang)*dx-Math.cos(PL.car.ang)*dz,la=Math.abs(Math.cos(PL.car.ang)*dx-Math.sin(PL.car.ang)*dz);if(av>-1&&av<11&&la<3){v.varco=3.2;if(Math.random()<0.35)setTimeout(()=>sfx.carosello&&sfx.carosello(),150+Math.random()*500)}}}}
 if(PRESSED('ENTER')){if(PL.car)exitCar();else{const v=nearestEnterable();if(v)enterCar(v)}}
 if((held('FIRE')||FR.has('FIREP'))&&!M.noFuoco)playerFire();
 if(!PL.car){let mx=0,mz=0;if(JOY.on){mx=JOY.x;mz=JOY.y}else{mx=(held('R')?1:0)-(held('L')?1:0);mz=(held('D')?1:0)-(held('U')?1:0)}[mx,mz]=CORPO.cammina(mx,mz);playerFoot(dt,mx,mz,held('RUN')&&!PL.heavy);
  const v=nearestEnterable();if(v&&!hintTxt)setHint(isTouch?(v.mine?'Sali: ':'Ruba: ')+spec(v.id).n:'E · ruba '+spec(v.id).n)}
 vehiclesTick(dt);combatTick(dt);PART.tick(dt);
 const v=PL.car;engineUpdate(v?v.s:null,v?Math.abs(v.vf):0,v?Math.abs(v.gas||0):0,!!v&&SET.sfx);
 musicCD-=dt;if(musicCD<=0){musicCD=1;const want=M.mus!==undefined?M.mus:lvl()>=3?'questura':S.ph==='libero'||S.ph==='finale'?(S.festa?'asse84':'londraNoir'):S.ph.startsWith('m2')?'poliziottesco74':S.ph==='m3'?'questura':'ferro78';setMusic(want)}
 autosave-=dt;if(autosave<=0){autosave=20;if(S.ph==='libero'&&!PL.car&&lvl()<1)save()}}
let autosave=20;
/* ---------------- menu di pausa ---------------- */
/* pagina dei comandi: si apre dalla pausa e ci ritorna */
const COMANDI=isTouch?[['A piedi',[['LEVETTA','cammina'],['CORRI','tieni premuto per correre'],['SALI|ENTRA','ruba o prendi un\'auto, entra nei negozi'],['FUOCO','spara o colpisci (tieni premuto)'],['ARMA','cambia arma']]],
  ['In auto',[['LEVETTA','punta dove vuoi andare. Da MENU → Guida puoi usarla come un volante'],['DERAPA','freno a mano'],['SCENDI','quando sei quasi fermo'],['FUOCO','spara dal finestrino'],['CLACSON','clacson, o sirena sulle volanti']]],
  ['La fuga',[['LEVETTA','sterza (l\'auto accelera da sola)'],['TURBO','più veloce, senza far bollire il motore'],['FRENA','rallenta']]],
  ['Sempre',[['MENU','pausa, mappa, comandi']]]]
 :[['A piedi',[['W A S D|frecce','cammina'],['SHIFT|C','corri'],['E|INVIO','ruba o prendi un\'auto, entra, parla'],['SPAZIO|F|CTRL','spara o colpisci (tieni premuto)'],['Q','cambia arma']]],
  ['In auto',[['W|↑','accelera'],['S|↓','frena e retromarcia'],['A D|← →','sterza'],['SHIFT|C','freno a mano, per derapare'],['E|INVIO','scendi, da quasi fermo'],['SPAZIO|F|CTRL','spara dal finestrino (pistola e mitra)'],['H','clacson, o sirena sulle volanti']]],
  ['La fuga',[['W|↑','accelera'],['A D|← →','sterza'],['S|↓','frena'],['SHIFT|C','turbo, senza far bollire il motore']]],
  ['Sempre',[['M|TAB','mappa della città'],['ESC|P','pausa'],['F9','qualità grafica'],['F8','mostra gli FPS'],['INVIO|SPAZIO','avanti nei dialoghi']]]];
let CMD=null;
function showCmd(){return new Promise(r=>{const c=$('#cmd');c.innerHTML='<div class="box"><h3>COMANDI</h3><div class="cols scr">'+COMANDI.map(([t,L])=>`<section><h4>${t}</h4>${L.map(([k,d])=>`<div class="r"><span class="k">${k.split('|').map(q=>`<kbd>${q}</kbd>`).join(' ')}</span><span>${d}</span></div>`).join('')}</section>`).join('')+`</div><button class="btn" id="bCmd">INDIETRO</button></div>`;c.hidden=false;scorri(c.querySelector('.scr'));CMD=()=>{CMD=null;c.hidden=true;PRESS.length=0;r()};$('#bCmd').onclick=()=>CMD&&CMD()})}
function cmdInput(){while(PRESS.length){const p=PRESS.shift();if(p==='MENU'||p==='OK'&&!isTouch){CMD();return}}}
async function pauseFuga(){sirenUpdate(0,.1);if(AC)engineUpdate(null,0,0,false);const pr=choose('PAUSA · la fuga',['Riprendi','Comandi','Musica: '+(SET.music?'SÌ':'NO'),'Grafica e FPS']);DLG.esc=true;const c=await pr;if(c===1){await showCmd();return pauseFuga()}if(c===3){await menuGrafica();return pauseFuga()}if(c===2){SET.music=!SET.music;saveSet();musLabel()}}
/* ---------------- guasti: il gioco non deve mai restare congelato =====================
   Un errore in un fotogramma non ferma i successivi: si annota e si va avanti. Se la scheda video perde la grafica si salva e si riparte, con le ombre leggere. */
const DIARIO={leggi(){try{return JSON.parse(localStorage.getItem('pc-diario')||'[]')}catch(_){return[]}},
 scrivi(t){const L=this.leggi();L.push({t:new Date().toISOString().slice(0,16),q:HDX.q,o:HDX.noOmbre?0:1,f:S?S.ph:'titolo',x:t});try{localStorage.setItem('pc-diario',JSON.stringify(L.slice(-8)))}catch(_){}},
 ultimo(){const L=this.leggi(),u=L[L.length-1];return u?' Ultimo guasto ('+u.t.replace('T',' ')+'): '+u.x.slice(0,90)+'.':''}};
const GUASTI=new Set();function guasto(e){const k=String(e&&e.message||e).slice(0,120);if(GUASTI.has(k))return;GUASTI.add(k);DIARIO.scrivi(k+' · '+String(e&&e.stack||'').split('\n').slice(1,3).map(r=>(/at (\S+)/.exec(r)||[])[1]||'').join('<'));setTimeout(()=>{throw e})}
/* una scena che si rompe a metà lascerebbe la missione appesa (M.t resta vero): si annota e, se dopo un attimo non sta succedendo niente, la missione riparte dal suo inizio */
addEventListener('unhandledrejection',e=>{const err=e.reason;if(!(err instanceof Error)||err instanceof DOMException)return;/* schermo intero o audio negati dal browser: non sono guasti */e.preventDefault();GUASTI.delete(String(err&&err.message||err).slice(0,120));guasto(err);const ph=S&&S.ph;setTimeout(()=>{if(!S||S.ph!==ph||DLG||INTRO||CARD||FUGA||GIOCO||!M.t&&ph!=='wait'||!STEPS[ph]||!STEPS[ph].setup)return;M.t=false;M.noFuoco=null;toast('Qualcosa si è inceppato: si riprende da qui.');try{STEPS[ph].setup(true)}catch(x){guasto(x)}},1800)});
let PERSA=false;function graficaPersa(){if(PERSA)return;PERSA=true;let L=[];try{L=JSON.parse(sessionStorage.getItem('pc-perse')||'[]').filter(t=>Date.now()-t<180000);L.push(Date.now());sessionStorage.setItem('pc-perse',JSON.stringify(L))}catch(_){}
 DIARIO.scrivi('la scheda video ha perso la grafica');save();try{if(!HDX.noOmbre)localStorage.setItem('pc-ombre','0');else localStorage.setItem(HDX.D.KEY,'media')}catch(_){}
 const basta=L.length>=3,d=document.createElement('div');d.id='persa';d.style.cssText='position:fixed;inset:0;z-index:200;display:grid;place-items:center;text-align:center;background:#0a0a10;color:#fff;font:600 20px/1.45 Roboto,system-ui,sans-serif;padding:24px';
 d.textContent=basta?'La scheda video si è fermata tre volte. La partita è salva: chiudi del tutto il gioco (o Chrome) e riaprilo.':'La scheda video si è fermata. La partita è salva: riparto con una grafica più leggera, poi tocca CONTINUA.';document.body.appendChild(d);
 if(AC)try{AC.suspend()}catch(_){}if(!basta)setTimeout(()=>location.reload(),2600)}
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(document.hidden)document.addEventListener('visibilitychange',()=>graficaPersa(),{once:true});else graficaPersa()});
/* ---------------- grafica: qualità, risoluzione, contatore dei fotogrammi, scheda video in uso ---------------- */
const SCHEDA=(()=>{try{const g=renderer.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');let n=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'';const m=/ANGLE \([^,]*, *([^,]+)/.exec(n);if(m)n=m[1];return n.replace(/ Direct3D.*| \(0x.*| OpenGL.*|\(R\)|\(TM\)/g,'').trim()}catch(_){return''}})();
const INTEGR=/Intel.*(UHD|HD|Iris|Graphics)|Radeon(\(TM\))? Graphics|AMD Radeon \d{3}M/i.test(SCHEDA);
let fpsN=0,fpsT=performance.now(),fpsV=0;function fpsTick(){fpsN++;const n=performance.now();if(n-fpsT<500)return;fpsV=Math.round(fpsN*1000/(n-fpsT));fpsN=0;fpsT=n;const e=$('#fps');e.hidden=!SET.fps;if(SET.fps)e.textContent=fpsV+' FPS · '+HDX.q.toUpperCase()+' · '+renderer.domElement.width+'×'+renderer.domElement.height}
function fpsCambia(){SET.fps=!SET.fps;saveSet();fpsT=0}
addEventListener('keydown',e=>{if(e.key==='F8'){e.preventDefault();fpsCambia()}});
async function menuGrafica(){for(let sel=0;;){const Q=['ultra','alta','media'],H=window.__hd,din=H.settings[1];
  const pr=choose((SCHEDA?'Scheda video: '+SCHEDA+'. ':'')+(INTEGR&&!isTouch?'È quella integrata: se il PC ne ha una più potente, usa la versione Windows. ':'')+'Ora: '+fpsV+' FPS.'+DIARIO.ultimo(),['Qualità: '+HDX.q.toUpperCase(),'Risoluzione automatica: '+din.get().toUpperCase(),'Mostra gli FPS: '+(SET.fps?'SÌ':'NO'),'Ombre: '+(HDX.noOmbre?'LEGGERE':'COMPLETE')+' (riavvia)','Indietro'],'GRAFICA');DLG.sel=sel;DLG.esc=true;DLG.escV=4;drawDlg();const c=await pr;
  if(c===0)HDX.setQuality(Q[(Q.indexOf(HDX.q)+1)%3],true);else if(c===1)din.set(din.get()==='No'?'Sì':'No');else if(c===2)fpsCambia();else if(c===3){try{localStorage.setItem('pc-ombre',HDX.noOmbre?'1':'0')}catch(_){}save();location.reload();return}else return;sel=c;await new Promise(r=>setTimeout(r,60))}}
async function pauseMenu(){if(DLG||CMD)return;const LS=lasciabile();const pr=choose('PAUSA · '+(S.ph==='libero'?'città libera, '+ANNI[S.atto||1]:['','Atto I','Atto II','Atto III','Atto IV','Atto V'][S.atto||1]),['Riprendi','Comandi','Mappa','Grafica e FPS','Musica: '+(SET.music?'SÌ':'NO'),'Effetti sonori: '+(SET.sfx?'SÌ':'NO')].concat(isTouch?['Guida: '+GUIDE_TEL[guidaTel()]]:[],LS?['Lascia la missione']:[],['Salva e torna al titolo']));DLG.esc=true;const c=await pr;
 if(LS&&c===(isTouch?7:6))return lasciaMissione();
 if(c===1){await showCmd();return pauseMenu()}
 if(c===3){await menuGrafica();return pauseMenu()}
 if(c===2){$('#mapw').hidden=false;drawBigMap()}else if(c===4){SET.music=!SET.music;saveSet();if(!SET.music)_setMusic(null);musLabel()}else if(c===5){SET.sfx=!SET.sfx;saveSet();applyVol()}else if(isTouch&&c===6){guidaCambia();return pauseMenu()}else if(c===(isTouch?7:6)+(LS?1:0)){save();location.reload()}}
$('#mapw').addEventListener('pointerdown',e=>{e.stopPropagation();$('#mapw').hidden=true});
/* ---------------- avvio ---------------- */
function startWorld(){$('#side').hidden=false;document.body.classList.add('ingame');spawnParked();seedPicks();for(let i=0;i<(isTouch?12:18);i++)spawnTraffic(true)}
/* cartello di caricamento: brano, titolo dell'atto, si salta con un tocco */
let CARD=false,cardEnd=null;
async function loadCard(h1,h2,p,ms,build,brano){const c=$('#card');CARD=true;c.querySelector('h1').textContent=h1;c.querySelector('h2').textContent=h2;c.querySelector('p').textContent=p;c.hidden=false;void c.offsetWidth;c.classList.remove('out');$('#title').hidden=true;JUKE.play(brano||'napoli');
 await new Promise(r=>setTimeout(r,550));build();await new Promise(r=>{const t=setTimeout(r,ms);cardEnd=()=>{clearTimeout(t);r()}});cardEnd=null;PRESS.length=0;CARD=false;JUKE.stop(1200);c.classList.add('out');setTimeout(()=>c.hidden=true,520)}
$('#card').addEventListener('click',()=>cardEnd&&cardEnd());addEventListener('keydown',e=>{if(CARD&&cardEnd&&(e.key==='Enter'||e.key===' ')){e.preventDefault();cardEnd()}});
async function newGame(){if(CARD)return;await loadCard('ATTO I','PESCARA · DOMENICA 11 LUGLIO 1982','Alle otto gioca l\'Italia. Le saracinesche sono già giù, le strade si svuotano. Al Bar Sport il Saraceno ha un lavoro per te.',3600,()=>{S=newState();startWorld();PL.car=null;introPrepara()});PL.car=null;go('intro');$('#title').hidden=true;if(location.hash!=='#senzafilm')await introCutscene();setTimeout(()=>toast('Stasera Italia–Germania al Bernabéu. Fischio d\'inizio alle 20:00.'),1500)}
async function continueGame(){if(CARD)return;let s=null;try{s=JSON.parse(localStorage.getItem(SKEY))}catch(_){}if(!s)return newGame();await loadCard('BENTORNATO','PESCARA · '+({2:'ESTATE 1984',3:'ESTATE 1986',4:'1988',5:'ESTATE 1991'}[s.atto]||'LUGLIO 1982'),(s.nick||'Ragazzo')+', la città è dove l\'avevi lasciata.',4500,()=>{S=Object.assign(newState(),s);S.heat=0;YEAR=ANNI[S.atto||1];HDX.ferro&&HDX.ferro(YEAR);startWorld()});
 let back={wait:'m2',m1b:'m1',m2c:'m2b',m2d:'m2b',dead:'libero',finale:'libero'}[S.ph]||S.ph;if(S.atto===3){if(!A3BACK[back]&&back!=='libero')back=S.flags.atto3?'libero':S.flags.a3ph||'v1';else back=A3BACK[back]||back}else if(S.atto===4){if(!A4BACK[back]&&back!=='libero')back=S.flags.atto4||!S.flags.a4ph?'libero':A4BACK[S.flags.a4ph]||'libero';else back=A4BACK[back]||back}else if(S.atto===5){if(!A5BACK[back]&&back!=='libero')back=S.flags.atto5||!S.flags.a5ph?'libero':A5BACK[S.flags.a5ph]||'libero'}else if(back==='wait'||S.atto===2&&S.ph==='wait')back=S.flags.atto2?'libero':S.flags.atto2a?(S.flags.nome?'n9':S.flags.n6vista?(S.flags.cab?'n7':'n6'):S.flags.n5vista?'n5':'libero'):S.flags.n1?'n2':'libero';S.ph=back;if(COLPO[back]){$('#title').hidden=true;snap(back);riparti(back);toast('Bentornato, '+(S.nick||'ragazzo')+'.');return}
 if(back==='intro')STEPS.intro.setup();else{const[x,z]=freeSpotNear(S.px||PLACES.bar_n.x,S.pz||PLACES.bar_n.z);placeOnFoot(x,z);if(back==='m3'){M.alf=parkMission('alfetta','#1e293b','bar_n',10);S.loot=S.loot||30000000}STEPS[back].setup&&STEPS[back].setup(true)}
 $('#title').hidden=true;toast('Bentornato, '+(S.nick||'ragazzo')+'.')}
$('#help').innerHTML=isTouch?'':
 'WASD/frecce: muoviti e guida · SHIFT: corri / freno a mano · E: sali, scendi, entra · SPAZIO: spara · Q: arma · H: clacson/sirena · M: mappa · ESC: pausa';
try{const s=JSON.parse(localStorage.getItem(SKEY)||'null');if(s){const b=$('#bCont');b.hidden=false;b.textContent='CONTINUA · '+['','ATTO I','ATTO II','ATTO III','ATTO IV','ATTO V'][s.atto||1]}}catch(_){}
const begin=f=>e=>{e.stopPropagation();LANDSCAPE();audioUnlock();PRESS.length=0;f()};
$('#bNew').addEventListener('click',begin(()=>{if(!$('#bCont').hidden&&!confirm('Ricominciare da capo? Il salvataggio verrà sovrascritto.'))return;newGame()}));$('#bCont').addEventListener('click',begin(continueGame));
addEventListener('pointerdown',audioUnlock,{once:true});addEventListener('keydown',audioUnlock,{once:true});
function musLabel(){$('#bMus').textContent='MUSICA: '+(SET.music?'SÌ':'NO');JUKE.refresh()}musLabel();
$('#bMus').addEventListener('click',e=>{e.stopPropagation();SET.music=!SET.music;saveSet();if(AC)applyVol();musLabel()});audioUnlock();
/* inquadratura del titolo: si vola sopra la città al tramonto */
let titleT=0;
let last=performance.now();
const tall=matchMedia('(orientation:portrait)'),upright=()=>isTouch&&tall.matches;
/* telefono in verticale: gioco e suoni in pausa finché non lo si gira */
tall.addEventListener('change',()=>{if(!isTouch||!AC)return;if(tall.matches)AC.suspend();else if(!document.hidden)AC.resume()});
function frame(t){requestAnimationFrame(frame);try{giro(t)}catch(e){guasto(e)}}
function giro(t){fpsTick();const dt=Math.min(0.05,(t-last)/1000);last=t;if(upright()){PRESS.length=0;return}
 if(!$('#title').hidden){titleT+=dt;const F=WORLD.FOLLOW;F.title=true;F.shakeX=F.shakeZ=0;F.x=OX+30+Math.sin(titleT*0.05)*12;F.z=OZ+70-(titleT*0.5)%50;WORLD.update(null);WORLD.draw(dt);return}
 if(CARD)return;if(INTRO){introTick(dt);if(INTRO&&INTRO.synth&&SET.music)musicTick();return}if(CMD){cmdInput();return}if(GIOCO){giocoInput();return}
 if(FUGA){if(DLG)dlgInput();else if(PRESS.includes('MENU')){PRESS.length=0;pauseFuga()}else{PRESS.length=0;etichette();FUGA.frame(dt)}return}
 if(DLG){dlgInput();}else if(S&&$('#end').hidden&&$('#mapw').hidden){try{gameTick(dt)}catch(e){guasto(e)}}else if(S&&!$('#mapw').hidden){const p=PRESS.splice(0);if(p.includes('MAP')||p.includes('MENU')||p.includes('OK'))$('#mapw').hidden=true}else PRESS.length=0;
 if(!S)return;try{camTick(dt);hudTick(dt);if(SET.music)musicTick()}catch(e){guasto(e)}WORLD.draw(dt)}
requestAnimationFrame(frame);
WORLD.setToast(t=>toast(t));
let CLX=null,clxT=0;// clacson tenuto premuto
window.__pc={rotteVerso,autista,CARICA,arrivaCarminuccio,grazieCarminuccio,get FILM_CARICA(){return FILM_CARICA},get PARATA(){return PARATA},get filmParata(){return filmParata},get conBrano(){return conBrano},save,PARK,KEYS,walkable,EVA,FUOCHI,atto5Cabina,get FILM_CARCERE(){return FILM_CARCERE},get FILM_MURO(){return filmMuro()},scene,DIARIO,guasto,SALA,mareMosso,abusivo,salaMenu,viaVicina,get FILM_SEMAFORO(){return filmSemaforo(true)},get FILM_CINZIA(){return filmCinzia()},pedHurt,CAB5,SEM5,PONTI5,chiudiPonte,ponti5Via,BLK5,atto5Mondo,A5BACK,fine5,torna5,chi5,get FILM_PONTI5(){return FILM_PONTI5},get FILM_CASA5(){return FILM_CASA5},get FILM_STRADE(){return FILM_STRADE},get FILM_RE(){return filmRe()},get FILM_PATTO(){return filmPatto()},get FILM_MOLO(){return filmMolo()},GARAGE,garageLista,garageFuori,garageMenu,mancano,PERSONE,STEPS,guzziCasa,guzziTick,provaFatta,dono,sottoIPini,fiducia,pagaPacco,parteRoma,sarOttantadue,sarNome,sarCortile,sarMani,sarRoma,sarFirma,sarRagazzo,quadernetto,oblio,bustaCircolo,corsaCalessi,garaVista,garaRifai,CAMG,carminParla,carmDove,get CARM(){return CARM},get CAVG(){return CAVG},PIL,GARA,garaTick,TRAM,mondo88,atto4Mondo,A4BACK,BLOCCHI,fugaVia,POSTI4,posto4,get FILM_VIADOTTO(){return FILM_VIADOTTO},get FILM_TRENO(){return FILM_TRENO},get FILM_MILANO(){return FILM_MILANO},get FILM_BLOCCO(){return FILM_BLOCCO},get FILM_LONDRA(){return FILM_LONDRA},get FILM_PARTENZA(){return FILM_PARTENZA},get FILM_CARTELLA(){return filmCartella()},get FILM_TAXI(){return filmTaxi()},get FILM_FINE4(){return FILM_FINE4},newVeh,RAMPA,clacson,kmhDi,HDX,VOLI,passaTempo,oraN,bancoTira,smVal,mazzo,IMP,impegno,dovImp,lasciaMissione,lasciabile,atto2Mondo,atto3Mondo,scopa,setteMezzo,puntoBanco,roulette,get GIOCO(){return GIOCO},VZ,CORPO,crollo,filmPartita,amichevole,get FILM_PARTITA(){return filmPartita({avv:'Dinamo Spalato',p:2,a:1,g:[['P','Rebonetti'],['A','Petrić'],['P','Paganucci']]})},get LUL(){return LUL},get SVE(){return SVE},viziNotte,SET,wasted,FUM,vitaTick,VITA,fumetto,scegliVoce,sfx,makeCar,carDetail,setCarBrake,updateCarWheels,burnCar,addFlag,MODELS,paintMat,step:(n,dt)=>{for(let i=0;i<n;i++){if(DLG)break;gameTick(dt||0.05)}},get S(){return S},PL,VEH,PEDS,PICKS,PLACES,LM,M,go,STEPS,OBJ,addHeat,lvl,giveWeapon,newGame,T,G,WORLD,streetAt,quartiere,joy:JOY,fits,enter:enterCar,LANE,TRENO,sponda,fuoriVista,addTraffic,fuga,reachable,CAB,get GIRO(){return GIRO},get RAP(){return RAP},CABT,MARCHI,autista,guidaTel,LEV:levettaVolante,get DLG(){return DLG},get INTRO(){return INTRO},get INTRO_SHOTS(){return INTRO?INTRO.shots:INTRO_SHOTS},filmato,get FILM_CASSA(){return FILM_CASSA},get FILM_CORRIDOIO(){return FILM_CORRIDOIO},get FILM_VELLUTO(){return FILM_VELLUTO},get FILM_ROMA(){return FILM_ROMA},S4,get FILM_CORTILE(){return FILM_CORTILE},press:PRESS,freeSpot:freeSpotNear,riparti,busted,wasted,keys:KEYS,get FUGA(){return FUGA}};
