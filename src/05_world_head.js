/* ===================== IL MONDO: Pescara 1982 col motore grafico HD di Dino Volante (atto3) =====================
   Qui dentro girano, quasi senza ritocchi, la costruzione della città di atto3 (lotti, suolo, decori) e i moduli HD
   (palazzi, suolo, natura, lampioni, luoghi simbolo, Pescara anni '80, resa con bloom e grana).
   Il gioco vede solo l'oggetto WORLD che esce da qui. */
const WORLD=(()=>{
const $=s=>document.querySelector(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let seed=1961;
const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fmtL=n=>'L. '+Math.round(n).toLocaleString('it-IT');

/* ================= MAPPA (atto3 ampliata, luglio 1982) ================= */
const MD=MAPDATA;
const W=MD.W,H=MD.H,HP=MD.HP,OX=MD.OX,OZ=MD.OZ;
const MX=v=>{const i=Math.max(0,Math.min(MD.mx.length-1,Math.floor(v)));return MD.mx[i]+(v-Math.floor(v))};
const MZ=v=>{const i=Math.max(0,Math.min(MD.mz.length-1,Math.floor(v)));return MD.mz[i]+(v-Math.floor(v))};
const MXE=i=>i+1<MD.mx.length?MD.mx[i+1]-1:W-1, MZE=i=>i+1<MD.mz.length?MD.mz[i+1]-1:H-1;
const G=MD.map.map(r=>r.split(''));
const fill=(x0,z0,x1,z1,t)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(z>=0&&z<H&&x>=0&&x<W)G[z][x]=t};
const ROADS=MD.roads,BRIDGES=new Set(MD.bridges.map(([x,z])=>z*W+x));
const RAILX=MX(6);
const CROSS=[];for(let z=0;z<H;z++)if(G[z][RAILX]==='X'){const l=CROSS[CROSS.length-1];if(l&&l[1]===z-1)l[1]=z;else CROSS.push([z,z])}
const T=(x,z)=>(z>=0&&z<H&&x>=0&&x<W)?G[z][x]:'O';
const PAL_DEM=[[73,84,79,88],[73,89,79,93]]; // i due palazzi demoliti per la stazione nuova (1988)
const SPECIAL=MD.special,POI=MD.poi,STREETS=MD.streets;
const ASSE_VIADOTTO=MD.asse,PORTO_BANCHINE=MD.banchine,PORTO_BARCHE=MD.barche,MARINA_PONTILI=[],MARINA_BARCHE=[],POMPONI_PARCHEGGIO=MD.pomponi;
const RZ0=MD.riverRows[0],RZ1=MD.riverRows[1];
const ACT=3; // i moduli HD di Pescara anni '80 (atto 3); l'anno vero è il 1982

/* stato che il motore HD legge: lo aggiorna il gioco a ogni fotogramma */
let S=null;const car={spd:0,lat:0};let CINE=null,dino=null,myCar=null;
const FOLLOW={x:OX+28,z:OZ+38,inCar:false,shakeX:0,shakeZ:0,title:true};
