/* ===================== FILMATI DELL'ATTO IV: il viadotto, il primo treno, Milano, Londra, la fine ===================== */
const YV=HDX.QUOTA;
function scOperai(C){for(const[x,z,a]of[[77.4,90.2,0],[76.8,92.4,1],[79.2,91.4,2]])cUomo(C,{shirt:'#e5803a',sleeve:'#e5803a',pants:'#3a4150',helmet:'#f1c232'},x,z,75,88+a);return()=>{}}
const FILM_VIADOTTO=[
 {da:[83.5,1.1,104],a:[83,1.5,101],guarda:[74,3.2,88],verso:[73,3.2,84],dur:5,ora:1035,vuota:true,voce:'Centoventi anni che un treno taglia Pescara in due. Domenica passa sopra, e sotto si cammina.'},
 {da:[81.9,1.15,94.6],a:[81.6,1.25,93.4],guarda:[76.6,.9,89],verso:[75.6,1.6,88],dur:5,ora:1040,cast:scOperai,vuota:true,voce:'Ogni pilastro sono quaranta metri cubi. Ogni metro cubo ha una fattura. Ogni fattura ha un nome.'},
 {da:[72.75,.9,124.3],a:[72.7,1.1,123.6],guarda:[72.8,1.6,112],verso:[72.7,1.8,110],dur:5,ora:1045,vuota:true,voce:'Il cemento è la cosa più pulita che c\'è. Ci entrano i soldi di Via Tavo, e dopo un mese non li trova neanche un martello.'},
 {da:[79.6,1.05,93.4],a:[79.1,.95,92.9],guarda:[76.6,.5,90],verso:[76.4,.4,89.8],dur:4.6,ora:1050,cast:scOperai,vuota:true,voce:'Manca un getto solo. Uno. E la betoniera non c\'è.'}];
for(const s of FILM_VIADOTTO){s.chi='IL SARACENO';s.fermo=true}
/* il treno vero, lassù: tre carrozze costruite per l'inquadratura */
function trenoAlto(C,z0,v,n){const L=[],mk=(i)=>{const g=new THREE.Group(),b=(w,h,l,y,z,c,e)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),new THREE.MeshStandardMaterial({color:col(c),roughness:.5,metalness:.2,emissive:col(e||'#000'),emissiveIntensity:e?.7:0}));m.position.set(0,y,z);m.castShadow=true;g.add(m)};b(1.2,.86,6.2,.72,0,i?'#5b6670':'#23457c');b(1.22,.24,5.6,.9,0,i?'#2a3238':'#d9d4c4',i?'#d8b878':null);b(1.0,.1,6,1.2,0,'#a9aeb0');b(1,.2,5.6,.2,0,'#1d1f22');if(!i){b(.9,.12,.06,.62,-3.12,'#fff3c8','#fff3c8')}scene.add(g);C.push(g);L.push(g)};for(let i=0;i<(n||6);i++)mk(i);return t=>{for(const[i,g]of L.entries()){g.position.set(72,YV,z0+i*6.5-v*t)}}}
function scFesta(C){const cl=['#c8372d','#f4f1ea','#1d6b43','#2e6ca8','#e0b04a','#6b4a4e'];for(let i=0;i<18;i++)cUomo(C,{shirt:cl[i%6],pants:'#2b2f38',hair:['#1a1a1a','#8a8a88','#5a4632'][i%3],dress:i%5===1},77+Math.floor(i/6)*.8,86.6+(i%6)*.95+(i>5?.4:0),73,88);return trenoAlto(C,118,8.5)}
const FILM_TRENO=[
 {da:[84.6,1.5,95.2],a:[84.2,1.7,94],guarda:[75.5,2.1,89],verso:[74.6,2.9,88.4],dur:5.2,ora:660,cast:scFesta,vuota:true,title:'PESCARA CENTRALE',sub:'31 gennaio 1988, il primo treno'},
 {da:[73.8,4.5,72],a:[74.1,4.7,71],guarda:[72,4,92],verso:[72,4,84],dur:4.6,ora:662,cast:C=>trenoAlto(C,112,9),vuota:true,voce:'La gente applaude un treno in ritardo di sei minuti. Non era mai successo.',chi:'IL SARACENO'},
 {da:[70.9,.95,124.9],a:[71.3,.82,125.4],guarda:[72,.72,127.3],verso:[72,.66,127.3],dur:4.8,ora:664,vuota:true,cast:C=>{const f=trenoAlto(C,146,7);if(S.flags.gett86==='comunita'&&S.flags.tonino88==='coperto')cUomo(C,TONIC,72.7,126.3,72.2,127.3);return f},voce:'Sotto, i pilastri. Quelli non li guarda nessuno.',chi:'IL SARACENO'}];
for(const s of FILM_TRENO)s.fermo=true;
const QF=HP+47;
function scNotaio(C){const v=cAuto(C,'mercedes','#1f2933',30.5,QF+9.7,-Math.PI/2);if(v.userData.beam)v.userData.beam.visible=true;return()=>{}}
const FILM_MILANO=[
 {da:[8,1.4,QF+10.6],a:[12,1.3,QF+10.6],guarda:[30,1.4,QF+10.6],verso:[34,1.4,QF+10.6],dur:4.4,ora:1505,vuota:true,title:'MILANO',sub:'Notte tra il 12 e il 13 marzo 1988'},
 {da:[24.7,1.05,QF+9.4],a:[24.8,1.3,QF+11.6],guarda:[25.8,1.7,QF+18],verso:[26,1.5,QF+19],dur:5,ora:1506,cast:scNotaio,vuota:true,voce:'In galleria c\'è un notaio che non fa domande. In cassaforte ha sessantacinque milioni in titoli. Sono nostri.'},
 {da:[20,1.1,QF+17.4],a:[18.6,1,QF+18],guarda:[16.6,.75,QF+20],verso:[16.5,.72,QF+20],dur:4.8,ora:1507,vuota:true,voce:'Il portone è quello scuro, con la targa d\'ottone. Prendi i titoli. Solo i titoli.'}];
for(const s of FILM_MILANO){s.chi='IL SARACENO';s.fermo=true}
const FILM_LONDRA=[
 {da:[112,1.7,QF+10.4],a:[108,1.6,QF+10.4],guarda:[90,1.2,QF+10.6],verso:[86,1.2,QF+10.6],dur:4.4,ora:1322,vuota:true,title:'LONDRA',sub:'Soho, giovedì 23 giugno 1988'},
 {da:[93.6,.9,QF+9.6],a:[93.9,1,QF+10],guarda:[94.6,.9,QF+15],verso:[94.6,1,QF+17],dur:4.8,ora:1323,vuota:true,voce:'Un locale con un uccello blu sulla porta. Chiedi del signor Whitcombe. Ti dà ottanta milioni, e una stretta di mano.'},
 {da:[96.6,1.2,QF+17.8],a:[96,1.1,QF+18],guarda:[94.5,1.3,QF+20],verso:[94.5,1.4,QF+20],dur:4.8,ora:1324,vuota:true,voce:'È l\'ultimo viaggio. Dopo questo siamo a posto. Tutti.'}];
for(const s of FILM_LONDRA){s.chi='IL SARACENO';s.fermo=true}
const FILM_FINE4=[
 {da:[24,2.4,236],a:[24,2,236.6],guarda:[36,2.6,232],verso:[46,6.5,232],dur:5.4,ora:1222,vuota:true,cast:C=>{const n=bimotore();scene.add(n);C.push(n);n.rotation.order='YXZ';return(t,dt)=>{const x=26+t*t*1.35+t*3;n.position.set(x,Math.max(0,(t-1.6))*1.5,PISTA.z);n.rotation.set(t>1.6?.13:0,-Math.PI/2,0);n.eliche(dt,1)}}},
 {da:[85,2.4,152],a:[84,2.8,150.6],guarda:[72,3.6,141],verso:[72,3.9,136],dur:5.4,ora:1236,vuota:true,cast:C=>trenoAlto(C,166,8)},
 {da:[70.6,.9,124.7],a:[71,.8,125.2],guarda:[72.1,.66,127],verso:[72.1,.64,127],dur:5.2,ora:1244,vuota:true,cast:C=>{cUomo(C,MADRE,72.8,126.2,72.1,127.3);if(S.flags.tonino88==='coperto')cUomo(C,com4()?TONIC:{shirt:'#6b7fa8',pants:'#3a3f4a',hair:'#2a1a10',skin:'#e2c3a4'},73.4,125.9,72.2,127.3);return()=>{}}}];
for(const s of FILM_FINE4)s.fermo=true;
