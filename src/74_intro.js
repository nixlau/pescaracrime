/* ===================== SCENA INIZIALE: la città, una rapina di tre giorni prima, Rancitelli, poi la telecamera arriva sul giocatore =====================
   da, a: posizione della telecamera [x, altezza, z] all'inizio e alla fine · guarda, verso: punto inquadrato · dur in secondi.
   L'ultima inquadratura non ha un arrivo: finisce esattamente dove sta la telecamera di gioco, così il controllo passa senza stacchi. */
/* comparse delle scene di malavita: vivono solo dentro la loro inquadratura, fuori dal traffico e dalle missioni */
const cAuto=(C,id,c,x,z,ang)=>{const g=makeCar(id,c);g.rotation.order='YXZ';g.position.set(x,0,z);g.rotation.y=ang;scene.add(g);C.push(g);return g};
const cUomo=(C,look,x,z,vx,vz,arma)=>{const q=makePerson(look);q.armed=!!arma;q.g.position.set(x,0,z);q.g.rotation.y=Math.atan2(-(vx-x),-(vz-z));scene.add(q.g);C.push(q.g);return q};
/* le Poste, tre giorni prima: due col passamontagna, la borsa, una Giulia col motore acceso */
const GIULIA='#7d2f22';
function scPoste(C){const a=cAuto(C,'giulia',GIULIA,82.35,109.7,0),nero={shirt:'#1b1d22',pants:'#15171c',hair:'#0c0c0e',skin:'#15151a'},u=[cUomo(C,nero,83.75,112.5,83,109,true),cUomo(C,Object.assign({},nero,{shirt:'#2a2f3a'}),83.75,112.7,83,109)],fuga=[cUomo(C,{shirt:'#d9c7a0',pants:'#4a4a52',hair:'#5a4632'},83.35,115.2,83.3,119)];
 const m=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.16),new THREE.MeshStandardMaterial({color:col('#4a2f1c'),roughness:.8}));m.castShadow=true;scene.add(m);C.push(m);let via=false;
 return(t,dt)=>{for(let i=0;i<2;i++){const k=clamp((t-.25-i*.45)/1.35,0,1),q=u[i].g;q.position.set(83.75-k*.72,0,112.5-k*2.4+i*.2);q.rotation.y=Math.atan2(.72,2.4);q.visible=k<1&&k>0}
  m.visible=u[1].g.visible;m.position.set(u[1].g.position.x+.2,.24,u[1].g.position.z);fuga[0].g.position.z=115.2+t*2.2;
  const g=Math.max(0,t-2.35),z=109.7-4.6*g*g;if(g>0&&!via){via=true;sfx.crash&&sfx.crash(.12)}a.position.z=z;a.position.x=82.35-Math.min(.75,g*.7);a.rotation.y=g>0?Math.max(0,.3-Math.abs(g-.45)*.5):0;updateCarWheels(a,9.2*g,g>0&&g<.8?.3:0,dt);
  if(g>0&&g<1.1)for(let i=0;i<2;i++)sp3(a.position.x+(i?.22:-.22),.06,z+.5,0,.25,.6,.8,.78,.75,.2,.7,1)}}
/* la stessa Giulia finisce nel canale, due uomini guardano */
function scCanale(C){const a=cAuto(C,'giulia',GIULIA,113,150.7,Math.PI),u=[cUomo(C,{shirt:'#23262e',pants:'#15171c',hair:'#1a1a1a'},112.2,149.3,113,154),cUomo(C,{shirt:'#7a5a3a',pants:'#22252b',hair:'#3b2a1a'},113.9,149.2,113,154)];let tuffo=false;const L=HDX.LIVELLO;
 return t=>{const k=clamp((t-.3)/1.3,0,1),z=150.7+k*k*2.4,c=clamp((t-1.28)/.42,0,1),g=clamp((t-1.8)/2,0,1);a.position.set(113,L*.8*c*c-1.35*g*g,z+g*.35);a.rotation.x=-Math.min(.62,Math.max(0,(z-151.6)*.5))-g*.16;a.rotation.z=g*.18;
  for(let i=0;i<2;i++)u[i].g.position.z=(i?149.2:149.3)+Math.min(k,.55)*1.6;if(c>=1&&!tuffo){tuffo=true;sfx.splash();for(let i=0;i<40;i++)sp3(113+(Math.random()-.5)*1.1,L+.05,z+(Math.random()-.5)*1.4,(Math.random()-.5)*1.6,1.6+Math.random()*1.6,(Math.random()-.5)*1.6,.85,.92,1,.16,.8,1)}
  if(g>0&&g<.95&&Math.random()<.7)sp3(113+(Math.random()-.5)*1.3,L+.05,z+(Math.random()-.5)*1.3,0,.9,0,.8,.9,1,.16,.7,1)}}
/* lungomare: la Pantera dietro la Giulia della rapina */
function scPantera(C){const a=cAuto(C,'giulia',GIULIA,118.5,146,0),b=cAuto(C,'pantera','#1d4ed8',118.45,150.4,0);for(const v of[...VEH])if(v.kind==='traffic')killVeh(v);for(const c of[a,b])if(c.userData.beam)c.userData.beam.visible=true;
 return(t,dt)=>{const V=12.5;a.position.z=146-V*t;b.position.z=150.2-V*1.03*t;a.position.x=118.45+Math.sin(t*2.1)*.28;b.position.x=118.45+Math.sin(t*2.1-.55)*.3;a.rotation.y=-Math.cos(t*2.1)*.035;b.rotation.y=-Math.cos(t*2.1-.55)*.035;
  for(const c of[a,b])updateCarWheels(c,V,0,dt);for(const z of b.userData.sir)z.mt.emissiveIntensity=Math.sin(t*15+z.ph*Math.PI)>0?3.2:.1;sirenUpdate(clamp(1-Math.abs(b.position.z-131)/40,.05,.8),dt);return[a.position.x,.45,a.position.z]}}
/* lo scambio nella corte: una borsa per terra, uno di guardia */
function scScambio(C){cAuto(C,'fiat131','#2f4858',21.3,166.3,-1.2);cUomo(C,{shirt:'#3a3f4a',pants:'#1d1f24',hair:'#1a1a1a'},19.55,165.5,20.6,165.1);cUomo(C,{shirt:'#6b2d2d',pants:'#22252b',hair:'#3b2a1a'},20.65,165.05,19.5,165.5);cUomo(C,{shirt:'#23262e',pants:'#15171c',hair:'#1a1a1a'},18.2,164.1,17.5,158,true);
 const m=new THREE.Mesh(new THREE.BoxGeometry(.42,.24,.2),new THREE.MeshStandardMaterial({color:col('#4a2f1c'),roughness:.8}));m.position.set(20.1,.13,165.35);m.rotation.y=.4;m.castShadow=true;scene.add(m);C.push(m);return()=>{}}
/* un balcone del Ferro di Cavallo, terzo piano: c'è un cavallo affacciato. Nessuno ne parla, fino al 1984 */
const CAV=(()=>{const f=LM.ferro_e.r;return{x:f[0],y:WORLD.FL*2,z:167.79}})();
function scCavallo(C){const g=new THREE.Group(),mm={},b=(p,w,h,d,x,y,z,c,rz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mm[c]||(mm[c]=new THREE.MeshStandardMaterial({color:col(c),roughness:.85})));m.position.set(x,y,z);m.rotation.z=rz||0;m.castShadow=m.receiveShadow=true;p.add(m);return m};
 // il muso guarda verso -x, cioè la corte
 b(g,.03,.86,.78,-.012,.45,0,'#15110e');b(g,.05,.06,.92,-.02,.9,0,'#d8d0c0');b(g,.46,.05,1.5,-.23,.0,0,'#b9b2a4');b(g,.03,.03,1.5,-.45,.42,0,'#4a5056');for(let i=0;i<=8;i++)b(g,.02,.4,.02,-.45,.21,-.74+i*.185,'#4a5056');b(g,.12,.12,.5,-.5,.36,.45,'#8a5a3a');b(g,.14,.1,.46,-.5,.45,.45,'#3f7a3a');
 const P='#4d2b1a',N='#120c0a';b(g,.5,.34,.34,-.02,.5,-.1,P);b(g,.12,.5,.1,-.2,.25,-.2,P);b(g,.12,.5,.1,-.2,.25,0,P);
 const c=new THREE.Group();c.position.set(-.2,.6,-.1);g.add(c);b(c,.25,.46,.19,-.08,.1,0,P,.72);b(c,.07,.48,.06,.03,.19,0,N,.72);
 const t=new THREE.Group();t.position.set(-.27,.26,0);c.add(t);b(t,.2,.19,.17,-.02,0,0,P);b(t,.26,.13,.13,-.2,-.05,0,P,.16);b(t,.1,.12,.135,-.33,-.075,0,'#241510',.16);b(t,.17,.02,.05,-.14,.045,0,'#efe6d8',.16);for(const s of[-1,1]){b(t,.035,.035,.012,-.06,.03,s*.088,'#0a0806');b(t,.02,.02,.012,-.355,-.06,s*.05,'#0a0806')}
 const o=[-1,1].map(s=>b(t,.04,.11,.05,.05,.14,s*.055,P)),m=b(t,.17,.04,.1,-.22,-.135,0,'#3a2012',.16);b(t,.1,.05,.07,-.03,.105,0,N);
 g.position.set(CAV.x,CAV.y,CAV.z);scene.add(g);C.push(g);
 return u=>{const k=clamp((u-.9)/.7,0,1),e=k*k*(3-2*k);t.rotation.y=.75-e*.95;t.rotation.z=.05*Math.sin(u*2.1)+.06;c.rotation.z=.03*Math.sin(u*1.3);m.position.y=-.135-.016*Math.max(0,Math.sin(u*9))*(1-e);o[0].rotation.x=Math.sin(u*14)>.9?.5:0;o[1].rotation.z=u>1.7&&u<1.85?.5:0}}
const INTRO_SHOTS=[
 {da:[107,4.4,153.4],a:[112.5,2.7,152.4],guarda:[126,1.7,146],verso:[128,1.5,148],dur:4.6,title:'PORTO CANALE',sub:'Pescara, 11 luglio 1982. Ore 19:30'},
 {da:[88,.9,99.8],a:[88,1.9,97.2],guarda:[88,1.9,88],verso:[88,1.6,86],dur:3.9,title:'PIAZZA SALOTTO',sub:'La città si ferma per la finale'},
 {da:[81.35,.6,116.3],a:[81.5,.66,115.6],guarda:[83.5,1.02,111.4],verso:[83.1,.95,110.6],dur:4.3,title:'CORSO VITTORIO',sub:'Tre giorni prima. Le Poste',cast:scPoste,vuota:true,ora:735},
 {da:[120.9,.5,131],a:[120.7,.55,130.4],guarda:[118.4,.5,150],verso:[118.4,.5,150],dur:3.3,title:'',sub:'',cast:scPantera,vuota:true,ora:738},
 {da:[116.3,.8,154.3],a:[115.9,.55,154],guarda:[112.8,.55,151],verso:[112.9,.3,152],dur:3.9,title:'PORTO CANALE',sub:'La sera stessa',cast:scCanale,ora:1236},
 {da:[17.3,1.25,159.6],a:[18.6,.95,162],guarda:[20.4,1,166],verso:[20.2,.7,165.6],dur:4.3,title:'RANCITELLI',sub:'Non tutti guardano la partita',cast:scScambio},
 {da:[23.35,1.75,165.35],a:[23.75,1.95,165.8],guarda:[CAV.x-.25,CAV.y+.5,CAV.z],verso:[CAV.x-.35,CAV.y+.62,CAV.z-.06],dur:2.9,title:'',sub:'',cast:scCavallo},
 {da:[12.3,.95,35.7],a:[13.35,.8,34.75],guarda:[15.9,.8,33.3],verso:[15.75,.74,33.3],dur:4.6,title:'IL SARACENO',sub:'Banda del Ponte. Bar Sport, Zanni',nome:true},
 {da:[14.3,.8,35.7],guarda:[16.3,.62,33.4],dur:3.8,title:'',sub:'',arrivo:true}];
let INTRO=null;
/* posizione della telecamera di gioco, a piedi, sopra il giocatore */
function camGioco(){const m=Math.min(innerWidth,innerHeight),h=17*(isTouch?(m<600?.8:m<900?.88:.94):1),[x,z]=INTRO.pl;return[[x,h,z+h*.2],[x,0,z]]}
const introNascosti=v=>{CARTIMP.g.visible=false;PERSONE.via();for(const o of INSEGNE.L)o.g.visible=false;for(const p of PICKS)p.m.visible=p.r.visible=v;for(const p of PICKS)p.sp.visible=false;if(!v){GUIDE.spot.visible=false;if(GUIDE.arrow&&GUIDE.arrow.isObject3D)GUIDE.arrow.visible=false}};
/* sposta il centro della città viva (traffico, passanti) dove guarda la telecamera */
const introVia=I=>{for(const g of I.cast||[])scene.remove(g);if(I.cast&&I.cast.length)sirenUpdate(0,.1);I.cast=[];I.anima=null;GOCCE.via()};
function introScena(i){const I=INTRO,s=I.shots[i],qui=s.nome||s.arrivo;PL.x=qui?I.pl[0]:s.guarda[0];PL.z=qui?I.pl[1]:s.guarda[2];PL.p.g.visible=!!s.arrivo;PL.p.g.position.set(I.pl[0],0,I.pl[1]);I.i=i;I.t=0;introVia(I);if('tempo'in s)HDX.meteo(s.tempo);S.clock=s.ora||I.ora;if(s.cast)I.anima=s.cast(I.cast);
 const F=WORLD.FOLLOW;F.title=!s.arrivo;F.shakeX=F.shakeZ=0;F.x=PL.x;F.z=PL.z}
function introCam(s,k){const e=k*k*(3-2*k),L=(p,q)=>p.map((v,n)=>v+(q[n]-v)*e);if(!s.arrivo)return[L(s.da,s.a),L(s.guarda,s.verso)];const[G,O]=camGioco();return[L(s.da,G),L(s.guarda,O)]}
function introCutscene(shots,musica){return new Promise(done=>{const c=$('#introCard');INTRO={shots:shots||INTRO_SHOTS,i:0,t:0,tot:0,nato:performance.now(),cast:[],ora:S.clock,pl:[PL.x,PL.z],done,scritta:null};document.body.classList.add('cine');introNascosti(false);
  /* si salta solo tenendo premuto: un tocco di troppo sul cartello di caricamento non deve far perdere il filmato. La scena iniziale, la prima volta, si guarda e basta */
  const I=INTRO,tasto=e=>e.type.startsWith('key')?[' ','Enter','Escape'].includes(e.key):true;I.prima=!shots&&!introVista()||!!(shots&&shots.obbligo);I.giu=0;
  const salta=e=>{if(INTRO!==I||!tasto(e))return;e.preventDefault();e.stopPropagation();if(e.type==='keydown'&&e.repeat)return;I.giu=I.prima||e.type==='keyup'||e.type==='pointerup'||e.type==='pointercancel'?0:performance.now()};I.salta=salta;for(const k of SALTAEV)addEventListener(k,salta,true);
  c.classList.remove('su');{const t=I.prima?'':isTouch?'TIENI IL DITO PER SALTARE':'TIENI PREMUTO SPAZIO PER SALTARE',q=$('#introSalta');q.innerHTML=t?t+'<i></i>':''}if(musica!==false){if(DARK_TRACKS[musica]){JUKE.stop(300);_setMusic(musica);I.synth=true}else JUKE.play(musica||'notte')}introScena(0);$('#cineNero').style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>$('#cineNero').style.opacity=0))})}
const SALTAEV=['keydown','keyup','pointerdown','pointerup','pointercancel'],introVista=()=>{try{return!!localStorage.getItem('pc-intro')}catch(_){return false}};
/* fine o salto: tutto torna com'era, anche se qualcosa va storto a metà */
function introFine(){const I=INTRO;if(!I)return;INTRO=null;introVia(I);S.clock=I.ora;for(const k of SALTAEV)removeEventListener(k,I.salta,true);if(I.shots===INTRO_SHOTS)try{localStorage.setItem('pc-intro','1')}catch(_){}HDX.dbgCam=null;document.body.classList.remove('cine');$('#introCard').classList.remove('su');{const v=$('#cineVoce');v._t='';v.textContent='';v.classList.remove('su')}$('#cineNero').style.opacity=0;
 PL.x=I.pl[0];PL.z=I.pl[1];PL.p.g.visible=!PL.car;PL.p.g.position.set(PL.x,0,PL.z);WORLD.FOLLOW.title=false;introNascosti(true);if(!I.shots.vivo){for(const k in KEYS)KEYS[k]=false;JUKE.stop(1600)}PRESS.length=0;I.done()}
const introOra=()=>WORLD.update({min:S.clock,inCar:false,cx:PL.x,cz:PL.z,ang:0,dino:PL.p.g});
function introTick(dt){const I=INTRO;try{{const k=I.giu?clamp((performance.now()-I.giu)/1100,0,1):0,q=$('#introSalta i');if(q)q.style.width=k*100+'%';if(k>=1)return introFine()}I.tot+=dt;/* brano: le inquadrature seguono l'orologio della musica (al = secondo in cui comincia), così un telefono lento non perde il tempo */{const B=I.shots.brano;if(B){const a=JUKE.a;if(I.t>90){I.orol=I.shots[I.i].al+I.shots[I.i].dur;I.muto=true}/* le prove saltano così */I.orol=(I.orol==null?B.da:I.orol)+dt;if(!I.muto&&JUKE.cur===B.k&&!a.paused&&a.currentTime>0){const q=a.currentTime-I.orol;I.orol+=Math.abs(q)>.6?q:q*.15}I.t=I.orol-I.shots[I.i].al}else I.t+=dt}if(I.t>=I.shots[I.i].dur){if(I.i+1>=I.shots.length)return introFine();introScena(I.i+1)}
  const s=I.shots[I.i],c=$('#introCard'),su=!!s.title&&I.t>.5&&I.t<s.dur-.45;
  if(su&&I.scritta!==I.i){I.scritta=I.i;c.querySelector('b').textContent=s.title;c.querySelector('span').textContent=s.sub;c.classList.toggle('nome',!!s.nome)}c.classList.toggle('su',su);{const v=$('#cineVoce'),t=s.voce&&I.t>.25&&I.t<(s.fino||s.dur-.2)?s.voce:'';if(v._t!==t){v._t=t;v.innerHTML=t?'<b>'+(s.chi||'')+'</b>'+t:'';v.classList.toggle('su',!!t)}}
  HDX.dbgCam=introCam(s,clamp(I.t/s.dur,0,1));if(!s.vuota)vehiclesTick(dt);if(!s.fermo)combatTick(dt);else TRC.tick(dt);PART.tick(dt);if(I.anima){const q=I.anima(I.t,dt);if(q)HDX.dbgCam[1]=q}PL.p.g.visible=!!s.arrivo;
  if(s.nome&&M.sar){const q=HDX.dbgCam[0];M.sar.ang=Math.atan2(-(q[0]-M.sar.x),-(q[2]-M.sar.z));M.sar.p.g.rotation.y=M.sar.ang}introNascosti(false);introOra();WORLD.draw(dt)}catch(e){console.error('scena iniziale',e);introFine()}}
/* sotto il cartello di caricamento si disegna una volta ogni inquadratura: così gli stacchi non scattano */
function introPrepara(){const ora=S.clock;try{for(const s of INTRO_SHOTS)if(!s.arrivo){S.clock=s.ora||ora;introOra();HDX.dbgCam=[s.da,s.guarda];const F=WORLD.FOLLOW;F.title=true;F.x=s.guarda[0];F.z=s.guarda[2];WORLD.draw(.016)}}catch(_){}S.clock=ora;introOra();HDX.dbgCam=null}

/* ===================== FILMATI DI STORIA: stesso motore, con una voce sotto le immagini ===================== */
/* perché il cortile del Ferro di Cavallo va difeso, raccontato dal Saraceno (Atto II) */
const verdi={shirt:'#27b34f',pants:'#1f2937',sleeve:'#27b34f'};
function scVedette(C){const v=cAuto(C,'pantera','#1d4ed8',36,158.5,Math.PI/2);cUomo(C,{shirt:'#dfe9f7',pants:'#2b3a55'},20.4,160.6,30,158.5);cUomo(C,{shirt:'#8a5a3a',pants:'#22252b'},22.4,161.6,30,159);if(v.userData.beam)v.userData.beam.visible=true;
 return(t,dt)=>{const V=t<2.6?5.2:5.2*Math.max(.35,1-(t-2.6)*.5);v.userData.px=(v.userData.px==null?36:v.userData.px)-V*dt;v.position.x=v.userData.px;updateCarWheels(v,V,0,dt)}}
function scFila(C){[['#5b6472',0],['#7b5a44',1],['#6b7fa8',2],['#8a8f98',3],['#54476b',4]].forEach(([c,i])=>cUomo(C,{shirt:c,pants:'#2b2f38'},24.35,163.4+i*.82,24.35,170));cUomo(C,{shirt:'#dfe9f7',pants:'#2b3a55'},24.5,167.9,24.3,160);return()=>{}}
function scSoldi(C){const a=cUomo(C,{shirt:'#dfe9f7',pants:'#2b3a55'},19.35,161.4,20.6,161.6),b=cUomo(C,{shirt:'#7c1d1d',pants:'#111',hair:'#1a1a1a',baffi:true},20.75,161.65,19.3,161.4),m=new THREE.Mesh(new THREE.BoxGeometry(.44,.26,.2),new THREE.MeshStandardMaterial({color:col('#4a2f1c'),roughness:.8}));m.castShadow=true;scene.add(m);C.push(m);
 for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.13,.05,.08),new THREE.MeshStandardMaterial({color:col('#4f8f5a'),roughness:.9}));s.position.set(20.02+i*.15,.14,161.95+(i%2)*.1);s.rotation.y=i;scene.add(s);C.push(s)}
 return t=>{const k=clamp((t-1.2)/1.6,0,1),e=k*k*(3-2*k);m.position.set(19.75+e*.65,.34+Math.sin(e*Math.PI)*.1,161.5+e*.08)}}
function scEntrano(C){const v=cAuto(C,'fiat131','#1f7a4d',21.5,157.6,Math.PI);if(v.userData.beam)v.userData.beam.visible=true;const u=[-1.1,-.35,.45,1.2].map((x,i)=>{const q=cUomo(C,verdi,21.4+x*.6,159.3-i%2*.5,21.4+x,168,true);q.x0=21.4+x*.6;q.x1=21.4+x*1.5;q.z0=159.3-i%2*.5;return q});
 return t=>{const k=clamp(t/4.6,0,1);for(const q of u)q.g.position.set(q.x0+(q.x1-q.x0)*k,0,q.z0+k*5)}}
const FILM_CORTILE=[
 {da:[21.5,7.6,152.6],a:[21.5,5.8,156],guarda:[21.5,.6,168],verso:[21.5,.8,168],dur:5.2,ora:1130,voce:'Questo è il Ferro di Cavallo. Palazzi su tre lati, un cortile in mezzo e un solo ingresso.'},
 {da:[24.3,3.4,165],a:[24.1,3.5,164.4],guarda:[21,.2,157.6],verso:[20.4,.2,157.6],dur:5.4,ora:1190,cast:scVedette,voce:'Dai balconi una volante si vede arrivare da lontano. E nel cortile, con le macchine, non ci entra nessuno.'},
 {da:[22.7,.85,161.6],a:[22.5,.9,162.3],guarda:[24.3,.55,166],verso:[24.3,.6,166.4],dur:6,ora:1225,cast:scFila,voce:'Per questo si spaccia qui. Quello che hai portato allo stadio non era zucchero, e la gente in fila non aspettava il pane.'},
 {da:[20.1,.75,163.6],a:[20.1,.7,163.1],guarda:[20.05,.42,161.4],verso:[20.05,.4,161.4],dur:5.6,ora:1240,cast:scSoldi,voce:'Chi tiene il cortile prende i soldi di mezzo quartiere. Chi lo perde lavora per gli altri, oppure non lavora più.'},
 {da:[21.5,.75,168.6],a:[21.5,.7,167.8],guarda:[21.5,.75,160],verso:[21.5,.8,161],dur:5.6,ora:1385,cast:scEntrano,voce:'Ieri sera alle undici, mentre cambiava la guardia, è entrato San Donato. Se restano lì, a Rancitelli il Ponte è finito.'}];
/* il piano della cassa: chi c'è, quali ponti sono chiusi, da dove si torna */
function scBar(C){[[40.6,186.2],[42.4,186.6],[44.3,186.3]].forEach(([x,z],i)=>cUomo(C,verdi,x,z,42.5+i,190));const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.26,.24),new THREE.MeshStandardMaterial({color:col('#1f5fa8'),roughness:.8}));m.position.set(42.5,.14,185.75);m.castShadow=true;scene.add(m);C.push(m);return()=>{}}
function scPonti(C){const L=[cAuto(C,'pantera','#1d4ed8',82,145.4,1.35),cAuto(C,'gazzella','#101e36',82,143.8,1.35)];cUomo(C,{shirt:'#2b3f73',pants:'#1c2541',cap:'#1c2541'},81.4,143.2,81.4,140,true);cUomo(C,{shirt:'#151b28',pants:'#151b28',cap:'#151b28'},82.8,143.5,82,140,true);return t=>{for(const g of L)for(const z of g.userData.sir)z.mt.emissiveIntensity=Math.sin(t*13+z.ph*Math.PI)>0?3.2:.1}}
function scOvest(C){const a=cAuto(C,'alfetta','#2b2f38',47.6,149,0);if(a.userData.beam)a.userData.beam.visible=true;return(t,dt)=>{const V=4.2;a.position.z=149-V*t;updateCarWheels(a,V,0,dt)}}
function scEsca(C){const a=cAuto(C,'fiat131','#8a1c1c',37.4,190,Math.PI),b=[cAuto(C,'pantera','#1d4ed8',37.4,184.6,Math.PI),cAuto(C,'gazzella','#101e36',37.2,181.6,Math.PI)];for(const g of[a,...b])if(g.userData.beam)g.userData.beam.visible=true;return(t,dt)=>{const V=6.4;[a,...b].forEach((g,i)=>{g.position.z=[184,178.6,175.6][i]+V*t;updateCarWheels(g,V,0,dt)});for(const g of b)for(const z of g.userData.sir)z.mt.emissiveIntensity=Math.sin(t*15+z.ph*Math.PI)>0?3.2:.1;return[37.3,.45,(a.position.z+b[0].position.z)/2]}}
const FILM_CASSA=[
 {da:[45.6,1.5,190.4],a:[44.4,1.1,189.2],guarda:[42.4,.7,185.6],verso:[42.4,.6,185.6],dur:5.2,ora:1410,cast:scBar,voce:'Il Bar Totocalcio. Sono in quattro, e il borsone sta davanti alla porta. Con te entrano quattro dei nostri: lascia sparare loro.'},
 {da:[77.2,2.9,150],a:[77.9,2.3,149.2],guarda:[81.8,.4,144.6],verso:[81.8,.5,144.6],dur:5.2,ora:1415,cast:scPonti,vuota:true,voce:'Appena tocchi i soldi chiudono i ponti del centro. Di là non si passa, non ci provare.'},
 {da:[51.6,3.4,149.4],a:[51.2,2.8,146.4],guarda:[47.6,.4,145.6],verso:[47.7,.4,140.5],dur:5.2,ora:1418,cast:scOvest,vuota:true,voce:'Il ponte a ovest invece non lo guarda nessuno. Passi il fiume lì, poi su fino a Zanni.'},
 {da:[38.9,1.5,199],a:[38.9,1.3,199.6],guarda:[37.3,.4,189],verso:[37.3,.4,196],dur:5.2,ora:1420,cast:scEsca,vuota:true,voce:'Le volanti che hai dietro se le porta via la seconda macchina. Tu non girarti: guida e basta.'}];
for(const s of FILM_CASSA){s.chi='IL SARACENO';s.fermo=true}
for(const s of FILM_CORTILE){s.chi='IL SARACENO';s.fermo=s.vuota=true}
async function filmato(shots,musica){if(location.hash==='#senzafilm'||INTRO)return;const via=PEDS.filter(p=>p.p.g.visible&&!p.dead);for(const p of via)p.p.g.visible=false;try{await introCutscene(shots,musica)}catch(e){guasto(e);if(INTRO){INTRO.done=()=>{};introFine()}}finally{for(const p of via)p.p.g.visible=true}}
