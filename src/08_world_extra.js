/* ---------- aggiunte di Pescara Crime al mondo HD (prima che le geometrie si uniscano) ---------- */
HDX.safe('Pescara Crime: cantieri e segnali', () => {
  const hd = HDX, C = h => hd.col(h), rgb = c => [c.r, c.g, c.b];
  const box = (kind, x0, y0, z0, x1, y1, z1, col) => hd.chunkGB(kind, (x0 + x1) / 2, (z0 + z1) / 2).box(x0, y0, z0, x1, y1, z1, rgb(col));
  /* il Ferro di Cavallo, luglio 1982: ancora in costruzione, ponteggi su tutte le facciate e una gru gialla nella corte */
  // il cantiere e la vita del palazzo stanno in due gruppi: nel 1982 si vede il primo, dal 1984 il secondo (hd.ferro)
  const gruppo = () => { const g = {}; return { box: (kind, x0, y0, z0, x1, y1, z1, c) => (g[kind] = g[kind] || new hd.GB({ color: true })).box(x0, y0, z0, x1, y1, z1, rgb(c)), fine: () => { const G = new THREE.Group(); G.userData.hd = 1; for (const k in g) { const m = new THREE.Mesh(g[k].geometry(), hd.kindMat[k]); m.castShadow = m.receiveShadow = true; m.userData.hd = 1; G.add(m); } scene.add(G); return G; } }; };
  const cant = gruppo(), cbox = cant.box, vita = gruppo();
  const FER = SPECIAL.filter(s => s.id && s.id.startsWith('ferro_'));
  const tubo = C('#9aa0a6'), tavola = C('#a07a4c'), giallo = C('#e9b824');
  for (const s of FER) {
    const b = BUILD.find(q => q.id === s.id); if (!b) continue;
    const X0 = b.x0 - 0.16, X1 = b.x1 + 1.16, Z0 = b.z0 - 0.16, Z1 = b.z1 + 1.16, H = b.fl * FL + 0.35;
    for (let x = X0; x <= X1 + 1e-3; x += 0.9) for (const z of [Z0, Z1]) cbox('metal', x - 0.015, 0, z - 0.015, x + 0.015, H, z + 0.015, tubo);
    for (let z = Z0; z <= Z1 + 1e-3; z += 0.9) for (const x of [X0, X1]) cbox('metal', x - 0.015, 0, z - 0.015, x + 0.015, H, z + 0.015, tubo);
    for (let y = FL; y <= H; y += FL) {
      cbox('trim', X0, y - 0.02, Z0 - 0.06, X1, y, Z0 + 0.06, tavola); cbox('trim', X0, y - 0.02, Z1 - 0.06, X1, y, Z1 + 0.06, tavola);
      cbox('trim', X0 - 0.06, y - 0.02, Z0, X0 + 0.06, y, Z1, tavola); cbox('trim', X1 - 0.06, y - 0.02, Z0, X1 + 0.06, y, Z1, tavola);
      cbox('metal', X0, y + 0.35, Z0 - 0.01, X1, y + 0.37, Z0 + 0.01, tubo); cbox('metal', X0, y + 0.35, Z1 - 0.01, X1, y + 0.37, Z1 + 0.01, tubo);
    }
  }
  const fw = BUILD.find(q => q.id === 'ferro_w'), fe = BUILD.find(q => q.id === 'ferro_e');
  if (fw && fe) {
    const cx = (fw.x1 + 1 + fe.x0) / 2, cz = fw.z0 + 3, mh = fw.fl * FL + 3.6;
    for (let y = 0; y < mh; y += 0.3) { cbox('metal', cx - 0.16, y, cz - 0.16, cx - 0.12, y + 0.3, cz + 0.16, giallo); cbox('metal', cx + 0.12, y, cz - 0.16, cx + 0.16, y + 0.3, cz + 0.16, giallo); cbox('metal', cx - 0.16, y + 0.14, cz - 0.16, cx + 0.16, y + 0.17, cz - 0.12, giallo); }
    cbox('metal', cx - 2, mh, cz - 0.1, cx + 6.5, mh + 0.22, cz + 0.1, giallo);
    cbox('metal', cx - 2.2, mh - 0.45, cz - 0.3, cx - 1.2, mh, cz + 0.3, C('#5b5f63'));
    cbox('metal', cx - 0.25, mh - 0.4, cz - 0.25, cx + 0.25, mh, cz + 0.25, C('#e8e4da'));
    cbox('metal', cx + 4.6, mh - 1.6, cz - 0.01, cx + 4.62, mh, cz + 0.01, C('#333'));
    cbox('trim', cx + 4.3, mh - 1.9, cz - 0.3, cx + 4.9, mh - 1.6, cz + 0.3, C('#8a8478'));
  }
  if (fw && fe) {
    // 1984: panni stesi tra le due ali, gerani e gente ai balconi, sedie sotto casa
    const X0 = fw.x1 + 1, X1 = fe.x0, r = hd.rng(1984), PAN = ['#e9e4d6', '#c8475a', '#4a78b0', '#e0b04a', '#6b9a6a', '#f4f1ea', '#8a6bb0'].map(C), filo = C('#c9c9c9');
    for (const [z, y] of [[fw.z0 + 2.4, 5.2], [fw.z0 + 5.6, 3.7], [fw.z0 + 8.3, 6.1]]) {
      vita.box('metal', X0, y, z - 0.01, X1, y + 0.02, z + 0.01, filo);
      for (let x = X0 + 0.5; x < X1 - 0.8;) { const w = 0.28 + r() * 0.42, h = 0.35 + r() * 0.4; if (r() < 0.72) vita.box('cloth', x, y - h, z - 0.015, x + w, y, z + 0.015, PAN[Math.floor(r() * PAN.length)]); x += w + 0.1 + r() * 0.25; }
    }
    for (const [x, d] of [[X0, 1], [X1, -1]]) for (let z = fw.z0 + 1.2; z < fw.z1 - 2.5; z += 1.7) for (let f = 1; f < fw.fl; f++) {
      if (r() < 0.42) continue; const y = f * FL, a = Math.min(x, x + d * 0.42), b = Math.max(x, x + d * 0.42);
      vita.box('trim', a, y - 0.03, z - 0.5, b, y + 0.03, z + 0.5, C('#b9b2a4')); vita.box('metal', d > 0 ? b - 0.03 : a, y + 0.03, z - 0.5, d > 0 ? b : a + 0.03, y + 0.34, z + 0.5, C('#50565c'));
      if (r() < 0.6) vita.box('trim', d > 0 ? b - 0.12 : a, y + 0.24, z - 0.36, d > 0 ? b + 0.03 : a + 0.12, y + 0.38, z + 0.1, C(r() < 0.6 ? '#c8372d' : '#3f7a3a'));
      if (r() < 0.22) { const px = x + d * 0.2, c = PAN[Math.floor(r() * PAN.length)]; vita.box('cloth', px - 0.09, y + 0.03, z + 0.18, px + 0.09, y + 0.42, z + 0.4, c); vita.box('trim', px - 0.07, y + 0.42, z + 0.22, px + 0.07, y + 0.58, z + 0.36, C('#d9a57c')); }
    }
    for (const [x, z] of [[X0 + 0.5, fw.z0 + 3.4], [X0 + 0.5, fw.z0 + 4.1], [X1 - 0.5, fw.z0 + 6.6]]) { vita.box('trim', x - 0.14, 0.2, z - 0.14, x + 0.14, 0.24, z + 0.14, C('#d9d4ca')); vita.box('metal', x - 0.14, 0, z - 0.14, x - 0.11, 0.5, z - 0.11, C('#777')); vita.box('metal', x + 0.11, 0, z + 0.11, x + 0.14, 0.2, z + 0.14, C('#777')); }
  }
  const gC = cant.fine(), gV = vita.fine(); hd.ferro = anno => { gC.visible = anno < 1984; gV.visible = anno >= 1984; }; hd.ferro(1982);
  /* paletti all'ingresso della corte: passa solo la Vespa */
  if (fw) { const z0 = fw.z0 - 2, ferro = C('#3b3f44'), bianco = C('#e8e4da'); for (const x of [20.2, 21.0, 22.0, 22.8]) { box('metal', x - 0.05, 0, z0 - 0.05, x + 0.05, 0.5, z0 + 0.05, ferro); box('metal', x - 0.055, 0.32, z0 - 0.055, x + 0.055, 0.4, z0 + 0.055, bianco); } }
  /* Ospedale Santo Spirito: croce rossa sul tetto e pensilina del pronto soccorso */
  const osp = BUILD.find(q => q.id === 'ospedale');
  if (osp) {
    const h = osp.fl * FL, cx = (osp.x0 + osp.x1 + 1) / 2, cz = osp.z0 + 1.5, R = C('#d62828'), Wt = C('#f4f1ea');
    box('trim', cx - 1.2, h + 0.12, cz - 0.9, cx + 1.2, h + 0.16, cz + 0.9, Wt);
    box('trim', cx - 0.8, h + 0.16, cz - 0.25, cx + 0.8, h + 0.2, cz + 0.25, R); box('trim', cx - 0.25, h + 0.16, cz - 0.8, cx + 0.25, h + 0.2, cz + 0.8, R);
    const d = POI.ospedale; if (d) { const px = d.x + 0.5, pz = d.z + 0.5; box('trim', px - 1.4, 1.25, pz - 0.6, px + 1.4, 1.32, pz + 0.6, Wt); for (const dx of [-1.3, 1.3]) box('metal', px + dx - 0.04, 0, pz + 0.5, px + dx + 0.04, 1.25, pz + 0.58, C('#6c7277')); }
  }
  /* Questura: asta con il tricolore */
  const q = BUILD.find(b => b.id === 'questura');
  if (q) { const h = q.fl * FL, x = q.x0 + 0.5, z = q.z0 + 0.5; box('metal', x - 0.02, h, z - 0.02, x + 0.02, h + 1.4, z + 0.02, C('#777')); for (let k = 0; k < 3; k++) box('cloth', x + 0.03 + k * 0.17, h + 1.0, z - 0.005, x + 0.2 + k * 0.17, h + 1.35, z + 0.005, C(['#1f8a4c', '#f4f4f0', '#c8323a'][k])); }
  /* le Poste e la banca: lesene di pietra, gradino, insegna sulla facciata, cassetta rossa */
  const targa = (testo, sf, w, h, x, y, z, ry) => { const c = hd.canvas(1024, 128), g = c.getContext('2d'); g.fillStyle = sf; g.fillRect(0, 0, 1024, 128); g.fillStyle = '#f3ead2'; g.font = 'bold 74px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(testo, 512, 68, 980);
    const t = hd.texture(c, { repeat: false }), m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, emissive: new THREE.Color(1, 1, 1), emissiveMap: t, emissiveIntensity: 0 }); hd.onTick(() => { m.emissiveIntensity = hd.night * 0.45; });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.rotation.y = ry; o.userData.hd = 1; scene.add(o); };
  const pst = BUILD.find(b => b.id === 'poste'), bnc = BUILD.find(b => b.id === 'banca'), pietra = C('#e6dcc6'), scura = C('#8d8474');
  if (pst) {
    const x = pst.x0, z0 = pst.z0, z1 = pst.z1 + 1, h = pst.fl * FL, zp = POI.poste.z + 0.5;
    for (let z = z0 + 0.14; z <= z1; z += (z1 - z0 - 0.28) / 6) box('trim', x - 0.12, 0, z - 0.11, x + 0.02, h * 0.86, z + 0.11, pietra);
    box('trim', x - 0.16, h * 0.86, z0 - 0.04, x + 0.02, h * 0.95, z1 + 0.04, pietra); box('trim', x - 0.1, 0, z0, x + 0.01, 0.12, z1, scura);
    box('trim', x - 0.06, 0, zp - 0.36, x + 0.02, 0.82, zp + 0.36, C('#3a2a1c')); box('trim', x - 0.14, 0.82, zp - 0.44, x + 0.02, 0.92, zp + 0.44, pietra); box('trim', x - 0.3, 0, zp - 0.46, x, 0.05, zp + 0.46, pietra);
    targa('POSTE E TELEGRAFI', '#1d3557', 3.6, 0.42, x - 0.17, h * 0.905 - 0.42, (z0 + z1) / 2, -Math.PI / 2);
    box('trim', x - 0.3, 0.16, zp + 0.95, x - 0.12, 0.52, zp + 1.17, C('#c8201e')); box('trim', x - 0.31, 0.42, zp + 0.99, x - 0.29, 0.45, zp + 1.13, C('#1a1a1a')); box('metal', x - 0.23, 0, zp + 1.04, x - 0.19, 0.16, zp + 1.08, C('#444'));
  }
  if (bnc) {
    const z = bnc.z0, x0 = bnc.x0, x1 = bnc.x1 + 1, h = bnc.fl * FL, xp = POI.banca.x + 0.5, col = new THREE.CylinderGeometry(0.09, 0.11, 1, 12);
    for (const d of [-1.5, -0.75, 0.75, 1.5]) hd.chunkGB('trim', xp + d, z).add(col, hd.mtx(xp + d, 0.62, z - 0.16, 0, 0, 0, 1, 1.24, 1), pietra);
    box('trim', xp - 1.8, 1.24, z - 0.3, xp + 1.8, 1.4, z + 0.02, pietra); box('trim', xp - 1.8, 0, z - 0.32, xp + 1.8, 0.05, z, pietra);
    box('trim', xp - 0.34, 0.05, z - 0.05, xp + 0.34, 0.9, z + 0.02, C('#5a4322')); for (const x of [x0 + 0.1, x1 - 0.1]) box('trim', x - 0.12, 0, z - 0.08, x + 0.12, h, z + 0.02, pietra);
    targa('BANCA DEL LITORALE', '#214a36', 3.4, 0.36, xp, 1.62, z - 0.09, Math.PI);
  }
  /* casello dell'autostrada A25 in fondo all'Asse Attrezzato */
  {
    const z0 = RZ1 + 2, x0 = 1.2, Hc = 1.5, cem = C('#b9b4aa'), verde = C('#1b7a46');
    box('trim', x0 - 0.6, Hc, z0 - 0.9, x0 + 2.2, Hc + 0.18, z0 + 2.9, C('#d9d4ca'));
    for (const z of [z0 - 0.7, z0 + 1, z0 + 2.7]) { box('trim', x0 + 0.6, 0, z - 0.25, x0 + 1.0, Hc, z + 0.25, cem); box('trim', x0 + 0.45, 0, z - 0.3, x0 + 1.15, 0.9, z + 0.3, C('#e8e4da')); }
    box('trim', x0 - 0.55, Hc + 0.18, z0 - 0.88, x0 + 2.15, Hc + 0.5, z0 - 0.84, verde);
    const c = hd.canvas(512, 128), g = c.getContext('2d'); g.fillStyle = '#1b7a46'; g.fillRect(0, 0, 512, 128); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 112);
    g.fillStyle = '#fff'; g.font = 'bold 58px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A25 · ROMA  ·  A14', 256, 66);
    const m = new THREE.MeshStandardMaterial({ map: hd.texture(c, { repeat: false }), roughness: 0.6, emissive: new THREE.Color(1, 1, 1), emissiveMap: hd.texture(c, { repeat: false }), emissiveIntensity: 0, side: THREE.DoubleSide });
    hd.onTick(() => { m.emissiveIntensity = hd.night * 0.3; });
    const s = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), m); s.position.set(x0 + 0.8, Hc + 0.6, z0 - 0.8); s.rotation.y = Math.PI / 2; s.userData.hd = 1; scene.add(s);
  }
  /* ponti sul Pescara: parapetti veri dove l'impalcato confina con l'acqua (fanno ombra sul fiume),
     ringhiera d'acciaio sul ponte della ferrovia; il fiume, sotto, continua senza "bordo piscina" */
  {
    const isW = t => t === 'V' || t === 'S';
    const sotto = hd.sottoPonte;
    const deck = (x, z) => x >= 0 && z >= 0 && x < W && z < H && (sotto ? sotto[z * W + x] === 1 : BRIDGES.has(z * W + x));
    const isRail = (x, z) => { const t = G[z][x]; return t === 'T' || t === 'X'; };
    const cls = C('#cfc6b6'), cap = C('#ebe5d9'), fascia = C('#7d776c'), acc = C('#46505a');
    const runs = [];
    for (let x = 0; x < W; x++) for (const sd of [-1, 1]) {
      let a = -1;
      for (let z = 0; z <= H; z++) { const ok = z < H && deck(x, z) && isW(T(x + sd, z)); if (ok && a < 0) a = z; if (!ok && a >= 0) { runs.push({ v: true, L: sd > 0 ? x + 1 : x, a, b: z, sd, r: isRail(x, a) }); a = -1; } }
    }
    for (let z = 0; z < H; z++) for (const sd of [-1, 1]) {
      let a = -1;
      for (let x = 0; x <= W; x++) { const ok = x < W && deck(x, z) && isW(T(x, z + sd)); if (ok && a < 0) a = x; if (!ok && a >= 0) { runs.push({ v: false, L: sd > 0 ? z + 1 : z, a, b: x, sd, r: isRail(a, z) }); a = -1; } }
    }
    // pezzo lungo il bordo: u = coordinata lungo, [p0,p1] = spessore verso l'interno (p) o verso l'acqua
    const seg = (q, p0, p1, y0, y1, u0, u1, kind, col) => {
      const A = q.L - q.sd * p0, B = q.L - q.sd * p1, lo = Math.min(A, B), hi = Math.max(A, B);
      if (q.v) box(kind, lo, y0, u0, hi, y1, u1, col); else box(kind, u0, y0, lo, u1, y1, hi, col);
    };
    for (const q of runs) {
      seg(q, -0.07, 0.0, -0.17, 0.03, q.a, q.b, 'trim', fascia);            // testata dell'impalcato sull'acqua
      if (!q.r) {
        seg(q, 0.0, 0.075, 0.0, 0.16, q.a, q.b, 'trim', cls);               // parapetto in cemento
        seg(q, -0.01, 0.085, 0.16, 0.185, q.a, q.b, 'trim', cap);           // copertina
      } else {
        seg(q, 0.0, 0.03, 0.2, 0.225, q.a, q.b, 'metal', acc);              // corrimano
        seg(q, 0.0, 0.025, 0.1, 0.115, q.a, q.b, 'metal', acc);
        for (let u = q.a + 0.1; u < q.b; u += 0.5) seg(q, 0.0, 0.03, 0.0, 0.225, u, u + 0.035, 'metal', acc);
      }
    }
    hd.ponti = runs.length;
    /* il fiume scorre sotto il piano della città (hd.LIVELLO): soletta e pile dei ponti, muri di banchina, battigia */
    const LV = hd.LIVELLO, FD = LV - 0.55;
    const inM = (x, z) => x >= 0 && z >= 0 && x < W && z < H, ty = (x, z) => G[Math.max(0, Math.min(H - 1, z))][Math.max(0, Math.min(W - 1, x))];
    const wet = (x, z) => isW(ty(x, z)) || ty(x, z) === 'Q' || deck(x, z);
    const pila = new THREE.CylinderGeometry(0.17, 0.2, 1, 10), cPila = C('#a59d8f'), cSol = C('#8b8579'), ferro = C('#59606a');
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (deck(x, z) && !deck(x - 1, z)) {
      let b = x; while (deck(b + 1, z)) b++; b++;
      const r = isRail(x, z);
      box(r ? 'metal' : 'trim', x, r ? -0.2 : -0.17, z, b, -0.03, z + 1, r ? ferro : cSol);
      // una pila ogni tre caselle, mai attaccata alla riva
      if (z % 3 === 1 && [-1, 1].every(d => { for (let q = x; q < b; q++) if (!deck(q, z + d)) return false; return true; })) {
        for (const px of [x + 0.3, b - 0.3]) hd.chunkGB('trim', px, z).add(pila, hd.mtx(px, (FD - 0.17) / 2, z + 0.5, 0, 0, 0, 1, -0.17 - FD, 1), cPila);
        box('trim', x + 0.06, -0.3, z + 0.32, b - 0.06, -0.17, z + 0.68, cPila);
      }
    }
    // muri: pietra chiara sopra, cemento bagnato e alghe al pelo dell'acqua
    const muro = [[0.0, -0.09, C('#d2c8b6'), 0.05], [-0.09, LV + 0.2, C('#a79f90'), 0], [LV + 0.2, LV + 0.07, C('#77766a'), 0], [LV + 0.07, FD, C('#3f4a3c'), 0]];
    const parete = (v, L, sd, a, b) => { for (const [y1, y0, col, sp] of muro) { const A = L, B = L + sd * (0.03 + sp), lo = Math.min(A, B), hi = Math.max(A, B); if (v) box('trim', lo, y0, a, hi, y1 + (sp ? 0.012 : 0), b, col); else box('trim', a, y0, lo, b, y1 + (sp ? 0.012 : 0), hi, col); } };
    const fuori = 60; // oltre il bordo della mappa la riva continua dritta
    for (let x = 0; x < W; x++) for (const sd of [-1, 1]) { let a = null; for (let z = 0; z <= H; z++) { const ok = z < H && inM(x + sd, z) && !wet(x, z) && ty(x, z) !== 'B' && wet(x + sd, z); if (ok && a === null) a = z; if ((!ok || z - a >= 12) && a !== null) { parete(true, sd > 0 ? x + 1 : x, sd, a === 0 ? -fuori : a, z === H ? H + fuori : z); a = ok ? z : null; } } }
    for (let z = 0; z < H; z++) for (const sd of [-1, 1]) { let a = null; for (let x = 0; x <= W; x++) { const ok = x < W && inM(x, z + sd) && !wet(x, z) && ty(x, z) !== 'B' && wet(x, z + sd); if (ok && a === null) a = x; if ((!ok || x - a >= 12) && a !== null) { parete(false, sd > 0 ? z + 1 : z, sd, a === 0 ? -fuori : a, x); a = ok ? x : null; } } }
    // pontili dei trabocchi: bordo di legno e pali
    const legno = C('#6b4a2c'), palo = new THREE.CylinderGeometry(0.05, 0.05, 1.3, 6);
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (ty(x, z) === 'Q') { box('trim', x, -0.1, z, x + 1, -0.02, z + 1, legno); for (const [dx, dz] of [[0.08, 0.08], [0.92, 0.92], [0.92, 0.08], [0.08, 0.92]]) hd.chunkGB('trim', x, z).add(palo, hd.mtx(x + dx, -0.66, z + dz), legno); }
    // spiaggia: la sabbia scende sotto il mare (stesso materiale del suolo, preso da una casella di sabbia vicina)
    const PO = [], UV = [], CO = [], OF = [], PEN = 0.48, sab = (x, z) => ty(x, z) === 'B';
    const dSab = (x, z) => { let m = 9; for (let j = Math.floor(z) - 3; j <= Math.floor(z) + 3; j++) for (let i = Math.floor(x) - 3; i <= Math.floor(x) + 3; i++) if (i < W && sab(i, j)) { const ex = Math.max(i - x, 0, x - i - 1), ez = Math.max(j - z, 0, z - j - 1); m = Math.min(m, Math.hypot(ex, ez)); } return m; };
    for (let z = -40; z < H + 40; z++) for (let x = 0; x < W; x++) {
      if (!isW(ty(x, z))) continue; let near = false, ox = 0, oz = 0;
      for (let k = 1; k < 3 && !near; k++) for (const [dx, dz] of [[-k, 0], [0, -k], [0, k], [k, 0], [-k, -k], [-k, k], [k, k], [k, -k]]) if (x + dx < W && sab(x + dx, z + dz) && (k < 2 || 'SB'.includes(ty(x + dx / 2, z + dz / 2)))) { near = true; ox = dx; oz = dz; break; }
      if (!near) continue; const zz = Math.max(0, Math.min(H - 1, z + oz)) - z; oz = zz;
      const N = 2, p = (i, j) => { const px = x + i / N, pz = z + j / N, d = dSab(px, pz); return [px, d > 8 ? FD : -d * PEN, pz, d]; };
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (const [u, v] of [[i, j], [i, j + 1], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i + 1, j]]) { const q = p(u, v), c = 1 - 0.45 * Math.max(0, Math.min(1, (q[3] - 0.6) / 0.7)); PO.push(q[0], q[1], q[2]); UV.push((x + ox + 0.02 + 0.96 * (q[0] - x)) / W, 1 - (z + oz + 0.02 + 0.96 * (q[2] - z)) / H); CO.push(c, c * 0.98, c * 0.94); OF.push(ox, oz); }
    }
    if (PO.length) {
      const g = new THREE.BufferGeometry(), at = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); at('position', PO, 3); at('uv', UV, 2); at('color', CO, 3); at('aOff', OF, 2); g.computeVertexNormals();
      const m = hd.dbgGround.mkGround(hd.cfg.detail && hd.gl2, false, true); m.vertexColors = true; m.side = THREE.DoubleSide;
      hd.patch(m, sh => { sh.vertexShader = sh.vertexShader.replace('varying vec2 vHdXZ;', 'varying vec2 vHdXZ; attribute vec2 aOff;').replace('( modelMatrix * vec4( transformed, 1.0 ) ).xz;', '( modelMatrix * vec4( transformed, 1.0 ) ).xz; vHdXZ += aOff;'); }, 'hd-battigia');
      const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.userData.hd = 1; scene.add(o); hd.battigia = o;
    }
  }
});
