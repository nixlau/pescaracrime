/* ===================== PESCARA CRIME · nucleo: utilità, input, dialoghi ===================== */
'use strict';
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const wrapA=a=>{a=(a+Math.PI)%(2*Math.PI);if(a<0)a+=2*Math.PI;return a-Math.PI};
const fmtL=n=>'L. '+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const isTouch=matchMedia('(pointer:coarse)').matches||'ontouchstart'in window&&innerWidth<1000;
if(isTouch)document.body.classList.add('touch');
const SKEY='pescaracrime-v1',SETKEY='pescaracrime-set';
const SET=Object.assign({music:true,sfx:true},(()=>{try{return JSON.parse(localStorage.getItem(SETKEY))||{}}catch(_){return{}}})());
const saveSet=()=>{try{localStorage.setItem(SETKEY,JSON.stringify(SET))}catch(_){}};

/* ---------------- input ---------------- */
const KEYS={};const PRESS=[];
const KMAP={arrowup:'U',w:'U',arrowdown:'D',s:'D',arrowleft:'L',a:'L',arrowright:'R',d:'R',' ':'FIRE',control:'FIRE',f:'FIRE',shift:'RUN',
 e:'ENTER',enter:'ENTER',q:'WEP',h:'HORN',m:'MAP',tab:'MAP',escape:'MENU',p:'MENU',z:'OK',x:'ENTER',c:'RUN'};
const held=a=>!!KEYS[a];
addEventListener('keydown',e=>{const k=KMAP[e.key.toLowerCase()];if(!k)return;if(['U','D','L','R','FIRE','MAP','MENU'].includes(k)||e.key==='Tab'||e.key===' ')e.preventDefault();
 if(!KEYS[k]&&!e.repeat){PRESS.push(k);if(k==='FIRE'||k==='ENTER')PRESS.push('OK')}KEYS[k]=true});
addEventListener('keyup',e=>{const k=KMAP[e.key.toLowerCase()];if(k)KEYS[k]=false});
addEventListener('blur',()=>{for(const k in KEYS)KEYS[k]=false});
/* joystick e pulsanti touch */
const JOY={x:0,y:0,m:0,on:false};
{const st=$('#stick'),kn=$('#knob');let id=null;
 const upd=e=>{const r=st.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const m=Math.hypot(dx,dy),R=r.width/2;if(m>R){dx*=R/m;dy*=R/m}
  kn.style.transform=`translate(${dx}px,${dy}px)`;JOY.x=dx/R;JOY.y=dy/R;JOY.m=Math.min(1,m/R);JOY.on=true};
 st.addEventListener('pointerdown',e=>{id=e.pointerId;st.setPointerCapture(id);upd(e)});st.addEventListener('pointermove',e=>{if(e.pointerId===id)upd(e)});
 const end=e=>{if(e.pointerId!==id)return;id=null;JOY.x=JOY.y=JOY.m=0;JOY.on=false;kn.style.transform=''};st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);st.addEventListener('lostpointercapture',end);
 /* se il telefono perde il fuoco (notifica, cambio app, schermo spento) niente tasti o joystick rimasti premuti */
 const off=()=>{id=null;JOY.x=JOY.y=JOY.m=0;JOY.on=false;kn.style.transform='';for(const k in KEYS)KEYS[k]=false};
 addEventListener('blur',off);addEventListener('pagehide',off);document.addEventListener('visibilitychange',()=>{if(document.hidden)off()})}
const tbtn=(sel,act,hold)=>{const b=$(sel);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId)}catch(_){}PRESS.push(act);if(act!=='MAP'&&act!=='MENU')PRESS.push('OK');if(hold)KEYS[hold]=true});
 for(const ev of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{if(hold)KEYS[hold]=false})};
tbtn('#bA','RUNP','RUN');tbtn('#bB','ENTER','BRK');tbtn('#bFire','FIREP','FIRE');tbtn('#bWep','WEP');tbtn('#bHorn','HORN','HORN');tbtn('#bMenu','MENU');
addEventListener('pointerdown',e=>{if(e.target.closest('.tc,button,#mapw'))return;PRESS.push('OK')});

/* ---------------- dialoghi, scelte, scritte ---------------- */
let DLG=null;
const busy=()=>!!DLG||!$('#mapw').hidden||!$('#end').hidden||!$('#title').hidden;
function say(lines,who){if(!Array.isArray(lines))lines=[lines];return new Promise(res=>{DLG={kind:'say',lines,i:0,who:who||'',res};drawDlg()})}
function choose(q,opts,who){return new Promise(res=>{DLG={kind:'choose',q,opts,sel:0,who:who||'',res};drawDlg()})}
function drawDlg(){const d=$('#dlg');document.body.classList.toggle('talk',!!DLG);if(!DLG){d.hidden=true;return}d.hidden=false;d.querySelector('.who').textContent=DLG.who;const ch=d.querySelector('.ch');ch.innerHTML='';ch.classList.toggle('molti',DLG.kind==='choose'&&DLG.opts.length>6);
 if(DLG.kind==='say'){d.querySelector('.txt').textContent=DLG.lines[DLG.i];d.querySelector('.more').textContent=isTouch?'TOCCA PER CONTINUARE ▶':'▶';d.querySelector('.more').hidden=false}
 else{d.querySelector('.txt').textContent=DLG.q;d.querySelector('.more').hidden=true;DLG.opts.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o;if(i===DLG.sel)b.className='sel';
  b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();endDlg(i)});ch.appendChild(b)})}}
function endDlg(v){if(!DLG)return;const r=DLG.res;DLG=null;drawDlg();PRESS.length=0;KEYS.FIRE=false;setTimeout(()=>r(v),0)}
function dlgInput(){if(!DLG)return;while(PRESS.length){const p=PRESS.shift();if(p==='MENU'&&DLG.esc)return endDlg(DLG.escV||0);
 if(DLG.kind==='say'){if(p==='OK'||p==='FIREP'){sfx.blip();if(++DLG.i>=DLG.lines.length)return endDlg();drawDlg()}}
 else{if(p==='U'||p==='L'){DLG.sel=(DLG.sel+DLG.opts.length-1)%DLG.opts.length;drawDlg()}else if(p==='D'||p==='R'){DLG.sel=(DLG.sel+1)%DLG.opts.length;drawDlg()}else if(p==='OK'){sfx.blip();return endDlg(DLG.sel)}}}}
let bigT=0;function big(t){const b=$('#big');b.textContent=t;b.style.opacity=1;bigT=2.2}
/* messaggi: sul computer fino a tre insieme, sul telefono uno alla volta (in coda) così non coprono la strada */
const TQ=[];let tBusy=false;
function toastEl(t,ms){const box=$('#toasts'),d=document.createElement('div');d.className='toast';d.textContent=t;box.appendChild(d);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>d.remove(),ms)}
function toastNext(){const t=TQ.shift();if(t==null){tBusy=false;return}if(document.body.classList.contains('talk')){TQ.unshift(t);setTimeout(toastNext,300);return}
 tBusy=true;const full=Math.max(2600,1300+t.length*52),ms=TQ.length>1?full*0.65:full;toastEl(t,ms);setTimeout(toastNext,ms+80)}
function toast(t){if(!isTouch)return toastEl(t,Math.max(4200,2200+t.length*62));if(TQ.includes(t))return;TQ.push(t);while(TQ.length>4)TQ.shift();if(!tBusy){tBusy=true;toastNext()}}
let hintTxt=null;const setHint=t=>{hintTxt=t};

/* elenchi più lunghi dello schermo: finché c'è altro sotto si vede scritto */
function scorri(el){const f=()=>el.classList.toggle('giu',el.scrollHeight-el.clientHeight-el.scrollTop>10);el.addEventListener('scroll',f,{passive:true});f();setTimeout(f,200)}
