/* ---------- aggiunte di Pescara Crime al mondo HD (prima che le geometrie si uniscano) ---------- */
HDX.safe('Pescara Crime: cantieri e segnali', () => {
  const hd = HDX, C = h => hd.col(h), rgb = c => [c.r, c.g, c.b];
  const box = (kind, x0, y0, z0, x1, y1, z1, col) => hd.chunkGB(kind, (x0 + x1) / 2, (z0 + z1) / 2).box(x0, y0, z0, x1, y1, z1, rgb(col));
  /* il Ferro di Cavallo, luglio 1982: ancora in costruzione, ponteggi su tutte le facciate e una gru gialla nella corte */
  const FER = SPECIAL.filter(s => s.id && s.id.startsWith('ferro_'));
  const tubo = C('#9aa0a6'), tavola = C('#a07a4c'), giallo = C('#e9b824');
  for (const s of FER) {
    const b = BUILD.find(q => q.id === s.id); if (!b) continue;
    const X0 = b.x0 - 0.16, X1 = b.x1 + 1.16, Z0 = b.z0 - 0.16, Z1 = b.z1 + 1.16, H = b.fl * FL + 0.35;
    for (let x = X0; x <= X1 + 1e-3; x += 0.9) for (const z of [Z0, Z1]) box('metal', x - 0.015, 0, z - 0.015, x + 0.015, H, z + 0.015, tubo);
    for (let z = Z0; z <= Z1 + 1e-3; z += 0.9) for (const x of [X0, X1]) box('metal', x - 0.015, 0, z - 0.015, x + 0.015, H, z + 0.015, tubo);
    for (let y = FL; y <= H; y += FL) {
      box('trim', X0, y - 0.02, Z0 - 0.06, X1, y, Z0 + 0.06, tavola); box('trim', X0, y - 0.02, Z1 - 0.06, X1, y, Z1 + 0.06, tavola);
      box('trim', X0 - 0.06, y - 0.02, Z0, X0 + 0.06, y, Z1, tavola); box('trim', X1 - 0.06, y - 0.02, Z0, X1 + 0.06, y, Z1, tavola);
      box('metal', X0, y + 0.35, Z0 - 0.01, X1, y + 0.37, Z0 + 0.01, tubo); box('metal', X0, y + 0.35, Z1 - 0.01, X1, y + 0.37, Z1 + 0.01, tubo);
    }
  }
  const fw = BUILD.find(q => q.id === 'ferro_w'), fe = BUILD.find(q => q.id === 'ferro_e');
  if (fw && fe) {
    const cx = (fw.x1 + 1 + fe.x0) / 2, cz = fw.z0 + 3, mh = fw.fl * FL + 3.6;
    for (let y = 0; y < mh; y += 0.3) { box('metal', cx - 0.16, y, cz - 0.16, cx - 0.12, y + 0.3, cz + 0.16, giallo); box('metal', cx + 0.12, y, cz - 0.16, cx + 0.16, y + 0.3, cz + 0.16, giallo); box('metal', cx - 0.16, y + 0.14, cz - 0.16, cx + 0.16, y + 0.17, cz - 0.12, giallo); }
    box('metal', cx - 2, mh, cz - 0.1, cx + 6.5, mh + 0.22, cz + 0.1, giallo);
    box('metal', cx - 2.2, mh - 0.45, cz - 0.3, cx - 1.2, mh, cz + 0.3, C('#5b5f63'));
    box('metal', cx - 0.25, mh - 0.4, cz - 0.25, cx + 0.25, mh, cz + 0.25, C('#e8e4da'));
    box('metal', cx + 4.6, mh - 1.6, cz - 0.01, cx + 4.62, mh, cz + 0.01, C('#333'));
    box('trim', cx + 4.3, mh - 1.9, cz - 0.3, cx + 4.9, mh - 1.6, cz + 0.3, C('#8a8478'));
  }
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
      seg(q, -0.07, 0.0, 0.0, 0.03, q.a, q.b, 'trim', fascia);              // testata dell'impalcato sull'acqua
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
  }
});
