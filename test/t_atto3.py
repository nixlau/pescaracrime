"""Atto III: ogni missione dall'inizio alla fine. Argomenti: v1 v2 v3 v3b v4 v5 v6 v6b v7 (niente = tutte)."""
import sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
V={'v1':'Il corridoio','v2':'I Colli','v3':'Quattro tavoli','v3b':'Il giro della Finanza','v4':'La valigia','v5':'Roma','v6':'Il conto','v6b':'Il registro','v7':'Sei settimane dopo'};Q=sys.argv[1:] or list(V)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(k):
        pg=b.new_page(viewport={"width":900,"height":500});pg.e=[];pg.on("pageerror",lambda x:pg.e.append(str(x)[:300]));pg.on("console",lambda m:m.type=='error' and pg.e.append(m.text[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','media')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1200);pg.fill("#codice","freghete");pg.click("#codOk")
        pg.evaluate("t=>[...document.querySelectorAll('#prove .it')].find(e=>e.querySelector('b').textContent==='Atto III · '+t).click()",V[k]);pg.wait_for_function("k=>__pc.S&&__pc.S.ph===k&&document.querySelector('#card').hidden",arg=k,timeout=90000);return pg
    st=lambda pg:pg.evaluate("(()=>{const P=__pc,S=P.S;return JSON.stringify({ph:S.ph,obj:P.OBJ.txt,lire:S.lire,heat:+S.heat.toFixed(1),hp:Math.round(S.hp),f:P.M.f,ora:Math.round(S.clock),z:Math.round(P.PL.z)})})()")
    foto=lambda pg,n:(pg.wait_for_timeout(350),pg.screenshot(path=f"out/{n}.png"))
    def dial(pg,scelte=(),fino=70):
        """legge i dialoghi, sceglie, si ferma quando non ce ne sono più"""
        T=[];sc=list(scelte);vuoti=0
        for _ in range(fino*6):
            d=pg.evaluate("(()=>{const D=__pc.DLG;return D?{k:D.kind,t:D.kind==='say'?D.lines[D.i]:D.q,o:D.opts}:null})()")
            if not d:
                vuoti+=1
                if vuoti>7:break
                pg.wait_for_timeout(110);continue
            vuoti=0;T.append(d['t'])
            if d['k']=='choose':
                i=sc.pop(0) if sc else 0;T.append('  -> '+d['o'][i])
                pg.evaluate("i=>{const P=__pc;for(let k=0;k<i;k++)P.press.push('D');P.press.push('OK')}",i)
            else:pg.evaluate("__pc.press.push('OK')")
            pg.wait_for_timeout(90)
        return T
    va=lambda pg,x,z:pg.evaluate("([x,z])=>{const P=__pc;const o=P.PL.car||P.PL;o.x=x;o.z=z;if(P.PL.car){o.vf=o.vl=0}P.step(3,.03)}",[x,z])
    sali=lambda pg,k:pg.evaluate("k=>{const P=__pc;P.enter(P.M[k]);P.step(3,.03)}",k)
    attesa=lambda pg,ph:pg.wait_for_function("k=>(__pc.S.ph===k||__pc.S.ph==='libero'&&__pc.S.next===k)&&document.querySelector('#card').hidden",arg=ph,timeout=60000)
    def fine(pg,n):print(n,"errori:",pg.e,flush=True);pg.close()
    if 'v1' in Q:
        for s in (0,1,2):
            pg=apri('v1');
            if s==0:foto(pg,'c1_0')
            va(pg,55.5,69.5);pg.evaluate("(()=>{const P=__pc;P.press.push(document.querySelector('#hint').textContent.startsWith('Z')?'OK':'ENTER');P.step(2,.03)})()");T=dial(pg,[s]);print('V1',s,len(T),'battute',T[-1][:70]);attesa(pg,'v2' if s==1 else 'v3');print(st(pg),pg.evaluate("[__pc.S.flags.gett86,__pc.S.flags.debitoMio]"));fine(pg,'v1')
    if 'v2' in Q:
        pg=apri('v2');print('V2',st(pg));pg.evaluate("(()=>{const P=__pc,v=P.VEH.filter(v=>v.mine)[0];P.enter(v);P.step(2,.03)})()");g=pg.evaluate("[__pc.M.get.x,__pc.M.get.z]");va(pg,g[0]+1,g[1]+2);print(st(pg));va(pg,119.2,88);pg.evaluate("__pc.step(90,.03)");foto(pg,'c2_0');print(len(dial(pg)),st(pg));va(pg,60,68);pg.evaluate("__pc.step(500,.03)");print(dial(pg,[1])[-1:],st(pg));va(pg,21.5,159);pg.evaluate("__pc.step(140,.03)");print(dial(pg)[-1:],st(pg));va(pg,31,73);foto(pg,'c2_1');print(dial(pg)[-1:]);attesa(pg,'v3');fine(pg,'v2')
    if 'v3' in Q:
        pg=apri('v3');print('V3',st(pg));s=pg.evaluate("[__pc.M.sar.x,__pc.M.sar.z]");va(pg,s[0],s[1]+1);print(len(dial(pg)),st(pg))
        for i in range(4):
            va(pg,100.5,146.6)
            if i==1:foto(pg,'c3_0')
            f=pg.evaluate("(()=>{const v=__pc.M.fur;return [v.x+Math.sin(v.ang)*1.35,v.z+Math.cos(v.ang)*1.35]})()");va(pg,*f)
        print(st(pg));fine(pg,'v3')
    if 'v3b' in Q:
        pg=apri('v3b');print('V3b',st(pg),pg.evaluate("__pc.M.fin.map(f=>[Math.round(f.x),Math.round(f.z)])"));sali(pg,'fur')
        r=pg.evaluate("(()=>{const P=__pc;P.PL.god=true;const s=[];for(let i=0;i<40;i++){P.step(40,.05);const f=P.M.fin;s.push(f.filter(v=>P.VEH.includes(v)).length)}return [s.slice(-3),P.M.fin.map(f=>[Math.round(f.x),Math.round(f.z),f.kind])]})()");print('pattuglie dopo 80 s:',r)
        print('davanti a una:',pg.evaluate("(()=>{const P=__pc,f=P.M.fin.find(v=>P.VEH.includes(v)),c=P.PL.car;let m=0;for(let i=0;i<90;i++){c.x=f.x-Math.sin(f.ang)*4;c.z=f.z-Math.cos(f.ang)*4;c.vf=0;P.step(1,.05);m=Math.max(m,P.M.vis);if(P.S.heat>=1)return ['fermato dopo',i*.05,'s']}return m})()"),st(pg));foto(pg,'c3_1')
        pg.evaluate("__pc.S.heat=0;for(const v of [...__pc.VEH])if(v.kind==='police'){v.x=3;v.z=100}");va(pg,83.5,20.5);print(dial(pg)[-1:]);attesa(pg,'v4');fine(pg,'v3b')
    if 'v4' in Q:
        pg=apri('v4');print('V4',st(pg));foto(pg,'c4_0');va(pg,35.6,222.4 if False else 221.2);print(len(dial(pg)),st(pg));va(pg,49.5,227);foto(pg,'c4_1');sali(pg,'tug');print(st(pg))
        r=pg.evaluate("""(()=>{const P=__pc,L=[];for(let i=0;i<1400;i++){const A=P.S4.aereo,c=P.PL.car;if(P.M.f===2&&i>200){c.x=A.x+Math.sin(A.ang)*1.6-Math.cos(A.ang)*1.35;c.z=A.z+Math.cos(A.ang)*1.6+Math.sin(A.ang)*1.35;c.ang=A.ang;c.vf=A.v}P.step(1,.03);if(i%100===0)L.push([+A.x.toFixed(1),+A.z.toFixed(1),+A.v.toFixed(1),+A.y.toFixed(1),P.M.f,+P.M.pr.toFixed(2)]);if(i===290)break}return L})()""");print(r);foto(pg,'c4_2')
        r=pg.evaluate("(()=>{const P=__pc,L=[];for(let i=0;i<1300;i++){P.S.heat=0;P.step(1,.03);const A=P.S4.aereo;if(!A)break;if(i%130===0)L.push([Math.round(A.x),+A.z.toFixed(1),+A.v.toFixed(1),+A.y.toFixed(1),P.M.f])}return L})()");print(r,st(pg));foto(pg,'c4_3')
        pg.evaluate("for(const v of [...__pc.VEH])if(v.kind==='police'){v.x=3;v.z=100}for(const q of __pc.PEDS)if(q.team==='cop')q.remove=true");va(pg,25,220.5);T=dial(pg);print(T[-1:]);attesa(pg,'v5');print(st(pg));fine(pg,'v4')
    if 'v5' in Q:
        pg=apri('v5');pg.wait_for_timeout(500);print('V5',st(pg));foto(pg,'c5_0');n=pg.evaluate("__pc.M.nan?[__pc.M.nan.x,__pc.M.nan.z]:null");va(pg,n[0],n[1]+1.4);print(dial(pg,[0])[-1:],st(pg),pg.evaluate("__pc.S.flags.comb"));va(pg,37.5,253.6)
        r=pg.evaluate("(()=>{const P=__pc,L=[];for(let i=0;i<1600&&P.M.f===1;i++){P.keys.FIRE=P.M.su;P.step(1,.03);if(i%150===0)L.push([P.M.su,+P.M.pr.toFixed(1),P.M.colpe,document.querySelector('#hint').textContent])}P.keys.FIRE=false;return L})()");print(r[:3],r[-1:],st(pg));foto(pg,'c5_1')
        pg.evaluate("__pc.PL.god=true;__pc.step(60,.03)");print('nemici',pg.evaluate("__pc.M.nem.map(p=>[Math.round(p.x),Math.round(p.z),p.dead])"));sali(pg,'alf');print(st(pg));foto(pg,'c5_2');va(pg,59.5,257);attesa(pg,'v6');print(st(pg));fine(pg,'v5')
    if 'v6' in Q:
        pg=apri('v6');print('V6',st(pg));foto(pg,'c6_0');s=pg.evaluate("[__pc.M.sar.x,__pc.M.sar.z]");va(pg,s[0],s[1]+1);T=dial(pg,[0]);print(len(T),T[-1]);attesa(pg,'v6b');print(st(pg),pg.evaluate("__pc.S.flags.firma"));fine(pg,'v6')
    if 'v6b' in Q:
        pg=apri('v6b');print('V6b',st(pg));sali(pg,'del');print(st(pg));foto(pg,'c6_1');va(pg,118.9,141);pg.wait_for_function("!!__pc.FUGA",timeout=60000);pg.wait_for_timeout(1500);foto(pg,'c6_2');pg.evaluate("__pc.FUGA.end(true)");pg.wait_for_function("!__pc.FUGA&&!!__pc.DLG",timeout=60000);print(dial(pg)[-1:]);attesa(pg,'v7');print(st(pg));fine(pg,'v6b')
    if 'v7' in Q:
        for g in ('comunita','debito','via'):
            pg=apri('v7')
            if g!='comunita':pg.evaluate("g=>{const P=__pc;P.S.flags.gett86=g;for(const q of [...P.PEDS])if(q.team==='gett')q.remove=true;P.step(1);P.STEPS.v7.setup()}",g)
            foto(pg,'c7_'+g);s=pg.evaluate("[__pc.M.mad.x,__pc.M.mad.z]");va(pg,s[0]+1,s[1]+.8);T=dial(pg);print('V7',g,T[-1][:80]);pg.wait_for_function("!document.querySelector('#end').hidden",timeout=20000);print(pg.evaluate("document.querySelector('#end').innerText.slice(0,150)"),st(pg));foto(pg,'c7_fine');fine(pg,'v7')
    b.close()
