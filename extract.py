# Estrae da atto3.html (Dino Volante HD) il motore grafico e la costruzione della città.
import re,sys
SRC=sys.argv[1]   # atto3.html di Dino Volante HD
L=open(SRC,encoding='utf-8').read().split('\n')
def lines(a,b): return '\n'.join(L[a-1:b])            # 1-based, inclusive
def find(s,start=1):
    for i in range(start-1,len(L)):
        if s in L[i]: return i+1
    raise SystemExit('non trovato: '+s)
# post-processing di three.js (EffectComposer, bloom...) e preparazione HD
assert L[243].startswith('<script src=') and L[244]=='<script>' and L[1164]=='</script>'
open('vendor/postfx.js','w').write(lines(246,1164))
a=find('/* --- hd/src/00-pre.js --- */');b=find('</script>',a)
open('vendor/hd_pre.js','w').write(lines(a,b-1))
# mappa (fino all'inizio dei lotti) per node, e lotti/vialetti/alberi per il gioco
a=find('const MAPD=');b=find('const BUILD=[];')
seg=lines(a,b-1)
# la riga MAPD comincia con la mappa: la teniamo intera
open('atto3/seg_map.js','w').write(seg)
c=find('/* ================= THREE ================= */')
open('atto3/base_build.js','w').write(lines(b,c-1))
# moduli HD
mods=['10-core','20-models','30-palazzi','31-suolo','32-natura','33-luci','34-luoghi','35-monaco','36-pescara','37-anni80','38-villa','40-resa']
pos={m:find('/* --- hd/src/%s.js --- */'%m) for m in mods}
ends={'10-core':find('/* --- hd/src/20-models.js --- */')-1,'20-models':find('/* ===== fine HD ===== */')-1}
order=['30-palazzi','31-suolo','32-natura','33-luci','34-luoghi','35-monaco','36-pescara','37-anni80','38-villa','40-resa']
for i,m in enumerate(order):
    if i+1<len(order): ends[m]=pos[order[i+1]]-1
ends['40-resa']=find('/* ===== fine HD ===== */',pos['40-resa'])-1
for m in mods:
    open('atto3/hd_%s.js'%m.replace('-','_'),'w').write(lines(pos[m],ends[m]))
# terreno di base (paintGround, suolo, mare)
a=find('/* terreno */');b=find('/* palazzi */',a)
open('atto3/base_terreno.js','w').write(lines(a,b-1))
print('ok')
