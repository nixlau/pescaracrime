"""Sette e mezzo: come gioca il banco. Con 7 non tira mai se non hai dichiarato 7 e mezzo; quante volte vince contro un giocatore prudente."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":640,"height":360});e=[];pg.on("pageerror",lambda x:e.append(str(x)[:300]))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000)
    print(pg.evaluate("""()=>{const P=__pc,T={},E={};let err=0,vb=0,vg=0,sb=0,n=4000,mx=0;for(let i=0;i<n;i++){const d=P.mazzo(),me=[d.pop()],tn=[d.pop()];while(P.smVal(me)<5)me.push(d.pop());const pv=P.smVal(me);if(pv>7.5){vb++;continue}const di=pv===7.5;
      for(;;){const v=P.smVal(tn);if(v>7.5)break;const t0=performance.now(),q=P.bancoTira(tn,me,di);mx=Math.max(mx,performance.now()-t0);if(!di){(T[v]=T[v]||[0,0])[q?1:0]++;if(q&&v>=7)err++}if(!q)break;tn.push(d.pop())}
      const tv=P.smVal(tn);if(tv>7.5){sb++;vg++}else if(pv>tv)vg++;else vb++}
      return JSON.stringify({erroriCon7:err,vinceBanco:(vb/n*100).toFixed(1)+'%',vinceGiocatore:(vg/n*100).toFixed(1)+'%',sballaBanco:(sb/n*100).toFixed(1)+'%',msMax:+mx.toFixed(1),tiraA:Object.fromEntries(Object.keys(T).map(Number).sort((a,b)=>a-b).map(k=>['v'+k,Math.round(T[k][1]/(T[k][0]+T[k][1])*100)+'%']))})}"""))
    s=lambda *c:[{'s':x[0],'v':x[1]} for x in c]
    for n,l,t,d in[('7 contro 6 in vista',s(('coppe',7)),s(('spade',1),('coppe',6)),False),('7 contro 5 in vista',s(('coppe',7)),s(('spade',1),('coppe',5)),False),('6 e mezzo contro niente in vista',s(('coppe',6),('spade',9)),s(('spade',5)),False),('6 contro 6 in vista',s(('coppe',6)),s(('spade',1),('spade',6)),False),('4 contro niente in vista',s(('coppe',4)),s(('spade',5)),False),('7 contro sette e mezzo dichiarato',s(('coppe',7)),s(('spade',7),('coppe',9)),True)]:
        print(n,'→','tira' if pg.evaluate("([l,t,d])=>__pc.bancoTira(l,t,d)",[l,t,d]) else 'sta')
    print(e);b.close()
