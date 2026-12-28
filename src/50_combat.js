/* ===================== a piedi: armi, passanti, bande, agenti, raccolte ===================== */
const WEAPONS=[
 {id:'mani',n:'PUGNI',dmg:26,range:1.5,cd:0.34,spread:0,pellets:1,driveBy:false},
 {id:'pist',n:'BERETTA 9MM',dmg:28,range:14,cd:0.28,spread:0.04,pellets:1,driveBy:true,ammo:12,cost:1500000,ammoCost:150000},
 {id:'lup',n:'DOPPIETTA',dmg:20,range:7.8,cd:0.85,spread:0.22,pellets:5,driveBy:false,ammo:6,cost:3500000,ammoCost:300000},
 {id:'mitra',n:'MITRA',dmg:16,range:12,cd:0.11,spread:0.11,pellets:1,driveBy:true,ammo:28,cost:6500000,ammoCost:500000}];
const WI=id=>WEAPONS.findIndex(w=>w.id===id);
const curW=()=>WEAPONS[S.wep]||WEAPONS[0];
function nextWeapon(){for(let i=1;i<=WEAPONS.length;i++){const k=(S.wep+i)%WEAPONS.length,w=WEAPONS[k];if(w.id==='mani'||(S.own[w.id]&&S.ammo[w.id]>0)){S.wep=k;sfx.blip();toast(w.n+(w.id==='mani'?'':' · '+S.ammo[w.id]+' colpi'));return}}}
function giveWeapon(id,ammo){const w=WEAPONS[WI(id)];S.own[id]=true;S.ammo[id]=(S.ammo[id]||0)+(ammo||w.ammo*3);S.wep=WI(id)}
/* traccianti: segmenti luminosi che svaniscono */
const TRC=(()=>{const N=96,pos=new Float32Array(N*6),colA=new Float32Array(N*6),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(colA,3));
 const line=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));line.frustumCulled=false;line.renderOrder=6;scene.add(line);
 const life=new Float32Array(N);let i=0;
 const add=(x0,z0,x1,z1,y)=>{const k=i++%N;y=y||0.62;pos.set([x0,y,z0,x1,y,z1],k*6);life[k]=0.09};
 const tick=dt=>{for(let k=0;k<N;k++){if(life[k]>0)life[k]-=dt;const a=Math.max(0,life[k]/0.09);colA[k*6]=a;colA[k*6+1]=a*0.85;colA[k*6+2]=a*0.45;colA[k*6+3]=a*0.6;colA[k*6+4]=a*0.4;colA[k*6+5]=a*0.15}
  geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true};return{add,tick}})();
const flash=new THREE.PointLight(0xffc070,0,6,2);scene.add(flash);let flashK=0;
/* ---------------- persone a terra ---------------- */
const PEDS=[];
const TEAMS={
 civ:{hp:40,spd:1.2,hostile:false},
 cop:{hp:70,spd:2.6,wep:'pist',acc:0.45,look:{shirt:'#2b3f73',pants:'#1c2541',cap:'#1c2541',sleeve:'#2b3f73'}},
 fal:{hp:55,spd:2.4,wep:'mani',acc:0.5,look:{shirt:'#7a5c3e',pants:'#3e2c1c',sleeve:'#e8e1c8'}},
 vincenzo:{hp:120,spd:2.1,wep:'lup',acc:0.5,look:{shirt:'#e8e1c8',pants:'#3e2c1c',hair:'#bdbdbd'}},
 bar:{hp:50,spd:2.4,wep:'mani',acc:0.5,look:{shirt:'#cbd5e1',pants:'#334155'}},
 walter:{hp:80,spd:2.4,wep:'pist',acc:0.34,look:{shirt:'#8c6f3f',pants:'#4a3b22',hair:'#2a1a10',sleeve:'#8c6f3f'}},
 cust:{hp:50,spd:1.2,wep:'mani',hostile:false,look:{shirt:'#5b6b52',pants:'#2f3a2c',hair:'#d8d8d8',cap:'#3d4a38',sleeve:'#5b6b52'}},
 guard:{hp:80,spd:2.5,wep:'pist',acc:0.42,look:{shirt:'#111827',pants:'#111827',hair:'#1a1a1a'}},
 nat:{hp:999,spd:1,hostile:false,look:{shirt:'#ff4f8b',pants:'#1b1b2a',hair:'#4a2a18',dress:true}},
 gett:{hp:60,spd:1.2,hostile:false,look:{shirt:'#6b7fa8',pants:'#3a3f4a',hair:'#2a1a10',skin:'#e2c3a4'}},
 sd:{hp:75,spd:2.6,wep:'pist',acc:0.42,look:{shirt:'#1f7a4d',pants:'#1f2937'}},
 sd_boss:{hp:130,spd:2.3,wep:'mitra',acc:0.45,look:{shirt:'#0f3d26',pants:'#111',hair:'#333'}},
 gang:{hp:60,spd:2.3,wep:'pist',acc:0.4,hostile:false,look:{shirt:'#3b2f2a',pants:'#1f2937'}}};
function spawnPed(team,x,z,o){const T0=TEAMS[team]||TEAMS.civ,p=makePerson(Object.assign({},T0.look||{},o&&o.look||{})),wep=(o&&o.wep)||T0.wep||null;
 const q=Object.assign({team,x,z,ang:Math.random()*6.28,p,hp:T0.hp,spd:T0.spd,wep,acc:T0.acc||0.4,hostile:T0.hostile!==false&&team!=='civ',dead:false,cd:1+Math.random(),flee:0,tx:null,tz:null,alert:false,deadT:0,keep:false,mv:0},o||{});
 q.p.armed=!!wep&&wep!=='mani';p.g.position.set(x,0,z);scene.add(p.g);PEDS.push(q);return q}
function spawnCiv(x,z){if(!walkable(Math.floor(x),Math.floor(z)))[x,z]=freeSpotNear(x,z);return spawnPed('civ',x,z,{look:{dress:Math.random()<0.3}})}
function spawnCop(v,lato){const sd=lato?-1:1,fx=Math.cos(v.ang)*-(v.s.w*0.5+0.35)*sd,fz=Math.sin(v.ang)*(v.s.w*0.5+0.35)*sd;let x=v.x+fx,z=v.z+fz;if(!canStand(x,z,0.2,true))[x,z]=freeSpotNear(v.x,v.z);
 return spawnPed('cop',x,z,{alert:true,look:v.id==='gazzella'?{shirt:'#151b28',pants:'#151b28',cap:'#151b28'}:{}})}
const removePed=p=>{const i=PEDS.indexOf(p);if(i>=0)PEDS.splice(i,1);scene.remove(p.g||p.p.g);if(p.pool)scene.remove(p.pool)};
const poolGeo=new THREE.CircleGeometry(0.5,14).rotateX(-Math.PI/2),poolMat=new THREE.MeshStandardMaterial({color:col('#5a0b0b'),roughness:0.3,transparent:true,opacity:0.85,depthWrite:false});
function pedHurt(p,dmg,byPlayer,dir){if(p.dead||p.amico&&byPlayer)return;p.hp-=dmg;p.alert=true;
 const j=()=>Math.random()-.5;for(let i=0;i<6;i++)sp3(p.x,0.55,p.z,(dir?dir[0]*2:0)+j()*2,0.6+Math.random(),(dir?dir[1]*2:0)+j()*2,0.5,0.03,0.03,0.12,0.5,1);
 if(p.team==='civ'){p.flee=8;if(byPlayer&&Math.random()<0.5)sfx.hit()}
 if(byPlayer&&p.team==='gang')p.hostile=true;
 if(byPlayer&&p.team==='cop'&&lvl()<2)addHeat(1);
 if(p.hp<=0){p.dead=true;p.deadT=0;p.p.die();p.p.g.rotation.y=dir?Math.atan2(-dir[0],-dir[1]):p.ang;
  const pool=new THREE.Mesh(poolGeo,poolMat);pool.position.set(p.x,0.012,p.z);pool.scale.setScalar(0.1);pool.renderOrder=1;scene.add(pool);p.pool=pool;
  if(byPlayer){S.kills++;if(p.team==='civ'){S.civ++;addHeat(INVEST?(policeNear(12)?0.6:0.2):policeNear(18)?1:0.5)}else if(p.team==='cop')addHeat(1.2);else if(policeNear(14))addHeat(0.4)}
  if(p.onDeath)p.onDeath(p);
  const cash=p.team==='civ'?Math.round(rnd(5,60))*1000:p.team==='cop'?0:Math.round(rnd(30,200))*1000;if(cash)addPick('cash',p.x+j()*0.4,p.z+j()*0.4,cash);
  if(p.wep&&p.wep!=='mani'&&Math.random()<0.75)addPick('ammo',p.x+j()*0.5,p.z+j()*0.5,p.wep)}}
/* giocatore ferito */
let hurtK=0;
function pHurt(dmg){if(!S||S.ph==='dead'||PL.god)return;dmg*=CORPO.scudo();if(S.arm>0){const a=Math.min(S.arm,dmg*0.6);S.arm-=a;dmg-=a}S.hp-=dmg;hurtK=Math.min(1,hurtK+dmg/40);
 for(let i=0;i<4;i++)sp3(PL.x,0.55,PL.z,rnd(-1,1),0.8,rnd(-1,1),0.5,0.03,0.03,0.12,0.5,1);if(S.hp<=0){S.hp=0;wasted()}}
/* ---------------- sparare ---------------- */
let fireCD=0;
const hostileTo=p=>!p.dead&&(p.hostile||(p.team==='cop'&&lvl()>=1));
function aimTarget(ox,oz,ang,range,cone,inCar){let best=null,bs=1e9;const fx=-Math.sin(ang),fz=-Math.cos(ang);
 for(const p of PEDS){if(p.dead||p.gone||p.amico)continue;const dx=p.x-ox,dz=p.z-oz,d=Math.hypot(dx,dz);if(d>range||d<0.2)continue;const c=(dx*fx+dz*fz)/d;const lim=hostileTo(p)?cone:Math.min(cone,0.35);if(Math.acos(clamp(c,-1,1))>lim)continue;
  if(!losClear(ox,oz,p.x,p.z))continue;const sc=d*(hostileTo(p)?1:2.5)+(1-c)*6;if(sc<bs){bs=sc;best={x:p.x,z:p.z,p}}}
 if(!best||inCar)for(const v of VEH){if(v===PL.car||v.kind==='wreck')continue;if(!(v.kind==='police'||v.hostile))continue;const dx=v.x-ox,dz=v.z-oz,d=Math.hypot(dx,dz);if(d>range)continue;const c=(dx*fx+dz*fz)/d;if(Math.acos(clamp(c,-1,1))>cone)continue;
  if(!losClear(ox,oz,v.x,v.z))continue;const sc=d+(1-c)*6+2;if(sc<bs){bs=sc;best={x:v.x,z:v.z,v}}}
 return best}
function rayHit(ox,oz,dx,dz,range,shooter){const st=0.12;let x=ox,z=oz;for(let t=0;t<range;t+=st){x=ox+dx*t;z=oz+dz*t;
  if(T(Math.floor(x),Math.floor(z))==='B'){for(let i=0;i<3;i++)sp3(x-dx*0.1,0.6,z-dz*0.1,rnd(-1,1),rnd(0.5,1.5),rnd(-1,1),1,0.85,0.5,0.07,0.25,1);return{x,z}}
  for(const p of PEDS){if(p===shooter||p.dead||p.gone||p.amico&&shooter==='pl')continue;if(Math.abs(p.x-x)<0.26&&Math.abs(p.z-z)<0.26)return{x,z,p}}
  if(shooter!=='pl'&&!PL.car&&Math.abs(PL.x-x)<0.26&&Math.abs(PL.z-z)<0.26)return{x,z,pl:true}
  const v=vehAt(x,z,0,shooter==='pl'?PL.car:null);if(v)return{x,z,v}}return{x,z}}
function playerFire(){const w=curW();if(fireCD>0)return;if(w.id!=='mani'&&!(S.ammo[w.id]>0)){S.wep=0;toast('Caricatore vuoto.');return}
 const inCar=!!PL.car;if(inCar&&!w.driveBy){toast(w.n+': non si spara dal finestrino');fireCD=0.6;return}
 const ox=inCar?PL.car.x:PL.x,oz=inCar?PL.car.z:PL.z,ang=inCar?PL.car.ang:PL.ang;fireCD=w.cd;
 if(w.id==='mani'){PL.p.aim=0.25;sfx.punch();let best=null,bd=w.range;for(const p of PEDS){if(p.dead||p.amico)continue;const d=Math.hypot(p.x-ox,p.z-oz);if(d<bd){const a=Math.abs(wrapA(Math.atan2(-(p.x-ox),-(p.z-oz))-ang));if(a<1.1){bd=d;best=p}}}
  if(best){const d=[best.x-ox,best.z-oz],m=Math.hypot(...d)||1;pedHurt(best,w.dmg,true,[d[0]/m,d[1]/m]);best.x+=d[0]/m*0.25;best.z+=d[1]/m*0.25;if(best.team==='civ'&&lvl()<1&&policeNear(12))addHeat(1)}return}
 S.ammo[w.id]--;if(S.ammo[w.id]<=0){S.ammo[w.id]=0;setTimeout(()=>{if(S&&!(S.ammo[w.id]>0)){S.wep=0;toast('Munizioni finite: '+w.n)}},250)}
 // dal finestrino: si mira di lato verso il bersaglio più vicino
 let t=aimTarget(ox,oz,ang,w.range,inCar?Math.PI:0.6,inCar),a=ang;if(t)a=Math.atan2(-(t.x-ox),-(t.z-oz));a+=CORPO.mira();
 if(!inCar){PL.ang=a;PL.p.aim=0.4}
 sfx.gun(w.id);flash.position.set(ox-Math.sin(a)*0.5,0.8,oz-Math.cos(a)*0.5);flashK=1;
 for(let i=0;i<w.pellets;i++){const aa=a+(Math.random()-.5)*2*w.spread,dx=-Math.sin(aa),dz=-Math.cos(aa),sx=ox+dx*(inCar?0.6:0.35),sz=oz+dz*(inCar?0.6:0.35);
  const h=rayHit(sx,sz,dx,dz,w.range,'pl');TRC.add(sx,sz,h.x,h.z);if(h.p)pedHurt(h.p,w.dmg,true,[dx,dz]);else if(h.v){vDamage(h.v,w.dmg*0.35,true);sp3(h.x,0.6,h.z,rnd(-1,1),1,rnd(-1,1),3,2,0.6,0.06,0.2,1);if(h.v.kind==='traffic')h.v.angry=2}}
 sp3(ox-Math.sin(a)*0.55,0.62,oz-Math.cos(a)*0.55,0,0.3,0,4,2.5,0.8,0.28,0.07,1);
 if(policeNear(16)&&lvl()<1)addHeat(1);else if(policeNear(16))addHeat(0.08);
 for(const p of PEDS)if(p.team==='civ'&&!p.dead&&Math.hypot(p.x-ox,p.z-oz)<12)p.flee=7}
/* i nemici sparano al giocatore */
function npcFire(p,dt){const w=WEAPONS[WI(p.wep)]||WEAPONS[1];const[px,pz]=ppos(),dx=px-p.x,dz=pz-p.z,d=Math.hypot(dx,dz);p.ang=Math.atan2(-dx,-dz);p.p.aim=0.5;
 if(w.id==='mani'){if(d<1.1){sfx.punch();pHurt(9);if(PL.car)vDamage(PL.car,3)}p.cd=0.9;return}
 p.cd=w.cd*(w.id==='mitra'?1.6:2.6)+Math.random()*0.5;sfx.gun(w.id,Math.max(0.15,1-d/22));
 const sp=PL.car?Math.abs(PL.car.vf):0;let acc=p.acc-d*0.025-(PL.car?0.1+sp*0.025:0)-(PL.run?0.08:0);
 for(let i=0;i<w.pellets;i++){const hit=Math.random()<acc,mx=hit?0:(Math.random()-.5)*1.6,mz=hit?0:(Math.random()-.5)*1.6,ux=dx/(d||1),uz=dz/(d||1);
  const h=rayHit(p.x+ux*0.35,p.z+uz*0.35,(dx+mx)/(d||1),(dz+mz)/(d||1),w.range,p);TRC.add(p.x+ux*0.35,p.z+uz*0.35,h.x,h.z);
  if(h.pl)pHurt(w.dmg*0.45);else if(h.v){vDamage(h.v,w.dmg*(h.v===PL.car?0.18:0.3),false);if(h.v===PL.car&&Math.random()<0.25)pHurt(w.dmg*0.2)}else if(h.p&&h.p.team!==p.team)pedHurt(h.p,w.dmg*0.6,false,[ux,uz])}}
/* ---------------- intelligenza dei passanti e dei nemici ---------------- */
const sidewalkOK=(x,z)=>{const t=T(x,z);return(t==='.'||t==='P'||t==='Q')&&!TREES.has(z*W+x)&&!zonaVolo(x,z)&&!zonaRampa(x,z)};
function stepPed(p,mx,mz,spd,dt){const m=Math.hypot(mx,mz);if(m<0.01){p.mv=0;return}const ux=mx/m,uz=mz/m;let nx=p.x+ux*spd*dt,nz=p.z+uz*spd*dt;
 if(canStand(nx,p.z,0.18,true))p.x=nx;if(canStand(p.x,nz,0.18,true))p.z=nz;const v=vehAt(p.x,p.z,0.18);if(v&&Math.abs(v.vf||v.spd||0)<1){const dx=p.x-v.x,dz=p.z-v.z,dd=Math.hypot(dx,dz)||1;const ax=p.x+dx/dd*dt*2,az=p.z+dz/dd*dt*2;if(canStand(ax,az,0.18,true)){p.x=ax;p.z=az}}
 p.ang+=wrapA(Math.atan2(-ux,-uz)-p.ang)*Math.min(1,10*dt);p.mv=spd}
function civAI(p,dt){const[px,pz]=ppos();
 if(p.flee>0){p.flee-=dt;const dx=p.x-px,dz=p.z-pz;stepPed(p,dx,dz,3.2,dt);if(Math.random()<dt*0.4)toastNear(p);return}
 if(p.tx==null||Math.hypot(p.tx+.5-p.x,p.tz+.5-p.z)<0.2){const cx=Math.floor(p.x),cz=Math.floor(p.z),opts=[];for(const[dx,dz]of DIRS)if(sidewalkOK(cx+dx,cz+dz))opts.push([cx+dx,cz+dz]);
  if(!opts.length){p.tx=cx;p.tz=cz;p.wait=1}else{let o=opts.filter(q=>q[0]-cx===p.dx&&q[1]-cz===p.dz);if(!o.length||Math.random()<0.15)o=opts;const q=pick(o);p.dx=q[0]-cx;p.dz=q[1]-cz;p.tx=q[0];p.tz=q[1]}}
 if(p.wait>0){p.wait-=dt;p.mv=0;return}stepPed(p,p.tx+.5-p.x,p.tz+.5-p.z,p.spd,dt)}
let lastScream=0;function toastNear(p){const t=performance.now();if(t-lastScream<6000||dist2P(p.x,p.z)>9)return;lastScream=t;toast(pick(['«Aiuto! Sparano!»','«Madonna mia, scappate!»','«Chiamate il 113!»','«Gesù, Giuseppe e Maria!»']))}
function fighterAI(p,dt){const[px,pz]=ppos(),dx=px-p.x,dz=pz-p.z,d=Math.hypot(dx,dz);const w=WEAPONS[WI(p.wep)]||WEAPONS[0];
 if(p.team==='cop'){if(lvl()<1){p.hostile=false;if(p.gone){stepPed(p,p.x-px,p.z-pz,2,dt);if(d>16)p.remove=true}else p.mv=0;return}
  const sq=p.squad;if(sq&&(!VEH.includes(sq)||sq.kind!=='police'))p.squad=null;
  // sei ripartito in auto: l'agente torna di corsa alla volante
  if(p.squad&&PL.car&&(d>5||Math.abs(PL.car.vf)>4)){const qx=sq.x-p.x,qz=sq.z-p.z;if(Math.hypot(qx,qz)<1.5){sq.crew++;p.remove=true;return}stepPed(p,qx,qz,3.8,dt);return}
  // corre, e se non ti vede segue la strada a piedi più breve
  const vede=d<16&&losClear(p.x,p.z,px,pz),vic=lvl()<2?0.6:5;if(d>vic+0.4||!vede){let tx=px,tz=pz;if(!(vede&&d<6)){const cx=Math.floor(p.x),cz=Math.floor(p.z);let b=inb(cx,cz)?WFIELD[cz*W+cx]:32767;for(const[a,c]of DIRS){const X=cx+a,Z=cz+c;if(inb(X,Z)&&WFIELD[Z*W+X]<b){b=WFIELD[Z*W+X];tx=X+.5;tz=Z+.5}}}
   stepPed(p,tx-p.x,tz-p.z,3.7,dt);p.cd-=dt;if(lvl()>=2&&vede&&p.cd<=0&&d<12&&(!isTouch||Math.abs(dz)<6.2))npcFire(p,dt);
   if(!p.grido&&d<9){p.grido=true;toast(pick(['«Fermo! Polizia!»','«Fermati o sparo!»','«Dove vai, disgraziato!»']))}return}}
 const sees=d<(p.alert?16:9)&&losClear(p.x,p.z,px,pz);if(sees&&p.hostile!==false&&(p.team!=='gang'||p.hostile))p.alert=true;
 if(!p.alert||!hostileTo(p)){if(p.guardX!=null&&Math.hypot(p.guardX-p.x,p.guardZ-p.z)>0.4)stepPed(p,p.guardX-p.x,p.guardZ-p.z,1.2,dt);else{p.mv=0;p.ang+=Math.sin(performance.now()/1500+p.x)*dt*0.4}return}
 if(p.leash&&Math.hypot(p.x-p.leash[0],p.z-p.leash[1])>p.leash[2]){stepPed(p,p.leash[0]-p.x,p.leash[1]-p.z,p.spd,dt);return}
 const want=w.id==='mani'?0.8:p.team==='cop'&&lvl()<2?0.7:w.id==='lup'?4:5.5;
 if(p.fiuta&&!sees){const cx=Math.floor(p.x),cz=Math.floor(p.z);let b=inb(cx,cz)?WFIELD[cz*W+cx]:32767,tx=px,tz=pz;for(const[a,c]of DIRS){const X=cx+a,Z=cz+c;if(inb(X,Z)&&WFIELD[Z*W+X]<b){b=WFIELD[Z*W+X];tx=X+.5;tz=Z+.5}}stepPed(p,tx-p.x,tz-p.z,p.spd*1.15,dt)}
 else if(d>want+0.5||!sees)stepPed(p,dx,dz,p.spd*(d>8?1.1:0.8),dt);else if(d<want-1.5&&w.id!=='mani')stepPed(p,-dx,-dz,p.spd*0.6,dt);else{p.strafe=(p.strafe||(Math.random()<0.5?1:-1));if(Math.random()<dt*0.5)p.strafe*=-1;stepPed(p,-dz*p.strafe,dx*p.strafe,p.spd*0.45,dt);p.ang=Math.atan2(-dx,-dz)}
 p.cd-=dt;const canShoot=p.team!=='cop'||lvl()>=2;if(canShoot&&sees&&p.cd<=0&&d<w.range*(w.id==='mani'?1:0.95)&&(!isTouch||Math.abs(dz)<6.2)) /* sul telefono non ti spara chi è fuori dallo schermo */npcFire(p,dt)}
/* un incidente non è un delitto: al primo la polizia ti guarda storto, al secondo in mezzo minuto ti cerca */
let INVEST=false,incT0=-1e9;function incidente(grave){const n=performance.now()/1000,di_nuovo=n-incT0<30;if(n-incT0<1.2)return;incT0=n;if(!policeNear(12))return;
 if(di_nuovo||grave)addHeat(Math.max(0,1-S.heat)||0.15);else toast('Una pattuglia ha visto tutto. Per stavolta fa finta di niente: vai piano.')}
/* i passanti si buttano di lato quando arrivi: uno su dieci è distratto */
function scansa(p,c,sp,dt){if(p.sordo==null)p.sordo=Math.random()<0.1;if(p.sordo)return;const[vx,vz]=vWorld(c),m=Math.hypot(vx,vz)||1,fx=vx/m,fz=vz/m,dx=p.x-c.x,dz=p.z-c.z,av=dx*fx+dz*fz,la=-dx*fz+dz*fx;
 if(av<-0.6||av>1.6+sp*0.55||Math.abs(la)>c.s.w*0.5+0.55)return;const s=la>=0?1:-1,k=5.5*dt;for(const q of[s,-s]){const x=p.x-fz*q*k,z=p.z+fx*q*k;if(canStand(x,z,0.15,true)){p.x=x;p.z=z;p.ang=Math.atan2(fz*q,-fx*q);p.p.g.position.set(x,0,z);return}}}
function pedsTick(dt){const[px,pz]=ppos();
 for(let i=PEDS.length-1;i>=0;i--){const p=PEDS[i];
  if(p.dead){p.deadT+=dt;if(p.pool)p.pool.scale.setScalar(Math.min(1,0.1+p.deadT*0.5));if((p.deadT>25&&dist2P(p.x,p.z)>12)||p.deadT>90)removePed(p);continue}
  if(p.remove||(!p.keep&&dist2P(p.x,p.z)>(p.team==='civ'?34:60))){removePed(p);continue}
  if(p.team==='civ')civAI(p,dt);else if(!p.ronda)fighterAI(p,dt);
  // investito
  const car=PL.car;if(car){const sp=Math.hypot(...vWorld(car));if(p.team==='civ'&&sp>1.6)scansa(p,car,sp,dt);if(sp>3&&vehAt(p.x,p.z,-0.06)===car){INVEST=true;const[vx,vz]=vWorld(car),m=Math.hypot(vx,vz)||1;pedHurt(p,sp*(p.team==='civ'?3.6:7),true,[vx/m,vz/m]);INVEST=false;p.x+=vx/m*0.6;p.z+=vz/m*0.6;sfx.hit();vDamage(car,1,true);if(p.team==='civ')incidente(sp>9)}}
  for(const v of VEH){if(v===car||v.kind!=='police'&&v.kind!=='traffic')continue;const sp=v.kind==='traffic'?v.spd:Math.abs(v.vf);if(sp>5&&vehAt(p.x,p.z,0.1)===v&&p.team!=='cop')pedHurt(p,sp*5,false)}
  p.p.g.position.set(p.x,0,p.z);p.p.g.rotation.y=p.ang;p.p.anim(dt,p.mv)}
 // passanti intorno al giocatore
 const civ=PEDS.filter(p=>p.team==='civ'&&!p.dead).length,want=GARA.on||NOTTE5[S&&S.ph]?0:S&&S.festa?34:Math.round((isTouch?16:22)*affollata());
 if(civ<want&&Math.random()<dt*6){for(let t=0;t<12;t++){const a=Math.random()*6.283,r=rnd(13,26),x=Math.floor(px+Math.cos(a)*r),z=Math.floor(pz+Math.sin(a)*r);if(!sidewalkOK(x,z))continue;spawnCiv(x+.5,z+.5);break}}}
/* ---------------- raccolte: soldi, munizioni, salute, giubbotto ---------------- */
const PICKS=[];
const PKM={cash:new THREE.MeshStandardMaterial({color:col('#3f8f4a'),emissive:col('#1e5a26'),emissiveIntensity:0.6}),ammo:new THREE.MeshStandardMaterial({color:col('#c9a227'),emissive:col('#5a4500'),emissiveIntensity:0.6}),
 hp:new THREE.MeshStandardMaterial({color:col('#e9f5ea'),emissive:col('#2f8f4a'),emissiveIntensity:0.35}),arm:new THREE.MeshStandardMaterial({color:col('#2b4a8b'),emissive:col('#14306a'),emissiveIntensity:0.6}),
 wep:new THREE.MeshStandardMaterial({color:col('#222'),emissive:col('#ffb000'),emissiveIntensity:0.35})};
const PKG={cash:new THREE.BoxGeometry(0.34,0.08,0.18),ammo:new THREE.BoxGeometry(0.22,0.16,0.14),hp:new THREE.BoxGeometry(0.3,0.22,0.12),arm:new THREE.BoxGeometry(0.3,0.3,0.1),wep:new THREE.BoxGeometry(0.42,0.09,0.12)};
const ringTex=(()=>{const c=canvas(64,64),g=c.getContext('2d'),gr=g.createRadialGradient(32,32,8,32,32,31);gr.addColorStop(0,'rgba(255,220,120,0)');gr.addColorStop(0.7,'rgba(255,220,120,.7)');gr.addColorStop(1,'rgba(255,220,120,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return tex(c)})();
const ringMat=new THREE.MeshBasicMaterial({map:ringTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false});
/* ogni oggetto dice cos'è: cartellino sospeso, visibile da vicino */
const PKL={cash:['LIRE','#8fe39a'],ammo:['COLPI','#ffd166'],hp:['CURE','#ffffff'],arm:['GIUBBOTTO','#8fb8ff'],wep:['ARMA','#ffb35c']},PKS={};
function pkLabel(k){if(!PKS[k]){const[t,c]=PKL[k],cv=canvas(256,72),g=cv.getContext('2d');g.font='34px Bungee,sans-serif';const cr=k==='hp'?40:0,w=g.measureText(t).width+36+cr,x0=128-w/2;g.fillStyle='rgba(8,12,22,.9)';g.fillRect(x0,8,w,54);g.strokeStyle=c;g.lineWidth=4;g.strokeRect(x0,8,w,54);if(cr){g.fillStyle='#e5383b';g.fillRect(x0+26,18,12,34);g.fillRect(x0+15,29,34,12)}g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(t,128+cr/2,37);PKS[k]=new THREE.SpriteMaterial({map:tex(cv),transparent:true,depthTest:false,depthWrite:false,toneMapped:false})}const s=new THREE.Sprite(PKS[k]);s.scale.set(2.3,.65,1);s.renderOrder=19;s.visible=false;return s}
let pienoT=0;const pieno=t=>{const n=performance.now();if(n-pienoT>5000){pienoT=n;toast(t)}};
function addPick(kind,x,z,v,o){const m=new THREE.Mesh(PKG[kind],PKM[kind]);m.position.set(x,0.4,z);m.castShadow=true;scene.add(m);const r=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),ringMat);r.position.set(x,0.03,z);scene.add(r);const sp=pkLabel(kind);sp.position.set(x,1.25,z);scene.add(sp);
 const p=Object.assign({kind,x,z,v,m,r,sp,t:Math.random()*6,life:kind==='cash'||kind==='ammo'?40:Infinity},o||{});PICKS.push(p);return p}
function takePick(p){const i=PICKS.indexOf(p);if(i>=0)PICKS.splice(i,1);scene.remove(p.m,p.r,p.sp);if(p.respawn)setTimeout(()=>{if(S)addPick(p.kind,p.x,p.z,p.v,{respawn:true})},90000)}
function picksTick(dt){const[px,pz]=ppos();for(let i=PICKS.length-1;i>=0;i--){const p=PICKS[i];p.t+=dt;p.life-=dt;p.m.rotation.y=p.t*2;p.m.position.y=0.4+Math.sin(p.t*3)*0.06;if(p.life<=0){takePick(p);continue}
  const d=Math.hypot(p.x-px,p.z-pz);p.sp.visible=d<11&&!GARA.on;p.m.visible=p.r.visible=!GARA.on;if(GARA.on||d>(PL.car?1.3:0.8))continue;
  if(p.kind==='cash'){S.lire+=p.v;toast('+'+fmtL(p.v));sfx.pick()}
  else if(p.kind==='ammo'){const id=WEAPONS[WI(p.v)]?p.v:'pist';if(!S.own[id]){S.own[id]=true;toast('Raccolta: '+WEAPONS[WI(id)].n)}S.ammo[id]=(S.ammo[id]||0)+WEAPONS[WI(id)].ammo;sfx.pick();toast('+'+WEAPONS[WI(id)].ammo+' colpi '+WEAPONS[WI(id)].n)}
  else if(p.kind==='hp'){if(S.hp>=100){pieno('Pronto soccorso: stai già bene, tienilo per dopo.');continue}S.hp=100;toast('Cassetta del pronto soccorso');sfx.pick()}
  else if(p.kind==='arm'){if(S.arm>=100){pieno('Il giubbotto ce l\'hai già intero.');continue}S.arm=100;toast('Giubbotto antiproiettile');sfx.pick()}
  else if(p.kind==='wep'){giveWeapon(p.v);toast('Arma trovata: '+WEAPONS[WI(p.v)].n);sfx.jingle()}
  takePick(p)}}
/* nascondigli fissi sparsi per la città */
/* caselle raggiungibili a piedi partendo dal Bar Sport (niente oggetti in cortili chiusi, aiuole recintate dagli alberi o isole) */
let REACH=null;function reachable(){if(REACH)return REACH;const q=PLACES.bar_n,s=freeSpotNear(q.x+.5,q.z+.5),R=new Uint8Array(W*H),Q=[[Math.floor(s[0]),Math.floor(s[1])]];R[Q[0][1]*W+Q[0][0]]=1;while(Q.length){const[x,z]=Q.pop();for(const[a,b]of DIRS){const X=x+a,Z=z+b;if(inb(X,Z)&&!R[Z*W+X]&&walkable(X,Z)){R[Z*W+X]=1;Q.push([X,Z])}}}return REACH=R}
function seedPicks(){const spots=[],RE=reachable();for(let z=2;z<H-2;z++)for(let x=2;x<W-2;x++){const t=G[z][x];if((t==='P'||t==='A'||t==='Q')&&!TREES.has(z*W+x)&&RE[z*W+x]&&DIRS.filter(([a,b])=>inb(x+a,z+b)&&RE[(z+b)*W+x+a]).length>=2)spots.push([x,z])}
 const sh=spots.sort(()=>Math.random()-0.5);let n=0;const kinds=['hp','hp','arm','ammo','ammo','wep','hp','arm','ammo','cash'];
 for(const[x,z]of sh){if(n>=26)break;if(PICKS.some(p=>Math.abs(p.x-x)<12&&Math.abs(p.z-z)<12))continue;const k=kinds[n%kinds.length];addPick(k,x+.5,z+.5,k==='wep'?pick(['mitra','pist','pist']):k==='ammo'?pick(['pist','pist','mitra']):k==='cash'?500000:0,{respawn:true,life:Infinity});n++}}
/* ---------------- movimento a piedi ---------------- */
function playerFoot(dt,mx,mz,run){PL.hitCD=(PL.hitCD||0)-dt;PL.run=run&&(mx||mz);const m=Math.hypot(mx,mz);const spd=(run?4.4:2.5)*Math.min(1,m)*CORPO.passo();
 if(m>0.08){const ux=mx/m,uz=mz/m,nx=PL.x+ux*spd*dt,nz=PL.z+uz*spd*dt;if(canStand(nx,PL.z,0.2))PL.x=nx;if(canStand(PL.x,nz,0.2))PL.z=nz;if(!(PL.p.aim>0.3))PL.ang+=wrapA(Math.atan2(-ux,-uz)-PL.ang)*Math.min(1,14*dt)}
 // spinto via dalle auto in corsa
 const v=vehAt(PL.x,PL.z,0.15);if(v){const sp=v.kind==='traffic'?v.spd:Math.abs(v.vf||0);if(sp>3.5&&!PL.god&&!(PL.hitCD>0)){PL.hitCD=0.8;pHurt(Math.min(45,sp*2.2));const[vx,vz]=vWorld(v),mm=Math.hypot(vx,vz)||1;const ax=PL.x+vx/mm*0.8,az=PL.z+vz/mm*0.8;if(canStand(ax,az,0.2,true)){PL.x=ax;PL.z=az}sfx.hit();if(v.kind==='traffic')v.angry=2}
  else{const dx=PL.x-v.x,dz=PL.z-v.z,dd=Math.hypot(dx,dz)||1,ax=PL.x+dx/dd*dt*3,az=PL.z+dz/dd*dt*3;if(canStand(ax,az,0.2,true)){PL.x=ax;PL.z=az}}}
 PL.p.armed=curW().id!=='mani';PL.p.g.position.set(PL.x,0,PL.z);PL.p.g.rotation.y=PL.ang;PL.p.anim(dt,m>0.08?spd:0)}
function combatTick(dt){fireCD-=dt;TRC.tick(dt);flashK=Math.max(0,flashK-dt*14);flash.intensity=flashK*3;hurtK=Math.max(0,hurtK-dt*1.2);$('#hurt').style.opacity=hurtK*0.8;pedsTick(dt);picksTick(dt)}
