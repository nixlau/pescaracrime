/* ===================== IL GARAGE ACCANTO ALL'AUTOSILO ZANNI (dall'Atto III) =====================
   Si riprende una macchina qualunque della collezione, tranne volanti e ambulanze. La Guzzi di Eriberto c'è solo se te l'ha data.
   Ne sta fuori una alla volta: quando ne scegli un'altra, quella di prima torna dentro. S.colori ricorda l'ultima vernice.
   Qui sta anche la Countach: una sola, bianca, di notte davanti al Circolo Lungofiume, dall'Atto II. */
const garageAperto=()=>!!S&&(S.atto||1)>=3,NOGAR=['pantera','gazzella','ambulanza'];let GARCAR=null,COU=null,couT=0;
const garageLista=()=>S.coll.filter(id=>MODELS[id]&&!spec(id).fuori&&!NOGAR.includes(id)).concat(S.flags.guzzi?['v7sport']:[]);
const GARAGE=(()=>{const g=new THREE.Group(),gb=new HDX.GB({color:true}),b=(x0,y0,z0,x1,y1,z1,c)=>{const k=col(c);gb.box(x0,y0,z0,x1,y1,z1,[k.r,k.g,k.b])};
 b(88.02,0,24.02,92.95,1.5,25.8,'#c9b48c');b(88,0,25.78,92.97,.14,25.86,'#6b6257');b(87.94,1.5,23.98,93.02,1.62,25.98,'#7d3b2c');b(88.1,1.62,24.1,92.87,1.66,25.86,'#a8a296');
 for(const x of[88.3,90.65]){b(x,0,25.8,x+2,1.22,25.84,'#2e5f86');for(let y=.1;y<1.2;y+=.11)b(x,y,25.84,x+2,y+.03,25.86,'#3f7aa8');b(x+.85,.12,25.86,x+1.15,.17,25.9,'#d9d4c4');b(x-.07,0,25.8,x,1.3,25.9,'#efe9da');b(x+2,0,25.8,x+2.07,1.3,25.9,'#efe9da');b(x-.07,1.22,25.8,x+2.07,1.3,25.9,'#efe9da')}
 for(const x of[84.3,86.5,87.6])b(x,.004,24.3,x+.05,.012,25.9,'#e9e4d6'); // due posti segnati nel piazzale
 const m=new THREE.Mesh(gb.geometry(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85}));m.castShadow=m.receiveShadow=true;g.add(m);
 const c=canvas(1024,256),x=c.getContext('2d');x.fillStyle='#20407a';x.fillRect(0,0,1024,256);x.strokeStyle='#ffd23f';x.lineWidth=14;x.strokeRect(14,14,996,228);x.fillStyle='#ffd23f';x.font='150px Bungee,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('GARAGE',512,138);const t=tex(c),s=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.05).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:t,roughness:.6,emissive:new THREE.Color(1,1,1),emissiveMap:t,emissiveIntensity:.4}));s.position.set(90.5,1.68,24.98);g.add(s);
 g.visible=false;g.userData.hd=1;scene.add(g);let su=null;return{g,mondo(){const v=garageAperto();if(v===su)return;su=v;g.visible=v;for(let z=24;z<=25;z++)for(let x=88;x<=92;x++)v?BLOCCHI.add(z*W+x):BLOCCHI.delete(z*W+x);if(v)for(const o of[...VEH])if(o!==PL.car&&!o.mission&&o.x>87.3&&o.x<93.6&&o.z>23.4&&o.z<26)killVeh(o)}}})();
/* fuori dal garage: nel piazzale, col muso verso la strada */
function garageFuori(id){if(GARCAR&&GARCAR!==PL.car&&VEH.includes(GARCAR)&&!GARCAR.mission)killVeh(GARCAR);if(id==='v7sport')for(const v of[...VEH])if(v.id===id&&v!==PL.car)killVeh(v);
 for(const v of[...VEH])if(v!==PL.car&&!v.mission&&Math.abs(v.x-86)<1.7&&Math.abs(v.z-25)<1.9)killVeh(v);const v=newVeh('parked',id,id==='v7sport'?'#a4c639':(S.colori||{})[id]||null,86,24.95,Math.PI);v.mine=true;GARCAR=v;if(id==='v7sport')GUZ=v;return v}
async function garageMenu(v){const L=garageLista(),N='GARAGE ZANNI';if(lvl()>0)return say('«Con le sirene dietro la serranda non si alza. Falli stancare, poi torna.»','ROLANDO');
 if(!S.flags.garVisto){S.flags.garVisto=true;await say(['«Tutte quelle che hai portato via stanno qua dentro, in fila. Le ho lavate.»','«Scegli, te la metto nel piazzale. Quando ti stufi torni e la cambi. Volanti e ambulanze no: quelle portano gente.»'],'ROLANDO')}
 if(!L.length)return say('«Vuoto. Rubane una, e da domani ci sta un posto col nome tuo.»','ROLANDO');
 let p=0;const per=4;for(;;){const Q=L.slice(p*per,p*per+per),op=Q.map(id=>spec(id).n+' · '+KMH[id]+' km/h');if(L.length>per)op.push('Altre macchine ('+(p+1)+' di '+Math.ceil(L.length/per)+')');op.push('Niente');
  const c=await choose(v?'La '+v.s.n+' resta dentro. Con quale esci?':'Quale tiri fuori?',op,N);if(L.length>per&&c===Q.length){p=(p+1)%Math.ceil(L.length/per);continue}if(c>=Q.length)return;const id=Q[c];
  if(v&&PL.car===v){v.vf=v.vl=0;exitCar();if(PL.car)return;if(GARCAR===v)GARCAR=null;killVeh(v)}garageFuori(id);const[a,b]=freeSpotNear(84.6,25.5);placeOnFoot(a,b);PL.ang=-Math.PI/2;noise(.7,900,.8,.06,'bandpass');toast('La serranda sale. '+spec(id).n+', col pieno.');return}}
/* chiamato dai negozi, solo in città libera. true: il tasto è suo */
function garageTick(){if(!garageAperto()||S.ph!=='libero')return false;const v=PL.car;if(!v){if(!nearPlace('garage',1.5))return false;if(bussa('Garage Zanni: scegli una macchina')){shopCD=1;garageMenu(null)}return true}
 if(!nearPlace('garage',2.4)||Math.abs(v.vf)>1.5||S.order&&v.id===S.order.id)return false;if(v.mission||NOGAR.includes(v.id)){setHint(v.mission?'Questa macchina ti serve':'«Quella no: qui niente volanti e niente ambulanze»');return true}
 setHint('Garage: cambia macchina'+(isTouch?'':' · E'));labB='CAMBIA';if(PRESSED('ENTER')){shopCD=1;garageMenu(v)}return true}
/* la Countach: di notte davanti al Circolo. Se la prendi, la notte dopo ce n'è un'altra */
function countachTick(dt){if((couT-=dt)>0)return;couT=.7;if(COU&&(!VEH.includes(COU)||COU.kind!=='parked'||COU.mine)){if(S&&(COU.mine||COU.kind!=='parked'))S.flags.couN=notte();COU=null}if(!S||S.ph!=='libero')return;const x=98.1,z=146.45,d=dist2P(x,z);
 if(COU){if((!notteF()||d>70)&&fuoriVista(COU.x,COU.z)){killVeh(COU);COU=null}else if(d<24&&!S.flags.couVista){S.flags.couVista=true;toast('Davanti al Circolo c\'è una Lamborghini Countach bianca. Il padrone è dentro che perde.')}return}
 if((S.atto||1)<2||!notteF()||S.flags.couN===notte()||d>60||!fuoriVista(x,z)&&d>2&&S.flags.couVista)return;for(const v of VEH)if(v!==PL.car&&Math.hypot(v.x-x,v.z-z)<2.6){if(v.mine||v.mission||v.kind!=='parked')return;killVeh(v);break}if(PL.car&&d<3)return;COU=newVeh('parked','countach','#f4f1ea',x,z,Math.PI/2)}
/* dove si trovano i modelli che mancano: lo dice il ricettatore */
const DOVE={countach:'di notte davanti al Circolo Lungofiume, dal 1984',ferrari308:'a San Donato, davanti al bar',portavalori:'accanto all\'autosilo',ambulanza:'al Santo Spirito',pantera:'davanti alla Questura',gazzella:'davanti alla Questura',mercedes:'alla stazione',bmw320:'davanti al Comune',vespa:'dappertutto',alfa75:'per strada, dal 1986',deltahf:'per strada, dal 1986',spider:'per strada, ma poche'};
const mancano=()=>Object.keys(MODELS).filter(k=>!spec(k).fuori&&!S.coll.includes(k)).map(k=>spec(k).n+(DOVE[k]?': '+DOVE[k]:''));
