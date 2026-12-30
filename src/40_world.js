/* ===================== mondo: giocatore, auto, traffico, volanti ===================== */
const SPEEDK=0.82;
/* urti: sotto queste velocità (caselle al secondo) niente danni; ogni veicolo incassa al massimo un colpo ogni HIT_CD secondi */
const MIN_IMPACT=4,MIN_WALL=5.5,HIT_CD=0.35;
const WANTED_LABELS=['NESSUNA SEGNALAZIONE','SOTTO TIRO','FERMATE I PONTI','BLOCCO STRADALE','CACCIA ALL\'UOMO','CODICE ROSSO'];
const POLICE_BY_WANTED=[[],['pantera'],['pantera','pantera'],['pantera','gazzella','gazzella'],['gazzella','gazzella','portavalori','pantera'],['gazzella','gazzella','portavalori','portavalori','pantera']];
const EMERG={pantera:1,gazzella:1,ambulanza:1};
const NMOD=Object.keys(MODELS).filter(k=>!MODELS[k].fuori).length;
let S=null;// stato salvato
const newState=()=>({nick:'',lire:50000,clock:19*60+30,ph:'intro',heat:0,calmT:0,maxHeat:0,festa:false,hp:100,arm:0,wep:0,ammo:{pist:0,lup:0,mitra:0},own:{pist:false,lup:false,mitra:false},
 coll:['fiat500'],stolen:0,kills:0,civ:0,busted:0,wasted:0,orders:0,order:null,loot:0,goals:0,flags:{},px:0,pz:0,car:null});
/* particelle: fumo, scintille, fiamme */
const PART=(()=>{const N=1400,mk=(blend)=>{const geo=new THREE.BufferGeometry(),pos=new Float32Array(N*3),colA=new Float32Array(N*4),size=new Float32Array(N);
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(colA,4));geo.setAttribute('size',new THREE.BufferAttribute(size,1));
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:blend,uniforms:{scale:{value:innerHeight*0.9}},
  vertexShader:'attribute float size;attribute vec4 color;varying vec4 vC;uniform float scale;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=size*scale/-mv.z;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying vec4 vC;void main(){vec2 d=gl_PointCoord-0.5;float r=length(d);if(r>0.5)discard;gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(0.5,0.15,r));}'});
 const pts=new THREE.Points(geo,mat);pts.frustumCulled=false;pts.renderOrder=5;scene.add(pts);return{geo,pos,colA,size,mat,d:new Array(N).fill(null),i:0}};
 const add=mk(THREE.AdditiveBlending),nrm=mk(THREE.NormalBlending);
 const spawn=(x,y,z,vx,vy,vz,r,g,b,sz,life,kind)=>{const P=kind===0?nrm:add;const i=P.i++%N;P.d[i]={x,y,z,vx,vy,vz,r,g,b,sz,life,t:0,kind}};
 const tick=dt=>{for(const P of[add,nrm]){for(let i=0;i<N;i++){const p=P.d[i];if(!p){P.size[i]=0;continue}p.t+=dt;if(p.t>=p.life){P.d[i]=null;P.size[i]=0;continue}const k=p.t/p.life;
  if(p.kind===1)p.vy-=9*dt;else if(p.kind===2){p.vx*=1-dt;p.vz*=1-dt}else{p.vx*=1-dt*0.8;p.vz*=1-dt*0.8}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<0.02){p.y=0.02;p.vy*=-0.3}
  P.pos[i*3]=p.x;P.pos[i*3+1]=p.y;P.pos[i*3+2]=p.z;P.colA[i*4]=p.r;P.colA[i*4+1]=p.g;P.colA[i*4+2]=p.b;P.colA[i*4+3]=p.kind===0?(1-k)*0.55:p.kind===2?Math.sin(k*Math.PI)*0.9:(1-k);
  P.size[i]=p.kind===0?p.sz*(1+k*2):p.sz}P.geo.attributes.position.needsUpdate=P.geo.attributes.color.needsUpdate=P.geo.attributes.size.needsUpdate=true;P.mat.uniforms.scale.value=innerHeight*0.9}};
 return{spawn,tick}})();
const sp3=PART.spawn;
/* ---------------- veicoli ---------------- */
const VEH=[];
function newVeh(kind,id,c,x,z,ang,extra){const s=spec(id),v=Object.assign({kind,id,s,col:c||pick(s.colors),x,z,ang,vf:0,vl:0,hp:s.hp,fireT:0,hitCD:0,pvx:0,pvz:0,g:null,stopT:0},extra||{});
 v.g=makeCar(id,v.col);v.g.position.set(x,0,z);v.g.rotation.y=ang;scene.add(v.g);VEH.push(v);return v}
const killVeh=v=>{const i=VEH.indexOf(v);if(i>=0)VEH.splice(i,1);v.gone=true;scene.remove(v.g)};
/* sagoma per i muri: angoli, metà dei lati e (per le auto lunghe) i quarti, così uno spigolo di palazzo non entra mai nella carrozzeria */
const HB={};const hbFor=id=>HB[id]||(HB[id]=(()=>{const s=spec(id),hw=s.w*0.47,hl=s.l*0.48,p=[[hw,hl],[-hw,hl],[hw,-hl],[-hw,-hl],[hw,0],[-hw,0],[0,hl],[0,-hl]];if(s.l>1.4)p.push([hw,hl/2],[-hw,hl/2],[hw,-hl/2],[-hw,-hl/2]);return p})());
/* per il giocatore i muri sono più indulgenti: sagoma più stretta, così si infila nelle strettoie dove passa il traffico */
let SLIM=false;const HBS={},hbSlim=id=>HBS[id]||(HBS[id]=hbFor(id).map(([x,z])=>[x*0.74,z*0.86]));
const fitsV=(v,x,z,a,drv)=>{SLIM=v===PL.car;const r=fits(v.id,x,z,a,drv||(GARA.on&&v.kind!=='police'?garaLibero(v):null));SLIM=false;return r};
const vehDrv=v=>(x,z)=>drivable(x,z)&&(!(v.s.body!=='moto')||true);
const MOTO=new Set(Object.keys(MODELS).filter(k=>spec(k).body==='moto'));
function fits(id,x,z,a,drv){const q=GARA.on?SCALAG:1,c=Math.cos(a)*q,s=Math.sin(a)*q,dv=drv||(MOTO.has(id)?drivableMoto:drivable);for(const[ox,oz]of SLIM?hbSlim(id):hbFor(id)){if(!dv(Math.floor(x+ox*c-oz*s),Math.floor(z-ox*s-oz*c)))return false}return true}
/* gira l'auto solo se ci sta: se uno spigolo toccherebbe un muro la scosta di poco, e se non c'è spazio tiene l'angolo di prima.
   Se per qualunque motivo è già dentro un ostacolo, cerca il punto libero più vicino: un'auto non resta mai bloccata */
function nudgeTo(v,ang,max){for(let r=0;r<=max;r+=0.06)for(let k=0;k<(r?12:1);k++){const a=k*Math.PI/6,x=v.x+Math.cos(a)*r,z=v.z+Math.sin(a)*r;if(fitsV(v,x,z,ang)){v.x=x;v.z=z;v.ang=ang;return true}}return false}
function turnCar(v,na){if(fitsV(v,v.x,v.z,na)){v.ang=na;return true}if(v===PL.car&&v.incT>0.25&&fitsV(v,v.x,v.z,v.ang))return false; // incastrata: niente spostamenti di nascosto, ci pensa aggira()
 if(fitsV(v,v.x,v.z,v.ang))return nudgeTo(v,na,0.18);return nudgeTo(v,na,0.3)||nudgeTo(v,v.ang,1.5)||[0,Math.PI/2,Math.PI,-Math.PI/2].some(a=>nudgeTo(v,a,2.4))}
/* fisica arcade: velocità avanti e laterale nel riferimento dell'auto */
function stepCar(v,inp,dt){const s=v.s,vmax=s.vmax*SPEEDK*(v.hp<s.hp*0.18?0.75:1)*(v.fireT>0?0.6:1)*(v.scia>0?1.16:1)*(softGround(Math.floor(v.x),Math.floor(v.z))&&s.body!=='moto'?0.6:1),acc=s.acc*SPEEDK*(v.scia>0?1.4:1);
 let{vf,vl}=v;const gas=inp.gas||0;
 if(gas>0){if(vf<-0.4)vf=Math.min(0,vf+s.brake*gas*dt);else vf+=acc*gas*dt*(1-Math.max(0,vf)/vmax*0.65)}
 else if(gas<0){if(vf>0.4)vf=Math.max(0,vf+s.brake*gas*dt);else vf+=acc*0.6*gas*dt}
 else vf-=Math.sign(vf)*Math.min(Math.abs(vf),2.6*dt);
 vf=clamp(vf,-vmax*0.35,vmax);vf-=vf*0.12*dt;if(inp.hand)vf-=Math.sign(vf)*Math.min(Math.abs(vf),5*dt);
 const inc=v===PL.car&&v.incT>0.25,sf=Math.max(inc?0.45:0,clamp(Math.abs(vf)/3.5,0,1))*(1-0.3*clamp(Math.abs(vf)/vmax,0,1)),da=(inp.steer||0)*s.turn*0.62*sf*(inc&&gas?Math.sign(gas):Math.sign(vf||1))*(inp.hand?1.4:1)*(inp.agile||1)*dt;
 const fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),rx=Math.cos(v.ang),rz=-Math.sin(v.ang),wx=fx*vf+rx*vl,wz=fz*vf+rz*vl;turnCar(v,wrapA(v.ang+da));
 const fx2=-Math.sin(v.ang),fz2=-Math.cos(v.ang),rx2=Math.cos(v.ang),rz2=-Math.sin(v.ang);vf=wx*fx2+wz*fz2;vl=wx*rx2+wz*rz2;
 const grip=s.grip*(inp.presa||1)*(inp.hand?0.16:1)*(softGround(Math.floor(v.x),Math.floor(v.z))?0.55:1);vl*=Math.exp(-grip*0.55*dt);v.vf=vf;v.vl=vl;v.drift=Math.abs(vl);
 moveCar(v,dt)}
/* spigolo di palazzo contro il parafango: invece di piantarsi l'auto si scosta di qualche centimetro e continua */
function scivola(v,nx,nz){const rx=Math.cos(v.ang),rz=-Math.sin(v.ang);for(const k of[.05,.1,.16,.23])for(const s of[1,-1])if(fitsV(v,nx+rx*k*s,nz+rz*k*s,v.ang)){v.x=nx+rx*k*s;v.z=nz+rz*k*s;return true}return false}
function moveCar(v,dt){const fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),rx=Math.cos(v.ang),rz=-Math.sin(v.ang);let vx=fx*v.vf+rx*v.vl+v.pvx,vz=fz*v.vf+rz*v.vl+v.pvz;
 const n=Math.max(1,Math.ceil(Math.hypot(vx,vz)*dt/0.25));let hit=0;
 for(let i=0;i<n;i++){const nx=v.x+vx*dt/n,nz=v.z+vz*dt/n;if(fitsV(v,nx,nz,v.ang)){v.x=nx;v.z=nz;continue}
  if(fitsV(v,nx,v.z,v.ang)){v.x=nx;hit=Math.max(hit,Math.abs(vz));vz*=v===PL.car?0:-0.25}else if(fitsV(v,v.x,nz,v.ang)){v.z=nz;hit=Math.max(hit,Math.abs(vx));vx*=v===PL.car?0:-0.25}else if(v===PL.car&&scivola(v,nx,nz)){hit=Math.max(hit,1)}else{hit=Math.max(hit,Math.hypot(vx,vz));vx*=-0.2;vz*=-0.2;break}}
 if(hit>0){const k=Math.exp(-0.0);v.pvx*=0.3;v.pvz*=0.3;const bx=vx-v.pvx,bz=vz-v.pvz;v.vf=bx*fx+bz*fz;v.vl=bx*rx+bz*rz;
  if(hit>MIN_WALL&&v.hitCD<=0){v.hitCD=HIT_CD;vDamage(v,Math.pow(hit-MIN_WALL+0.5,1.25)*0.6/Math.sqrt(v.s.mass),v===PL.car);if(hit>6)sfx.crash(Math.min(1,hit/14)*(v===PL.car?1:0.5));if(v===PL.car)shake(hit*0.02)}else if(hit>3.5&&v===PL.car)shake(hit*0.008)}
 const k=Math.exp(-4*dt);v.pvx*=k;v.pvz*=k;if(Math.abs(v.pvx)<0.01)v.pvx=0;if(Math.abs(v.pvz)<0.01)v.pvz=0}
/* urti tra veicoli: due cerchi per auto, impulso con le masse */
function carCircles(v){const fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),o=v.s.l*0.27;return[[v.x+fx*o,v.z+fz*o],[v.x-fx*o,v.z-fz*o]]}
function vWorld(v){const fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),rx=Math.cos(v.ang),rz=-Math.sin(v.ang);if(v.kind==='traffic')return[fx*v.spd+v.pvx,fz*v.spd+v.pvz];return[fx*v.vf+rx*v.vl+v.pvx,fz*v.vf+rz*v.vl+v.pvz]}
function setWorld(v,wx,wz){if(v.kind==='traffic'){const fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),a=wx*fx+wz*fz;v.spd=Math.max(0,a);v.pvx=wx-fx*a;v.pvz=wz-fz*a;return}
 if(v.kind==='parked'||v.kind==='wreck'){v.pvx=wx;v.pvz=wz;return}const fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),rx=Math.cos(v.ang),rz=-Math.sin(v.ang);v.vf=wx*fx+wz*fz;v.vl=wx*rx+wz*rz;v.pvx=v.pvz=0}
/* urti tra veicoli: rettangoli orientati (assi separatori), spinta fuori con le masse, poi impulso */
/* contro il giocatore il traffico è di cartone: sagome più piccole e pochissimo peso. È il trucco di tutti i giochi di guida in città */
function obb(v,k){k=k||1;const c=Math.cos(v.ang),s=Math.sin(v.ang);return{x:v.x,z:v.z,f:[-s,-c],r:[c,-s],hl:v.s.l*0.49*k,hw:v.s.w*0.49*k}}
function satMTV(A,B){let best=null;const dx=B.x-A.x,dz=B.z-A.z;
 for(const ax of[A.f,A.r,B.f,B.r]){const pa=A.hl*Math.abs(A.f[0]*ax[0]+A.f[1]*ax[1])+A.hw*Math.abs(A.r[0]*ax[0]+A.r[1]*ax[1]),pb=B.hl*Math.abs(B.f[0]*ax[0]+B.f[1]*ax[1])+B.hw*Math.abs(B.r[0]*ax[0]+B.r[1]*ax[1]);
  const d=dx*ax[0]+dz*ax[1],ov=pa+pb-Math.abs(d);if(ov<=0)return null;if(!best||ov<best.dep){const sg=d<0?1:-1;best={dep:ov,nx:ax[0]*sg,nz:ax[1]*sg}}}
 return best}
function pushOut(v,dx,dz){if(fitsV(v,v.x+dx,v.z+dz,v.ang)){v.x+=dx;v.z+=dz;return true}if(fitsV(v,v.x+dx,v.z,v.ang)){v.x+=dx;return false}if(fitsV(v,v.x,v.z+dz,v.ang)){v.z+=dz;return false}return false}
function collideCars(list){for(let it=0;it<2;it++)for(let i=0;i<list.length;i++){const a=list[i];for(let j=i+1;j<list.length;j++){const b=list[j];if(a.kind==='traffic'&&b.kind==='traffic'||(a.sfila>0&&b!==PL.car)||(b.sfila>0&&a!==PL.car)||(a.passa>0&&b===PL.car)||(b.passa>0&&a===PL.car))continue; // tra loro si regolano con distanze e precedenze
  if(Math.abs(a.x-b.x)>3||Math.abs(a.z-b.z)>3)continue;
 const io=a===PL.car||b===PL.car,sk=GARA.on?SCALAG:1,best=satMTV(obb(a,sk*(io?0.86:1)),obb(b,sk*(io?0.86:1)));if(!best)continue;
 const fixed=v=>v.kind==='parked'||v.kind==='wreck',peso=v=>v.s.mass*(io&&v!==PL.car?(v.kind==='police'?0.8:fixed(v)?0.4:0.25):fixed(v)?1.6:1),ma=peso(a),mb=peso(b);let ka=mb/(ma+mb),kb=ma/(ma+mb);const dep=best.dep+0.005;
 // se uno dei due è contro un muro, la spinta va tutta all'altro: niente auto compenetrate
 const okA=pushOut(a,best.nx*dep*ka,best.nz*dep*ka),okB=pushOut(b,-best.nx*dep*kb,-best.nz*dep*kb);
 if(!okA&&okB)pushOut(b,-best.nx*dep*ka,-best.nz*dep*ka);else if(okA&&!okB)pushOut(a,best.nx*dep*kb,best.nz*dep*kb);
 if(it)continue;
 const[avx,avz]=vWorld(a),[bvx,bvz]=vWorld(b),rel=(avx-bvx)*best.nx+(avz-bvz)*best.nz;if(rel>=0)continue;const jj=-(io?1.05:1.3)*rel/(1/ma+1/mb);
 setWorld(a,avx+best.nx*jj/ma,avz+best.nz*jj/ma);setWorld(b,bvx-best.nx*jj/mb,bvz-best.nz*jj/mb);if(fixed(a))a.pva=(Math.random()-.5)*Math.min(3,jj/ma);if(fixed(b))b.pva=(Math.random()-.5)*Math.min(3,jj/mb);
 const imp=-rel;if(imp>MIN_IMPACT)impact(a,b,imp)}}}
function impact(a,b,imp){const pa=a===PL.car,pb=b===PL.car,k=(imp-MIN_IMPACT+0.5)*2.4;
 carHit(a.g);carHit(b.g);
 if(a.hitCD<=0){a.hitCD=HIT_CD;vDamage(a,k*b.s.ramDmg/Math.sqrt(a.s.mass),pb)}if(b.hitCD<=0){b.hitCD=HIT_CD;vDamage(b,k*a.s.ramDmg/Math.sqrt(b.s.mass),pa)}
 if(imp>4)sfx.crash(Math.min(1,imp/12)*(pa||pb?1:0.4));if(pa||pb){shake(imp*0.015);const o=pa?b:a;if(o.kind==='traffic'){sfx.horn(0.7,o.id);if(o.patrol){if(imp>6)addHeat(1);else if(imp>2.5)incidente(false)}else if(imp>8&&!S.festa&&policeNear(12))incidente(false);if(o.kind==='traffic'&&imp>9)o.botta=0.6;if(o.kind==='traffic'&&imp>5&&!(o.offeso>0)){o.angry=2.2;o.offeso=12}}if(o.kind==='police'&&imp>5&&!(o.heatCD>0)){o.heatCD=3;addHeat(S.heat<1?1:0.35)}}}
/* danni, fuoco, esplosioni */
const boom=new THREE.PointLight(0xffa040,0,12,2);boom.position.y=2;scene.add(boom);let boomK=0;
function vDamage(v,amt,byPlayer){if(v.kind==='wreck'||amt<=0)return;if(v===PL.car)amt*=S.festa?0.4:0.7; // nei caroselli ci si struscia: conta meno
 if(GARA.on&&(v===PL.car||v.kind==='pilota')){v.hp=Math.max(v.s.hp*.22,v.hp-amt*.35);return} // in gara la macchina si ammacca, non va a fuoco
 v.hp-=amt;if(byPlayer&&v.kind==='police'&&amt>8&&!(v.heatCD>0)){v.heatCD=3;addHeat(S.heat<1?1:0.35)}
 if(v.hp<=0&&!(v.fireT>0)){v.hp=0;v.fireT=v===PL.car?5:3+Math.random()*1.5;if(v===PL.car){big('ESCI! VA A FUOCO!');tone(220,0.4,'sawtooth',0.05)}}}
function smokeFor(v,dt){const r=v.hp/v.s.hp,fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),hx=v.x+fx*v.s.l*0.33,hz=v.z+fz*v.s.l*0.33,j=()=>Math.random()-.5;
 if(v.fireT>0){for(let n=Math.round(dt*45+Math.random());n>0;n--)sp3(hx+j()*0.45,0.4,hz+j()*0.45,j()*0.5,1.4+Math.random()*1.2,j()*0.5,3.5,1.3+Math.random()*0.5,0.25,0.55,0.5,2);
  for(let n=Math.round(dt*10+Math.random()*0.6);n>0;n--)sp3(hx,0.8,hz,j()*0.4,1.1,j()*0.4,0.06,0.05,0.05,0.7,2.6,0)}
 else if(r<0.4){const hv=r<0.18;for(let n=Math.round(dt*(hv?16:7)+Math.random()*0.5);n>0;n--){const g0=hv?0.14:0.45;sp3(hx+j()*0.2,0.5,hz+j()*0.2,j()*0.3,0.8,j()*0.3,g0,g0,g0,hv?0.6:0.45,1.6,0)}
  if(hv)for(let n=Math.round(dt*8+Math.random()*0.4);n>0;n--)sp3(hx+j()*0.25,0.42,hz+j()*0.25,j()*0.2,0.9+Math.random()*0.6,j()*0.2,3.2,1.2,0.3,0.32,0.35,2)}}
let shakeK=0;const shake=k=>{shakeK=Math.min(0.8,shakeK+k)};
function explodeAt(x,z){boom.position.set(x,2,z);boomK=1;sfx.boom();shake(0.6);
 for(let i=0;i<40;i++){const a=Math.random()*6.283,u=Math.random()*0.9+0.1,sp=3+Math.random()*6;sp3(x,0.5,z,Math.cos(a)*sp*u,2+Math.random()*5,Math.sin(a)*sp*u,4,2,0.5,0.2,0.6+Math.random()*0.5,1)}
 for(let i=0;i<18;i++)sp3(x+rnd(-.5,.5),0.5,z+rnd(-.5,.5),rnd(-1,1),1.5+Math.random()*2,rnd(-1,1),4,1.5,0.25,1.3,0.7,2);
 for(let i=0;i<14;i++)sp3(x+rnd(-.6,.6),0.8,z+rnd(-.6,.6),rnd(-.7,.7),1+Math.random(),rnd(-.7,.7),0.07,0.06,0.06,1.1,2.8,0);
 for(const o of VEH){const d=Math.hypot(o.x-x,o.z-z);if(d<2.8&&d>0.05)vDamage(o,75*(1-d/2.8),false)}
 for(const p of PEDS){const d=Math.hypot(p.x-x,p.z-z);if(d<2.4&&!p.dead)pedHurt(p,120*(1-d/2.4),false)}
 if(!PL.car&&Math.hypot(PL.x-x,PL.z-z)<2.2)pHurt(90*(1-Math.hypot(PL.x-x,PL.z-z)/2.2))}
function explodeVeh(v){const wasPol=v.kind==='police';v.kind='wreck';v.vf=v.vl=0;v.fireT=0;v.hp=0;burnCar(v.g);explodeAt(v.x,v.z);v.wreckT=0;if(wasPol)addHeat(1);
 if(v===PL.car){PL.car=null;PL.x=v.x+1;PL.z=v.z;pHurt(200)}}
/* ---------------- calore e volanti ---------------- */
const lvl=()=>S?Math.floor(S.heat):0;
/* quanto può salire la caccia: si impara un lampeggiante alla volta, il resto arriva a città libera */
const HEATCAP={intro:1.9,m1:1.9,m1b:1.9,wait:1.9,m2:1.9,m2b:1.9,m2c:2.9,m2d:2.9,m2fuga:1.9,m3:2.9,m3b:2.9,n1:2.9,n2:1.9,n3:1.9,n3b:1.9,n4:1.9};
function addHeat(n){if(!S)return;if(n>0&&S.festa&&S.ph==='libero'&&S.heat<1&&n>=0.8)n=1;else if(n>0&&S.festa)n*=0.5; /* i caroselli coprono le ragazzate, non i reati veri */const b=lvl();S.heat=clamp(S.heat+n,0,Math.max(S.heat,HEATCAP[S.ph]||5.99));if(b<1&&lvl()>=1){spawnCD=Math.max(spawnCD,5);for(const v of VEH)if(v.patrol&&v.kind==='traffic'&&dist2P(v.x,v.z)<24)patrolToPolice(v)}if(n>0){S.calmT=0;S.maxHeat=Math.max(S.maxHeat,S.heat)}
 if(lvl()>b){big(WANTED_LABELS[lvl()]);tone(660,0.12,'square',0.04);tone(880,0.14,'square',0.04,0.14)}}
const ppos=()=>PL.car?[PL.car.x,PL.car.z]:[PL.x,PL.z];
const dist2P=(x,z)=>{const[px,pz]=ppos();return Math.hypot(x-px,z-pz)};
const policeNear=r=>VEH.some(v=>(v.kind==='police'||v.patrol&&v.kind==='traffic')&&dist2P(v.x,v.z)<r)||PEDS.some(p=>p.team==='cop'&&!p.dead&&dist2P(p.x,p.z)<r);
/* pattuglia: una Pantera che gira nel traffico. Finché non ti vede fare qualcosa, è un'auto come le altre */
function patrolToPolice(v){v.kind='police';v.patrol=false;v.vf=v.spd||0;v.vl=0;v.stuck=0;v.rev=0;v.crew=true}
let patrolT=25;function patrolTick(dt){patrolT-=dt;if(patrolT>0)return;patrolT=12;if(lvl()>0||NOTTE5[S.ph]||matchOn()||S.festa&&S.ph!=='libero'||VEH.some(v=>v.patrol))return;if(Math.random()<0.7){const v=spawnTraffic(false,'pantera');if(v)v.patrol=true;patrolT=30}}
const FIELD=new Int16Array(W*H),QB=new Int32Array(W*H);let fieldT=0;const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
function bfs(sx,sz){FIELD.fill(32767);if(!inb(sx,sz))return;let h=0,t=0;const s0=sz*W+sx;FIELD[s0]=0;QB[t++]=s0;
 while(h<t){const k=QB[h++],x=k%W,z=(k/W)|0,d=FIELD[k]+1;for(let i=0;i<4;i++){const nx=x+DIRS[i][0],nz=z+DIRS[i][1];if(!inb(nx,nz))continue;const nk=nz*W+nx;if(FIELD[nk]<=d||!drivable(nx,nz))continue;FIELD[nk]=d;QB[t++]=nk}}}
const fld=(x,z)=>inb(x,z)?FIELD[z*W+x]:32767;
/* lo stesso a piedi: serve agli agenti per girare gli angoli invece di spingere contro i muri */
const WFIELD=new Int16Array(W*H);function bfsW(sx,sz){WFIELD.fill(32767);if(!inb(sx,sz))return;let h=0,t=0;QB[t++]=sz*W+sx;WFIELD[sz*W+sx]=0;while(h<t){const k=QB[h++],x=k%W,z=(k/W)|0,d=WFIELD[k]+1;if(d>60)break;for(let i=0;i<4;i++){const nx=x+DIRS[i][0],nz=z+DIRS[i][1];if(!inb(nx,nz))continue;const nk=nz*W+nx;if(WFIELD[nk]<=d||!walkable(nx,nz))continue;WFIELD[nk]=d;QB[t++]=nk}}}
let ultimaAuto=null;const ROADT=[];for(let z=0;z<H;z++)for(let x=0;x<W;x++)if(G[z][x]==='R')ROADT.push([x,z]);
const losClear=(x0,z0,x1,z1)=>{const n=Math.ceil(Math.hypot(x1-x0,z1-z0)*3);for(let i=1;i<n;i++){const t=i/n;if(T(Math.floor(x0+(x1-x0)*t),Math.floor(z0+(z1-z0)*t))==='B')return false}return true};
function spawnPolice(id){const[px,pz]=ppos();for(let t=0;t<60;t++){const[x,z]=pick(ROADT),e=Math.hypot(x+.5-px,z+.5-pz),f=fld(x,z);if(e<16||e>32||f>48)continue;if(VEH.some(v=>Math.abs(v.x-x-.5)<2.5&&Math.abs(v.z-z-.5)<2.5))continue;
 let best=null,bf=f;for(const[dx,dz]of DIRS){const q=fld(x+dx,z+dz);if(q<bf){bf=q;best=[dx,dz]}}return newVeh('police',id,spec(id).colors[0],x+.5,z+.5,best?Math.atan2(-best[0],-best[1]):0,{stuck:0,rev:0,crew:true})}return null}
function policeAI(v,dt){const s=v.s,l=lvl(),[px,pz]=ppos(),dx=px-v.x,dz=pz-v.z,d=Math.hypot(dx,dz);let wx=px,wz=pz;
 if(l<1){stepCar(v,{gas:0,steer:0,hand:true},dt);v.leave=(v.leave||0)+dt;return}
 // sei a piedi: la volante inchioda e gli agenti scendono e ti rincorrono; se risali in auto tornano alla volante
 if(v.crew===true)v.crew=2;const fuori=PEDS.filter(p=>p.squad===v&&!p.dead).length;
 if(!PL.car&&v.crew>0){v.fermo=(d<18&&Math.abs(v.vf)<0.8)?(v.fermo||0)+dt:0;const qui=d<10&&(d<5||losClear(v.x,v.z,px,pz))||v.fermo>1.3;
  if(qui||v.scende){v.scende=true;stepCar(v,{gas:0,steer:0,hand:true},dt);if(Math.abs(v.vf)<2.2){v.vf=v.vl=0;v.scT=(v.scT||0)-dt;if(v.scT<=0){v.scT=0.35;v.crew--;const c=spawnCop(v,v.crew%2);c.squad=v}}else v.vf*=Math.exp(-3*dt);return}}else v.scende=false;
 if(v.crew<=0||fuori>0){if(v.crew<=0&&!fuori){v.kind='parked';v.incid=true;v.vf=v.vl=0;return} // equipaggio a terra: resta la volante vuota
  v.attesa=(v.attesa||0)+dt;if(v.crew<=0||v.attesa<4){stepCar(v,{gas:0,steer:0,hand:true},dt);return}}else v.attesa=0;
 if(!(d<5&&losClear(v.x,v.z,px,pz))){let cx=Math.floor(v.x),cz=Math.floor(v.z);if(fld(cx,cz)<32767){for(let st=0;st<3;st++){let bx=cx,bz=cz,bf=fld(cx,cz);
  for(const[a,b]of[[0,-1],[1,0],[0,1],[-1,0],[1,-1],[1,1],[-1,1],[-1,-1]]){if(a&&b&&!(drivable(cx+a,cz)&&drivable(cx,cz+b)))continue;const q=fld(cx+a,cz+b);if(q<bf){bf=q;bx=cx+a;bz=cz+b}}if(bx===cx&&bz===cz)break;cx=bx;cz=bz}wx=cx+.5;wz=cz+.5}}
 const da=wrapA(Math.atan2(-(wx-v.x),-(wz-v.z))-v.ang);let gas=1,steer=clamp(da*2.2,-1,1);
 if(Math.abs(da)>1.3)gas=0.45;if(d<3&&(!PL.car||Math.abs(PL.car.vf)<3))gas=d<1.8?-0.3:0.3;
 // nella calca dei caroselli la volante arranca pure lei e non riesce a metterti di traverso
 if(S.festa&&PL.car){gas*=0.6;if(d<3.6)gas=v.vf>0.5?-0.8:0}
 if(v.rev>0){v.rev-=dt;gas=-1;steer=-steer}else if(Math.abs(v.vf)<0.6&&d>2.5){v.stuck+=dt;if(v.stuck>1.1){v.stuck=0;v.rev=0.8}}else if(Math.abs(v.vf)>1.5)v.stuck=0;
 stepCar(v,{gas,steer,hand:Math.abs(da)>1.6&&Math.abs(v.vf)>8},dt);}
let bustT=0,spawnCD=0;
function heatTick(dt){const l=lvl();if(S.lire>=50000000&&l>=2&&l<4)addHeat(0.02*dt);const near=policeNear(12);patrolTick(dt);if(l<1&&S.heat>0)S.heat=Math.max(0,S.heat-0.015*dt);
 if(l>=1){if(near)S.calmT=Math.max(0,S.calmT-dt*2);else{S.calmT+=dt*oblio()*(VEH.some(v=>v.kind==='police')?1:0.3);if(S.calmT>(l<2?6:4+l*3.5)){S.calmT=0;S.heat=Math.max(0,Math.floor(S.heat)-0.5);toast(lvl()?'Ti cercano ancora: '+WANTED_LABELS[lvl()]:'Le volanti hanno perso le tue tracce.')}}}
 fieldT-=dt;if(l>=1&&fieldT<=0){fieldT=0.4;const[px,pz]=ppos();bfs(Math.floor(px),Math.floor(pz));if(PEDS.some(p=>p.team==='cop'&&!p.dead))bfsW(Math.floor(px),Math.floor(pz))}
 const pol=VEH.filter(v=>v.kind==='police'),roster=POLICE_BY_WANTED[Math.min(5,l)];spawnCD-=dt;
 if(roster.length>pol.length&&spawnCD<=0&&spawnPolice(roster[pol.length]))spawnCD=l>=4?2:3.2;
 for(const v of pol)if((l<1&&dist2P(v.x,v.z)>16)||dist2P(v.x,v.z)>50)killVeh(v);
 for(const p of PEDS)if(p.team==='cop'&&l<1&&!p.dead&&dist2P(p.x,p.z)>14)p.gone=true;
 if(l>=1){const[px,pz]=ppos(),slow=!PL.car||Math.abs(PL.car.vf)<1.2;const close=pol.some(v=>Math.hypot(v.x-px,v.z-pz)<(PL.car?PL.car.s.l*0.5+v.s.l*0.5+0.4:1.8)&&Math.abs(v.vf)<4)||PEDS.some(p=>p.team==='cop'&&!p.dead&&Math.hypot(p.x-px,p.z-pz)<0.9);
  // nei caroselli chi sta ancora spingendo non è fermo: ti prendono solo se ti arrendi
  if(close&&slow){bustT+=dt*(GARA.on?.4:1)*(S.festa&&PL.car&&Math.abs(PL.car.gas||0)>0.3?0.25:1);if(bustT>0.6)setHint('FERMO! POLIZIA!')}else bustT=Math.max(0,bustT-dt*(S.festa?2:0.6));if(bustT>(S.festa?8:l<2?3:1.9)){bustT=0;busted()}}else bustT=0}
/* ---------------- traffico su binari di strada, con la destra ---------------- */
const TRAFFIC_W={fiat127:5,fiat500:4,fiat131:4,giulia:2,alfetta:2,a112:2,golfgti:1.2,bmw320:1,mercedes:1.2,fiat238:2,vespa:2.5,ferrari308:0.25,spider:0.6,alfa75:.8,deltahf:.35};
const pickW=o=>{let t=0;for(const k in o)if(spec(k).minYear<=YEAR)t+=o[k];let r=Math.random()*t;for(const k in o){if(spec(k).minYear>YEAR)continue;r-=o[k];if(r<=0)return k}return'fiat127'};
const roadOK=(x,z)=>{const t=T(x,z);return t==='R'||t==='X'};
/* posti auto lungo i marciapiedi */
const PARK=[];for(let z=1;z<H-1;z++)for(let x=1;x<W-1;x++){if(G[z][x]!=='.')continue;if(DOORS.some(k=>PLACES[k]&&Math.abs(PLACES[k].x-x)<3&&Math.abs(PLACES[k].z-z)<3))continue;
 for(let k=0;k<4;k++){const[dx,dz]=DIRS[k];if(!roadOK(x+dx,z+dz))continue;const along=k%2===1?[[0,-1],[0,1]]:[[-1,0],[1,0]];if(!along.every(([a,c])=>G[z+c]&&G[z+c][x+a]==='.'))continue;
  PARK.push({x:x+0.5,z:z+0.5,ang:k%2===1?(Math.random()<0.5?0:Math.PI):(Math.random()<0.5?Math.PI/2:-Math.PI/2),used:false});break}}
const parkNear=(x,z,maxD)=>{let best=null,bd=maxD||1e9;for(const p of PARK){if(p.used)continue;const d=Math.hypot(p.x-x,p.z-z);if(d<bd&&!VEH.some(v=>Math.hypot(v.x-p.x,v.z-p.z)<2.2)){bd=d;best=p}}return best};
function spawnParked(){const sh=PARK.slice().sort(()=>Math.random()-0.5);let n=0;for(const p of sh){if(n>=80)break;if(p.used||VEH.some(v=>Math.hypot(v.x-p.x,v.z-p.z)<3.4))continue;const id=pickW(TRAFFIC_W);p.used=true;newVeh('parked',id,null,p.x,p.z,p.ang);n++}
 {const f=LM.ferro_w;if(f){const p=parkNear(21,f.r[1]-3,8);if(p){p.used=true;newVeh('parked','vespa','#6f8f5a',p.x,p.z,p.ang)}}}
 for(const[k,id,c]of[['questura','pantera','#1a66a8'],['questura','gazzella','#0f1f3d'],['ospedale','ambulanza','#f8fafc'],['ospedale','ambulanza','#f8fafc'],['stazione','mercedes','#1f2933'],['zio','fiat238','#e5e7eb'],['bar_sd','ferrari308','#d10000'],['comune','bmw320','#111827'],['autosilo','portavalori','#374151']]){
  const q=PLACES[k]||(LM[k]&&{x:LM[k].r[0]-1,z:LM[k].r[1]});if(!q)continue;const p=parkNear(q.x+.5,q.z+.5,16);if(!p)continue;p.used=true;newVeh('parked',id,c,p.x,p.z,p.ang)}}
/* ---------------- giocatore ---------------- */
const PL={x:0,z:0,ang:Math.PI,p:makePerson({shirt:'#c98a2e',pants:'#26344f',hair:'#141414',skin:'#d9a57c'}),car:null,spd:0};scene.add(PL.p.g);
function placeOnFoot(x,z){PL.car=null;PL.x=x;PL.z=z;PL.p.g.visible=true;PL.p.dead=false;PL.p.g.rotation.set(0,PL.ang,0)}
function freeSpotNear(x,z){for(let r=0;r<6;r++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){const tx=Math.floor(x)+dx,tz=Math.floor(z)+dz;if(walkable(tx,tz)&&!vehAt(tx+.5,tz+.5,0.3))return[tx+.5,tz+.5]}return[x,z]}
function vehAt(x,z,r,skip){for(const v of VEH){if(v===skip||Math.abs(v.x-x)>2.5||Math.abs(v.z-z)>2.5)continue;const fx=-Math.sin(v.ang),fz=-Math.cos(v.ang),t=clamp((x-v.x)*fx+(z-v.z)*fz,-v.s.l*0.36,v.s.l*0.36);if(Math.hypot(v.x+fx*t-x,v.z+fz*t-z)<v.s.w*0.45+r)return v}return null}
const canStand=(x,z,r,noVeh)=>{for(const[a,b]of[[-r,-r],[r,-r],[-r,r],[r,r]])if(!walkable(Math.floor(x+a),Math.floor(z+b)))return false;return noVeh||!vehAt(x,z,r)};
function nearestEnterable(){let best=null,bd=1e9;for(const v of VEH){if(v.kind==='wreck'||v.fireT>0||v.sinking)continue;if((v.kind==='traffic'&&v.spd>4)||(v.kind==='police'&&Math.abs(v.vf)>3))continue;const d=Math.hypot(v.x-PL.x,v.z-PL.z),w=v.mission||v.mine?d-3:d; /* tra due auto vicine vince quella della missione */if(d<v.s.l*0.5+0.9&&w<bd){bd=w;best=v}}return best}
let cambioT=-1e9;
function enterCar(v){const k=v.patrol&&v.kind==='traffic'?'police':v.kind,id=v.id;v.patrol=false;if((!v.mine||v.mission&&/^m[12]$/.test(S.ph))&&!v.contata){v.contata=true;S.stolen++}
 // un furto fa arrivare le volanti solo se una pattuglia lo vede; chi ruba auto in corsa una dopo l'altra però si fa notare
 const seen=policeNear(12);
 // salire su un'altra auto dove nessuno ti vede confonde le volanti: un lampeggiante in meno, al massimo ogni venti secondi
 if(lvl()>0&&S.ph==='libero'&&!RAP&&v!==ultimaAuto&&k!=='police'&&!policeNear(14)&&Math.abs(S.clock-cambioT)>10){cambioT=S.clock;S.heat=Math.max(0,Math.floor(S.heat)-1+(S.heat>=2?.5:0));S.calmT=0;toast('Cercano ancora quella di prima: un lampeggiante in meno.')}ultimaAuto=v;
 if(k==='traffic'){toast(pick(['«Al ladro! AL LADROOO!»','«La macchina di mio cognato!»','«Mannaggia a te, scendi!»']));addHeat(seen?1:matchOn()?0.2:0.4);const dr=spawnCiv(v.x+Math.cos(v.ang)*-0.9,v.z+Math.sin(v.ang)*0.9);if(dr){dr.flee=6}}
 else if(k==='police'){toast('Hai rubato una volante. Sei matto.');addHeat(2)}
 else if(!v.mine&&!v.mission){if(id==='portavalori'){toast('Portavalori: allarme collegato alla Questura!');addHeat(1.5)}else if(EMERG[id]){toast('Un\'ambulanza rubata. Con '+(isTouch?'CLACSON':'H')+' accendi la sirena e il traffico si apre.');addHeat(0.6)}else if(seen){toast('La pattuglia ti ha visto rubarla.');addHeat(1)}else if(Math.random()<0.3){toast(pick(['«Oh! Quella è di mio cognato!»','«Mo\' chiamo il 113!» Ma il telefono è duplex, e sta parlando la vicina.','Qualcuno si affaccia, guarda, e torna alla televisione.']))}}
 if(!v.mission||!S.colori||!S.colori[id])(S.colori=S.colori||{})[id]=v.col;v.kind='player';v.vf=v.spd||0;v.vl=0;v.mine=true;PL.car=v;PL.p.g.visible=false;if(v.g.userData.rider)v.g.userData.rider.g.visible=true;
 if(!S.coll.includes(id)&&!spec(id).fuori){S.coll.push(id);toast('Nuovo modello: '+spec(id).n+' · collezione '+S.coll.length+'/'+NMOD)}sfx.blip()}
function exitCar(){const v=PL.car;if(!v||v.balla)return;if(Math.abs(v.vf)>3&&!(v.fireT>0)){toast('Rallenta per scendere');return}v.kind=v.hp<=0&&!(v.fireT>0)?'wreck':'parked';v.vl=0;v.vf=0;if(v.g.userData.rider)v.g.userData.rider.g.visible=false;
 const side=[Math.cos(v.ang)*-(v.s.w*0.5+0.4),Math.sin(v.ang)*(v.s.w*0.5+0.4)];PL.car=null;let[x,z]=[v.x+side[0],v.z+side[1]];if(!canStand(x,z,0.25)){[x,z]=freeSpotNear(v.x,v.z)}placeOnFoot(x,z);PL.ang=v.ang}
