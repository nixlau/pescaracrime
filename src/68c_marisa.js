/* ===================== MARISA, in fondo alla pineta: solo di notte (21-6), dall'Atto III =====================
   Si sale solo in macchina: il posto ce lo mette chi arriva. La macchina si muove sulle sospensioni, poi stacco a nero. Mai altro. */
const MARX=[115.4,227.4],LOOKM={shirt:'#2f6f73',pants:'#2a2430',hair:'#1d1512',dress:true};let MARI=null,SEDIA=null;
const STORIEM=['«Io gli uomini li capisco dagli ammortizzatori. I tuoi fischiano.»','«Quella della stazione dice che le piacciono i treni. A me i pini. Non partono.»','«D\'estate ci vengono le famiglie col cocomero. Poi trovano la sedia, e pensano a un pescatore.»','«Ho fatto la sarta undici anni. Qua si sta seduti lo stesso, ma si prende aria.»'];
function marisaVia(){if(MARI){if(PEDS.includes(MARI))removePed(MARI);MARI=null}if(SEDIA){scene.remove(SEDIA);SEDIA=null}}
function marisaTick(){const qui=S.atto>=3&&notteF()&&dist2P(...MARX)<34;if(MARI&&!PEDS.includes(MARI))MARI=null;if(!qui)return marisaVia();
 if(!MARI){const[x,z]=freeSpotNear(...MARX);MARI=spawnPed('gett',x,z,{keep:true,look:LOOKM,guardX:x,guardZ:z});MARI.ang=Math.PI;
  if(!SEDIA){const L=[],q=(w,h,d,X,Y,Z,rx,c)=>L.push([new THREE.BoxGeometry(w,h,d),mtx(X,Y,Z,rx),col(c)]);q(.36,.03,.34,0,.3,0,0,'#c8372d');q(.36,.34,.03,0,.48,.17,.2,'#efe9da');for(const s of[-.17,.17]){q(.025,.46,.025,s,.18,.02,.7,'#b9bdc1');q(.025,.46,.025,s,.18,.02,-.7,'#b9bdc1')}SEDIA=new THREE.Mesh(mergeC(L,true),CM.dark);SEDIA.castShadow=true;SEDIA.position.set(x+.75,0,z-.2);SEDIA.rotation.y=-.4;scene.add(SEDIA)}}
 MARI.flee=0;const d=dist2P(MARI.x,MARI.z);if(!PL.car&&d<1.7&&bussa('La donna con la sedia pieghevole')){shopCD=1;return marisa()}
 if(PL.car&&d<3.4&&Math.abs(PL.car.vf)<.8){setHint((isTouch?'Tocca ENTRA: ':'E: ')+'abbassa il finestrino');labB='PARLA';if(PRESSED('ENTER')){shopCD=1;return marisa()}}}
/* in fondo allo slargo, con i pini attorno (lo disegna mappa.js) */
function sottoIPini(v){for(let r=0;r<4;r+=.5)for(let k=0;k<12;k++){const a=k*Math.PI/6,x=113+Math.cos(a)*r,z=225+Math.sin(a)*r*.6;if(fitsV(v,x,z,.35)&&!VEH.some(o=>o!==v&&Math.hypot(o.x-x,o.z-z)<3))return[x,z]}return null}
/* le sospensioni: la muove vehiclesTick al posto di chi guida */
function ballaTick(v,dt){const b=v.balla,t=b.t+=dt,B=v.g.userData.body,k=clamp(t/.8,0,1)*clamp((b.T-t)/.7,0,1),f=5.2+Math.min(3.4,t*.7);v.vf=v.vl=0;b.f+=f*dt;const s=Math.sin(b.f);
 B.rotation.x=s*.05*k;B.rotation.z=Math.sin(b.f*.5+.6)*.035*k;B.position.y=Math.abs(s)*.035*k;
 if(s>0&&b.s<=0&&k>.3){tone(620+Math.random()*90,.07,'triangle',.022);tone(840,.05,'triangle',.014,.06)}b.s=s;
 if(t>b.T*.55&&!b.voce){b.voce=1;toast(pick(['Da dietro i pini: «Uè! Qua c\'è gente che dorme!»','Un cane abbaia. Un altro gli risponde. Il Baretto alza il juke-box.','Cade una pigna sul cofano. Nessuno esce a guardare.']))}
 if(t>=b.T){B.rotation.set(0,0,0);B.position.y=0;v.balla=null;b.fine()}}
const balla=(v,T)=>new Promise(fine=>{v.balla={t:0,T,f:0,s:0,fine}});
async function marisa(){const v=VZ(),N=v.marisa?'MARISA':'LA PINETA',c0=PL.car;if(lvl()>0)return say('«Con le luci blu? Ripassa quando hai finito di giocare.»',N);
 if(!v.marisa){v.marisa=1;await say(['Una donna sui quarant\'anni, seduta su una sedia pieghevole in fondo alla pineta. Il thermos, una radiolina, il cappotto sulle spalle.','«Marisa. Il cappotto è per l\'umido, non per il freddo.»'],N)}
 const c=await choose('«'+(c0?'Spegni i fari, che i pini dormono.':'Buonasera a piedi.')+'»',['Farla salire · L. 40.000','Restare a parlare','Darle quarantamila lire e basta','Buonanotte'],'MARISA');
 if(c===0){if(!c0)return say('«A piedi? La stanza ce la devi mettere tu. Io ci metto i pini.»','MARISA');const b=c0.s.body;if(b==='moto'||b==='tug')return say('«Su due ruote? Ho quarant\'anni, non sedici.»','MARISA');if(b==='roadster')return say('«Scoperta? E se cade una pigna?»','MARISA');if(b==='ambulance'||b==='police')return say('«Con quella? No. Porta male a tutti e due.»','MARISA');
  if(!paga(40000))return say('«Senza soldi si guarda il mare. È di là, è gratis.»','MARISA');
  S.ph='wait';const q=sottoIPini(c0),nasc=[];await loadCard('SOTTO I PINI','PINETA · LATO SUD','Spegni i fari. La radiolina la tiene lei, bassa.',1300,()=>{marisaVia();c0.vf=c0.vl=0;if(q){c0.x=q[0];c0.z=q[1];c0.ang=.35}HDX.fariSpenti=true;if(c0.g.userData.beam)c0.g.userData.beam.visible=false;HDX.dbgCam=[[c0.x+2.9,2.3,c0.z+4.1],[c0.x,.45,c0.z]];document.body.classList.add('cine');for(const p of PICKS)if(Math.hypot(p.x-c0.x,p.z-c0.z)<26)for(const o of[p.m,p.r,p.sp])if(o&&o.parent){scene.remove(o);nasc.push([p,o])}});
  await Promise.race([balla(c0,6.5),new Promise(r=>setTimeout(r,30000))]);c0.balla=null;{const B=c0.g.userData.body;B.position.y=0;B.rotation.set(0,0,0)}
  v.incontriM=(v.incontriM||0)+1;await loadCard('MEZZ\'ORA DOPO','PINETA · LATO SUD','I vetri sono appannati. Su quello di dietro qualcuno, chissà quando, ha scritto un nome col dito.',2200,()=>{HDX.dbgCam=null;HDX.fariSpenti=false;if(c0.g.userData.beam)c0.g.userData.beam.visible=true;document.body.classList.remove('cine');for(const[p,o]of nasc)if(PICKS.includes(p))scene.add(o);passaTempo(40);S.hp=Math.min(100,S.hp+30)});if(S.ph==='wait')go('libero',true);
  return say(v.incontriM<2?['Si sistema i capelli nello specchietto, poi rimette lo specchietto com\'era.','«Riportala da un meccanico, questa. Te lo dico da amica.»']:pick(['«Hai cambiato gli ammortizzatori. Si sente.»','Scende, si rimette seduta, alza la radiolina. Per lei sei già domani.','«Vai piano sul lungomare. C\'è l\'umido, si scivola.»']),'MARISA')}
 if(c===1){const n=v.ascoltiM=(v.ascoltiM||0)+1;passaTempo(12);return say(STORIEM[(n-1)%STORIEM.length],'MARISA')}
 if(c===2){if(!paga(40000))return say('«Il pensiero non lo cambiano, alle Poste.»','MARISA');v.regaliM=(v.regaliM||0)+1;return say(v.regaliM<2?['Li conta, poi ti versa un caffè dal thermos.','«Non prendo niente senza dare niente. È già zuccherato.»']:'Il caffè è già pronto. Due bicchieri di plastica, uno è il tuo.','MARISA')}
 return say('«Notte. E accendili, i fari, quando arrivi alla strada.»','MARISA')}
