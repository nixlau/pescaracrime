"""Agenti a piedi: scendono, rincorrono, girano gli angoli, arrestano, risalgono in volante se scappi in auto."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1000,"height":600});e=[];pg.on("pageerror",lambda x:e.append(str(x)))
    pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=60000);pg.wait_for_timeout(1500);pg.click("#bNew");pg.wait_for_timeout(2500);pg.evaluate("document.querySelector('#card').click()")
    for i in range(50):
        if pg.evaluate("__pc.S&&__pc.S.ph")=='m1':break
        pg.keyboard.press("Enter");pg.wait_for_timeout(120)
    print(pg.evaluate("""(()=>{const P=__pc,out=[];for(const k in P.M)delete P.M[k];P.go('libero');for(const[x,z]of [[94.5,98.5],[88.5,91.5],[70.5,126.5],[106.5,72.5],[45.5,190.5]]){P.VEH.filter(v=>v.kind==='police').forEach(v=>v.x+=400);P.PEDS.filter(p=>p.team==='cop').forEach(p=>p.x+=400);P.PL.car=null;const s=P.freeSpot(x,z);P.PL.x=s[0];P.PL.z=s[1];P.S.heat=1;P.S.busted=0;P.S.ph='libero';let sc=null,ar=null,mx=0,t=0;for(let i=0;i<900;i++){P.S.hp=100;P.S.heat=Math.max(P.S.heat,1);P.step(1,.05);t+=.05;const c=P.PEDS.filter(p=>p.team==='cop'&&!p.dead&&Math.abs(p.x-P.PL.x)<40);mx=Math.max(mx,c.length);if(sc===null&&c.length)sc=t;if(P.S.busted){ar=t;break}}out.push({dove:P.quartiere(s[0],s[1]),scendono:sc&&+sc.toFixed(1),agenti:mx,arresto:ar&&+ar.toFixed(1)})}return JSON.stringify(out)})()"""))
    pg.wait_for_timeout(5000)
    print(pg.evaluate("""(()=>{const P=__pc;P.S.ph='libero';P.S.hp=100;P.PEDS.filter(p=>p.team==='cop').forEach(p=>p.x+=400);P.VEH.filter(v=>v.kind==='police').forEach(v=>v.x+=400);P.PL.car=null;P.PL.x=94.5;P.PL.z=98.5;P.S.heat=1;let i=0;for(;i<900;i++){P.S.hp=100;P.S.heat=1.2;P.step(1);if(P.PEDS.filter(p=>p.team==='cop'&&p.squad).length>=2)break}
      const v=P.VEH.find(v=>v.kind==='parked'&&v.id==='fiat127')||P.VEH.find(v=>v.kind==='parked');v.x=93.5;v.z=99.5;v.ang=-1.57;P.PL.x=v.x;P.PL.z=v.z;P.enter(v);v.x+=9;const n0=P.PEDS.filter(p=>p.team==='cop'&&!p.dead).length;let t=0;for(let k=0;k<240;k++){P.S.hp=100;P.S.heat=1.2;v.hp=v.s.hp;P.step(1);t+=.05;if(!P.PEDS.some(p=>p.squad&&!p.dead))break}return 'a piedi '+n0+', risaliti in '+t.toFixed(1)+' s, rimasti a piedi '+P.PEDS.filter(p=>p.squad&&!p.dead).length})()"""))
    print(e);b.close()
