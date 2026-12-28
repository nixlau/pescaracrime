const geoCache=new Map();
/* ===================== le 20 auto: catalogo e modelli 3D ===================== */
/* catalogo dei 19 modelli: dal file pescara_crime_patch-v2_1.js (nome della Ferrari corretto per il 1982) */
const MODELS = {
    fiat500: { id: 'fiat500', n: 'Fiat 500 R', cls: 'utilitaria', body: 'micro', minYear: 1972, w: 0.72, l: 1.28, h: 0.62, roofH: 0.44, wheelR: 0.12, vmax: 13.5, acc: 11.5, brake: 20, turn: 3.6, grip: 11.0, mass: 0.55, hp: 75, driveBy: true, narrowAccess: false, siren: null, roofCanvas: true, colors: ['#e03a2f', '#f4f1ea', '#ffd166', '#8ecae6', '#588157'], eng: { wave: 'square', base: 42, harm: 21, mult: 5.5, cut: 360, vol: 0.032, gears: 4 }, rear: '500', ramDmg: 0.5, cost: 600000 },
    fiat127: { id: 'fiat127', n: 'Fiat 127 Special', cls: 'utilitaria', body: 'hatch', minYear: 1972, w: 0.85, l: 1.56, h: 0.64, roofH: 0.42, wheelR: 0.13, vmax: 16.0, acc: 14.5, brake: 23, turn: 3.3, grip: 10.5, mass: 0.75, hp: 95, driveBy: true, narrowAccess: false, siren: null, colors: ['#d97706', '#2a9d8f', '#f1ece1', '#b91c1c', '#457b9d'], eng: { wave: 'sawtooth', base: 40, harm: 20, mult: 6.4, cut: 420, vol: 0.030, gears: 4 }, rear: 'hatch', ramDmg: 0.7, cost: 1200000 },
    a112: { id: 'a112', n: 'Autobianchi A112 Abarth', cls: 'utilitaria', body: 'hatch', minYear: 1974, w: 0.84, l: 1.48, h: 0.60, roofH: 0.40, wheelR: 0.13, vmax: 18.2, acc: 17.8, brake: 25, turn: 3.65, grip: 8.8, mass: 0.72, hp: 92, driveBy: true, narrowAccess: false, siren: null, hoodBlack: true, stripe: '#d62828', colors: ['#c1121f', '#e9c46a', '#f4f1ea', '#2b2d42'], eng: { wave: 'sawtooth', base: 48, harm: 24, mult: 7.4, cut: 580, vol: 0.038, gears: 5 }, rear: 'abarth', ramDmg: 0.7, cost: 2400000 },
    golfgti: { id: 'golfgti', n: 'VW Golf GTI Mk1', cls: 'utilitaria', body: 'hatch', minYear: 1976, w: 0.90, l: 1.66, h: 0.62, roofH: 0.42, wheelR: 0.14, vmax: 19.6, acc: 18.5, brake: 26, turn: 3.4, grip: 11.2, mass: 0.88, hp: 115, driveBy: true, narrowAccess: false, siren: null, grilleRed: true, stripe: '#111111', colors: ['#1a1a1d', '#d62828', '#f4f1ea', '#adb5bd'], eng: { wave: 'sawtooth', base: 44, harm: 22, mult: 7.0, cut: 520, vol: 0.036, gears: 5 }, rear: 'hatch', ramDmg: 0.85, cost: 3200000 },
    giulia: { id: 'giulia', n: 'Alfa Romeo Giulia Super', cls: 'berlina', body: 'sedan', minYear: 1972, w: 0.93, l: 1.84, h: 0.64, roofH: 0.42, wheelR: 0.14, quadHead: true, scudetto: true, vmax: 19.8, acc: 17.5, brake: 24, turn: 3.1, grip: 9.2, mass: 1.05, hp: 130, driveBy: true, narrowAccess: false, siren: null, chromeBump: true, colors: ['#8b1e24', '#354f52', '#d4a373', '#f4f1ea', '#1d3557'], eng: { wave: 'sawtooth', base: 45, harm: 90, mult: 7.6, cut: 620, vol: 0.042, gears: 5 }, rear: 'sedan', ramDmg: 1.0, cost: 4000000 },
    alfetta: { id: 'alfetta', n: 'Alfa Romeo Alfetta 2.0', cls: 'berlina', body: 'sedan', minYear: 1974, w: 0.96, l: 1.96, h: 0.60, roofH: 0.40, wheelR: 0.145, quadHead: true, scudetto: true, fastTrunk: true, vmax: 21.0, acc: 18.8, brake: 26, turn: 3.05, grip: 9.8, mass: 1.15, hp: 145, driveBy: true, narrowAccess: false, siren: null, chromeBump: true, colors: ['#1e293b', '#6b1d24', '#cbd5e1', '#3f6212', '#d9cbb3'], eng: { wave: 'sawtooth', base: 46, harm: 92, mult: 8.0, cut: 680, vol: 0.044, gears: 5 }, rear: 'sedan', ramDmg: 1.15, cost: 5200000 },
    fiat131: { id: 'fiat131', n: 'Fiat 131 Mirafiori', cls: 'berlina', body: 'sedan', minYear: 1975, w: 0.94, l: 1.88, h: 0.64, roofH: 0.43, wheelR: 0.14, vmax: 18.4, acc: 16.0, brake: 22, turn: 2.95, grip: 9.5, mass: 1.08, hp: 140, driveBy: true, narrowAccess: false, siren: null, colors: ['#c9a227', '#264653', '#8d5524', '#d8d2c5', '#4a5568'], eng: { wave: 'sawtooth', base: 39, harm: 78, mult: 6.8, cut: 480, vol: 0.035, gears: 5 }, rear: 'sedan', ramDmg: 1.05, cost: 3400000 },
    bmw320: { id: 'bmw320', n: 'BMW 320i', cls: 'berlina', body: 'sedan', minYear: 1977, w: 0.95, l: 1.90, h: 0.61, roofH: 0.40, wheelR: 0.145, quadHead: true, kidney: true, sharkNose: true, vmax: 21.4, acc: 19.2, brake: 27, turn: 3.15, grip: 8.4, mass: 1.12, hp: 138, driveBy: true, narrowAccess: false, siren: null, chromeBump: true, colors: ['#1e3a5f', '#2f3e46', '#e5e7eb', '#9b2226', '#111827'], eng: { wave: 'sawtooth', base: 52, harm: 78, mult: 8.2, cut: 740, vol: 0.042, gears: 5 }, rear: 'bmw', ramDmg: 1.1, cost: 6800000 },
    mercedes: { id: 'mercedes', n: 'Mercedes-Benz 280E (W123)', cls: 'berlina', body: 'sedan', minYear: 1976, w: 1.06, l: 2.18, h: 0.66, roofH: 0.45, wheelR: 0.15, heavyGrille: true, chromeBump: true, vmax: 20.6, acc: 16.5, brake: 24, turn: 2.6, grip: 11.4, mass: 1.65, hp: 205, driveBy: true, narrowAccess: false, siren: null, colors: ['#1f2933', '#334155', '#d6d3d1', '#264653', '#5c4033'], eng: { wave: 'triangle', base: 34, harm: 68, mult: 6.0, cut: 420, vol: 0.040, gears: 4 }, rear: 'sedan', ramDmg: 1.55, cost: 9500000 },
    alfa75: { id: 'alfa75', n: 'Alfa Romeo 75 Turbo', cls: 'berlina', body: 'sedan', minYear: 1985, w: 0.96, l: 1.94, h: 0.60, roofH: 0.40, wheelR: 0.145, scudetto: true, spoilerLip: true, sideClad: true, vmax: 22.8, acc: 21.0, brake: 28, turn: 3.18, grip: 9.0, mass: 1.16, hp: 145, driveBy: true, narrowAccess: false, siren: null, colors: ['#b91c1c', '#18181b', '#d4d4d8', '#334155'], eng: { wave: 'sawtooth', base: 50, harm: 100, mult: 8.8, cut: 780, vol: 0.045, gears: 5 }, rear: 'sedan', ramDmg: 1.15, cost: 8200000 },
    ferrari308: { id: 'ferrari308', n: 'Ferrari 308 GTB', cls: 'sportiva', body: 'wedge', minYear: 1976, w: 1.08, l: 2.00, h: 0.46, roofH: 0.30, wheelR: 0.155, strakes: true, louvers: true, quadTail: true, vmax: 25.0, acc: 23.0, brake: 31, turn: 3.35, grip: 10.6, mass: 1.18, hp: 120, driveBy: true, narrowAccess: false, siren: null, colors: ['#d10000', '#f4f1ea', '#111111', '#ffd166'], eng: { wave: 'sawtooth', base: 64, harm: 128, mult: 10.5, cut: 1100, vol: 0.048, gears: 5 }, rear: 'ferrari', ramDmg: 1.0, cost: 28000000 },
    countach: { id: 'countach', n: 'Lamborghini Countach LP500', cls: 'sportiva', body: 'wedge', minYear: 1982, w: 1.14, l: 2.04, h: 0.42, roofH: 0.27, wheelR: 0.16, rearWing: true, louvers: true, quadTail: true, vmax: 26.8, acc: 24.5, brake: 32, turn: 3.25, grip: 8.2, mass: 1.24, hp: 115, driveBy: true, narrowAccess: false, siren: null, colors: ['#f4f1ea', '#e63946', '#f59e0b', '#0f172a'], eng: { wave: 'sawtooth', base: 68, harm: 136, mult: 11.4, cut: 1250, vol: 0.052, gears: 5 }, rear: 'ferrari', ramDmg: 1.1, cost: 36000000 },
    deltahf: { id: 'deltahf', n: 'Lancia Delta HF Integrale', cls: 'sportiva', body: 'hatch', minYear: 1986, w: 0.98, l: 1.78, h: 0.60, roofH: 0.39, wheelR: 0.145, quadHead: true, flaredArch: true, hoodVents: true, rearWing: true, stripe: '#0057b8', vmax: 23.6, acc: 23.8, brake: 30, turn: 3.7, grip: 13.8, mass: 1.06, hp: 138, driveBy: true, narrowAccess: false, siren: null, colors: ['#b91c1c', '#f8fafc', '#facc15', '#18181b'], eng: { wave: 'sawtooth', base: 54, harm: 108, mult: 9.2, cut: 860, vol: 0.046, gears: 5 }, rear: 'abarth', ramDmg: 1.1, cost: 16500000 },
    fiat238: { id: 'fiat238', n: 'Fiat 238 / Iveco Trasporti', cls: 'furgone', body: 'van', minYear: 1972, w: 1.08, l: 2.22, h: 1.06, roofH: 0.0, wheelR: 0.15, vmax: 14.8, acc: 11.2, brake: 19, turn: 2.35, grip: 10.0, mass: 1.95, hp: 220, driveBy: true, narrowAccess: false, siren: null, colors: ['#e5e7eb', '#3b82f6', '#d97706', '#6b7280', '#4d7c0f'], eng: { wave: 'triangle', base: 29, harm: 58, mult: 5.0, cut: 310, vol: 0.045, gears: 4 }, rear: 'van', ramDmg: 1.8, cost: 4500000 },
    portavalori: { id: 'portavalori', n: 'Furgone Portavalori Blindato', cls: 'furgone', body: 'armored', minYear: 1976, w: 1.16, l: 2.40, h: 1.16, roofH: 0.0, wheelR: 0.165, bullbar: true, stripe: '#f59e0b', vmax: 15.2, acc: 10.8, brake: 20, turn: 2.15, grip: 10.5, mass: 2.85, hp: 320, driveBy: true, narrowAccess: false, siren: 'amber', colors: ['#374151', '#1e3a5f', '#4b5563'], eng: { wave: 'sawtooth', base: 26, harm: 52, mult: 4.5, cut: 280, vol: 0.052, gears: 4 }, rear: 'van', ramDmg: 2.6, cost: 14000000 },
    pantera: { id: 'pantera', n: 'Alfa "Pantera" 113 (Polizia)', cls: 'volante', body: 'police', minYear: 1972, w: 0.96, l: 1.92, h: 0.62, roofH: 0.41, wheelR: 0.145, quadHead: true, scudetto: true, roofStripe: '#f8fafc', stripe: '#f8fafc', siren: 'police', vmax: 22.0, acc: 20.0, brake: 28, turn: 3.15, grip: 10.2, mass: 1.24, hp: 165, driveBy: true, narrowAccess: false, colors: ['#1a66a8'], eng: { wave: 'sawtooth', base: 49, harm: 98, mult: 8.4, cut: 710, vol: 0.044, gears: 5 }, rear: 'sedan', ramDmg: 1.25, cost: null },
    gazzella: { id: 'gazzella', n: 'Alfetta "Gazzella" (Carabinieri)', cls: 'volante', body: 'police', minYear: 1975, w: 0.96, l: 1.96, h: 0.60, roofH: 0.40, wheelR: 0.145, quadHead: true, scudetto: true, roofStripe: '#f8fafc', stripe: '#dc2626', siren: 'police', vmax: 23.0, acc: 21.0, brake: 29, turn: 3.2, grip: 10.4, mass: 1.28, hp: 180, driveBy: true, narrowAccess: false, colors: ['#101e36'], eng: { wave: 'sawtooth', base: 51, harm: 102, mult: 8.7, cut: 760, vol: 0.046, gears: 5 }, rear: 'sedan', ramDmg: 1.35, cost: null },
    ambulanza: { id: 'ambulanza', n: 'Ambulanza Santo Spirito', cls: 'ambulanza', body: 'ambulance', minYear: 1974, w: 1.12, l: 2.30, h: 1.14, roofH: 0.0, wheelR: 0.155, stripe: '#dc2626', siren: 'ambulance', vmax: 19.6, acc: 16.5, brake: 24, turn: 2.5, grip: 10.4, mass: 1.90, hp: 210, driveBy: true, narrowAccess: false, colors: ['#f8fafc'], eng: { wave: 'sawtooth', base: 33, harm: 66, mult: 5.8, cut: 400, vol: 0.043, gears: 4 }, rear: 'van', ramDmg: 1.7, cost: null },
    vespa: { id: 'vespa', n: 'Piaggio Vespa PX 125', cls: 'moto', body: 'moto', minYear: 1977, w: 0.44, l: 1.06, h: 0.56, roofH: 0.0, wheelR: 0.11, vmax: 16.2, acc: 18.0, brake: 24, turn: 4.35, grip: 13.5, mass: 0.25, hp: 60, driveBy: true, narrowAccess: true, siren: null, colors: ['#1d4ed8', '#f4f1ea', '#dc2626', '#16a34a', '#e5e7eb'], eng: { wave: 'square', base: 72, harm: 144, mult: 9.0, cut: 950, vol: 0.028, gears: 4 }, rear: 'moto', ramDmg: 0.25, cost: 950000 }
  };
MODELS.spider={id:'spider',n:'Alfa Romeo Spider',cls:'sportiva',body:'roadster',minYear:1966,w:0.9,l:1.8,h:0.5,roofH:0,wheelR:0.14,scudetto:true,spoilerLip:true,
 vmax:20.5,acc:18.5,brake:25,turn:3.45,grip:10.4,mass:0.95,hp:110,driveBy:true,narrowAccess:false,siren:null,colors:['#b3121e','#f4f1ea','#111111','#1d3557'],
 eng:{wave:'sawtooth',base:47,harm:94,mult:8.2,cut:760,vol:0.044,gears:5},rear:'sedan',ramDmg:0.9,cost:5500000};

/* la moto di Eriberto (68d_eriberto.js): fuori catalogo, ce n'è una sola */
MODELS.v7sport={id:'v7sport',n:'Moto Guzzi V7 Sport',cls:'moto',body:'moto',epoca:true,minYear:9999,fuori:true,w:.42,l:1.3,h:.6,roofH:0,wheelR:.165,vmax:24,acc:27,brake:30,turn:4.3,grip:14.5,mass:.34,hp:95,driveBy:true,narrowAccess:true,siren:null,colors:['#a4c639'],eng:{wave:'sawtooth',base:36,harm:54,mult:6.8,cut:620,vol:.046,gears:5},rear:'moto',ramDmg:.35,cost:null};
const spec=id=>MODELS[id]||MODELS.fiat127;
let YEAR=1982; // l'Atto II lo porta al 1984, il III al 1986: entrano i modelli nuovi
const ANNI=[0,1982,1984,1986,1988,1991];// anno di ogni atto
/* fuori catalogo: non si colleziona e non gira nel traffico (il trattorino dell'aeroporto) */
MODELS.trattorino={id:'trattorino',n:'Trattorino dei bagagli',cls:'furgone',body:'tug',minYear:9999,fuori:true,w:.74,l:1.24,h:.5,roofH:0,wheelR:.13,vmax:11.8,acc:12,brake:22,turn:4,grip:12.5,mass:.9,hp:200,driveBy:false,narrowAccess:false,siren:null,colors:['#e9b824'],eng:{wave:'triangle',base:30,harm:60,mult:5.2,cut:330,vol:.045,gears:3},rear:'van',ramDmg:.5,cost:null};
/* la betoniera di gennaio 1988 e il taxi nero di Londra: anche loro fuori catalogo */
MODELS.betoniera={id:'betoniera',n:'Betoniera, otto metri cubi',cls:'furgone',body:'mixer',minYear:9999,fuori:true,w:1.12,l:2.7,h:1.2,roofH:0,wheelR:.18,vmax:13.2,acc:9.4,brake:17,turn:2.2,grip:9.5,mass:3.2,hp:420,driveBy:false,narrowAccess:false,siren:null,colors:['#e9b824'],eng:{wave:'sawtooth',base:24,harm:48,mult:4.2,cut:270,vol:.055,gears:4},rear:'van',ramDmg:2.6,cost:null};
MODELS.busrosso={id:'busrosso',n:'Autobus a due piani',cls:'furgone',body:'bus2',minYear:9999,fuori:true,w:1.14,l:3.0,h:1.95,roofH:0,wheelR:.17,vmax:11.5,acc:7.5,brake:16,turn:2.2,grip:9.5,mass:3.4,hp:480,driveBy:false,narrowAccess:false,siren:null,colors:['#c8161d','#b8141b'],eng:{wave:'sawtooth',base:23,harm:46,mult:4,cut:260,vol:.05,gears:4},rear:'van',ramDmg:2.6,cost:null};
MODELS.taxi=Object.assign({},MODELS.mercedes,{id:'taxi',n:'Taxi di Londra',minYear:9999,fuori:true,taxi:true,colors:['#101114','#101114','#1a1420'],vmax:19.6,turn:3.4,hp:190,l:2.0,w:.98,h:.72,cost:null});
const noUV=g=>{if(g.attributes.uv)g.deleteAttribute('uv');return g};
const mtx=(x,y,z,rx,ry,rz,sx,sy,sz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(sx||1,sy||sx||1,sz||sx||1));
function pod(w,l,r,h,bev,seg){const bv=Math.min(bev||0.02,h*0.45,w*0.3),ww=w-2*bv,ll=l-2*bv,rr=Math.min(r,ww/2-0.001,ll/2-0.001),s=new THREE.Shape();
 s.moveTo(-ww/2+rr,-ll/2);s.lineTo(ww/2-rr,-ll/2);s.quadraticCurveTo(ww/2,-ll/2,ww/2,-ll/2+rr);s.lineTo(ww/2,ll/2-rr);s.quadraticCurveTo(ww/2,ll/2,ww/2-rr,ll/2);s.lineTo(-ww/2+rr,ll/2);s.quadraticCurveTo(-ww/2,ll/2,-ww/2,ll/2-rr);s.lineTo(-ww/2,-ll/2+rr);s.quadraticCurveTo(-ww/2,-ll/2,-ww/2+rr,-ll/2);
 const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(0.001,h-2*bv),bevelEnabled:bv>0.002,bevelSize:bv,bevelThickness:bv,bevelSegments:seg||2,curveSegments:4});g.rotateX(-Math.PI/2);g.translate(0,bv,0);return noUV(g)}
const smooth=g=>{g.computeVertexNormals();return g};
function taper(g,h,kx,kz,zc){const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),t=clamp(y/h,0,1);p.setX(i,p.getX(i)*(1-kx*t));p.setZ(i,zc+(p.getZ(i)-zc)*(1-kz*t))}p.needsUpdate=true;return g}
function mergeC(parts,withColor){const list=[];for(const[g0,m,c]of parts){let g=g0.clone();if(m)g.applyMatrix4(m);if(g.index)g=g.toNonIndexed();if(!g.attributes.normal)g.computeVertexNormals();
  if(withColor&&!(c===null&&g.attributes.color)){const n=g.attributes.position.count,a=new Float32Array(n*3),cc=c||new THREE.Color(1,1,1);for(let i=0;i<n;i++){a[i*3]=cc.r;a[i*3+1]=cc.g;a[i*3+2]=cc.b}g.setAttribute('color',new THREE.BufferAttribute(a,3))}
  list.push(g)}const out=merge(list);if(!withColor)out.deleteAttribute('color');return out}

/* scarichi: posizioni dei terminali in frazioni di larghezza (negativo = lato guida) */
const EXH={fiat500:[.2],fiat127:[-.28],a112:[.2,.29],golfgti:[-.3,-.22],giulia:[-.28],alfetta:[-.28],fiat131:[.28],bmw320:[-.3],mercedes:[.3],alfa75:[-.31,-.22],spider:[-.28],
 ferrari308:[-.26,-.18,.18,.26],countach:[-.15,-.07,.07,.15],deltahf:[.3],pantera:[-.28],gazzella:[-.28]};
/* ruota sola, asse lungo X: gomma, cerchio e razze in un unico pezzo colorato ai vertici */
function wheelGeo(wr,tw,sport){const T=col('#151515'),R=col(sport?'#9aa0a6':'#c3c8cc'),D=col('#2a2c2f'),L=[],q=mtx(0,0,0,0,0,Math.PI/2);
 L.push([noUV(new THREE.CylinderGeometry(wr,wr,tw,18)),q,T],[noUV(new THREE.CylinderGeometry(wr*.62,wr*.62,tw+.008,14)),q,R],[noUV(new THREE.CylinderGeometry(wr*.16,wr*.16,tw+.02,8)),q,R]);
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2;L.push([noUV(new THREE.BoxGeometry(tw+.014,wr*.3,wr*.15)),mtx(0,Math.cos(a)*wr*.38,Math.sin(a)*wr*.38,a,0,0),D])}
 return mergeC(L,true)}
function buildGeo(id){let G=geoCache.get(id);if(G)return G;
 const s=spec(id),w=s.w,d=s.l,wr=s.wheelR,lift=wr*0.55,C=h=>col(h);
 const B=(bw,bh,bd,x,y,z,rx,ry,rz)=>[noUV(new THREE.BoxGeometry(bw,bh,bd)),mtx(x,y,z,rx||0,ry||0,rz||0)];
 const paint=[],glass=[],chrome=[],dark=[],head=[],tail=[],roof=[];let wheel=null,plate=null;const wpos=[];
 const dk=(part,col)=>{part.push(C(col));dark.push(part)};
 const wheels=(wx,zs,tw)=>{wheel=wheelGeo(wr,tw,s.cls==='sportiva');for(const sz of zs)for(const sx of(wx?[-1,1]:[0]))wpos.push([sx*wx,wr,sz])}; // ordine FL, FR, RL, RR
 /* coda: fascione scuro, incavo e luce della targa, terminali di scarico */
 const coda=(y,z,ye)=>{dk(B(w*.8,.05*w,.03,0,y-.085*w,z-.004),'#161616');dk(B(w*.38,.13*w,.02,0,y,z-.002),'#0c0c0c');dk(B(w*.3,.012,.022,0,y+.07*w,z+.004),'#c9c4b4');plate=[y,z+.0095,w*.33];
  for(const f of EXH[id]||[.28]){const r=(s.cls==='sportiva'?.03:.024);chrome.push([noUV(new THREE.CylinderGeometry(r,r,.24,10)),mtx(f*w,ye,z-.085,Math.PI/2,0,0)]);dk([noUV(new THREE.CylinderGeometry(r*.72,r*.72,.243,8)),mtx(f*w,ye,z-.085,Math.PI/2,0,0)],'#050505')}};
 const lampF=(x,y,z,r)=>head.push([noUV(new THREE.SphereGeometry(r,10,8)),mtx(x,y,z,0,0,0,1,1,0.55)]);
 const lampR=(x,y,z,bw,bh)=>tail.push(B(bw,bh,0.03,x,y,z));
 const b=s.body;
 if(b==='moto'&&s.epoca){ // bicilindrico trasversale, telaio rosso, serbatoio verde
  const O=(g,m,c)=>c?dk([noUV(g),m],c):chrome.push([noUV(g),m]),tubo=(r,h,x,y,z,rx,rz,c)=>O(new THREE.CylinderGeometry(r,r,h,9),mtx(x,y,z,rx||0,0,rz||0),c),R='#c4161c';
  wheels(0,[-d*.36,d*.33],.075);
  for(const sx of[-1,1]){tubo(.014,.62,sx*.075,wr+.06,.02,Math.PI/2,0,R);tubo(.014,.3,sx*.07,wr+.17,-d*.2,-.35,0,R);tubo(.014,.34,sx*.075,wr+.18,d*.2,.5,0,R);tubo(.014,.5,sx*.06,wr+.31,.04,Math.PI/2-.08,0,R);
   tubo(.02,.5,sx*.06,wr+.17,-d*.315,.34,0);tubo(.016,.24,sx*.085,wr+.14,d*.3,.3,0,'#1a1a1a');
   for(let i=0;i<4;i++)dk(B(.15-i*.012,.022,.15-i*.01,sx*(.115+i*.03),wr+.14+i*.035,-.06,0,0,-sx*.75),i%2?'#8d9297':'#c3c7ca');dk(B(.1,.05,.12,sx*.225,wr+.265,-.06,0,0,-sx*.75),'#a6abb0');
   tubo(.018,.26,sx*.15,wr+.03,-.16,.5,0);tubo(.026,.62,sx*.135,wr*.72,d*.24,Math.PI/2-.05,0);tubo(.017,.63,sx*.135,wr*.72,d*.24,Math.PI/2-.05,0,'#050505');
   {const g=smooth(pod(.035,.2,.015,.13,.012,2));g.translate(sx*.095,wr+.14,d*.13);paint.push([g,null])}tubo(.011,.17,sx*.13,wr+.42,-d*.24,0,Math.PI/2+sx*.25);dk(B(.07,.028,.03,sx*.2,wr+.405,-d*.225),'#151515')}
  dk(B(.15,.17,.3,0,wr+.02,-.03),'#7f858a');dk(B(.17,.1,.1,0,wr+.03,-.21),'#a6abb0');
  {const g=smooth(pod(.235,.46,.09,.17,.06,3));g.translate(0,wr+.32,-.1);paint.push([g,null])}dk(B(.02,.006,.4,0,wr+.492,-.1),R);
  dk(B(.19,.075,.36,0,wr+.36,.27),'#141414');dk(B(.19,.05,.09,0,wr+.41,.42),'#141414');
  for(const[z,l]of[[-d*.36,.3],[d*.35,.34]]){chrome.push(B(.085,.018,l*.6,0,wr*2+.025,z));chrome.push(B(.085,.018,l*.4,0,wr*2-.02,z+(z<0?1:1)*l*.44,.5))}
  lampF(0,wr+.36,-d*.36,.078);chrome.push([noUV(new THREE.CylinderGeometry(.08,.06,.09,12)),mtx(0,wr+.36,-d*.33,Math.PI/2,0,0)]);for(const sx of[-1,1])dk([noUV(new THREE.CylinderGeometry(.035,.035,.03,10)),mtx(sx*.042,wr+.45,-d*.285,.5,0,0)],'#101010');
  lampR(0,wr+.27,d*.47,.09,.05);dk(B(.13,.1,.012,0,wr+.17,d*.465),'#0c0c0c');plate=[wr+.17,d*.465+.008,.12];
 }else if(b==='moto'){
  wheels(0,[-d*0.34,d*0.33],0.08);
  paint.push(B(w*0.42,0.06,d*0.5,0,wr+0.03,0.02));
  paint.push(B(w*0.7,0.42,0.07,0,wr+0.25,-d*0.24,-0.18));
  {const g=smooth(pod(w*0.74,d*0.42,0.14,0.27,0.06,3));g.translate(0,wr+0.05,d*0.2);paint.push([g,null])}
  paint.push(B(w*0.22,0.1,d*0.2,0,wr+0.08,-d*0.36));
  paint.push(B(w*0.95,0.05,0.07,0,wr+0.53,-d*0.27));
  paint.push(B(0.05,0.26,0.05,0,wr+0.39,-d*0.27));
  dk(B(w*0.48,0.08,d*0.34,0,wr+0.35,d*0.13),'#1b1b1b');
  lampF(0,wr+0.54,-d*0.31,0.06);lampR(0,wr+0.29,d*0.43,0.1,0.06);
  dk(B(.13,.1,.012,0,wr+.17,d*.44),'#0c0c0c');plate=[wr+.17,d*.44+.008,.12];{const r=.022;chrome.push([noUV(new THREE.CylinderGeometry(r,r*.8,.3,8)),mtx(.09,wr*.75,d*.32,Math.PI/2,0,0)]);dk([noUV(new THREE.CylinderGeometry(r*.65,r*.65,.305,8)),mtx(.09,wr*.75,d*.32,Math.PI/2,0,0)],'#050505')}
 }else if(b==='tug'){
  wheels(w*.42,[-d*.3,d*.3],.14);paint.push(B(w*.86,.24,d*.52,0,wr+.17,-d*.2));paint.push(B(w*.96,.1,d*.96,0,wr+.06,0));paint.push(B(w*.7,.05,d*.2,0,wr+.31,-d*.26));
  dk(B(w*.62,.09,.26,0,wr+.17,d*.2),'#1b1b1b');dk(B(w*.62,.26,.06,0,wr+.3,d*.33),'#1b1b1b');dk(B(.03,.2,.03,0,wr+.34,-d*.02,-.5),'#222');chrome.push([noUV(new THREE.TorusGeometry(.1,.014,5,14)),mtx(0,wr+.43,d*.02,1.1,0,0)]);
  for(const sx of[-1,1])dk(B(w*.3,.02,.05,sx*w*.24,wr+.12,d*.485),sx<0?'#111':'#e9b824');lampF(-w*.28,wr+.2,-d*.47,.05);lampF(w*.28,wr+.2,-d*.47,.05);lampR(-w*.34,wr+.09,d*.49,.08,.05);lampR(w*.34,wr+.09,d*.49,.08,.05);coda(wr+.09,d*.485,wr*.8);
 }else if(b==='mixer'){ // betoniera: cabina, telaio, tamburo inclinato a fasce, scivolo
  wheels(w*.43,[-d*.36,d*.22,d*.38],.15);dk(B(w*.7,.12,d*.96,0,wr+.06,0),'#2b2e31');{const g=smooth(pod(w*.96,d*.24,.08,.66,.04,3));g.translate(0,wr+.06,-d*.37);paint.push([g,null])}
  glass.push(B(w*.82,.24,.03,0,wr+.5,-d*.49));for(const sx of[-1,1]){glass.push(B(.02,.22,d*.13,sx*w*.482,wr+.5,-d*.38));head.push(B(.14,.08,.03,sx*w*.32,wr+.2,-d*.492));lampR(sx*w*.34,wr+.08,d*.485,.1,.06);dk(B(.05,.05,d*.6,sx*w*.44,wr+.16,d*.14),'#3a3f44')}
  {const T=(r0,r1,h,y,z,c)=>dk([noUV(new THREE.CylinderGeometry(r0,r1,h,18)),mtx(0,y,z,Math.PI/2+.17,0,0)],c),y=wr+.62;T(.44,.3,.34,y-.1,-d*.17,'#d9d6cc');T(.47,.44,.26,y-.04,-d*.05,'#c8372d');T(.47,.47,.36,y+.02,d*.09,'#e8e4d8');T(.4,.47,.26,y+.08,d*.23,'#c8372d');T(.2,.4,.4,y+.14,d*.38,'#d9d6cc')}
  dk(B(w*.5,.5,.06,0,wr+.36,-d*.24),'#3a3f44');dk(B(.3,.05,.4,0,wr+.42,d*.5,.55),'#8d9398');dk(B(w*.6,.36,.06,0,wr+.3,d*.42),'#3a3f44');coda(wr+.02,d*.485,wr*.8);
 }else if(b==='bus2'){ // autobus londinese: due piani, due file di finestrini, tetto chiaro, tabella illuminata
  const hv=s.h;wheels(w*.42,[-d*.33,d*.28],.14*w);{const g=smooth(pod(w*.98,d*.98,.14,hv*.95,.07,3));g.translate(0,lift,0);paint.push([g,null])}{const g=smooth(pod(w*.9,d*.93,.14,.06,.03,3));g.translate(0,lift+hv*.95,0);paint.push([g,null])}
  for(const y of[.4,.79]){glass.push(B(w*.84,hv*.17,.03,0,lift+hv*y,-d*.488));glass.push(B(w*.7,hv*.15,.03,0,lift+hv*y,d*.488));for(const sx of[-1,1])for(let i=0;i<5;i++)glass.push(B(.02,hv*.15,d*.145,sx*w*.488,lift+hv*y,-d*.35+i*d*.17))}
  for(const y of[.56,.6])for(const sx of[-1,1])dk(B(.014,.018,d*.94,sx*w*.489,lift+hv*y,0),'#efe6c8');dk(B(w*.94,.018,.014,0,lift+hv*.58,-d*.49),'#efe6c8');head.push(B(w*.5,.1,.03,0,lift+hv*.63,-d*.489));dk(B(w*.36,.035,.034,0,lift+hv*.63,-d*.49),'#15171a');dk(B(w*.86,lift,d*.8,0,lift*.55,0),'#1c1c1c');dk(B(w*.3,hv*.3,.03,-w*.28,lift+hv*.2,d*.489),'#22262b');
  for(const sx of[-1,1]){head.push(B(.13,.09,.03,sx*w*.34,lift+hv*.12,-d*.492));lampR(sx*w*.38,lift+hv*.1,d*.492,.1,.1)}coda(lift+hv*.07,d*.5,lift*.82);
 }else if(b==='van'||b==='armored'||b==='ambulance'){
  const hv=s.h;
  wheels(w*0.44,[-d*0.31,d*0.3],0.13*w);
  {const g=smooth(pod(w*0.98,d*0.98,0.1*w,hv*0.9,0.045*w,3));g.translate(0,lift,0);paint.push([g,null])}
  glass.push(B(w*0.86,hv*0.3,0.03,0,lift+hv*0.64,-d*0.492));
  for(const sx of[-1,1])glass.push(B(0.02,hv*0.26,d*0.17,sx*w*0.492,lift+hv*0.65,-d*0.37));
  dk(B(w*0.9,lift*1.1,d*0.82,0,lift*0.55,0),'#1c1c1c');
  for(const sz of[-1,1])dk(B(w*1.0,0.09,0.07,0,lift+0.07,sz*d*0.49),b==='armored'&&sz<0?'#111111':'#2a2a2a');
  for(const sx of[-1,1]){head.push(B(0.15,0.09,0.03,sx*w*0.32,lift+hv*0.24,-d*0.493));lampR(sx*w*0.4,lift+hv*0.25,d*0.493,0.1,0.17)}
  dk(B(w*0.5,0.08,0.02,0,lift+hv*0.12,-d*0.494),'#121212');
  coda(lift+hv*.13,d*.505,lift*.82);
  if(b==='van'){for(const sx of[-1,1])dk(B(0.012,hv*0.62,0.012,sx*w*0.493,lift+hv*0.45,-d*0.04),'#2b2b2b')}
  if(b==='armored'){dk(B(w*1.01,0.09,d*0.7,0,lift+hv*0.46,d*0.1),s.stripe||'#f59e0b');
   for(const sx of[-1,1])dk(B(0.012,0.05,d*0.24,sx*w*0.494,lift+hv*0.7,d*0.12),'#0b0b0b');
   for(const xx of[-0.36,-0.12,0.12,0.36])dk(B(0.04,0.22,0.05,xx*w,lift+0.2,-d*0.53),'#111111');
   dk(B(w*0.92,0.04,0.05,0,lift+0.3,-d*0.53),'#111111')}
  if(b==='ambulance'){dk(B(w*1.01,0.08,d*0.97,0,lift+hv*0.42,0),'#dc2626');
   dk(B(0.42,0.02,0.12,0,lift+hv*0.9+0.005,d*0.1),'#dc2626');dk(B(0.12,0.02,0.42,0,lift+hv*0.9+0.005,d*0.1),'#dc2626')}
 }else if(b==='roadster'){
  const hb=s.h*0.62;wheels(w*0.43,[-d*0.31,d*0.31],0.12*w);
  {const g=smooth(pod(w*0.98,d*0.98,0.32*w,hb,0.08*w,4));g.translate(0,lift,0);paint.push([g,null])}
  glass.push(B(w*0.8,0.16,0.03,0,lift+hb+0.07,-d*0.12,-0.55));
  dk(B(w*0.74,0.03,d*0.3,0,lift+hb-0.005,d*0.05),'#2a1d16');for(const sx of[-1,1])dk(B(w*0.3,0.14,0.12,sx*w*0.18,lift+hb+0.04,d*0.12),'#3a2a1f');
  dk(B(w*0.78,0.07,d*0.12,0,lift+hb+0.02,d*0.27),'#141414');dk(B(w*0.86,lift*1.1,d*0.8,0,lift*0.55,0),'#1c1c1c');
  for(const sz of[-1,1])chrome.push([smooth(pod(w*0.94,0.05*w,0.02*w,0.06*w,0.02*w,2)),mtx(0,lift+hb*0.22,sz*d*0.49)]);coda(lift+hb*.5,d*.4955,lift*.86);
  lampF(-w*0.3,lift+hb*0.62,-d*0.486,0.075*w);lampF(w*0.3,lift+hb*0.62,-d*0.486,0.075*w);for(const sx of[-1,1])lampR(sx*w*0.33,lift+hb*0.62,d*0.489,0.12*w,0.07*w);
  if(s.scudetto)chrome.push(B(0.075*w,0.075*w,0.025,0,lift+hb*0.47,-d*0.5,0,0,Math.PI/4));if(s.spoilerLip)dk(B(w*0.9,0.04,0.06,0,lift+hb+0.01,d*0.47),'#141414');
 }else{
  const TY={micro:{k:0.5,r:0.42,bev:0.11,cab:[0.82,0.5,0.07],tk:[0.18,0.2]},hatch:{k:0.52,r:0.3,bev:0.09,cab:[0.84,0.55,0.15],tk:[0.12,0.1]},
   sedan:{k:0.52,r:0.24,bev:0.08,cab:[0.8,0.42,0.03],tk:[0.15,0.25]},police:{k:0.52,r:0.24,bev:0.08,cab:[0.8,0.42,0.03],tk:[0.15,0.25]},
   wedge:{k:0.6,r:0.3,bev:0.07,cab:[0.7,0.34,-0.01],tk:[0.24,0.38]}}[b]||{k:0.52,r:0.24,bev:0.08,cab:[0.8,0.42,0.03],tk:[0.15,0.25]};
  const hb=s.h*TY.k,hc=s.roofH*(b==='wedge'?0.78:0.66);
  wheels(w*0.43,[-d*0.31,d*0.31],0.12*w);
  {const g=smooth(pod(w*0.98,d*0.98,TY.r*w,hb,TY.bev*w,4));g.translate(0,lift,0);paint.push([g,null])}
  const cw=TY.cab[0]*w,cl=TY.cab[1]*d,cz=TY.cab[2]*d;
  {const g=smooth(taper(pod(cw,cl,TY.r*w*0.6,hc,0.035*w,2),hc,TY.tk[0],TY.tk[1],0));g.translate(0,lift+hb-0.01,cz);glass.push([g,null])}
  {const rw=cw*(1-TY.tk[0])*0.94,rl=cl*(1-TY.tk[1])*0.9,g=smooth(pod(rw,rl,TY.r*w*0.45,0.03*w,0.012*w,2));g.translate(0,lift+hb+hc-0.025*w,cz);
   if(s.roofCanvas)dark.push([g,null,C('#2a2520')]);else if(s.roofStripe)roof.push([g,null]);else paint.push([g,null])}
  dk(B(w*0.86,lift*1.1,d*0.8,0,lift*0.55,0),'#1c1c1c');
  const bump=s.chromeBump?chrome:null;
  for(const sz of[-1,1]){const p=[smooth(pod(w*0.94,0.05*w,0.02*w,0.06*w,0.02*w,2)),mtx(0,lift+hb*0.22,sz*d*0.49)];if(bump)bump.push(p);else dk(p,'#1d1d1d')}
  const ly=lift+hb*(b==='wedge'?0.55:0.62),fz=-d*0.486;
  if(b==='wedge'){for(const sx of[-1,1])head.push(B(0.16*w,0.035,0.05,sx*w*0.32,lift+hb*0.86,-d*0.42))}
  else if(s.quadHead){for(const sx of[-1,1])for(const xx of[0.36,0.21])lampF(sx*w*xx,ly,fz,0.055*w)}
  else lampF(-w*0.3,ly,fz,0.075*w),lampF(w*0.3,ly,fz,0.075*w);
  if(s.quadTail){for(const sx of[-1,1])for(const xx of[0.36,0.22])tail.push([noUV(new THREE.CylinderGeometry(0.045,0.045,0.03,10)),mtx(sx*w*xx,ly,d*0.49,Math.PI/2,0,0)])}
  else for(const sx of[-1,1])lampR(sx*w*0.33,ly,d*0.489,0.12*w,0.07*w);
  coda(lift+hb*.52,d*.4955,lift*.86);
  dk(B(w*0.34,0.06*w,0.012,0,lift+hb*0.45,-d*0.497),'#0e0e0e');
  if(s.heavyGrille)chrome.push(B(w*0.42,0.13*w,0.02,0,lift+hb*0.5,-d*0.495));
  if(s.scudetto)chrome.push(B(0.075*w,0.075*w,0.025,0,lift+hb*0.47,-d*0.5,0,0,Math.PI/4));
  if(s.kidney)for(const sx of[-1,1])chrome.push(B(0.07*w,0.1*w,0.025,sx*0.05*w,lift+hb*0.5,-d*0.5));
  if(s.grilleRed)dk(B(w*0.34,0.012,0.014,0,lift+hb*0.6,-d*0.499),'#c1121f');
  if(s.stripe&&b!=='police')dk(B(w*1.004,0.04,d*0.86,0,lift+hb*0.42,0),s.stripe);
  if(b==='police'){dk(B(w*1.004,0.07,d*0.9,0,lift+hb*0.5,0),s.stripe||'#f8fafc')}
  if(s.hoodBlack)dk(B(w*0.66,0.008,d*0.2,0,lift+hb+0.002,-d*0.34),'#121212');
  if(s.hoodVents)for(const sx of[-1,1])dk(B(w*0.14,0.01,d*0.09,sx*w*0.2,lift+hb+0.004,-d*0.3),'#0f0f0f');
  if(s.sideClad)for(const sx of[-1,1])dk(B(0.012,0.05,d*0.66,sx*w*0.493,lift+hb*0.25,0),'#141414');
  if(s.spoilerLip)dk(B(w*0.9,0.03,0.05,0,lift+0.02,-d*0.49),'#141414');
  if(s.flaredArch)for(const sx of[-1,1])for(const sz of[-1,1])paint.push(B(0.05*w,wr*1.1,wr*2.5,sx*w*0.49,lift+wr*0.55,sz*d*0.31));
  if(s.strakes)for(const sx of[-1,1])for(let i=0;i<5;i++)dk(B(0.012,0.018,d*0.26,sx*w*0.493,lift+hb*(0.35+i*0.1),d*0.02),'#121212');
  if(s.louvers)for(let i=0;i<5;i++)dk(B(w*0.62,0.012,0.03,0,lift+hb+0.008,d*(0.18+i*0.055)),'#101010');
  if(s.rearWing){const yy=b==='wedge'?lift+hb+0.17:lift+hb+hc*0.92,zz=b==='wedge'?d*0.43:cz+cl*0.42;
   paint.push(B(w*(b==='wedge'?1.04:0.84),0.035,0.17,0,yy,zz));if(b==='wedge')for(const sx of[-1,1])paint.push(B(0.04,0.17,0.06,sx*w*0.3,yy-0.09,zz))}
 }
 const M=(a,c)=>a.length?mergeC(a,c):null;
 G={paint:M(paint),glass:M(glass),chrome:M(chrome),dark:M(dark,true),darkW:mergeC(dark.concat(wpos.map(([x,y,z])=>[wheel,mtx(x,y,z),null])),true),wheel,wpos,plate,head:M(head),tail:M(tail),roof:M(roof)};
 geoCache.set(id,G);return G}


/* materiali e istanza di un'auto */
/* materiali dell'HD di atto3: vernice con trasparente, vetri, cromature, fari che si accendono la sera */
/* tre famiglie di vernice: metallizzata, normale, pastello. Condivise per colore. Da lontano, o con la grafica Media, versione leggera senza trasparente */
const METALL=new Set(['alfetta','bmw320','mercedes','alfa75','ferrari308','countach','deltahf']),PASTEL=new Set(['fiat500','fiat127','fiat238']);
const VERN={met:{roughness:.24,metalness:.45,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.4},nor:{roughness:.34,metalness:.12,clearcoat:.8,clearcoatRoughness:.08,envMapIntensity:1.1},pas:{roughness:.52,metalness:0,clearcoat:.3,clearcoatRoughness:.3,envMapIntensity:.8}};
const PAINT={};const paintMat=(c,id,lite)=>{const f=METALL.has(id)?'met':PASTEL.has(id)?'pas':'nor',k=c+f+(lite?1:0);if(PAINT[k])return PAINT[k];const P=VERN[f];
 return PAINT[k]=lite?new THREE.MeshStandardMaterial({color:col(c),roughness:P.roughness*.85,metalness:P.metalness,envMapIntensity:P.envMapIntensity}):new THREE.MeshPhysicalMaterial(Object.assign({color:col(c)},P))};
/* targhe: un solo foglio condiviso. Fino al 1984 fondo nero con la provincia arancione, dal 1985 fondo bianco. I numeri partono da 900.000: Pescara non ci è mai arrivata, quindi non sono di nessuno */
const TARGHE={},TARGA_N=8;function targaMat(){const b=YEAR>=1985,k=b?'b':'n';if(TARGHE[k])return TARGHE[k];const c=canvas(256,512),g=c.getContext('2d');g.textBaseline='middle';
 for(let i=0;i<TARGA_N;i++){const y=i*64,pol=i===TARGA_N-1,n=String(900000+((i*7919+4127)%99999));g.fillStyle=b||pol?'#eceee6':'#0d0d0f';g.fillRect(0,y,256,64);g.strokeStyle=b||pol?'#22242a':'#8d8d86';g.lineWidth=3;g.strokeRect(3,y+3,250,58);g.font='bold 42px Arial,sans-serif';g.textAlign='left';
  if(pol){g.fillStyle='#b3121e';g.font='bold 25px Arial,sans-serif';g.fillText('POLIZIA',12,y+34);g.fillStyle='#17181c';g.font='bold 34px Arial,sans-serif';g.textAlign='right';g.fillText(n.slice(0,5),246,y+34)}
  else{g.fillStyle=b?'#17181c':'#ff9a2e';g.fillText('PE',12,y+34);g.fillStyle=b?'#17181c':'#f3f3ec';g.textAlign='right';g.fillText(n,246,y+34)}}
 const t=tex(c);return TARGHE[k]=new THREE.MeshStandardMaterial({map:t,roughness:.45,metalness:.1,emissive:new THREE.Color(1,1,1),emissiveMap:t,emissiveIntensity:.22})}
const TGEO=[];const targaGeo=i=>TGEO[i]||(TGEO[i]=(()=>{const g=new THREE.PlaneGeometry(1,.25),u=g.attributes.uv;for(let k=0;k<4;k++)u.setY(k,1-(i+1-u.getY(k))/TARGA_N);return g})());
const WHEELM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.2});
const CM={glass:HDX.carMats.glass,chrome:HDX.carMats.chrome,dark:HDX.carMats.dark,head:HDX.carMats.head,tail:HDX.carMats.tail,
 roof:new THREE.MeshStandardMaterial({color:col('#f4f6f8'),roughness:0.4,metalness:0.2}),
 /* stop accesi: un materiale solo per tutte le auto, si scambia con quello di posizione. Niente copie per auto */
 stop:new THREE.MeshStandardMaterial({color:col('#c01008'),emissive:col('#ff0a04'),emissiveIntensity:2.2,roughness:.3})};
const BURN=new THREE.MeshStandardMaterial({color:col('#1a1613'),roughness:0.95});
const decalCache={};const decalMat=(txt,fg)=>decalCache[txt]||(decalCache[txt]=(()=>{const c=canvas(512,96),g=c.getContext('2d');g.font='bold 64px Bungee, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=8;g.strokeStyle='rgba(0,0,0,.35)';g.strokeText(txt,256,52);g.fillStyle=fg;g.fillText(txt,256,52);return new THREE.MeshStandardMaterial({map:tex(c),transparent:true,depthWrite:false,roughness:0.5})})());
const flagMat=(()=>{const c=canvas(48,32),g=c.getContext('2d');g.fillStyle='#009246';g.fillRect(0,0,16,32);g.fillStyle='#f1f2f1';g.fillRect(16,0,16,32);g.fillStyle='#ce2b37';g.fillRect(32,0,16,32);return new THREE.MeshStandardMaterial({map:tex(c),side:THREE.DoubleSide,roughness:0.8})})();
function makeCar(id,colr){const s=spec(id),G0=buildGeo(id),g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const add=(geo,mat,cast)=>{if(!geo)return null;const m=new THREE.Mesh(geo,mat);m.castShadow=!!cast;m.receiveShadow=true;body.add(m);return m};
 const ms={paint:add(G0.paint,paintMat(colr,id,true),1),glass:add(G0.glass,CM.glass,1),chrome:add(G0.chrome,CM.chrome,0),dark:add(G0.darkW,CM.dark,1),head:add(G0.head,CM.head,0),tail:add(G0.tail,CM.tail,0),roof:add(G0.roof,CM.roof,1)};
 let beam=null;if(s.body!=='moto'){beam=new THREE.Mesh(HDX.planeGeo,HDX.beamMat);beam.scale.set(s.w*1.9,1,s.l*2.1);beam.position.set(0,0.075,-s.l*0.5-s.l*1.05);beam.renderOrder=2;g.add(beam)}
 const blob=new THREE.Mesh(HDX.planeGeo,HDX.blobMat);blob.scale.set(s.w*1.25,1,s.l*1.15);blob.position.y=0.065;blob.renderOrder=1;g.add(blob);
 const wr=s.wheelR,lift=wr*0.55,sir=[];
 if(s.siren){const van=['van','armored','ambulance'].includes(s.body),top=van?lift+s.h*0.9+0.02:lift+s.h*0.52+s.roofH*0.66+0.02,zz=van?-s.l*0.3:0.02;
  if(s.siren==='amber'){const mt=new THREE.MeshStandardMaterial({color:col('#f59e0b'),emissive:col('#f59e0b'),emissiveIntensity:0});const x=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.08,0.12,10),mt);x.position.set(0,top+0.06,zz);body.add(x);sir.push({mt,ph:0})}
  else{const base=new THREE.Mesh(new THREE.BoxGeometry(s.w*0.62,0.04,0.12),CM.chrome);base.position.set(0,top,zz);body.add(base);
   for(const[c,xx,ph]of[['#ff2d55',-0.17,0],['#29b6f6',0.17,1]]){const mt=new THREE.MeshStandardMaterial({color:col(c),emissive:col(c),emissiveIntensity:0});const x=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.1,0.13),mt);x.position.set(xx*s.w,top+0.06,zz);body.add(x);sir.push({mt,ph})}}}
 const TXT={pantera:['POLIZIA','#ffffff'],gazzella:['CARABINIERI','#ffffff'],ambulanza:['AMBULANZA','#c81e1e'],portavalori:['VALORI','#f5b50b']}[id];
 if(TXT){const mt=decalMat(TXT[0],TXT[1]),hy=s.body==='police'?lift+s.h*0.3:lift+s.h*0.55;for(const sx of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(s.l*0.62,s.l*0.19),mt);p.position.set(sx*(s.w*0.5+0.006),hy,0.04*s.l);p.rotation.y=sx*Math.PI/2;body.add(p)}}
 if(s.taxi){const q=new THREE.Mesh(new THREE.BoxGeometry(.3,.09,.1),new THREE.MeshStandardMaterial({color:col('#f1b63a'),emissive:col('#f1a02a'),emissiveIntensity:1.1}));q.position.set(0,lift+s.h*.52+s.roofH*.66+.05,-.12);body.add(q)}
 let rider=null;if(s.body==='moto'){rider=makePerson({shirt:'#3b2f2a',pants:'#24324a',helmet:true});rider.g.position.set(0,s.epoca?wr+.09:wr+0.05,s.epoca?s.l*.13:s.l*0.05);rider.g.scale.setScalar(0.92);rider.sit=true;body.add(rider.g);rider.g.visible=false}
 g.userData={id,col:colr,ms,sir,beam,rider,body,wheels:null,plate:null,near:null,spin:0,sterzo:0,stop:false,stopT:0};carDetail(g,true);return g}
/* dettaglio: vicino ha ruote vere che girano, targa e vernice con trasparente; lontano le ruote sono fuse nel resto e non costano nessun disegno in più */
function carDetail(g,near){const u=g.userData,q=HDX.q!=='media';if(u.burnt||u.near===near&&u.hq===q)return;u.near=near;u.hq=q;const G0=buildGeo(u.id);
 if(near&&!u.wheels){u.wheels=G0.wpos.map(([x,y,z])=>{const m=new THREE.Mesh(G0.wheel,WHEELM);m.position.set(x,y,z);m.rotation.order='YXZ';m.receiveShadow=true;m.userData.hdSeen=1;m.userData.front=z<0;g.add(m);return m});
  const n=u.id==='pantera'||u.id==='gazzella'?TARGA_N-1:Math.floor(Math.random()*(TARGA_N-1)),p=new THREE.Mesh(targaGeo(n),targaMat());p.userData.hdSeen=1;p.position.set(0,G0.plate[0],G0.plate[1]);p.scale.setScalar(G0.plate[2]);u.body.add(p);u.plate=p}
 if(u.wheels){for(const w of u.wheels)w.visible=near;u.plate.visible=near}
 u.ms.dark.geometry=near?G0.dark:G0.darkW;u.ms.paint.material=paintMat(u.col,u.id,!(near&&q))}
/* riverniciare: tiene la famiglia di vernice e il livello di dettaglio */
function setCarPaint(g,c){const u=g.userData;u.col=c;if(!u.burnt)u.ms.paint.material=paintMat(c,u.id,!(u.near&&HDX.q!=='media'))}
/* ruote: speed in unità al secondo della scena divise per la scala dell'auto, steer da -1 (destra) a 1 (sinistra). Oltre una certa velocità il giro è limitato, sennò sembrano andare all'indietro */
function updateCarWheels(g,speed,steer,dt){const u=g.userData;if(!u.wheels||!u.near)return;u.spin=(u.spin-clamp(speed/spec(u.id).wheelR,-26,26)*dt)%6.28318530718;u.sterzo+=(clamp(steer||0,-1,1)*.38-u.sterzo)*Math.min(1,dt*10);
 for(const w of u.wheels){w.rotation.x=u.spin;if(w.userData.front)w.rotation.y=u.sterzo}}
/* stop: accesi in frenata e per un attimo dopo un urto (carHit) */
function carHit(g){g.userData.stopT=.35}
function setCarBrake(g,on,dt){const u=g.userData,t=u.ms.tail;if(!t||u.burnt)return;if(u.stopT>0){u.stopT-=dt;on=true}if(u.stop===on)return;u.stop=on;t.material=on?CM.stop:CM.tail}
function burnCar(g){const u=g.userData;if(u.burnt)return;u.burnt=true;for(const k of['paint','roof','chrome','glass'])if(u.ms[k])u.ms[k].material=BURN;for(const k of['head','tail'])if(u.ms[k])u.ms[k].visible=false;for(const q of u.sir)q.mt.emissiveIntensity=0;if(u.wheels)for(const w of u.wheels)w.material=BURN;if(u.plate)u.plate.visible=false;if(u.beam)u.beam.visible=false;if(u.rider)u.rider.g.visible=false}
function addFlag(g){const u=g.userData;if(u.flag)return;const f=new THREE.Group(),p=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.6,5),CM.chrome);p.position.y=0.3;f.add(p);const fl=new THREE.Mesh(new THREE.PlaneGeometry(0.42,0.28),flagMat);fl.position.set(0.21,0.48,0);f.add(fl);
 const s=spec(u.id);f.position.set(s.w*0.38,s.h*0.6,s.l*0.18);u.body.add(f);u.flag=fl}

/* velocità massime vere, in km/h: le leggono il tachimetro in città e gli inseguimenti in 3D. In città vmax resta in caselle al secondo */
const KMH={fiat500:95,fiat127:140,a112:160,golfgti:182,giulia:175,alfetta:185,fiat131:160,bmw320:182,mercedes:200,alfa75:205,ferrari308:250,countach:290,deltahf:215,fiat238:105,portavalori:120,pantera:190,gazzella:195,ambulanza:130,vespa:97,v7sport:208,betoniera:85,taxi:125,busrosso:68,spider:190,trattorino:30};
const kmhDi=id=>KMH[id]||Math.round((MODELS[id]||{vmax:18}).vmax*9);
/* motori turbo: la spinta in più arriva con un attimo di ritardo */
const TURBO=new Set(['deltahf','alfa75']);
