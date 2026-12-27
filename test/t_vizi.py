"""Vita di città: bar e sbornia, la donna della stazione, Via Tavo, ricevitoria e amichevole, tre notti pulite."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":900,"height":500});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and e.append(m.text[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("[...document.querySelectorAll('#prove .it')].find(e=>/10 milioni/.test(e.textContent)).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000)
    pg.evaluate("__pc.S.atto=2;__pc.S.flags.atto2a=__pc.S.flags.atto2=true;__pc.S.clock=22*60;__pc.S.lire=10000000;__pc.PL.god=true")
    def va(x,z):
        pg.evaluate("([x,z])=>{const P=__pc;P.PL.x=x;P.PL.z=z;for(const v of [...P.VEH])if(Math.hypot(v.x-x,v.z-z)<6&&v!==P.PL.car)v.x=3,v.z=3;P.step(45,.04)}",[x,z])
    def entra():
        pg.evaluate("(()=>{const P=__pc;P.step(1,.03);P.press.push('ENTER');P.press.push('OK');P.step(1,.03)})()");pg.wait_for_timeout(120)
    def dial(sc=(),n=60):
        T=[];sc=list(sc);v=0
        for _ in range(n*4):
            d=pg.evaluate("(()=>{const D=__pc.DLG;return D?{k:D.kind,t:D.kind==='say'?D.lines[D.i]:D.q,o:D.opts}:null})()")
            if not d:
                v+=1
                if v>9:break
                pg.wait_for_timeout(110);continue
            v=0
            if d['k']=='choose':
                c=sc.pop(0) if sc else d['o'][-1];i=[k for k,o in enumerate(d['o']) if o.startswith(c)];i=i[0] if i else len(d['o'])-1;T.append(d['t'][:60]+' -> '+d['o'][i]);pg.evaluate("i=>{const P=__pc;for(let k=0;k<i;k++)P.press.push('D');P.press.push('OK')}",i)
            else:T.append(d['t'][:90]);pg.evaluate("__pc.press.push('OK')")
            pg.wait_for_timeout(80)
        return T
    V=lambda:pg.evaluate("JSON.stringify(Object.assign({lire:__pc.S.lire,ora:Math.round(__pc.S.clock),ph:__pc.S.ph,hp:Math.round(__pc.S.hp),g:__pc.S.day},__pc.S.vizi))")
    va(88.5,82.6);entra();print('BAR',dial(['Birra','Genziana','Centerba','Giro','Ascoltare','Uscire']),V());pg.wait_for_timeout(700);pg.screenshot(path="out/vz_bar.png");print('camera',pg.evaluate("document.querySelector('#c').style.transform"))
    va(88.5,82.6);entra();print('ANCORA',dial(['Centerba','Centerba','Centerba'])[-1:],V());pg.wait_for_function("__pc.step(2,.03),__pc.S.ph==='libero'&&document.querySelector('#card').hidden&&__pc.S.vizi.alc<2",timeout=30000);print('CROLLO',V())
    va(16.5,33.5);entra();print('BAR SPORT',dial(['Uscire']))
    pg.evaluate("__pc.S.clock=22*60");va(79,81);l=pg.evaluate("__pc.LUL&&[__pc.LUL.x,__pc.LUL.z]");print('LULU',l);va(l[0]+1,l[1]);entra();print(dial(['Andare']));pg.wait_for_timeout(5500);print(dial(),V())
    for k in ('Restare','Restare','Restare','Restare','Darle'):
        va(l[0]+1,l[1]);entra();print(dial([k])[-1:])
    pg.evaluate("__pc.S.clock=22*60");va(23,161);s=pg.evaluate("__pc.SVE&&[__pc.SVE.x,__pc.SVE.z]");print('SVELTO',s)
    for i in range(3):
        va(s[0]+.8,s[1]);entra();print(dial(['Accettare' if i<2 else 'Pagare'])[:1]);pg.wait_for_function("__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=20000);print(' ',V());
        if i==0:pg.wait_for_timeout(500);pg.screenshot(path="out/vz_su.png")
        pg.evaluate("__pc.step(300,.05)");print('  dopo',V())
    pg.screenshot(path="out/vz_giu.png")
    for i in range(3):pg.evaluate("__pc.S.day=(__pc.S.day||0)+1;__pc.S.clock=20*60+30;__pc.viziNotte()")
    print('TRE NOTTI',V())
    va(90.5,230.5);entra();print('RICEV',dial(['Compilare','Le metto','1','X','2','1','1','X','1','2','1','1','X','1','2','Scommettere','Vince il Pescara','L. 500.000','Uscire']),V())
    va(95.5,228.5);entra();print('STADIO',dial(['Un biglietto']),V())
    pg.evaluate("__pc.S.day++;__pc.S.clock=21*60;__pc.viziNotte()");va(90.5,230.5);entra();print('ESITI',dial(['Uscire']),V());print(e);b.close()
