"""Atto II, seconda parte: corte, dedica, pedinamento guidato da solo, il nome, la cassa e i ponti. Argomenti: n5 n6 n7 n8 n9 (niente = tutti)."""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
V={'n5':'Difendi il cortile','n6':'La dedica','n7':'Il ragioniere','n8':'Un nome','n9':'La cassa'};Q=sys.argv[1:] or list(V)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(k):
        pg=b.new_page(viewport={"width":916,"height":420});pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:400]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(2500);pg.fill("#codice","freghete");pg.click("#codOk");pg.click(f"#prove .it:has-text('{V[k]}')");pg.wait_for_function(f"__pc.S&&__pc.S.ph==='{k}'&&document.querySelector('#card').hidden",timeout=90000);pg.wait_for_timeout(600);return pg
    st=lambda pg:pg.evaluate("JSON.stringify({ph:__pc.S.ph,obj:__pc.OBJ.txt,lire:__pc.S.lire,heat:__pc.lvl(),hp:Math.round(__pc.S.hp),f:__pc.M.f})")
    def dial(pg,scelte=None,n=70):
        t=[]
        for _ in range(n):
            pg.evaluate("__pc.step(1)");pg.wait_for_timeout(70);d=pg.evaluate("(()=>{const D=__pc.DLG;return D&&[D.kind,D.kind==='say'?D.lines[D.i]:D.opts.join('|')]})()")
            if not d:
                if t:
                    pg.wait_for_timeout(300)
                    if not pg.evaluate("!!__pc.DLG"):break
                continue
            t.append(d[1])
            if d[0]=='choose' and scelte:
                for _ in range(scelte.pop(0)):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(50)
            pg.keyboard.press("Enter");pg.wait_for_timeout(80)
        return t
    foto=lambda pg,n:(pg.wait_for_timeout(1500),pg.screenshot(path=f"out/{n}.png"))
    # combatte da solo: mira al nemico più vicino in vista, altrimenti cammina verso di lui
    BOT="""(n)=>{const P=__pc,S=P.S;for(let i=0;i<n;i++){if(P.DLG||!P.M.nem)break;const L=P.M.nem.filter(p=>!p.dead);let b=null,bd=1e9;for(const p of L){const d=Math.hypot(p.x-P.PL.x,p.z-P.PL.z);if(d<bd){bd=d;b=p}}
      if(b){P.PL.ang=Math.atan2(-(b.x-P.PL.x),-(b.z-P.PL.z));if(bd<11)P.press.push('FIREP')}P.step(1,.05)}return P.M.nem?P.M.nem.filter(p=>!p.dead).length:-1}"""
    if 'n5' in Q:
        pg=apri('n5');print("N5",st(pg));foto(pg,'b5_0');pg.evaluate("(()=>{const s=__pc.M.sar;__pc.PL.x=s.x-1;__pc.PL.z=s.z})()");print(len(dial(pg)),"battute",st(pg))
        pg.evaluate("(()=>{const P=__pc;P.PL.x=21.5;P.PL.z=163})()")
        for k in range(12):
            r=pg.evaluate(BOT,60)
            if k==1:foto(pg,'b5_1')
            if r==0:break
        print("corte ripresa:",st(pg))
        for w in range(1,6):
            pg.evaluate("__pc.step(120,.05)");print("  auto:",pg.evaluate("(()=>{const v=__pc.M.auto;return v&&[v.id,v.kind,+v.x.toFixed(1),+v.z.toFixed(1)]})()"),end=" ")
            for k in range(40):
                r=pg.evaluate(BOT,20)
                if pg.evaluate("__pc.M.nem&&__pc.M.nem.filter(p=>!p.dead).length>0"):break
            print("scesi:",r,pg.evaluate("__pc.M.nem.filter(p=>!p.dead).map(p=>[+p.x.toFixed(1),+p.z.toFixed(1)])"),end=" ")
            if w==1:foto(pg,'b5_2')
            pg.evaluate("__pc.PL.x=21.5;__pc.PL.z=168;")
            ent=pg.evaluate("(()=>{const P=__pc;let e=0;for(let i=0;i<240;i++){P.S.hp=100;P.step(1,.05);e=Math.max(e,P.M.nem.filter(p=>!p.dead&&p.z>161.5).length)}return e})()")
            print("entrati nella corte:",ent)
            for k in range(20):
                pg.evaluate("__pc.S.hp=100");r=pg.evaluate(BOT,40)
                if r==0:break
                pg.evaluate("(()=>{const P=__pc,b=P.M.nem.find(p=>!p.dead);if(b&&Math.hypot(b.x-P.PL.x,b.z-P.PL.z)>8){P.PL.x=b.x;P.PL.z=b.z+1.5}})()")
            pg.evaluate("__pc.PL.x=21.5;__pc.PL.z=166;__pc.step(3)");print("  ondata",w,st(pg))
        pg.evaluate("(()=>{const P=__pc,o=P.OBJ;P.PL.x=o.x+1.5;P.PL.z=o.z+1})()");print(dial(pg,[0])[-2:],st(pg),pg.e);pg.close()
    if 'n6' in Q:
        pg=apri('n6');print("N6",st(pg));pg.evaluate("(()=>{const s=__pc.M.lor;__pc.PL.x=s.x-1;__pc.PL.z=s.z})()");foto(pg,'b6_0');print(len(dial(pg)),"battute",st(pg))
        print("clue:",pg.evaluate("(()=>{const P=__pc;P.step(300,.1);return [P.M.giusta.d.k,P.OBJ.txt,P.MARCHI.length]})()"))
        pg.evaluate("(()=>{const P=__pc,c=P.CABT.find(c=>c!==P.M.giusta);P.PL.x=c.x+1.4;P.PL.z=c.z;P.step(2)})()");foto(pg,'b6_1');print("sbagliata:",pg.evaluate("[__pc.S.ph,__pc.MARCHI.length]"))
        pg.evaluate("(()=>{const P=__pc,c=P.M.giusta;P.PL.x=c.x+1.4;P.PL.z=c.z;P.step(2)})()");print(dial(pg),st(pg),pg.e);pg.close()
    if 'n7' in Q:
        pg=apri('n7');print("N7",st(pg),pg.evaluate("[__pc.M.merc.x,__pc.M.merc.z]"))
        pg.evaluate("(()=>{const P=__pc,v=P.VEH.filter(v=>v!==P.M.merc&&v.mine)[0];P.enter(v);P.step(40,.05)})()");foto(pg,'b7_0')
        # il giocatore segue a distanza: si mette 12 caselle dietro, sul percorso già fatto dalla Mercedes
        r=pg.evaluate("""(()=>{const P=__pc,S=P.S,H=[];let t=0,mx=0,fermo=0,lf=0,ox=0,oz=0;while(t<240&&S.ph==='n7'){const v=P.M.merc;if(!v)break;H.push([v.x,v.z]);let hi=H.length-1,s=0;while(hi>0&&s<11){s+=Math.hypot(H[hi][0]-H[hi-1][0],H[hi][1]-H[hi-1][1]);hi--}const h=H[hi],c=P.PL.car;c.x=h[0];c.z=h[1];c.vf=0;c.hp=c.s.hp;P.step(1,.05);t+=.05;if(Math.hypot(v.x-ox,v.z-oz)<.01){fermo+=.05;lf=Math.max(lf,fermo)}else fermo=0;ox=v.x;oz=v.z;mx=Math.max(mx,P.M.sosp||0);if(P.DLG)break}const v=P.M.merc;return JSON.stringify({secondi:+t.toFixed(0),fermoMax:+lf.toFixed(1),sospMax:+mx.toFixed(2),dove:v&&[+v.x.toFixed(1),+v.z.toFixed(1)],ph:S.ph,fr:P.M.fr,giri:P.M.giri&&P.M.giri.length})})()""")
        print("pedinamento:",r);foto(pg,'b7_1');print(len(dial(pg)),st(pg),pg.e);pg.close()
    if 'n8' in Q:
        pg=apri('n8');print("N8",st(pg));pg.evaluate("(()=>{const s=__pc.M.sar;__pc.PL.x=s.x-1.2;__pc.PL.z=s.z})()");foto(pg,'b8');print(len(dial(pg,[0])),"battute",st(pg),pg.evaluate("__pc.S.flags.nome"),pg.e);pg.close()
    if 'n9' in Q:
        pg=apri('n9');print("N9",st(pg));pg.evaluate("(()=>{const P=__pc;P.PL.x=42.5;P.PL.z=191})()")
        pg.evaluate("(()=>{const P=__pc;P.PL.x=42.5;P.PL.z=187.5;P.step(2)})()");foto(pg,'b9_0')
        for k in range(14):
            pg.evaluate("__pc.S.hp=100")
            if pg.evaluate(BOT,60)==0:break
        print("bar:",st(pg));pg.evaluate("(()=>{const P=__pc,q=P.PLACES.bar_sd;P.PL.x=q.x+.5;P.PL.z=q.z+.5;P.step(1);P.press.push(document.querySelector('#hint').textContent.startsWith('Z')?'OK':'ENTER');P.step(2)})()");print("preso:",st(pg),pg.evaluate("[__pc.S.loot,__pc.M.blc&&__pc.M.blc.length]"))
        pg.evaluate("(()=>{const P=__pc;P.PL.x=80.5;P.PL.z=149.5;P.S.hp=100;P.step(1)})()");foto(pg,'b9_1')
        pg.evaluate("(()=>{const P=__pc,q=P.PLACES.autosilo;P.PL.x=q.x+.5;P.PL.z=q.z+.5;for(const v of [...P.VEH])if(v.kind==='police'){v.x=3;v.z=230}for(const p of P.PEDS)if(p.team==='cop')p.remove=true;P.S.hp=100;P.step(1)})()")
        print(dial(pg)[-1:],st(pg));pg.wait_for_function("!!__pc.DLG&&document.querySelector('#card').hidden",timeout=60000);foto(pg,'b9_2');print(dial(pg,[0])[-3:],st(pg));pg.wait_for_timeout(600);print("scheda:",pg.evaluate("document.querySelector('#end').innerText.slice(0,120)"),pg.evaluate("JSON.stringify(__pc.S.flags)"),pg.e);foto(pg,'b9_3');pg.close()
    b.close()
