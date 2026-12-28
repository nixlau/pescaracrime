/* ===================== traffico: corsie, curve, precedenze =====================
   La rete si ricava dalla mappa. Un nodo è (casella, direzione) e vale solo sulla corsia di destra; le strade larghe una casella sono a senso unico.
   Le auto seguono tratti dritti e archi di cerchio: niente diagonali, niente inversioni sul posto. */
const LANE=(()=>{const N=W*H,inR=(x,z)=>inb(x,z)&&roadOK(x,z);
 const run=(x,z,d)=>{const[dx,dz]=DIRS[d];let n=0;while(n<6){x+=dx;z+=dz;if(!inb(x,z))return 6;if(!roadOK(x,z))break;n++}return n};
 const hr=new Uint8Array(N),vr=new Uint8Array(N);for(const[x,z]of ROADT.concat([]))0;
 for(let z=0;z<H;z++)for(let x=0;x<W;x++)if(roadOK(x,z)){hr[z*W+x]=run(x,z,1)+run(x,z,3)+1;vr[z*W+x]=run(x,z,0)+run(x,z,2)+1}
 const isJ=(x,z)=>inb(x,z)&&hr[z*W+x]>=5&&vr[z*W+x]>=5;
 const laneOK=(x,z,d)=>{if(!inR(x,z))return false;if(isJ(x,z))return true;const k=z*W+x,vert=d%2===0;if((vert?vr:hr)[k]<5)return false;
  const uk=x>=66&&z>=HP+44,r=DIRS[(d+(uk?3:1))%4],l=DIRS[(d+(uk?1:3))%4]; // a Londra la corsia giusta è l'altra
if(inR(x+r[0],z+r[1]))return false;if(!inR(x+l[0],z+l[1]))return vert?d===((x&1)?0:2):d===((z&1)?1:3);return true};
 const turnOK=(mx,mz,nd)=>{const[a,c]=DIRS[nd];if(!isJ(mx,mz)||!laneOK(mx+a,mz+c,nd)&&inb(mx+a,mz+c))return false;for(let k=1;k<7;k++){const x=mx+a*k,z=mz+c*k;if(!inb(x,z))return k>1;if(!roadOK(x,z))return false;if(!isJ(x,z))return laneOK(x,z,nd)}return false};
 const key=(x,z,d)=>(z*W+x)*4+d,ok=new Uint8Array(N*4);
 // seguiti possibili di un nodo: [curva?, x, z, direzione]; null = si esce dalla mappa
 const raw=(x,z,d)=>{const[a,c]=DIRS[d],mx=x+a,mz=z+c,o=[];if(!inb(mx,mz))return null;if(!roadOK(mx,mz))return o;if(laneOK(mx,mz,d))o.push([0,mx,mz,d]);
  for(const t of[1,3]){const nd=(d+t)%4;if(turnOK(mx,mz,nd)){const[p,q]=DIRS[nd];if(inb(mx+p,mz+q))o.push([t,mx+p,mz+q,nd])}}return o};
 for(let z=0;z<H;z++)for(let x=0;x<W;x++)for(let d=0;d<4;d++)if(laneOK(x,z,d))ok[key(x,z,d)]=1;
 // si tolgono i vicoli ciechi: resta solo ciò da cui si può proseguire
 for(let ch=true;ch;){ch=false;for(let k=0;k<N*4;k++)if(ok[k]){const d=k%4,t=k>>2,s=raw(t%W,(t/W)|0,d);if(s&&!s.some(q=>ok[key(q[1],q[2],q[3])])){ok[k]=0;ch=true}}}
 const jid=new Int32Array(N);let nj=0;for(let k0=0;k0<N;k0++){if(jid[k0]||!isJ(k0%W,(k0/W)|0))continue;nj++;const Q=[k0];jid[k0]=nj;while(Q.length){const k=Q.pop(),x=k%W,z=(k/W)|0;for(const[a,c]of DIRS)for(let g=1;g<=4;g++){const X=x+a*g,Z=z+c*g;if(!inR(X,Z))break;if(!isJ(X,Z))continue;for(let h=1;h<g;h++)jid[(z+c*h)*W+x+a*h]=nj;if(!jid[Z*W+X]){jid[Z*W+X]=nj;Q.push(Z*W+X)}break}}} // incroci a meno di un'auto di distanza valgono come uno solo
 const nodes=[];for(let k=0;k<N*4;k++)if(ok[k]&&!isJ((k>>2)%W,((k>>2)/W)|0))nodes.push(k);
 const succ=(x,z,d)=>{const s=raw(x,z,d);return s&&s.filter(q=>ok[key(q[1],q[2],q[3])])};
 const jAt=(x,z)=>{x=Math.floor(x);z=Math.floor(z);return inb(x,z)?jid[z*W+x]:0};
 return{succ,nodes,jAt,nj,ok,key}})();
// niente auto in sosta a ridosso degli incroci: lì chi svolta ha bisogno di spazio
for(let i=PARK.length-1;i>=0;i--){const p=PARK[i];let j=false;for(let b=-2;b<=2&&!j;b++)for(let a=-2;a<=2;a++)if(LANE.jAt(p.x+a,p.z+b)){j=true;break}if(j)PARK.splice(i,1)}
const ARC=Math.PI/2,JOCC=new Map();
/* percorso guidato: distanza di ogni nodo da un punto della città, seguendo i sensi di marcia. Un'auto con v.rot sceglie sempre la svolta più breve */
let PRED=null;function rotteVerso(x,z){const N=W*H*4;if(!PRED){PRED=new Map();for(let k=0;k<N;k++)if(LANE.ok[k]){const c=k>>2,s=LANE.succ(c%W,(c/W)|0,k%4);if(s)for(const q of s){const t=LANE.key(q[1],q[2],q[3]);let a=PRED.get(t);if(!a)PRED.set(t,a=[]);a.push(k)}}}
 const D=new Int32Array(N).fill(-1),Q=[];for(let r=1;r<7&&!Q.length;r++)for(const k of LANE.nodes){const c=k>>2;if(Math.hypot(c%W+.5-x,((c/W)|0)+.5-z)<=r){D[k]=0;Q.push(k)}}
 for(let h=0;h<Q.length;h++){const a=PRED.get(Q[h]);if(a)for(const p of a)if(D[p]<0){D[p]=D[Q[h]]+1;Q.push(p)}}return D}
/* auto guidata da qui a lì */
function autista(id,c,x,z,dx,dz,base){const D=rotteVerso(dx,dz);let b=null,bd=1e9;for(const k of LANE.nodes){if(D[k]<8)continue;const t=k>>2,X=t%W+.5,Z=((t/W)|0)+.5,e=Math.hypot(X-x,Z-z)+D[k]*.02;if(e<bd&&!VEH.some(v=>v.kind!=='traffic'&&Math.hypot(v.x-X,v.z-Z)<1.6)){bd=e;b=k}}if(b==null)return null;
 for(const v of[...VEH])if(v.kind==='traffic'){const t=b>>2;if(Math.hypot(v.x-t%W-.5,v.z-((t/W)|0)-.5)<2.6)killVeh(v)}
 const v=addTraffic(b,id);if(c){v.col=c;setCarPaint(v.g,c)}v.rot=D;v.meta=[dx,dz];v.base=base||5;v.mission=true;v.spd=0;return v}
/* aggiunge un tratto al percorso */
function planMore(v){const e=v.end;if(!e)return false;const s=LANE.succ(e[0],e[1],e[2]);if(!s){v.path.push({x:e[0]+.5,z:e[1]+.5,d:e[2],t:0,nd:e[2],len:1.5,out:true});v.end=null;return true}
 if(!s.length){v.end=null;return false}let tt=0;const w=s.map(q=>{const k=q[0]===0?4:q[0]===1?1.6:1.2;tt+=k;return k});let r=Math.random()*tt,i=0;while(i<s.length-1&&(r-=w[i])>0)i++;if(v.rot){let b=1e9;s.forEach((c,j)=>{const d=v.rot[LANE.key(c[1],c[2],c[3])];if(d>=0&&d<b){b=d;i=j}})}const q=s[i];
 v.path.push({x:e[0]+.5,z:e[1]+.5,d:e[2],t:q[0],nd:q[3],len:q[0]?ARC:1});v.end=[q[1],q[2],q[3]];return true}
/* punto e direzione del percorso, a una certa distanza davanti all'auto */
function railAt(v,dist){let q=v.q+dist,i=0;for(;;){while(i>=v.path.length)if(!planMore(v)){const p=v.path[v.path.length-1];if(!p)return null;q=p.len;i=v.path.length-1;break}const p=v.path[i];if(q<=p.len||(i===v.path.length-1&&!v.end))break;q-=p.len;i++}
 const p=v.path[i],D=DIRS[p.d];if(!p.t)return[p.x+D[0]*q,p.z+D[1]*q,D[0],D[1],p];const E=DIRS[p.nd],a=Math.min(ARC,Math.max(0,q)),s=Math.sin(a),c=Math.cos(a);return[p.x+D[0]*s+E[0]*(1-c),p.z+D[1]*s+E[1]*(1-c),D[0]*c+E[0]*s,D[1]*c+E[1]*s,p]}
/* chi è dentro l'incrocio non aspetta chi sta fermo alla linea in un'altra direzione; se due si aspettano a vicenda, passa il primo della lista */
const cede=(v,o,inJ)=>o.kind!=='traffic'||!(Math.abs(wrapA(o.ang-v.ang))>0.6&&inJ&&!o.J&&o.spd<0.3||o.dbg===v&&o.spd<0.1&&v.spd<0.1&&VEH.indexOf(v)<VEH.indexOf(o));
function blockedAt(self,ax,az,inJ){const[px,pz]=ppos();if(!PL.car&&Math.hypot(px-ax,pz-az)<0.7)return PL;
 for(const o of VEH){if(o===self||o.sinking||self.passa>0&&o===PL.car)continue;if(!cede(self,o,inJ))continue;const dx=o.x-ax,dz=o.z-az;if(dx>1.8||dx<-1.8||dz>1.8||dz<-1.8)continue;
  const fx=-Math.sin(o.ang),fz=-Math.cos(o.ang),t=clamp(-dx*fx-dz*fz,-o.s.l*0.45,o.s.l*0.45);if(Math.hypot(dx+fx*t,dz+fz*t)<o.s.w*0.4+0.14)return o}
 for(const p of PEDS)if(!p.dead&&Math.hypot(p.x-ax,p.z-az)<0.55)return p;return null}
/* incroci: entra chi non taglia la strada a chi è già dentro */
function joinJ(v,j,d,straight){let L=JOCC.get(j);if(!L)JOCC.set(j,L=[]);for(let i=L.length-1;i>=0;i--){const o=L[i].v;if(o.kind!=='traffic'||o.J!==j||o.gone)L.splice(i,1)}
 for(const o of L)if(o.v!==v&&!(o.d===d||straight&&o.straight&&(o.d+2)%4===d))return false;if(!L.some(o=>o.v===v))L.push({v,d,straight});v.J=j;return true}
function addTraffic(k,forceId){const d=k%4,c=k>>2,x=c%W,z=(c/W)|0,v=newVeh('traffic',(x>=66&&z>=HP+44?pick(['busrosso','busrosso','golfgti','mercedes','bmw320','a112']):forceId||pickW(TRAFFIC_W)),null,x+.5,z+.5,Math.atan2(-DIRS[d][0],-DIRS[d][1]),{spd:2,base:3.8+Math.random()*2.2,path:[],q:0,end:[x,z,d],lat:0,latT:0,ex:0,ez:0,lx:x+.5,lz:z+.5,J:0});if(S&&S.festa)addFlag(v.g);return v}
function spawnTraffic(near,forceId){for(let t=0;t<60;t++){const k=pick(LANE.nodes),d=k%4,c=k>>2,x=c%W,z=(c/W)|0,e=dist2P(x+.5,z+.5);if(near?(e>30||e<4):(e<19||e>34))continue;if(VEH.some(v=>Math.abs(v.x-x-.5)<2.6&&Math.abs(v.z-z-.5)<2.6))continue;
 return addTraffic(k,forceId)}return null}
function dropDriver(v){v.kind='parked';v.incid=true;v.J=0;v.vf=v.vl=0;v.pvx*=0.5;v.pvz*=0.5;const p=spawnCiv(v.x+Math.cos(v.ang)*-0.9,v.z+Math.sin(v.ang)*0.9);if(p)p.flee=5}
/* sirena accesa: chi hai davanti accosta, e nelle strade strette ti lascia passare e basta */
/* pulizia lontano dagli occhi: un ingorgo o un incidente resta dov'è finché lo vedi. Se ti allontani, dopo un po' la strada torna libera */
/* fuori vista: non inquadrato, non vicino al bordo dello schermo, e nemmeno dove la telecamera arriverà tra un paio di secondi */
const _fv=new THREE.Vector3();function fuoriVista(x,z){_fv.set(x,0.5,z).project(cam);if(_fv.z<1&&Math.abs(_fv.x)<1.35&&Math.abs(_fv.y)<1.4)return false;
 const c=PL.car,[px,pz]=ppos();if(Math.hypot(x-px,z-pz)<16)return false;if(!c)return true;const vx=-Math.sin(c.ang)*c.vf,vz=-Math.cos(c.ang)*c.vf;for(const t of[0.8,1.6,2.4])if(Math.abs(x-px-vx*t)<21&&Math.abs(z-pz-vz*t)<14)return false;return true}
/* nord o sud del fiume Pescara: dall'altra sponda si pulisce prima */
const FIUME=(()=>{const r=new Float32Array(W);let u=146;for(let x=0;x<W;x++){let a=0,n=0;for(let z=120;z<170;z++)if(G[z][x]==='V'){a+=z;n++}if(n)u=a/n;r[x]=u}return r})();
const sponda=(x,z)=>z<FIUME[clamp(Math.floor(x),0,W-1)]?'nord':'sud';
let pulT=0;function pulisciLontano(dt){if((pulT-=dt)>0)return;pulT=1;const mia=sponda(...ppos());for(const v of[...VEH]){if(v===PL.car||v.mission||v.mine||v.kind==='police')continue;
 const fermo=v.kind==='traffic'?v.spd<0.25:v.incid||v.kind==='wreck';v.ferT=fermo?(v.ferT||0)+1:0;if(v.ferT>(v.kind==='traffic'?20:45)*(sponda(v.x,v.z)!==mia?0.4:1)&&fuoriVista(v.x,v.z)){v.gone=true;killVeh(v)}}}
let sirApT=0;function sirenaApre(dt){const c=PL.car;if(!c||!c.sirOn||(sirApT-=dt)>0)return;sirApT=0.25;const fx=-Math.sin(c.ang),fz=-Math.cos(c.ang);
 for(const v of VEH)if(v.kind==='traffic'){const dx=v.x-c.x,dz=v.z-c.z,av=fx*dx+fz*dz,la=Math.abs(-fz*dx+fx*dz);if(av<-1.5||av>14||la>3.2)continue;v.angry=0;v.varco=1.2;if(av<3.4&&la<1.7){v.passa=Math.max(v.passa||0,0.8);v.sfila=Math.max(v.sfila||0,0.8)}}}
function trafficAI(v,dt){const hl=v.s.l*0.5;
 // spinte ricevute dall'ultimo fotogramma: avanti e indietro spostano lungo il percorso, di lato si rientra piano
 let R=railAt(v,0);if(!R){v.gone=true;killVeh(v);return}
 v.ex+=v.x-v.lx+v.pvx*dt;v.ez+=v.z-v.lz+v.pvz*dt;const kd=Math.exp(-4*dt);v.pvx*=kd;v.pvz*=kd;
 const al=v.ex*R[2]+v.ez*R[3];v.q=Math.max(0,v.q+al);v.ex-=al*R[2];v.ez-=al*R[3];
 if(Math.hypot(v.ex,v.ez)>1.15&&v.botta>0){dropDriver(v);return}if(v.botta>0)v.botta-=dt;{const e=Math.hypot(v.ex,v.ez);if(e>2){v.ex*=2/e;v.ez*=2/e}} // botta forte: l'auto resta lì e il guidatore scappa
 let tg=(S&&S.festa?0.8:1)*Math.min(v.base,v.s.vmax*0.35),stop=false,why=null;v.ghost=(v.ghost||0)-dt;
 if(v.angry>0){v.angry-=dt;stop=true;if(Math.random()<dt*0.8)sfx.horn(Math.max(0,1-dist2P(v.x,v.z)/20),v.id)}
 const L=v.lat,at=(d,l)=>{const r=railAt(v,d);return[r[0]+r[3]*l,r[1]-r[2]*l,r]}; // l>0: verso sinistra
 for(const[g,f]of[[0.2,0],[0.9,0.3],[1.8,0.62]]){const p=at(hl+g,L),o=blockedAt(v,p[0],p[1],v.J);if(o){if(!f){stop=true;why=o}else tg*=f;break}}
 for(const g of[0,0.8,1.5])if(railAt(v,g)[4].t)tg=Math.min(tg,2.9);
 // precedenza all'incrocio, senza occuparlo se dopo è pieno
 if(!stop){for(const g of[0.12,0.45,0.8]){const r=railAt(v,hl+g),j=LANE.jAt(r[0],r[1]);if(!j||j===v.J)continue;let ex=hl+g,tr=false,d0=railAt(v,0)[4].d;while(ex<hl+9){const q=railAt(v,ex);if(q[4].t)tr=true;if(LANE.jAt(q[0],q[1])!==j)break;ex+=0.5}
   const a=railAt(v,ex+0.3),b=railAt(v,ex+hl*2),oa=blockedAt(v,a[0],a[1])||blockedAt(v,b[0],b[1]),full=oa&&!(Math.abs(oa.spd||oa.vf||0)>1.2);
   if(v.ghost<=0&&full||!joinJ(v,j,d0,!tr)){if(g<0.5)stop=true;else tg*=0.35}break}}
 if(v.J){const h=[-Math.sin(v.ang),-Math.cos(v.ang)];if(LANE.jAt(v.x,v.z)!==v.J&&LANE.jAt(v.x-h[0]*hl,v.z-h[1]*hl)!==v.J){const r=railAt(v,hl+0.8);if(LANE.jAt(r[0],r[1])!==v.J&&LANE.jAt(...railAt(v,hl))!==v.J)v.J=0}}
 // passaggio a livello: ci si ferma prima delle sbarre, e non si resta mai sui binari
 {const su=T(Math.floor(v.x),Math.floor(v.z))==='X';if(!su)for(const g of[0.85,1.4,2]){const r=railAt(v,hl+g),X=Math.floor(r[0]),Z=Math.floor(r[1]);if(T(X,Z)!=='X')continue;let ex=hl+g;while(ex<hl+7){const q=railAt(v,ex);if(T(Math.floor(q[0]),Math.floor(q[1]))!=='X')break;ex+=0.4}
   const o=TRENO.chiuso(Z)?1:[0.4,hl,hl*2].some(k=>{const q=railAt(v,ex+k),w=blockedAt(v,q[0],q[1]);return w&&!(Math.abs(w.spd||w.vf||0)>1.2)});if(o){if(g<1){stop=true;why=null;v.binari=true}else tg*=0.4}break}else if(TRENO.chiuso(Math.floor(v.z)))v.ghost=0.5}
 // un passante davanti al cofano si scansa; chi resta fermo troppo a lungo senza che sia colpa del giocatore si sfila a passo d'uomo
 if(why&&why!==PL&&!why.kind&&why.p&&v.stopT>0.8){const r=railAt(v,hl),lx=r[3],lz=-r[2],sd=(why.x-v.x)*lx+(why.z-v.z)*lz>=0?1:-1;stepPed(why,lx*sd,lz*sd,2.6,dt)}
 if(stop&&v.spd<0.15&&!v.binari&&why!==PL&&why!==PL.car&&!(v.angry>0))v.fermoT=(v.fermoT||0)+dt;else if(!stop)v.fermoT=0;v.binari=false;
 if(v.fermoT>(v.J?3.5:9)){v.fermoT=0;v.sfila=2.6}
 if(v.sfila>0){v.sfila-=dt;const p=at(hl+0.3,L),me=PL.car?Math.hypot(PL.car.x-p[0],PL.car.z-p[1])<PL.car.s.l*0.6&&!(v.passa>0):Math.hypot(PL.x-p[0],PL.z-p[1])<0.8;if(!me){stop=false;why=null;tg=1.6}}
 // ostacolo fermo davanti: se l'altra corsia è libera lo si supera, con uno spostamento dolce
 const dritto=()=>{for(let d=0;d<=5;d+=1){const r=railAt(v,d);if(r[4].t||LANE.jAt(r[0],r[1]))return false}return true};
 if(stop&&why){v.stopT+=dt;const fermo=why.kind!=='traffic'&&!(Math.abs(why.vf||0)>0.5);
  if(v.stopT>3.5&&!v.honked&&dist2P(v.x,v.z)<14){v.honked=true;sfx.horn(Math.max(0.2,1-dist2P(v.x,v.z)/14),v.id)}
  if(fermo&&v.stopT>1.5&&!v.latT&&dritto()){let ok=true;for(let d=-0.5;d<=6.5&&ok;d+=0.8){const p=at(Math.max(d,-v.q),1);if(!roadOK(Math.floor(p[0]),Math.floor(p[1]))||blockedAt(v,p[0],p[1]))ok=false}if(ok){v.latT=1;v.passT=0;v.q=Math.max(0,v.q-0.25)}}
  if(v.stopT>10&&!v.rot&&fuoriVista(v.x,v.z)){v.gone=true;killVeh(v);return}}
 else{if(!stop){v.stopT=0;v.honked=false}else if((v.waitJ=(v.waitJ||0)+dt)>14){v.waitJ=0;v.ghost=2;const j=LANE.jAt(...railAt(v,hl+0.3));if(j&&dist2P(v.x,v.z)>19)JOCC.delete(j)}}
 v.dbg=why;if(!stop)v.waitJ=0;
 if(v.latT){if(stop&&v.lat<0.7&&v.stopT<6&&!(v.angry>0))stop=false,tg=1.3;let ok=true;for(let d=-1.2;d<=hl+1.6&&ok;d+=0.7){const p=at(Math.max(d,-v.q),0);if(blockedAt(v,p[0],p[1]))ok=false}if(ok||!dritto()&&v.lat>0.9)v.latT=0}
 // varco dei caroselli: accosta a destra, anche passo passo se è in coda
 const varco=v.varco>0&&!(v.angry>0);if(v.varco>0)v.varco-=dt;if(varco&&v.lat>-0.5&&dritto()){if(stop){stop=false;v.spd=Math.min(v.spd,0.6);tg=0.6}else tg=Math.min(tg,2.2)}
 if(stop)v.spd=Math.max(0,v.spd-15*dt);else v.spd+=clamp(tg-v.spd,-10*dt,5*dt);
 const ds=v.spd*dt;v.q+=ds;while(v.path.length&&v.q>v.path[0].len){if(v.path[0].out){v.gone=true;killVeh(v);return}if(v.path.length<2&&!planMore(v)){v.gone=true;killVeh(v);return}v.q-=v.path[0].len;v.path.shift()}
 // spostamenti di lato mai più ripidi di 20 gradi
 const mx=Math.max(0.36*ds,varco?0.9*dt:0),dl=clamp((varco?-0.56:v.latT)-v.lat,-mx,mx);v.lat+=dl;const em=Math.hypot(v.ex,v.ez);let cx=0,cz=0;if(em>1e-4){const s=Math.min(em,mx);cx=-v.ex/em*s;cz=-v.ez/em*s;v.ex+=cx;v.ez+=cz}
 R=railAt(v,0);v.x=R[0]+R[3]*v.lat+v.ex;v.z=R[1]-R[2]*v.lat+v.ez;v.lx=v.x;v.lz=v.z;
 if(ds>1e-4){const hx=R[2]*ds+R[3]*dl+cx,hz=R[3]*ds-R[2]*dl+cz;v.ang=wrapA(v.ang+clamp(wrapA(Math.atan2(-hx,-hz)-v.ang),-6*dt,6*dt))}}
