"""La gara clandestina con guidatori umani simulati: riflessi in ritardo, mano che trema, frenate sbagliate.
   test/t_gara.py [partite] [auto=ferrari308] [bravo medio scarso] [--ko] · 'bravo', 'medio', 'scarso'. Dice posizione, distacco, urti e quante auto del traffico si incontrano."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 4;AUTO=next((a[5:] for a in sys.argv if a.startswith('auto=')),'deltahf')
SIM='''([tipo,AUTO,ko])=>{const P=__pc,S=P.S,M=P.M,[rit,trema,curva,erra]={bravo:[2,.03,6,.05],medio:[4,.05,5.4,.12],scarso:[6,.08,4.6,.22]}[tipo];
 for(const v of[...P.VEH])if(v!==P.PL.car&&v.kind!=='traffic')v.x=-300;S.flags.garaKo=ko;P.go('w2');M.f=1;S.heat=0;const a=P.newVeh('parked',AUTO,'#b91c1c',118.4,101.5,0);P.enter(a);a.vf=0;P.step(3,.03);if(!M.G)return 'non parte '+M.f;
 const K=P.GARA.K,coda=[],dove=[],ord=[];const morti0=S.civ;let n=0,urti=0,tr=0,sbT=0,vol=0,ult=0,distacco=0,G=M.G,scie=0,sc0=0,salto=0,acqua=0,sba=G.riv.filter(v=>v.sbaglia).length;
 while(M.G&&n++<9000){if(S.ph==='dead'){acqua=[Math.round(a.x),Math.round(a.z),S.busted?'arrestato':S.wasted?'a terra o in acqua':'?',a.volo?a.volo.kmh:0].join(' ');break}const s=G.s,vf=Math.max(3,a.vf),q=K.dove(s+1.8+vf*.2),r=K.dove(s);if(sbT>0)sbT-=1/30;else if(r.resto<10&&r.resto>9&&Math.random()<erra)sbT=.4;
  let d=((Math.atan2(-(q.x-a.x),-(q.z-a.z))-a.ang+9.4248)%6.2832+6.2832)%6.2832-3.1416;ult+=(Math.random()-.5)*trema;ult*=.96;d+=ult;const v=r.i<K.P.length-2&&r.resto<a.vf*1.1?curva+r.resto*.62:99;coda.push([d,sbT>0?99:v]);const[dd,vv]=coda.length>rit?coda.shift():[0,99];
  P.keys.L=dd>.07;P.keys.R=dd<-.07;P.keys.U=a.vf<vv;P.keys.D=a.vf>vv+1.5;S.hp=100;const p=a.vf,hp=a.hp;P.step(1,1/30);if(a.hp<hp-.5||p-a.vf>4&&!a.volo){urti++;dove.push(Math.round(a.x)+','+Math.round(a.z))}if(a.volo&&!salto)salto=a.volo.kmh;
  if(a.scia>0&&!sc0)scie++;sc0=a.scia>0;for(const o of P.VEH)if(o.kind==='traffic'&&Math.hypot(o.x-a.x,o.z-a.z)<3)tr++;vol=Math.max(vol,P.VEH.filter(o=>o.kind==='police').length);distacco=Math.round(G.s-Math.max(...G.riv.map(v=>v.sp)));if(n%150===0)ord.push(G.ord+':'+distacco)}
 for(const k of 'LRUD')P.keys[k]=false;return {morti:S.civ-morti0,passanti:P.PEDS.filter(p=>p.team==="civ").length,pos:acqua?9:G.arr.length+1,distacco,tempo:Math.round(G.t),urti,danno:Math.round(a.hp/a.s.hp*100)+'%',scie,salto,acqua,volanti:vol,traffico:Math.round(tr/3)/10,sba,ord:ord.join(' '),dove:dove.slice(0,10).join(' ')}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);e=[]
    for tipo in ([a for a in sys.argv if a in('bravo','medio','scarso')] or ['bravo','medio','scarso']):
        for ko in ([0,2,4] if '--ko' in sys.argv else [0]):
            R=[]
            for _ in range(N):
                pg=b.new_page(viewport={"width":640,"height":360});pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
                pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(700);pg.fill("#codice","freghete");pg.click("#codOk");pg.click("#prove .it:has-text('Atto IV · La gara')");pg.wait_for_function("__pc.S&&__pc.S.ph==='w2'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(300)
                r=pg.evaluate(SIM,[tipo,AUTO,ko]);R.append(r);pg.close()
            ok=[r for r in R if isinstance(r,dict)];print(tipo,'ko',ko,'· vinte',sum(r['pos']==1 for r in ok),'su',len(R));[print('   ',r) for r in R]
    print('errori:',e[:3]);b.close()
