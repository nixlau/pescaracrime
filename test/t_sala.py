"""Boom! Sala Giochi: le due macchine giocate da un robot, Cinzia dall'inizio alla fine, il cabriolet dopo 48 minuti (anche se intanto si è in missione). Fotogrammi in /tmp/s_*.png"""
from pathlib import Path
from playwright.sync_api import sync_playwright
FLIP="""(n)=>{const P=__pc,R=[];for(let q=0;q<n;q++){const g=P.mareMosso(0);let t=0,sc=0,prec=[0,0],lanci=0,maxF=0;while(!g.stato().fin&&t<900){const s=g.stato();if(s.corsia&&Math.abs(s.vy)<30){g.giu('A');for(let i=0;i<20+Math.random()*30;i++){g.passo(1/60);t+=1/60}g.su('A');lanci++}
  for(const[k,x0]of[['L',122],['R',272]]){const on=s.y>470&&s.y<516&&s.vy>-60&&(k==='L'?s.x>128&&s.x<197:s.x>=197&&s.x<268)&&Math.random()<.35;if(on)g.giu(k);else if(Math.random()<.2)g.su(k)}g.passo(1/60);t+=1/60;if(!isFinite(s.x)||s.x<-20||s.x>440||s.y<-20){R.push('FUORI '+s.x+' '+s.y);break}}R.push([g.punti,Math.round(t),lanci,g.stato().molt])}return JSON.stringify(R)}"""
BLOC="""(n)=>{const P=__pc,R=[];for(let q=0;q<n;q++){const g=P.abusivo(0);let k=0;while(!g.stato().fin&&k++<160){const s=g.stato();let best=null;for(let r=0;r<4;r++){let P0=s.cur.p;for(let i=0;i<r;i++)P0=P0.map(([a,b])=>[s.cur.n-1-b,a]);for(let x=-2;x<10;x++){if(!s.ok(P0,x,s.y))continue;let y=s.y;while(s.ok(P0,x,y+1))y++;const M=s.M.map(r=>r.map(Boolean));let bad=false;for(const[a,b]of P0){if(b+y<0){bad=true;continue}M[b+y][a+x]=true}if(bad)continue;let f=0,h=0,b=0;for(let r=0;r<18;r++)if(M[r].every(Boolean))f++;for(let c=0;c<10;c++){let t=false;for(let r=0;r<18;r++){if(M[r][c]){if(!t)h+=(18-r)**1.5;t=true}else if(t)b++}}const v=f*60-h*.5-b*22;if(!best||v>best[0])best=[v,r,x]}}
  if(!best)break;for(let i=0;i<best[1];i++)g.giu('U');for(let i=0;i<14&&g.stato().x!==best[2];i++)g.giu(g.stato().x>best[2]?'L':'R');g.giu('A');for(let i=0;i<30;i++)g.passo(1/60)}R.push([g.punti,g.stato().righe,g.stato().liv,k])}return JSON.stringify(R)}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);e=[]
    def apri(tel=False):
        c=b.new_context(viewport={"width":640 if tel else 860,"height":360 if tel else 420},has_touch=tel,is_mobile=tel);pg=c.new_page();pg.on("pageerror",lambda x:e.append(str(x)[:300]))
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#splash').click()");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(900);pg.fill("#codice","freghete");pg.evaluate("document.querySelector('#codOk').click()");pg.wait_for_timeout(200)
        pg.evaluate("[...document.querySelectorAll('#prove [data-i]')].find(e=>e.textContent.includes('Vizi')).click()");pg.wait_for_function("__pc.S&&__pc.S.ph==='libero'&&document.querySelector('#card').hidden",timeout=90000);pg.evaluate("(()=>{const P=__pc;P.S.clock=22*60;P.PL.x=123.4;P.PL.z=203.6;P.step(3,.03)})()");return pg
    def testo(pg):return pg.evaluate("__pc.DLG?document.querySelector('#dlg').innerText.replace(/\\n+/g,' | '):''")
    def scegli(pg,t):
        for _ in range(40):
            d=pg.evaluate("__pc.DLG&&__pc.DLG.kind")
            if d=='choose':break
            pg.keyboard.press("Enter") if d else pg.wait_for_timeout(150);pg.wait_for_timeout(120)
        o=pg.evaluate("__pc.DLG.opts");i=[n for n,x in enumerate(o) if t in x][0]
        for _ in range(i):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(60)
        pg.keyboard.press("Enter");pg.wait_for_timeout(350)
    pg=apri();print('flipper [punti, secondi, lanci, moltiplicatore]:',pg.evaluate(FLIP,8));print('case [punti, piani, velocità, pezzi]:',pg.evaluate(BLOC,3))
    pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/s_fuori.png");pg.evaluate("(()=>{const P=__pc;P.PL.x=122.6;P.PL.z=203.5;P.step(2,.03);P.press.push('ENTER');P.step(1,.03)})()");pg.wait_for_timeout(500);scegli(pg,'Mare Mosso');pg.keyboard.down(" ");pg.wait_for_timeout(700);pg.screenshot(path="/tmp/s_flip0.png");pg.keyboard.up(" ")
    for i in range(14):pg.wait_for_timeout(160);pg.keyboard.press("ArrowLeft" if i%2 else "ArrowRight")
    pg.screenshot(path="/tmp/s_flip.png");pg.keyboard.press("Escape");pg.wait_for_timeout(500);print('dopo la prima partita:',testo(pg)[:170])
    scegli(pg,'Offrirle da bere');scegli(pg,'Mi va');pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/s_casa.png");pg.wait_for_function("__pc.S.flags.cinzia===2&&document.querySelector('#card').hidden",timeout=30000)
    for _ in range(12):
        if not pg.evaluate("!!__pc.DLG"):pg.wait_for_timeout(250)
        if pg.evaluate("!!__pc.DLG"):pg.keyboard.press("Enter")
        pg.wait_for_timeout(120)
    pg.evaluate("__pc.PL.z=199")
    print('insieme:',pg.evaluate("[__pc.S.flags.cinzia,__pc.S.flags.cinT,__pc.S.clock,__pc.S.lire]"))
    pg.evaluate("(()=>{const P=__pc;P.S.clock+=40;P.step(30,.05)})()");print('dopo 40 minuti (deve restare 2):',pg.evaluate("__pc.S.flags.cinzia"))
    pg.evaluate("(()=>{const P=__pc;P.S.ph='n8';P.S.clock+=30})()");pg.wait_for_timeout(1500);print('in missione (deve restare 2):',pg.evaluate("__pc.S.flags.cinzia"));pg.evaluate("__pc.S.ph='libero'");e.clear()  # la fase finta non ha i suoi personaggi: gli errori di prima non contano
    pg.wait_for_function("__pc.INTRO",timeout=30000)
    for i in range(3):
        pg.wait_for_function(f"!__pc.INTRO||__pc.INTRO.i==={i}",timeout=30000);pg.evaluate("(()=>{const I=__pc.INTRO;if(I)I.t=I.shots[I.i].dur*.55})()");pg.wait_for_timeout(800);pg.screenshot(path=f"/tmp/s_cab{i}.png");pg.evaluate("__pc.INTRO&&(__pc.INTRO.t=99)")
    pg.wait_for_function("!__pc.INTRO",timeout=30000);print('finita:',pg.evaluate("[__pc.S.flags.cinzia,!!__pc.HDX.dbgCam]"));pg.context.close()
    pg=apri(True);pg.evaluate("(()=>{const P=__pc;P.PL.x=122.6;P.PL.z=203.5;P.step(2,.03);P.press.push('ENTER');P.step(1,.03)})()");pg.wait_for_timeout(500);scegli(pg,'Abusivo')
    for k in 'RRAULLALAURRRA':pg.evaluate(f"document.querySelector('#sala [data-k={k}]').dispatchEvent(new PointerEvent('pointerdown',{{bubbles:true,pointerId:1}}))");pg.evaluate("dispatchEvent(new PointerEvent('pointerup',{pointerId:1}))");pg.wait_for_timeout(90)
    pg.screenshot(path="/tmp/s_case.png");pg.evaluate("document.querySelector('#sala .x').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");pg.wait_for_timeout(400);print('telefono, uscito:',pg.evaluate("document.querySelector('#sala').hidden"))
    print('errori:',e);b.close()
