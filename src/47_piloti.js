/* ===================== PILOTI: chi guida contro di te (Atto IV) =====================
   corridori: seguono un tracciato chiuso · cacciatori: ti vengono addosso per le strade · fuggitivo: scappa verso un punto.
   Non sono 'traffic' né 'police': vehiclesTick li disegna e li fa urtare, a guidarli è pilotiTick, chiamato dalla missione. */
const PIL={L:[],bt:0,F:null};
function pilota(tipo,id,c,x,z,ang,o){const v=newVeh('pilota',id,c,x,z,ang,Object.assign({tipo,mission:true,stuck:0,rev:0},o||{}));PIL.L.push(v);return v}
function pilotiVia(){for(const v of PIL.L)if(VEH.includes(v))killVeh(v);PIL.L.length=0;PIL.F=null}
/* tracciato: punti [x,z]; restituisce lunghezze e una funzione che dà il punto a distanza s */
function pista(P){const n=P.length,L=[],A=[0];let t=0;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);L.push(l);t+=l;A.push(t)}
 const dove=s=>{s=((s%t)+t)%t;let i=0;while(i<n-1&&s>=A[i+1])i++;const a=P[i],b=P[(i+1)%n],k=(s-A[i])/L[i];return{x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,i,resto:A[i+1]-s,dx:(b[0]-a[0])/L[i],dz:(b[1]-a[1])/L[i]}};
 // distanza lungo il tracciato del punto più vicino, cercata intorno a dove si era
 const vicino=(x,z,s0)=>{let b=s0,bd=1e9;for(let d=-7;d<=16;d+=.5){const q=dove(s0+d),e=Math.hypot(q.x-x,q.z-z);if(e<bd){bd=e;b=s0+d}}return[b,bd]};return{tot:t,dove,vicino,P}}
const sterzaA=(v,x,z)=>wrapA(Math.atan2(-(x-v.x),-(z-v.z))-v.ang);
/* se resta incastrato fa manovra; se non ne esce, riparte dalla strada */
function manovra(v,dt,c,rif){if(v.rev>0){v.rev-=dt;c.gas=-1;c.steer=-c.steer;c.hand=false}else if(Math.abs(v.vf)<.7&&c.gas>.1){v.stuck+=dt;if(v.stuck>.9){v.stuck=0;v.rev=.7;v.nr=(v.nr||0)+1;if(v.nr>3&&rif&&fuoriVista(v.x,v.z)){v.nr=0;rif()}}}else if(Math.abs(v.vf)>2){v.stuck=0;v.nr=0}return c}
function corridoreTick(v,dt,T0,sTu){const K=T0,[s,off]=K.vicino(v.x,v.z,v.sp||0);v.sp=s;const vv=Math.max(3,v.vf),q=K.dove(s+2.4+vv*.17),qui=K.dove(s),lato=v.lato||0,da=sterzaA(v,q.x-q.dz*lato,q.z+q.dx*lato);
 // elastico: chi è davanti alza un po' il piede, chi è dietro rischia di più
 const el=1+clamp((sTu-s)/70,-.13,.16),vm=v.s.vmax*(v.forte||.9)*el,cv=qui.resto<vv*.62?clamp(7.6+qui.resto*.75,8.4,vm):vm;let gas=v.vf<cv?1:v.vf>cv+1.5?-.75:0;if(Math.abs(da)>.9)gas=Math.min(gas,.4);
 for(const o of VEH)if(o!==v&&o.kind!=='wreck'||o===PL.car&&o!==v){const dx=o.x-v.x,dz=o.z-v.z,av=-Math.sin(v.ang)*dx-Math.cos(v.ang)*dz,la=Math.cos(v.ang)*dx-Math.sin(v.ang)*dz;if(av>.4&&av<3.4&&Math.abs(la)<.9){v.lato=clamp((v.lato||0)+(la>0?-1:1)*dt*3.2,-1.05,1.05);break}}
 v.lato=clamp((v.lato||0)+((v.lato0||0)-(v.lato||0))*dt*.6,-1.05,1.05);
 const c=manovra(v,dt,{gas,steer:clamp(da*2.6,-1,1),hand:Math.abs(da)>1.1&&v.vf>10,agile:1.25,presa:1.35},()=>{const q=K.dove(s);v.x=q.x;v.z=q.z;v.ang=Math.atan2(-q.dx,-q.dz);v.vf=6});if(off>5&&fuoriVista(v.x,v.z)){const q=K.dove(s);v.x=q.x;v.z=q.z}stepCar(v,c,dt)}
/* scende il campo di distanze F di qualche casella e guida lì */
function campoVerso(v,F){let cx=Math.floor(v.x),cz=Math.floor(v.z);const f=(x,z)=>inb(x,z)?F[z*W+x]:32767;if(f(cx,cz)>=32767)return null;for(let st=0;st<3;st++){let bx=cx,bz=cz,b=f(cx,cz);for(const[a,c]of[[0,-1],[1,0],[0,1],[-1,0],[1,-1],[1,1],[-1,1],[-1,-1]]){if(a&&c&&!(drivable(cx+a,cz)&&drivable(cx,cz+c)))continue;const q=f(cx+a,cz+c);if(q<b){b=q;bx=cx+a;bz=cz+c}}if(bx===cx&&bz===cz)break;cx=bx;cz=bz}return[cx+.5,cz+.5]}
/* un campo solo su strada, da un punto fisso: per chi scappa. Il marciapiede costa di più */
function campoDa(x,z){const F=new Int16Array(W*H).fill(32767),Q=[Math.floor(z)*W+Math.floor(x)];F[Q[0]]=0;for(let h=0;h<Q.length;h++){const k=Q[h],a=k%W,c=(k/W)|0,d=F[k]+1;for(const[i,j]of DIRS){const X=a+i,Z=c+j;if(inb(X,Z)&&F[Z*W+X]>d&&(roadOK(X,Z)||d<9&&drivable(X,Z))){F[Z*W+X]=d;Q.push(Z*W+X)}}}return F}
function cacciaTick(v,dt,tg){const d=Math.hypot(tg.x-v.x,tg.z-v.z);if(d>44||d>25&&(v.lon=(v.lon||0)+dt)>3){v.lon=0;for(let t=0;t<40;t++){const k=pick(LANE.nodes)>>2,x=k%W+.5,z=((k/W)|0)+.5,e=Math.hypot(x-tg.x,z-tg.z);if(e>17&&e<27&&fuoriVista(x,z)&&!VEH.some(o=>Math.hypot(o.x-x,o.z-z)<2.5)){v.x=x;v.z=z;v.vf=5;v.ang=Math.atan2(-(tg.x-x),-(tg.z-z));break}}}else if(d<=25)v.lon=0;
 let q=[tg.x,tg.z];if(!(d<5&&losClear(v.x,v.z,tg.x,tg.z)))q=campoVerso(v,v.tg?v.tgF||FIELD:FIELD)||q;const da=sterzaA(v,...q);let gas=Math.abs(da)>1.3?.45:1;const vm=v.s.vmax*(v.forte||.85);if(v.vf>vm)gas=0;if(d<2.4&&Math.abs(tg.vf||0)<2)gas=-.2;
 stepCar(v,manovra(v,dt,{gas,steer:clamp(da*2.3,-1,1),hand:Math.abs(da)>1.6&&v.vf>8,agile:1.1,presa:1.1}),dt)}
function fuggeTick(v,dt){const q=campoVerso(v,PIL.F);if(!q){stepCar(v,{gas:0,steer:0,hand:true},dt);return}const da=sterzaA(v,...q),d=dist2P(v.x,v.z),vm=v.s.vmax*(v.forte||.7)*(d>17?.6:d>11?.8:1)*(v.hp<v.s.hp*.5?.82:1);let gas=v.vf<vm*(Math.abs(da)>.7?.5:1)?1:v.vf>vm+1?-.5:0;stepCar(v,manovra(v,dt,{gas,steer:clamp(da*2.5,-1,1),agile:1.2,presa:1.3},()=>{const n=freeRoadNear({x:Math.floor(v.x),z:Math.floor(v.z)});v.x=n[0];v.z=n[1]}),dt)}
function pilotiTick(dt,o){o=o||{};PIL.L=PIL.L.filter(v=>VEH.includes(v));const vivi=PIL.L.filter(v=>v.kind==='pilota');if(!vivi.length)return;if(vivi.some(v=>v.tipo==='caccia'&&!v.tg)&&(PIL.bt-=dt)<=0){PIL.bt=.35;const[px,pz]=ppos();bfs(Math.floor(px),Math.floor(pz))}
 for(const v of vivi){if(o.fermi){v.vf=v.vl=0;continue}if(v.tipo==='corre')corridoreTick(v,dt,o.pista,o.sTu||0);else if(v.tipo==='caccia'){const t=v.tg||(PL.car||PL);if(v.tg&&(v.tgT=(v.tgT||0)-dt)<=0){v.tgT=.5;v.tgF=campoDa(v.tg.x,v.tg.z)}cacciaTick(v,dt,t)}else if(v.tipo==='fugge')fuggeTick(v,dt)}}

/* ===================== LA GARA: lungomare, Via Muzii, Via Regina, Viale Muzii... un anello di strade vere, tre giri, di notte ===================== */
const GARA={on:false,R:[[118,126],[118,13],[82,13],[82,108],[118,108]],K:null,giri:3};
const GARAP=()=>PLACES.gara||{x:116,z:126};
/* prepara griglia e avversari. auto: quella del giocatore. riv: [modello, colore, forza, nome] */
function garaVia(auto,riv){GARA.K=GARA.K||pista([[118,108],[118,13],[82,13],[82,108]]);GARA.on=true;for(const v of[...VEH])if(v!==auto&&(v.kind==='traffic'||v.kind==='parked'&&!v.mine)&&(Math.abs(v.x-118)<2.4&&v.z<112||Math.abs(v.z-13)<2.4&&v.x>79||Math.abs(v.x-82)<2.4&&v.z<112||Math.abs(v.z-108)<2.4&&v.x>79))killVeh(v);
 const G={auto,riv:[],giro:0,s:0,smax:0,cp:0,t:0,via:4.2,ord:4,fin:null,arr:[],su:0};auto.x=118.5;auto.z=101;auto.ang=0;auto.vf=auto.vl=0;[G.s]=GARA.K.vicino(118.5,101,7);
 riv.forEach(([id,c,f,n],i)=>{const v=pilota('corre',id,c,i%2?118.5:117.4,98.4-Math.floor(i/2+.5)*2.6+(i?0:2.6),0,{forte:f,nome:n,lato0:i%2?.5:-.5,lato:i%2?.5:-.5});v.sp=GARA.K.vicino(v.x,v.z,8)[0];G.riv.push(v)});M.G=G;return G}
/* un passo di gara. Restituisce 0 finché si corre, poi la posizione d'arrivo; -1 se la macchina è andata */
function garaTick(dt){const G=M.G,K=GARA.K,a=G.auto,giri=GARA.giri,Lg=K.tot;if(!a||!VEH.includes(a)||a.kind==='wreck')return -1;
 if(G.via>0){const p=Math.ceil(G.via-1);G.via-=dt;const n=Math.ceil(G.via-1);a.vf=a.vl=0;a.x=118.5;a.z=101;a.ang=0;pilotiTick(dt,{fermi:true});if(n!==p&&n>=0){if(n>0){big(String(n));tone(440,.16,'square',.04)}else{big('VIA');tone(880,.5,'square',.05);for(const v of G.riv)v.vf=3}}setObj('Tre giri: lungomare, poi il centro, poi di nuovo il mare');if(G.via>1)return 0}
 G.t+=dt;if(PL.car!==a){setObj('Torna in macchina: la gara va avanti lo stesso',a.x,a.z);pilotiTick(dt,{pista:K,sTu:G.s});if((G.fuori=(G.fuori||0)+dt)>14)return -1;return 0}G.fuori=0;
 // avanzamento: conta solo se si passa davvero dai quattro angoli
 const[s,off]=K.vicino(a.x,a.z,G.s);if(off<7){G.s=s;G.smax=Math.max(G.smax,s)}else if((G.persa=(G.persa||0)+dt)>1.2){G.persa=0;let b=G.s,bd=1e9;for(let q=G.smax-14;q<G.smax+14;q+=1){const p=K.dove(q),e=Math.hypot(p.x-a.x,p.z-a.z);if(e<bd){bd=e;b=q}}if(bd<9)G.s=b}
 pilotiTick(dt,{pista:K,sTu:G.s});const giro=Math.min(giri,Math.floor((G.s-7)/Lg)+1);if(giro>G.giro){G.giro=giro;if(giro>1)big(giro===giri?'ULTIMO GIRO':'GIRO '+giro)}
 for(const v of G.riv)if(!v.arr&&v.sp>=giri*Lg+7){v.arr=true;G.arr.push(v)}
 const davanti=G.riv.filter(v=>VEH.includes(v)&&v.kind==='pilota'&&(v.arr||v.sp>G.s)).length;G.ord=davanti+1;
 const n=K.dove(G.s),ang=K.P[(n.i+1)%4],[px,pz]=[ang[0],ang[1]];setObj(G.ord+'° su '+(G.riv.length+1)+' · giro '+Math.max(1,giro)+' di '+giri,px,pz);
 if(n.resto>4&&-Math.sin(a.ang)*n.dx-Math.cos(a.ang)*n.dz<-.4&&a.vf>2){if((G.contro=(G.contro||0)+dt)>1.4){G.contro=-2;toast('Contromano: gira la macchina.')}}else G.contro=Math.min(0,G.contro||0);
 if(G.s>=giri*Lg+7){const pos=G.arr.length+1;GARA.on=false;return pos}return 0}
function garaChiudi(){GARA.on=false;pilotiVia();delete M.G}

/* ===================== ronde: guardie disarmate che camminano, si fermano, si girano. Vedono in un cono davanti a loro ===================== */
const vistaLibera=(x0,z0,x1,z1)=>{const n=Math.ceil(Math.hypot(x1-x0,z1-z0)*4);for(let i=1;i<n;i++){const t=i/n,X=Math.floor(x0+(x1-x0)*t),Z=Math.floor(z0+(z1-z0)*t);if(T(X,Z)==='B'||BLOCCHI.has(Z*W+X))return false}return true};
const TORCIA=(()=>{const s=new THREE.Shape();s.moveTo(0,0);s.absarc(0,0,5.4,Math.PI/2-.42,Math.PI/2+.42,false);s.lineTo(0,0);const g=new THREE.ShapeGeometry(s,18);g.rotateX(-Math.PI/2);return g})();
function ronda(P,look){const p=spawnPed('gett',P[0][0],P[0][1],{keep:true,look:look||{shirt:'#23324a',pants:'#1a2130',cap:'#1a2130',hair:'#555',sleeve:'#23324a'}});const c=new THREE.Mesh(TORCIA,new THREE.MeshBasicMaterial({color:0xffe08a,transparent:true,opacity:.3,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));c.position.y=.05;c.renderOrder=4;c.userData.hd=1;scene.add(c);Object.assign(p,{P,ip:1,cono:c,att:0,vis:0,spd:1.35,ronda:true});p.guardX=null;return p}
function rondaVia(p){scene.remove(p.cono);if(PEDS.includes(p))removePed(p)}
/* true quando ti ha visto davvero */
function rondaTick(p,dt){if(p.dead||!PEDS.includes(p)){p.cono.visible=false;return false}const[tx,tz]=p.P[p.ip],dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);if(p.att>0){p.att-=dt;p.mv=0;p.ang+=Math.sin(performance.now()/420+p.x)*dt*1.1}else if(d<.25){p.ip=(p.ip+1)%p.P.length;p.att=1.1+Math.random()*1.1}else{const a=Math.atan2(-dx,-dz),da=wrapA(a-p.ang);p.ang+=clamp(da,-3.2*dt,3.2*dt);if(Math.abs(da)<.5){p.x+=dx/d*p.spd*dt;p.z+=dz/d*p.spd*dt;p.mv=p.spd}else p.mv=0}
 p.p.g.position.set(p.x,0,p.z);p.p.g.rotation.y=p.ang;p.cono.visible=true;p.cono.position.set(p.x,.05,p.z);p.cono.rotation.y=p.ang;const ex=PL.x-p.x,ez=PL.z-p.z,e=Math.hypot(ex,ez),av=(-Math.sin(p.ang)*ex-Math.cos(p.ang)*ez)/(e||1);
 const vede=!PL.car&&(e<5.4&&av>Math.cos(.42)||e<1.1)&&vistaLibera(p.x,p.z,PL.x,PL.z);p.vis=clamp(p.vis+(vede?dt*(e<2.6?2.6:1.5):-dt*.8),0,1);p.cono.material.color.setHex(p.vis>.08?0xff5a3a:0xffe08a);p.cono.material.opacity=.26+p.vis*.4;return p.vis>=1}
