/* ===================== FILMATI DELL'ATTO V: i ponti, la stanza, le tre strade, i tre finali ===================== */
function scPorto5(C){const L=[cAuto(C,'pantera','#1d4ed8',100.5,157.6,-Math.PI/2),cAuto(C,'gazzella','#101e36',99.9,158.7,-Math.PI/2)];return(t,dt)=>{for(const g of L){for(const z of g.userData.sir)z.mt.emissiveIntensity=Math.sin(t*13+z.ph*Math.PI)>0?3.2:.1}}}
const FILM_PONTI5=[
 {da:[30.6,1.7,127.4],a:[30.2,1.2,130.4],guarda:[30,.75,137],verso:[30,.6,137],dur:4.8,ora:1321,cast:()=>{BLOCCO.su(true);return()=>BLOCCO.tick()},voce:'Le dieci. Il ponte del parco è chiuso. Quello di Fonte Romana pure.'},
 {da:[77,5.2,141],a:[78,6,141.4],guarda:[88,0,150],verso:[93,0,152],dur:5,ora:1322,cast:()=>{BLOCCO.su(false);return()=>{}},voce:'Li chiudono uno dopo l\'altro, da ovest verso il mare. Tu stai dalla parte di Rancitelli.'},
 {da:[106.8,2.2,147],a:[106.2,1.9,148],guarda:[103.6,.4,154],verso:[103.8,.4,156],dur:5,ora:1323,cast:scPorto5,voce:'L\'ultimo è quello del porto. Se lo passi in tempo, a Zanni hai ancora la tua stanza.'}];
for(const s of FILM_PONTI5){s.chi='IL PIANO DEI PONTI';s.fermo=s.vuota=true}
/* la stanza in affitto: letto, tavolo, finestra sulla strada */
function setStanza(C){const b=pezzi(C);b(5.4,.04,4.6,0,1.94,0,'#1a1a20','soffitto');b(5.2,.1,4.4,0,-.05,0,'#7a5a3c','lucido');b(5.2,1.95,.1,0,.97,-2.2,'#8f8a6c');for(const s of[-1,1])b(.1,1.95,4.4,s*2.6,.97,0,'#8a8568');b(1.1,1,.03,.9,1.15,-2.14,'#24364f','luce');b(.04,1,.05,.9,1.15,-2.12,'#d8d3c6');b(1.1,.04,.05,.9,1.15,-2.12,'#d8d3c6');
 b(1.1,.3,2,-1.9,.2,-1,'#5a4632');b(1.06,.16,1.96,-1.9,.42,-1,'#d8d3c6');b(.7,.1,.36,-1.9,.54,-1.72,'#f1eee4');b(1.3,.06,.8,.9,.56,-1.2,'#6b4a2c','lucido');for(const x of[.36,1.44])for(const z of[-1.5,-.9])b(.06,.54,.06,x,.27,z,'#4a321c');b(.05,.26,.05,1.38,.72,-1.42,'#d9b24a','ferro');b(.26,.12,.26,1.38,.9,-1.42,'#c8a24a');b(.2,.02,.2,1.38,.835,-1.42,'#ffe2a0','luce');b(.26,.035,.36,.8,.61,-1.15,'#101114');b(.2,.012,.14,1.1,.6,-1,'#f1ead6');return b}
function scStanza(C){setStanza(C);attore(C,TU5,.5,-.35,.85,-1.3);return()=>{}}
const FILM_CASA5=[{da:[38,31.35,244.2],a:[37.6,31.2,243.4],guarda:[36.6,30.75,240.9],verso:[36.7,30.7,240.8],dur:5.6,ora:1080,tempo:null,cast:scStanza,chi:'CASA TUA',voce:'Il quadernetto nero sta nel cassetto da tre anni. Da qui le sirene si sentono piano.'}];
for(const s of FILM_CASA5)s.fermo=s.vuota=true;
function scBar5(C){[['#dfe9f7',14.9,34.3],['#dfe9f7',15.7,34.1],['#dfe9f7',16.9,34.9]].forEach(([c,x,z])=>cUomo(C,{shirt:c,pants:'#2b3a55',sleeve:c},x,z,16,38));return()=>{}}
function scMar5(C){const q=PLACES.questura;cUomo(C,MARESC,q.x+.7,q.z+.45,q.x+4,q.z-.6);return()=>{}}
function scMolo5(C,parte){const b=gozzo();b.rotation.order='YXZ';scene.add(b);C.push(b);const y=HDX.LIVELLO+.02,E=makePerson(LOOKE),T5=makePerson(TU5);for(const[q,z]of[[E,1],[T5,.05]]){q.sit=true;q.g.position.set(0,.2,z);q.g.scale.setScalar(.92);q.g.rotation.y=q===E?0:Math.PI*.0;b.add(q.g);for(const l of q.st.legs)l.rotation.x=1.45;q.st.arms[0].rotation.x=q.st.arms[1].rotation.x=.7}
 return t=>{const x=parte?126+t*(parte===2?2.6:1.5):125.6;b.position.set(x,y+Math.sin(t*2.2)*.035,154.2);b.rotation.set(Math.sin(t*1.7)*.02,-Math.PI/2,Math.sin(t*2.1)*.03);if(!parte)T5.g.visible=false}}
const FILM_STRADE=[
 {da:[18.4,1.5,36.9],a:[17.6,1.25,36.3],guarda:[16.3,1.05,33],verso:[16.2,1.05,32.8],dur:7,ora:1690,cast:scBar5,chi:'PRIMA STRADA · IL BAR SPORT',voce:'Il Ponte non ha più un capo, e prima dell\'alba San Donato viene a prendersi tutto. Se li fermi, comandi tu.'},
 {da:[91.2,1.5,182.1],a:[90.2,1.35,182.2],guarda:[86.4,1,183.6],verso:[86.4,1,183.6],dur:7,ora:1692,cast:scMar5,chi:'SECONDA STRADA · LA QUESTURA',voce:'Il maresciallo ti aspetta da tre anni. Gli porti il quadernetto e gli dici tutto. A cominciare da te.'},
 {da:[121.6,1.5,156.6],a:[122.6,1.2,156.2],guarda:[126,-.3,154],verso:[126.4,-.4,153.8],dur:7,ora:1694,cast:C=>scMolo5(C,0),chi:'TERZA STRADA · IL MOLO',voce:'Eriberto ha un gozzo col motore buono. Parte prima che faccia giorno, e va dall\'altra parte dell\'Adriatico.'}];
for(const s of FILM_STRADE)s.fermo=s.vuota=true;
/* la cabina all'alba: chi c'è dentro dipende da chi ha telefonato */
/* qualunque macchina rimasta attaccata alla cabina (anche la tua) si nasconde solo per l'inquadratura */
function senzaAuto(C,x,z,r){const L=VEH.filter(v=>v.g.visible&&Math.hypot(v.x-x,v.z-z)<r);for(const v of L)v.g.visible=false;const o=new THREE.Object3D();o.addEventListener('removed',()=>{for(const v of L)v.g.visible=true});scene.add(o);C.push(o)}
function scCab5(C){senzaAuto(C,CAB5.x,CAB5.z,4.2);const k=com5();if(k!=='nessuno')cUomo(C,k==='gettone'?{shirt:'#3f5d8a',pants:'#2b2f38',hair:'#2a1a10',skin:'#e2c3a4'}:MADRE,27.35,159.55,27.5,161);return()=>{}}
const cab5=(g,m,n)=>({da:[31,1.5,157.5],a:[30.3,1.3,157.8],guarda:[27.6,.95,160.4],verso:[27.5,.95,160.4],dur:6.4,ora:360,tempo:null,cast:scCab5,chi:com5()==='nessuno'?'VIA TAVO':com5()==='gettone'?'TONINO':'LA MADRE DI TONINO',voce:{gettone:g,madre:m,nessuno:n}[com5()]});
/* il retro del Bar Sport */
function pagina5(){const c=HDX.canvas(768,560),g=c.getContext('2d'),F=S.flags;g.fillStyle='#efe6cc';g.fillRect(0,0,768,560);g.strokeStyle='#8fb0c855';g.lineWidth=2;for(let y=96;y<560;y+=62){g.beginPath();g.moveTo(0,y);g.lineTo(768,y);g.stroke()}g.fillStyle='#1c2440';g.textBaseline='alphabetic';g.font='italic 40px Georgia,serif';['«1991. È arrivato all\'alba.','Dice che sa guidare.','Gli ho detto di sedersi.',F.saraceno===-1?'Vuole la metà.»':F.saraceno===2?'Non ha chiesto quanto.»':'Non ha contato il mio.»'].forEach((t,i)=>g.fillText(t,50,146+i*93));return HDX.texture(c,{repeat:false})}
function setRetro(C){const b=pezzi(C);b(5.8,.04,4.8,0,1.94,0,'#1a1a20','soffitto');b(5.6,.1,4.6,0,-.05,0,'#6d5a4a','lucido');b(5.6,1.95,.1,0,.97,-2.3,'#d8cfae');b(5.6,.8,.12,0,.4,-2.27,'#4f7d6a');for(const s of[-1,1]){b(.1,1.95,4.6,s*2.8,.97,0,'#d2c9a8');b(.12,.8,4.6,s*2.77,.4,0,'#4f7d6a')}b(1.5,.07,.95,0,.55,-1,'#7a5432','lucido');for(const x of[-.65,.65])for(const z of[-1.35,-.65])b(.07,.54,.07,x,.27,z,'#4a321c');
 b(.5,.6,.08,0,.62,-2.02,'#8a1c1c');b(.36,.05,.36,0,.3,-1.8,'#8a1c1c');b(.06,.28,.06,0,.14,-1.8,'#222');b(.9,.62,.04,-1.5,1.3,-2.24,'#6b4a1f');b(.78,.5,.045,-1.5,1.3,-2.23,'#2f6f9f');b(.6,.42,.05,1.5,1.35,-2.22,'#f1eee4');b(.12,.16,.12,.5,.67,-.9,'#efe9da');return b}
function scSedia(C){setRetro(C);attore(C,TU5,0,-1.8,0,1,{siede:true,alto:.33});return()=>{}}
function scRagazzo(C){setRetro(C);attore(C,TU5,0,-1.8,0,1,{siede:true,alto:.33});attore(C,{shirt:'#d84a3a',pants:'#3a4f78',hair:'#1c120c',skin:'#dcb08a'},.35,.75,0,-1.6);return()=>{}}
function scPagina(C){const b=setRetro(C);b(.84,.03,.62,.05,.6,-1,'#101114');const m=new THREE.Mesh(new THREE.PlaneGeometry(.78,.57),new THREE.MeshStandardMaterial({map:pagina5(),roughness:.9}));m.rotation.x=-Math.PI/2;m.position.set(SET3.x+.05,SET3.y+.622,SET3.z-1);scene.add(m);C.push(m);return()=>{}}
const FILMV5=(L)=>{for(const s of L)s.fermo=s.vuota=true;return L};
const citta5=(t,voce,chi)=>({da:[60,16,150],a:[76,13,142],guarda:[96,0,112],verso:[104,0,104],dur:7.4,ora:372,tempo:null,title:t,sub:'Pescara, 8 agosto 1991'});
const filmRe=()=>FILMV5([
 {da:[37.7,31.2,243.6],a:[37.2,31.05,242.8],guarda:[36,30.72,240.4],verso:[36,30.74,240.3],dur:6.4,ora:1080,tempo:null,cast:scSedia,chi:'BAR SPORT',voce:'La sedia del Saraceno è più bassa di quanto sembrava. Da qui si vede la porta, la strada, e chi arriva.'},
 {da:[34.4,31.25,240.3],a:[34.7,31.15,240.6],guarda:[36.5,30.75,242.6],verso:[36.45,30.75,242.5],dur:6.6,ora:1080,tempo:null,cast:scRagazzo,chi:'UN RAGAZZO',voce:'M\'hanno detto che qua c\'è lavoro. Io so guidare.'},
 {da:[36.05,31.22,241.5],a:[36.05,31.17,241.46],guarda:[36.05,30.62,241.02],verso:[36.05,30.62,241.01],dur:7,ora:1080,tempo:null,cast:scPagina,chi:'IL QUADERNETTO NERO',voce:'Apri il quadernetto alla prima pagina bianca, e cominci a scrivere.'},
 cab5('Al bar ha risposto uno che non conosco. Dice che sei occupato. Va bene. Richiamo un altro giorno.','Il numero del bar ce l\'ho. Ma se è vero quello che dicono, adesso siete voi quello che si va a pregare.','La cabina squilla tre volte. Al Bar Sport qualcuno alza la testa, poi torna a contare.'),
 citta5('RE DELLA COSTA')]);
/* la stanza della Questura: scrivania, registratore, finestra che si schiarisce */
function setQuestura(C){const b=pezzi(C);b(5.4,.04,4.6,0,1.94,0,'#20242a','soffitto');b(5.2,.1,4.4,0,-.05,0,'#8a8f88','lucido');b(5.2,1.95,.1,0,.97,-2.2,'#c4c8b4');b(5.2,.8,.12,0,.4,-2.17,'#7d8a78');for(const s of[-1,1])b(.1,1.95,4.4,s*2.6,.97,0,'#bcc0ac');b(1.2,.9,.03,-1.2,1.2,-2.14,'#e8b48a','luce');for(let i=0;i<8;i++)b(1.2,.03,.03,-1.2,.82+i*.11,-2.1,'#d8d3c6');b(1.9,.07,.9,0,.56,-.5,'#7a6a50','lucido');for(const s of[-1,1])b(.4,.54,.8,s*.7,.27,-.5,'#5f6a62','ferro');
 b(.5,.12,.34,-.45,.66,-.4,'#2a2d30');for(const x of[-.57,-.33]){b(.14,.03,.14,x,.735,-.42,'#8c9196','ferro')}b(.26,.035,.36,.35,.61,-.35,'#101114');b(.3,.05,.22,.75,.62,-.7,'#efe9da');b(.4,1,.36,2.2,.5,-1.8,'#5f6a62','ferro');b(.7,.9,.03,1,1.2,-2.14,'#e6e2d4');return b}
function scVerbale(C){setQuestura(C);attore(C,MARESC,0,-1.35,0,1,{siede:true,alto:.33});const b=pezzi(C);b(.4,.05,.4,0,.3,-1.35,'#3b2f22');b(.4,.05,.4,.1,.3,.55,'#3b2f22');attore(C,TU5,.1,.55,0,-1,{siede:true,alto:.33});return()=>{}}
function scNastro(C){const b=setQuestura(C);return()=>{}}
const filmPatto=()=>FILMV5([
 {da:[37.9,31.3,243.9],a:[37.4,31.15,243.3],guarda:[35.9,30.72,241.2],verso:[35.9,30.74,241.1],dur:6.6,ora:1080,tempo:null,cast:scVerbale,chi:'IL MARESCIALLO',voce:'Cominciamo dal nome. «Quale?» Il tuo.'},
 {da:[35.9,31.15,242.7],a:[35.7,30.98,242.3],guarda:[35.55,30.7,241.6],verso:[35.55,30.68,241.55],dur:6.4,ora:1080,tempo:null,cast:scNastro,chi:'IL REGISTRATORE',voce:'Il nastro gira. Prima parli delle macchine. Poi dei soldi. Poi, verso le sei, parli dei morti.'},
 {da:[30.6,2.2,126],a:[30.4,1.8,128],guarda:[30,.7,140],verso:[30,.7,143],dur:6,ora:365,tempo:null,cast:()=>{BLOCCO.su(false);return()=>{}},chi:'I PONTI',voce:'Alle sei riaprono. La gente va a lavorare, e al primo semaforo suona il clacson come tutti i giorni.'},
 {da:[25,2.2,155.6],a:[24.4,1.9,156.6],guarda:[21.5,.8,163],verso:[21.5,.8,165],dur:6.4,ora:380,tempo:null,cast:()=>()=>{},chi:'VIA TAVO',voce:'Sotto l\'arco, per la prima volta in nove anni, non c\'è la fila. Durerà una settimana. È una settimana.'},
 cab5('Pronto? Sì, l\'ho sentito alla radio. Domenica prendo il treno e vengo. Ce li hai i gettoni, là dentro?','L\'ho detto a tutte, sulle scale: quello lo conosco. Quello mi teneva la porta aperta.','La cornetta penzola, come l\'avevi lasciata. Una bambina la rimette a posto e se ne va.'),
 citta5('PATTO DI SANGUE')]);
const filmMolo=()=>FILMV5([
 {da:[122.4,1.3,157.4],a:[123.6,.8,158.4],guarda:[127,-.4,154.2],verso:[133,-.4,154.4],dur:6.6,ora:340,tempo:null,cast:C=>scMolo5(C,1),chi:'ERIBERTO',voce:'Non ti girare subito. Aspetta che diventa piccola.'},
 {da:[127,1.1,151.5],a:[126.6,1.8,151],guarda:[134,-.2,154.6],verso:[146,0,155.4],dur:7.2,ora:346,tempo:null,cast:C=>scMolo5(C,2),chi:'LA RADIO DELLA BARCA',voce:'«...a bordo sono in ventimila, vengono dall\'Albania. Stamattina la nave entra nel porto di Bari.»'},
 {da:[133,1.6,150],a:[133.4,2.2,149],guarda:[120,1.2,130],verso:[116,1.6,118],dur:7,ora:352,tempo:null,cast:()=>()=>{},chi:'IN MEZZO ALL\'ADRIATICO',voce:S.flags.quad5==='mare'?'Loro vengono di qua, tu vai di là. Il quadernetto galleggia un minuto, poi si beve il mare una pagina alla volta.':'Loro vengono di qua, tu vai di là. Il quadernetto è ancora in tasca. Pesa più della valigia.'},
 cab5('Lo so che non ci sei. Telefono lo stesso, tanto il gettone è mio. Se senti: qua tutto bene.','Ho lasciato detto alla cabina. Se tornate, il numero è sempre quello. Io la mattina ci sono.','Squilla. Nessuno passa più a chiedere un gettone. Il 9 agosto la portano via.'),
 citta5('FUGA DAL MOLO')]);
