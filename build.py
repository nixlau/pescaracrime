#!/usr/bin/env python3
"""Assembla Pescara Crime in un unico file HTML offline.
Il mondo è il motore grafico HD di Dino Volante (atto3.html): i suoi moduli vengono presi da atto3/ (estratti con
extract.py) e ritoccati qui sotto con patch esatte; il gioco sta in src/."""
import base64, sys
from pathlib import Path
R = Path(__file__).parent
def rd(p): return (R / p).read_text(encoding='utf-8')

# ---------- ritocchi ai moduli di atto3 (ogni patch deve trovare il suo testo, una volta sola) ----------
PATCH = {
 'atto3/hd_32_natura.js': [
  # niente cespugli nel cortile del carcere (src/08d_carcere.js)
  ("    if (G[z][x] !== 'F' && G[z][x] !== 'G') continue; if (TREES.has(z * W + x)) continue;", "    if (G[z][x] !== 'F' && G[z][x] !== 'G') continue; if (TREES.has(z * W + x) || x > 2 && x < 19 && z > 198 && z < 219) continue;"),
  # gli alberi vicino al percorso della gara stanno a parte: in gara spariscono (src/06c_pista.js)
  ("    makeTree(cx, cz, r, isPine, blobs, trunks);\n", "    if (hd.GP.dist(x + 0.5, z + 0.5) < 5) { hd.GP.alberi.add(k); makeTree(cx, cz, r, isPine, blobsG, trunksG); } else { makeTree(cx, cz, r, isPine, blobs, trunks); (hd.ombreAlberi = hd.ombreAlberi || []).push([cx, cz]); }\n"),
  ("  for (const k of TREES) {\n", "  const blobsG = [], trunksG = [];\n  for (const k of TREES) {\n"),
  ("    blobs.push([cx, 0.16, cz, 0.2 + r() * 0.1, 0.16, col, r(), true]);", "    (hd.GP.dist(cx, cz) < 3.4 ? blobsG : blobs).push([cx, 0.16, cz, 0.2 + r() * 0.1, 0.16, col, r(), true]);"),
  ("  const plant = (blobs, trunks) => {\n", "  const plant = (blobs, trunks) => { const out = [];\n"),
  ("    hd.inst(scene, blobGeo, foliage, blobs,", "    out.push(...hd.inst(scene, blobGeo, foliage, blobs,"),
  ("return C.clone().convertSRGBToLinear(); } });\n  }", "return C.clone().convertSRGBToLinear(); } }));\n  }"),
  ("  if (trunks.length) hd.inst(scene, barkGeo, bark, trunks, it => [it[0], it[2]], ([x, y, z, w, h, lx, lz], p, e, s) => { e.set(lz * 0.5, 0, -lx * 0.5); p.set(x, y, z); s.set(w, h, w); });\n  };\n  plant(blobs, trunks);", "  if (trunks.length) out.push(...hd.inst(scene, barkGeo, bark, trunks, it => [it[0], it[2]], ([x, y, z, w, h, lx, lz], p, e, s) => { e.set(lz * 0.5, 0, -lx * 0.5); p.set(x, y, z); s.set(w, h, w); }));\n  return out; };\n  plant(blobs, trunks); hd.GP.natura = plant(blobsG, trunksG);"),
  #
  # gli oleandri rosa nei prati sembravano oggetti da raccogliere: restano cespugli, appena fioriti
  ("const FLOW = ['#e56b9a', '#f2efe6', '#d23a55', '#e98fb3'];", "const FLOW = ['#3f5a34', '#4b6240', '#46603a', '#566a48'];"),
 ],
 'atto3/base_build.js': [
  # il vialetto dell'Aurum era tracciato due volte: basta il giro su tutti i luoghi
  ("{const q=POI.orum,seen=new Map(),Q=[[q.x,q.z]];seen.set(q.z*W+q.x,-1);let end=null;\n while(Q.length){const[x,z]=Q.shift();const t=T(x,z);if((t==='R'||t==='W')&&!(x===q.x&&z===q.z)){end=[x,z];break}\n  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,nz=z+b,k=nz*W+nx;if(seen.has(k))continue;const tt=T(nx,nz);if(tt==='G'||tt==='F'||tt==='R'||tt==='W'||tt==='P'){seen.set(k,z*W+x);Q.push([nx,nz])}}}\n if(end){let k=end[1]*W+end[0];while(k!==-1&&k!=null){const x=k%W,z=Math.floor(k/W);if(G[z][x]==='G'||G[z][x]==='F'){G[z][x]='P';for(const[a,b]of[[1,0],[0,1]])if(G[z+b]&&G[z+b][x+a]==='G')G[z+b][x+a]='P'}k=seen.get(k)}}\n for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if(G[q.z+dz]&&G[q.z+dz][q.x+dx]==='G')G[q.z+dz][q.x+dx]='P'}\n", ""),
  # niente boschi sugli argini, anche se la mappa cambia
  ("if(G[z][x]==='G'&&rnd()<0.6)TREES.add(z*W+x);", "if(G[z][x]==='G'&&rnd()<0.6){let riva=false;for(let b=-2;b<=2&&!riva;b++)for(let a=-2;a<=2;a++)if(T(x+a,z+b)==='V'){riva=true;break}if(!riva)TREES.add(z*W+x)}"),
 ],
 'atto3/base_terreno.js': [
  # strade larghe quattro: doppia linea continua in mezzo e tratteggio a metà di ogni carreggiata. Le altre: tratteggio al centro
  ("else{const xx=(x0+1)*TS;for(let z=z0;z<=z1;z++){if(T(x0-1,z)==='R'||T(x1+1,z)==='R'||T(x0,z)!=='R')continue;g.fillRect(xx-1,z*TS+4,2,14)}}}", "else{const xx=(x0+x1+1)/2*TS,larga=x1-x0>=3;for(let z=z0;z<=z1;z++){if(T(x0-1,z)==='R'||T(x1+1,z)==='R'||T(x0,z)!=='R')continue;if(larga){g.fillRect(xx-3,z*TS,2,TS);g.fillRect(xx+1,z*TS,2,TS);for(const q of[-TS,TS])g.fillRect(xx+q-1,z*TS+4,2,TS*.58)}else g.fillRect(xx-1,z*TS+4,2,14)}}}"), # la mappa ora è più alta (Milano e Londra): il suolo resta nitido come prima dove la scheda regge texture oltre 4096
  ("const TS=Math.min(24,Math.floor(4096/Math.max(W,H)));", "const TS=Math.min(24,renderer.capabilities.maxTextureSize>=8192?15:Math.floor(4096/Math.max(W,H)));"),
 ],
 'atto3/hd_20_models.js': [
  # facce: occhi, sopracciglia e bocca fusi nel corpo (nessun disegno in più). Prima i primi piani dei filmati erano senza volto
  ("    brim: (() => {", "    occhio: (() => { const g = noUV(new T.SphereGeometry(0.021, 8, 6)); g.scale(1, 0.82, 0.55); return g; })(),\n    pupilla: noUV(new T.SphereGeometry(0.0105, 6, 5)), ciglio: noUV(new T.BoxGeometry(0.046, 0.009, 0.012)), bocca: noUV(new T.BoxGeometry(0.05, 0.009, 0.012)), baffo: noUV(new T.BoxGeometry(0.074, 0.018, 0.02)), orecchio: noUV(new T.SphereGeometry(0.024, 7, 5)), crocchia: noUV(new T.SphereGeometry(0.062, 10, 8)),\n    brim: (() => {"),
  # coppole e berretti con la visiera, mai cappelli a falda larga (Nicola)
  ("    brim: (() => { const g = noUV(new T.CylinderGeometry(0.2, 0.2, 0.018, 18)); g.translate(0, 0.105, 0); return g; })(),",
   "    brim: (() => { const g = noUV(new T.CylinderGeometry(0.118, 0.118, 0.016, 18)); g.scale(1, 1, 0.95); g.rotateX(-0.2); g.translate(0, 0.068, -0.088); return g; })(),"),
  ("    crown: (() => { const g = noUV(new T.CylinderGeometry(0.118, 0.125, 0.1, 16)); g.translate(0, 0.155, 0); return g; })(),",
   "    crown: (() => { const g = noUV(new T.SphereGeometry(0.15, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2)); g.scale(1, 0.62, 1.05); g.rotateX(-0.1); g.translate(0, 0.066, 0.004); return g; })(),"),
  ("o.hat || '', o.kind === 'vigile'].join('|');", "o.hat || '', o.kind === 'vigile', !!o.baffi, !!o.crocchia, !!o.triste].join('|');"),
  ("[PG.nose, H.mtx(0, hy, hz), C(skin)]);\n", "[PG.nose, H.mtx(0, hy, hz), C(skin)]);\n    for (const s of [-1, 1]) body.push([PG.occhio, H.mtx(s * 0.044, hy + 0.012, hz - 0.112, 0, -s * 0.36, 0), C('#f4efe6')], [PG.pupilla, H.mtx(s * 0.043, hy + 0.01, hz - 0.122), C('#1d1613')], [PG.ciglio, H.mtx(s * 0.046, hy + 0.046, hz - 0.113, 0, -s * 0.36, s * (o.triste ? -0.34 : 0.08)), C(fem ? '#4a3226' : hair)], [PG.orecchio, H.mtx(s * 0.122, hy - 0.004, hz + 0.004), C(skin)]);\n    body.push([PG.bocca, H.mtx(0, hy - 0.058, hz - 0.109, 0.28, 0, 0), C(fem ? '#a8433c' : '#84483a')]); if (o.baffi) body.push([PG.baffo, H.mtx(0, hy - 0.038, hz - 0.121), C(hair)]); if (o.crocchia) body.push([PG.crocchia, H.mtx(0, hy + 0.045, hz + 0.122), C(hair)]);\n"),
  ("  const SC = 1.05;\n",
   "  const SC = 1.05;\n  const gunGeo = noUV(new T.BoxGeometry(0.045, 0.19, 0.06)), gunMat = new T.MeshStandardMaterial({ color: H.col('#1c1c1c'), roughness: 0.35, metalness: 0.7 });\n"),
  ("    const st = { g, m, legs, arms, old: L.old,",
   "    const gun = new T.Mesh(gunGeo, gunMat); gun.position.set(0, -0.36, -0.01); gun.visible = false; gun.castShadow = true; arms[1].add(gun);\n"
   "    const st = { g, m, legs, arms, gun, aim: 0, dead: false, sit: false, old: L.old,"),
  ("    s.m.scale.setScalar(SC * H.charScale);\n",
   "    s.m.scale.setScalar(SC * H.charScale);\n"
   "    if (s.dead) return;\n"
   "    if (s.sit) { s.legs[0].rotation.x = s.legs[1].rotation.x = 1.35; s.arms[0].rotation.x = s.arms[1].rotation.x = 1.0; return; }\n"),
  ("    s.arms[0].rotation.x = -sw * 0.9; s.arms[1].rotation.x = sw * 0.9;\n",
   "    s.arms[0].rotation.x = -sw * 0.9; s.arms[1].rotation.x = sw * 0.9;\n"
   "    if (s.aim > 0) { s.arms[1].rotation.x = 1.5; s.arms[1].rotation.z = 0.05; s.aim -= dt; } else if (s.gun.visible) { s.arms[1].rotation.x = 0.3 + sw * 0.3; s.arms[1].rotation.z = 0.08; }\n"),
 ],
 'atto3/hd_30_palazzi.js': [ 
  ("new THREE.Color(w).convertSRGBToLinear());\n  const gbs", "new THREE.Color(w).convertSRGBToLinear()).concat(['#8c4a38', '#7a3f33', '#6a5247', '#a39b8c'].map(c => new THREE.Color(c).convertSRGBToLinear())); // gli ultimi quattro: i mattoni di Londra\n  const gbs"),
   # uffici pubblici e banca: a pianterreno finestre con le grate, niente vetrine né balconi
  ("if (seg < 0.55) row = f === 0 && street(ot) ? 6 : 7;", "if (b.id === 'poste' || b.id === 'banca' || b.id === 'questura' || b.id === 'ospedale') row = f === 0 ? 6 : 0;\n        if (seg < 0.55) row = f === 0 && street(ot) ? 6 : 7;"),
  ("hd.demZone = ACT === 3 ? { x0: -9, x1: 3.0, z0: 35.9, z1: 42.1 } : null;", "hd.demZone = { x0: 72.7, x1: 80.45, z0: 83.6, z1: 94.4 }; // 1988: qui sorge la stazione nuova, questi pezzi si nascondono (src/08c_atto4.js)"),
 ],
 'atto3/hd_31_suolo.js': [
  # schede PowerVR: le ombre dei palazzi le calcola il suolo (src/09y_ombre.js)
  ("const GU = { tType:", "hd.uOmb = { value: new THREE.Vector4(0, 1, 1, 0) };\n  const GU = { uOmb: hd.uOmb, tType:"),
  ("uniform vec2 uMap;\\nfloat hdHash(", "uniform vec2 uMap; uniform vec4 uOmb;\\nfloat hdHash("),
  ("        diffuseColor.rgb *= 0.86;`)", "        ${hd.noOmbre ? `{ float hdO = 0.0; for ( int i = 1; i <= 18; i ++ ) { float hdL = float( i ) * 0.4; vec2 hdQ = vHdXZ + uOmb.xy * hdL; if ( texture2D( tType, ( floor( hdQ ) + 0.5 ) / uMap ).a * 21.25 > uOmb.z * hdL + 0.04 ) { hdO = 1.0; break; } } diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.30, 0.38, 0.52 ), uOmb.w * hdO ); }` : ''}\n        diffuseColor.rgb *= 0.86;`)"),
  ("for (const [x, z, r] of curbs) hd.chunkGB('trim', x, z)", "hd.kindMat.trimG = hd.kindMat.trim; for (const [x, z, r] of curbs) hd.chunkGB(hd.GP.su(x, z) ? 'trimG' : 'trim', x, z)"),
  #   # il fiume passa SOTTO i ponti (niente schiuma a "bordo piscina") ed esce dalla mappa a ovest
  ("for (let i = 0; i < W * H; i++) { const t = G[Math.floor(i / W)][i % W]; dist[i] = isWater(t) ? 99 : 0; }",
   "hd.LIVELLO = -0.75; const hdSotto = new Uint8Array(W * H); for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) { const i = z * W + x, t = G[z][x]; if (isWater(t)) continue; const near = isWater(T(x - 1, z)) || isWater(T(x + 1, z)) || isWater(T(x - 2, z)) || isWater(T(x + 2, z)) || isWater(T(x, z - 1)) || isWater(T(x, z + 1)); if (near && (BRIDGES.has(i) || t === 'T' || t === 'X')) hdSotto[i] = 1; }\n  hd.sottoPonte = hdSotto;\n  for (let i = 0; i < W * H; i++) { const t = G[Math.floor(i / W)][i % W]; dist[i] = isWater(t) || hdSotto[i] ? 99 : 0; }"),
  ("wat[i] = isWater(t) ? 1 : 0; riv[i] = t === 'V' ? 1 : 0;", "wat[i] = isWater(t) || hdSotto[i] ? 1 : 0; riv[i] = t === 'V' || hdSotto[i] ? 1 : 0;"),
  # il sole basso sul mare: i riflessi hanno un tetto, sennò l'alone (bloom) li allarga su mezza città e la luce trema a ogni fotogramma
  (".replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\\nroughnessFactor = mix( 0.05, 0.75, hdFoam );')", ".replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\\nroughnessFactor = mix( mix( 0.05, 0.34, smoothstep( 18.0, 90.0, length( vViewPosition ) ) ), 0.75, hdFoam );')\n      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\\nreflectedLight.directSpecular = min( reflectedLight.directSpecular, vec3( 1.7 ) ); reflectedLight.indirectSpecular = min( reflectedLight.indirectSpecular, vec3( 1.1 ) );')"),
  # l'acqua sta 0,75 (quasi tre metri) sotto la strada: il suolo è bucato dove c'è acqua, muri e piloni li fa src/08_world_extra.js
  ("if ( hdT.g < 0.5 || vHdXZ.x < 0.0 ) discard;", ""),
  ("float hdS = max( hdD - 0.5, 0.0 );", "float hdSab = hdSabB * ( 1.0 - hdRiver ); float hdS = max( hdD - mix( 0.5, 1.55, hdSab ), 0.0 );"),
  # la battigia c'è solo dove c'è la spiaggia: contro i muri del porto l'acqua resta scura, con poca schiuma
  ("float hdRiver = 0.0, hdD = 0.0;", "float hdRiver = 0.0, hdD = 0.0, hdSabB = 0.0;"),
  ("hdD = hdDT.r * 12.0;\n", "hdD = hdDT.r * 12.0; hdSabB = smoothstep( 0.1, 0.7, hdDT.b );\n"),
  ("smoothstep( 1.8, 0.0, hdS ) * ( 1.0 - hdRiver );", "smoothstep( 1.8, 0.0, hdS ) * hdSab;"),
  ("mix( 1.0, 0.35, hdRiver );", "mix( 0.35, 1.0, hdSab );"),
  ("dd[i * 4 + 2] = v; dd[i * 4 + 3] = 255; }", "let sb = 0; const X = i % W, Z = (i / W) | 0; for (let j = -1; j <= 1 && !sb; j++) for (let k = -5; k <= 2; k++) if (T(X + k, Z + j) === 'B') { sb = 1; break; } dd[i * 4 + 2] = sb * 255; dd[i * 4 + 3] = 255; }"),
  (".replace('#include <map_fragment>', `#include <map_fragment>\n        vec4 hdDet = vec4( 0.5, 0.5, 0.5, 0.9 );",
   ".replace('#include <map_fragment>', `#include <map_fragment>\n        if ( texture2D( tType, ( floor( vHdXZ ) + 0.5 ) / uMap ).g > 0.5 ) discard;\n        vec4 hdDet = vec4( 0.5, 0.5, 0.5, 0.9 );"),
  ("outer.material = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); outer.receiveShadow = true;",
   """outer.material = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); outer.receiveShadow = true;
    hd.patch(outer.material, sh => { sh.uniforms.tType = GU.tType; sh.uniforms.uMap = GU.uMap;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nvarying vec2 vHdXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\\nvHdXZ = ( modelMatrix * vec4( transformed, 1.0 ) ).xz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nvarying vec2 vHdXZ; uniform sampler2D tType; uniform vec2 uMap;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          if ( vHdXZ.x >= uMap.x || ( vHdXZ.x > 0.0 && vHdXZ.y > 0.0 && vHdXZ.y < uMap.y ) || texture2D( tType, ( floor( clamp( vHdXZ, vec2( 0.0 ), uMap - 1.0 ) ) + 0.5 ) / uMap ).g > 0.5 ) discard;`);
    }, 'hd-outer');"""),
  ("const wgeo = new THREE.PlaneGeometry(W + 220, H + 300);", "const wgeo = new THREE.PlaneGeometry(W + 280, H + 300);"),
  ("water.position.set((W + 220) / 2 - 20 + 0.0, 0.014, H / 2);", "water.position.set((W + 280) / 2 - 80 + 0.0, hd.LIVELLO, H / 2); water.renderOrder = 1;"),
 ],
 'atto3/hd_33_luci.js': [
  # percorso della gara: i lampioni sul nastro si spengono e ne compaiono altri contro i palazzi (src/06c_pista.js)
  ("for (const [x, z, dx, dz] of lamps) { const m = hd.mtx(x, 0, z, 0, Math.atan2(dx, dz), 0); const gm = hd.chunkGB('metal', x, z); gm.add(poleGeo, m, pc); gm.add(headGeo, m, pc); hd.chunkGB('bulb', x, z).add(bulbGeo, m, [1, 1, 1]); }",
   "for (const k of 'GH') { hd.kindMat['metal' + k] = hd.kindMat.metal; hd.kindMat['bulb' + k] = hd.lampBulb; hd.kindOpt['bulb' + k] = { cast: false }; }\n    const palo = (x, z, dx, dz, k) => { const m = hd.mtx(x, 0, z, 0, Math.atan2(dx, dz), 0), gm = hd.chunkGB('metal' + k, x, z); gm.add(poleGeo, m, pc); gm.add(headGeo, m, pc); hd.chunkGB('bulb' + k, x, z).add(bulbGeo, m, [1, 1, 1]); };\n    for (const [x, z, dx, dz] of lamps) { const su = hd.GP.su(x, z); palo(x, z, dx, dz, su ? 'G' : ''); if (su && hd.GP.dist(x - dx * 0.8, z - dz * 0.8) > 1.85) palo(x - dx * 0.8, z - dz * 0.8, dx, dz, 'H'); }"),
  ("p.set(px, 0.03, pz); s.set(k, 1, k);", "p.set(px, 0.066, pz); s.set(k, 1, k);"),
  # lampade al sodio, più arancioni: è il look "poliziottesco adriatico"
  ("emissive: hd.col('#ffd08a')", "emissive: hd.col('#ffb050')"),
  ("gr.addColorStop(0, 'rgba(255,214,150,1)'); gr.addColorStop(0.25, 'rgba(255,190,120,0.55)'); gr.addColorStop(0.6, 'rgba(255,170,100,0.16)'); gr.addColorStop(1, 'rgba(255,160,90,0)');",
   "gr.addColorStop(0, 'rgba(255,196,118,1)'); gr.addColorStop(0.25, 'rgba(255,168,84,0.55)'); gr.addColorStop(0.6, 'rgba(255,146,64,0.16)'); gr.addColorStop(1, 'rgba(255,132,52,0)');"),
 ],
 'atto3/hd_37_anni80.js': [
  ("m.position.set(x, 0.0, z); m.rotation.y = -a;", "m.position.set(x, hd.LIVELLO - 0.03, z); m.rotation.y = -a;"), ("y0: 0.0 });", "y0: hd.LIVELLO - 0.03 });"),   # Asse Attrezzato: la sopraelevata resta in quota ed esce dal bordo ovest della mappa, verso Chieti e i piloni stanno di lato alla strada
  ("""      if (!free(x - 0.3, z - 0.3) || !free(x + 0.3, z + 0.3) || !free(x - 0.3, z + 0.3) || !free(x + 0.3, z - 0.3)) { if (i + 1 < pts.length && free(pts[i + 1][0], pts[i + 1][1])) { i -= 4; } continue; } // il pilone non sta mai in strada: provo la posizione dopo
      const [nx, nz] = side(i), ang = Math.atan2(nx, nz) + Math.PI / 2;
      g(x, z).add(pil, hd.mtx(x, (y - 0.3) / 2, z, 0, ang, 0, 1, y - 0.3, 1), CONC2);
      g(x, z).add(cap, hd.mtx(x, y - 0.3, z, 0, ang + Math.PI / 2, 0), CONC);""",
   """      const [nx, nz] = side(i), ang = Math.atan2(nx, nz) + Math.PI / 2;
      // il pilone non sta mai in strada: provo sotto il bordo dell'impalcato o sul marciapiede accanto, poi la posizione dopo
      const okP = (qx, qz) => { for (const [ox, oz] of [[-0.22, -0.22], [0.22, 0.22], [-0.22, 0.22], [0.22, -0.22]]) { const t = (typeof T === 'function') ? T(Math.floor(qx + ox), Math.floor(qz + oz)) : 'K'; if ('RPXTBQ'.includes(t)) return false; } return true; };
      let po = null; for (const o of [0, 0.6, -0.6, 0.9, -0.9, 1.25, -1.25]) if (okP(x + nx * o, z + nz * o)) { po = o; break; }
      if (po === null) { i -= 4; continue; }
      const px = x + nx * po, pz = z + nz * po, a0 = Math.min(-WD - 0.1, po - 0.25), a1 = Math.max(WD + 0.1, po + 0.25), cc = (a0 + a1) / 2;
      g(px, pz).add(pil, hd.mtx(px, (y - 0.3) / 2, pz, 0, ang, 0, 1, y - 0.3, 1), CONC2);
      g(x, z).add(cap, hd.mtx(x + nx * cc, y - 0.3, z + nz * cc, 0, ang, 0, (a1 - a0) / (2 * WD + 0.2), 1, 1), CONC); // pulvino di traverso, fino al pilone"""),
 ],
 'atto3/hd_10_core.js': [
  ("m.userData.hd = 1; scene.add(m); if (key.includes('@dem:'))", "m.userData.hd = 1; scene.add(m); if (/[GH]$/.test(kind)) { (H.garaM = H.garaM || { G: [], H: [] })[kind.slice(-1)].push(m); m.visible = kind.slice(-1) === 'G'; } if (key.includes('@dem:'))"),
  #   # telefoni: gli stessi tre livelli, ma tagliati sulla scheda grafica di un telefono
  ("  const H = {\n    D, PRESETS,", "  if (D.touch && matchMedia('(pointer:coarse)').matches) {\n    Object.assign(PRESETS.ultra, { px: 1.9e6, shadow: 2048, msaa: 2, lamps: 3, tilt: 0 });\n    Object.assign(PRESETS.alta, { px: 1.25e6, shadow: 1536, msaa: 2, lamps: 1, grain: 0 });\n    Object.assign(PRESETS.media, { px: 0.85e6, shadow: 1024 });\n  }\n  let ombre = null; try { ombre = localStorage.getItem('pc-ombre'); } catch (e) {}\n  const H = {\n    // PowerVR (Pixel 10): la mappa delle ombre manda in crash il driver. 'pc-ombre' 0 o 1 decide per tutti\n    noOmbre: ombre === '0' || ombre !== '1' && /PowerVR|Imagination/i.test(D.gpu || ''),\n    D, PRESETS,"),
  ("renderer.shadowMap.type = THREE.PCFSoftShadowMap;", "renderer.shadowMap.type = D.touch && matchMedia('(pointer:coarse)').matches ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;"),
 ],
 'atto3/hd_40_resa.js': [
  # nei filmati dell'alba il sole sta dove lo mette la scena (HDX.soleV)
  ("skyU.uSun.value.copy(sunDir);", "skyU.uSun.value.copy(hd.soleV || sunDir);"),
  ("skyU.uGlow.value = 0.5 + gold;", "skyU.uGlow.value = 0.5 + gold; if (hd.soleV) skyU.uSunC.value.multiplyScalar(0.4);"),
  # sul telefono la risoluzione automatica punta a 50 fotogrammi, non a 30, e non risale oltre il punto che ha già fatto faticare
  ("if (fps < 30 && hd.resScale > 0.56) setScale(Math.max(0.55, hd.resScale * (fps < 20 ? 0.8 : 0.88)));", "const tel = hd.D.touch, giu = tel ? 47 : 30;\n    if (fps < giu && hd.resScale > 0.56) { hd.tetto = hd.resScale * 0.97; hd.bene = 0; setScale(Math.max(0.55, hd.resScale * (fps < giu * 0.67 ? 0.8 : 0.9))); }"),
  ("else if (fps > 52 && hd.resScale < 1) setScale(Math.min(1, hd.resScale * 1.1));", "else if (fps > (tel ? 57 : 52) && hd.resScale < 1 && (!tel || (hd.bene = (hd.bene || 0) + 1) >= 4)) { const k = Math.min(tel ? hd.tetto || 1 : 1, hd.resScale * 1.1); if (k > hd.resScale * 1.02) setScale(k); hd.bene = 0; }"),
  ("hd.q = q; Object.assign(cfg, hd.PRESETS[q]); hd.resScale = 1;", "hd.q = q; Object.assign(cfg, hd.PRESETS[q]); hd.resScale = 1; hd.tetto = 1; hd.bene = 0; pool.forEach((l, i) => { l.visible = i < cfg.lamps; });"),

  # scena iniziale: con la telecamera libera niente sagoma azzurra dietro i palazzi
  ("if (S && S.inCar && night > 0.1) {", "if (S && S.inCar && night > 0.1 && !hd.fariSpenti) {"),
  ("if (!S || CINE) { silMat.opacity = 0; return; }", "if (!S || CINE || hd.dbgCam) { silMat.opacity = 0; silMat.visible = false; silA = 0; return; }"),
  ("const l = new THREE.PointLight(0xffc88a, 0, 5.5, 2);", "const l = new THREE.PointLight(0xffb060, 0, 5.5, 2);"),
  ("hd.exposure = 0.9 + night * 0.35;", "hd.exposure = 0.92 + night * 0.45;"),
  ("const g = S.inCar ? myCar : dino; addSil(g);", "const g = S.inCar ? myCar : dino; if (!g) { silMat.opacity = 0; return; } addSil(g);"),
  ("if (e.key === 'p' || e.key === 'P' || e.key === 'F10')", "if (e.key === 'F10')"),
  ("const ERA = { 1: {", "const ERA = { pc: { warm: 0.32, sat: 1.2, tint: [1.0, 0.965, 1.07], lift: [0.008, 0.004, 0.026] }, 1: {"),
  ("const era = ERA[ACT] || ERA[1]", "const era = ERA.pc"),
  # la telecamera può alzarsi e spostarsi per qualche secondo (la carica di Carminuccio): hd.alza e hd.sposta, sempre riportati a zero da chi li usa
  ("const tx = cam.position.x + lead.x,", "const tx = cam.position.x + lead.x + (hd.sposta || 0),"),
  ("hgt = cam.position.y * zoom;", "hgt = cam.position.y * zoom * (1 + (hd.alza || 0));"),
  # Atto V: fotografia scura (hd.scuroT dice quanto, da 0 a 1; sta in src/67c_atto5.js). Neri pieni, colori spenti, restano accesi i rossi e i lampioni
  ("uWarm: { value: 1 }, uTint:", "uWarm: { value: 1 }, uNoir: { value: 0 }, uCaldo: { value: 0.57 }, uTint:"),
  ("uHdr, uSat, uWarm; uniform vec3 uTint", "uHdr, uSat, uWarm, uNoir, uCaldo; uniform vec3 uTint"),
  ("col += uLift * ( 1.0 - col );", "col += uLift * ( 1.0 - col ) * ( 1.0 - uNoir );\n        if ( uNoir > 0.0 ) { float l2 = dot( col, vec3( 0.2126, 0.7152, 0.0722 ) ), caldo = smoothstep( 0.04, 0.3, col.r - max( col.g * 0.8, col.b ) ); col = mix( col, mix( vec3( l2 ) * vec3( 0.93, 1.0, 1.06 ), col, 0.3 + uCaldo * caldo ), uNoir ); }"),
  ("col = mix( col, col * col * ( 3.0 - 2.0 * col ), 0.18 );", "col = mix( col, col * col * ( 3.0 - 2.0 * col ), 0.18 + ( 0.62 - uCaldo * 0.5 ) * uNoir );"),
  ("1.0 - r2 * 1.25, uVig", "1.0 - r2 * ( 1.25 + 0.85 * uNoir ), uVig"),
  ("fu.uWarm.value = era.warm;", "fu.uWarm.value = era.warm; { const k = hd.scuroT ? hd.scuroT() : 0; hd.scuro = hd.dbgCam ? k : (hd.scuro || 0) + (k - (hd.scuro || 0)) * 0.06; if (hd.scuro < 0.002) hd.scuro = 0; fu.uNoir.value = hd.scuro; if (hd.scuro) { const g = 1 - Math.min(1, hd.night * 1.4); fu.uCaldo.value = 0.62 - 0.5 * g; fu.uExposure.value *= (1 + hd.scuro * (0.16 - 0.56 * g)) * (hd.luceT ? hd.luceT() : 1); if (cfg.grain) fu.uGrain.value = 0.03 + 0.035 * hd.scuro; } }"),
   ],
}
def mod(p):
    s = rd(p)
    for a, b in PATCH.get(p, []):
        n = s.count(a)
        if n != 1: raise SystemExit(f'patch {p}: trovato {n} volte → {a[:80]!r}')
        s = s.replace(a, b)
    return s

WORLD = ['src/05_world_head.js', 'atto3/base_build.js', 'src/06_world_three.js', 'src/06b_fuorisede.js', 'atto3/hd_10_core.js', 'src/06c_pista.js', 'atto3/hd_20_models.js',
         'atto3/base_terreno.js', 'src/07_world_base.js',
         'atto3/hd_30_palazzi.js', 'atto3/hd_31_suolo.js', 'atto3/hd_32_natura.js', 'atto3/hd_33_luci.js', 'atto3/hd_34_luoghi.js',
         'atto3/hd_36_pescara.js', 'atto3/hd_37_anni80.js', 'src/08_world_extra.js', 'src/08b_atto3.js', 'src/08c_atto4.js', 'src/08d_carcere.js', 'src/09_world_render.js', 'atto3/hd_40_resa.js', 'src/09y_ombre.js', 'src/09z_world_tail.js']
GAME = ['src/00_core.js', 'src/01_audio.js', 'src/02_tracce.js'] + WORLD + ['src/10_bridge.js', 'src/20_cars.js', 'src/30_people.js', 'src/40_world.js', 'src/45_traffico.js', 'src/46_treno.js', 'src/48_rampa.js',
         'src/50_combat.js', 'src/55_fuga.js', 'src/56_calesse.js', 'src/65_insegne.js', 'src/60_missions.js', 'src/62_baretto.js', 'src/62b_saraceno.js', 'src/63_atto2.js', 'src/63b_atto2.js', 'src/64_rapine.js', 'src/66_vita.js', 'src/67_atto3.js', 'src/67a_aeroporto.js', 'src/47_piloti.js', 'src/47b_gara.js', 'src/47d_tasti.js', 'src/47c_cruscotto.js', 'src/67b_atto4.js', 'src/67c_atto5.js', 'src/67d_evasione.js', 'src/67e_carica.js', 'src/68_vizi.js', 'src/68c_marisa.js', 'src/68d_eriberto.js', 'src/68e_persone.js', 'src/65b_garage.js', 'src/69b_sala.js', 'src/68b_impegni.js', 'src/69_azzardo.js', 'src/70_ui.js', 'src/72_tocco.js', 'src/74_intro.js', 'src/74b_film3.js', 'src/74c_film4.js', 'src/74d_film5.js', 'src/74e_aggiunte.js', 'src/75_freghete.js']
if len(sys.argv) > 1 and sys.argv[1] == '--world': GAME = ['src/00_core.js'] + WORLD + ['src/zz_preview.js']

fonts = []
for fam, wts, folder in [("Bungee", [400], "bungee"), ("Pixelify Sans", [400, 600, 700], "pixelify-sans")]:
    for w in wts:
        for sub in ["latin", "latin-ext"]:
            f = R / f"vendor/fonts/{folder}/files/{folder}-{sub}-{w}-normal.woff2"
            if not f.exists(): continue
            rng = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2199,U+25B6" if sub == "latin" else "U+0100-024F,U+1E00-1EFF,U+20A0-20AB,U+20AD-20CF"
            fonts.append(f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{w};font-display:block;src:url(data:font/woff2;base64,{base64.b64encode(f.read_bytes()).decode()}) format('woff2');unicode-range:{rng}}}")
game = "(()=>{\n" + "\n".join(f"/* ======== {p} ======== */\n" + mod(p) for p in GAME) + "\n})();"
import re as _re
for _m in _re.finditer(r"(?:filmato\([^;]*?|JUKE\.play\()'([a-zA-Z]+)'\)", game):
    if _m.group(1) not in ("notte", "napoli", "remix") and not _re.search(r"^\s*" + _m.group(1) + r":\s*\{ bpm", game, _re.M): print("MUSICA CHE NON ESISTE:", _m.group(0)[-60:])
game = game.replace("const MD=MAPDATA;", "const MD=" + rd('src/mapdata.json') + ";")
three = rd('vendor/three.min.js') + "\n" + rd('vendor/postfx.js') + "\n" + rd('vendor/hd_pre.js')
shell = rd('src/shell.html')
b64 = lambda p: base64.b64encode((R / p).read_bytes()).decode()
music = "\n".join(f'<script type="text/plain" id="mus-{k}">{b64(f"vendor/musica/{k}.mp3")}</script>' for k in ("notte", "napoli", "remix", "cavalli"))
out = shell.replace("{{COVER}}", "data:image/jpeg;base64," + b64("vendor/cover.jpg")).replace("{{MUSIC}}", music).replace("{{FONTS}}", "\n".join(fonts)).replace("{{THREE}}", three.replace("</script", "<\\/script")).replace("{{GAME}}", game.replace("</script", "<\\/script"))
(R / "out").mkdir(exist_ok=True)
(R / "out/pescara-crime.html").write_text(out, encoding="utf-8")
(R / "index.html").write_text(out, encoding="utf-8")   # la copia che si gioca
print("ok", len(out) // 1024, "KB")
