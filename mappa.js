// Costruisce src/mapdata.json per Pescara Crime (11 luglio 1982).
// Base: la mappa vera di atto3 (Dino Volante HD), compreso il blocco "Pescara anni '80" (porto canale,
// lungofiume, Asse Attrezzato, parcheggio dell'ex Teatro Pomponi), riportata al 1982:
// niente Marina di Pescara (porto turistico, anni '90). Poi la città si allarga a nord (Zanni)
// e a ovest/sud-ovest (Colli, Ospedale, Rancitelli, San Donato) come nella Bibbia v2.1.
// Tutte le coordinate di atto3 vengono spostate di (OX, OZ).
const fs=require('fs'),vm=require('vm');
let seg=fs.readFileSync(__dirname+'/atto3/seg_map.js','utf8');
const rep=(a,b)=>{if(!seg.includes(a))throw new Error('patch mappa: '+a);seg=seg.replace(a,b)};
rep('for(const r of PORTO_BANCHINE.concat(MARINA_PONTILI))','for(const r of PORTO_BANCHINE)');
rep(",['MARINA DI PESCARA',56,122.5,'h']",'');
const ctx={S:null,Math,JSON,console,Set,Map};vm.createContext(ctx);
vm.runInContext(seg+';this.OUT={MAPD,G,SPECIAL,POI,STREETS,ROADS,BRIDGES:[...BRIDGES],W,H,ASSE_VIADOTTO,PORTO_BANCHINE,PORTO_BARCHE,POMPONI_PARCHEGGIO};',ctx);
const O=ctx.OUT,G0=O.G,W0=O.W,H0=O.H;
const OX=64,OZ=38,HP=H0+OZ,EX=76,W=W0+OX,H=HP+EX; // HP: dove finisce Pescara. Sotto, separate dal bosco, la zona di Roma (Atto III), poi Milano e Londra (Atto IV)
const G=Array.from({length:H},()=>Array(W).fill('K'));
for(let z=0;z<H0;z++)for(let x=0;x<W0;x++)G[z+OZ][x+OX]=G0[z][x];
// nord: strade, binario, spiaggia e mare continuano dalla prima riga
for(let z=0;z<OZ;z++)for(let x=0;x<W0;x++){const c=G0[0][x];G[z][x+OX]='SBRTW'.includes(c)?c:'K'}
// il fiume continua verso ovest sulle righe dove tocca il bordo
const riverRows=[];for(let z=0;z<H0;z++)if(G0[z][0]==='V'||G0[z][1]==='V'||G0[z][2]==='V')riverRows.push(z+OZ);
const rz0=Math.min(...riverRows),rz1=Math.max(...riverRows);
for(let z=rz0;z<=rz1;z++)for(let x=0;x<OX+2;x++)if(G[z][x]==='K')G[z][x]='V';
const paint=(x0,z0,x1,z1,t)=>{for(let z=Math.max(0,z0);z<=Math.min(H-1,z1);z++)for(let x=Math.max(0,x0);x<=Math.min(W-1,x1);x++)G[z][x]=t};
const STREETS=O.STREETS.map(s=>[s[0],s[1]+OX,s[2]+OZ,s[3]]);
const ROADS=O.ROADS.map(r=>[r[0]+OX,r[1]+OZ,r[2]+OX,r[3]+OZ,r[4]]);
// le strade nord-sud del centro proseguono verso Zanni
for(const r of ROADS)if(r[4]==='v'&&r[1]===OZ)r[1]=0;
const BR=new Set(O.BRIDGES.map(k=>{const x=k%W0,z=Math.floor(k/W0);return(z+OZ)*W+x+OX}));
const road=(n,x0,z0,x1,z1)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){if(z<0||x<0||z>=H||x>=W)continue;const t=G[z][x];G[z][x]=(t==='T'||t==='X')?'X':(t==='S'||t==='B')?t:'R'}
 const o=x1-x0>z1-z0?'h':'v';ROADS.push([x0,z0,x1,z1,o]);if(n)STREETS.push([n,o==='h'?(x0+x1+1)/2:(x0+x1+1)/2,o==='h'?(z0+z1+1)/2:(z0+z1+1)/2,o])};
// campagna ai bordi (verde con alberi)
paint(0,0,OX-1,2,'G');for(let z=0;z<HP;z++)for(let x=0;x<=2;x++)if(G[z][x]!=='V')G[z][x]='G';paint(0,HP-14,OX-1,H-1,'G');for(let z=HP;z<H;z++)for(let x=OX;x<W;x++){const c=G0[H0-1][x-OX];G[z][x]='SBT'.includes(c)&&z<HP+(c==='T'?10:24)?c:z<HP+2?'G':'F'}
// ---- ZANNI (nord): officine, autosilo, strade a griglia ----
road(null,8,12,W0+OX-12,13);road(null,8,26,W0+OX-12,27);
road(null,28,3,29,rz0-1);road(null,47,3,48,rz0-1);road(null,12,40,13,rz0-1);
road(null,8,OZ-4,OX+4,OZ-3);
// ---- COLLI e OSPEDALE (ovest, sopra il fiume) ----
road('VIA FONTE ROMANA',3,66,OX+2,67);road(null,8,90,OX+2,91);road(null,8,114,OX+2,115);road(null,30,40,31,rz0-1);
// ---- ASSE ATTREZZATO lungo la riva sud, fino al casello ----
road('ASSE ATTREZZATO',0,rz1+2,OX+3,rz1+3);paint(0,rz1+1,OX+2,rz1+1,'W');
// ---- RANCITELLI e SAN DONATO (sud-ovest) ----
road('VIA TIBURTINA VALERIA',6,rz1+12,OX+2,rz1+13);road('VIA TAVO',6,rz1+30,OX+2,rz1+31);road(null,6,rz1+50,OX+2,rz1+51);
road(null,20,rz1+4,21,HP-15);road(null,36,rz1+4,37,HP-15);road(null,52,rz1+4,53,HP-15);
// ponti sul fiume per le strade dell'ovest
for(const x of[12,28,47]){if(x!==28)road(null,x,rz0,x+1,rz1+1);for(let z=rz0;z<=rz1;z++){BR.add(z*W+x);BR.add(z*W+x+1)}}
// il ponte del parco è largo come il viale (quattro corsie). Accanto, la rincorsa per saltare il fiume: via le due casette in mezzo, atterraggio sulla strada di fronte (src/48_rampa.js)
road(null,28,rz0,31,rz1+1);for(let z=rz0;z<=rz1;z++)for(const x of[30,31])BR.add(z*W+x);
// il viale del parco è fatto di due strade accostate: per la segnaletica è una sola, larga quattro, ponte compreso
const VIALE=R=>R.map(r=>r[0]===28&&r[1]===3?[28,3,29,39,'v']:r).filter(r=>!(r[0]===30&&r[2]===31&&r[4]==='v')&&!(r[0]===28&&r[2]===31)).concat([[28,40,31,147,'v']]);
// lo slargo in fondo alla pineta, lato sud: terra battuta, senza pini (src/68c_marisa.js)
const slargo=()=>paint(110,223,116,228,'F');slargo();
const rincorsa=()=>{paint(35,116,38,rz0-2,'F');paint(36,116,37,rz0-1,'P')};rincorsa();
// ---- luoghi ----
const SPECIAL=O.SPECIAL.map(s=>({id:s.id,n:s.n,r:[s.r[0]+OX,s.r[1]+OZ,s.r[2]+OX,s.r[3]+OZ],fl:s.fl,col:s.col}));
const POI={};for(const k in O.POI){const p=O.POI[k];POI[k]={n:p.n,x:p.x+OX,z:p.z+OZ}}
const lm=(id,n,x0,z0,x1,z1,fl,col,extra)=>{paint(x0,z0,x1,z1,'K');SPECIAL.push(Object.assign({id,n,r:[x0,z0,x1,z1],fl,col},extra||{}))};
// Ospedale Santo Spirito: a ovest della stazione, su Via Fonte Romana
paint(46,60,63,82,'W');lm('ospedale','OSPEDALE S. SPIRITO',49,70,61,80,5,2,{cross:1});paint(46,68,48,82,'P');
// Zanni
lm('autosilo','AUTOSILO ZANNI',84,16,92,23,3,3);paint(84,24,92,25,'P');
lm('vernice_n','TARGA & VERNICE',33,16,38,21,1,3);paint(33,14,38,15,'P');
lm('zio','OFFICINA LO ZIO',51,16,56,21,2,5);paint(51,14,56,15,'P');
lm('bar_n','BAR SPORT',17,30,21,34,2,4);
// Centro: le Poste su Corso Vittorio Emanuele e la banca (inventata) a due isolati
lm('poste','POSTE E TELEGRAFI',84,110,91,115,3,2);POI.poste={n:'POSTE DI CORSO VITTORIO',x:83,z:112};
lm('banca','BANCA DEL LITORALE',94,101,100,105,3,4);POI.banca={n:'BANCA DEL LITORALE',x:97,z:100};
// Colli
lm('radio','RADIO LIBERA',22,104,26,108,2,5);
// Rancitelli: il Ferro di Cavallo a U (luglio 1982: ancora in cantiere) con la corte pedonale
const rr=rz1+16;lm('ferro_w','FERRO DI CAVALLO',14,rr,16,rr+12,6,3);lm('ferro_e','',26,rr,28,rr+12,6,3);lm('ferro_s','',17,rr+10,25,rr+12,6,3);
paint(17,rr,25,rr+9,'P');paint(20,rr-2,22,rr-1,'P');
// San Donato
const sd=rz1+34;lm('bar_sd','BAR TOTOCALCIO',40,sd,45,sd+4,2,0);paint(40,sd+5,45,sd+6,'P');
lm('vernice_s','TARGA & VERNICE SUD',55,sd+6,60,sd+10,1,3);
lm('sarto','SARTERIA BLINDATA',40,sd+14,44,sd+17,3,2);
paint(26,sd+20,34,sd+28,'F');
// ---- Atto III (1986) ----
lm('bisca','CIRCOLO LUNGOFIUME',98,141,101,145,2,0);POI.bisca={n:'CIRCOLO LUNGOFIUME',x:100,z:146};          // la bisca: circolo ricreativo, sulla riva nord del porto canale
paint(33,71,38,76,'F');paint(32,71,32,76,'W');lm('comunita','CASA DEI COLLI',33,72,37,75,2,1);              // la comunità, sui Colli
// aeroporto: a sud-ovest, dietro San Donato. Terminal, piazzale, pista
{const a=HP-14;road('VIALE DELL\'AEROPORTO',20,a,53,a+1);paint(14,a+2,58,a+4,'W');lm('aeroporto','AEROPORTO DI PESCARA',26,a+3,46,a+4,2,2);paint(50,a+2,51,a+4,'P');
 paint(14,a+5,56,a+10,'P');paint(3,a+11,62,a+12,'F');for(const x of[9,54])paint(x,a+9,x+2,a+12,'P');paint(3,a+13,62,a+15,'P');paint(3,a+16,62,a+17,'F');POI.varco={n:'VARCO MERCI',x:51,z:a+3};POI.piazzale={n:'PIAZZALE',x:44,z:a+7}}
// Roma, Via Tiburtina: un pezzo di periferia chiuso dal bosco, con l'acquedotto e l'autorimessa
{const a=HP+12;paint(4,a+1,60,a+25,'K');road('VIA TIBURTINA',4,a+11,61,a+12);road(null,12,a+3,13,a+23);road(null,45,a+3,46,a+23);road('VIA DELL\'ACQUEDOTTO',12,a+22,46,a+23);road(null,12,a+3,46,a+4);
 paint(26,a+6,41,a+10,'P');lm('tiburtina','AUTORIMESSA TIBURTINA',35,a+6,40,a+7,1,0);
 for(let z=a+14;z<=a+20;z++)for(let x=4;x<=60;x++)if(G[z][x]==='K')G[z][x]='F';POI.tiburtina={n:'AUTORIMESSA TIBURTINA',x:32,z:a+9};POI.gra={n:'RACCORDO ANULARE',x:60,z:a+11};POI.caveau={n:'CAVEAU',x:37,z:a+8};POI.roma={n:'ROMA',x:22,z:a+10}}
// ---- Atto IV (1988) ----
// i due palazzi da buttare giù per la stazione nuova: accanto ai binari, a sud del piazzale. Li fa sparire src/08c_atto4.js
paint(73,84,79,93,'K');SPECIAL.push({id:'dem_a',n:'',r:[73,84,79,88],fl:2,col:4},{id:'dem_b',n:'',r:[73,89,79,93],fl:3,col:0});
POI.staznuova={n:'PESCARA CENTRALE',x:77,z:88};POI.gara={n:'LUNGOMARE NORD',x:116,z:126};POI.rampa={n:'RAMPA DEL CANTIERE',x:78,z:92};
// Milano, Porta Venezia: un corso, una galleria coperta a croce, lo studio del notaio, la strada per Linate
{const a=HP+47;paint(4,a+1,46,a+26,'K');road('CORSO VENEZIA',4,a+10,46,a+11);road(null,10,a+3,11,a+24);road(null,39,a+3,40,a+24);road('VIA SENATO',10,a+23,40,a+24);road(null,10,a+3,40,a+4);
 paint(24,a+12,27,a+22,'P');paint(12,a+16,38,a+18,'P');paint(23,a+15,28,a+19,'P');paint(30,a+20,37,a+22,'P');
 POI.notaio={n:'STUDIO DEL NOTAIO',x:16,z:a+18};POI.linate={n:'LINATE',x:5,z:a+10};POI.milano={n:'MILANO',x:25,z:a+13}}
// Londra, Soho: due strade, un vicolo e un cortile. Qui il traffico tiene la sinistra (src/45_traffico.js)
{const a=HP+47;paint(74,a+1,116,a+26,'K');road('OLD COMPTON STREET',74,a+10,116,a+11);road(null,80,a+3,81,a+24);road(null,109,a+3,110,a+24);road('ROMILLY STREET',80,a+23,110,a+24);road('CARLISLE STREET',80,a+3,110,a+4);
 paint(94,a+12,95,a+16,'P');paint(90,a+17,98,a+19,'P');
 POI.airone={n:'THE BLUE HERON',x:94,z:a+19};POI.heathrow={n:'HEATHROW',x:75,z:a+10};POI.londra={n:'LONDRA',x:104,z:a+12}}
// ---- LUNGOFIUME: due corsie intere su tutte e due le rive. Il profilo dà la riga alta della carreggiata per ogni x; dove cambia, scende di mezza casella per volta
// e la strada si allarga, così ci si passa senza salire sul marciapiede (il fiume non si stringe: si arretrano gli isolati)
const LF={nord:[[73,140],[75,140],[79,142],[80,142],[84,144],[91,144],[97,147],[103,147],[105,148],[119,148]],
 sud:[[73,149],[75,149],[79,151],[80,151],[84,153],[91,153],[97,156],[103,156],[105,157],[109,157],[115,160],[125,160]]};
{const at=(P,x)=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(x-a)/(c-a)}return P[P.length-1][1]};
 // via i resti del vecchio tracciato
 paint(73,142,74,142,'V');paint(97,146,97,146,'W');paint(105,150,118,151,'W');paint(105,151,110,151,'V');paint(116,152,118,152,'W');paint(95,154,96,154,'V');paint(113,158,115,159,'W');
 const nuove=[];for(const P of[LF.nord,LF.sud])for(let x=P[0][0];x<P[P.length-1][0];x++){const a=at(P,Math.max(P[0][0],x-.45)),b=at(P,x+1.45);for(let z=Math.floor(Math.min(a,b)+1e-6);z<Math.ceil(Math.max(a,b)+2-1e-6);z++){if(G[z][x]!=='T'&&G[z][x]!=='X')G[z][x]='R';nuove.push([x,z])}}
 for(const[x,z]of nuove)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(G[z+j][x+i]==='K')G[z+j][x+i]='W';
 for(const r of ROADS)if(r[4]==='v'&&r[0]===117)r[3]=149;
 // il Palazzo del Governo arretra di una casella dal fiume e dalla ferrovia
 {const p=SPECIAL.find(s=>s.id==='provincia');p.r=[78,135,80,140]}
 for(const s of SPECIAL)if(s.id!=='magazzino')for(const[x,z]of nuove)if(x>=s.r[0]&&x<=s.r[2]&&z>=s.r[1]&&z<=s.r[3])throw new Error('lungofiume dentro '+s.id+' '+x+','+z)}
O.PORTO_BANCHINE=[[105,150,115,150],[116,152,124,152],[106,156,110,156],[112,157,113,157],[114,158,115,158],[116,159,124,159]].map(([a,b,c,d])=>[a-OX,b-OZ,c-OX,d-OZ]);
// Questura (Caserma Fanti, Via Pesaro): a Portanuova, sulla riva sud
{let best=null;for(let z=rz1+6;z<rz1+40&&!best;z++)for(let x=OX+10;x<OX+40;x++){let ok=true;for(let j=0;j<6&&ok;j++)for(let i=0;i<6;i++)if(G[z+j][x+i]!=='K')ok=false;
 if(ok&&!SPECIAL.some(s=>!(x+5<s.r[0]||x>s.r[2]||z+5<s.r[1]||z>s.r[3]))){best=[x,z];break}}if(best)lm('questura','QUESTURA',best[0],best[1],best[0]+5,best[1]+5,4,4)}
const inSP=(x,z,m)=>SPECIAL.some(s=>x>=s.r[0]-(m||0)&&x<=s.r[2]+(m||0)&&z>=s.r[1]-(m||0)&&z<=s.r[3]+(m||0));
const hsh=(x,z)=>((x*73856093)^(z*19349663))>>>0;
// i Colli: prati e giardini (F), boschetti (G con gli alberi) e ville sparse
for(let z=40;z<rz0;z++)for(let x=3;x<46;x++){if(G[z][x]!=='K'||inSP(x,z,1))continue;G[z][x]=hsh(x>>2,z>>2)%100<34?'G':'F'}
for(let z=42;z<rz0-3;z+=6)for(let x=5;x<44;x+=6){const w=2+hsh(x,z)%2,d=2+hsh(z,x)%2,ox=x+hsh(x,z+1)%2,oz=z+hsh(x+1,z)%2;let ok=true;
 for(let j=-1;j<=d;j++)for(let i=-1;i<=w;i++){const t=G[oz+j]&&G[oz+j][ox+i];if(t!=='G'&&t!=='F')ok=false}if(ok&&hsh(ox,oz)%100<70)paint(ox,oz,ox+w-1,oz+d-1,'K')}
// isolati grandi dell'ovest: cortili verdi al centro
{const D=Array.from({length:H},()=>new Int16Array(W).fill(0));const q=[];for(let z=0;z<H;z++)for(let x=0;x<W;x++){if(G[z][x]!=='K'){q.push([x,z])}else D[z][x]=999}
 for(let h=0;h<q.length;h++){const[x,z]=q[h];for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const nx=x+dx,nz=z+dz;if(nx<0||nz<0||nx>=W||nz>=H)continue;if(D[nz][nx]>D[z][x]+1){D[nz][nx]=D[z][x]+1;q.push([nx,nz])}}}
 for(let z=0;z<H;z++)for(let x=0;x<W;x++){if(G[z][x]!=='K'||(x>=OX&&z>=OZ)||inSP(x,z)||z>=HP)continue;if(z<44)continue;if(D[z][x]>=(z>rz1?4:5))G[z][x]=z>rz1?(hsh(x>>1,z>>1)%3?'F':'G'):'F'}}
// riva nord dell'ovest: lungofiume camminabile (marciapiede con ringhiera), dietro un prato senza alberi
for(let x=0;x<OX;x++){if(G[rz0-1][x]!=='R')G[rz0-1][x]='W';if(G[rz0-2][x]==='G')G[rz0-2][x]='F'}
// marciapiedi intorno agli isolati nuovi (come fa atto3)
{const isRd=t=>t==='R'||t==='P'||t==='X';const sw=[];for(let z=0;z<H;z++)for(let x=0;x<W;x++){if(G[z][x]!=='K')continue;if(x>=OX&&z>=OZ&&z<HP)continue;if(inSP(x,z))continue;
 let n=false;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const t=G[z+dz]&&G[z+dz][x+dx];if(t&&isRd(t))n=true}if(n)sw.push([x,z])}for(const[x,z]of sw)G[z][x]='W'}
// i luoghi della storia di Dino diventano palazzi qualsiasi (tranne casa sua e la falegnameria, che servono alla rapina)
const DROP=new Set(['shop','lina','ciampoli','diblasio','locanda','officina','magazzino']);
const SP=SPECIAL.filter(s=>!DROP.has(s.id));for(const k of DROP)delete POI[k];
const REN={casa:'CASA VOLANTE',falegnameria:'FALEGNAMERIA DI VINCENZO',stazione:'STAZIONE CENTRALE',provincia:'PALAZZO DEL GOVERNO',orum:'AURUM'};
for(const s of SP)if(REN[s.id])s.n=REN[s.id];
if(POI.casa)POI.casa.n='CASA DI DINO VOLANTE';if(POI.villa)POI.villa.n='STRADA PER FRANCAVILLA';if(POI.orum)POI.orum.n='AURUM';
// porta di ogni luogo nuovo: la casella pedonale accanto al palazzo più vicina a una strada
for(const s of SP){if(POI[s.id]||!s.n)continue;const[x0,z0,x1,z1]=s.r,cx=(x0+x1+1)/2,cz=(z0+z1+1)/2;let best=null,bd=1e9;
 for(let z=z0-1;z<=z1+1;z++)for(let x=x0-1;x<=x1+1;x++){if(x>=x0&&x<=x1&&z>=z0&&z<=z1)continue;const t=G[z]&&G[z][x];if(t!=='W'&&t!=='P')continue;
  let rd=0;for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])if(G[z+dz]&&(G[z+dz][x+dx]==='R'))rd=1;const d=Math.hypot(x+.5-cx,z+.5-cz)-rd*4+(x===x0-1||x===x1+1?0.2:0);if(d<bd){bd=d;best=[x,z]}}
 if(best)POI[s.id]={n:s.n,x:best[0],z:best[1]}}
// CARCERE DI SAN DONATO: un isolato intero ai margini, tra San Donato e l'aeroporto. Muri, garitte e padiglione stanno in src/08d_carcere.js;
// qui solo il terreno: dentro è cortile, a sud un campo incolto senza alberi fino alla strada
paint(3,199,18,218,'F');paint(2,219,19,221,'F');paint(1,198,2,222,'F');
POI.carcere={n:'CARCERE DI SAN DONATO',x:19,z:206};
const shift=a=>a.map(([x,z,...r])=>[x+OX,z+OZ,...r]);
const out={W,H,HP,OX,OZ,riverRows:[rz0,rz1],map:G.map(r=>r.join('')),mx:O.MAPD.mx.map(v=>v+OX),mz:O.MAPD.mz.map(v=>v+OZ),
 special:SP,poi:POI,streets:STREETS,roads:VIALE(ROADS),bridges:[...BR].map(k=>[k%W,Math.floor(k/W)]),
 asse:[[O.POI.asse.x+OX,O.POI.asse.z+OZ],[97,156],[92,154],[85,153],[80,151],[74,150],[69,148.8],[63,146.8],[56,145.6],[-18,145.6]],banchine:O.PORTO_BANCHINE.map(([a,b,c,d])=>[a+OX,b+OZ,c+OX,d+OZ]),barche:shift(O.PORTO_BARCHE),
 pomponi:[O.POMPONI_PARCHEGGIO[0]+OX,O.POMPONI_PARCHEGGIO[1]+OZ,O.POMPONI_PARCHEGGIO[2]+OX,O.POMPONI_PARCHEGGIO[3]+OZ]};
fs.writeFileSync(__dirname+'/src/mapdata.json',JSON.stringify(out));
const cnt={};for(const r of out.map)for(const c of r)cnt[c]=(cnt[c]||0)+1;
console.log('mappa',W,'x',H,'fiume',rz0,rz1,'luoghi',SP.length,'poi',Object.keys(POI).length,JSON.stringify(cnt));
console.log('porte',['bar_n','autosilo','zio','vernice_n','ospedale','questura','bar_sd','vernice_s','sarto','radio','bisca','comunita','aeroporto','varco','tiburtina','caveau','roma','gra','falegnameria','casa','porto','stazione'].map(k=>k+':'+(POI[k]?POI[k].x+','+POI[k].z:'-')).join(' '));
