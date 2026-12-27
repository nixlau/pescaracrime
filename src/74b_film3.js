/* ===================== FILMATI DELL'ATTO III =====================
   Tre soltanto, dove serve capire perché: il corridoio, il velluto, Roma. Gli interni sono piccoli set costruiti a mezz'aria sopra il bosco, solo per la durata dell'inquadratura. */
const SET3={x:36,y:30,z:242};
function pezzi(C){const mm={};return(w,h,d,x,y,z,c,o)=>{const k=c+(o||'');const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mm[k]||(mm[k]=o==='luce'?new THREE.MeshBasicMaterial({color:col(c).multiplyScalar(1.5)}):new THREE.MeshStandardMaterial({color:col(c),roughness:o==='lucido'?.35:.85,metalness:o==='ferro'?.6:0})));m.position.set(SET3.x+x,SET3.y+y,SET3.z+z);m.receiveShadow=true;m.castShadow=o!=='luce'&&o!=='soffitto';scene.add(m);C.push(m);return m}}
const attore=(C,look,x,z,vx,vz,o)=>{o=o||{};const q=cUomo(C,look,SET3.x+x,SET3.z+z,SET3.x+vx,SET3.z+vz);q.g.position.y=SET3.y+(o.y||0);if(o.siede){q.sit=true;q.anim(.01,0)}if(o.letto){q.g.rotation.set(-Math.PI/2,0,o.letto,'YXZ')}return q};
/* terzo piano del Santo Spirito: corridoio, panca, telefono a muro, una stanza con la porta aperta */
function setCorridoio(C,dove){const b=pezzi(C),L=16;b(6.6,.04,L,1.9,1.76,0,'#e4e1d2','soffitto');b(2.6,.1,L,0,-.05,0,'#9aa59a','lucido');for(let z=-7.5;z<8;z+=1)b(2.6,.004,.02,0,.004,z,'#7f8a80');for(const s of[-1,1]){if(s<0){b(.12,.62,L,-1.36,.31,0,'#6f9482');b(.12,1.05,L,-1.36,1.145,0,'#ddd8c6')}else{for(const[z,l]of[[-4.7,6.6],[4.7,6.6]]){b(.12,.62,l,1.36,.31,z,'#6f9482');b(.12,1.05,l,1.36,1.145,z,'#ddd8c6')}b(.12,.35,2.8,1.36,1.5,0,'#ddd8c6')}b(.05,.05,L,s*1.29,.64,0,'#4e6b5c')}
 b(2.8,1.7,.1,0,.85,-8,'#cfcab8');b(1.1,1.2,.04,0,.9,-7.93,'#cfe6ef','luce');for(let z=-6;z<8;z+=3.2)b(.5,.05,1.4,0,1.72,z,'#f3f7e8','luce');
 for(const z of[-6,-3.6,2.4,5])b(.06,1.15,.72,-1.29,.58,z,'#b9c4b4');for(const z of[-5.4,-3,3.4])b(.06,1.15,.72,1.29,.58,z,'#b9c4b4');
 // panca, telefono a muro
 b(.34,.05,1.9,-1.08,.36,.5,'#7a5a38');for(const z of[-.3,1.3])b(.3,.34,.06,-1.08,.17,z,'#4a4f54');b(.12,.34,.26,-1.26,.98,-1.4,'#c8372d','lucido');b(.05,.22,.06,-1.17,.98,-1.4,'#1c1c1c');b(.3,.03,.4,-1.18,.74,-1.4,'#8c9196','ferro');
 // la stanza
 b(3.4,.1,3.4,3.1,-.05,0,'#a8b0a6','lucido');b(.1,1.7,3.4,4.8,.85,0,'#ddd8c6');for(const s of[-1,1])b(3.4,1.7,.1,3.1,.85,s*1.7,'#d6d2c0');b(.04,.8,1.1,4.73,1.05,0,'#cfe6ef','luce');b(1.75,.3,.86,3.4,.3,0,'#eef0ea');b(1.75,.08,.9,3.4,.12,0,'#9aa0a5','ferro');b(.34,.09,.6,4.1,.49,0,'#ffffff');b(1.1,.12,.84,3.1,.5,0,'#8fb0a8');b(.3,.5,.34,4.4,.25,-.9,'#c9c4b6');b(.02,1.3,.02,4.35,.65,.7,'#b9bec4','ferro');b(.14,.22,.06,4.35,1.3,.7,'#dfeef2','lucido');
 const mad=attore(C,{shirt:'#4a3f4a',pants:'#23252b',hair:'#8a8078',sleeve:'#4a3f4a'},-1.02,.5,1,.5,{siede:true,y:.12});const t=attore(C,{shirt:'#cfd8dc',pants:'#cfd8dc',hair:'#2a1a10',skin:'#dcc0a6'},3.75,0,3.75,2,{letto:Math.PI/2,y:.5});t.g.rotation.set(0,0,0);t.g.rotation.order='YXZ';t.g.rotation.y=-Math.PI/2;t.g.rotation.x=Math.PI/2;t.g.position.set(SET3.x+3.0,SET3.y+.54,SET3.z);
 if(dove==='dottore'){attore(C,{shirt:'#f2f3ee',pants:'#e6e8e2',hair:'#7a7a78',sleeve:'#f2f3ee'},.35,-1.1,1.5,0);attore(C,{shirt:'#f2f3ee',pants:'#7fa3b0',hair:'#3a2418',sleeve:'#f2f3ee'},.95,-1.6,.3,-1)}
 if(dove==='tu'){const p=attore(C,{shirt:'#c98a2e',pants:'#26344f',hair:'#141414',skin:'#d9a57c'},.25,1.6,-1,.5)}return mad}
const FILM_CORRIDOIO=[
 {da:[36,31.05,249],a:[36.1,31,246.2],guarda:[35.9,30.7,238],verso:[35.8,30.6,238],dur:5.4,ora:1010,cast:C=>{setCorridoio(C);return()=>{}},voce:'Vengo tutti i giorni alle cinque. Mi siedo qui fuori, perché dentro non mi vuole.'},
 {da:[36.7,31,241.6],a:[36.2,31,241.2],guarda:[34.8,30.95,240.5],verso:[34.75,30.95,240.55],dur:4.8,ora:1012,cast:C=>{setCorridoio(C);return()=>{}},voce:'Il telefono di casa l\'ho guardato per due anni. Come se potevo farlo suonare io.'},
 {da:[36.3,31.15,243.4],a:[36.6,31.1,242.9],guarda:[39,30.55,241.9],verso:[39.2,30.5,241.9],dur:5.4,ora:1015,cast:C=>{setCorridoio(C,'dottore');return()=>{}},voce:'Il dottore parla piano. Quando un dottore parla piano, non è mai per non svegliare.'},
 {da:[22.8,.85,161.4],a:[22.6,.9,162],guarda:[24.3,.55,166],verso:[24.3,.6,166.4],dur:5.2,ora:1180,cast:scFila,voce:'Deve cinque milioni a quelli di Via Tavo. Se esce di qua, lo aspettano sotto casa.'},
 {da:[36.7,30.95,241.2],a:[36.3,30.9,241.7],guarda:[35,30.62,242.6],verso:[34.95,30.62,242.6],dur:5.2,ora:1020,cast:C=>{setCorridoio(C,'tu');return()=>{}},voce:'Voi lo conoscete. Ditemi voi che devo fare.'}];
for(const s of FILM_CORRIDOIO){s.chi='LA MADRE DI GETTONE';s.fermo=s.vuota=true}
/* la sala del Circolo: velluto, lampade basse, fumo */
function setBisca(C){const b=pezzi(C);b(9.2,.04,7.2,0,1.93,0,'#1a0a10','soffitto');b(9,.1,7,0,-.05,0,'#5a1522');for(let x=-4;x<=4;x+=1)b(.03,.004,7,x,.004,0,'#7a2233');b(9,1.9,.1,0,.95,-3.5,'#3d0f1a');for(const s of[-1,1])b(.1,1.9,7,s*4.5,.95,0,'#3d0f1a');b(9,.5,.12,0,.25,-3.42,'#2a1712');for(let x=-3.6;x<=3.6;x+=1.8){b(.9,.7,.03,x,1.2,-3.42,'#6b4a1f');b(.8,.6,.035,x,1.2,-3.41,'#1f3a2c')}
 const tav=(x,z)=>{b(1.7,.07,1.1,x,.5,z,'#5a3418','lucido');b(1.56,.03,.96,x,.545,z,'#1f7a4a');for(const a of[-.7,.7])for(const c of[-.42,.42])b(.08,.48,.08,x+a,.24,z+c,'#3b2210');b(.02,.75,.02,x,1.72,z,'#222');b(.72,.1,.36,x,1.34,z,'#2f6b45');b(.62,.03,.28,x,1.285,z,'#ffe2a0','luce');for(let i=0;i<4;i++)b(.1,.012,.07,x-.4+i*.24,.568,z+(i%2?.18:-.2),'#f3efe2');for(let i=0;i<5;i++)b(.06,.03+i*.012,.06,x+.45-(i%2)*.1,.58,z-.2+i*.1,['#c8372d','#2e6ca8','#e0b04a'][i%3])};
 tav(-2.2,-.6);tav(1.2,.4);tav(-.4,2.4);return{b,tav}}
const giacca=['#23262e','#4a2f3a','#6b5a3a','#2f4858','#7a7a78','#3f5d4d'];
function gioca(C,x,z,n,i0){for(let i=0;i<n;i++){const a=i/n*6.2832+.4,c=giacca[(i+(i0||0))%6];attore(C,{shirt:c,sleeve:c,pants:'#1a1c22',hair:['#1a1a1a','#5a4632','#bdbdbd'][i%3]},x+Math.cos(a)*1.25,z+Math.sin(a)*.95,x,z,{siede:true,y:.1})}}
function scCassa(C){const S1=setBisca(C),b=S1.b;gioca(C,1.2,.4,4,1);b(1.8,.75,.5,3.3,.38,-2.6,'#4a2a16','lucido');b(1.85,.05,.55,3.3,.78,-2.6,'#d9b24a','ferro');attore(C,ELVIRA,3.3,-3.1,3.3,0);const u=attore(C,{shirt:'#dfe9f7',pants:'#2b3a55'},2.3,-1.7,3.2,-2.6),m=b(.36,.42,.2,2.65,.98,-2.45,'#c9b27a');for(let i=0;i<4;i++)b(.16,.07,.09,3+i*.2,.84,-2.5,'#4f8f5a');return t=>{const k=clamp((t-.6)/1.2,0,1);m.position.y=SET3.y+1.25-k*.24}}
function scPerde(C){const S1=setBisca(C),b=S1.b;gioca(C,1.2,.4,4);gioca(C,-2.2,-.6,3,2);const L=[0,1,2,3,4,5].map(i=>b(.09,.05,.09,1.2-.5+(i%3)*.12,.58+(i>2?.05:0),.75,['#c8372d','#e0b04a'][i%2]));return t=>{const k=clamp((t-1.4)/1.3,0,1),e=k*k*(3-2*k);for(const[i,q]of L.entries()){q.position.x=SET3.x+.7+(i%3)*.12+e*.75;q.position.z=SET3.z+.75-e*.7}}}
function scVuota(C){const b=setBisca(C).b;b(.5,.05,.36,1.2,.6,.4,'#efe6cc');return()=>{}}
function scFinanza(C){const v=cAuto(C,'fiat131','#6b7358',96,147.6,-Math.PI/2);if(v.userData.beam)v.userData.beam.visible=true;cUomo(C,{shirt:'#7c1d1d',pants:'#111',hair:'#1a1a1a'},101.6,146.5,96,148);return(t,dt)=>{const V=2.6;v.position.x=90+V*t;updateCarWheels(v,V,0,dt)}}
const FILM_VELLUTO=[
 {da:[104.6,1.2,151.4],a:[103.2,1.05,150.4],guarda:[100.2,.95,146],verso:[100,1,146],dur:5.2,ora:1390,voce:'Di fuori è un circolo ricreativo. Carte, biliardo, gassosa. La licenza sta in cornice, all\'ingresso.'},
 {da:[36.4,31.25,241.4],a:[37,31.15,240.9],guarda:[39.2,30.8,239.4],verso:[39.2,30.85,239.4],dur:5.4,ora:1100,cast:scCassa,voce:'Di notte, dalla porta dietro, arrivano i soldi di Via Tavo. Dentro le buste della spesa.'},
 {da:[38.6,31.3,244.6],a:[38.2,31.1,244],guarda:[37.1,30.5,242.3],verso:[37.2,30.5,242.4],dur:5.6,ora:1100,cast:scPerde,voce:'Uno dei nostri si siede e perde apposta, un altro vince. La mattina dopo quei soldi sono una vincita.'},
 {da:[37.2,31.35,243.5],a:[37.2,31,243.1],guarda:[37.2,30.5,242.3],verso:[37.2,30.5,242.35],dur:4.4,ora:1100,cast:scVuota,voce:'Soldi di velluto, li chiamo io. Dopo che passano di qua non fanno più rumore.'},
 {da:[98.6,.8,149.4],a:[98.8,.8,149.4],guarda:[94,.5,147.6],verso:[98,.5,147.4],dur:5,ora:1395,cast:scFinanza,vuota:true,voce:'Ma domattina, all\'alba, entra la Finanza. E per quell\'ora quei tavoli non devono esserci.'}];
for(const s of FILM_VELLUTO){s.chi='IL SARACENO';s.fermo=true}
const FILM_ROMA=[
 {da:[6,3.6,268.6],a:[10,2.9,266.8],guarda:[30,2.7,262],verso:[33,2.6,262.2],dur:3.4,ora:1205,vuota:true,title:'ROMA',sub:'Via Tiburtina, la sera di Italia–Francia'},
 {da:[10,2.9,266.8],a:[15,2.2,265.6],guarda:[33,2.6,262.2],verso:[37,2.6,262.4],dur:5.2,ora:1206,vuota:true,voce:'Qui i soldi nostri li teneva il Commendatore. Vende macchine usate, e compra tutto il resto.'},
 {da:[32.4,1.15,259.4],a:[32.4,1.3,257.6],guarda:[33,1,252],verso:[34.5,.9,252],dur:5.2,ora:1210,vuota:true,voce:'Quarantacinque milioni. Dice che se li è presi la Finanza. La Finanza, quello, non l\'ha mai visto.'},
 {da:[35.4,1,255.6],a:[36,.85,254.9],guarda:[37.5,.6,252.9],verso:[37.5,.6,252.9],dur:4.8,ora:1212,vuota:true,voce:'Stanno ancora là, dietro quella porta di ferro. Il guardiano è uno solo, e stasera ha la partita.'},
 {da:[31.2,1.1,255.2],a:[30.6,1,254.7],guarda:[28.4,.7,253.8],verso:[28.2,.7,253.8],dur:5.2,ora:1215,vuota:true,cast:C=>{cUomo(C,{shirt:'#5b6b52',pants:'#2f3a2c',hair:'#d8d8d8',cap:'#3d4a38'},29.4,254.4,28,253.8);return()=>{}},voce:'Quando la televisione urla, tu lavori. Quando sta zitta, ti fermi. Come quella sera, da Dino Volante.'}];
for(const s of FILM_ROMA){s.chi='IL SARACENO';s.fermo=true}
