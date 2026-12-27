/* ===================== L'AEROPORTO VIVE: aerei fermi, voli che arrivano e ripartono, gente al posto suo =====================
   Compagnie e livree inventate. Tutto si muove solo se sei nei paraggi; durante la missione della valigia (v4) resta il suo aereo e basta.
   Il volo di linea atterra da ovest, torna al piazzale, sta fermo coi motori al minimo e riparte. Se c'è qualcuno sulla pista, riattacca o aspetta. */
const PISTA={x0:3,x1:62,z:233.5,a:HP-9,b:HP+3};// a..b: piazzale, erba e pista
const zonaVolo=(x,z)=>z>=PISTA.a&&z<PISTA.b&&x<64;
/* tante parti, un disegno solo: le eliche restano a parte */
function fondiAereo(g){const gb=new HDX.GB({color:true}),via=[];g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),m=new THREE.Matrix4();for(const q of[...g.children])if(q.isMesh&&!q.material.map&&!q.material.transparent){m.multiplyMatrices(inv,q.matrixWorld);gb.add(q.geometry,m,q.material.color);via.push(q)}for(const q of via)g.remove(q);
 const u=new THREE.Mesh(gb.geometry(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.18}));u.castShadow=u.receiveShadow=true;g.add(u);return g}
const LUCEA=(g,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:c,toneMapped:false}));m.position.set(x,y,z);g.add(m);return m};
function scrittaAereo(g,t,c,w,h,x,y,z){const cv=canvas(512,96),k=cv.getContext('2d');k.fillStyle=c;k.font='italic bold 70px Georgia,serif';k.textAlign='center';k.textBaseline='middle';k.fillText(t,256,50,500);const tm=new THREE.MeshStandardMaterial({map:tex(cv),transparent:true,roughness:.5});for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),tm);p.position.set(s*x,y,z);p.rotation.y=s*Math.PI/2;g.add(p)}}
/* il reattore di linea: due motori in coda, ali a freccia, muso verso -z come gli altri */
function reattore(){const g=new THREE.Group(),ad=(geo,c,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:col(c)}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);g.add(m);return m},B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),CY=(a,b,h,n)=>new THREE.CylinderGeometry(a,b,h,n||20),W0='#eceeea',RO='#a8322a',BU='#23365c',GR='#6a7077';
 ad(CY(.56,.56,6.2),W0,0,1.12,-.3,Math.PI/2);ad(new THREE.SphereGeometry(.56,20,14),W0,0,1.12,-3.4).scale.set(1,1,1.7);ad(CY(.56,.16,2.1),W0,0,1.2,3.83,Math.PI/2+.08);ad(B(1.13,.09,6.1),RO,0,1.02,-.3);ad(B(1.135,.05,6.1),BU,0,.94,-.3);const v=ad(new THREE.SphereGeometry(.4,14,8,0,Math.PI*2,0,Math.PI/2),'#1a242c',0,1.3,-3.75);v.scale.set(1.05,.55,1.05);
 for(const s of[-1,1]){for(let i=0;i<14;i++)ad(B(.02,.12,.1),'#22303a',s*.555,1.26,-2.8+i*.38);ad(B(.02,.42,.26),'#c9ccc8',s*.557,1.12,-3.05);
  const sh=new THREE.Shape();sh.moveTo(0,-.9);sh.lineTo(3.7,1.05);sh.lineTo(3.7,1.5);sh.lineTo(0,1);const a=new THREE.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:false}).rotateX(Math.PI/2);if(s<0)a.applyMatrix4(new THREE.Matrix4().makeScale(-1,1,1)),a.index||(()=>{const P=a.attributes.position.array;for(let i=0;i<P.length;i+=9)for(let k=0;k<3;k++){const t=P[i+k];P[i+k]=P[i+3+k];P[i+3+k]=t}a.computeVertexNormals()})();ad(a,'#d4d8d6',s*.3,.84,.1);
  ad(CY(.25,.21,1.35,16),W0,s*.86,1.42,2.75,Math.PI/2);ad(CY(.2,.2,.05,16),'#15181b',s*.86,1.42,2.06,Math.PI/2);ad(CY(.16,.16,.05,14),'#15181b',s*.86,1.42,3.44,Math.PI/2);ad(B(.36,.08,.7),W0,s*.6,1.42,2.8);
  for(const z of[.1,.36])ad(CY(.14,.14,.12,12),'#17191b',s*.72,.15,z,0,0,Math.PI/2);ad(B(.05,.6,.06),GR,s*.72,.5,.23)}
 ad(B(.05,.62,.06),GR,0,.45,-3);ad(CY(.11,.11,.14,12),'#17191b',0,.11,-3,0,0,Math.PI/2);ad(B(.1,1.55,1.05),RO,0,2.1,4.1,-.3);ad(B(2.7,.07,.6),W0,0,2.86,4.45);
 fondiAereo(g);scrittaAereo(g,'TIRRENAIR','#23365c',2.3,.4,.572,1.52,-.6);g.scale.setScalar(.92);return g}
/* il monomotore dell'aeroclub: ala alta, un'elica */
function turismo(c){const g=new THREE.Group(),ad=(geo,q,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:col(q)}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);g.add(m);return m},B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),CY=(a,b,h,n)=>new THREE.CylinderGeometry(a,b,h,n||12),W0='#f0efe8';
 ad(B(.46,.44,1.3),W0,0,.56,-.15);ad(CY(.2,.24,.5),c,0,.52,-1,Math.PI/2);ad(CY(.21,.07,1.5),W0,0,.6,1.2,Math.PI/2);ad(B(.47,.07,1.31),c,0,.5,-.15);ad(B(.44,.24,.72),'#22303a',0,.86,-.1);ad(B(.46,.04,.5),W0,0,.99,0);ad(B(4.3,.06,.62),W0,0,1.03,-.05);for(const s of[-1,1]){ad(B(.42,.065,.63),c,s*1.96,1.03,-.05);ad(CY(.018,.018,1.15,6),'#8d9398',s*.68,.72,-.05,0,0,s*-1.02);ad(CY(.11,.11,.08),'#17191b',s*.48,.11,.12,0,0,Math.PI/2);ad(B(.04,.42,.05),'#8d9398',s*.36,.28,.12,0,0,s*.7)}
 ad(CY(.09,.09,.07),'#17191b',0,.09,-.95,0,0,Math.PI/2);ad(B(.05,.3,.05),'#8d9398',0,.26,-.95);ad(B(.05,.62,.42),c,0,.95,1.85,-.25);ad(B(1.4,.04,.36),W0,0,.68,1.82);ad(B(.08,1.15,.02),'#23272b',0,.52,-1.27,0,0,.7);return fondiAereo(g)}
const VOLI={L:null,s:'via',t:14,k:0,x:0,z:0,y:0,ang:0,v:0,gi:0,su:0};
/* dove passa, dal fondo pista al parcheggio e ritorno */
const V_ENTRA=[[51,PISTA.z],[55,231.6],[55,229.4],[52.6,227.9],[47,227.9]],V_ESCE=[[52,227.9],[55,229.8],[54.6,232.6],[51,PISTA.z+.1],[9,PISTA.z+.1],[7,PISTA.z-.1]];
function voliCrea(){const V=VOLI,P=(g,x,z,a)=>{g.position.set(x,0,z);g.rotation.y=a;scene.add(g);return{g,x,z,ang:a,l:g.lun||2.2,fermo:1}};
 const j=reattore();j.lun=3.6;const a=turismo('#b8322a'),b=turismo('#2f6fae');a.lun=b.lun=1.3;const n=fondiAereo(bimotore());n.lun=3;n.visible=false;scene.add(n);
 LUCEA(n,0xff3030,-3.55,1.56,-.25);LUCEA(n,0x30ff60,3.55,1.56,-.25);V.faro=LUCEA(n,0xff5040,0,3.02,3.5);LUCEA(j,0xff3030,-3.75,.86,1.4);LUCEA(j,0x30ff60,3.75,.86,1.4);V.faroJ=LUCEA(j,0xff5040,0,1.75,-.4);
 V.L=[P(j,33,227.4,-Math.PI/2),P(a,17,226.4,.12),P(b,22,226.4,-.08)];V.n=n}
const pistaOccupata=()=>{const c=PL.car||PL;return c.z>PISTA.z-2.2&&c.z<PISTA.z+2.2&&c.x>1&&c.x<63};
function voliTick(dt){if(!S)return;const V=VOLI,[px,pz]=ppos(),qui=Math.hypot(px-33,Math.max(0,223-pz))<62&&pz<HP+8&&S.ph!=='v4'&&!S4.aereo;
 if(!qui){if(V.L){for(const q of V.L)q.g.visible=false;V.n.visible=false}if(V.op){for(const p of V.op)if(PEDS.includes(p))removePed(p);V.op=null}V.dentro=0;return}
 if(!V.L)voliCrea();for(const q of V.L)q.g.visible=true;const h=oraN(),vola=h>=6&&h<23.5,lam=performance.now()%1200<160;V.faro.visible=lam;V.faroJ.visible=lam;
 // due operai sul piazzale, quando si vola
 if(vola&&!V.op){V.op=[[41.8,225.6],[28,225]].map(([x,z])=>spawnPed('gett',x,z,{keep:true,look:{shirt:'#e5803a',pants:'#2b3a55',hair:'#1a1a1a',cap:'#e9b824',sleeve:'#e5803a'},guardX:x,guardZ:z}))}else if(!vola&&V.op){for(const p of V.op)if(PEDS.includes(p))removePed(p);V.op=null}
 // sulla pista non ci si sta: prima la torre, poi una volante
 if(pistaOccupata()&&S.ph==='libero'){V.dentro=(V.dentro||0)+dt;if(V.dentro>4&&!V.av){V.av=1;toast('Dalla torre, col megafono: «Lei! Sulla pista non si passeggia!»')}if(V.dentro>22&&V.av===1){V.av=2;addHeat(Math.max(0,1-S.heat));toast('La torre ha chiamato la Questura.')}}else V.dentro=Math.max(0,(V.dentro||0)-dt*.5);if(!V.dentro&&lvl()<1)V.av=0;
 voloMuovi(dt,vola);
 for(const A of V.L.concat(V.n.visible&&V.y<.6?[{x:V.x,z:V.z,ang:V.ang,l:3}]:[])){const fx=-Math.sin(A.ang),fz=-Math.cos(A.ang);for(const p of PL.car?[PL.car]:[PL]){const dx=p.x-A.x,dz=p.z-A.z,a=clamp(dx*fx+dz*fz,-A.l,A.l*.85),lx=dx-fx*a,lz=dz-fz*a,l=Math.hypot(lx,lz),R=PL.car?1.05:.72;if(l<R&&l>.001){const k=(R-l)/l;p.x+=lx*k;p.z+=lz*k;if(PL.car){p.vl*=.5;p.vf*=.9}}}}}
function voloMuovi(dt,vola){const V=VOLI,n=V.n,occ=pistaOccupata(),segui=(L,vm)=>{const[tx,tz]=L[V.k],dx=tx-V.x,dz=tz-V.z;if(Math.hypot(dx,dz)<1){V.k++;return V.k>=L.length}V.ang+=clamp(wrapA(Math.atan2(-dx,-dz)-V.ang),-1.2*dt,1.2*dt);V.v+=clamp(vm-V.v,-2.4*dt,1.4*dt);return false};
 if(V.s==='via'){n.visible=false;if((V.t-=dt)<=0&&vola){Object.assign(V,{s:'arriva',x:-46,z:PISTA.z,y:9.5,ang:-Math.PI/2,v:15,gi:.75,k:0});n.visible=true}return}
 n.visible=true;
 if(V.s==='arriva'){V.gi=.7;const dd=8-V.x;if(occ&&V.y>1.2&&V.y<6){V.s='riattacca';toast('L\'aereo ti vede, dà gas e riattacca. Sulla pista ci sei tu.')}else{V.y=Math.max(0,Math.min(V.y,dd*.19));V.v+=clamp((V.y<.02?0:12.5)-V.v,-4*dt,2*dt);if(V.y<.02&&!V.toc){V.toc=1;noise(.25,900,.8,.1*clamp(1-dist2P(V.x,V.z)/30,0,1),'bandpass')}if(V.y<.02&&V.v<4){V.s='entra';V.k=0;V.toc=0}}}
 else if(V.s==='riattacca'){V.gi=1;V.y+=dt*3.4;V.v=Math.min(17,V.v+dt*4);if(V.x>120){V.s='via';V.t=26}}
 else if(V.s==='entra'){V.gi=.5;if(segui(V_ENTRA,2.8)){V.s='sosta';V.t=38;V.v=0}}
 else if(V.s==='sosta'){V.v=0;V.gi+=(.12-V.gi)*Math.min(1,dt);if((V.t-=dt)<=0&&vola){V.s='esce';V.k=0}}
 else if(V.s==='esce'){V.gi=.5;if(segui(V_ESCE,2.9)){V.s='allinea';V.v=0;V.t=5}}
 else if(V.s==='allinea'){V.v=0;V.ang+=clamp(wrapA(-Math.PI/2-V.ang),-dt,dt);V.gi+=(1-V.gi)*Math.min(1,dt);if((V.t-=dt)<=0&&!occ&&Math.abs(wrapA(-Math.PI/2-V.ang))<.03){V.s='parte';V.ang=-Math.PI/2}}
 else if(V.s==='parte'){V.gi=1;V.v=Math.min(17,V.v+dt*3.4);if(V.v>12.2)V.y+=dt*(V.v-11.6)*.8;if(V.x>128){V.s='via';V.t=40+Math.random()*40;n.visible=false}}
 V.x-=Math.sin(V.ang)*V.v*dt;V.z-=Math.cos(V.ang)*V.v*dt;n.eliche(dt,V.gi);const su=V.s==='parte'||V.s==='riattacca'?Math.min(.2,V.y*.12):V.s==='arriva'&&V.y>.02?.05:0;V.su+=(su-V.su)*Math.min(1,dt*3);n.position.set(V.x,V.y,V.z);n.rotation.set(V.su,V.ang,0,'YXZ');
 V.so=(V.so||0)-dt;if(V.so<=0){V.so=.22;const v=clamp(1-Math.hypot(dist2P(V.x,V.z),V.y)/30,0,1)*(.35+V.gi)*(V.s==='sosta'?.35:1);if(v>.03){noise(.3,170+V.gi*120,.9,.06*v,'bandpass');tone(70+V.gi*46,.26,'sawtooth',.01*v)}}}
