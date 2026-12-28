/* ---------------- i posti utili si vedono dalla strada: luce azzurra all'ingresso e cartello sospeso che dice cosa ci trovi ---------------- */
const UTILI={casatua:['CASA','Casa tua','Casa tua: una stanza al terzo piano, affitto in nero. Qui dormi, ti rimetti in sesto e salvi.'],zio:['ARMI','Officina Lo Zio','Il vecchio dell\'officina ti guarda le mani, non la macchina: «Nipote, se ti serve qualcosa che fa rumore, bussa.»'],
 sarto:['GIUBBOTTI','Sarteria Blindata','Il sarto è sulla porta: «Una fodera che ferma tutto. Quasi tutto.»'],
 baretto:['BARETTO','Il Baretto','Musica tra i pini, lucine accese. Al bancone c\'è una che sa tutto di tutti.'],
 ospedale:['CURE','Pronto soccorso',''],
 poste:['POSTE','Le Poste','Le Poste di Corso Vittorio: di giorno la fila, di notte la cassaforte.'],banca:['BANCA','Banca del Litorale','Banca del Litorale. Marmo fuori, contanti dentro.'],
 bisca:['CIRCOLO','',''],bar:['BAR','',''],astoria:['BAR','',''],bar_n:['BAR','',''],ricev:['SCHEDINA','','«Si gioca di sera, si piange di giorno.» La ricevitoria è di fronte allo stadio.'],stadio:['STADIO','',''],
 sala:['GIOCHI','Boom! Sala Giochi',''],
 garage:['GARAGE','Garage Zanni',''],
 autosilo:['RICETTATORE','Autosilo Zanni',''],
 vernice_n:['VERNICE','Targa & Vernice',''],vernice_s:['VERNICE','Targa & Vernice','']};
const INSEGNE=(()=>{const AZ='#5fd4ff',L=[];
 const ct=canvas(16,128),cg=ct.getContext('2d'),gr=cg.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(70,190,255,0)');gr.addColorStop(0.6,'rgba(70,190,255,.28)');gr.addColorStop(1,'rgba(120,220,255,.9)');cg.fillStyle=gr;cg.fillRect(0,0,16,128);
 const cp=canvas(128,128),pg=cp.getContext('2d'),pr=pg.createRadialGradient(64,64,0,64,64,64);pr.addColorStop(0,'rgba(120,220,255,.95)');pr.addColorStop(0.45,'rgba(50,160,255,.45)');pr.addColorStop(1,'rgba(20,90,255,0)');pg.fillStyle=pr;pg.fillRect(0,0,128,128);
 const add=o=>new THREE.MeshBasicMaterial(Object.assign({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending},o));
 const beamM=add({map:tex(ct),side:THREE.DoubleSide}),poolM=add({map:tex(cp)}),ringM=add({color:0x6fd8ff,opacity:0.9});
 const beamG=new THREE.CylinderGeometry(0.5,0.5,3.2,18,1,true),poolG=new THREE.PlaneGeometry(4.6,4.6).rotateX(-Math.PI/2),ringG=new THREE.RingGeometry(0.62,0.76,36).rotateX(-Math.PI/2);
 for(const k in UTILI){const q=PLACES[k];if(!q)continue;const g=new THREE.Group();g.position.set(q.x+.5,0,q.z+.5);
  const beam=new THREE.Mesh(beamG,beamM);beam.position.y=1.6;const pool=new THREE.Mesh(poolG,poolM);pool.position.y=0.07;const ring=new THREE.Mesh(ringG,ringM);ring.position.y=0.09;
  const c=canvas(512,128),x=c.getContext('2d'),t=UTILI[k][0];x.font='54px Bungee,sans-serif';const w=Math.min(500,x.measureText(t).width+56),x0=256-w/2;
  x.fillStyle='rgba(6,20,38,.94)';x.strokeStyle=AZ;x.lineWidth=6;x.beginPath();x.moveTo(x0+18,16);x.arcTo(x0+w,16,x0+w,112,18);x.arcTo(x0+w,112,x0,112,18);x.arcTo(x0,112,x0,16,18);x.arcTo(x0,16,x0+w,16,18);x.closePath();x.fill();x.stroke();
  x.fillStyle='#d9f5ff';x.textAlign='center';x.textBaseline='middle';x.fillText(t,256,67);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));sp.scale.set(4.8,1.2,1);sp.position.y=3.1;sp.renderOrder=20;
  g.add(beam,pool,ring,sp);scene.add(g);L.push({k,g,sp,ring})}
 return{L,tick(){const on=S&&S.ph!=='wait',t=performance.now()/1000;const[px,pz]=S?ppos():[0,0];beamM.opacity=0.75+Math.sin(t*2.4)*0.2;
  for(const o of L){const d=Math.hypot(o.g.position.x-px,o.g.position.z-pz);o.g.visible=on&&!GARA.on&&d<46&&!(o.k==='garage'&&!garageAperto())&&!(['sala','garage','autosilo','casatua','poste','banca','bisca','bar','astoria','bar_n','ricev','stadio'].includes(o.k)&&S.ph!=='libero');if(!o.g.visible)continue;o.ring.scale.setScalar(1+Math.sin(t*2.4)*0.08);o.sp.position.y=3.1+Math.sin(t*2)*0.08;
   if(d<6&&S.ph!=='dead'&&!S.flags['visto_'+o.k]&&UTILI[o.k][2]){S.flags['visto_'+o.k]=true;toast(UTILI[o.k][2])}}}}})();
/* negozio e auto vicini: il tasto dell'auto resta dell'auto, il negozio ne prende un altro (sul telefono si tocca la scritta) */
let labB='',hintAct='ENTER',hintNow='';
function bussa(testo){const v=nearestEnterable();if(!v){setHint(testo+(isTouch?'':' · E'));labB='ENTRA';return PRESSED('ENTER')}
 hintAct='OK';setHint(isTouch?'Tocca qui per entrare: '+testo:'Z: '+testo+'   ·   E: sali in auto');return FR.has('OK')&&!FR.has('ENTER')&&!FR.has('FIRE')}
$('#hint').addEventListener('pointerdown',e=>{if(isTouch){e.preventDefault();e.stopPropagation();if(hintNow)PRESS.push(hintNow)}});
