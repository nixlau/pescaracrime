/* ---------- lotti per quartiere: Zanni basso e grigio (officine e capannoni), Colli con le villette,
   Rancitelli e San Donato con le case popolari più alte ---------- */
const zoneOf=(x,z)=>z>=HP+44?(x<60?'milano':'londra'):x>=OX&&z>=OZ?'centro':(z<OZ||(x<OX&&z<40))?'zanni':(x<OX&&z<RZ0)?(x<46?'colli':'ovest'):'peri';
{const zr=(()=>{let s=1982;return()=>{s=(s*16807)%2147483647;return s/2147483647}})();
 for(const b of BUILD){if(b.id)continue;const zn=zoneOf((b.x0+b.x1+1)/2,(b.z0+b.z1+1)/2);
  if(zn==='zanni'){b.fl=zr()<0.7?1:2;b.col=zr()<0.6?3:zr()<0.5?2:0}
  else if(zn==='colli'){b.fl=zr()<0.6?1:2;b.col=[0,1,2,4][Math.floor(zr()*4)]}
  else if(zn==='ovest'){b.fl=2+Math.floor(zr()*3)}
  else if(zn==='milano'){b.fl=3+Math.floor(zr()*3);b.col=[0,1,2,5][Math.floor(zr()*4)]}
  else if(zn==='londra'){b.fl=2+Math.floor(zr()*2);b.col=6+Math.floor(zr()*4)}
  else if(zn==='peri'){b.fl=3+Math.floor(zr()*4);b.col=[2,3,3,5,0][Math.floor(zr()*5)]}}}

/* ================= THREE ================= */
const renderer=new THREE.WebGLRenderer({canvas:$('#c'),antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0e1a24);
const cam=new THREE.PerspectiveCamera(55,1,0.1,300);cam.up.set(0,0,-1);
const hemi=new THREE.HemisphereLight(0xfff4e0,0x3a4250,0.85);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,0.75);sun.position.set(-25,40,-15);scene.add(sun);
const amb=new THREE.AmbientLight(0x404060,0.25);scene.add(amb);
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const tex=c=>{const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
