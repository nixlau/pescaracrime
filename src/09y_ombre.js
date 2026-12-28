/* ===================== OMBRE SENZA MAPPA DELLE OMBRE (Pixel 10 e altre schede PowerVR) =====================
   Su quelle schede il driver perde la grafica dopo poche migliaia di disegni che leggono la mappa delle ombre: la città si congela.
   HDX.noOmbre (deciso in hd_10_core, build.py) spegne la mappa; le ombre dei palazzi le calcola il suolo camminando verso il sole
   sulla griglia delle altezze (canale alfa di tType), quelle degli alberi sono macchie. Auto e persone hanno già la loro. */
HDX.safe('ombre leggere',()=>{const hd=HDX;if(!hd.noOmbre)return;
 renderer.shadowMap.enabled=false;renderer.shadowMap.autoUpdate=false;sun.castShadow=false;
 const t=hd.world.tType,td=t.image.data,bht=hd.world.bht,scrivi=()=>{for(let i=0;i<W*H;i++)td[i*4+3]=Math.min(255,Math.round((bht[i]||0)*12));t.needsUpdate=true};scrivi();
 const L=hd.ombreAlberi||[];if(L.length){const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);const m=hd.blobMat.clone();m.opacity=.42;const I=new THREE.InstancedMesh(g,m,L.length),M=new THREE.Matrix4();L.forEach(([x,z],i)=>{M.makeScale(1.9,1,1.9);M.setPosition(x+.18,.05,z-.14);I.setMatrixAt(i,M)});I.frustumCulled=false;I.renderOrder=1;I.userData.hd=1;scene.add(I)}
 let fs=hd.fs,q=0;const u=hd.uOmb.value;hd.onTick(()=>{const x=sun.position.x-sun.target.position.x,y=sun.position.y-sun.target.position.y,z=sun.position.z-sun.target.position.z,l=Math.hypot(x,z)||1;u.set(x/l,z/l,Math.max(.18,y/l),.92*hd.day+.4*hd.night*(1-hd.day));if(++q%40===0&&hd.fs!==fs){fs=hd.fs;scrivi()}})});
