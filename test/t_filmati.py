"""I filmati visti davvero (senza #senzafilm): ognuno parte con la sua musica, arriva in fondo e la missione va avanti. Il portone di Milano con la barra spaziatrice, la partenza per Londra."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright
src="\n".join(p.read_text() for p in sorted(Path("src").glob("*.js")))
CH=sorted(set(re.findall(r"filmato\((FILM_[A-Z0-9]+|film[A-Z][A-Za-z]+\(\))(?:,('[A-Za-z]+'|false))?\)",src)))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);pg=b.new_page(viewport={"width":640,"height":360});e=[]
    pg.on("pageerror",lambda x:e.append(str(x)[:300]));pg.on("console",lambda m:m.type=="error" and e.append(m.text[:300]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri());pg.wait_for_timeout(400);pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1500)
    def salto(t):
        pg.evaluate("document.querySelector('#title').hidden=false");pg.fill("#codice","freghete");pg.evaluate("document.querySelector('#codOk').click()");pg.wait_for_timeout(200);pg.evaluate("v=>[...document.querySelectorAll('#prove [data-i]')].find(e=>e.textContent.includes(v)).click()",t);pg.wait_for_timeout(3500)
    def avanti(cond,giri=160):
        for _ in range(giri):
            if pg.evaluate(cond):return True
            pg.evaluate("(()=>{const P=__pc;if(P.INTRO)P.INTRO.t=99;})()")
            if pg.evaluate("!!__pc.DLG||!document.querySelector('#card').hidden"):pg.keyboard.press("Enter")
            pg.wait_for_timeout(180)
        return False
    ST="JSON.stringify([__pc.S.ph,__pc.S.next||null,__pc.M.f,!!__pc.M.t])"
    salto('· Milano');avanti("__pc.S.ph==='w5'&&__pc.M.f===1&&!__pc.INTRO&&!__pc.M.t&&!__pc.CARD")
    pg.evaluate("(()=>{const P=__pc;P.PL.x=16.5;P.PL.z=299;for(const r of P.M.ron)r.x=60})()");pg.wait_for_timeout(400);print('scritta:',pg.inner_text("#obj"));pg.keyboard.down(" ");ok=False
    for _ in range(200):
        pg.evaluate("for(const r of __pc.M.ron)r.x=60");pg.wait_for_timeout(300)
        if pg.evaluate("!!__pc.INTRO"):ok=True;break
    pg.keyboard.up(" ");print('portone aperto:',ok,'| dopo il filmato si va avanti:',avanti("__pc.M.f===2&&!__pc.M.t"),pg.evaluate(ST),e)
    # la partenza per Londra e i due taxi
    pg.evaluate("(()=>{const P=__pc;P.S.ph='libero';P.S.flags.viad88=true;P.impegno('w6',true);P.IMP.w6.go()})()");print('partenza per Londra:',avanti("__pc.S.ph==='w6'&&!__pc.INTRO&&!__pc.CARD&&!__pc.DLG&&!__pc.M.t"),pg.evaluate(ST),e)
    # tutti gli altri, con la musica che chiede il gioco
    for n,m in CH:
        r=pg.evaluate("""async([n,m])=>{const P=__pc,L=P[n.replace('()','').replace(/^film(.*)$/,(a,b)=>'FILM_'+b.toUpperCase())];if(!L)return 'non esposto';P.S.ph='wait';let fine=false;const q=P.filmato(L,m===''?undefined:m==='false'?false:m.slice(1,-1)).then(()=>fine=true);for(let i=0;i<400&&!fine;i++){if(P.INTRO)P.INTRO.t=99;await new Promise(r=>setTimeout(r,60))}return fine&&!P.INTRO?'ok':'APPESO'}""",[n,m]);print(f'{n:18} {m or "notte":14}',r,e);e.clear()
    b.close()
