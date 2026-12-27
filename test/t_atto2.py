"""Atto II, prima parte, dall'inizio alla fine, poi il Baretto: dritta, alibi, giro con Natasha."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(voce):
        pg=b.new_page(viewport={"width":1100,"height":620});pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:300]))
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1200)
        pg.fill("#codice","freghete");pg.click("#codOk");pg.click(f"#prove .it:has-text('{voce}')");pg.wait_for_function("__pc.S&&document.querySelector('#title').hidden",timeout=60000);pg.wait_for_timeout(1500);return pg
    def dial(pg,scelte=None,n=60):
        t=[]
        for _ in range(n):
            pg.evaluate("__pc.step(2)");pg.wait_for_timeout(60)
            d=pg.evaluate("(()=>{const D=__pc.DLG;return D&&[D.kind,D.kind==='say'?D.lines[D.i]:D.opts.join('|')]})()")
            if not d:
                if t:
                    pg.wait_for_timeout(250)
                    if not pg.evaluate("!!__pc.DLG"):break
                continue
            t.append(d[1])
            if d[0]=='choose' and scelte:
                for _ in range(scelte.pop(0)):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(50)
            pg.keyboard.press("Enter");pg.wait_for_timeout(90)
        return t
    st=lambda pg:pg.evaluate("JSON.stringify({ph:__pc.S.ph,obj:__pc.OBJ.txt,lire:__pc.S.lire,car:__pc.PL.car&&__pc.PL.car.id,heat:+__pc.S.heat.toFixed(1)})")
    vai=lambda pg,x,z:pg.evaluate(f"(()=>{{const P=__pc,v=P.PL.car,o=v||P.PL;o.x={x};o.z={z};if(v)v.vf=v.vl=0;P.S.hp=100}})()")
    pg=apri('Atto II · Inizio')
    pg.evaluate("(()=>{const s=__pc.M.sar;__pc.PL.x=s.x-1;__pc.PL.z=s.z})()");print(len(dial(pg)),"battute col Saraceno",st(pg))
    pg.wait_for_timeout(400);print("dopo il Saraceno:",pg.evaluate("[__pc.S.ph,__pc.S.next].join(' ')"));pg.evaluate("__pc.IMP.n1.go()")
    pg.evaluate("(()=>{const s=__pc.M.get;__pc.PL.x=s.x-1;__pc.PL.z=s.z})()");pg.evaluate("__pc.step(2)");pg.wait_for_timeout(900);pg.screenshot(path="out/a2_gettone.png");print(len(dial(pg)),"con Gettone",st(pg))
    pg.evaluate("__pc.enter(__pc.M.ves)");pg.evaluate("__pc.step(3)")
    # in Vespa davvero: dal marciapiede alla fine della corte, guidando dritto a sud
    vai(pg,19.6,161.2);pg.evaluate("(()=>{const P=__pc,v=P.PL.car;v.ang=Math.PI;P.joy.on=true;P.joy.x=0;P.joy.y=.6;P.joy.m=.6;for(let i=0;i<200&&v.z<165.6;i++)P.step(1);P.joy.on=false;P.joy.m=0})()")
    print("la Vespa entra nella corte fino a z",pg.evaluate("__pc.PL.car.z.toFixed(1)"),"| una 131 ci entra:",pg.evaluate("__pc.fits('fiat131',21.5,163,0)"))
    pg.evaluate("__pc.PL.car.vf=0;__pc.step(40)");pg.wait_for_timeout(700);pg.screenshot(path="out/a2_cesto.png");pg.evaluate("__pc.step(70)");print(st(pg))
    vai(pg,95.5,229.5);pg.evaluate("__pc.step(200)");print("col calore:",st(pg));pg.evaluate("__pc.S.heat=0;__pc.VEH.filter(v=>v.kind==='police').forEach(v=>v.x=-99)");vai(pg,"__pc.PLACES.stadio.x+.5","__pc.PLACES.stadio.z+.5");print(len(dial(pg)),"consegna",st(pg))
    vai(pg,21.5,159);pg.evaluate("__pc.step(3)");pg.wait_for_timeout(700);pg.screenshot(path="out/a2_fila.png");pg.evaluate("__pc.S.heat=0")
    print(len(dial(pg)),"la fila");pg.wait_for_function("__pc.S.ph==='libero'&&__pc.S.next==='n4'",timeout=60000);pg.evaluate("__pc.IMP.n4.go()");pg.wait_for_function("__pc.S.ph==='n4'",timeout=60000);pg.wait_for_timeout(1500);print(st(pg),pg.inner_text("#date"))
    pg.evaluate("__pc.enter(__pc.M.aut);__pc.step(5)");vai(pg,"__pc.CAB.x","__pc.CAB.z+2.2");pg.evaluate("__pc.step(20)");pg.wait_for_timeout(800);pg.screenshot(path="out/a2_cabina.png");pg.evaluate("__pc.PL.car.vf=0;__pc.step(110)");print("telefonata:",pg.evaluate("__pc.S.flags.telefonata"),st(pg))
    vai(pg,"__pc.PLACES.ospedale.x+.5","__pc.PLACES.ospedale.z-1");print(dial(pg)[-1:],st(pg),"scheda finale:",not pg.evaluate("document.querySelector('#end').hidden"),pg.e);pg.close()
    pg=apri('Atto II · Cinque');pg.evaluate("__pc.enter(__pc.M.aut);__pc.step(3);__pc.M.t=.2;__pc.step(10)");pg.wait_for_timeout(2500);dial(pg);pg.wait_for_timeout(300);print("tempo scaduto, si riprova:",st(pg),pg.e);pg.close()
    pg=apri('Il Baretto');pg.evaluate("(()=>{const q=__pc.PLACES.baretto;__pc.PL.x=q.x+1.2;__pc.PL.z=q.z+1.7;__pc.step(4)})()");pg.wait_for_timeout(900);pg.screenshot(path="out/baretto.png")
    def bar(s):
        pg.evaluate("(()=>{const P=__pc,q=P.PLACES.baretto;P.PL.x=q.x+1.4;P.PL.z=q.z+1.5;P.step(30);P.PEDS.filter(p=>p.team==='cop').forEach(p=>p.remove=true);P.VEH.filter(v=>v.kind==='police'||v.patrol).forEach(v=>{v.x=3;v.z=3});P.step(1)})()");pg.keyboard.press("z" if "Z:" in pg.inner_text("#hint") else "e");return dial(pg,s)
    print("dritta:",bar([0])[-2:],pg.evaluate("JSON.stringify([__pc.S.dritta,__pc.OBJ.txt])"))
    pg.evaluate("(()=>{const q=__pc.PLACES.trabocco;__pc.PL.x=q.x+.5;__pc.PL.z=q.z+.5;__pc.step(3);const o=__pc.OBJ;__pc.PL.x=o.x;__pc.PL.z=o.z;__pc.step(6)})()");print("busta presa:",pg.evaluate("JSON.stringify([__pc.S.dritta,__pc.S.lire])"))
    pg.evaluate("__pc.S.heat=2;__pc.VEH.filter(v=>v.kind==='police').forEach(v=>v.x=-99)");pg.evaluate("__pc.PLACES&&1");print("alibi:",bar([2])[-1:],st(pg))
    print("giro:",bar([2])[-1:],pg.evaluate("!!__pc.GIRO"))
    pg.evaluate("__pc.enter(__pc.GIRO.v);__pc.step(3)");vai(pg,"__pc.PLACES.albatro.x+.5","__pc.PLACES.albatro.z+1");pg.evaluate("__pc.step(3)");print(st(pg));vai(pg,"__pc.PLACES.baretto.x+4","__pc.PLACES.baretto.z+1");print(dial(pg)[-1:],pg.evaluate("__pc.S.flags.natasha"),pg.e)
    pg.evaluate("(()=>{const P=__pc;P.PL.car&&(P.PL.car.vf=0);const o=P.PL.car||P.PL;o.x=83.5+4.5;o.z=94;P.step(2)})()");pg.wait_for_timeout(1500);pg.screenshot(path="out/palme.png");b.close()
