/* ===================== audio: effetti, motori, sirene, musica ===================== */
let AC=null,MASTER,SFX,MUS,NOISE;
function audioUnlock(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(_){return}
 MASTER=AC.createGain();MASTER.gain.value=0.9;{const c=AC.createDynamicsCompressor();c.threshold.value=-9;c.knee.value=6;c.ratio.value=8;c.attack.value=0.002;c.release.value=0.14;MASTER.connect(c);c.connect(AC.destination)}SFX=AC.createGain();SFX.connect(MASTER);MUS=AC.createGain();MUS.connect(MASTER);applyVol();
 const n=AC.sampleRate*1;NOISE=AC.createBuffer(1,n,AC.sampleRate);setTimeout(()=>{for(const w in GUNDEF)gunBufs(w)},60);const d=NOISE.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}
function applyVol(){if(!AC)return;SFX.gain.value=SET.sfx?1:0;MUS.gain.value=SET.music?0.55:0}
function tone(f,dur,type,vol,delay,dest){if(!AC)return;vol=Number.isFinite(vol)&&vol>0?vol:0.05;if(!Number.isFinite(f)||!(dur>0))return;const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.value=f;
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.05,t+0.008);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(dest||SFX);o.start(t);o.stop(t+dur+0.05)}
function noise(dur,freq,q,vol,type,delay,dest){if(!AC)return;vol=Number.isFinite(vol)&&vol>0?vol:0.05;if(!Number.isFinite(freq)||!(dur>0))return;const t=AC.currentTime+(delay||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=NOISE;f.type=type||'bandpass';f.frequency.value=freq;f.Q.value=q||0.8;
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(f);f.connect(g);g.connect(dest||SFX);s.start(t,Math.random()*0.5);s.stop(t+dur+0.05)}
/* clacson: due trombe scordate di poco, sature e chiuse dalla lamiera del cofano. Ogni tipo d'auto ha le sue note.
   Restituisce una funzione che lo spegne: chi tiene premuto continua a suonare (dur=0) */
const TROMBE={fiat500:[466],vespa:[523],v7sport:[440],trattorino:[440],fiat127:[415,494],a112:[440,523],golfgti:[400,500],mercedes:[330,415],bmw320:[392,494],fiat238:[294,349],portavalori:[247,311],ambulanza:[311,392],ferrari308:[440,554],countach:[466,587],deltahf:[405,510],betoniera:[196,247],busrosso:[220,277]};
let SATURA=null;
function clacson(v,id,delay,dur){if(!AC||!(v>0))return()=>{};if(!SATURA){SATURA=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;SATURA[i]=Math.tanh(x*2.6)}}
 const t=AC.currentTime+(delay||0),F=TROMBE[id]||[392,494],una=F.length===1,mix=AC.createGain(),sh=AC.createWaveShaper(),lp=AC.createBiquadFilter(),cx=AC.createBiquadFilter(),hp=AC.createBiquadFilter(),g=AC.createGain(),O=[];mix.gain.value=una?.5:.34;sh.curve=SATURA;lp.type='lowpass';lp.frequency.value=una?2300:2700;lp.Q.value=.6;cx.type='peaking';cx.frequency.value=una?1250:1050;cx.gain.value=7;cx.Q.value=1.1;hp.type='highpass';hp.frequency.value=una?380:260;
 for(const f of F)for(const d of[-4,5]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*.965,t);o.frequency.linearRampToValueAtTime(f,t+.03);o.detune.value=d+(Math.random()-.5)*4;o.connect(mix);o.start(t);O.push(o)}
 mix.connect(sh);sh.connect(cx);cx.connect(lp);lp.connect(hp);hp.connect(g);g.connect(SFX);const V=.062*v;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(V,t+.014);let spento=false;
 const via=q=>{if(spento)return;spento=true;q=Math.max(q,t+.05);g.gain.setValueAtTime(V,q);g.gain.setTargetAtTime(0,q,.022);for(const o of O)o.stop(q+.2);O[0].onended=()=>g.disconnect()};
 if(dur)via(t+dur);return()=>via(AC.currentTime)}
/* spari: ogni colpo è sintetizzato una volta sola a strati (schiocco, corpo, botta bassa, carrello, eco dei palazzi) e poi riprodotto */
const GUNDEF={
 pist:{len:0.75,crack:1.0,body:1.0,bt:0.042,f0:7200,f1:650,ft:0.030,th:0.95,th0:210,th1:62,tt:0.055,tail:0.20,tl:0.17,drive:2.6,mech:0.10,mt:0.062,shell:0.030,peak:0.50},
 lup:{len:1.25,crack:0.9,body:1.25,bt:0.060,f0:6000,f1:320,ft:0.045,th:1.2,th0:155,th1:44,tt:0.075,tail:0.21,tl:0.26,drive:2.8,mech:0,mt:0,shell:0,peak:0.66},
 mitra:{len:0.50,crack:0.9,body:0.9,bt:0.030,f0:6400,f1:800,ft:0.022,th:0.8,th0:190,th1:75,tt:0.038,tail:0.13,tl:0.11,drive:2.3,mech:0.13,mt:0.040,shell:0.018,peak:0.38}};
const GUNBUF={};let gunVoices=0;
function gunRender(d,sr){const n=Math.floor(d.len*sr),o=new Float32Array(n),R=()=>Math.random()*2-1,j=k=>1+(Math.random()-0.5)*k,f0=d.f0*j(0.2),th0=d.th0*j(0.1),th1=d.th1*j(0.1),bt=d.bt*j(0.15);
 let l1=0,l2=0,ph=0,hp=0,px=0;
 for(let i=0;i<n;i++){const t=i/sr,w=R();
  const fc=d.f1+(f0-d.f1)*Math.exp(-t/d.ft),k=1-Math.exp(-6.2832*fc/sr);l1+=k*(w-l1);l2+=k*(l1-l2);         // corpo: rumore che si scurisce
  ph+=6.2832*(th1+(th0-th1)*Math.exp(-t/0.018))/sr;                                                       // botta: seno che scende
  const x=(t<0.0004?1:Math.exp(-(t-0.0004)/0.0022))*w*d.crack*1.3+l2*1.9*d.body*Math.exp(-t/bt)+Math.sin(ph)*d.th*Math.exp(-t/d.tt)*Math.min(1,t/0.0008);
  const y=Math.tanh(x*d.drive)+(t<0.0004?1:Math.exp(-(t-0.0004)/0.0028))*w*d.crack*0.9; // lo schiocco resta sopra la saturazione
  hp=0.9965*(hp+y-px);px=y;o[i]=hp}
 // eco: riflessi sulle facciate, poi coda diffusa sempre più scura
 const dry=o.slice(),refl=[[0.019,0.24,2600],[0.034,0.19,2000],[0.057,0.15,1500],[0.093,0.10,1100]];
 for(const[dt,g,fc]of refl){const s=Math.floor(dt*j(0.25)*sr),k=1-Math.exp(-6.2832*fc/sr);let a=0;for(let i=s;i<n;i++){a+=k*(dry[i-s]-a);o[i]+=a*g*d.tail*4}}
 let a=0,b=0;for(let i=0;i<n;i++){const t=i/sr,k=1-Math.exp(-6.2832*(350+1900*Math.exp(-t/0.12))/sr);a+=k*(R()-a);b+=k*(a-b);o[i]+=b*1.5*d.tail*(1-Math.exp(-t/0.012))*Math.exp(-t/d.tl)}
 // carrello che torna in chiusura e bossolo a terra
 const ring=(at,fr,dec,g)=>{const s=Math.floor(at*sr);for(let i=s;i<n;i++){const t=(i-s)/sr;if(t>dec*7)break;let v=R()*0.5;for(const f of fr)v+=Math.sin(6.2832*f*t);o[i]+=v/fr.length*g*Math.exp(-t/dec)}};
 if(d.mech){ring(d.mt,[2350*j(0.05),3710*j(0.05)],0.006,d.mech);ring(d.mt+0.026,[1720*j(0.05),4480*j(0.05)],0.008,d.mech*1.2)}
 if(d.shell){const q=0.34*j(0.2);if(q+0.1<d.len){ring(q,[5150*j(0.06),7900*j(0.06)],0.016,d.shell);ring(q+0.075,[5400*j(0.06),8200*j(0.06)],0.012,d.shell*0.6)}}
 let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(o[i]));const fo=Math.floor(0.06*sr);for(let i=0;i<n;i++)o[i]*=d.peak/m*Math.min(1,(n-1-i)/fo);return o}
function gunBufs(w){if(GUNBUF[w])return GUNBUF[w];const L=[];for(let k=0;k<4;k++){const x=gunRender(GUNDEF[w],AC.sampleRate),b=AC.createBuffer(1,x.length,AC.sampleRate);b.getChannelData(0).set(x);L.push(b)}L.i=0;return GUNBUF[w]=L}
/* v: 1 = in mano al giocatore, verso 0 = lontano (più piano e più ovattato) */
function gunPlay(w,v){if(!AC||!GUNDEF[w]||!(v>0)||gunVoices>14)return;const L=gunBufs(w),s=AC.createBufferSource(),g=AC.createGain();L.i=(L.i+1+Math.floor(Math.random()*2))%4;s.buffer=L[L.i];s.playbackRate.value=0.96+Math.random()*0.08;g.gain.value=v>=1?1:0.8*Math.pow(v,1.3);
 if(v<0.98){const f=AC.createBiquadFilter();f.type='lowpass';f.Q.value=0.3;f.frequency.value=700+9000*v*v;s.connect(f);f.connect(g)}else s.connect(g);
 g.connect(SFX);gunVoices++;s.onended=()=>{gunVoices--;g.disconnect()};s.start()}
const sfx={
 blip:()=>tone(880,0.05,'square',0.025),
 jingle:()=>[523,659,784,1046].forEach((f,i)=>tone(f,0.14,'square',0.03,i*0.08)),
 crash:k=>{k=k||1;noise(0.35,700,0.6,0.22*k,'lowpass');tone(60,0.25,'square',0.06*k)},
 gun:(w,v)=>gunPlay(w,v==null?1:v),
 boom:()=>{noise(1.2,300,0.5,0.35,'lowpass');tone(42,0.9,'sawtooth',0.12);tone(30,1.1,'square',0.08,0.05)},
 pick:()=>[660,990].forEach((f,i)=>tone(f,0.09,'triangle',0.05,i*0.07)),
 horn:(v,id,dt)=>clacson(v==null?1:v,id,dt||0,.3),
 carosello:(v,id)=>{v=v==null?1:v;id=id||['fiat127','alfetta','fiat500','fiat131'][Math.random()*4|0];[0,0.22,0.44,0.6,0.76].forEach((t,i)=>clacson(v*.8,id,t,i<3?0.15:0.11))},
 hit:()=>tone(140,0.1,'triangle',0.06),punch:()=>noise(0.07,300,1,0.15),splash:()=>noise(0.8,900,0.4,0.2,'lowpass'),firework:v=>noise(0.4,500,0.5,0.06*(v==null?1:v),'lowpass')};
/* motore della macchina del giocatore: un suono per modello */
let ENG=null;
function engineUpdate(model,speed,gas,on){if(!AC)return;if(ENG&&(!on||ENG.id!==model.id)){const e=ENG;ENG=null;e.g.gain.setTargetAtTime(0,AC.currentTime,0.05);setTimeout(()=>e.osc.forEach(o=>{try{o.stop()}catch(_){}}),400)}
 if(!on)return;if(!ENG){const e=model.eng,o1=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain(),osc=[o1,o2];o1.type=e.wave;o2.type='square';f.type='lowpass';o1.connect(f);o2.connect(f);g.gain.value=0;
  let out=f;if(model.body==='moto'){const am=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=24;lg.gain.value=0.45;l.connect(lg);lg.connect(am.gain);am.gain.value=0.6;f.connect(am);out=am;l.start();osc.push(l)}
  out.connect(g);g.connect(SFX);let tb=null;if(model.id==='deltahf'){tb=AC.createOscillator();tb.type='sine';const tg=AC.createGain();tg.gain.value=0.004;tb.connect(tg);tg.connect(g);tb.start();osc.push(tb)}
  o1.start();o2.start();ENG={id:model.id,o1,o2,f,g,osc,tb}}
 const e=model.eng,t=AC.currentTime,v=Math.min(1,Math.abs(speed)/model.vmax),gf=v*e.gears,gear=Math.min(e.gears-1,Math.floor(gf)),fr=gf-gear,rpm=gear===0?Math.min(1,fr*1.1):0.35+0.65*fr,fq=e.base*(1+rpm*e.mult/6);
 ENG.o1.frequency.setTargetAtTime(fq,t,0.05);ENG.o2.frequency.setTargetAtTime(fq*e.harm/e.base*0.5,t,0.05);ENG.f.frequency.setTargetAtTime(e.cut*(0.7+0.9*rpm),t,0.08);if(ENG.tb)ENG.tb.frequency.setTargetAtTime(1400+rpm*1800,t,0.1);
 ENG.g.gain.setTargetAtTime(e.vol*(0.5+0.7*rpm)*(gas?1:0.8),t,0.08)}
let SIR=null,sirT=0;
function sirenUpdate(k,dt){if(!AC)return;if(k>0.03){if(!SIR){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='square';f.type='lowpass';f.frequency.value=1800;o.connect(f);f.connect(g);g.connect(SFX);g.gain.value=0;o.start();SIR={o,g}}
 sirT+=dt;SIR.o.frequency.setTargetAtTime(Math.floor(sirT/0.55)%2?650:870,AC.currentTime,0.01);SIR.g.gain.setTargetAtTime(0.03*k,AC.currentTime,0.1)}else if(SIR)SIR.g.gain.setTargetAtTime(0,AC.currentTime,0.1)}
/* musica: sequencer per le 5 tracce dark */
const NOTE=n=>{const m=/^([A-G])(#|b)?(\d)$/.exec(n);if(!m)return null;const b={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 440*Math.pow(2,(b+12*(+m[3]+1)-69)/12)};
const CHORD=c=>{const m=/^([A-G])(#|b)?(m?)$/.exec(c);const b={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return{root:48+((b%12)+12)%12,minor:m[3]==='m'}};
const mf=m=>440*Math.pow(2,(m-69)/12);
const MUSIC={cur:null,step:0,next:0,tr:null};
function setMusic(name){if(MUSIC.cur===name)return;MUSIC.cur=name;MUSIC.tr=name?DARK_TRACKS[name]:null;if(MUSIC.tr){const t=MUSIC.tr;if(!t._ev){const tok=t.mel.replace(/\|/g,' ').trim().split(/\s+/);t._ev=[];tok.forEach((n,i)=>{if(n==='-'||n==='.')return;let l=1;while(tok[i+l]==='-')l++;t._ev[i]={f:NOTE(n),l}});t._len=tok.length}MUSIC.step=0;if(AC)MUSIC.next=AC.currentTime+0.1}}
function musicTick(){if(JUKE.on||!AC||!MUSIC.tr||!SET.music)return;const t=MUSIC.tr,sd=60/t.bpm/2;if(MUSIC.next<AC.currentTime)MUSIC.next=AC.currentTime+0.05;
 while(MUSIC.next<AC.currentTime+0.25){const s=MUSIC.step%t._len,bar=Math.floor(s/t.steps)%t.chords.length,inb=s%t.steps,ch=CHORD(t.chords[bar]),at=MUSIC.next+(inb%2?t.swing*sd:0);
  const ev=t._ev[s];if(ev&&ev.f){tone(ev.f,sd*ev.l*0.9,t.lead,t.lv*0.8,at-AC.currentTime,MUS);if(t.det)tone(ev.f*Math.pow(2,t.det/1200),sd*ev.l*0.9,t.lead,t.lv*0.4,at-AC.currentTime,MUS)}
  if(t.bass[inb]!=null)tone(mf(ch.root-12+t.bass[inb]),sd*0.9,t.bassWave,t.bassVol*0.45,at-AC.currentTime,MUS);
  if(inb===0&&t.pad)for(const iv of[0,ch.minor?3:4,7])tone(mf(ch.root+iv),sd*t.steps*0.95,'sawtooth',t.pad,at-AC.currentTime,MUS);
  if(t.stab&&t.stab.includes(inb))for(const iv of[0,ch.minor?3:4,7])tone(mf(ch.root+12+iv),sd*0.4,'square',0.012,at-AC.currentTime,MUS);
  if(t.arp&&inb%2===1)tone(mf(ch.root+12+[0,ch.minor?3:4,7,12][(s>>1)%4]),sd*0.6,'triangle',t.arp,at-AC.currentTime,MUS);
  const dl=at-AC.currentTime;if(t.kick.includes(inb)){const o=AC.createOscillator(),g=AC.createGain(),tt=at;o.frequency.setValueAtTime(140,tt);o.frequency.exponentialRampToValueAtTime(40,tt+0.12);g.gain.setValueAtTime(0.22,tt);g.gain.exponentialRampToValueAtTime(0.0001,tt+0.18);o.connect(g);g.connect(MUS);o.start(tt);o.stop(tt+0.2)}
  if(t.snare.includes(inb))noise(t.gatedSnare?0.22:0.12,1800,0.6,0.14,'bandpass',dl,MUS);if(t.hat.includes(inb))noise(0.04,8000,0.7,0.05,'highpass',dl,MUS);
  MUSIC.next+=sd;MUSIC.step++}}
/* app in secondo piano: si ferma tutto l'audio */
document.addEventListener('visibilitychange',()=>{if(AC){if(document.hidden)AC.suspend();else AC.resume()}});
