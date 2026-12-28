"""Atto V dall'inizio alla fine, guidato per salti. python3 test/t_atto5.py [x1 x2 x3 xr xp xm]"""
import sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
Q=sys.argv[1:] or ['x1','x2','x3','xr','xp','xm']
NOMI={'x1':'La cabina','x2':'Codice rosso','x3':'ultimo semaforo','xr':'Re della Costa','xp':'Patto di Sangue','xm':'Fuga dal Molo'}
AIUTO="""window.T5={st(){const P=__pc,S=P.S;return JSON.stringify({ph:S.ph,next:S.next,obj:P.OBJ&&P.OBJ.txt,heat:+S.heat.toFixed(1),hp:Math.round(S.hp),f:P.M.f,giorno:S.day,ora:Math.round(S.clock),x:+(P.PL.car||P.PL).x.toFixed(1),z:+(P.PL.car||P.PL).z.toFixed(1)})},a(x,z){const P=__pc,c=P.PL.car;if(c){c.x=x;c.z=z;c.vf=c.vl=0}else{P.PL.x=x;P.PL.z=z}P.S.hp=100;P.step(2,.05)},obj(){const O=__pc.OBJ;this.a(O.x,O.z)},E(){__pc.press.push('ENTER');__pc.press.push('OK');__pc.step(1,.05)}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(k):
        pg=b.new_page(viewport={"width":860,"height":420});pg.err=[];pg.on("pageerror",lambda x:pg.err.append(str(x)[:400]));pg.on("console",lambda m:m.type=='error' and 'ERR_' not in m.text and pg.err.append(m.text[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(900);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("t=>[...document.querySelectorAll('#prove .it')].find(e=>e.textContent.includes('Atto V')&&e.textContent.includes(t)).click()",NOMI[k]);pg.wait_for_function("__pc.S&&document.querySelector('#card').hidden&&__pc.S.atto===5",timeout=90000);pg.evaluate(AIUTO);pg.wait_for_timeout(300);return pg
    def dial(pg,scelte=(),n=140):
        out=[];scelte=list(scelte);fermo=0
        for _ in range(n):
            d=pg.evaluate("(()=>{const D=__pc.DLG;if(!D)return null;return {k:D.kind,t:document.querySelector('#dlg').innerText.replace(/\\n+/g,' | ')}})()")
            if not d:
                fermo+=1
                if fermo>6:break
                pg.wait_for_timeout(250);continue
            fermo=0
            if d['k']=='choose':
                i=scelte.pop(0) if scelte else 0;out.append('?'+d['t'][:220]+' -> '+str(i))
                for _ in range(i):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(60)
                pg.wait_for_timeout(120);pg.keyboard.press("Enter");pg.wait_for_timeout(200)
            else:out.append(d['t'][:70]);pg.keyboard.press("Enter");pg.wait_for_timeout(110)
        return out
    J=lambda pg,s:pg.evaluate("(()=>{const P=__pc,S=P.S,M=P.M,PL=P.PL;"+s+"})()")
    foto=lambda pg,n:(pg.wait_for_timeout(700),pg.screenshot(path=f"/tmp/x_{n}.png"))
    fine=lambda pg:(pg.wait_for_function("!document.querySelector('#end').hidden",timeout=60000),foto(pg,'fine_'+k),print('FINE:',pg.inner_text('#end').replace('\n',' | ')[:520]))
    for k in Q:
        t0=time.time();pg=apri(k);print('==',k,J(pg,"return T5.st()"))
        if k=='x1':
            foto(pg,'x1');J(pg,"T5.obj();P.PL.z-=1.1;P.step(2,.05);T5.E()");pg.wait_for_timeout(300);print(dial(pg)[:3]);pg.wait_for_function("__pc.S.ph==='x2'",timeout=30000);print(J(pg,"return T5.st()"))
        if k=='x2':
            foto(pg,'x2a');J(pg,"const v=P.VEH.find(v=>v.mission||v.mine);P.enter(v);P.step(3,.05)")
            for i in range(3):J(pg,"T5.obj()" if i==2 else "const O=P.OBJ;T5.a(O.x,O.z+9);P.step(12,.05)");foto(pg,'x2'+'bcd'[i]);print(i,J(pg,"return T5.st()"))
            J(pg,"T5.a(103.6,146);P.step(6,.05)");print('di là',J(pg,"return T5.st()"));J(pg,"S.heat=0;for(const v of[...P.VEH])if(v.kind==='police')v.x=-300;if(PL.car)P.exit&&P.exit();T5.obj();P.step(4,.05)");J(pg,"if(PL.car){PL.car.vf=0;P.press.push('ENTER');P.step(2,.05)}T5.obj();P.step(3,.05)");print(dial(pg)[:4]);pg.wait_for_function("__pc.S.ph==='x3'",timeout=30000);print(J(pg,"return T5.st()"))
        if k=='x3':
            foto(pg,'x3a');J(pg,"T5.obj();P.step(60,.05)");foto(pg,'x3b');print(dial(pg,[2]));print(J(pg,"return T5.st()"),J(pg,"return S.flags.strada"))
        if k=='xr':
            J(pg,"T5.obj();P.step(3,.05)");print(dial(pg)[:4]);
            for i in range(3):
                J(pg,"for(let i=0;i<260&&M.f===2;i++){S.hp=100;P.step(1,.05)}");J(pg,"for(let i=0;i<50;i++){S.hp=100;P.step(1,.05)}");foto(pg,'xr'+str(i));print(i,J(pg,"return T5.st()"),J(pg,"return M.nem.length+' '+M.ami.filter(a=>!a.dead).length"))
                J(pg,"for(let i=0;i<900&&M.f===3&&!M.t;i++){S.hp=100;for(const p of M.nem)if(!p.dead&&i%40===0)P.pedHurt(p,999,true,[0,1]);P.step(1,.05)}")
            print(dial(pg)[-2:]);fine(pg)
        if k=='xp':
            J(pg,"const v=P.VEH.find(v=>v.mission||v.mine);P.enter(v);for(let i=0;i<400;i++){S.hp=100;v.hp=v.s.hp;P.step(1,.05)}");foto(pg,'xp');print(J(pg,"return T5.st()"),J(pg,"return P.PIL.L.map(v=>v.id+Math.round(Math.hypot(v.x-PL.car.x,v.z-PL.car.z))).join(' ')"));J(pg,"T5.obj();P.press.push('ENTER');P.step(3,.05);T5.obj();P.step(3,.05)");print(dial(pg)[-2:]);fine(pg)
        if k=='xm':
            J(pg,"const v=P.VEH.find(v=>v.mission||v.mine);P.enter(v);T5.obj();P.step(4,.05)");foto(pg,'xma');print(J(pg,"return T5.st()"))
            for i,(z) in enumerate((30,56,86,114)):J(pg,f"T5.a(P.OBJ.x,{z});P.PL.car.vf=10;P.PL.car.ang=Math.PI;P.step(8,.05)");foto(pg,'xm'+str(i));print(J(pg,"return T5.st()"))
            J(pg,"T5.a(118,140);P.step(4,.05)");foto(pg,'xmf');print(J(pg,"return T5.st()"));J(pg,"PL.car.vf=0;P.press.push('ENTER');P.step(3,.05);T5.obj();P.step(3,.05)");print(dial(pg,[0])[-2:]);fine(pg)
            pg.click('#bEnd');pg.wait_for_timeout(700);print('dopo',J(pg,"return T5.st()"))
        print('  fine',k,round(time.time()-t0),'s errori:',pg.err);pg.close()
    b.close()
