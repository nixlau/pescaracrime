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
/* lo studio del notaio: cassaforte aperta e cartella azzurra. Il foglio si legge davvero */
function foglioCartella(){const F=S.flags,c=HDX.canvas(768,560),g=c.getContext('2d');g.fillStyle='#f1ead6';g.fillRect(0,0,768,560);g.fillStyle='#22262e';g.textBaseline='middle';g.font='bold 44px Georgia,serif';g.fillText('PESCARA',36,46);g.font='bold 21px Arial,sans-serif';g.fillStyle='#7a2a22';g.fillText('SOCIETÀ',36,104);g.fillText('CHI RISPONDE',420,104);g.fillStyle='#22262e';g.fillRect(36,126,696,3);
 const firma=(x,y)=>{g.strokeStyle='#1d3f8a';g.lineWidth=4;g.beginPath();g.moveTo(x,y);for(let i=1;i<26;i++)g.lineTo(x+i*9,y+Math.sin(i*1.7)*(i%5?13:26));g.stroke()};
 [['Lavanderia Via Tavo','Domenico, detto Mimmo'],['Circolo Lungofiume',F.firma==='nando'?'Nando':0],['Adriatica Calcestruzzi','Antonio D\'Amico'],['Casa a Londra','nessuno']].forEach(([a,b],i)=>{const y=172+i*98;g.fillStyle='#22262e';g.font='bold 31px Georgia,serif';g.fillText(a,36,y);if(b){g.font='italic 33px Georgia,serif';g.fillStyle=i===3?'#a3271d':'#1d3f8a';g.fillText(b,420,y)}else firma(424,y);g.fillStyle='#0003';g.fillRect(36,y+48,696,2)});return HDX.texture(c,{repeat:false})}
function setStudio(C){const b=pezzi(C);b(7.4,.04,6.4,0,1.94,0,'#2a2018','soffitto');b(7.2,.1,6.2,0,-.05,0,'#4a2f1c','lucido');b(3.2,.012,2.4,0,.006,-.4,'#6b2430');b(7.2,1.95,.1,0,.97,-3,'#33443a');for(const s of[-1,1])b(.1,1.95,6.2,s*3.6,.97,0,'#33443a');b(7.2,.5,.13,0,.25,-2.96,'#3b2417');
 for(let k=0;k<2;k++){const x=k?-2.6:-1.3;b(1.15,1.7,.3,x,.85,-2.8,'#3b2417');for(let r=0;r<4;r++)for(let i=0;i<8;i++)b(.1,.27+(i*7+r)%3*.02,.2,x-.44+i*.125,.24+r*.4,-2.72,['#6b2430','#27486a','#2f5a45','#8a6a3a'][(i+r)%4])}
 b(1.1,1.15,.1,1.9,.72,-2.94,'#15181b','ferro');b(.94,.98,.02,1.9,.72,-2.88,'#050607');b(.08,1.1,.9,2.48,.72,-2.5,'#5b6368','ferro');b(.05,.24,.24,2.41,.76,-2.42,'#d9b24a','ferro');for(let i=0;i<3;i++){b(.24,.16,.2,1.62+i*.28,.42,-2.8,'#e9dfc0');b(.05,.165,.205,1.62+i*.28,.42,-2.8,'#a3271d')}b(.9,.03,.24,1.9,.68,-2.82,'#8c9196','ferro');b(.5,.05,.26,1.9,.73,-2.8,'#2e6ca8');
 b(2.1,.08,1.1,0,.56,-.6,'#5a3418','lucido');for(const s of[-1,1])b(.5,.54,.95,s*.75,.27,-.6,'#472813');b(.09,.02,.2,-.8,.61,-.75,'#d9b24a','ferro');b(.03,.32,.03,-.8,.76,-.85,'#d9b24a','ferro');b(.4,.1,.17,-.8,.95,-.8,'#1f6b48');b(.34,.02,.13,-.8,.895,-.8,'#ffe9b0','luce');b(.9,.9,.03,3.2,1.2,-2.93,'#8fa3ad');return b}
function scCassaforte(C){setStudio(C);attore(C,{shirt:'#c98a2e',pants:'#26344f',hair:'#141414',skin:'#d9a57c'},1.35,-1.75,1.9,-3);return()=>{}}
function scCartella(C){const b=setStudio(C);b(.86,.02,.64,.1,.612,-.6,'#2e6ca8');const m=new THREE.Mesh(new THREE.PlaneGeometry(.78,.57),new THREE.MeshStandardMaterial({map:foglioCartella(),roughness:.9}));m.rotation.x=-Math.PI/2;m.position.set(SET3.x+.1,SET3.y+.626,SET3.z-.6);m.receiveShadow=true;scene.add(m);C.push(m);return()=>{}}
const filmCartella=()=>{const f=S.flags.firma,L=[
 {da:[34.4,31.35,244.4],a:[35.2,31.2,243.4],guarda:[37.4,30.7,239.4],verso:[37.8,30.7,239.2],dur:5.8,ora:1080,tempo:null,vuota:true,cast:scCassaforte,voce:'I titoli ci sono: sessantacinque milioni. Accanto c\'è una cartella azzurra, e di quella il Saraceno non ti aveva parlato.'},
 {da:[36.1,31.22,241.86],a:[36.1,31.16,241.82],guarda:[36.1,30.62,241.42],verso:[36.1,30.62,241.41],dur:7.6,ora:1080,tempo:null,vuota:true,cast:scCartella,voce:'È l\'elenco delle sue società. Per ognuna c\'è chi va in galera se va male. Al Circolo rispondi '+(f==='nando'?'... no: risponde Nando.':f==='tu'?'tu: la firma è la tua.':'tu: la firma non è tua, ma è fatta bene.')},
 {da:[84.6,1.5,95.2],a:[84.2,1.7,94],guarda:[75.5,2.1,89],verso:[74.6,2.9,88.4],dur:5.6,ora:1040,tempo:null,vuota:true,cast:C=>trenoAlto(C,118,8.5),voce:'Il cemento del viadotto risulta di Tonino. Il Saraceno non ha firmato niente, da nessuna parte.'},
 {da:[101.9,1.05,149],a:[101.7,.95,148.6],guarda:[103.2,.5,140],verso:[103.3,.45,143],dur:5.8,ora:1395,tempo:null,vuota:true,cast:scFinanza,voce:'Il piano è questo: lui telefona alla Finanza, la Finanza arresta quelli dell\'elenco. Cioè voi.'},
 {da:[104,1.5,QF+10.4],a:[101.4,1.4,QF+10.4],guarda:[88,1.2,QF+10.6],verso:[86,1.2,QF+10.6],dur:5.8,ora:1322,tempo:'pioggia',vuota:true,voce:'E lui intanto è qui, a Londra, in una casa già pagata sotto un altro nome.'}];
 if(f==='nando')L[1].voce='È l\'elenco delle sue società. Per ognuna c\'è chi va in galera se va male. Al Circolo risponde Nando.';for(const s of L){s.chi='LA CARTELLA AZZURRA';s.fermo=true}L.splice(2,0,...nomiCartella());L.splice(1,0,...cartelleInPiu());for(const s of L)s.fermo=s.vuota=true;return L};
/* prima di partire per Londra: che cosa ti chiede lui, e che cosa sai tu */
function scOrdine(C){const b=setBisca(C).b;attore(C,SARA,1.2,-.62,1.2,.4,{siede:true,alto:.33});b(.34,.05,.34,1.2,.3,-.62,'#3b2210');b(.06,.28,.06,1.2,.14,-.62,'#2a1712');attore(C,{shirt:'#c98a2e',pants:'#26344f',hair:'#141414',skin:'#d9a57c'},1.55,1.45,1.25,-.6);b(.3,.012,.13,1.25,.572,.55,'#e8f0f6');b(.3,.014,.03,1.25,.573,.55,'#1d3f8a');return()=>{}}
const FILM_PARTENZA=[
 {da:[38.9,31.3,243.6],a:[38.5,31.15,243],guarda:[37.2,30.7,241.6],verso:[37.2,30.72,241.5],dur:6.6,ora:1080,tempo:null,cast:scOrdine,chi:'IL SARACENO',voce:'A Londra un inglese, Whitcombe, tiene ottanta milioni nostri. Vai, li prendi e torni sabato, per la finale.'},
 {da:[24,2.4,236],a:[24,2,236.6],guarda:[36,2.6,232],verso:[46,6.5,232],dur:5.6,ora:1190,tempo:null,cast:C=>{const n=bimotore();scene.add(n);C.push(n);n.rotation.order='YXZ';return(t,dt)=>{const x=26+t*t*1.35+t*3;n.position.set(x,Math.max(0,(t-1.6))*1.5,PISTA.z);n.rotation.set(t>1.6?.13:0,-Math.PI/2,0);n.eliche(dt,1)}},chi:'QUELLO CHE SAI TU',voce:'Lui non sa che hai letto la cartella. Quegli ottanta milioni gli servono per sparire.'},
 {da:[85,2.4,152],a:[84,2.8,150.6],guarda:[72,3.6,141],verso:[72,3.9,136],dur:5.6,ora:1225,tempo:null,cast:C=>trenoAlto(C,166,8),chi:'QUELLO CHE SAI TU',voce:'Domenica lui parte. Voi restate a Pescara, con i vostri nomi sulle sue carte.'}];
for(const s of FILM_PARTENZA)s.fermo=s.vuota=true;
/* il Blue Heron: chi manda i due taxi, e perché */
function scWhit(C){const b=pezzi(C);b(6.4,.04,5.4,0,1.94,0,'#141a22','soffitto');b(6.2,.1,5.2,0,-.05,0,'#2a1c14','lucido');b(6.2,1.95,.1,0,.97,-2.5,'#1c3553');for(const s of[-1,1])b(.1,1.95,5.2,s*3.1,.97,0,'#1c3553');b(6.2,.5,.13,0,.25,-2.46,'#2a1a12');for(const x of[-1.7,1.7]){b(1,.8,.03,x,1.2,-2.43,'#8a6a2a');b(.88,.68,.035,x,1.2,-2.42,'#2f4a3f')}
 b(1.9,.08,.95,0,.56,-.5,'#4a2413','lucido');for(const s of[-1,1])b(.45,.54,.85,s*.7,.27,-.5,'#3a1c0e');b(.5,.62,.1,0,.6,-1.62,'#5a1522');b(.34,.05,.34,0,.3,-1.4,'#5a1522');b(.06,.28,.06,0,.14,-1.4,'#1a100a');attore(C,WHIT,0,-1.4,0,1,{siede:true,alto:.33});
 b(.56,.16,.36,.55,.68,-.42,'#3a221a','lucido');b(.14,.03,.03,.55,.68,-.23,'#d9b24a','ferro');b(.3,.012,.4,-.22,.606,-.35,'#f1ead6');for(let i=0;i<5;i++)b(.22,.013,.012,-.22,.607,-.48+i*.055,'#4a4f58');b(.05,.3,.05,-.75,.74,-.65,'#d9b24a','ferro');b(.3,.12,.3,-.75,.92,-.65,'#b3161c');b(.24,.02,.24,-.75,.855,-.65,'#ffe2a0','luce');return()=>{}}
function scTelefona(C){const b=setBisca(C).b;b(.3,.42,.12,-3.9,1.02,-3.38,'#c8372d','lucido');b(.2,.14,.02,-3.9,.95,-3.31,'#e6e2d4');const q=attore(C,SARA,-3.72,-2.92,-3.9,-3.4);q.st.arms[1].rotation.x=2.35;q.st.arms[1].rotation.z=.25;return()=>{}}
function scTaxi(C){const L=[0,1].map(i=>cAuto(C,'taxi','#101114',79-i*3.4,QF+10.45,-Math.PI/2));for(const g of L)if(g.userData.beam)g.userData.beam.visible=true;return(t,dt)=>{const V=3.2;L.forEach((g,i)=>{g.position.x=80-i*3.4+V*t;updateCarWheels(g,V,0,dt)})}}
function scBmw(C){if(!(M.bmw&&VEH.includes(M.bmw)))cAuto(C,'bmw320','#1e3a5f',99.5,QF+11.5,Math.PI/2);return()=>{}}
const filmTaxi=()=>{const L=[
 {da:[36.7,31.25,243.9],a:[36.4,31.1,243.2],guarda:[36,30.72,241],verso:[36,30.75,240.8],dur:6.6,ora:1080,tempo:null,cast:scWhit,voce:'Il contratto è di una casa qui a Londra, a Bayswater. Ci viene ad abitare il Saraceno, da domenica. Da solo.'},
 {da:[34.4,31.2,240.9],a:[34,31.1,240.5],guarda:[32.3,30.8,239],verso:[32.25,30.82,238.95],dur:6,ora:1080,tempo:null,cast:scTelefona,voce:'Alle nove mi ha telefonato da Pescara. Ha ordinato due taxi per lei. Ho chiesto: per l\'aeroporto? Ha detto no.'},
 {da:[95.6,.85,QF+11.9],a:[94.6,.8,QF+11.7],guarda:[84,.6,QF+10.5],verso:[86,.6,QF+10.45],dur:6,ora:1325,tempo:'pioggia',cast:scTaxi,voce:'Dentro ci sono uomini suoi. Lei conosce il suo indirizzo nuovo, e lui non vuole lasciare in giro nessuno che lo sa.'},
 {da:[102.6,1.3,QF+12.3],a:[102.2,1.2,QF+12],guarda:[99.5,.45,QF+11.4],verso:[92,.9,QF+11],dur:6,ora:1325,tempo:'pioggia',cast:scBmw,voce:'Prenda la sua macchina blu. Prima perda i due taxi nelle strade piccole, poi vada a Heathrow: il cartello blu.'}];for(const s of L){s.chi='MR WHITCOMBE';s.fermo=s.vuota=true}return L};
/* in piena gara: il ponte è chiuso. Il gas resta premuto e la musica continua (vivo) */
const FILM_BLOCCO=[
 {da:[30.6,1.7,127.4],a:[30.2,1.15,130.4],guarda:[30,.75,137],verso:[30,.6,137],dur:3.4,chi:'IL PONTE',cast:()=>{BLOCCO.su(true);for(const s of RAMPA.segni)s.visible=false;return()=>BLOCCO.tick()},voce:'Posto di blocco completo. Di qua ti arrestano.'},
 {da:[34.6,1.7,125.5],a:[36.7,1.15,130.6],guarda:[37,.6,138],verso:[37,.9,140],dur:3.8,chi:'LA RAMPA',voce:'A sinistra, nel parco, qualcuno ha inchiodato due assi. O salti il fiume, o dormi in Questura.'}];
FILM_BLOCCO.vivo=true;for(const s of FILM_BLOCCO)s.fermo=s.vuota=true;
const FILM_FINE4=[
 {da:[24,2.4,236],a:[24,2,236.6],guarda:[36,2.6,232],verso:[46,6.5,232],dur:5.4,ora:1222,vuota:true,cast:C=>{const n=bimotore();scene.add(n);C.push(n);n.rotation.order='YXZ';return(t,dt)=>{const x=26+t*t*1.35+t*3;n.position.set(x,Math.max(0,(t-1.6))*1.5,PISTA.z);n.rotation.set(t>1.6?.13:0,-Math.PI/2,0);n.eliche(dt,1)}}},
 {da:[85,2.4,152],a:[84,2.8,150.6],guarda:[72,3.6,141],verso:[72,3.9,136],dur:5.4,ora:1236,vuota:true,cast:C=>trenoAlto(C,166,8)},
 {da:[70.6,.9,124.7],a:[71,.8,125.2],guarda:[72.1,.66,127],verso:[72.1,.64,127],dur:5.2,ora:1244,vuota:true,cast:C=>{cUomo(C,MADRE,72.8,126.2,72.1,127.3);if(S.flags.tonino88==='coperto')cUomo(C,com4()?TONIC:{shirt:'#6b7fa8',pants:'#3a3f4a',hair:'#2a1a10',skin:'#e2c3a4'},73.4,125.9,72.2,127.3);return()=>{}}}];
for(const s of FILM_FINE4)s.fermo=true;
