/* ---------------- telefono: ogni pulsante dice cosa fa in quel momento, e alla prima partita una guida indica i comandi veri ---------------- */
const _lb={};const scrivi=(sel,t,vis)=>{const k=t+vis;if(_lb[sel]===k)return;_lb[sel]=k;const b=$(sel);b.textContent=t;b.classList.toggle('via',!vis)};
function etichette(){if(!isTouch||!S)return;if(FUGA){scrivi('#bA','TURBO',true);scrivi('#bB','FRENA',true);scrivi('#bFire','',false);scrivi('#bWep','',false);scrivi('#bHorn','',false);return}
 const c=PL.car,armi=WEAPONS.filter((w,i)=>i&&S.own[w.id]).length;
 scrivi('#bA',c?'DERAPA':'CORRI',true);const az=labB||(c?'SCENDI':nearestEnterable()?'SALI':'');scrivi('#bB',az||'AZIONE',true);$('#bB').classList.toggle('spento',!az);
 scrivi('#bFire',M.noFuoco||(S.wep>0&&armi?'FUOCO':'PUGNO'),!c||S.wep>0);scrivi('#bWep','ARMA',armi>0);scrivi('#bHorn',c&&(c.s.siren||EMERG[c.id])?'SIRENA':'CLACSON',!!c)}
/* guida: compare vicino al comando di cui parla, sparisce quando lo usi. Una volta sola per telefono */
const PASSI=[
 {k:'muovi',el:'#stick',t:'Tieni il dito qui e spingi: cammini.',se:()=>!PL.car,ok:()=>JOY.m>.4,n:1.2},
 {k:'freccia',el:'#obj',t:'Qui c\'è scritto cosa fare. La freccia gialla indica dove.',se:()=>!!OBJ.txt,ok:()=>true,n:5},
 {k:'corri',el:'#bA',t:'Tieni premuto per correre.',se:()=>!PL.car&&JOY.m>.5,ok:()=>held('RUN'),n:.5},
 {k:'sali',el:'#bB',t:'Tocca per prendere l\'auto.',se:()=>!PL.car&&!!nearestEnterable(),ok:()=>!!PL.car,n:0},
 {k:'guida',el:'#stick',t:'Punta dove vuoi andare: l\'auto gira e accelera da sola.',se:()=>!!PL.car,ok:()=>JOY.m>.4,n:2.5},
 {k:'scendi',el:'#bB',t:'Quando sei quasi fermo, tocca per scendere.',se:()=>!!PL.car&&PASSO.visto('guida'),ok:()=>true,n:5},
 {k:'spara',el:'#bFire',t:'Tieni premuto per sparare. La mira è automatica.',se:()=>!PL.car&&S.wep>0&&PASSO.visto('muovi'),ok:()=>held('FIRE'),n:.2},
 {k:'menu',el:'#bMenu',t:'Mappa, comandi e pausa stanno qui.',se:()=>PASSO.visto('guida')&&PASSO.visto('sali'),ok:()=>true,n:5}];
const PASSO={cur:null,t:0,tot:0,pausa:1.5,visto:k=>!!(SET.guida&&SET.guida[k]),
 fine(){const p=this.cur;if(!p)return;(SET.guida=SET.guida||{})[p.k]=1;saveSet();$(p.el).classList.remove('luce');$('#tip').hidden=true;this.cur=null;this.pausa=1.2},
 tick(dt){if(!isTouch||!S)return;const tip=$('#tip');if(DLG||CARD||FUGA||S.ph==='dead'||S.ph==='wait'||!$('#end').hidden||!$('#mapw').hidden){tip.hidden=true;return}
  if(!this.cur){if((this.pausa-=dt)>0)return;const p=PASSI.find(p=>!this.visto(p.k)&&p.se());if(!p)return;this.cur=p;this.t=this.tot=0;tip.textContent=p.t;$(p.el).classList.add('luce')}
  const p=this.cur;if(!p.se()&&p.k!=='sali'){if(!p.ok()){$(p.el).classList.remove('luce');tip.hidden=true;this.cur=null;this.pausa=.6;return}}
  tip.hidden=false;const r=$(p.el).getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,cx=r.left+r.width/2;let x,y;if(cx>innerWidth*.6){x=r.left-w-14;y=r.top+r.height/2-h/2}else if(p.el==='#obj'){x=cx-w/2;y=r.bottom+10}else{x=r.right+14;y=r.top+r.height/2-h/2}
  if(p.el==='#stick'||p.el==='#bB')y=Math.min(y,$('#hint').hidden?innerHeight-66-h:$('#hint').getBoundingClientRect().top-10-h); // sopra la scritta azzurra e i messaggi
  tip.style.left=clamp(x,8,innerWidth-w-8)+'px';tip.style.top=clamp(y,8,innerHeight-h-8)+'px';this.tot+=dt;if(p.ok())this.t+=dt;if(p.ok()&&this.t>=p.n&&this.tot>1.2||this.tot>14)this.fine()}};
