/* ---------------- IL BARETTO in Pineta e Natasha, da Dino Volante: chiacchiere, Negroni, alibi, dritte, un giro sul lungomare ---------------- */
const DRITTE=[
 {k:'trabocco',v:2500000,l:['Quelli delle sigarette passano al trabocco, sul molo. Quando il mare è mosso lasciano la cassa lì sotto e tornano domani.','Stasera il mare è mosso.'],o:'La cassa dei contrabbandieri, sotto il trabocco'},
 {k:'stadio',v:1800000,l:['Lo sai i bagarini dello stadio? Non si fidano delle banche e fanno bene: in banca li conoscono.','L\'incasso lo tengono dietro il cancello grande. In una busta del pane.'],o:'La busta del pane dei bagarini, allo stadio'},
 {k:'radio',v:2200000,l:['Quello di Radio Libera si fa pagare la pubblicità in contanti. Ai Colli, dove sta l\'antenna.','Dice a tutti che la radio è in perdita. Io di perdite così ne vorrei due.'],o:'La pubblicità in nero di Radio Libera, ai Colli'}];
const PETT=[['Una volta alla stazione c\'era una certa Lulù che conosceva i segreti di mezza Pescara. Un giorno è partita e m\'ha lasciato un quaderno.','Ci sta scritta gente che oggi inaugura i ponti.'],
 ['Quello della Questura viene qui a bere latte. Latte! Uno così o ha l\'ulcera o ha la coscienza.'],['Il Saraceno? Ordina una cedrata e non la paga. Ha paura solo di sua madre.'],
 ['Dino Volante ha detto a tutti che nella cassaforte teneva solo ricordi. Allora perché piangeva?'],['Il gioielliere del Corso ha due famiglie: una a Pescara e una a Chieti. Nessuna delle due lo sa.']];
let NAT=null,GIRO=null,natCD=0;const LUCINE=[];
(()=>{const r=LM.baretto&&LM.baretto.r;if(!r)return;const cs=['#ff4f8b','#ffd166','#5ff2ff','#8dff6a','#ff9a3c'],g=new THREE.SphereGeometry(0.12,8,6),wire=[];
 const P=[[r[0]-1.6,r[1]-1.2],[r[2]+2.4,r[1]-1.2],[r[2]+2.6,r[3]+3],[r[0]+1.4,r[3]+3.4],[r[0]-1.6,r[3]+2.8]],y=2.1;
 cs.forEach((c,ci)=>{const m=new THREE.MeshBasicMaterial({color:col(c),toneMapped:false}),L=[];
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],n=Math.max(5,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/0.42));for(let k=0;k<n;k++)if((k+i)%5===ci){const q=k/n;L.push([a[0]+(b[0]-a[0])*q,y-Math.sin(q*Math.PI)*0.5,a[1]+(b[1]-a[1])*q])}}
  const im=new THREE.InstancedMesh(g,m,L.length),mt=new THREE.Matrix4();L.forEach((p,i)=>im.setMatrixAt(i,mt.makeTranslation(...p)));im.frustumCulled=false;scene.add(im);LUCINE.push({m,c:col(c).clone(),ci})});
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];for(let k=0;k<12;k++)for(const q of[k/12,(k+1)/12])wire.push(a[0]+(b[0]-a[0])*q,y+0.06-Math.sin(q*Math.PI)*0.5,a[1]+(b[1]-a[1])*q);const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.05,y,6),new THREE.MeshStandardMaterial({color:0x4a3018}));pl.position.set(a[0],y/2,a[1]);scene.add(pl)}
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wire,3));scene.add(new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:0x2a2018})))})();
/* il bancone, a destra della porta: dietro ci sta Natasha */
(()=>{const q=PLACES.baretto,g=new THREE.Group(),b=(w,h,d,x,y,z,c,e)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,roughness:.7,emissive:e||0}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m)};
 b(2.1,.62,.3,0,.31,0,0x6b4423);b(2.3,.07,.46,0,.66,0,0xb07a42);['#2e7d32','#c0392b','#f1c40f','#e8f4f8','#e67e22'].forEach((c,i)=>b(.09,.26,.09,-.85+i*.17,.82,-.05,col(c),col(c).multiplyScalar(.35)));g.position.set(q.x+2.35,0,q.z+.75);scene.add(g);
 const l=new THREE.PointLight(0xffb070,1.6,5,2);l.position.set(q.x+2.35,1.9,q.z+1);scene.add(l)})();
const notte=()=>(S.atto||1)*1000+(S.day||0);
function barettoTick(dt){if(!S||S.ph==='dead')return;const q=PLACES.baretto,d=dist2P(q.x,q.z),t=performance.now()/1000;natCD-=dt;
 if(d<45)for(const l of LUCINE)l.m.color.copy(l.c).multiplyScalar(0.9+0.5*Math.sin(t*3+l.ci*1.3));
 if(NAT&&!PEDS.includes(NAT))NAT=null;if(!NAT&&!GIRO&&d<40){NAT=spawnPed('nat',q.x+2.35,q.z+.15,{keep:true,hostile:false});NAT.ang=Math.PI;NAT.guardX=NAT.x;NAT.guardZ=NAT.z}
 if(NAT){NAT.hp=999;NAT.flee=0;NAT.x=NAT.guardX;NAT.z=NAT.guardZ;if(d<6)NAT.ang=Math.atan2(-(ppos()[0]-NAT.x),-(ppos()[1]-NAT.z))}
 if(GIRO)giroTick(dt);if(PL.car||busy()||natCD>0||GIRO||S.ph==='wait')return;
 if((nearPlace('baretto',1.7)||dist2P(q.x+2.35,q.z+1.2)<1.4)&&bussa('Il Baretto, da Natasha')){natCD=1;natasha()}}
async function natasha(){const libero=S.ph==='libero';
 if(!S.flags.natasha){S.flags.natasha=1;await say(['Lucine tra i pini, un juke-box, le sedie di plastica nella sabbia.','Dietro il bancone c\'è una ragazza coi capelli cotonati e gli orecchini a cerchio: NATASHA.'],'IL BARETTO');
  await say(['Tu sei quello del Ponte. '+(S.nick||'Il ragazzo')+'. Qui si sa tutto, sai?','Tranquillo: quello che so lo vendo, ma mica a tutti.'],'NATASHA')}
 const al=lvl()>0,fee=300000*Math.max(1,lvl()),opz=[['chi','Due chiacchiere'],['neg','Un Negroni (15.000 L.)']];if(al)opz.push(['ali','«Stasera sono sempre stato qui» ('+fmtL(fee)+')']);if(libero&&S.giroN!==notte())opz.push(['giro','La porti a fare un giro']);opz.push(['via','Buonanotte']);
 const c=opz[await choose('NATASHA asciuga un bicchiere sotto le lucine. «Ciao, '+(S.nick||'bello')+'. Che vi do?»',opz.map(o=>o[1]),'IL BARETTO')][0];
 if(c==='chi'){const n=S.dritteN||0;if(libero&&!S.dritta&&n<DRITTE.length&&S.drittaN!==notte()){const D=DRITTE[n];S.dritteN=n+1;S.drittaN=notte();S.dritta=n;await say(D.l.concat('Io non ti ho detto niente. Se trovi, il dieci per cento è mio.'),'NATASHA');sfx.jingle();return}
  return say(PETT[(S.pett=((S.pett||0)+1))%PETT.length],'NATASHA')}
 if(c==='neg'){if(S.lire<15000&&S.flags.natasha<2)return say('Offro io, va\'. Ma la prossima volta paghi tu.','NATASHA').then(()=>{S.hp=Math.min(100,S.hp+40)});if(S.flags.natasha<2)S.lire-=15000;S.hp=Math.min(100,S.hp+40);{const v=VZ();v.alc=clamp(v.alc+1.5,0,5.8);v.bev++}sfx.jingle();return say(S.flags.natasha>1?'Per te offre la casa. Non ti ci abituare.':'Negroni con la scorza d\'arancia, e il juke-box parte da solo. Salute.','NATASHA')}
 if(c==='ali'){if(policeNear(14))return say('Ce li hai alla porta, bello. Un alibi si costruisce prima, non mentre bussano.','NATASHA');if(S.lire<fee)return say('Il mio ricordo costa. A credito non mi ricordo niente.','NATASHA');
  S.lire-=fee;S.heat=0;S.calmT=0;for(const v of[...VEH])if(v.kind==='police')killVeh(v);sfx.jingle();return say(['Agente? Sì, è stato qui tutta la sera. Ha pure perso a briscola.','A posto. Stavi qui. Mi devi pure una briscola.'],'NATASHA')}
 if(c==='giro'){const v=VEH.filter(v=>(v.mine||v.kind==='parked')&&v.s.body!=='moto'&&dist2P(v.x,v.z)<11).sort((a,b)=>(b.mine?1:0)-(a.mine?1:0)||dist2P(a.x,a.z)-dist2P(b.x,b.z))[0];
  if(!v)return say('E la macchina dove sta? A piedi ci vado da sola. Portala qui sotto i pini.','NATASHA');if(lvl()>0)return say('Con le sirene dietro? Un\'altra sera.','NATASHA');
  S.giroN=notte();await say(['Lungomare, finestrini giù e musica a palla. Fino ai Bagni Albatro e ritorno.','E guida come si deve: se mi rovesci il Negroni scendo.'],'NATASHA');if(NAT){removePed(NAT);NAT=null}GIRO={v,t:150,hp:v.hp,and:true,fuori:0,f:0};big('NOTTE IN PINETA');return}
 return say('Notte. E ricordati: qua non ti ho mai visto.','NATASHA')}
const GFR=['«Accelera, che \'sta canzone è bella!»','«Al semaforo ci guardano tutti. Che guardassero.»','«Da piccola qua ci vendevo le conchiglie. Finte.»','«La prossima volta guido io.»','«Lulù diceva: mai salire in macchina con uno che non sa parcheggiare.»'];
function giroFine(ok,m){GIRO=null;setObj('');natCD=1;if(ok){S.flags.natasha=2;big('LEGGENDA DELLA PINETA');sfx.jingle();say(['Riportami qua. Ecco, bravo.','Da stasera il Negroni lo offre la casa. E se sento qualcosa, te lo dico prima che agli altri.'],'NATASHA').then(()=>{S.drittaN=0})}else toast(m)}
function giroTick(dt){const G=GIRO,v=G.v;if(S.ph!=='libero'){GIRO=null;return}G.t-=dt;
 if(!VEH.includes(v)||v.kind==='wreck'||v.fireT>0)return giroFine(false,'Natasha scende un attimo prima delle fiamme. «Bella serata, eh.»');if(G.hp-v.hp>v.s.hp*0.3)return giroFine(false,'«Il Negroni addosso no!» Natasha scende al primo incrocio e torna a piedi.');
 if(lvl()>=2)return giroFine(false,'«Con le volanti dietro no, bello.» Natasha scende al volo e sparisce tra i pini.');if(G.t<=0)return giroFine(false,'«Sto facendo tardi al bancone.» Natasha si fa riportare da un altro.');
 if(PL.car!==v){G.fuori+=dt;setObj('Torna in macchina: Natasha aspetta',v.x,v.z);if(G.fuori>14)giroFine(false,'Natasha si è stufata di aspettare in macchina.');return}G.fuori=0;
 if((G.f-=dt)<=0){G.f=17;toast(GFR[G.i=((G.i==null?-1:G.i)+1)%GFR.length])}
 objAt(G.and?'albatro':'baretto',(G.and?'Lungomare con Natasha, fino ai Bagni Albatro':'Riporta Natasha al Baretto')+' · '+Math.ceil(G.t)+' s');
 if(G.and&&nearPlace('albatro',6)){G.and=false;toast('«Senti il mare? Adesso torniamo, che sennò mi si annacqua il bancone.»')}else if(!G.and&&nearPlace('baretto',6)&&Math.abs(v.vf)<2)giroFine(true)}
/* la dritta: la busta compare quando ci arrivi vicino, vale finché non la prendi */
let busta=null;function drittaTick(){const D=DRITTE[S.dritta];if(!D){S.dritta=null;return false}const q=PLACES[D.k];objAt(D.k,D.o);
 if(!busta&&dist2P(q.x,q.z)<30){const[x,z]=freeSpotNear(q.x+.5,q.z+.5);busta=addPick('cash',x,z,D.v,{life:Infinity})}if(busta){OBJ.x=busta.x;OBJ.z=busta.z;if(!PICKS.includes(busta)){busta=null;S.dritta=null;setObj('');const p=D.v*0.1;S.lire-=p;toast('Il dieci per cento va a Natasha: '+fmtL(p)+'.')}}return true}
