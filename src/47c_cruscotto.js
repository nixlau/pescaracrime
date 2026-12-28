/* ===================== IL CRUSCOTTO DELLA GARA: giri e tempi a sinistra, classifica coi distacchi a destra, contagiri arancione in basso =====================
   Si accende con garaVia e si spegne con garaFerma. Il resto dell'interfaccia sparisce (body.gara), restano solo i lampeggianti quando ci sono le volanti. */
const CRUSC=(()=>{const st=document.createElement('style');st.textContent=`
body.gara #tl,body.gara #tr,body.gara #street,body.gara #keys,body.gara #tgt,body.gara #radio,body.gara #side>*:not(#sirens){display:none!important}
body.gara:not(.inseguiti) #side{display:none!important}body.gara #side{top:calc(env(safe-area-inset-top) + 142px)}body.gara #sirens{padding:4px 6px;gap:5px}body.gara .sir{width:20px;height:20px}
body.gara #hint{bottom:auto;top:31%;font-size:18px;color:#ffb347}
.crp{position:fixed;z-index:11;pointer-events:none;display:none;background:linear-gradient(#0b0d12e6,#0b0d12b8);border:1px solid #ff8a2a55;border-left:4px solid #ff8a2a;padding:7px 12px;color:#ffe9cf;font:600 13px/1.45 Roboto,'Segoe UI',system-ui,sans-serif;font-variant-numeric:tabular-nums;text-shadow:0 1px 2px #000}
body.gara .crp{display:block}.crp b{font:26px/1 Bungee,sans-serif;color:#ffa63d}.crp b small{font-size:15px;color:#ffd9a8}
#crG{left:calc(env(safe-area-inset-left) + 12px);top:calc(env(safe-area-inset-top) + 10px);min-width:118px}#crP{right:calc(env(safe-area-inset-right) + 12px);top:calc(env(safe-area-inset-top) + 10px);min-width:150px}
.crp div{display:flex;justify-content:space-between;gap:14px}#crP .tu{background:#ff8a2a;color:#17100a;text-shadow:none;margin:0 -12px;padding:0 12px}
#crT{position:fixed;z-index:11;pointer-events:none;display:none;right:calc(env(safe-area-inset-right) + 12px);bottom:calc(env(safe-area-inset-bottom) + 10px);width:196px;height:150px}body.gara #crT{display:block}
body.touch.gara #crT{right:auto;left:50%;transform:translateX(-50%);width:150px;height:115px;bottom:calc(env(safe-area-inset-bottom) + 2px)}
body.touch.gara .crp{font-size:11px;line-height:1.3;padding:4px 9px}body.touch.gara .crp b{font-size:19px}body.touch.gara #crP{min-width:118px}body.touch.gara #crP div{gap:8px}
body.touch.gara #mini{right:auto!important;left:calc(env(safe-area-inset-left) + 12px)!important;top:calc(env(safe-area-inset-top) + 76px)!important;width:64px!important;height:64px!important}
body.touch.gara #toasts{top:26%!important;bottom:auto!important}body.touch.gara #bMenu{right:calc(env(safe-area-inset-right) + 150px)!important;top:calc(env(safe-area-inset-top) + 54px)!important}body.touch.gara #side{top:calc(env(safe-area-inset-top) + 100px)}body.touch.gara #obj{font-size:15px;max-width:44vw;padding:5px 10px}`;document.head.appendChild(st);
 const el=(t,id)=>{const e=document.createElement(t);e.id=id;document.body.appendChild(e);return e},g=el('div','crG'),p=el('div','crP'),t=el('canvas','crT');g.className=p.className='crp';t.width=392;t.height=300;const k=t.getContext('2d');let q=0,rpm=0;
 const tm=s=>Math.floor(s/60)+':'+(s%60).toFixed(1).padStart(4,'0');
 function strumento(a,G){const f=clamp(Math.abs(a.vf)/(a.s.vmax*SPEEDK),0,1.16),N=5,m=Math.min(N,1+Math.floor(Math.min(.999,f)*N)),fr=clamp(f*N-(m-1),0,1.25),giri=(m===1?.14:.42)+fr*(m===1?.76:.5)+(a.scia>0?.04:0);rpm+=(giri-rpm)*.35;
  k.clearRect(0,0,392,300);const X=250,Y=152,R=128,A0=Math.PI*.78,A1=Math.PI*2.12,an=v=>A0+(A1-A0)*v;k.beginPath();k.arc(X,Y,R+8,0,7);k.fillStyle='rgba(9,10,14,.82)';k.fill();k.lineWidth=2;k.strokeStyle='#ff8a2a66';k.stroke();
  k.lineCap='butt';k.lineWidth=11;k.strokeStyle='#e02a1c';k.beginPath();k.arc(X,Y,R-7,an(.82),an(1));k.stroke();k.fillStyle='#ffb45e';k.font='bold 21px Roboto,Arial,sans-serif';k.textAlign='center';k.textBaseline='middle';
  for(let i=0;i<=16;i++){const b=an(i/16),l=i%2?9:18;k.strokeStyle=i/16>.8?'#ff5a40':'#ffb45e';k.lineWidth=i%2?2:4;k.beginPath();k.moveTo(X+Math.cos(b)*(R-3),Y+Math.sin(b)*(R-3));k.lineTo(X+Math.cos(b)*(R-3-l),Y+Math.sin(b)*(R-3-l));k.stroke();if(i%2===0)k.fillText(i/2,X+Math.cos(b)*(R-36),Y+Math.sin(b)*(R-36))}
  const b=an(clamp(rpm,0,1.02));k.strokeStyle='#ff3b20';k.lineWidth=6;k.lineCap='round';k.beginPath();k.moveTo(X-Math.cos(b)*18,Y-Math.sin(b)*18);k.lineTo(X+Math.cos(b)*(R-22),Y+Math.sin(b)*(R-22));k.stroke();k.fillStyle='#1c1d22';k.beginPath();k.arc(X,Y,13,0,7);k.fill();
  k.fillStyle='#ffe9cf';k.font='46px Bungee,sans-serif';k.fillText(Math.round(Math.abs(a.vf)/a.s.vmax*kmhDi(a.id)),X,Y+62);k.font='bold 17px Roboto,Arial,sans-serif';k.fillStyle='#ffb45e';k.fillText('km/h',X,Y+94);
  k.font='34px Bungee,sans-serif';k.fillStyle='#ffa63d';k.fillText(a.vf<-.4?'R':m,X+62,Y+22);
  // la scia: si riempie stando dietro, si svuota nello slancio
  const s=a.scia>0?a.scia/2.4:clamp(G.scT/.75,0,1),x=66,y=226,r=48;k.beginPath();k.arc(x,y,r+7,0,7);k.fillStyle='rgba(9,10,14,.82)';k.fill();k.lineCap='butt';k.lineWidth=10;k.strokeStyle='#ffffff22';k.beginPath();k.arc(x,y,r-6,A0,A1);k.stroke();k.strokeStyle=a.scia>0?'#4cc9f0':'#ff8a2a';if(s>.01){k.beginPath();k.arc(x,y,r-6,A0,an(s));k.stroke()}k.fillStyle=a.scia>0?'#9be7ff':'#ffb45e';k.font='bold 19px Roboto,Arial,sans-serif';k.fillText('SCIA',x,y);
  // carrozzeria
  const h=clamp(a.hp/a.s.hp,0,1);k.fillStyle='rgba(9,10,14,.82)';k.fillRect(10,286,112,12);k.fillStyle=h<.4?'#ff3b20':'#8fe39a';k.fillRect(12,288,108*h,8)}
 return{agg(dt){const G=M.G,a=G&&G.auto;if(!a)return;strumento(a,G);document.body.classList.toggle('inseguiti',S.heat>=1);if((q-=dt)>0)return;q=.2;const v=Math.max(7,(G.s-7)/Math.max(1,G.t)),L=G.riv.filter(r=>VEH.includes(r)&&r.kind==='pilota').map(r=>({n:r.nome||r.s.n.toUpperCase().split(' ').slice(-2).join(' '),s:r.sp,a:G.arr.indexOf(r)}));L.push({n:'TU',s:G.s,a:-1,io:1});
   L.sort((x,y)=>(y.a>=0)-(x.a>=0)||(x.a>=0?x.a-y.a:y.s-x.s));const h='<b>'+G.ord+'°<small> / '+L.length+'</small></b>'+L.map((r,i)=>'<div'+(r.io?' class="tu"':'')+'><span>'+(i+1)+' '+r.n+'</span><span>'+(r.io?'':(r.s>=G.s?'−':'+')+(Math.abs(r.s-G.s)/v).toFixed(1))+'</span></div>').join('');if(p._h!==h)p.innerHTML=p._h=h;
   g.innerHTML='<b>'+Math.max(1,G.giro)+'<small> / 3 GIRI</small></b><div><span>Tempo</span><span>'+tm(G.t)+'</span></div><div><span>Miglior giro</span><span>'+(G.best?tm(G.best):'–')+'</span></div>'},
  via(){document.body.classList.remove('inseguiti')}}})();
