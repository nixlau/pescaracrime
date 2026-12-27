/* ---------- palazzi: le palette di atto3 (i palazzi veri li costruisce l'HD dalla pianta BUILD) ---------- */
const PAL=[['#d9b77e','#a77f4a'],['#e3a28a','#b36a55'],['#efe6d2','#b9ab8c'],['#c9c4bb','#8f877a'],['#f0d98c','#bd9f4f'],['#c97b5a','#8e4d36']];
const FL=0.75;
const SIDE=[],TOPM=[],ROOFS=[],facMats=[];
function quad(P,N,U,a,b,c,d,n,uw,vh){P.push(...a,...b,...c,...a,...c,...d);for(let i=0;i<6;i++)N.push(...n);U.push(0,0,uw,0,uw,vh,0,0,uw,vh,0,vh)}
/* lo stadio Adriatico di base: il modulo HD toglie il blocco e rifà gli spalti, campo e bandiere scendono a terra */
{const b=BUILD.find(x=>x.id==='stadio');if(b){const w=b.x1-b.x0+1,d=b.z1-b.z0+1,h=b.fl*FL;
 const sc=mkCanvas(64,64),sg=sc.getContext('2d');for(let i=0;i<8;i++){sg.fillStyle=i%2?'#ffffff':'#5dade2';sg.fillRect(i*8,0,8,64)}const st=tex(sc);st.wrapS=st.wrapT=THREE.RepeatWrapping;st.repeat.set(3,1);const sm=new THREE.MeshLambertMaterial({map:st});
 const m=new THREE.Mesh(new THREE.BoxGeometry(w-0.04,h,d-0.04),sm);m.position.set(b.x0+w/2,h/2,b.z0+d/2);scene.add(m);
 const pole=new THREE.MeshLambertMaterial({color:0xdddddd});for(const[fx,fz]of[[b.x0,b.z0],[b.x1+1,b.z0],[b.x0,b.z1+1],[b.x1+1,b.z1+1],[b.x0+w/2,b.z0],[b.x0+w/2,b.z1+1]]){const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.4,5),pole);pl.position.set(fx,h+0.7,fz);scene.add(pl);
  const fc=mkCanvas(32,20),fg=fc.getContext('2d');fg.fillStyle='#ffffff';fg.fillRect(0,0,32,20);fg.fillStyle='#5dade2';fg.fillRect(0,0,16,20);const fl=new THREE.Mesh(new THREE.PlaneGeometry(0.7,0.45),new THREE.MeshLambertMaterial({map:tex(fc),side:THREE.DoubleSide}));fl.position.set(fx+0.36,h+1.2,fz);scene.add(fl)}
 const pit=new THREE.Mesh(new THREE.PlaneGeometry(w-2.2,d-2.2),new THREE.MeshLambertMaterial({color:0x3f8f3a}));pit.rotation.x=-Math.PI/2;pit.position.set(b.x0+w/2,h+0.02,b.z0+d/2);scene.add(pit);
 const lc=mkCanvas(128,192),lg=lc.getContext('2d');lg.strokeStyle='#fff';lg.lineWidth=3;lg.strokeRect(6,6,116,180);lg.beginPath();lg.moveTo(6,96);lg.lineTo(122,96);lg.stroke();lg.beginPath();lg.arc(64,96,18,0,7);lg.stroke();lg.strokeRect(34,6,60,26);lg.strokeRect(34,160,60,26);lg.fillStyle='#5dade2';lg.font='bold 15px Bungee,sans-serif';lg.textAlign='center';lg.fillText('PESCARA',64,60);lg.fillStyle='#fff';lg.fillText('DELFINO',64,140);
 const ln=new THREE.Mesh(new THREE.PlaneGeometry(w-2.4,d-2.4),new THREE.MeshBasicMaterial({map:tex(lc),transparent:true}));ln.rotation.x=-Math.PI/2;ln.position.set(b.x0+w/2,h+0.03,b.z0+d/2);scene.add(ln)}}

/* alberi, palme, ombrelloni, lampioni (l'HD li sostituisce o li rifinisce) */
const green=new THREE.MeshLambertMaterial({color:0x2f5a2c}),trunk=new THREE.MeshLambertMaterial({color:0x6b4a2f});
const palmLeaf=new THREE.MeshLambertMaterial({color:0x3f8f3a});
const PALMS=[[46,31],[48,31],[46,35],[48,35],[49,33]].map(([x,z])=>[MX(x),MZ(z)]).concat([[85,96],[90,96]]); // le ultime due: lato sud di Piazza Salotto
/* trabocchi */
const wood=new THREE.MeshLambertMaterial({color:0x7a5230}),netMat=(()=>{const c=mkCanvas(64,64),g=c.getContext('2d');g.strokeStyle='#e8e2d0';g.lineWidth=1.5;for(let i=0;i<=64;i+=8){g.beginPath();g.moveTo(i,0);g.lineTo(i,64);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(64,i);g.stroke()}return new THREE.MeshLambertMaterial({map:tex(c),transparent:true,side:THREE.DoubleSide,depthWrite:false})})();
function trabocco(x0,z0){const grp=new THREE.Group();const B=(w,h,d,x,y,z,rz=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wood);m.position.set(x,y,z);m.rotation.z=rz;grp.add(m);return m};
 B(3,0.1,2,0,0.45,0);for(const[dx,dz]of[[-1.4,-0.9],[1.4,-0.9],[-1.4,0.9],[1.4,0.9]])B(0.08,0.9,0.08,dx,0,dz);
 B(1.1,0.7,0.9,-0.6,0.85,0.2);B(1.3,0.08,1.1,-0.6,1.24,0.2);
 for(const dx of[-0.7,0.7]){const a=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.07,3.4),wood);a.position.set(dx,1.3,-2.2);a.rotation.x=-0.28;grp.add(a)}
 const net=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),netMat);net.rotation.x=-Math.PI/2;net.position.set(0,0.35,-3.6);grp.add(net);
 for(const dx of[-0.75,0.75]){const r=new THREE.Mesh(new THREE.BoxGeometry(0.04,1.4,0.04),wood);r.position.set(dx,1.05,-3.7);grp.add(r)}
 grp.position.set(MX(x0)+1.5,-.42,MZ(z0)+1);scene.add(grp)}
trabocco(52,88);trabocco(56,88);
/* ombrelloni sulla spiaggia: è luglio */
const umb=[0xe74c3c,0x2e86c1,0xf1c40f,0x16a085];
const UMB={cone:new THREE.ConeGeometry(0.62,0.32,8,1,true),pole:new THREE.CylinderGeometry(0.025,0.025,1.2,5),tip:new THREE.SphereGeometry(0.05,6,4),white:new THREE.MeshLambertMaterial({color:0xf4f1ea}),mats:umb.map(c=>{const cv=mkCanvas(64,8),g=cv.getContext('2d');for(let i=0;i<8;i++){g.fillStyle=i%2?'#f4f1ea':'#'+c.toString(16).padStart(6,'0');g.fillRect(i*8,0,8,8)}return new THREE.MeshLambertMaterial({map:tex(cv),side:THREE.DoubleSide})})};
const umbrella=(x,z)=>{const u=new THREE.Group();const top=new THREE.Mesh(UMB.cone,pick(UMB.mats));top.position.y=1.12;top.rotation.y=Math.random()*6;u.add(top,new THREE.Mesh(UMB.pole,UMB.white));u.children[1].position.y=0.6;const tip=new THREE.Mesh(UMB.tip,UMB.white);tip.position.y=1.3;u.add(tip);u.position.set(x+.5,0,z+.5);u.rotation.z=(Math.random()-.5)*0.12;scene.add(u)};
for(let z=MZ(2);z<MZ(150);z+=3)for(const x of(z<MZ(86)?[MX(48),MX(49)]:z>MZ(100)?[MX(52),MX(53)]:[])){if(z>=MZ(24)&&z<=MZ(38))continue;umbrella(x,z)}
for(let z=2;z<OZ;z+=3)for(const x of[MX(48),MX(49)])if(T(x,z)==='B')umbrella(x,z); // la spiaggia continua a nord
const lampMat=new THREE.MeshLambertMaterial({color:0xfff2c0,emissive:0xffd27a,emissiveIntensity:0});
const LZ1=MZE(35),LZ2=MZ(38);for(let x=MX(25);x<=MX(43);x+=3)for(const z of[LZ1,LZ2]){if(T(x,z)!=='W')continue;const p=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.6,5),new THREE.MeshLambertMaterial({color:0x333333}));p.position.set(x+.5,0.8,z+(z===LZ1?0.85:0.15));const l=new THREE.Mesh(new THREE.SphereGeometry(0.14,8,6),lampMat);l.position.set(x+.5,1.65,z+(z===LZ1?0.85:0.15));scene.add(p,l)}

/* parco Florida (a nord di piazza Salotto): campo da tennis, palco dell'orchestra, lampadine */
{const clay=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.5),new THREE.MeshLambertMaterial({color:0xb5532f}));clay.rotation.x=-Math.PI/2;clay.position.set(MX(36.1),0.02,MZ(22.6));scene.add(clay);
 const ln=new THREE.Mesh(new THREE.PlaneGeometry(1.25,2.2),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true}));ln.rotation.x=-Math.PI/2;ln.position.set(MX(36.1),0.03,MZ(22.6));scene.add(ln);
 const net=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.25,0.04),new THREE.MeshLambertMaterial({color:0xeeeeee}));net.position.set(MX(36.1),0.13,MZ(22.6));scene.add(net);
 const st=new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.75,0.3,16),new THREE.MeshLambertMaterial({color:0xe8dcc0}));st.position.set(MX(36.6),0.15,MZ(26.6));scene.add(st);
 const rf=new THREE.Mesh(new THREE.ConeGeometry(0.95,0.6,16),new THREE.MeshLambertMaterial({color:0xc0392b}));rf.position.set(MX(36.6),1.5,MZ(26.6));scene.add(rf);
 for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.2,5),new THREE.MeshLambertMaterial({color:0xffffff}));c.position.set(MX(36.6)+Math.cos(i*1.57+0.78)*0.6,0.85,MZ(26.6)+Math.sin(i*1.57+0.78)*0.6);scene.add(c)}
 for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,4),lampMat);b.position.set(MX(34.05),1.4+Math.sin(i*0.9)*0.1,MZ(21.2)+i*0.47);scene.add(b)}}
/* villa De Riseis: fontana nel giardino */
{const f=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.8,0.25,16),new THREE.MeshLambertMaterial({color:0xd9d2c0}));f.position.set(MX(28.5),0.12,MZ(74.5));const w=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.6,0.05,16),new THREE.MeshLambertMaterial({color:0x5fa8c8}));w.position.set(MX(28.5),0.26,MZ(74.5));scene.add(f,w)}
/* monumento ai caduti in piazza Primo Maggio */
{const stone=new THREE.MeshLambertMaterial({color:0xd9d2c0}),bronze=new THREE.MeshLambertMaterial({color:0x5b6b4f});
 const a=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.4,1.2),stone);a.position.set(MX(41.5),0.2,MZ(40));const b=new THREE.Mesh(new THREE.BoxGeometry(0.6,1.4,0.6),stone);b.position.set(MX(41.5),1.1,MZ(40));const c=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.25,0.8,8),bronze);c.position.set(MX(41.5),2.2,MZ(40));scene.add(a,b,c)}
/* lungofiume sud e nord: ringhiere sul fiume e lampioni (coordinate di atto3, spostate) — l'HD li rifà in ghisa */
const LUNGOFIUME_RIVE=new THREE.Group();LUNGOFIUME_RIVE.userData.lungofiume=1;
{const met=new THREE.MeshLambertMaterial({color:0x6f7a82}),add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x+OX,y,z+OZ);o.userData.lungofiume=1;LUNGOFIUME_RIVE.add(o);return o};
 const ringhiera=(xa,za,xb,zb)=>{const l=Math.hypot(xb-xa,zb-za),cx=(xa+xb)/2,cz=(za+zb)/2,ry=Math.atan2(xb-xa,zb-za);for(const[y,s]of[[.5,.05],[.28,.04]]){const o=add(new THREE.BoxGeometry(s,s,l),met,cx,y,cz);o.rotation.y=ry}
  const n=Math.max(1,Math.round(l/.5));for(let i=0;i<=n;i++)add(new THREE.BoxGeometry(.05,.5,.05),met,xa+(xb-xa)*i/n,.25,za+(zb-za)*i/n)};
 // dal ponte della ferrovia al porto canale la ringhiera segue la riva della mappa: un tratto per ogni bordo fra terra e acqua
 {const terra=(x,z)=>'WR'.includes(G[z][x])&&!BRIDGES.has(z*W+x),acqua=(x,z)=>G[z][x]==='V',E=.06,X0=OX+5,X1=OX+41;let luce=0;
  const lampione=(x,z)=>{add(new THREE.BoxGeometry(.05,1.15,.05),met,x-OX,.58,z-OZ);add(new THREE.SphereGeometry(.1,8,6),lampMat,x-OX,1.17,z-OZ)};
  for(let z=RZ0-1;z<=RZ1+12;z++)for(const s of[1,-1]){let a=-1;for(let x=X0;x<=X1;x++){const ok=x<X1&&terra(x,z)&&acqua(x,z+s);if(ok&&a<0)a=x;if(!ok&&a>=0){const e=(s>0?z+1-E:z+E);ringhiera(a-OX,e-OZ,x-OX,e-OZ);if(x-a>=2&&++luce)lampione((a+x)/2,e-s*.12);a=-1}}}
  for(let x=X0;x<X1;x++)for(const s of[1,-1]){let a=-1;for(let z=RZ0-1;z<=RZ1+13;z++){const ok=z<=RZ1+12&&terra(x,z)&&acqua(x+s,z);if(ok&&a<0)a=z;if(!ok&&a>=0){const e=(s>0?x+1-E:x+E);ringhiera(e-OX,a-OZ,e-OX,z-OZ);a=-1}}}}
 // Pescara Crime: il lungofiume nuovo a ovest, stessa ringhiera in ghisa e stessi lampioni di quello di Dino Volante
 for(const[zw,zv,edge,lo]of[[RZ0-1,RZ0,RZ0-0.06,-0.12],[RZ1+1,RZ1,RZ1+1.06,0.12]]){let a=-1;
  for(let x=0;x<=OX;x++){const ok=x<OX&&G[zw][x]==='W'&&G[zv][x]==='V'&&!(zw<RZ0&&x>=36&&x<=37);if(ok&&a<0)a=x;
   if(!ok&&a>=0){ringhiera(a-OX,edge-OZ,x-OX,edge-OZ);for(let lx=a+2;lx<x-1;lx+=6){add(new THREE.BoxGeometry(.05,1.15,.05),met,lx+.5-OX,.58,edge+lo-OZ);add(new THREE.SphereGeometry(.1,8,6),lampMat,lx+.5-OX,1.17,edge+lo-OZ)}a=-1}}}
 scene.add(LUNGOFIUME_RIVE)}

/* sprite piatti del gioco base (qui non si usano: le persone e le auto 3D le fa il gioco con l'HD) */
function flat(c,w,d){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({map:tex(c),transparent:true,alphaTest:0.1}));m.rotation.x=-Math.PI/2;const g=new THREE.Group();g.add(m);return g}
function personC(o){return mkCanvas(32,32)}
function carC(col){return mkCanvas(36,64)}
