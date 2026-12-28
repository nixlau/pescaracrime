/* ===================== IMPEGNI: tra un lavoro e l'altro si sta in città libera =====================
   Finita una missione non parte la prossima: resta un appuntamento (S.next). Il posto ha un cerchio giallo e il cartello LAVORO,
   in alto c'è scritto «Quando vuoi: ...», senza freccia. La missione comincia solo se ci vai a piedi e scegli «Comincia».
   k: luogo · p: punto preciso · o: riga in alto · d: domanda sul posto · g: giorno in cui la storia riprende (dormire non lo supera mai) */
const IMP={
 m1:{t:'La Spider rossa',k:'falegnameria',o:'falegnameria di Vincenzo, la Spider rossa',d:'La luce è accesa e la Spider è sotto il telo.',go:()=>go('m1')},
 m2:{t:'L\'Alfetta di Walter',k:'astoria',o:'Bar Astoria, l\'Alfetta blu di Walter',d:'Walter è dentro, davanti al televisore. L\'Alfetta è qui fuori. Dopo questa si va dritti a casa di Dino Volante.',go:()=>{S.clock=Math.min(S.clock,21*60+44);go('m2')}},
 m3b:{t:'La spartizione',k:'bar_n',o:'Bar Sport, la tua parte dei trenta milioni',d:'Il Saraceno ha già messo due sedie nel retro.',sera:1,go:()=>go('m3b')},
 a2:{t:'Atto II · Il Ferro di Cavallo',k:'bar_n',o:'Bar Sport, il Saraceno ha un lavoro (Atto II, estate 1984)',d:'Roba di Rancitelli. Passano due anni, e non si torna indietro.',go:()=>atto2Inizio()},
 n1:{t:'Il pacco',k:'ferro_w',p:()=>[VT.x+.5,VT.z+.6],o:'Via Tavo, chiedi di Gettone sotto l\'arco del Ferro di Cavallo',d:'Sotto l\'arco c\'è un ragazzo con la giacca di uno più grande.',sera:1,go:()=>go('n1')},
 n2:{t:'Il pacco',k:'ferro_w',p:()=>[VT.x+.5,VT.z+.6],o:'Via Tavo, Gettone aspetta con la Vespa',d:'«Allora? Entriamo?»',sera:1,go:()=>go('n2')},
 n4:{t:'La telefonata',k:'bar_n',g:21,o:'Bar Sport, squilla il telefono',d:'Il telefono dietro il bancone squilla e nessuno lo prende. Tutti guardano te.',go:()=>passaN4()},
 n5:{t:'Il cortile',k:'bar_n',g:30,o:'Bar Sport, ti cercano da Rancitelli',d:'San Donato si è preso il cortile del Ferro di Cavallo. Il Saraceno lo rivuole, e ti vuole davanti.',go:()=>atto2Parte2()},
 n6:{t:'La dedica',k:'radio',o:'Radio Libera, sui Colli: scopri chi manda le dediche',d:'Tra poco va in onda il programma delle dediche.',sera:1,go:()=>go('n6')},
 n8:{t:'Un nome',k:'trabocco',p:()=>[MOLO[0]-.9,MOLO[1]],o:'il molo nord, il Saraceno vuole un nome',d:'Al trabocco c\'è un tavolo apparecchiato per due.',sera:1,go:()=>go('n8')},
 n9:{t:'La cassa',k:'bar_sd',p:()=>[38.5,193.5],o:'San Donato, i quattro del Ponte aspettano vicino al Bar Totocalcio',d:'I nostri sono già all\'angolo. «Quando entri tu, entriamo noi.»',sera:1,go:()=>go('n9')},
 a3:{t:'Atto III · Soldi di Velluto',k:'bar_n',o:'Bar Sport, ha telefonato una donna (Atto III, maggio 1986)',d:'Il barista ti passa la cornetta: una donna, e il corridoio di un ospedale. Passano due anni, e non si torna indietro.',go:()=>atto3Inizio()},
 v1:{t:'Il corridoio',k:'ospedale',o:'Santo Spirito, una donna ti aspetta',d:'È seduta fuori dalla stanza, con la borsa sulle ginocchia.',giorno:1,go:()=>go('v1')},
 v2:{t:'I Colli',k:'ospedale',o:'Santo Spirito, Gettone ha la busta pronta',d:'«Pensavo che non tornavi.»',giorno:1,go:()=>go('v2')},
 v3:{t:'Quattro tavoli',k:'bisca',g:7,o:'Circolo Lungofiume, il Saraceno ha fretta',d:'La moquette è rossa, la licenza è per il biliardo e il Saraceno guarda l\'orologio.',go:()=>passaV3()},
 v4:{t:'La valigia',k:'aeroporto',g:21,o:'aeroporto, da Milano arriva una valigia',d:'C\'è un solo volo, e il nastro dei bagagli è rotto.',go:()=>passaV4()},
 v5:{t:'Roma',k:'bisca',g:45,o:'Circolo Lungofiume, si parte per Roma',d:'L\'Alfetta ha il pieno. Stasera gioca l\'Italia, e a Roma c\'è una porta da aprire.',go:()=>passaV5()},
 v7:{t:'Tonino',k:'bar_n',g:49,o:'Bar Sport, ha richiamato la madre di Tonino',d:'Il barista ha scritto l\'ora su un tovagliolo. «Ha detto solo: se passa, glielo dica.»',go:()=>passaV7()},
 a4:{t:'Atto IV · Il Viadotto',k:'bar_n',o:'Bar Sport, il Saraceno ha comprato un cantiere (Atto IV, gennaio 1988)',d:'Una busta con dentro un casco giallo. Passano due anni, e non si torna indietro.',go:()=>atto4Inizio()},
 w1:{t:'Il getto',k:'staznuova',p:()=>[80.4,95.6],o:'cantiere della stazione nuova, manca una betoniera',d:'Il capocantiere guarda il buco, poi l\'orologio.',go:()=>go('w1')},
 w2:{t:'La gara',k:'gara',g:1,o:'dove finisce il lungomare, Zi\' Rocco ti sfida',d:'Sei macchine coi fari accesi e nessuno che guarda il mare. Si corre stasera.',sera:1,go:()=>{giorno(Math.max(1,S.day||0));go('w2')}},
 w3:{t:'Tonino',k:'bar_n',p:()=>com4()?[80.4,95.6]:[DOOR('bar_n').x+.5,DOOR('bar_n').z+.5],g:2,get o(){return com4()?'cantiere della stazione, Tonino ha finito il turno':'Bar Sport, Gettone ti cerca'},get d(){return com4()?'Si toglie il casco e se lo rimette. Non sa dove metterlo.':'Sta sul marciapiede di fronte. Dentro non ci vuole entrare.'},sera:1,go:()=>{giorno(Math.max(2,S.day||0));go('w3')}},
 w4:{t:'Tre bugie',k:'bar_n',g:4,o:'Bar Sport, qualcuno telefona alla Finanza: è ora di sapere chi',d:'Tre persone, tre posti diversi. Basta aspettare le due di notte.',sera:1,go:()=>{giorno(Math.max(4,S.day||0));go('w4')}},
 w5:{t:'Milano',k:'bisca',g:47,o:'Circolo Lungofiume, c\'è un biglietto per Milano',d:'Un notaio, una cassaforte, l\'ultimo volo della sera.',go:()=>stacco4('LA NEBBIA','MILANO · SABATO 12 MARZO 1988','L\'aereo ha girato quaranta minuti sopra Linate. Poi si è fidato.',4600,47,25*60+10,26,HP+58.4,'w5')},
 w6:{t:'Londra',k:'bisca',g:150,o:'Circolo Lungofiume, c\'è un biglietto per Londra',d:'«L\'ultimo viaggio», dice. Lo dice due volte.',go:async()=>{await filmato(FILM_PARTENZA,'londraNoir');return stacco4('LA PIOGGIA','LONDRA · GIOVEDÌ 23 GIUGNO 1988','Qui è estate. Lo dice il calendario dell\'aeroporto, e nessuno gli crede.',4600,150,22*60+5,104,HP+59.5,'w6')}},
 a5:{t:'Atto V · L\'Ultimo Semaforo',k:'bar_n',o:'Bar Sport, in Via Tavo squilla una cabina (Atto V, agosto 1991)',d:'«C\'è una cabina che squilla da stamattina. Dicono che è per te.» Passano tre anni, e non si torna indietro.',go:()=>atto5Inizio()},
 x1:{t:'La cabina',k:'ferro_w',p:()=>[26.5,158.6],o:'Via Tavo, la cabina squilla ancora',d:'Nessuno risponde. Guardano tutti te.',sera:1,go:()=>go('x1')},
 x2:{t:'Codice rosso',k:'ferro_w',p:()=>[26.5,158.6],o:'Via Tavo, stanotte chiudono i ponti',d:'Alle dieci comincia. Una volta partito non ci si ferma.',sera:1,go:()=>go('x2')},
 x3:{t:'L\'ultimo semaforo',k:'casatua',o:'casa tua: torna alla notte dell\'ultimo semaforo',d:'Il giallo lampeggia ancora. Le strade sono sempre tre.',go:()=>torna5()},
 w7:{t:'La finale',k:'bar_n',g:152,o:'Bar Sport, oggi c\'è la finale degli Europei',d:'Hanno messo il televisore sul marciapiede. La sedia accanto al Saraceno è libera.',go:()=>{giorno(152);S.clock=15*60+20;go('w7')}}};
/* da quale appuntamento si ricomincia se si lascia una missione a metà. Chi non c'è (inseguimenti, passaggi legati a quello di prima) non si lascia */
const LASCIA={m1:'m1',m1b:'m1',m2:'m2',m2b:'m2',m2c:'m2',m2d:'m2',n1:'n1',n2:'n2',n3:'n2',n3b:'n2',n4:'n4',n5:'n5',n6:'n6',n7:'n6',n8:'n8',n9:'n9',v1:'v1',v2:'v2',v3:'v3',v3b:'v3',v4:'v4',v5:'v5',v7:'v7',w1:'w1',w2:'w2',w3:'w3',w4:'w4',w5:'w5',w6:'w6',w7:'w7',x1:'x1',x2:'x2',x3:'x3',xr:'x3',xp:'x3',xm:'x3'};
const lasciabile=()=>S&&!M.inF&&!(S.ph==='n1'&&!S.flags.n1)&&LASCIA[S.ph];
const dovImp=A=>A.p?A.p():[PLACES[A.k].x+.5,PLACES[A.k].z+.5];
const RESTI=[];// chi era in scena resta dov'è finché non ti allontani o cominci un altro lavoro
let impMuto=null;
function impegno(id,niente){const A=IMP[id];MARCHI.length=0;cabineVia();lasciaTav();via4();garaChiudi();ponti5Via();BLK5.via();SEM5.stato=null;TRAM.via();for(const p of M.ron||[])rondaVia(p);PL.heavy=false;M.noFuoco=null;
 for(const k in M)for(const v of Array.isArray(M[k])?M[k]:[M[k]]){if(!v||typeof v!=='object')continue;if(v.isObject3D){scene.remove(v);continue}if(v.p&&PEDS.includes(v)){v.keep=false;v.hostile=v.team!=='civ'&&v.hostile&&dist2P(v.x,v.z)<30;RESTI.push(v)}else if(v.sp&&PICKS.includes(v))takePick(v);else if(v.g&&VEH.includes(v)){v.mission=false;if((v.bloc||v.id==='trattorino')&&v!==PL.car)killVeh(v)}}
 for(const k in M)delete M[k];
 if(id!=='m3b')S.loot=0;S.next=id;impMuto=null;go('libero',true);{const[x,z]=ppos();if(z>HP+8){if(PL.car)exitCarForce();placeOnFoot(...freeSpotNear(...dovImp(IMP.v3)))}}
 if(niente)return;setTimeout(()=>{if(S&&S.ph==='libero'&&S.next===id)big('CITTÀ LIBERA')},400);
 toast(S.flags.libSpieg?'Il lavoro ti aspetta. Vacci quando vuoi.':'La città è tua. Il prossimo lavoro comincia solo se vai al cerchio giallo e dici di sì.');S.flags.libSpieg=true;save()}
/* salvataggi di prima, o fine di un atto: si capisce da soli qual è il prossimo appuntamento */
function prossimo(){const a=S.atto||1,F=S.flags;return a===1?F.atto1?'a2':null:a===2?F.atto2?'a3':F.atto2a?F.nome?'n9':F.n6vista?'n6':'n5':null:a===5?F.atto5?F.finali&&F.finali.length<3?'x3':null:F.a5ph&&LASCIA[F.a5ph]||'x1':a===4?F.atto4?'a5':F.a4ph&&LASCIA[F.a4ph]||(F.viad88?'w5':null):F.atto3?'a4':F.a3ph&&LASCIA[F.a3ph]||null}
/* sul posto: vero se il cerchio giallo ha la precedenza su bar, circolo e pronto soccorso che stanno lì accanto */
function impegnoTick(){if(S.ph!=='libero'||!S.next||!IMP[S.next]||busy()||RAP||GIRO)return false;const A=IMP[S.next],[x,z]=dovImp(A),d=dist2P(x,z);
 if(impMuto===S.next){if(d>4.5)impMuto=null;return false}
 if(PL.car){if(d<4&&Math.abs(PL.car.vf)<2)setHint('Scendi per cominciare: '+A.t);return false}if(d>1.6||shopCD>0)return false;
 if(lvl()>0){setHint('Con le volanti dietro no: prima seminale');return true}if(S.borsa>0){setHint('Prima metti al sicuro la borsa: casa tua, o Targa & Vernice');return true}
 if(bussa('Lavoro: '+A.t)){shopCD=1;const id=S.next;(async()=>{const c=await choose(A.d,['Comincia','Non ancora'],A.t.toUpperCase());if(c){impMuto=id;return}
  for(const p of RESTI.splice(0))if(PEDS.includes(p))removePed(p);await oraGiusta(A);S.next=null;A.go()})()}return true}
/* i lavori hanno la loro ora: quasi tutti di sera, l'ospedale di pomeriggio. Se è presto si aspetta, se è tardi passa un giorno */
async function oraGiusta(A){const[a,b,m]=A.sera?[1200,1470,1350]:A.giorno?[600,1200,1010]:[0,1e9,0];if(S.clock>=a&&S.clock<=b)return;const dopo=S.clock>b;S.ph='wait';
 await loadCard(dopo?'IL GIORNO DOPO':'PIÙ TARDI',A.t.toUpperCase(),A.sera?dopo?'A quest\'ora non c\'è più nessuno. Torni la sera dopo.':'Con la luce non si fa niente. Aspetti che venga buio.':dopo?'L\'orario delle visite è finito. Torni il pomeriggio dopo.':'In corsia non si entra prima delle dieci. Aspetti fuori.',1700,()=>{if(dopo)nuovoGiorno(1);S.clock=m})}
/* il bar o il circolo che stanno nello stesso posto aspettano il loro turno */
const impegnoVince=()=>{const A=S.next&&IMP[S.next];return!!A&&impMuto!==S.next&&dist2P(...dovImp(A))<=1.6};
/* la riga in alto: dice dove, ma non insegue nessuno */
function impegnoObj(){const A=S.next&&IMP[S.next];if(!A)return setObj('');const[x,z]=dovImp(A);setObj('Quando vuoi: '+A.o,x,z);OBJ.soft=true}
const impMarchio=()=>{if(!S||S.ph!=='libero'||!IMP[S.next])return[];const[x,z]=dovImp(IMP[S.next]);return[{x,z,t:'L',col:'#ffd166',imp:1}]};
/* il giorno della storia non si supera dormendo: se manca poco all'appuntamento è la notte passata a contare, non la data */
function spostaNotti(n){if(!n)return;const v=S.vizi||{};for(const k of['sch','pun','am'])if(v[k])v[k].n-=n;for(const k in S.colpi||{})S.colpi[k]-=n;for(const k of['giroN','drittaN'])if(S[k])S[k]-=n}
function giorno(d){const o=S.day||0;if(o>d)spostaNotti(o-d);S.day=d}
function nuovoGiorno(n){const g=S.next&&IMP[S.next]&&IMP[S.next].g,d=(S.day||0)+n,m=g!=null?Math.max(S.day||0,g-1):1e9;if(d>m)spostaNotti(d-m);S.day=Math.min(d,m)}
async function lasciaMissione(){const id=lasciabile();if(!id)return;const c=await choose('Il lavoro si rifà da capo, quando vuoi tu. Intanto la città è libera.',['Lascia perdere, per ora','Resta sul lavoro'],IMP[id].t.toUpperCase());if(c===0&&lasciabile()===id){if(id==='m2'){S.festa=false;S.clock=Math.min(S.clock,21*60+44)}impegno(id)}}
/* cartello e cerchio sul posto */
const CARTIMP=(()=>{const c=canvas(512,128),x=c.getContext('2d');x.fillStyle='rgba(30,20,4,.94)';x.strokeStyle='#ffd166';x.lineWidth=6;x.beginPath();x.rect(116,16,280,96);x.fill();x.stroke();x.fillStyle='#ffd166';x.font='54px Bungee,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('LAVORO',256,67);
 const g=new THREE.Group(),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));sp.scale.set(4.8,1.2,1);sp.renderOrder=21;
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.05,1.3,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd166,transparent:true,opacity:.9,depthWrite:false}));ring.position.y=.1;g.add(sp,ring);g.visible=false;scene.add(g);
 return{g,tick(){const A=S&&S.ph==='libero'&&IMP[S.next];for(const o of INSEGNE.L)o.sp.visible=!(A&&!A.p&&A.k===o.k&&impMuto!==S.next);if(!A){g.visible=false;return}const[a,b]=dovImp(A);g.visible=dist2P(a,b)<46;if(!g.visible)return;const t=performance.now()/1000;g.position.set(a,0,b);sp.position.y=3.3+Math.sin(t*2)*.08;ring.scale.setScalar(1+Math.sin(t*2.4)*.07)}}})();
