/* terreno */
const TS=Math.min(24,Math.floor(4096/Math.max(W,H)));
function paintGround(){const c=mkCanvas(W*TS,H*TS),g=c.getContext('2d');
 const spk=(x,y,w,h,cols,n)=>{for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.fillRect(x+Math.random()*w,y+Math.random()*h,2,2)}};
 for(let z=0;z<H;z++)for(let x=0;x<W;x++){const t=G[z][x],X=x*TS,Z=z*TS;
  if(t==='R'||t==='X'){g.fillStyle='#3d4045';g.fillRect(X,Z,TS,TS);spk(X,Z,TS,TS,['#47494f','#33363a'],18)}
  else if(t==='W'||t==='K'){const q=TS/2;g.fillStyle='#bdb3a2';g.fillRect(X,Z,TS,TS);g.strokeStyle='#a99f8e';g.lineWidth=1;g.strokeRect(X+.5,Z+.5,q,q);g.strokeRect(X+q+.5,Z+q+.5,q-1,q-1);g.strokeRect(X+q+.5,Z+.5,q-1,q);g.strokeRect(X+.5,Z+q+.5,q,q-1)}
  else if(t==='P'){g.fillStyle='#dcc8a0';g.fillRect(X,Z,TS,TS);g.fillStyle='#cdb68a';if((x+z)%2)g.fillRect(X+4,Z+4,TS-8,TS-8);spk(X,Z,TS,TS,['#e8d8b5'],6)}
  else if(t==='B'){g.fillStyle='#ecd59b';g.fillRect(X,Z,TS,TS);spk(X,Z,TS,TS,['#d9c07f','#f6e4b0'],14)}
  else if(t==='S'){g.fillStyle='#1f6f99';g.fillRect(X,Z,TS,TS)}
  else if(t==='V'){g.fillStyle='#3c7f86';g.fillRect(X,Z,TS,TS);spk(X,Z,TS,TS,['#4f949b'],6)}
  else if(t==='G'){g.fillStyle='#5b7d3e';g.fillRect(X,Z,TS,TS);spk(X,Z,TS,TS,['#4a6a32','#6c8f4a'],20)}
  else if(t==='F'){g.fillStyle='#6f9a4a';g.fillRect(X,Z,TS,TS);spk(X,Z,TS,TS,['#5f8a3e','#82ad5a'],14);if(z>MZ(60)?(x===MX(28)||z===MZ(74)):(x===MX(35)||z===MZ(24))){g.fillStyle='#d8c9a3';{const vx=z>MZ(60)?x===MX(28):x===MX(35),vz=z>MZ(60)?z===MZ(74):z===MZ(24);g.fillRect(vx?X+TS*.3:X,vz?Z+TS*.3:Z,vx?TS*.4:TS,vz?TS*.4:TS)}}}
  else if(t==='Q'){g.fillStyle='#1f6f99';g.fillRect(X,Z,TS,TS);g.fillStyle='#8a5a32';g.fillRect(X+1,Z+1,TS-2,TS-2);g.fillStyle='#6b4224';for(let i=0;i<TS;i+=5)g.fillRect(X+1,Z+i,TS-2,1)}
  else if(t==='T'){g.fillStyle='#7d7266';g.fillRect(X,Z,TS,TS);spk(X,Z,TS,TS,['#695f54','#91857a'],16)}
  if(t==='T'||t==='X'){g.fillStyle='#5a3f2a';for(let i=2;i<TS;i+=8)g.fillRect(X+2,Z+i,TS-4,3);g.fillStyle='#c9ccd0';g.fillRect(X+(x===RAILX?Math.round(TS*.68):Math.round(TS*.2)),Z,3,TS)}
  if(t==='W'){for(const[dx,dz,ex,ez,ew,eh]of[[0,-1,0,0,TS,3],[0,1,0,TS-3,TS,3],[-1,0,0,0,3,TS],[1,0,TS-3,0,3,TS]]){const n=T(x+dx,z+dz);if(n==='R'||n==='X'){g.fillStyle='#8e8678';g.fillRect(X+ex,Z+ez,ew,eh)}}}
  if(BRIDGES.has(z*W+x)){g.fillStyle='#d8d0c2';if(!BRIDGES.has(z*W+x-1)&&T(x-1,z)!=='R')g.fillRect(X,Z,4,TS);if(!BRIDGES.has(z*W+x+1)&&T(x+1,z)!=='R')g.fillRect(X+TS-4,Z,4,TS)}
 }
 g.fillStyle='#e9e4d6';
 for(const[x0,z0,x1,z1,o]of ROADS){if(o==='h'){const y=(z0+1)*TS;for(let x=x0;x<=x1;x++){if(T(x,z0-1)==='R'||T(x,z1+1)==='R'||T(x,z0)!=='R')continue;g.fillRect(x*TS+4,y-1,14,2)}}
  else{const xx=(x0+1)*TS;for(let z=z0;z<=z1;z++){if(T(x0-1,z)==='R'||T(x1+1,z)==='R'||T(x0,z)!=='R')continue;g.fillRect(xx-1,z*TS+4,2,14)}}}
 if(window.__groundExtra)window.__groundExtra(g,TS); // aggancio per i cambi della città durante il gioco (atto 3: Area di Risulta)
 g.save();g.font=`bold ${Math.round(TS*.42)}px 'Pixelify Sans',monospace`;g.fillStyle='rgba(233,228,214,.55)';g.textAlign='center';g.textBaseline='middle';
 for(const[n,x,z,o]of STREETS){g.save();g.translate(x*TS,z*TS);if(o==='v')g.rotate(-Math.PI/2);else if(o==='d')g.rotate(Math.atan2(21,31));g.fillText(n,0,0);g.restore()}g.restore();
 return c}
const groundC=paintGround();
const ground=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshLambertMaterial({map:tex(groundC)}));
ground.rotation.x=-Math.PI/2;ground.position.set(W/2,0,H/2);scene.add(ground);
const outer=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshLambertMaterial({color:0x4d6038}));
outer.rotation.x=-Math.PI/2;outer.position.set(W/2,-0.02,H/2);scene.add(outer);
const seaC=mkCanvas(128,128);{const g=seaC.getContext('2d');g.fillStyle='#1d6a93';g.fillRect(0,0,128,128);g.strokeStyle='#5fb3d6';g.lineWidth=2;for(let i=0;i<14;i++){const x=Math.random()*128,y=Math.random()*128;g.beginPath();g.arc(x,y,8,Math.PI*1.1,Math.PI*1.9);g.stroke()}}
const seaT=tex(seaC);seaT.wrapS=seaT.wrapT=THREE.RepeatWrapping;seaT.repeat.set(40,(H+260)/4);
const sea=new THREE.Mesh(new THREE.PlaneGeometry(160,H+260),new THREE.MeshLambertMaterial({map:seaT}));
sea.rotation.x=-Math.PI/2;sea.position.set(W+80,0.01,H/2);scene.add(sea);
