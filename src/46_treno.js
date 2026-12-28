/* ===================== il treno: la vecchia linea a raso, con i passaggi a livello (fino al 1988) ===================== */
const TRENO=(()=>{const RX=WORLD.RAILX+1,CR=WORLD.CROSS,V=13,GAP=0.35,L1=5.2,LC=6.6,NC=5,LEN=L1+NC*(LC+GAP),g=new THREE.Group();g.visible=false;scene.add(g);
 const side=(fn,w,h)=>{const c=canvas(w,h),q=c.getContext('2d');fn(q,w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
 // carrozze grigio ardesia, finestrini illuminati di sera
 const win=(q,w,h,lit)=>{for(let i=0;i<11;i++){const x=w*(.09+i*.0755);q.fillStyle=lit?(i%4===2?'#000':'#ffdf9e'):'#1a232c';q.fillRect(x,h*.24,w*.052,h*.27)}};
 const cT=side((q,w,h)=>{q.fillStyle='#5b6670';q.fillRect(0,0,w,h);q.fillStyle='#c9c2ae';q.fillRect(0,h*.56,w,h*.035);q.fillStyle='#4a545d';q.fillRect(0,h*.86,w,h*.14);win(q,w,h);q.fillStyle='#3f4850';for(const x of[.02,.93]){q.fillRect(w*x,h*.18,w*.045,h*.68);q.fillStyle='#1a232c';q.fillRect(w*(x+.01),h*.25,w*.025,h*.22);q.fillStyle='#3f4850'}},1024,200),cE=side((q,w,h)=>{q.fillStyle='#000';q.fillRect(0,0,w,h);win(q,w,h,true)},1024,200);
 const lT=side((q,w,h)=>{q.fillStyle='#8d8f90';q.fillRect(0,0,w,h);q.fillStyle='#23457c';q.fillRect(0,h*.2,w,h*.38);q.fillStyle='#d9d4c4';q.fillRect(0,h*.58,w,h*.04);q.fillStyle='#141b22';for(const x of[.03,.89])q.fillRect(w*x,h*.24,w*.08,h*.26);for(let i=0;i<6;i++)q.fillRect(w*(.2+i*.11),h*.27,w*.07,h*.18);q.fillStyle='#5a5d60';q.fillRect(0,h*.88,w,h*.12)},1024,200);
 const M=o=>new THREE.MeshStandardMaterial(Object.assign({roughness:0.55,metalness:0.25},o)),mC=M({map:cT,emissiveMap:cE,emissive:new THREE.Color(1,.82,.5),emissiveIntensity:0}),mL=M({map:lT}),roof=M({map:side((q,w,h)=>{q.fillStyle='#e4e2da';q.fillRect(0,0,w,h);for(let i=0;i<26;i++){q.fillStyle=i%2?'#d5d3cb':'#efede6';q.fillRect(0,i*h/26,w,h/52)}q.fillStyle='#e0701f';q.fillRect(w*.05,0,w*.17,h);q.fillRect(w*.78,0,w*.17,h);q.fillStyle='#6d7275';for(let i=0;i<7;i++){q.beginPath();q.ellipse(w/2,h*(.08+i*.14),w*.13,h*.018,0,0,7);q.fill()}q.fillStyle='#5a5f62';q.fillRect(0,0,w*.05,h);q.fillRect(w*.95,0,w*.05,h)},128,512),roughness:0.75}),dark=M({color:col('#1d1f22')}),front=M({color:col('#23457c')}),endM=M({color:col('#4a545d')}),lamp=new THREE.MeshBasicMaterial({color:new THREE.Color(4,3.4,2.2)}),red=new THREE.MeshBasicMaterial({color:new THREE.Color(2.5,.1,.05)});
 const B=(w,h,l,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,l),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
 // la testa è in z=0 e il convoglio sta in z>0 (si gira il gruppo per l'altro verso)
 B(1.26,0.86,L1,0,0.72,L1/2,[mL,mL,roof,dark,front,front]);B(1.0,0.12,L1*.8,0,1.2,L1/2,roof);B(1.1,0.26,L1*.94,0,0.2,L1/2,dark);
 for(const sx of[-.42,.42])B(.16,.12,.04,sx,.56,-.02,lamp);B(.8,.24,.03,0,.92,-.02,dark);
 for(const z of[1.1,4.1]){for(const a of[-1,1]){const p=B(.03,.03,.95,a*.22,1.42,z,dark);p.rotation.x=.45}B(.8,.03,.06,0,1.62,z+.42,dark)}
 for(let i=0;i<NC;i++){const z0=L1+GAP+i*(LC+GAP);B(1.24,0.82,LC,0,0.71,z0+LC/2,[mC,mC,roof,dark,endM,endM]);B(1.06,0.1,LC*.98,0,1.16,z0+LC/2,roof);B(1.0,0.22,LC*.9,0,0.2,z0+LC/2,dark);B(.5,.6,GAP+.1,0,.62,z0-GAP/2,dark)}
 for(const sx of[-.45,.45])B(.1,.1,.03,sx,.5,LEN+.01,red);
 const head=new THREE.SpotLight(0xffe6b8,0,26,.45,.6,1.2);head.position.set(0,.9,-.3);head.target.position.set(0,0,-12);g.add(head,head.target);
 // sbarre bianche e rosse, a coppie ai due lati di ogni passaggio, con il lampeggiante
 const bT=side((q,w,h)=>{for(let i=0;i<8;i++){q.fillStyle=i%2?'#f4f1ea':'#c81e1e';q.fillRect(i*w/8,0,w/8,h)}},256,16),bM=M({map:bT,roughness:.5,metalness:0}),bars=[],PALI=[],post=M({color:col('#8a8f94')}),segn=[];
 for(const[a,b]of CR)for(const[x,s]of[[WORLD.RAILX-.42,1],[WORLD.RAILX+2.42,-1]]){const w=b-a+1,pv=new THREE.Group();pv.position.set(x,.5,s>0?a-.12:b+1.12);const m=new THREE.Mesh(new THREE.BoxGeometry(w+.1,.09,.07),bM);m.rotation.y=Math.PI/2;m.position.z=s*(w/2+.05);m.castShadow=true;pv.add(m);scene.add(pv);
  const p=new THREE.Mesh(new THREE.BoxGeometry(.14,.95,.14),post);p.position.set(x,.47,s>0?a-.16:b+1.16);p.castShadow=true;scene.add(p);PALI.push(p);const lm=new THREE.MeshStandardMaterial({color:col('#7a1010'),emissive:col('#ff2010'),emissiveIntensity:0}),l=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),lm);l.position.set(x,1.02,p.position.z);scene.add(l);PALI.push(l);bars.push({pv,s,z:a});segn.push({lm,z:a})}
 let fase=0;const terra=[];for(const q of bars)terra.push(q.pv);terra.push(...PALI);
 let on=false,dir=1,z=0,wait=14,bell=0,rum=null,fis={};
 const span=()=>dir>0?[z-LEN,z]:[z,z+LEN]; // zone occupate dal convoglio, da nord a sud
 const chiuso=zz=>{if(!on||fase)return false;let c=null;for(const q of CR)if(zz>=q[0]&&zz<=q[1])c=q;if(!c)return false;const[a,b]=span();return dir>0?b>c[0]-V*4.2&&a<c[1]+2:a<c[1]+1+V*4.2&&b>c[0]-1};
 const tick=dt=>{const[px,pz]=ppos();
  if(fase===1)return; // cantiere: la linea è ferma, il servizio lo fanno gli autobus
  if(!on){wait-=dt;if(wait<=0){on=true;dir=Math.random()<.5?1:-1;z=dir>0?-12:HP+12;fis={};g.visible=true;g.rotation.y=dir>0?Math.PI:0}}
  if(on){z+=dir*V*dt;g.position.set(RX,fase?HDX.QUOTA:0,z);const[a,b]=span();if(dir>0?a>HP+14:b<-14){on=false;g.visible=false;wait=(fase?12:28)+Math.random()*(fase?16:30)}
   const nt=WORLD.night();mC.emissiveIntensity=nt*1.1;head.intensity=nt*5;
   // chi sta sui binari
   if(!fase){for(const v of[...VEH])if(v.kind!=='wreck'&&!v.sinking&&Math.abs(v.x-RX)<.63+v.s.w*.4&&v.z>a-.6&&v.z<b+.6){const mio=v===PL.car;v.pvx=(v.x>=RX?1:-1)*7;v.pvz=dir*6;explodeVeh(v);if(mio)toast('Il treno non frena per nessuno.')}
   for(const v of VEH)if(v.kind==='wreck'&&Math.abs(v.x-RX)<1.5&&v.z>a-1&&v.z<b+1){const s=v.x>=RX?1:-1;v.x+=s*6*dt;v.z+=dir*4*dt}
   for(const p of PEDS)if(!p.dead&&Math.abs(p.x-RX)<.78&&p.z>a-.3&&p.z<b+.3)pedHurt(p,300,false,[p.x>=RX?1:-1,dir*.5]);
   if(!PL.car&&S.ph!=='dead'&&Math.abs(PL.x-RX)<.78&&PL.z>a-.3&&PL.z<b+.3){toast('Il treno non frena per nessuno.');pHurt(300)}}}
  // sbarre, campanella, rumore
  const bl=Math.floor(performance.now()/350)%2;let vic=99;for(const q of bars){const c=chiuso(q.z),t=c?0:-q.s*1.35;q.pv.rotation.x+=(t-q.pv.rotation.x)*Math.min(1,dt*2.6)}for(const q of segn)q.lm.emissiveIntensity=chiuso(q.z)?(bl?4:.2):0;
  for(const q of CR)if(chiuso(q[0]))vic=Math.min(vic,Math.hypot(px-RX,pz-(q[0]+q[1]+1)/2));bell-=dt;if(vic<26&&bell<=0){bell=.5;const k=.03*Math.pow(1-vic/26,1.4);tone(1480,.2,'triangle',k);tone(1180,.2,'triangle',k,.24)}
  if(AC&&NOISE){if(on&&!rum){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),q=AC.createGain();s.buffer=NOISE;s.loop=true;f.type='lowpass';f.frequency.value=260;q.gain.value=0;s.connect(f);f.connect(q);q.connect(SFX);s.start();rum={s,f,q}}
   if(rum){const[a,b]=span(),d=on?Math.hypot(px-RX,Math.max(0,a-pz,pz-b)):99,k=Math.max(0,1-d/30);rum.q.gain.setTargetAtTime(.55*k*k*(.8+.2*Math.sin(performance.now()/70)),AC.currentTime,.08);if(on&&d<30&&!fis.f&&(dir>0?z<pz:z>pz)){fis.f=1;for(const t of[0,.55]){tone(370,.42,'sawtooth',.03*k+.006,t);tone(466,.42,'sawtooth',.025*k+.005,t)}}if(!on){const r=rum;rum=null;setTimeout(()=>{try{r.s.stop()}catch(_){}},500)}}}};
 return{tick,chiuso,fase(f){fase=f;on=false;g.visible=false;wait=6;for(const o of terra)o.visible=f<2;for(const q of bars)q.pv.rotation.x=-q.s*1.35},get on(){return on},get z(){return z},span,RX,LEN,V,parti(d){on=false;wait=0;if(d)setTimeout(()=>{},0)}}})();
