/* ===================== ponte tra il mondo HD e il gioco: griglia, luoghi, nomi delle vie ===================== */
/* legenda del gioco: R strada · X passaggio a livello · . marciapiede · P piazza · G verde con alberi · A prato/giardino
   Y spiaggia · S mare · V fiume · F ferrovia · Q molo · B palazzi */
const {scene,cam,renderer,HDX}=WORLD;
const W=WORLD.W,H=WORLD.H,HP=WORLD.HP,OX=WORLD.OX,OZ=WORLD.OZ,RZ0=WORLD.RZ0,RZ1=WORLD.RZ1;
const col=h=>new THREE.Color(h).convertSRGBToLinear();
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tex=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=HDX.maxAniso||4;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t};
function merge(list){let n=0;for(const g of list)n+=(g.index?g.index.count:g.attributes.position.count);const out=new THREE.BufferGeometry(),pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);
 const hasCol=list.some(g=>g.attributes.color),colA=hasCol?new Float32Array(n*3):null;let o=0;
 for(let g of list){if(g.index)g=g.toNonIndexed();const p=g.attributes.position,nn=g.attributes.normal,u=g.attributes.uv,c=g.attributes.color;
  pos.set(p.array,o*3);if(nn)nor.set(nn.array,o*3);if(u)uv.set(u.array,o*2);if(colA){if(c)colA.set(c.array,o*3);else colA.fill(1,o*3,(o+p.count)*3)}o+=p.count}
 out.setAttribute('position',new THREE.BufferAttribute(pos,3));out.setAttribute('normal',new THREE.BufferAttribute(nor,3));out.setAttribute('uv',new THREE.BufferAttribute(uv,2));if(colA)out.setAttribute('color',new THREE.BufferAttribute(colA,3));
 out.computeBoundingSphere();return out}
/* griglia del gioco, presa dalla città già costruita (lotti, vialetti, alberi) */
const TR={K:'B',W:'.',B:'Y',T:'F',F:'A'};
const G=WORLD.G.map(r=>r.map(c=>TR[c]||c));
const inb=(x,z)=>x>=0&&z>=0&&x<W&&z<H;
/* i lotti che l'HD ha lasciato liberi sotto il viadotto dell'Asse non devono restare muri invisibili */
for(const b of HDX.asseLotti||[])for(let z=b.z0;z<=b.z1;z++)for(let x=b.x0;x<=b.x1;x++)if(inb(x,z)&&G[z][x]==='B')G[z][x]='P';
const T=(x,z)=>inb(x,z)?G[z][x]:'S';
const TREES=WORLD.TREES;
const PALME=new Set([[85,96],[90,96]].map(([x,z])=>z*W+x)); // Piazza Salotto, lato sud
const BLOCCHI=HDX.BLOCCHI||new Set(); // recinzioni e pilastri: si vedono e non si attraversano
const walkable=(x,z)=>{const t=T(x,z);return !BLOCCHI.has(z*W+x)&&!PALME.has(z*W+x)&&t!=='B'&&t!=='S'&&t!=='V'&&!TREES.has(z*W+x)};
/* la corte del Ferro di Cavallo: solo a piedi o in Vespa (paletti all'ingresso), le volanti restano fuori */
const CORTE=new Set();{const f=WORLD.SPECIAL.find(s=>s.id==='ferro_w');if(f){const rr=f.r[1];for(let z=rr-2;z<=rr+9;z++)for(let x=17;x<=25;x++)if(G[z]&&G[z][x]==='P')CORTE.add(z*W+x)}}
const drivable=(x,z)=>{const t=T(x,z);return !BLOCCHI.has(z*W+x)&&!PALME.has(z*W+x)&&t!=='B'&&t!=='S'&&t!=='V'&&t!=='F'&&t!=='Q'&&!TREES.has(z*W+x)&&!CORTE.has(z*W+x)};
const drivableMoto=(x,z)=>{const t=T(x,z);return !BLOCCHI.has(z*W+x)&&t!=='B'&&t!=='S'&&t!=='V'&&t!=='F'&&t!=='Q'&&!TREES.has(z*W+x)};
const isRoad=(x,z)=>{const t=T(x,z);return t==='R'||t==='X'};
const softGround=(x,z)=>{const t=T(x,z);return t==='G'||t==='Y'||t==='A'};
/* i luoghi: rettangolo del palazzo e porta (casella davanti all'ingresso) */
const LM={};for(const s of WORLD.SPECIAL)LM[s.id]={id:s.id,n:s.n,r:s.r,h:s.fl*WORLD.FL};
LM.carcere={id:'carcere',n:'CARCERE',r:[5,201,13,208],h:3};// il padiglione: sulla mappa è un palazzo come gli altri (src/08d_carcere.js)
const PLACES={};for(const k in WORLD.POI){const p=WORLD.POI[k];if(p)PLACES[k]={n:p.n,x:p.x,z:p.z}}
PLACES.casatua={n:'CASA TUA',x:36,z:33};// la stanza in affitto, a Zanni, a due passi dal Bar Sport
PLACES.garage={n:'GARAGE ZANNI',x:86,z:25};// dall'Atto III (65b_garage.js)
PLACES.sala={n:'BOOM! SALA GIOCHI',x:122,z:203};// lungomare sud (69b_sala.js)
PLACES.ricev={n:'RICEVITORIA',x:90,z:230};// schedina e scommesse, di fronte allo stadio
const DOORS=Object.keys(PLACES);
/* ---------- nomi delle vie: solo sul tratto di strada dove stanno davvero ---------- */
const ST=(()=>{const name=new Array(W*H).fill(null),area=new Array(W*H).fill(null);
 const isArea=n=>/^(PIAZZA|P\.ZA|PARCO|VILLA|PINETA|MOLO|PORTO|LARGO)/.test(n);
 const lab=WORLD.STREETS.map(([n,x,z,o])=>({n,x,z,o}));
 // strade: dall'etichetta si segue l'asfalto nella direzione della via (anche le vie a una corsia), finché la strada continua;
 // se sulla stessa strada ci sono due nomi (Corso Vittorio Emanuele e Via D'Annunzio), ogni tratto prende il più vicino
 const RD=(x,z)=>{const t=T(x,z);return t==='R'||t==='X'};
 const along=(o,x,z)=>o==='h'?(RD(x-1,z)&&RD(x+1,z)):(RD(x,z-1)&&RD(x,z+1));
 const cand=new Map();
 for(const l of lab){if(isArea(l.n)||l.o==='d')continue;let best=null,bd=3.2;
  for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++){const x=Math.floor(l.x)+dx,z=Math.floor(l.z)+dz;if(!RD(x,z)||!along(l.o,x,z))continue;const d=Math.hypot(x+.5-l.x,z+.5-l.z);if(d<bd){bd=d;best=[x,z]}}
  if(!best)continue;const lanes=[];
  for(let o=-1;o<=1;o++){const x=l.o==='h'?best[0]:best[0]+o,z=l.o==='h'?best[1]+o:best[1];if(RD(x,z)&&along(l.o,x,z))lanes.push([x,z])}
  const sx=l.o==='h'?1:0,sz=l.o==='h'?0:1;
  for(const[x0,z0]of lanes)for(const sg of[-1,1]){let x=x0,z=z0;while(inb(x,z)&&RD(x,z)){const k=z*W+x,d=l.o==='h'?Math.abs(x+.5-l.x):Math.abs(z+.5-l.z);let a=cand.get(k);if(!a)cand.set(k,a=[]);a.push({n:l.n,o:l.o,d});x+=sx*sg;z+=sz*sg}}}
 for(const[k,a]of cand){const byO={};for(const c of a)if(!byO[c.o]||c.d<byO[c.o].d)byO[c.o]=c;name[k]=Object.values(byO).map(c=>c.n)}
 // strade in diagonale (Via Vespucci): caselle di strada vicine all'etichetta
 for(const l of lab.filter(l=>l.o==='d'))for(let z=Math.floor(l.z-9);z<=l.z+9;z++)for(let x=Math.floor(l.x-9);x<=l.x+9;x++){if(!inb(x,z)||Math.hypot(x+.5-l.x,z+.5-l.z)>9)continue;const t=G[z][x];if(t!=='R')continue;const k=z*W+x;if(!name[k])name[k]=[l.n]}
 // piazze, parchi e moli: l'area attorno all'etichetta (stessa superficie, a macchia d'olio)
 for(const l of lab.filter(l=>isArea(l.n))){const sx=Math.floor(l.x),sz=Math.floor(l.z);let seed=null;
  for(let r=0;r<4&&!seed;r++)for(let dz=-r;dz<=r&&!seed;dz++)for(let dx=-r;dx<=r;dx++){const x=sx+dx,z=sz+dz;if(inb(x,z)&&'PAGQ.'.includes(G[z][x])){seed=[x,z];break}}
  if(!seed)continue;const t0=G[seed[1]][seed[0]],q=[seed],seen=new Set([seed[1]*W+seed[0]]);
  while(q.length&&seen.size<400){const[x,z]=q.shift();if(!area[z*W+x])area[z*W+x]=l.n;for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,nz=z+dz,k=nz*W+nx;if(!inb(nx,nz)||seen.has(k))continue;const t=G[nz][nx];if(t===t0||(t0!=='.'&&(t==='P'||t==='A'||t==='G')&&Math.hypot(nx-l.x,nz-l.z)<10)){seen.add(k);q.push([nx,nz])}}}}
 return{name,area}})();
/* quartiere: dalla Bibbia (Zanni, Colli, Fonte Romana, Asse, Rancitelli, San Donato) e, nella mappa di atto3, centro, Portanuova, lungomare, porto, pineta */
const RIVZ=new Int16Array(W).fill(RZ1);for(let x=0;x<W;x++)for(let z=OZ;z<H;z++)if(G[z][x]==='V'){RIVZ[x]=z;break}
function quartiere(x,z){x=Math.floor(x);z=Math.floor(z);if(z>=HP+44)return x<60?'MILANO · PORTA VENEZIA':'LONDRA · SOHO';if(z>=HP+8)return'ROMA · TIBURTINO';if(z>=HP-14&&x<OX)return'AEROPORTO';
 if(x<OX||z<OZ){if(z<OZ&&x>=OX)return x>=OX+44?'LUNGOMARE NORD':'ZANNI';if(z<40)return'ZANNI';if(z<RZ0)return x<46?'COLLI':'FONTE ROMANA';if(z<=RZ1+3)return'ASSE ATTREZZATO';return x<38&&z<198?'RANCITELLI':'SAN DONATO'}
 const rz=RIVZ[Math.min(W-1,Math.max(0,x))];let sea=W;for(let xx=x;xx<W;xx++)if(G[z][xx]==='Y'){sea=xx;break}
 if(Math.abs(z-rz)<=4&&x>=OX+38)return'PORTO CANALE';if(sea-x<=3)return z>rz?'LUNGOMARE SUD':'LUNGOMARE';
 if(z>rz){if(z>=OZ+170)return'PINETA';return'PORTA NUOVA'}return'CENTRO'}
let lastStreet='';
function streetAt(x,z){const k=Math.floor(z)*W+Math.floor(x);if(!inb(Math.floor(x),Math.floor(z)))return'';
 const ns=ST.name[k];if(ns&&ns.length){if(ns.includes(lastStreet))return lastStreet;return lastStreet=ns[0]}
 const a=ST.area[k];if(a)return a;return''}
