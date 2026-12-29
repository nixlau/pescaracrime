"""L'evasione da San Donato (Atto V, x0 e x0b): un giocatore attento e uno che non guarda i fuochi, poi la fuga e la scelta su Cesidio.
python3 test/t_evasione.py [attento|sbadato|fuga|tutto] [volte]"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
Q=sys.argv[1] if len(sys.argv)>1 else 'tutto';N=int(sys.argv[2]) if len(sys.argv)>2 else 4
AIUTO="""window.E5={st(){const P=__pc,S=P.S,M=P.M;return JSON.stringify({ph:S.ph,f:M.f,p:S.flags.x0p,su:M.su,ko:S.flags.koX0||0,cella:S.flags.cella,obj:P.OBJ&&P.OBJ.txt,x:+(P.PL.car||P.PL).x.toFixed(1),z:+(P.PL.car||P.PL).z.toFixed(1),heat:+S.heat.toFixed(1),day:S.day,ora:Math.round(S.clock)})},
 /* gioca da solo: attento = si muove e sega solo coi fuochi; aiuta = torna a prendere Cesidio */
 gioca(attento,aiuta,max){const P=__pc,S=P.S,M=P.M,PL=P.PL,dt=.05,V=[[6.5,209.6],[6.5,212.4],[11,212.45],[14.5,212.5]],W=[[11.5,214.5],[9.6,215],[6.8,216.5]];let i=0,j=0,t=0;const va=q=>{const a=q[0]-PL.x,b=q[1]-PL.z,d=Math.hypot(a,b),v=PL.heavy?2.5:4.4;if(d<.12)return true;const nx=PL.x+a/d*Math.min(d,v*dt),nz=PL.z+b/d*Math.min(d,v*dt);if(P.walkable(Math.floor(nx),Math.floor(nz))){PL.x=nx;PL.z=nz}else return 'muro '+nx.toFixed(1)+','+nz.toFixed(1);return false};
  const f0=M.f;if(f0===3)i=9;while(t<max&&S.ph==='x0'){t+=dt;const ok=!attento||M.su;let fuoco=false;if(M.f===1){va([6.5,207.7]);fuoco=ok}else if(M.f===2){if(i<V.length){if(ok){const r=va(V[i]);if(r===true)i++;else if(r)return r+' v'+i}}else fuoco=attento?ok:true}else if(M.f===3){if(!M.cad){if(ok)va([14.5,214.5])}else if(aiuta&&!M.con){P.press.push('ENTER')}else if(j<W.length){if(ok){const r=va(W[j]);if(r===true)j++;else if(r)return r+' w'+j}}else P.press.push('ENTER')}
   P.KEYS.FIRE=fuoco;P.step(1,dt);P.press.length=0}P.KEYS.FIRE=false;return 'fine '+t.toFixed(0)+' s · '+S.ph+' f'+M.f+' con '+M.con}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(k):
        pg=b.new_page(viewport={"width":860,"height":420});pg.err=[];pg.on("pageerror",lambda x:pg.err.append(str(x)[:400]));pg.on("console",lambda m:m.type=='error' and 'ERR_' not in m.text and pg.err.append(m.text[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(900);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("t=>[...document.querySelectorAll('#prove .it')].find(e=>e.textContent.includes('Atto V ·')&&e.textContent.includes(t)).click()",k);pg.wait_for_function("__pc.S&&document.querySelector('#card').hidden&&__pc.S.atto===5",timeout=90000);pg.evaluate(AIUTO);pg.wait_for_timeout(300);return pg
    def dial(pg,scelte=(),n=60):
        out=[];scelte=list(scelte);fermo=0
        for _ in range(n):
            d=pg.evaluate("(()=>{const D=__pc.DLG;if(!D)return null;return {k:D.kind,t:document.querySelector('#dlg').innerText.replace(/\\n+/g,' | ')}})()")
            if not d:
                fermo+=1
                if fermo>5:break
                pg.wait_for_timeout(250);continue
            fermo=0;i=scelte.pop(0) if d['k']=='choose' and scelte else 0;out.append(('?' if d['k']=='choose' else '')+d['t'][:120])
            for _ in range(i):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(60)
            pg.wait_for_timeout(120);pg.keyboard.press("Enter");pg.wait_for_timeout(160)
        return out
    st=lambda pg:pg.evaluate("E5.st()")
    if Q in('attento','sbadato','tutto'):
        for att in([True,False] if Q=='tutto' else [Q=='attento']):
            for n in range(N):
                pg=apri('evasione');d=dial(pg);n==0 and att and print(d);aiuta=n%2==0;g=0
                while g<9:
                    r=pg.evaluate("([a,c])=>E5.gioca(a,c,200)",[att,aiuta]);g+=1
                    if 'muro' in r:print(r);break
                    pg.wait_for_timeout(300)
                    if pg.evaluate("__pc.S.ph==='x0b'||!!__pc.S.flags.cella"):break
                    pg.wait_for_timeout(1900);x=dial(pg);print('   preso:',x[:1])
                pg.wait_for_timeout(900);print('attento' if att else 'sbadato','aiuta' if aiuta else 'va da solo',r,'| tentativi',g,st(pg),pg.err);pg.close()
    if Q in('fuga','tutto'):
        for con,sc in(('con',1),('con',0),('solo',0)):
            pg=apri('Fuori dal muro');pg.evaluate("c=>{__pc.S.flags.cella=c}",con);pg.wait_for_timeout(400);print(st(pg))
            pg.evaluate("(()=>{const P=__pc,v=P.VEH.find(v=>v.mine&&v.kind==='parked');P.PL.x=v.x;P.PL.z=v.z+1;P.enter(v);P.step(60,.05)})()");print('in macchina',st(pg),pg.evaluate("__pc.VEH.filter(v=>v.kind==='police').length"),'volanti')
            pg.evaluate("(()=>{const P=__pc,c=P.PL.car;P.S.heat=0;for(const v of[...P.VEH])if(v.kind==='police')v.x=-300;c.x=110.6;c.z=229.4;c.vf=c.vl=0;P.step(3,.05)})()");d=dial(pg,[sc]);print(d);pg.wait_for_function("__pc.S.ph==='x1'",timeout=30000);print(st(pg),pg.err);pg.close()
    b.close()
