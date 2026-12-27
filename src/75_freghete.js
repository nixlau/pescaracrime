/* ---------------- codice segreto FREGHETE, come in Dino Volante: dal titolo si salta a qualunque pezzo del gioco. Il salvataggio vero non si tocca ---------------- */
const PROVE=[['cine','Atto I · Scena iniziale','Pescara, 11 luglio 1982, ore 19:30'],['intro','Atto I · Inizio','Il Saraceno al Bar Sport'],['m1','Atto I · La Spider rossa','Falegnameria di Vincenzo'],['m2','Atto I · L\'Alfetta di Walter','Bar Astoria'],['m2b','Atto I · Il colpo','Casa Volante, custode compreso'],
 ['m2fuga','Atto I · I caroselli','Dal lungomare alla rampa dell\'Asse'],['fuga','Atto I · La fuga in 3D','Sull\'Asse Attrezzato, volanti addosso'],['m3','Atto I · L\'agguato','San Donato, la Tiburtina di traverso'],['m3b','Atto I · La spartizione','Trenta milioni sul tavolo'],
 ['baretto','Il Baretto','Natasha, dritte, alibi e un giro sul lungomare'],
 ['n1','Atto II · Inizio','Il Saraceno e Via Tavo, 1984'],['n2','Atto II · Il cortile','In Vespa nel Ferro di Cavallo'],['n3','Atto II · Il pacco','Consegna allo stadio'],['n3b','Atto II · La fila','Riporta Gettone in Via Tavo'],['n4','Atto II · Cinque minuti','Il Santo Spirito, prima possibile'],
 ['n5','Atto II · Difendi il cortile','San Donato al Ferro di Cavallo'],['n6','Atto II · La dedica','Radio Libera e tre cabine'],['n7','Atto II · Il ragioniere','Il pedinamento, dalla cabina a San Donato'],['n8','Atto II · Un nome','Il Saraceno sul molo'],['n9','Atto II · La cassa','Bar Totocalcio, poi i ponti chiusi'],
 ['colpo','Città libera · Le Poste','Colpo notturno in Corso Vittorio'],['libero','Città libera','10 milioni in tasca, tutte le armi'],['caccia','Città libera · Codice rosso','Cinque lampeggianti accesi']];
async function provaVai(k,t,s){await loadCard('FREGHETE!',t.toUpperCase(),s,1300,()=>{S=newState();S.prova=true;S.nick='Tarzan';startWorld()});$('#title').hidden=true;placeOnFoot(...freeSpotNear(DOOR('bar_n').x+.5,DOOR('bar_n').z+.5));
 const armi=()=>{S.lire=2050000;giveWeapon('pist',48)};
 if(PROVE_EXTRA[k])return PROVE_EXTRA[k]();
 if(k==='cine'){introPrepara();go('intro');return introCutscene()}if(k==='intro')return go('intro');armi();
 if(k==='m1')return go('m1');
 if(k==='m2'||k==='m2b'||k==='m2fuga'){S.clock=k==='m2'?20*60+5:k==='m2b'?21*60:21*60+40;snap(k);riparti(k);return}
 S.festa=true;S.clock=21*60+50;
 if(k==='fuga'){snap('m2fuga');riparti('m2fuga');enterCar(M.alf);M.inF=true;return corriFuga(M.alf)}
 if(k==='m3'){const q=freeRoadNear({x:8,z:158});M.alf=newVeh('parked','alfetta','#1e293b',q[0],q[1],-Math.PI/2);M.alf.mine=true;S.loot=30000000;enterCar(M.alf);return go('m3')}
 if(k==='m3b'){S.loot=30000000;return go('m3b')}
 S.lire=10000000;S.flags.atto1=true;S.festa=false;S.clock=23*60;for(const w of WEAPONS)if(w.cost||w.ammo)giveWeapon(w.id,200);go('libero');if(k==='caccia'){S.heat=5;spawnCD=1}}
const PROVE_EXTRA={colpo(){S.lire=2000000;giveWeapon('pist',48);S.flags.atto1=true;S.clock=23*60;const q=PLACES.poste;placeOnFoot(q.x+.5,q.z+2.5);vicino('giulia','#2f4a3a',q.x-1.4,q.z+4);go('libero')},baretto(){S.lire=3000000;giveWeapon('pist',48);S.flags.atto1=true;S.clock=23*60;const[x,z]=freeSpotNear(PLACES.baretto.x+.5,PLACES.baretto.z+3);placeOnFoot(x,z);vicino('spider','#c1121f',PLACES.baretto.x+4.5,PLACES.baretto.z+1);go('libero')}};
for(const k in A2BACK)PROVE_EXTRA[k]=()=>{atto2Mondo();S.clock=22*60+20;S.lire=2050000;giveWeapon('pist',48);if(k!=='n1'){S.flags.n1=true;placeOnFoot(...freeSpotNear(k==='n3b'?PLACES.stadio.x+.5:VT.x+.5,k==='n3b'?PLACES.stadio.z+.5:VT.z-.4))}if(k==='n4'){S.day=21;S.clock=27*60+4}if(k>'n4'){Object.assign(S.flags,{atto1:true,atto2a:true});S.day=30;S.clock=22*60+20;S.lire=6000000;S.arm=100;giveWeapon('mitra',112);giveWeapon('pist',80);const q={n5:[27.5,157.5],n6:[RADIO().x-6,RADIO().z+8],n7:[CABD[0].x-1,CABD[0].z+3],n8:[MOLO[0]-7,MOLO[1]-1],n9:[38.5,193]}[k];placeOnFoot(...freeSpotNear(...q));if(k==='n7')S.flags.cab='staz';if(k==='n9')S.flags.nome='nando'}go(k)};
function apriProve(){const el=$('#prove');if(!el.hidden||$('#title').hidden)return;let s=0;el.hidden=false;sfx.jingle&&sfx.jingle();const box=el.querySelector('.L');
 const chiudi=()=>{el.hidden=true;removeEventListener('keydown',kk,true);PRESS.length=0},vai=i=>{chiudi();audioUnlock();provaVai(...PROVE[i])};
 const draw=()=>{box.innerHTML=PROVE.map((p,i)=>`<div class="it${i===s?' sel':''}" data-i="${i}"><b>${p[1]}</b><span>${p[2]}</span></div>`).join('');const e=box.querySelector('.sel');if(e)e.scrollIntoView({block:'nearest'})};
 const kk=e=>{e.stopPropagation();e.preventDefault();const k=e.key;if(k==='Escape')chiudi();else if(k==='Enter'||k===' ')vai(s);else if(k==='ArrowUp'||k==='ArrowLeft'||k==='w'){s=(s+PROVE.length-1)%PROVE.length;draw()}else if(k==='ArrowDown'||k==='ArrowRight'||k==='s'){s=(s+1)%PROVE.length;draw()}};
 addEventListener('keydown',kk,true);el.querySelector('.x').onclick=chiudi;setTimeout(()=>scorri(box),50);box.onclick=e=>{const d=e.target.closest('[data-i]');if(d)vai(+d.dataset.i)};draw()}
{let buf='';const inp=$('#codice'),prova=()=>{const ok=inp.value.toLowerCase().replace(/\s/g,'')==='freghete';inp.value='';if(ok){inp.blur();apriProve()}else inp.placeholder='codice errato'};
 inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')prova()});inp.addEventListener('keyup',e=>e.stopPropagation());$('#codOk').addEventListener('click',prova);
 addEventListener('keydown',e=>{if($('#title').hidden||document.activeElement===inp||e.key.length!==1)return;buf=(buf+e.key.toLowerCase()).slice(-8);if(buf==='freghete'){buf='';apriProve()}})}
