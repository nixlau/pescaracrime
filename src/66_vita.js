/* ===================== LA CITTÀ RESPIRA: suoni d'ambiente, voci della gente, fumetti sopra la testa =====================
   Tutto sintetizzato e scritto per il gioco. I fumetti stanno sopra chi parla, uno o due alla volta, e spariscono durante dialoghi e filmati. */
const FUM=[];
function fumetto(chi,testo,sec,cls){const box=$('#fum');if(!box||FUM.some(f=>f.chi===chi||f.el.textContent===testo))return;if(cls==='balc')for(let i=FUM.length-1;i>=0;i--)if(FUM[i].balc){FUM[i].el.remove();FUM.splice(i,1)}while(FUM.length>=(isTouch?2:3)){const f=FUM.shift();f.el.remove()}
 const el=document.createElement('div');el.className='fu'+(cls?' '+cls:'');el.textContent=testo;box.appendChild(el);FUM.push({chi,el,balc:cls==='balc',t:sec||Math.max(2.4,1.3+testo.length*.055)})}
const _fu=new THREE.Vector3();
function fumTick(dt){for(let i=FUM.length-1;i>=0;i--){const f=FUM[i],c=f.chi;f.t-=dt;if(f.t<=0||c.dead||c.remove){f.el.remove();FUM.splice(i,1);continue}
  _fu.set(c.x,c.y==null?1.15:c.y,c.z).project(cam);const x=(_fu.x*.5+.5)*innerWidth,y=(-_fu.y*.5+.5)*innerHeight,ok=_fu.z<1&&x>40&&x<innerWidth-40&&y>46&&y<innerHeight-20;f.el.style.opacity=ok?Math.min(1,f.t*3):0;f.el.style.transform=`translate(-50%,-100%) translate(${x.toFixed(0)}px,${y.toFixed(0)}px)`}}
/* ---------------- suoni ---------------- */
const VITA={letti:null,t:2,cane:4,mare:0,voce:7,sentite:[]};
Object.assign(sfx,{
 cane:v=>{v=v||.5;const n=2+Math.floor(Math.random()*3);for(let i=0;i<n;i++){const t=i*(.26+Math.random()*.12),f=260+Math.random()*60;tone(f*1.5,.07,'sawtooth',.018*v,t);tone(f,.12,'sawtooth',.03*v,t+.03);noise(.1,900,1.2,.05*v,'bandpass',t+.01)}},
 fischio:v=>{v=v==null?1:v;[[1750,.16,0],[2350,.3,.2],[1750,.16,.72],[2350,.34,.92]].forEach(([f,d,t])=>{tone(f,d,'sine',.05*v,t);tone(f*1.012,d,'sine',.025*v,t)})},
 tapparella:v=>{for(let i=0;i<11;i++)noise(.04,1300-i*60,1.5,.07*(v||.6),'bandpass',i*.055+Math.random()*.01);noise(.12,240,.8,.14*(v||.6),'lowpass',.64)},
 motorino:v=>{for(let i=0;i<9;i++)tone(95+i*7,.16,'sawtooth',.012*(v||.6)*Math.sin((i+1)/10*Math.PI),i*.13)},
 finestra:v=>{for(let i=0;i<7;i++){noise(.13,500+Math.random()*500,3,.03*(v||.6),'bandpass',i*.16+Math.random()*.05)}}});
function letti(){if(VITA.letti||!AC||!NOISE)return;const L=(type,f,q)=>{const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;s.loop=true;s.playbackRate.value=.83+Math.random()*.3;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);s.start(0,Math.random());return{b,g}},lfo=(hz,k,par)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=hz;g.gain.value=k;o.connect(g);g.connect(par);o.start()};
 const mare=L('lowpass',520,.4),am=AC.createGain();am.gain.value=.6;mare.b.connect(am);am.connect(mare.g);mare.g.connect(SFX);lfo(.11,.38,am.gain);
 const citta=L('lowpass',190,.5);citta.b.connect(citta.g);citta.g.connect(SFX);VITA.letti={mare:mare.g,citta:citta.g}}
/* ---------------- quello che dice la gente ---------------- */
const VOCI={
 finale:['«Chi sta fuori stasera o è un ladro o è un vigile.»','«Corri, che comincia!»','«Mio cognato ha comprato il televisore a colori apposta.»','«Io non la guardo, porto sfortuna. Me la racconti dopo.»','«Se vincono mi faccio la fontana vestito.»'],
 festa:['«Campioni! Siamo campioni!»','«Ho perso una scarpa. Non fa niente!»','«Domani non lavora nessuno, lo dico io!»','«Abbraccialo, è uno sconosciuto ma abbraccialo!»','«Pertini s\'è alzato in piedi, hai visto?»','«Mamma, torno domani! Forse!»'],
 rapina:['«Hanno svaligiato di notte, qua in centro. E mo\' la pensione di mia madre?»','«Dicono che erano in cinque.» «A me hanno detto dieci.»','«Coi soldi della gente. Vergogna. Quanto hanno preso?»'],
 armato:['«Quello tiene la pistola in mano. Cammina e non guardare.»','«Io non ho visto niente. Non sono neanche uscito.»','«Gesù, Giuseppe... passa dall\'altra parte.»'],
 volanti:['«Ci stanno le guardie. Cammina normale.»','«E chi cercano, stavolta?»','«Tre volanti in dieci minuti. Quando mi rubarono la bici non venne nessuno.»'],
 RANCITELLI:['«Se cerchi qualcuno, non lo cercare.»','«L\'ascensore? Quale ascensore?»','«Mio figlio lavora a Bologna. Ha fatto bene.»','«Qua di notte il fornaio è l\'unico che lavora onesto.»'],
 'SAN DONATO':['«Quella macchina è passata tre volte.»','«Al Totocalcio ho fatto dodici. Dodici! Come l\'altra volta.»','«Non ti fermare davanti al bar, dai retta.»'],
 LUNGOMARE:['«L\'acqua è un brodo, stasera.»','«Gli arrosticini li fanno buoni solo quelli col fumo negli occhi.»','«L\'ombrellone in seconda fila costa come una casa.»','«Guarda la luna sull\'acqua. No, quella è una lampara.»'],
 'PIAZZA SALOTTO':['«Ci facciamo un\'altra vasca?»','«Un gelato, ma piccolo. Piccolo ho detto!»','«Quello lì faceva il liceo con me. Adesso ha la barca.»'],
 CENTRO:['«Il Corso di sabato non si cammina, si galleggia.»','«Hai visto che hanno messo in vetrina?»','«Sbrigati, che il treno passa e le sbarre non si alzano più.»'],
 ZANNI:['«Al bar mi hanno fatto pagare anche il bicchiere d\'acqua.»','«Senti che motore. Quella è truccata.»','«Domani apro presto. Se dormo.»'],
 'PORTA NUOVA':['«A Portanuova la gente si saluta ancora.»','«Hanno chiuso un\'altra bottega. Era lì da prima di mio padre.»'],
 PINETA:['«Il motorino l\'hai chiuso col lucchetto?»','«Senti che silenzio. E senti quello che ci prova.»'],
 COLLI:['«Da quassù la città pare pure bella.»','«Radio Libera l\'ho sentita stanotte. Il lento era per me, lo so.»'],
 giorno:['«Le Poste chiudono alle due, e davanti a me ce n\'erano quaranta.»','«In banca aprono alle otto e mezza. Alle otto e mezza e un caffè.»','«Il pesce di stamattina era ancora nervoso.»','«All\'una e mezza a casa mia si mangia. Con chi c\'è.»','«Alle tre non si telefona a nessuno: la gente dorme.»','«Ho lasciato la macchina in doppia fila, due minuti.» «Da ieri?»','«Al mercato i pomodori costano come i gioielli.»','«Con questo sole pure i cani camminano rasenti ai muri.»'],
 sera:['«Che caldo. Pare di stare dentro una bocca.»','«Mia moglie dice che torno tardi. È vero.»','«La macchina l\'avevo parcheggiata qui. Proprio qui.»','«A quest\'ora c\'è aperto solo l\'ospedale.»','«Domenica pallotte cacio e ova, tutti da mamma.»','«Mi ha detto ci sentiamo. Con che, che non ho il telefono?»']};
const VOCI84=['«Ma tu a che ora sei tornato, stanotte?» «Presto. Era presto.»','«Il prezzo del caffè è salito a quattrocento lire. Quattrocento!»','«Mio nipote gioca coi videogiochi al bar. Dice che è un lavoro.»'];
const VOCI86=['«L\'insalata no. Me l\'ha detto il dottore, il prete e la televisione.»','«Il latte ai bambini niente. E allora che gli do, la gassosa?»','«Dicono che è una nube. Io guardo e vedo sereno.»','«Quest\'anno in Messico non mi fido.»','«Hanno messo la targa bianca. Pare una macchina svizzera.»','«Mio figlio vuole lo zaino di quella marca. Quarantamila lire per uno zaino!»','«Al circolo del lungofiume ci vanno pure i dottori. A giocare a carte, dicono.»'];
const VOCIROMA=['«Aò, sposta \'sta machina!»','«Er raccordo? È fermo. È sempre fermo.»','«Pescara? E che ce sta a Pescara?»','«L\'acquedotto regge da duemila anni, er palazzo mio perde.»'];
function scegliVoce(){const q=(quartiere(...ppos())||'').toUpperCase(),v=[];if(curW().id!=='mani'&&!PL.car&&fireCD<=0)v.push(...VOCI.armato);if(lvl()>0)v.push(...VOCI.volanti);
 if(!v.length&&/TIBURTINO/.test(q))v.push(...VOCIROMA);
 if(!v.length){if(S.festa)v.push(...VOCI.festa);else if(matchOn()||!(S.atto>=2)&&!S.day&&S.clock<20*60)v.push(...VOCI.finale);else{for(const k in S.colpi||{})if(notte()-S.colpi[k]===1||S.colpi[k]===notte()&&dist2P(PLACES[k].x,PLACES[k].z)>30)v.push(...VOCI.rapina);for(const k in VOCI)if(q.includes(k))v.push(...VOCI[k],...VOCI[k]);{const h=oraN(),g=h>=6.5&&h<19.5;if(g)for(let i=v.length-1;i>=0;i--)if(/stasera|stanotte|di notte|luna|dormo/i.test(v[i]))v.splice(i,1);v.push(...(g?VOCI.giorno:VOCI.sera))}if(S.atto>=2&&notteF()&&q.includes('RANCITELLI'))v.push('«La notte, sotto l\'arco, c\'è quello col giubbino bianco. Tu tira dritto.»','«Lo vedi il giubbino bianco? La fila è per lui.»');if(S.atto>=3&&notteF()&&q.includes('PINETA'))v.push('«In fondo alla pineta, verso sud, c\'è una con la sedia pieghevole. Dice che prende il fresco.»');if(S.atto===2)v.push(...VOCI84);if(S.atto===3)v.push(...VOCI86,...VOCI86)}}
 const L=v.filter(t=>!VITA.sentite.includes(t)),t=pick(L.length?L:v);VITA.sentite.push(t);if(VITA.sentite.length>26)VITA.sentite.shift();return t}
function vitaTick(dt){fumTick(dt);if(!S||!AC&&!FUM.length&&VITA.voce>99)return;VITA.t-=dt;if(VITA.t<=0){VITA.t=.6;const[px,pz]=ppos(),X=Math.floor(px),Z=Math.floor(pz);let m=99;for(let z=-15;z<=15;z+=3)for(let x=-15;x<=15;x+=3){const t=T(X+x,Z+z);if(t==='S')m=Math.min(m,Math.hypot(x,z));}VITA.mare=clamp(1-m/17,0,1);
  if(AC){letti();const L=VITA.letti,c=PL.car?.35:1,k=DLG?.6:1,t=AC.currentTime;if(L){L.mare.gain.setTargetAtTime(.17*VITA.mare*c*k,t,.8);L.citta.gain.setTargetAtTime(.075*(1-VITA.mare*.6)*c,t,1)}}}
 if(S.ph==='dead'||busy())return;const guerra=PEDS.some(p=>!p.dead&&p.alert&&hostileTo(p)&&dist2P(p.x,p.z)<13);
 if((VITA.cane-=dt)<=0){VITA.cane=9+Math.random()*16;const q=Math.random(),v=PL.car?.35:.7,Q=(quartiere(...ppos())||'').toUpperCase();if(guerra||q<.42)sfx.cane(v*(guerra?1:.7));else if(q<.62)sfx.motorino(v);else if(q<.82&&!/PINETA|COLLI/.test(Q))sfx.finestra(v);else sfx.tapparella(v*.6)}
 if((VITA.voce-=dt)<=0){VITA.voce=3;if(guerra||PL.car&&Math.abs(PL.car.vf)>5||S.ph==='wait'||RAP)return;const L=PEDS.filter(p=>p.team==='civ'&&!p.dead&&!(p.flee>0)&&dist2P(p.x,p.z)<7.5&&dist2P(p.x,p.z)>.9);if(!L.length)return;const p=pick(L);fumetto(p,scegliVoce());if(sidewalkOK(Math.floor(p.x),Math.floor(p.z)))p.wait=2.2;VITA.voce=9+Math.random()*9}}
