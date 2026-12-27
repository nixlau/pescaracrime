"""Carminuccio negli Atti I e IV, poi la corsa dei calessi guidata fino in fondo (con quanta fatica: argomento 0..1)."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
BRAVO=float(sys.argv[1]) if len(sys.argv)>1 else 1
GUIDA="""(n,br)=>0"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(t):
        pg=b.new_page(viewport={"width":860,"height":420});pg.err=[];pg.on("pageerror",lambda x:pg.err.append(str(x)[:400]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1000);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("t=>[...document.querySelectorAll('#prove .it')].find(e=>e.textContent.includes(t)).click()",t);pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(300);return pg
    def dial(pg,sc=()):
        sc=list(sc);out=[];v=0
        for _ in range(120):
            d=pg.evaluate("(()=>{const D=__pc.DLG;return D?[D.kind,document.querySelector('#dlg').innerText.replace(/\\n+/g,' | ')]:null})()")
            if not d:
                v+=1
                if v>4 or pg.evaluate("!!__pc.FUGA||!document.querySelector('#card').hidden"):break
                pg.wait_for_timeout(200);continue
            v=0
            if d[0]=='choose':
                i=sc.pop(0) if sc else 0;out.append('? '+d[1][:190]+' -> '+str(i))
                for _ in range(i):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(50)
                pg.wait_for_timeout(120);pg.keyboard.press("Enter");pg.wait_for_timeout(150)
            else:out.append(d[1][:130]);pg.keyboard.press("Enter");pg.wait_for_timeout(100)
        return out
    VAI="(()=>{const P=__pc,[x,z]=P.carmDove();P.PL.car=null;P.PL.x=x;P.PL.z=z+1.2;for(const v of [...P.VEH])if(Math.hypot(v.x-x,v.z-z)<4)v.x-=300;P.S.festa=false;P.step(3,.05);P.PL.x=P.CARM.x;P.PL.z=P.CARM.z+1;P.step(25,.05);return [P.CARM&&[+P.CARM.x.toFixed(1),+P.CARM.z.toFixed(1)],document.querySelector('#hint').innerText]})()"
    pg=apri('10 milioni');pg.evaluate("__pc.impegno('a2');__pc.S.festa=false");print('Atto I:',pg.evaluate(VAI));pg.wait_for_timeout(400);pg.screenshot(path="/tmp/ca0.png");pg.keyboard.press("e");pg.wait_for_timeout(300);[print('  ',x) for x in dial(pg,[0])];print('  ',pg.evaluate("[__pc.S.flags.calesse1,__pc.S.flags.calRiso]"),pg.err);pg.close()
    pg=apri('corsa dei calessi');print('Atto IV:',pg.evaluate(VAI));pg.wait_for_timeout(400);pg.screenshot(path="/tmp/ca1.png");pg.evaluate("(()=>{const P=__pc;P.PL.x=22;P.PL.z=167;P.step(5)})()");pg.wait_for_timeout(500);pg.screenshot(path="/tmp/ca2.png");print('cavallo sul balcone:',pg.evaluate("!!__pc.CAVG&&__pc.CAVG.g.visible"));pg.evaluate(VAI);pg.keyboard.press("e");pg.wait_for_timeout(300);[print('  ',x) for x in dial(pg,[1])]
    pg.wait_for_function("!!__pc.FUGA",timeout=60000)
    r=pg.evaluate("""br=>{const F=__pc.FUGA,m=F.ME,O=[];let i=0;while(F.info().over===0&&i++<9000){let best=0,bs=-1e9;for(const u of[-3.6,-1.9,0,1.9,4]){let sc=-Math.abs(u-m.u)*2;for(const c of F.CARS){if(c.op)continue;const d=c.s-m.s;if(d>-4&&d<26&&Math.abs(c.u-u)<2)sc-=60-d}if(sc>bs){bs=sc;best=u}}const e=best-m.u;__pc.joy.on=true;__pc.joy.x=Math.max(-1,Math.min(1,e*.5+m.psi*5));__pc.joy.m=1;__pc.keys.U=true;const h=F.info().heat;__pc.keys.RUN=br>.5?h<.9&&(window.SP=h<.05?true:h>.85?false:window.SP):false;F.step(1/60);if(i%700===0)O.push([Math.round(m.s),...F.CARS.filter(c=>c.kind==='riv').map(c=>Math.round(c.s))])}__pc.joy.on=false;__pc.keys.U=__pc.keys.RUN=false;return [O.slice(0,12),i/60,F.info()]}""",BRAVO);print('corsa:',r[0],'secondi',round(r[1]),r[2])
    pg.wait_for_function("!__pc.FUGA&&__pc.DLG",timeout=60000);print([x for x in dial(pg)]);print('dopo:',pg.evaluate("[__pc.S.ph,__pc.S.next,__pc.S.lire,__pc.S.flags.calCorse,__pc.S.flags.calVinte||0,Math.round(__pc.PL.x),Math.round(__pc.PL.z)]"),pg.evaluate("[...document.querySelectorAll('#fgS small')].map(e=>e.textContent).join()"),pg.err);b.close()
