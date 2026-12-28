"""Atto IV: ogni missione dall'inizio alla fine, guidata per salti. python3 test/t_atto4.py w1 w2 ..."""
import sys,time,json
from pathlib import Path
from playwright.sync_api import sync_playwright
Q=sys.argv[1:] or ['w1','w2','w3','w4','w5','w6','w7']
NOMI={'w1':'Il getto','w2':'La gara','w3':'· Tonino','w4':'Tre bugie','via':'fuga sul viadotto','w5':'· Milano','w6':'· Londra','w7':'La finale','gara':'Le corse'}
AIUTO="""window.T4={st(){const P=__pc,S=P.S;return JSON.stringify({ph:S.ph,next:S.next,obj:P.OBJ&&P.OBJ.txt,lire:S.lire,heat:+S.heat.toFixed(1),hp:Math.round(S.hp),f:P.M.f,giorno:S.day,ora:Math.round(S.clock),fs:P.HDX.fs,x:Math.round((P.PL.car||P.PL).x),z:Math.round((P.PL.car||P.PL).z)})},
 a(x,z){const P=__pc,c=P.PL.car;if(c){c.x=x;c.z=z;c.vf=c.vl=0}else{P.PL.x=x;P.PL.z=z}P.S.hp=100;P.step(2,.05)},obj(){const O=__pc.OBJ;this.a(O.x,O.z)},E(){__pc.press.push('ENTER');__pc.press.push('OK');__pc.step(1,.05)}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    def apri(k):
        pg=b.new_page(viewport={"width":860,"height":420});pg.err=[];pg.on("pageerror",lambda x:pg.err.append(str(x)[:400]));pg.on("console",lambda m:m.type=='error' and 'ERR_' not in m.text and pg.err.append(m.text[:300]));pg.add_init_script("localStorage.setItem('dv-hd-q','bassa')")
        pg.goto(Path("out/pescara-crime.html").resolve().as_uri()+"#senzafilm");pg.click("#splash");pg.wait_for_function("window.__pc",timeout=90000);pg.wait_for_timeout(1000);pg.fill("#codice","freghete");pg.click("#codOk");pg.evaluate("t=>[...document.querySelectorAll('#prove .it')].find(e=>e.textContent.includes(t)).click()",NOMI[k]);pg.wait_for_function("__pc.S&&document.querySelector('#card').hidden&&__pc.S.ph!=='intro'",timeout=90000);pg.evaluate(AIUTO);pg.wait_for_timeout(300);return pg
    def st(pg):return pg.evaluate("T4.st()")
    def dial(pg,scelte=()):
        out=[];scelte=list(scelte);fermo=0
        for _ in range(140):
            d=pg.evaluate("(()=>{const D=__pc.DLG;if(!D)return null;return {k:D.kind,t:document.querySelector('#dlg').innerText.replace(/\\n+/g,' | ')}})()")
            if not d:
                fermo+=1
                if fermo>5:break
                pg.wait_for_timeout(250);continue
            fermo=0
            if d['k']=='choose':
                i=scelte.pop(0) if scelte else 0;out.append('?'+d['t'][:150]+' -> '+str(i))
                for _ in range(i):pg.keyboard.press("ArrowDown");pg.wait_for_timeout(60)
                pg.wait_for_timeout(120);pg.keyboard.press("Enter");pg.wait_for_timeout(200)
            else:out.append(d['t'][:70]);pg.keyboard.press("Enter");pg.wait_for_timeout(110)
        return out
    def attesa(pg,cond,t=45000):
        try:pg.wait_for_function(cond,timeout=t);return True
        except Exception:return False
    def foto(pg,n):pg.wait_for_timeout(500);pg.screenshot(path=f"/tmp/q_{n}.png")
    J=lambda pg,s:pg.evaluate("(()=>{const P=__pc,S=P.S,M=P.M,PL=P.PL;"+s+"})()")
    for k in Q:
        t0=time.time();pg=apri(k);print('==',k,st(pg))
        if k=='w1':
            foto(pg,'w1a');J(pg,"T4.obj()");print(len(dial(pg)),st(pg));J(pg,"T4.a(M.bet.x+3,M.bet.z);P.enter(M.bet);P.step(4,.05)");foto(pg,'w1b');print(st(pg));print('caccia:',J(pg,"const L=[];for(let i=0;i<8;i++){P.step(20,.05);S.hp=100;L.push([P.PIL.L.length,...P.PIL.L.map(v=>Math.round(Math.hypot(v.x-M.bet.x,v.z-M.bet.z)))])}return JSON.stringify(L)"),st(pg));J(pg,"M.bet.x=81.6;M.bet.z=92;M.bet.vf=0;P.step(1,.05)");foto(pg,'w1c');J(pg,"M.bet.x=81.6;M.bet.z=88.6;M.bet.vf=0;P.step(3,.05)");print(dial(pg)[-1:])
        if k=='w2':
            J(pg,"T4.obj()");print(len(dial(pg)));J(pg,"const d=P.VEH.find(v=>v.id==='deltahf'&&v.kind==='parked');P.enter(d);P.step(2,.05);d.x=118.5;d.z=101.5;d.vf=0;P.step(2,.05)");foto(pg,'w2a')
            # il giocatore guidato: segue la pista a velocità realistica
            r=J(pg,"""const K=P.GARA.K,L=[];let n=0;while(M.G&&n++<9000){const a=M.G.auto,s=M.G.s,q=K.dove(s+2.6+Math.max(3,a.vf)*.17),d=((Math.atan2(-(q.x-a.x),-(q.z-a.z))-a.ang+9.4248)%6.2832+6.2832)%6.2832-3.1416,r=K.dove(s),v=r.resto<a.vf*.62?8.6+r.resto*.7:99;P.keys.L=d>.06;P.keys.R=d<-.06;P.keys.U=a.vf<v;P.keys.D=a.vf>v+1.5;S.hp=100;a.hp=a.s.hp;P.step(1,1/30);if(n%300===0&&M.G)L.push([+M.G.t.toFixed(0),+M.G.s.toFixed(0),M.G.ord,...M.G.riv.map(v=>Math.round(v.sp))])}for(const k of 'LRUD')P.keys[k]=false;return JSON.stringify([n,L.slice(0,14),L.slice(-2)])""");print('gara:',r);foto(pg,'w2b');print(dial(pg)[-2:],J(pg,"return JSON.stringify([S.flags.gara,S.flags.garaPos])"))
        if k=='gara':
            J(pg,"const d=P.VEH.find(v=>v.id==='deltahf'&&v.mine);P.enter(d);d.x=117.6;d.z=126.5;d.vf=0;P.step(3,.05)");foto(pg,'ga');print(dial(pg,[1])[:1],st(pg));J(pg,"P.step(200,.03)");foto(pg,'gb');print(J(pg,"if(!M.G)return 'niente gara';M.G.s=P.GARA.giri*P.GARA.K.tot+8;const q=P.GARA.K.dove(M.G.s);M.G.auto.x=q.x;M.G.auto.z=q.z;P.step(2,.03);return T4.st()"))
        if k=='w3':
            J(pg,"T4.obj()");print(len(dial(pg)));J(pg,"const v=P.VEH.filter(v=>v.mine)[0];P.enter(v);v.x=M.get.x+1.6;v.z=M.get.z;v.vf=0;P.step(3,.05)");print(st(pg))
            for i in range(3):J(pg,"T4.obj()");dial(pg);print(' ',st(pg))
            J(pg,"P.step(40,.05)");print(dial(pg,[0])[-3:])
        if k=='w4':
            for i in range(3):J(pg,"P.PL.car=null;T4.obj();T4.E()");print(' ',[x for x in dial(pg) if x[0]=='?'],st(pg))
            attesa(pg,"__pc.M.f===1&&document.querySelector('#card').hidden");print(st(pg));J(pg,"const v=P.VEH.filter(v=>v.mine)[0];P.enter(v);P.step(2,.05)")
            for i in range(3):
                J(pg,"const O=P.OBJ;T4.a(O.x+9,O.z+6)");dial(pg);print(' ',st(pg))
                if i==1:foto(pg,'w4a')
                if J(pg,"return S.ph")=='w4b':break
            foto(pg,'w4b');J(pg,"T4.obj()");attesa(pg,"!!__pc.FUGA",30000);print('fuga',J(pg,"return !!P.FUGA"))
        if k in('w4','via'):
            attesa(pg,"!!__pc.FUGA",40000)
            for i in range(3):J(pg,"for(let i=0;i<260;i++){P.keys.U=true;P.FUGA&&P.FUGA.step(1/60)}P.keys.U=false");foto(pg,'via%d'%i);print('  via',J(pg,"return P.FUGA?JSON.stringify(P.FUGA.info()):'chiusa'")[:150])
            J(pg,"P.FUGA&&P.FUGA.end(true)");attesa(pg,"!__pc.FUGA&&__pc.HDX.fs===2&&document.querySelector('#card').hidden",60000);print(dial(pg)[-1:],st(pg));foto(pg,'via9')
        if k=='w5':
            print('ronde:',J(pg,"const L=[];for(let i=0;i<6;i++){P.step(60,.05);L.push(M.ron.map(p=>[+p.x.toFixed(1),+p.z.toFixed(1),+p.vis.toFixed(1)]).join(' / '))}return L.join('  ')"));foto(pg,'w5a');J(pg,"P.PL.x=16.5;P.PL.z=299;for(const r of M.ron)r.x=60;P.keys.FIRE=true;for(let i=0;i<150&&M.f===1&&!M.t;i++){P.step(1,.05)}P.keys.FIRE=false");foto(pg,'w5b');print(len(dial(pg)),st(pg));J(pg,"P.enter(M.mer);P.step(3,.05)");print(st(pg))
            for i in range(6):
                J(pg,"T4.obj()")
                if i==2:foto(pg,'w5c')
            attesa(pg,"__pc.S.next==='w6'",30000);print(st(pg))
        if k=='w6':
            foto(pg,'w6a');J(pg,"T4.obj();T4.E()");D=dial(pg,[0,1,0]);print([x for x in D if x[0]=='?'],st(pg));J(pg,"P.enter(M.bmw);P.step(3,.05)");J(pg,"for(let i=0;i<120;i++){S.hp=100;M.bmw.hp=200;P.step(1,.05)}");foto(pg,'w6b');print(st(pg),J(pg,"return JSON.stringify(P.PIL.L.map(v=>[v.id,Math.round(Math.hypot(v.x-M.bmw.x,v.z-M.bmw.z))]))"))
            # si seminano davvero: qui bastano due taxi lontani dalla vista
            J(pg,"for(let i=0;i<200&&M.f===3;i++){for(const v of P.PIL.L)if(v.kind==='pilota'){v.x=81;v.z=M.bmw.z<P.WORLD.HP+60?P.WORLD.HP+66:P.WORLD.HP+52;v.vf=0}S.hp=100;M.bmw.hp=200;P.step(1,.05)}");print('seminati:',J(pg,"return M.f"),st(pg));J(pg,"T4.obj()")
            attesa(pg,"__pc.S.next==='w7'",30000);print(st(pg))
        if k=='w7':
            J(pg,"T4.obj()");D=dial(pg,[0]);print([x for x in D if x[0]=='?'],st(pg));print('fugge:',J(pg,"const L=[];const v=P.VEH.find(v=>v.mine&&v.kind==='parked');P.enter(v);for(let i=0;i<9;i++){for(let j=0;j<20;j++){v.x=-20;v.z=M.mb.z;v.vf=0;S.hp=100;P.step(1,.05)}L.push([Math.round(M.mb.x),Math.round(M.mb.z),+M.mb.vf.toFixed(1)])}return JSON.stringify(L)"));J(pg,"const v=P.PL.car;v.x=M.mb.x+2;v.z=M.mb.z+3;P.step(2,.05)");foto(pg,'w7a');J(pg,"M.mb.hp=30;P.step(3,.05)");pg.wait_for_timeout(900);print(dial(pg,[0])[-2:]);attesa(pg,"!document.querySelector('#end').hidden",30000);foto(pg,'w7b');print(pg.inner_text("#end")[:300].replace("\n"," | "))
        print('  fine',k,st(pg),round(time.time()-t0),'s errori:',pg.err);pg.close()
    b.close()
