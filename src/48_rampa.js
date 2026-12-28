/* ===================== IL SALTO DEL FIUME: la rampa di legno accanto al ponte del parco =====================
   Rincorsa di venti caselle nel parco dei Colli, rampa sulla riva nord, atterraggio sul lungofiume sud, passando sopra l'Asse Attrezzato.
   Sotto i 55 all'ora non si arriva: giù nel fiume, e ci si risveglia al Santo Spirito. La rincorsa la disegna mappa.js. */
const RAMPA={x0:36,x1:38,za:136.9,zb:139.95,h:1.05,arrivo:149.15,min:55,su:2.6,T:1.25};
const zonaRampa=(x,z)=>x>=RAMPA.x0&&x<RAMPA.x1&&z>=116&&z<=139;
const rampaY=(x,z)=>x>RAMPA.x0-.1&&x<RAMPA.x1+.1&&z>RAMPA.za&&z<RAMPA.zb+.6?RAMPA.h*clamp((z-RAMPA.za)/(RAMPA.zb-RAMPA.za),0,1):0;
{const R=RAMPA,g=new THREE.Group(),L=R.zb-R.za,A=Math.atan2(R.h,L),l=Math.hypot(L,R.h),xm=(R.x0+R.x1)/2,gb=new HDX.GB({color:true}),M=HDX.mtx,q=(w,h,d,x,y,z,c,rx,ry,rz)=>gb.add(new THREE.BoxGeometry(w,h,d),M(x,y,z,rx||0,ry||0,rz||0),col(c));
 // assi, una sì e una no più chiara; travi, cavalletti, sponde a strisce
 const N=16;for(let i=0;i<N;i++){const t=(i+.5)/N;q(1.98,.05,l/N*.93,xm,R.h*t-.02,R.za+L*t,i%4===3?'#d9a441':i%2?'#a87645':'#946539',-A)}
 for(const x of[R.x0+.12,xm,R.x1-.12]){q(.1,.12,l,x,R.h/2-.11,(R.za+R.zb)/2,'#6b4526',-A);for(const t of[.45,.72,.97])q(.1,R.h*t,.1,x,R.h*t/2-.05,R.za+L*t,'#5a3a20')}
 for(const t of[.72,.97])q(1.9,.07,.07,xm,R.h*t*.45,R.za+L*t,'#6b4526',0,0,.18);
 for(const x of[R.x0+.02,R.x1-.02])for(let i=0;i<8;i++){const t=(i+.5)/8;q(.06,.16,l/8,x,R.h*t+.08,R.za+L*t,i%2?'#c0262d':'#efe9da',-A)}
 for(const x of[35.5,38.5])for(const z of[137.5,138.5]){q(.34,.46,.92,x,.23,z,z<138?'#d8d3c6':'#c0262d');q(.2,.12,.92,x,.5,z,'#b9b4aa')}
 const m=new THREE.Mesh(gb.geometry(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85}));m.castShadow=m.receiveShadow=true;g.add(m);
 const piano=(w,h,cw,ch,dis,x,y,z,rx,ry,luce)=>{const c=canvas(cw,ch),k=c.getContext('2d');dis(k,cw,ch);const t=tex(c),q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.8,depthWrite:false,side:THREE.DoubleSide,emissive:new THREE.Color(1,1,1),emissiveMap:t,emissiveIntensity:luce||0}));q.position.set(x,y,z);q.rotation.set(rx,ry||0,0,'YXZ');g.add(q);return q};
 // frecce gialle a terra lungo la rincorsa
 for(let z=119;z<136;z+=3.4)piano(1.3,1.3,128,128,(k,w,h)=>{k.strokeStyle='#ffcf3f';k.lineWidth=20;k.lineJoin='miter';k.beginPath();k.moveTo(18,30);k.lineTo(w/2,88);k.lineTo(w-18,30);k.stroke()},xm,.035,z,-Math.PI/2,0,.1);
 // un cartello solo, di legno, accanto alla rincorsa: davanti lo legge chi arriva in macchina, sul retro inclinato chi guarda dall'alto. Niente velocità: la scopre chi salta
 RAMPA.segni=[];{const dis=(k,w,h)=>{k.fillStyle='#8a5a30';k.fillRect(0,0,w,h);for(let i=0;i<4;i++){k.fillStyle=i%2?'rgba(40,20,5,.16)':'rgba(255,220,170,.07)';k.fillRect(0,h*i/4,w,h/4);k.fillStyle='rgba(30,14,4,.6)';k.fillRect(0,h*i/4,w,4)}k.strokeStyle='rgba(40,20,5,.28)';k.lineWidth=2;for(let i=0;i<26;i++){const y=(i*37.7)%h;k.beginPath();k.moveTo((i*91)%w,y);k.lineTo((i*91)%w+90,y+3);k.stroke()}
   const F='"Comic Sans MS","Marker Felt",cursive';k.textAlign='center';k.textBaseline='middle';k.fillStyle='#ffd23f';k.font='bold 78px '+F;k.fillText('ATTENZIONE PERICOLO',w/2,h*.21,w-50);k.fillStyle='#fff3cf';k.font='bold 74px '+F;k.fillText('ASSOLUTAMENTE',w/2,h*.52,w-50);k.fillText('VIETATO SALTARE',w/2,h*.8,w-50)},X=39.7,Z=123.4;
  const leg=(w,h,d,x,y,z,rx)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:col('#5a3a20'),roughness:.9}));m.position.set(x,y,z);m.rotation.x=rx||0;m.castShadow=true;g.add(m)};for(const d of[-1.05,1.05])leg(.1,1.75,.1,X+d,.87,Z);leg(2.6,1.16,.06,X,1.2,Z-.09);leg(2.6,1.16,.05,X,1.36,Z+.44,-.8);
  piano(2.5,1.08,768,332,dis,X,1.2,Z-.125,0,Math.PI,.2).material.side=THREE.FrontSide;piano(2.5,1.08,768,332,dis,X,1.39,Z+.463,-.8,0,.16).material.side=THREE.FrontSide}
 g.userData.hd=1;scene.add(g);
 if(HDX.BLOCCHI)for(const x of[35,38])for(const z of[137,138])HDX.BLOCCHI.add(z*W+x)}
/* chi passa sul ciglio stacca: il volo è una parabola sola, calcolata alla partenza, così finisce sempre dove deve */
function rampaStacca(v,dt){if(v.volo||S.ph==='dead')return false;const vz=-Math.cos(v.ang)*v.vf;if(vz<.6||v.x<RAMPA.x0-.05||v.x>RAMPA.x1+.05||v.z<RAMPA.za+.6||v.z>RAMPA.zb+.4||v.z+v.s.l*.5+vz*dt<RAMPA.zb-.1)return false;
 const kmh=Math.round(Math.abs(v.vf)/v.s.vmax*kmhDi(v.id)),ok=kmh>=RAMPA.min;v.volo={t:0,ok:v===PL.car?ok:!v.sbaglia,kmh,x:v.x,z:v.z,y:Math.max(.35,rampaY(v.x,v.z)),v:v.vf,a:v.ang,su:0};v.vl=0;v.pvx=v.pvz=0;if(ok){sfx.hit&&sfx.hit();noise(1.1,500,.5,.07,'bandpass')}return true}
function schizzi(x,z,n,f){for(let i=0;i<n;i++)sp3(x+rnd(-.7,.7),HDX.LIVELLO+.05,z+rnd(-.8,.8),rnd(-1.4,1.4)*f,(1.6+Math.random()*2.4)*f,rnd(-1.4,1.4)*f,.85,.92,1,.17,1,1)}
function voloTick(v,dt){const w=v.volo,R=RAMPA,g=v.g;w.t+=dt;g.rotation.order='YXZ';
 if(w.ok){const k=Math.min(1,w.t/R.T),a=Math.sqrt(2*R.su),b=Math.sqrt(2*(R.su+w.y)),G=Math.pow((a+b)/R.T,2),V0=a*Math.sqrt(G),y=Math.max(0,w.y+V0*w.t-G*w.t*w.t/2),xf=clamp(w.x,36.5,37.5),e=k*k*(3-2*k);
  v.x=w.x+(xf-w.x)*e;v.z=w.z+(R.arrivo-w.z)*k;v.ang=w.a+wrapA(Math.PI-w.a)*e;v.vf=w.v;g.position.set(v.x,y,v.z);g.rotation.set(clamp((V0-G*w.t)*.055,-.34,.32),v.ang,Math.sin(k*Math.PI)*.07);
  if(k>=1){v.volo=null;g.rotation.set(0,v.ang,0);v.vf=Math.max(5,w.v*.82);if(!fitsV(v,v.x,v.z,v.ang)){const q=freeRoadNear({x:Math.floor(v.x),z:Math.floor(v.z)});v.x=q[0];v.z=q[1]}for(const o of VEH)if(o!==v&&Math.abs(o.x-v.x)<1.6&&Math.abs(o.z-v.z)<2.2){o.passa=.6;o.offeso=1}
   shake(.32);sfx.crash(.45);for(let i=0;i<22;i++)sp3(v.x+rnd(-.5,.5),.08,v.z+rnd(-.9,.9),rnd(-3,3),.6+Math.random()*2,rnd(-1,3),1,.75,.35,.05,.4,1);
   if(v!==PL.car)return;if(GARA.on)garaOltre();S.salti=(S.salti||0)+1;const rec=w.kmh>(S.saltoRec||0);if(rec)S.saltoRec=w.kmh;big('NGULO DA PAZZI');saltoContato();toast('Fiume saltato a '+w.kmh+' all\'ora'+(S.salti>1?rec?': il tuo record.':'. Il record è '+S.saltoRec+'.':'. Sotto, il traffico dell\'Asse fa finta di niente.'))}}
 else{const vv=Math.max(1.5,Math.abs(w.v)*.62);if(!w.giu){v.z=Math.min(144.4,v.z+vv*dt);w.vy=(w.vy||0)-10*dt;w.y+=w.vy*dt;w.p=Math.max(-1.05,(w.p||.2)-dt*2.1);if(w.y<=HDX.LIVELLO+.1){w.giu=.001;sfx.splash();schizzi(v.x,v.z,50,1.2);shake(.2);if(v===PL.car){big('GLU GLU');if(GARA.on)S.flags.garaKo=(S.flags.garaKo||0)+1;rampaPesca(v,w.kmh)}else toast((v.nome?'Uno di loro':'Uno')+' ha staccato troppo piano: adesso è nel fiume. Nuota.')}}
  else{w.giu+=dt;if(v!==PL.car&&w.giu>2.6){killVeh(v);return}w.y=Math.max(-2.6,w.y-dt*.75);w.p+=(-.35-w.p)*Math.min(1,dt*2);if(Math.random()<dt*26)schizzi(v.x,v.z,1,.45)}
  g.position.set(v.x,w.y,v.z);g.rotation.set(w.p||0,v.ang,(w.giu||0)*.12)}}
/* in acqua: ospedale, come quando si va a terra. L'Alfetta dell'agguato serve ancora: la ripescano e la lasciano sul viale del parco */
function rampaPesca(v,kmh){const prev=S.ph;S.wasted++;S.ph='dead';setTimeout(()=>{if(!S||S.ph!=='dead')return;const tieni=M.alf===v;v.volo=null;v.g.rotation.set(0,v.ang,0);if(PL.car===v){v.vf=v.vl=0;v.x=29.9;v.z=128;exitCar()}if(!tieni&&VEH.includes(v))killVeh(v);respawn('ospedale','Ti hanno ripescato i vigili del fuoco. Andavi a '+kmh+': a quella velocità si parcheggia, non si salta.',prev)},2600)}
