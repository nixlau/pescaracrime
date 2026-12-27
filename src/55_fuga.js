/* ===================== LA FUGA: inseguimento in 3D sull'Asse Attrezzato, dal porto verso Chieti =====================
   Con {mare:true} è il lungomare all'alba (Atto III): mare e spiaggia a destra, alberghi e palme a sinistra, tutto in piano.
   Scena separata, in metri. La strada è una linea centrale campionata ogni DS metri; u = distanza laterale (positiva a destra, lato fiume). */
let FUGA=null;
const FUGA_LEN=5200;
function fuga(carId,carCol,opt){return new Promise(done=>{
 const R=WORLD.renderer,HQ=HDX.q||'media',hi=HQ!=='media',DS=6,K=2.2,MARE=!!(opt&&opt.mare),CR=clamp(kmhDi(carId)/3.6,38,80),SPI=8.6,RIT=TURBO.has(carId)?.5:.12,LEN=MARE?Math.round(4300*Math.max(1,CR/52)):FUGA_LEN,KL=LEN/FUGA_LEN,N=Math.ceil((LEN+900)/DS),rng=HDX.rng(1982),rr=(a,b)=>a+(b-a)*rng(),sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 const sc=new THREE.Scene(),cm=new THREE.PerspectiveCamera(64,innerWidth/innerHeight,0.3,6000),trash=[];
 const C=h=>new THREE.Color(h).convertSRGBToLinear(),keep=o=>{trash.push(o);return o};
 /* ---- tracciato ---- */
 const PLAN=[[260,0],[340,-1],[180,0],[300,1.1],[240,-.7],[200,0],[380,1.5],[160,0],[420,-1.6],[220,.5],[340,1.4],[180,0],[300,-1.2],[260,.9],[400,-1.4],[240,0],[360,1.3],[900,0]],curv=new Float32Array(N+1);
 {let a=0;for(const[l,k]of PLAN){for(let s=0;s<l;s+=DS){const i=Math.round((a+s)/DS);if(i<=N)curv[i]=k*(MARE?.0013:.0021)*Math.sin(Math.PI*clamp(s/l,0,1))}a+=l}}
 const elev=s=>MARE?0:7*(1-sm(1000,1350,s)),base=s=>MARE?1:s*0.0035,roll=s=>MARE?0:sm(1300,1600,s)*(4.5*Math.sin(s*0.0085)+2.2*Math.sin(s*0.0171+1))*0.8;
 const px=new Float64Array(N+2),pz=new Float64Array(N+2),py=new Float64Array(N+2),ph=new Float64Array(N+2);
 for(let i=1;i<=N+1;i++){ph[i]=ph[i-1]-(curv[Math.min(N,i-1)]||0)*DS;const h=(ph[i]+ph[i-1])/2;px[i]=px[i-1]-Math.sin(h)*DS;pz[i]=pz[i-1]-Math.cos(h)*DS}
 for(let i=0;i<=N+1;i++){const s=i*DS;py[i]=base(s)+roll(s)+elev(s)}
 const at=(s,u,o)=>{const f=clamp(s/DS,0,N),i=Math.floor(f),t=f-i,h=ph[i]+(ph[i+1]-ph[i])*t;o=o||{};o.h=h;o.x=px[i]+(px[i+1]-px[i])*t+Math.cos(h)*u;o.z=pz[i]+(pz[i+1]-pz[i])*t-Math.sin(h)*u;o.y=py[i]+(py[i+1]-py[i])*t;o.sl=Math.atan((py[i+1]-py[i])/DS);o.k=curv[Math.min(N,i)];return o};
 const n2=(x,y)=>{const f=(a,b)=>HDX.hash(a,b),i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,p=a*a*(3-2*a),q=b*b*(3-2*b);return(f(i,j)*(1-p)+f(i+1,j)*p)*(1-q)+(f(i,j+1)*(1-p)+f(i+1,j+1)*p)*q};
 const water=s=>MARE?-1.7:base(s)-4.2;
 const ground=(s,u)=>{if(MARE){if(u>12.4)return .15-(u-12.4)*.062+(n2(s*.05,u*.09)-.5)*.35*sm(13,20,u);return 1-.06*sm(6.6,7,Math.abs(u+(u<0?12.2:0)))+(u<-60?sm(60,500,-u)*26*n2(s*.002,3):0)}const e=elev(s),ry=base(s)+roll(s)+e,inn=ry-0.4-e,g0=base(s)-1.2;let g=g0+(n2(s*0.012,u*0.03)-0.5)*2.2;
  if(u>0){if(u<64&&u>13)g=g0-7*sm(13,22,u)*(1-sm(55,64,u));if(u>64)g+=sm(80,330,u)*(16+30*n2(s*0.003,7));return inn+(g-inn)*sm(7,13,u)}
  const v=-u;g+=sm(60,300,v)*(12+sm(800,4600,s)*95)*(0.45+0.9*n2(s*0.0028+3,v*0.006));return inn+(g-inn)*sm(19,30,v)};
 /* ---- cielo del dopo tramonto, anche come riflesso ---- */
 const SUN=new THREE.Vector3(...(MARE?[.9,.045,-.5]:[-0.35,0.05,-0.93])).normalize();
 const skyM=keep(new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{sun:{value:SUN},t:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.),a=max(dot(normalize(vec3(v.x,0.,v.z)+1e-4),normalize(vec3(sun.x,0.,sun.z))),0.);
   vec3 z=vec3(.018,.035,.11),m=vec3(.10,.12,.30),w=mix(vec3(.30,.17,.30),vec3(1.5,.52,.16),pow(a,1.6)),c=mix(m,z,smoothstep(.12,.75,y));c=mix(w,c,smoothstep(0.,.10+.16*a,y));
   c+=vec3(1.2,.5,.16)*pow(max(dot(v,sun),0.),30.)*.6+vec3(2.,.9,.3)*pow(max(dot(v,sun),0.),500.);
   vec2 q=v.xz/(v.y+.12);float k=fb(q*vec2(.55,1.5)+vec2(t*.004,0.));float cl=smoothstep(.5,.78,k)*smoothstep(.02,.14,y)*(1.-smoothstep(.5,.9,y));vec3 cc=mix(vec3(.10,.09,.18),vec3(1.7,.55,.28),pow(a,2.)*(1.-smoothstep(.05,.45,y)));c=mix(c,cc,cl*.75);
   vec2 sp=v.xz/(v.y+1.)*160.;vec2 sf=fract(sp)-.5;float st=step(.985,h(floor(sp)))*smoothstep(.16,.02,length(sf))*smoothstep(.12,.5,y)*(1.-cl);c+=st*.8;if(v.y<0.)c=mix(c,vec3(.05,.045,.06),smoothstep(0.,-.12,v.y));gl_FragColor=vec4(c,1.);
   #include <encodings_fragment>
  }`}));
 const dome=new THREE.Mesh(keep(new THREE.SphereGeometry(4000,40,24)),skyM);dome.frustumCulled=false;dome.renderOrder=-10;
 {const s2=new THREE.Scene(),d2=new THREE.Mesh(keep(new THREE.SphereGeometry(50,32,16)),skyM);s2.add(d2);const pm=new THREE.PMREMGenerator(R),rt=pm.fromScene(s2,0.02,0.1,100);sc.environment=rt.texture;trash.push(rt);pm.dispose()}
 sc.add(dome);sc.fog=new THREE.FogExp2(C('#6b4c5c').getHex(),0.00105);sc.fog.color.setRGB(0.26,0.15,0.17);
 const hemi=new THREE.HemisphereLight(0x8a9ce8,0x3a2e2c,0.42),sun=new THREE.DirectionalLight(0xff9a5c,0.95);sc.add(hemi,sun,sun.target);if(hi){sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const q=sun.shadow.camera;q.left=q.bottom=-46;q.right=q.top=46;q.near=1;q.far=260;sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.05}
 /* ---- texture disegnate ---- */
 const tex=(w,h,fn,rep,lin)=>{const c=canvas(w,h),g=c.getContext('2d');fn(g,w,h);const t=keep(new THREE.CanvasTexture(c));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=HDX.maxAniso||4;if(!lin)t.encoding=THREE.sRGBEncoding;if(rep)t.repeat.set(rep[0],rep[1]);return t};
 const grain=(g,w,h,n,a,b,al)=>{for(let i=0;i<n;i++){const v=a+rng()*(b-a)|0;g.fillStyle=`rgba(${v},${v},${v},${al})`;const r=rng()*1.8+0.4;g.fillRect(rng()*w,rng()*h,r,r)}};
 const roadT=tex(1024,1024,(g,w,h)=>{g.fillStyle='#303136';g.fillRect(0,0,w,h);grain(g,w,h,42000,25,95,0.35);
  for(const u of[0.215,0.325,0.565,0.675]){const q=g.createLinearGradient((u-.035)*w,0,(u+.035)*w,0);q.addColorStop(0,'#15161a00');q.addColorStop(.5,'#15161a66');q.addColorStop(1,'#15161a00');g.fillStyle=q;g.fillRect((u-.035)*w,0,.07*w,h)}
  g.strokeStyle='#1a1b1e';g.lineWidth=3;for(let i=0;i<7;i++){let x=rng()*w,y=rng()*h;g.beginPath();g.moveTo(x,y);for(let j=0;j<12;j++){x+=(rng()-.5)*50;y+=rng()*40;g.lineTo(x,y)}g.stroke()}g.fillStyle='#33343a';g.fillRect(.52*w,.3*h,.15*w,.22*h);
  g.fillStyle='#c9c5b6';g.fillRect(.052*w,0,.014*w,h);g.fillRect(.838*w,0,.014*w,h);g.fillRect(.441*w,0,.012*w,h*.375);grain(g,w,h,9000,50,80,0.4)});
 const roughT=tex(256,256,(g,w,h)=>{g.fillStyle='#b4b4b4';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=rng()*w,y=rng()*h,r=12+rng()*36,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#5a5a5a90');q.addColorStop(1,'#5a5a5a00');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}},null,true);
 const grassT=tex(512,512,(g,w,h)=>{g.fillStyle='#5d6a38';g.fillRect(0,0,w,h);for(let i=0;i<16000;i++){g.strokeStyle=['#4c5b2c','#76803f','#8f8a4c','#3f4d26','#a39a58'][rng()*5|0];g.globalAlpha=.6;const x=rng()*w,y=rng()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rng()-.5)*6,y-3-rng()*8);g.stroke()}g.globalAlpha=1});
 const waveN=(()=>{const S=256,H=new Float32Array(S*S);for(let k=0;k<26;k++){const a=(rng()*10|0)-5,b=(rng()*16|0)-8,p=rng()*7,m=1/(1+Math.hypot(a,b)*.5);for(let y=0;y<S;y++)for(let x=0;x<S;x++)H[y*S+x]+=m*Math.sin((a*x+b*y)/S*6.2832+p)}return tex(S,S,g=>{const d=g.createImageData(S,S);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(y*S+x)*4,dx=H[y*S+(x+1)%S]-H[y*S+x],dy=H[((y+1)%S)*S+x]-H[y*S+x];d.data[i]=128-dx*260;d.data[i+1]=128-dy*260;d.data[i+2]=255;d.data[i+3]=255}g.putImageData(d,0,0)},null,true)})();
 // facciate: una griglia di finestre, con quelle accese in una mappa a parte
 const lit=[];for(let i=0;i<64;i++)lit.push(rng()<0.42?['#ffd48a','#ffc36b','#ffe6b8','#9fc4ff'][rng()<.12?3:rng()*3|0]:null);
 const facT=tex(512,512,(g,w,h)=>{g.fillStyle='#e6dccb';g.fillRect(0,0,w,h);grain(g,w,h,6000,150,240,.25);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const x=i*64,y=j*64;g.fillStyle='#bfb3a0';g.fillRect(x,y+60,64,4);g.fillStyle='#2a3038';g.fillRect(x+20,y+14,24,34);g.fillStyle='#5b6b52';g.fillRect(x+11,y+13,9,36);g.fillRect(x+44,y+13,9,36);if((i+j*3)%4===0){g.fillStyle='#a59a88';g.fillRect(x+6,y+48,52,5);g.fillStyle='#4a4a4a';for(let k=0;k<9;k++)g.fillRect(x+7+k*6,y+36,1,12)}}});
 const litT=tex(512,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=0;i<8;i++){const c=lit[j*8+i];if(c){g.fillStyle=c;g.fillRect(i*64+20,j*64+14,24,34);g.fillStyle='#0006';g.fillRect(i*64+31,j*64+14,2,34)}}});
 const leafT=tex(256,256,(g,w,h)=>{for(let i=0;i<620;i++){const a=rng()*6.283,r=Math.sqrt(rng())*118,x=128+Math.cos(a)*r,y=128+Math.sin(a)*r;g.fillStyle=['#46602c','#5b7a38','#36501f','#6f8c44','#2b411a'][rng()*5|0];g.save();g.translate(x,y);g.rotate(rng()*6.3);g.beginPath();g.ellipse(0,0,10,4.5,0,0,7);g.fill();g.restore()}});
 const glowT=tex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#ffffff');q.addColorStop(.2,'#ffffff90');q.addColorStop(.5,'#ffffff22');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,128,128)});
 /* ---- nastri lungo la strada, a pezzi così la camera scarta quelli lontani ---- */
 const CH=26,p0={};
 const ribbon=(us,yf,mat,uv,s0,s1,o)=>{const a=Math.max(0,Math.floor(s0/DS)),b=Math.min(N,Math.ceil(s1/DS));for(let c=a;c<b;c+=CH){const n=Math.min(CH,b-c),P=[],U=[],I=[],VC=[],m=us.length;for(let i=0;i<=n;i++){const s=(c+i)*DS;for(let j=0;j<m;j++){const u=us[j];at(s,u,p0);P.push(p0.x,yf(s,u,p0.y,j),p0.z);const q=uv(s,u,j);U.push(q[0],q[1]);if(mat.vertexColors){const a=n2(s*.02,u*.05),b=n2(s*.006+9,u*.02);VC.push(.38+.42*a+.16*b,.40+.34*a,.30+.22*a)}}}if(mat.vertexColors)VC.length=P.length;
   for(let i=0;i<n;i++)for(let j=0;j<m-1;j++){const k=i*m+j;I.push(k,k+1,k+m,k+1,k+m+1,k+m)}const g=keep(new THREE.BufferGeometry());g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));if(mat.vertexColors)g.setAttribute('color',new THREE.Float32BufferAttribute(VC,3));g.setIndex(I);g.computeVertexNormals();const M=new THREE.Mesh(g,mat);M.receiveShadow=true;if(o&&o.cast)M.castShadow=true;sc.add(M)}};
 const mat=(o)=>keep(new THREE.MeshStandardMaterial(o)),END=N*DS;
 const roadM=mat({map:roadT,roughnessMap:roughT,roughness:0.95,metalness:0,envMapIntensity:0.7});
 const ru=(s,u)=>[(u+6.3)/12.6,s/12];ribbon([-6.3,-2.1,2.1,6.3],(s,u,y)=>y,roadM,ru,0,END);ribbon([-18.7,-14.5,-10.3,-6.1],(s,u,y)=>y,roadM,(s,u)=>[1-(u+18.7)/12.6,-s/12],0,END);
 const grassM=mat({map:grassT,vertexColors:true,roughness:1,envMapIntensity:0.35});if(!MARE){ribbon([-330,-230,-160,-110,-75,-52,-38,-29,-22,-18.8,6.6,9,13,17,22],(s,u)=>ground(s,u),grassM,(s,u)=>[u/9,s/9],0,END);ribbon([55,60,64,76,100,140,200,330],(s,u)=>ground(s,u),grassM,(s,u)=>[u/9,s/9],0,END)}
 else{const sabT=tex(256,256,(g,w,h)=>{g.fillStyle='#d8bf8c';g.fillRect(0,0,w,h);grain(g,w,h,5200,150,235,.22);for(let i=0;i<26;i++){g.strokeStyle='#b99c6833';g.beginPath();const y=rng()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+8,w*.6,y-8,w,y);g.stroke()}}),pavT=tex(256,256,(g,w,h)=>{g.fillStyle='#b9ab98';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.fillStyle=(i+j)%2?'#c9bca8':'#a9988a';g.fillRect(i*32+1,j*32+1,30,30)}grain(g,w,h,2600,90,200,.2)});
  const sabM=mat({map:sabT,roughness:1,envMapIntensity:.4}),pavM=mat({map:pavT,roughness:.9});ribbon([12.4,14,18,26,36,48,60,72],(s,u)=>ground(s,u),sabM,(s,u)=>[u/7,s/7],0,END);ribbon([6.6,9,12.4],(s,u)=>ground(s,u),pavM,(s,u)=>[u/5,s/5],0,END);ribbon([-60,-40,-24,-18.8],(s,u)=>ground(s,u),pavM,(s,u)=>[u/5,s/5],0,END);ribbon([-330,-180,-60],(s,u)=>ground(s,u),grassM,(s,u)=>[u/9,s/9],0,END)}
 const waterM=mat({color:C(MARE?'#1c4a63':'#0c1c26'),roughness:MARE?.3:0.12,metalness:0.0,normalMap:waveN,envMapIntensity:MARE?.38:1.1});waterM.normalScale.set(MARE?.5:0.09,MARE?.5:0.09);ribbon(MARE?[36,60,200,600,1600,3600]:[17,30,45,60],s=>water(s),waterM,(s,u)=>[u/30,s/55],0,END);
 const conc=mat({color:C('#a59f95'),roughness:0.85}),steel=mat({color:C('#b9bec4'),roughness:0.34,metalness:0.85,side:THREE.DoubleSide,envMapIntensity:1.2}),pole=mat({color:C('#5a6066'),roughness:0.5,metalness:0.7});
 // guardrail a onda ai due lati, spartitraffico doppio
 const murM=mat({color:C('#e9e2d2'),roughness:.8,side:THREE.DoubleSide});for(const u0 of[6.45,-6.42,-5.98,-18.85]){const pr=[[0,.44],[.07,.52],[0,.6],[.07,.68],[0,.76]],sg=u0>0||u0===-5.98?-1:1;if(MARE){if(u0===-5.98)continue;const w=u0<-10?-.3:.3,q=u0===-6.42?[[-.5,0],[-.5,.28],[.9,.28],[.9,0]]:[[0,0],[0,.62],[w,.62],[w,0]];ribbon(q.map(z=>u0+z[0]),(s,u,y,j)=>y+q[j][1],murM,(s,u,j)=>[j/3,s/4],0,END,{});continue}ribbon([0,1,2,3,4],(s,u,y,j)=>y,steel,s=>[0,s],0,0);const us=pr.map(q=>u0+sg*q[0]);ribbon(us,(s,u,y,j)=>y+pr[j][1],steel,(s,u,j)=>[j/4,s/4],0,END,{})}
 if(!MARE)ribbon([6.7,6.71],(s,u,y,j)=>y+(j?-1.5:0.12),conc,(s,u,j)=>[j,s/4],0,1300);if(!MARE)ribbon([-19.11,-19.1],(s,u,y,j)=>y+(j?0.12:-1.5),conc,(s,u,j)=>[j,s/4],0,1300);
 /* ---- oggetti ripetuti ---- */
 const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),V=new THREE.Vector3(),SC=new THREE.Vector3();
 const inst=(geo,m,list,cast)=>{keep(geo);const by={};for(const q of list){const k=Math.floor(q.s/320);(by[k]=by[k]||[]).push(q)}for(const k in by){const L=by[k],I=new THREE.InstancedMesh(geo,m,L.length);let bx=0,bz=0,by0=0;L.forEach((q,i)=>{E.set(0,q.r||0,0);Q.setFromEuler(E);SC.set(q.k||1,q.ky||q.k||1,q.k||1);M4.compose(V.set(q.x,q.y,q.z),Q,SC);I.setMatrixAt(i,M4);if(q.c)I.setColorAt(i,q.c);bx+=q.x;by0+=q.y;bz+=q.z});
   I.frustumCulled=false;I.castShadow=!!cast;I.receiveShadow=true;I.userData.mid=(+k+.5)*320;sc.add(I);INST.push(I)}};const INST=[];
 const put=(s,u,y,x)=>{at(s,u,p0);return Object.assign({s,x:p0.x,y:y==null?ground(s,u):p0.y+y,z:p0.z,r:p0.h},x||{})};
 if(!MARE){const L=[];for(let s=0;s<END;s+=6)for(const u of[6.52,-6.2,-18.9])L.push(put(s,u,0.38));inst(new THREE.BoxGeometry(.1,.76,.14),pole,L)}
 if(!MARE){const L=[];for(let s=12;s<1300;s+=30)for(const u of[2,-14]){const e=elev(s);if(e<1.2)continue;const q=put(s,u,-e/2-.8);q.ky=e+1;L.push(q)}inst(new THREE.BoxGeometry(3.4,1,1.6),conc,L,true)}
 // lampioni al sodio con alone e pozza di luce
 const LAMP=[];for(let s=20;s<LEN+600;s+=38)if(MARE||s<1700||s>4000)LAMP.push(s);
 inst(new THREE.CylinderGeometry(.07,.12,9.4,6).translate(0,4.7,0),pole,LAMP.map(s=>put(s,-6.2,0)));inst(new THREE.BoxGeometry(6.4,.09,.09).translate(0,9.3,0),pole,LAMP.map(s=>put(s,-6.2,0)));
 const lampM=keep(new THREE.MeshBasicMaterial({color:new THREE.Color(9,4.6,1.5)}));for(const d of[-3.1,3.1])inst(new THREE.BoxGeometry(.75,.1,.3).translate(d,9.22,0),lampM,LAMP.map(s=>put(s,-6.2,0)));
 const poolM=keep(new THREE.MeshBasicMaterial({map:glowT,color:new THREE.Color(.55,.26,.07),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
 {const g=new THREE.PlaneGeometry(15,26).rotateX(-Math.PI/2);for(const u of[-1.6,-10.8])inst(g,poolM,LAMP.map(s=>put(s,u,.05)))}
 const pts=(L,size,color)=>{const g=keep(new THREE.BufferGeometry());g.setAttribute('position',new THREE.Float32BufferAttribute(L,3));const m=keep(new THREE.PointsMaterial({map:glowT,size,color,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));const P=new THREE.Points(g,m);P.frustumCulled=false;sc.add(P);return P};
 {const L=[];for(const s of LAMP)for(const u of[-3.1,-9.3]){at(s,u,p0);L.push(p0.x,p0.y+9.15,p0.z)}pts(L,5.5,new THREE.Color(1.5,.72,.22))}
 // alberi: ciuffi di foglie su un ellissoide, normali verso fuori
 const tree=(rx,ry,cy,n,th)=>{const P=[],Nn=[],U=[],I=[];const quad=(c,d,s)=>{const up=Math.abs(d.y)>.9?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0),a=new THREE.Vector3().crossVectors(up,d).normalize(),b=new THREE.Vector3().crossVectors(d,a);const ro=rng()*6.3,a2=a.clone().multiplyScalar(Math.cos(ro)).addScaledVector(b,Math.sin(ro)),b2=b.clone().multiplyScalar(Math.cos(ro)).addScaledVector(a,-Math.sin(ro)),k=P.length/3;for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(c.x+(a2.x*i+b2.x*j)*s,c.y+(a2.y*i+b2.y*j)*s,c.z+(a2.z*i+b2.z*j)*s);const q=new THREE.Vector3(c.x/rx,(c.y-cy)/ry+.35,c.z/rx).normalize();Nn.push(q.x,q.y,q.z);U.push((i+1)/2,(j+1)/2)}I.push(k,k+1,k+2,k,k+2,k+3)};
  for(let i=0;i<n;i++){const t=(i+.5)/n,y=1-2*t,r=Math.sqrt(1-y*y),a=i*2.4,d=new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r);quad(new THREE.Vector3(d.x*rx*.62,cy+d.y*ry*.7,d.z*rx*.62),new THREE.Vector3(d.x+rr(-.5,.5),d.y+rr(-.5,.5),d.z+rr(-.5,.5)).normalize(),Math.min(rx,ry)*th)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return g};
 const leafM=mat({map:leafT,alphaTest:0.45,side:THREE.DoubleSide,roughness:.9,envMapIntensity:.5}),bark=mat({color:C('#4a3a2c'),roughness:1}),trk=(h,r)=>new THREE.CylinderGeometry(r*.6,r,h,6).translate(0,h/2,0);
 const TA=[],TB=[],TC=[];const tint=()=>new THREE.Color().setHSL(rr(.2,.3),rr(.25,.5),rr(.62,.95));
 if(!MARE)for(let s=1050;s<END;s+=9){if(n2(s*.01,1)>.38)TA.push(put(s+rr(-3,3),rr(9.5,12.5),null,{k:rr(.8,1.25),r:rng()*6,c:tint()}));if(rng()<.6)TA.push(put(s,rr(62,72),null,{k:rr(.9,1.5),r:rng()*6,c:tint()}))}
 if(!MARE)for(let s=1000;s<END;s+=7){if(rng()<.55)TB.push(put(s,-rr(23,60),null,{k:rr(.7,1.35),r:rng()*6,c:tint()}));if(rng()<.8)TB.push(put(s,-rr(60,260),null,{k:rr(.9,1.9),r:rng()*6,c:tint()}));if(rng()<.5)TB.push(put(s,rr(72,260),null,{k:rr(.9,1.8),r:rng()*6,c:tint()}));if(rng()<.35)TC.push(put(s,-rr(20.5,23),null,{k:rr(.7,1.2),r:rng()*6,c:tint()}))}
 if(!MARE){inst(tree(1.7,6,7.6,hi?34:22,.95),leafM,TA,hi);inst(trk(6,.22),bark,TA);inst(tree(3.1,2.8,4.6,hi?32:20,.72),leafM,TB,hi);inst(trk(3.6,.26),bark,TB);inst(tree(1.3,.9,.8,12,.9),leafM,TC)}

 else{ // palme sullo spartitraffico e sul marciapiede, ombrelloni chiusi, cabine
  const P=[],I=[],N2=hi?11:8;for(let i=0;i<N2;i++){const a=i/N2*6.2832+(i%2)*.2,ca=Math.cos(a),sa=Math.sin(a),k0=P.length/3;for(let j=0;j<=4;j++){const r=j/4*2.9,y=6.6+Math.sin(j/4*2.3)*1.05-j*j*.075,w=.34*Math.sin(.5+j/4*2.5);P.push(ca*r-sa*w,y-.16*w,sa*r+ca*w,ca*r,y+.1,sa*r,ca*r+sa*w,y-.16*w,sa*r-ca*w)}for(let j=0;j<4;j++)for(let q=0;q<2;q++){const k=k0+j*3+q;I.push(k,k+1,k+3,k+1,k+4,k+3)}}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));pg.setIndex(I);pg.computeVertexNormals();const palM=mat({color:C('#4f7434'),roughness:.75,side:THREE.DoubleSide,envMapIntensity:.6}),PA=[];
  for(let s=8;s<END;s+=19){PA.push(put(s+rr(-1,1),-6.2,.1,{k:rr(.85,1.15),r:rng()*6}));PA.push(put(s+9+rr(-1.5,1.5),9.4,null,{k:rr(.9,1.25),r:rng()*6}));if(rng()<.7)PA.push(put(s+rr(-3,3),-21.4,null,{k:rr(.8,1.1),r:rng()*6}))}
  inst(pg,palM,PA,hi);inst(new THREE.CylinderGeometry(.13,.24,6.7,7).translate(0,3.35,0),bark,PA,hi);
  const OM=[],oc=['#c8372d','#2e6ca8','#e0b04a','#3f8f6a','#e9e2d2'].map(C);for(let s=60,b=0;s<END;s+=130,b++)for(let i=0;i<(hi?16:9);i++)for(let j=0;j<(hi?5:3);j++)OM.push(put(s+i*4.6,24+j*5.2,null,{k:1,c:oc[b%5]}));
  inst(new THREE.CylinderGeometry(.03,.03,2.3,5).translate(0,1.15,0),pole,OM);inst(new THREE.CylinderGeometry(.05,.17,1.35,8).translate(0,1.65,0),mat({color:0xffffff,roughness:.9}),OM);
  const CA=[];for(let s=40;s<END;s+=130)for(let i=0;i<9;i++)CA.push(put(s+4+i*2.1,17.5,null,{k:1,c:i%2?C('#e9e2d2'):oc[(s/130|0)%5]}));inst(new THREE.BoxGeometry(1.5,2.4,1.9).translate(0,1.2,0),mat({color:0xffffff,roughness:.85}),CA,true)}
 // palazzi in città, capannoni e casolari dopo
 const BD={};const box=(s,u,w,h,d,c,y0,plain)=>{const k=Math.floor(s/320),B=BD[k]||(BD[k]={P:[],N:[],U:[],C:[],I:[]});at(s,u,p0);const ch=Math.cos(p0.h),sh=Math.sin(p0.h),gy=(y0==null?ground(s,u)-1:y0),X=p0.x,Z=p0.z,o1=(rng()*8|0)/8,o2=(rng()*8|0)/8;
  const face=(ax,az,bx,bz,nx,nz,l)=>{const k=B.P.length/3;for(const[i,j]of[[0,0],[1,0],[1,1],[0,1]]){const lx=ax+(bx-ax)*i,lz=az+(bz-az)*i;B.P.push(X+lx*ch+lz*sh,gy+h*j,Z-lx*sh+lz*ch);B.N.push(nx*ch+nz*sh,0,-nx*sh+nz*ch);B.U.push(plain?.02:o1+Math.round(l/3.2)*i/8,plain?.02:o2+Math.round(h/3.2)*j/8);B.C.push(c.r,c.g,c.b)}B.I.push(k,k+1,k+2,k,k+2,k+3)};
  face(-w/2,d/2,w/2,d/2,0,1,w);face(w/2,d/2,w/2,-d/2,1,0,d);face(w/2,-d/2,-w/2,-d/2,0,-1,w);face(-w/2,-d/2,-w/2,d/2,-1,0,d);const q=B.P.length/3;for(const[a,b]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const lx=a*w/2,lz=b*d/2;B.P.push(X+lx*ch+lz*sh,gy+h,Z-lx*sh+lz*ch);B.N.push(0,1,0);B.U.push(.02,.02);B.C.push(c.r*.5,c.g*.42,c.b*.4)}B.I.push(q,q+1,q+2,q,q+2,q+3)};
 const PAL=['#e8b98a','#e9d2a4','#d99a78','#cfc3b0','#f0ddb8','#c98b70','#b9b2a6','#e3c08c'].map(C);
 if(MARE){for(let s=0;s<END;s+=23){box(s+rr(-2,2),-rr(31,33),rr(14,17),3.2*(4+(rng()*6|0))+1,rr(15,20),PAL[rng()*8|0]);if(rng()<.85)box(s+rr(-3,3),-rr(52,62),rr(13,18),3.2*(3+(rng()*7|0))+1,rr(14,20),PAL[rng()*8|0])}for(let s=100;s<END;s+=130)box(s+rr(-6,6),18.5,7.5,3.6,rr(17,24),C(['#f4f1ea','#d8e6ee','#f0ddb8','#e9c9b0'][rng()*4|0]),null,true)}
 else{for(let s=-10;s<1250;s+=21){for(const[u,p]of[[-rr(30,34),1],[-rr(50,58),1],[-rr(76,92),.9],[-rr(105,140),.8],[rr(70,78),1],[rr(92,108),.9],[rr(125,160),.8]])if(rng()<p&&s>=0)box(s+rr(-2,2),u,rr(13,18),3.2*(3+(rng()*7|0))+1,rr(13,19),PAL[rng()*8|0])}
 for(let s=1400;s<END;s+=rr(70,150)){const q=rng();if(q<.45){const w=rr(26,44),l=rr(30,60);box(s,-rr(48,80),w,rr(7,10),l,C(['#9fa7ad','#b8b0a0','#8c9aa0','#a88f78'][rng()*4|0]),null,true)}else if(q<.8)box(s,-rr(32,60),rr(9,13),6.6,rr(9,14),PAL[rng()*8|0]);if(rng()<.5)box(s+30,rr(74,110),rr(10,15),3.2*(2+(rng()*3|0))+.6,rr(10,16),PAL[rng()*8|0])}
 for(let s=4150;s<END;s+=24)for(const u of[-rr(32,38),-rr(56,70),rr(72,82)])if(rng()<.8)box(s,u,rr(13,18),3.2*(2+(rng()*6|0))+1,rr(13,19),PAL[rng()*8|0])}
 const facM=mat({map:facT,emissiveMap:litT,emissive:new THREE.Color(1.5,1.2,.85),vertexColors:true,roughness:.85,envMapIntensity:.5});for(const k in BD){const B=BD[k],g=keep(new THREE.BufferGeometry());g.setAttribute('position',new THREE.Float32BufferAttribute(B.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(B.N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(B.U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(B.C,3));g.setIndex(B.I);const m=new THREE.Mesh(g,facM);m.castShadow=hi;m.receiveShadow=true;sc.add(m)}
 // cavalcavia e portali con i cartelli
 const slab=(s,u,w,h,d,y,m)=>{const g=keep(new THREE.BoxGeometry(w,h,d)),o=new THREE.Mesh(g,m);at(s,u,p0);o.position.set(p0.x,p0.y+y,p0.z);o.rotation.y=p0.h;o.castShadow=o.receiveShadow=true;sc.add(o);return o};
 if(!MARE)for(const s of[1480,2350,3150,4300]){slab(s,-6,64,1.5,11,7.2,conc);slab(s,-6,64,.9,.3,8.4,conc).translateZ(5.3);slab(s,-6,64,.9,.3,8.4,conc).translateZ(-5.3);for(const u of[8.4,-20.6])slab(s,u,1.6,9,9,2,conc);slab(s,-6.2,1,7.4,8,2.9,conc)}
 const sign=(s,rows)=>{const t=tex(1024,320,(g,w,h)=>{g.fillStyle='#0b4ea2';g.fillRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=10;g.strokeRect(14,14,w-28,h-28);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='bold 92px Arial,sans-serif';rows.forEach((r,i)=>g.fillText(r,w/2,h*(i+1)/(rows.length+1)+(i?14:-14)))}),m=mat({map:t,emissiveMap:t,emissive:new THREE.Color(.45,.45,.45),roughness:.4});
  for(const u of[7.3,-6.2])slab(s,u,.3,7.4,.3,3.7,pole);slab(s,.5,13.6,.25,.25,7.2,pole);const b=slab(s-.3,.6,9.6,3,.12,6.3,pole);const f=new THREE.Mesh(keep(new THREE.PlaneGeometry(9.5,2.96)),m);f.position.z=.08;b.add(f)};
 if(MARE){sign(330,['LUNGOMARE NORD','MONTESILVANO  ↑']);sign(1900,['MONTESILVANO  ↑','CENTRO  ↖']);sign(LEN-140,['MONTESILVANO','CITTÀ SANT\'ANGELO  ↑'])}
 else{sign(330,['CHIETI  ↑','PESCARA OVEST ↗']);sign(1250,['ASSE ATTREZZATO','CHIETI SCALO 9']);sign(2700,['A25 ROMA  ↑','SAN GIOVANNI TEATINO ↗']);sign(3950,['CHIETI SCALO  ↑','A14 BOLOGNA · BARI ↗']);sign(LEN-140,['CHIETI SCALO','USCITA  ↗'])}
 // montagne all'orizzonte: Maiella a sinistra, Gran Sasso a destra
 for(const[r,h,c,sd]of[[3700,430,'#4a3a58',3],[3000,230,'#33293f',9]]){const P=[],I=[],n=220,cc=C(c);for(let i=0;i<=n;i++){const a=i/n*6.2832,w=Math.exp(-Math.pow(wrapA(a-(-1.95))/.55,2))*1.25+Math.exp(-Math.pow(wrapA(a-(-.75))/.4,2))*1.05+.22,y=(MARE?sm(.2,-.25,Math.cos(a)):1)*h*w*(.62+.5*Math.pow(1-Math.abs(2*n2(i*.16,sd)-1),1.6)+.16*n2(i*.7,sd+5));P.push(Math.cos(a)*r,-60,Math.sin(a)*r,Math.cos(a)*r,y,Math.sin(a)*r);if(i<n){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}}const g=keep(new THREE.BufferGeometry());g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);const m=new THREE.Mesh(g,keep(new THREE.MeshBasicMaterial({color:cc,side:THREE.DoubleSide,fog:false})));m.frustumCulled=false;m.renderOrder=-9;dome.add(m)}
 // le luci di Chieti sul colle
 if(MARE){const L=[];for(let i=0;i<34;i++){at(rng()*END,rr(260,1500),p0);L.push(p0.x,-.6,p0.z)}pts(L,9,new THREE.Color(1.5,1.1,.55))}
 else{const L=[],a0=at(LEN+300,-300,{});for(let i=0;i<260;i++){const a=rng()*6.3,r=Math.sqrt(rng())*150;L.push(a0.x+Math.cos(a)*r*1.7,ground(LEN+300,-300)+4+rng()*26,a0.z+Math.sin(a)*r)}pts(L,7,new THREE.Color(1.3,.85,.4))}
 /* ---- auto ---- */
 const shT=tex(128,128,g=>{const q=g.createRadialGradient(64,64,20,64,64,64);q.addColorStop(0,'#000000d8');q.addColorStop(.55,'#000000a0');q.addColorStop(1,'#00000000');g.fillStyle=q;g.fillRect(0,0,128,128)}),shM=keep(new THREE.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3})),shG=keep(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2));
 const mk=(id,c)=>{const g=makeCar(id,c),w=new THREE.Group();g.scale.setScalar(K);w.add(g);if(g.userData.beam)g.userData.beam.visible=false;const o=new THREE.Mesh(shG,shM);o.scale.set(spec(id).w*K*1.5,1,spec(id).l*K*1.22);o.position.y=.03;o.renderOrder=1;w.add(o);w.userData=g.userData;sc.add(w);return w},put3=(o,s,u,yaw,lean)=>{at(s,u,p0);o.g.position.set(p0.x,p0.y,p0.z);o.g.rotation.set(p0.sl,p0.h+(yaw||0),lean||0,'YXZ')};
 const ME={g:mk(carId,carCol),s:60,u:1.9,v:24,psi:0,hp:100,lean:0,w:.96*K,l:1.96*K},CARS=[],cols=['#c0392b','#f4f1ea','#2e6ca8','#d8c27a','#3f6b4a','#8a8f96','#7a2b34','#e0a030'];
 const civ=['fiat127','fiat131','giulia','fiat500','fiat238','a112','golfgti','mercedes'];const addCiv=(op,s)=>{const id=civ[rng()*civ.length|0],q={id,g:mk(id,cols[rng()*cols.length|0]),op,s,u:op?(rng()<.5?-10.4:-14.4):(rng()<.5?-1.95:1.95),v:op?-rr(24,31):rr(19,27),kind:'civ',w:spec(id).w*K,l:spec(id).l*K,spin:0};q.u0=q.u;CARS.push(q);return q};
 for(let i=0;i<(isTouch?9:12);i++)addCiv(false,190+i*rr(55,80));for(let i=0;i<(isTouch?5:8);i++)addCiv(true,150+i*110);
 const addCop=(id,ds,u)=>{const q={id,g:mk(id,spec(id).colors[0]),s:ME.s+ds,u,v:ME.v+6,kind:'cop',w:spec(id).w*K,l:spec(id).l*K,hp:55,spin:0,cd:2,mode:0,tm:rng()*3};CARS.push(q);return q};
 // posto di blocco: due gazzelle di traverso e un varco
 const BLK=[{s:2950*KL,gap:-1},{s:4550*KL,gap:1}];for(const b of BLK)for(const du of[0,1]){const u=b.gap<0?(du?4.9:1.2):(du?-4.6:-.9),q=addCop('gazzella',0,u);q.s=b.s+du*3;q.v=0;q.kind='blk';q.yaw=1.2*(b.gap<0?1:-1);[q.w,q.l]=[q.l*.92,q.w*1.25]}
 const lR=new THREE.PointLight(0xff2040,0,38,1.6),lB=new THREE.PointLight(0x2060ff,0,38,1.6),spot=new THREE.SpotLight(0xffe2b0,5.5,95,.5,.6,1.1);sc.add(lR,lB,spot,spot.target);
 const tailP=pts([0,0,0,0,0,0],1.1,new THREE.Color(1.6,.12,.06));
 /* ---- scintille, polvere, fumo ---- */
 const NP=360,pp=new Float32Array(NP*3),pc=new Float32Array(NP*3),pd=Array.from({length:NP},()=>({t:0})),pg=keep(new THREE.BufferGeometry());pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('color',new THREE.BufferAttribute(pc,3));const pt=new THREE.Points(pg,keep(new THREE.PointsMaterial({map:glowT,size:.55,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));pt.frustumCulled=false;sc.add(pt);let pi=0;
 const spark=(s,u,n,c,y)=>{at(s,u,p0);for(let i=0;i<n;i++){const q=pd[pi++%NP],a=ME.v*.55;q.t=q.T=.25+Math.random()*.45;q.x=p0.x;q.y=p0.y+(y||.55);q.z=p0.z;q.vx=-Math.sin(p0.h)*a+(Math.random()-.5)*9;q.vy=1+Math.random()*5;q.vz=-Math.cos(p0.h)*a+(Math.random()-.5)*9;q.c=c}};
 /* ---- resa finale ---- */
 const FS={uniforms:{tDiffuse:{value:null},b:{value:0},e:{value:0.82},f:{value:0},t:{value:0},red:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D tDiffuse;uniform float b,e,f,t,red;varying vec2 v;vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 c=v-vec2(.5,.52);float r=length(c*vec2(1.25,1.));float k=b*smoothstep(.18,.85,r);vec3 s=vec3(0.);for(int i=0;i<8;i++){float q=1.-k*.10*float(i)/7.;vec2 p=vec2(.5,.52)+c*q;s+=vec3(texture2D(tDiffuse,p+c*.0022*r).r,texture2D(tDiffuse,p).g,texture2D(tDiffuse,p-c*.0022*r).b);}s/=8.;
   s=ac(s*e);float l=dot(s,vec3(.2126,.7152,.0722));s=mix(vec3(l),s,1.12);s+=vec3(.010,.004,.022)*(1.-s);s=pow(s,vec3(1./2.2));s=mix(s,s*s*(3.-2.*s),.28);s*=1.-.42*smoothstep(.35,1.0,r);s=mix(s,vec3(.6,.02,.03),red*smoothstep(.25,.9,r));s+=(fract(sin(dot(v+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(s*(1.-f),1.);}`};
 let comp=null,fin=null,rtx=null;const build=()=>{const pr=R.getPixelRatio()*(isTouch?.82:1),w=innerWidth,h=innerHeight,o={format:THREE.RGBAFormat,type:THREE.HalfFloatType,encoding:THREE.LinearEncoding};rtx=hi&&THREE.WebGLMultisampleRenderTarget&&HDX.gl2?new THREE.WebGLMultisampleRenderTarget(w*pr,h*pr,o):new THREE.WebGLRenderTarget(w*pr,h*pr,o);if(rtx.samples!=null)rtx.samples=isTouch?2:4;rtx.depthTexture=new THREE.DepthTexture(w*pr,h*pr);rtx.depthTexture.type=THREE.UnsignedIntType;comp=new THREE.EffectComposer(R,rtx);comp.setPixelRatio(pr);comp.setSize(w,h);comp.addPass(new THREE.RenderPass(sc,cm));
  const bl=new THREE.UnrealBloomPass(new THREE.Vector2(w*pr/2,h*pr/2),0.34,.45,1.15);for(const t of[bl.renderTargetBright,...bl.renderTargetsHorizontal,...bl.renderTargetsVertical])t.texture.type=THREE.HalfFloatType;comp.addPass(bl);fin=new THREE.ShaderPass(FS);fin.renderToScreen=true;comp.addPass(fin);cm.aspect=w/h};
 if(THREE.EffectComposer&&HDX.gl2)build();const onR=()=>{if(comp){comp.renderTarget1.dispose();comp.renderTarget2.dispose();build()}};addEventListener('resize',onR);
 const tm0=R.toneMapping;
 /* ---- cruscotto ---- */
 const box0=$('#fuga');box0.hidden=false;document.body.classList.add('infuga');const hv=$('#fgV'),hb=$('#fgT i'),hh=$('#fgH i'),hd=$('#fgD i'),hm=$('#fgM'),hr=$('#fgR');let msgT=0;const msg=(t,d)=>{hm.textContent=t;hm.style.opacity=1;msgT=d||2.2};
 let T0=0,heat=0,cool=0,shk=0,steer=0,over=0,win=false,hitCD=0,popCD=0,gasP=false,tuP=false,slow=0,waveI=0,red=0,cy=null,wind=null,camU=1.9,camL=0,warned={};
 if(AC&&NOISE){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;s.loop=true;f.type='bandpass';f.frequency.value=600;f.Q.value=.5;g.gain.value=0;s.connect(f);f.connect(g);g.connect(SFX);s.start();wind={s,f,g}}
 const hurt=(d,sh)=>{carHit(ME.g);ME.hp=Math.max(0,ME.hp-d*.36);shk=Math.min(1,shk+sh);red=Math.min(.8,red+d*.05)};
 const finish=w=>{if(over)return;over=.001;win=w;msg(w?'SEMINATI':ME.hp<=0?'MACCHINA DISTRUTTA':'PRESO',3)};
 let boost=0;const step=dt=>{T0+=dt;hitCD-=dt;cool-=dt;const sp=ME.v/52;
  /* comandi */
  let st=(held('R')?1:0)-(held('L')?1:0),gas=held('U')||(isTouch&&!held('BRK')),brk=held('D')||held('BRK');if(JOY.on)st=clamp(JOY.x*1.25,-1,1);let tu=held('RUN')&&gas&&cool<=0&&!over;
  if(over){gas=win;brk=!win;tu=false;st=0}
  if(tu){heat+=dt*.2;if(heat>=1){heat=1;cool=3.2;tu=false;msg('MOTORE BOLLENTE')}}else heat=Math.max(0,heat-dt*.17);
  steer+=(st-steer)*Math.min(1,dt*(st?7:10));boost+=((tu?1:0)-boost)*Math.min(1,dt/RIT);const vm=CR+SPI*boost;
  if(gas&&ME.v<vm)ME.v+=(9.5+3.5*boost)*(1-Math.pow(ME.v/(vm+4),2))*dt+.4*dt;else ME.v-=(ME.v>vm?6:2)*dt;if(brk)ME.v-=24*dt;ME.v=Math.max(0,ME.v);
  const q=at(ME.s,ME.u,{});ME.psi+=(-steer*(1.05-.62*clamp(sp,0,1))*clamp(ME.v/9,0,1))*dt+q.k*ME.v*.5*dt;if(Math.abs(st)<.12)ME.psi*=Math.exp(-3*dt);else ME.psi*=Math.exp(-1.15*dt);ME.psi=clamp(ME.psi,-.42,.42);
  ME.u-=Math.sin(ME.psi)*ME.v*dt;ME.s+=Math.cos(ME.psi)*ME.v*dt;
  for(const[lim,sg]of[[5.35,1],[-4.95,-1]])if((ME.u-lim)*sg>0){const lat=Math.abs(Math.sin(ME.psi))*ME.v;ME.u=lim;ME.psi*=-.25;ME.v*=1-.35*dt-(lat>3?.05:0);spark(ME.s+1.2,lim+sg*.95,lat>1?7:2,[6,3.2,1]);if(lat>3.2&&hitCD<=0){hitCD=.4;hurt(clamp((lat-2)*.9,1,9),.35);sfx.crash(clamp(lat/10,.2,1))}}
  /* volanti: arrivano a ondate */
  const cops=CARS.filter(c=>c.kind==='cop');const W=[[120,'pantera',-30,-1.9],[420,'pantera',-34,1.9],[1500,'gazzella',-32,0],[2250,'pantera',-34,-1.9],[3250,'gazzella',-30,1.9],[3900,'gazzella',-32,-1.9],[4700,'pantera',-32,1.9]].map(w=>[w[0]*KL,w[1],w[2],w[3]]);
  while(waveI<W.length&&ME.s>W[waveI][0]){if(cops.length<2){addCop(W[waveI][1],W[waveI][2],W[waveI][3]);if(waveI===0)msg('PANTERA DIETRO DI TE');else if(W[waveI][1]==='gazzella')msg('ARRIVANO I CARABINIERI')}waveI++}
  for(const b of BLK){const d=b.s-ME.s;if(d<420&&d>0&&!warned[b.s]){warned[b.s]=1;msg('POSTO DI BLOCCO · PASSA A '+(b.gap<0?'SINISTRA':'DESTRA'),4)}}
  for(let i=CARS.length-1;i>=0;i--){const c=CARS[i];
   if(c.kind==='civ'){if(c.spin>0){c.spin-=dt;c.v=Math.max(0,c.v-14*dt);c.yaw=(c.yaw||0)+c.sw*dt*clamp(c.v/14,0,1)}else{let tv=c.op?-27:23;if(!c.op){for(const o of CARS)if(o!==c&&!o.op&&o.s>c.s&&o.s-c.s<18&&Math.abs(o.u-c.u)<2)tv=Math.min(tv,o.v-1)}c.v+=clamp(tv-c.v,-9*dt,4*dt);c.u+=clamp(c.u0-c.u,-1.4*dt,1.4*dt);c.yaw=(c.yaw||0)*Math.exp(-3*dt)}
    c.s+=c.v*dt;const d=c.s-ME.s;if(c.op?d<-60:d<-90){c.s=ME.s+(c.op?rr(420,560):rr(300,430));c.spin=0;c.yaw=0;c.v=c.op?-27:23;c.u=c.u0=c.op?(rng()<.5?-10.4:-14.4):(rng()<.5?-1.95:1.95);if(CARS.some(o=>o!==c&&!o.op===!c.op&&Math.abs(o.s-c.s)<16&&Math.abs(o.u-c.u)<2)||BLK.some(b=>Math.abs(b.s-c.s)<60))c.s+=70}
    // vicino al posto di blocco il traffico è già stato fermato
    if(!c.op&&BLK.some(b=>c.s>b.s-70&&c.s<b.s+10)&&c.s>ME.s+120)c.s+=110}
   else if(c.kind==='cop'){const d=ME.s-c.s;c.tm-=dt;if(c.spin>0){c.spin-=dt;c.v=Math.max(0,c.v-20*dt);c.u=clamp(c.u+Math.sign(c.u||1)*3*dt,-5.2,6);c.yaw=(c.yaw||0)+c.sw*dt*clamp(c.v/12,0,1);if(c.hp<=0&&Math.random()<dt*20)spark(c.s,c.u,1,[1.4,.5,.15],1)}else{if(c.tm<=0){c.tm=rr(2.2,4.5);c.mode=rng()<.6&&!cops.some(o=>o!==c&&o.mode&&o.spin<=0)?1:0}
     // affianca e stringe, oppure resta in coda e tampona
     const lat=ME.u>.4?-3.3:3.3;let tu2=c.mode&&Math.abs(d)<3?ME.u:ME.u+lat;if(d>16)tu2=ME.u*.8;for(const b of BLK)if(b.s>c.s-4&&b.s-c.s<80)tu2=b.gap<0?-3.1:3.3;for(const o of CARS)if(o!==c&&o.kind!=='cop'&&!o.op&&o.s>c.s&&o.s-c.s<8+(c.v-o.v)*1.3&&Math.abs(o.u-c.u)<2.3)tu2=o.u>0?o.u-3.7:o.u+3.7;
     let tv=ME.v+clamp(c.mode?d*.55:(d-16)*.6,-14,15);tv=Math.min(tv,Math.max(60,CR+8));if(over&&win)tv=8;c.v+=clamp(tv-c.v,-22*dt,14*dt);const lv=clamp((tu2-c.u)*1.6,-5,5);c.lv=(c.lv||0)+(lv-(c.lv||0))*Math.min(1,dt*4);c.u=clamp(c.u+c.lv*dt,-4.9,5.3);c.yaw=-Math.atan2(c.lv,Math.max(8,c.v))}
    c.s+=c.v*dt;if(d>150||c.spin<=0&&c.hp<=0){sc.remove(c.g);CARS.splice(i,1);continue}}
   if(c.kind==='blk'&&ME.s-c.s>60){sc.remove(c.g);CARS.splice(i,1);continue}
   /* urto con il giocatore */
   if(!c.op){const ds=c.s-ME.s,du=c.u-ME.u,ol=(c.l+ME.l)/2*.93-Math.abs(ds),ow=(c.w+ME.w)/2*.93-Math.abs(du);if(ol>0&&ow>0){const sg=Math.sign(du)||1;
     if(ow<ol*.55){const m=c.kind==='blk'?0:.5;c.u+=sg*ow*m;ME.u-=sg*ow*(1-m);const rel=Math.abs((c.lv||0)+Math.sin(ME.psi)*ME.v);ME.psi+=sg*.035;if(c.kind==='cop'&&rel>2.2){c.hp-=rel*2.4;c.lv=sg*Math.max(3,rel*.6);if((c.u>4.6||c.u<-4.2)&&rel>2.6){c.hp-=22}if(c.hp<=0){c.spin=3.5;c.sw=sg*rr(5,8);S.fugaKO=(S.fugaKO||0)+1;msg('VOLANTE FUORI STRADA');sfx.boom&&sfx.crash(1)}}
      if(c.kind==='civ'&&rel>3){c.spin=1.6;c.sw=sg*3}if(hitCD<=0){hitCD=.35;hurt(clamp(rel*.45,.6,4),.22);sfx.crash(clamp(rel/9,.2,.8))}spark(ME.s,ME.u+sg*1,5,[6,3.4,1.2])}
     else{const f=Math.sign(ds)||1,rel=(ME.v-c.v)*f;if(rel>0){if(hitCD<=0){hitCD=.45;const dm=c.kind==='blk'?rel*.75:f<0?rel*.25:rel*.5;hurt(clamp(dm,1,34),clamp(rel/25,.2,.9));sfx.crash(clamp(rel/18,.3,1));spark(ME.s+f*2,ME.u,16,[6,3.4,1.2])}
        const a=ME.v,b=c.v;if(c.kind==='blk'){ME.v=Math.max(ME.v*.4,Math.min(a,12));c.u+=sg*2.2}else{ME.v=f>0?Math.max(a*.45+b*.52,Math.min(a,15)):a+Math.max(0,b-a)*.35;c.v=Math.max(0,f>0?b*.4+a*.62:b*.6+a*.3);if(f>0)c.u+=sg*.5;if(c.kind==='civ'&&rel>12){c.spin=1.8;c.sw=(rng()<.5?-1:1)*rr(3,6)}if(c.kind==='cop'&&f>0&&rel>9){c.hp-=rel*1.6;if(c.hp<=0){c.spin=3;c.sw=sg*6;S.fugaKO=(S.fugaKO||0)+1;msg('VOLANTE FUORI STRADA')}}}}
      if(c.kind!=='blk')c.s+=f*ol*.7;ME.s-=f*ol*(c.kind==='blk'?.2:.3)}}}
   carDetail(c.g,c.s-ME.s<75&&c.s-ME.s>-22);{const v=Math.abs(c.v);setCarBrake(c.g,c.spin>0||c.kind==='blk'||(c.vP==null?v:c.vP)-v>5*dt,dt);updateCarWheels(c.g,v/K,(c.yaw||0)*2,dt);c.vP=v}
   put3(c,c.s,c.u,(c.yaw||0)+(c.op?Math.PI:0),0);c.g.visible=Math.abs(c.s-ME.s)<700}
  /* le altre auto tra loro: volanti e traffico si urtano e si scostano, nessuno passa attraverso nessuno */
  for(let i=0;i<CARS.length;i++)for(let j=i+1;j<CARS.length;j++){const a=CARS[i],b=CARS[j];if(!a.op!==!b.op||a.kind==='blk'&&b.kind==='blk')continue;const ds=b.s-a.s;if(ds>7||ds<-7)continue;
   const du=b.u-a.u,ol=(a.l+b.l)/2*.96-Math.abs(ds),ow=(a.w+b.w)/2*.98-Math.abs(du);if(ol<=0||ow<=0)continue;const wa=a.kind==='blk'?0:b.kind==='blk'?1:.5,wb=1-wa,vis=Math.abs(a.s-ME.s)<90,g=Math.sign(du)||1;
   if(ow<ol*.6){a.u-=g*ow*wa;b.u+=g*ow*wb;if(a.lv)a.lv=-g*.6;if(b.lv)b.lv=g*.6;const r=Math.abs((a.lv||0)-(b.lv||0));if(vis&&r>2&&!(a.uc>T0)){a.uc=b.uc=T0+.6;spark(a.s,(a.u+b.u)/2,4,[6,3.4,1.2]);sfx.crash(.18)}}
   else{const f=Math.sign(ds)||1,R1=f>0?a:b,F1=f>0?b:a,rel=(R1.v-F1.v)*(a.op?-1:1);a.s-=f*ol*wa;b.s+=f*ol*wb;
    if(rel>0){if(F1.kind==='blk')R1.v*=.35;else{const m=(R1.v+F1.v)/2;R1.v=m-(a.op?-1:1)*rel*.12;F1.v=m+(a.op?-1:1)*rel*.12}
     if(rel>7&&!(a.uc>T0)){a.uc=b.uc=T0+.6;if(vis){spark(F1.s-2,F1.u,10,[6,3.4,1.2]);sfx.crash(clamp(rel/26,.2,.7))}if(F1.kind==='civ'){F1.spin=1.5;F1.sw=(rng()<.5?-1:1)*rr(3,5)}if(R1.kind==='cop'){R1.hp-=rel*1.1;if(R1.hp<=0){R1.spin=3;R1.sw=g*6;if(vis)msg('VOLANTE FUORI STRADA')}}}}}
   for(const c of[a,b])if(!c.op)c.u=clamp(c.u,-5.1,5.5);put3(a,a.s,a.u,(a.yaw||0)+(a.op?Math.PI:0),0);put3(b,b.s,b.u,(b.yaw||0)+(b.op?Math.PI:0),0)}
  popCD-=dt;
  /* scoppio allo scarico quando lasci il gas o finisce il turbo */
  if(popCD<=0&&ME.v>32&&!over&&(tuP&&!tu||gasP&&!gas)){popCD=.5;for(let i=0;i<3;i++)spark(ME.s-2.2,ME.u-.55,2,[2.8,1,.25],.38);noise(.06,1400,1.4,.09,'bandpass');noise(.09,240,.8,.1,'lowpass',.04)}gasP=gas;tuP=tu;
  /* luci delle volanti e sirena */
  let near=null,nd=1e9;for(const c of CARS)if(c.kind!=='civ'){const d=Math.abs(c.s-ME.s);if(d<nd){nd=d;near=c}for(const z of c.g.userData.sir)z.mt.emissiveIntensity=Math.sin(T0*15+z.ph*Math.PI)>0?3.2:.1}
  const bk=Math.sin(T0*15)>0;if(near&&nd<120){at(near.s,near.u,p0);lR.position.set(p0.x,p0.y+3.4,p0.z);lB.position.copy(lR.position);lR.intensity=bk?2.6:0;lB.intensity=bk?0:2.6}else lR.intensity=lB.intensity=0;
  const cd=Math.min(...CARS.filter(c=>c.kind==='cop').map(c=>Math.abs(c.s-ME.s)),200);sirenUpdate(over&&win?0:clamp(1-cd/130,0,1),dt);hr.textContent=cd<199?'VOLANTE '+Math.round(cd)+' m':'';
  /* esiti */
  if(!over){if(ME.hp<=0)finish(false);else if(ME.v<5&&cd<14){slow+=dt;if(slow>3)finish(false)}else slow=Math.max(0,slow-dt);if(ME.s>=LEN)finish(true)}else over+=dt;
  /* auto e fumo */
  ME.lean+=(steer*.05*sp-ME.lean)*Math.min(1,dt*6);put3(ME,ME.s,ME.u,ME.psi-steer*.05*sp,0);ME.g.userData.body.rotation.z=-ME.lean;ME.g.userData.body.rotation.x=(brk?-.018:gas?.008:0);setCarBrake(ME.g,brk,dt);updateCarWheels(ME.g,ME.v/K,-steer,dt);
  if(ME.hp<45&&Math.random()<dt*26)spark(ME.s+1.6,ME.u,1,ME.hp<18?[1.6,.6,.12]:[.16,.16,.17],1);if(tu&&Math.random()<dt*40)spark(ME.s-2.2,ME.u+.5,1,[2.4,1.1,.4],.35);
  for(let i=0;i<NP;i++){const z=pd[i];if(z.t>0){z.t-=dt;z.vy-=9*dt;z.x+=z.vx*dt;z.y+=z.vy*dt;z.z+=z.vz*dt;const a=Math.max(0,z.t/z.T);pp[i*3]=z.x;pp[i*3+1]=z.y;pp[i*3+2]=z.z;pc[i*3]=z.c[0]*a;pc[i*3+1]=z.c[1]*a;pc[i*3+2]=z.c[2]*a}else pc[i*3]=pc[i*3+1]=pc[i*3+2]=0}pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true;
  /* suono e cruscotto */
  const ms=spec(carId);engineUpdate(ms,clamp(ME.v/CR,0,1.05)*ms.vmax,gas?1:0,SET.sfx);if(wind){wind.g.gain.setTargetAtTime(.10*sp*sp,AC.currentTime,.1);wind.f.frequency.setTargetAtTime(350+900*sp,AC.currentTime,.1)}
  shk=Math.max(0,shk-dt*1.8);red=Math.max(0,red-dt*.9);msgT-=dt;if(msgT<.5)hm.style.opacity=Math.max(0,msgT/.5);
  hv.textContent=Math.round(ME.v*3.6);hb.style.width=heat*100+'%';hb.style.background=cool>0?'#8a8f96':heat>.75?'#ff2d55':'#ffd166';hh.style.width=ME.hp+'%';hd.style.width=clamp(ME.s/LEN*100,0,100)+'%';
  ME.tu=tu;ME.brk=brk};
 const cam3=dt=>{const sp=ME.v/52,cov=CARS.some(c=>c.s<ME.s-3&&c.s>ME.s-15&&Math.abs(c.u-camU)<2.3);camL+=((cov?1:0)-camL)*Math.min(1,dt*3.5);const a=at(ME.s-7.4-sp*1.1,0,{}),me=at(ME.s,ME.u,{});camU+=(ME.u*.9-camU)*Math.min(1,dt*5);const b=at(ME.s-7.4-sp*1.1,camU,{}),f=at(ME.s+16,ME.u*.55-steer*-1.2,{});const j=()=>(Math.random()-.5)*(shk*.5+(ME.tu?.035:0)+sp*sp*.012);
  cm.position.set(b.x+j(),Math.max(b.y,me.y-.4)+2.75-sp*.25+camL*2.1+j(),b.z+j());cm.up.set(0,1,0);cm.lookAt(f.x,f.y+1.15,f.z);cm.rotateZ(-steer*.018*sp);const fv=58+sp*13+(ME.tu?9:0);cm.fov+=(fv-cm.fov)*Math.min(1,dt*3);cm.updateProjectionMatrix();
  dome.position.set(cm.position.x,cm.position.y-10,cm.position.z);skyM.uniforms.t.value=T0;waterM.normalMap.offset.set(T0*.012,T0*.02);
  sun.target.position.set(me.x-Math.sin(me.h)*24,me.y,me.z-Math.cos(me.h)*24);sun.position.copy(sun.target.position).addScaledVector(new THREE.Vector3(...(MARE?[.8,.34,-.5]:[-.5,.42,-.75])).normalize(),120);
  spot.position.set(me.x-Math.sin(me.h)*2,me.y+.8,me.z-Math.cos(me.h)*2);const hh2=me.h+ME.psi;spot.target.position.set(me.x-Math.sin(hh2)*30,me.y-.6,me.z-Math.cos(hh2)*30);
  {const P=tailP.geometry.attributes.position,c=Math.cos(me.h+ME.psi),s=Math.sin(me.h+ME.psi);for(const[i,k]of[[0,-.78],[1,.78]])P.setXYZ(i,me.x+c*k+s*2.25,me.y+.95,me.z-s*k+c*2.25);P.needsUpdate=true;tailP.material.size=ME.brk?2:1.05;tailP.material.color.setRGB(ME.brk?3:1.2,.1,.05)}
  for(const I of INST)I.visible=I.userData.mid>ME.s-380&&I.userData.mid<ME.s+(hi?1500:950)};
 const draw=dt=>{cam3(dt);if(comp){R.info.reset();R.toneMapping=THREE.NoToneMapping;fin.uniforms.b.value=clamp((ME.v-24)/34,0,1)*(ME.tu?1.7:1);fin.uniforms.t.value=T0%7;fin.uniforms.red.value=red;fin.uniforms.f.value=over?sm(1.6,2.6,over):1-sm(0,.8,T0);comp.render(dt)}else R.render(sc,cm)};
 const close=()=>{removeEventListener('resize',onR);FUGA=null;box0.hidden=true;document.body.classList.remove('infuga');engineUpdate(null,0,0,false);sirenUpdate(0,.1);if(wind){wind.g.gain.setTargetAtTime(0,AC.currentTime,.1);setTimeout(()=>{try{wind.s.stop()}catch(_){}},600)}
  for(const o of trash)o.dispose&&o.dispose();for(const I of INST)I.dispose&&I.dispose();if(comp){comp.renderTarget1.dispose();comp.renderTarget2.dispose();for(const p of comp.passes)p.dispose&&p.dispose()}R.toneMapping=tm0;R.setRenderTarget(null);PRESS.length=0;done({win,hp:ME.hp})};
 msg(opt&&opt.motto||'CHIETI O GALERA',2.6);for(let i=0;i<4;i++){step(1/60)}
 FUGA={ME,CARS,LEN,step,draw,at,sc,cm,get comp(){return comp},frame(dt){step(dt);if(over>2.8)return close();draw(dt)},end:w=>finish(w),info:()=>({heat,s:ME.s,v:ME.v,hp:ME.hp,over,win,calls:R.info.render.calls,tri:R.info.render.triangles})}})}
