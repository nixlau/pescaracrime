/* ---------- Atto III (1986): aeroporto, bisca del lungofiume, comunità sui Colli, un pezzo di Roma ---------- */
HDX.safe('Pescara Crime: Atto III', () => {
  const hd = HDX, C = h => hd.col(h), rgb = c => [c.r, c.g, c.b];
  const box = (kind, x0, y0, z0, x1, y1, z1, col) => hd.chunkGB(kind, (x0 + x1) / 2, (z0 + z1) / 2).box(x0, y0, z0, x1, y1, z1, rgb(typeof col === 'string' ? C(col) : col));
  const BL = hd.BLOCCHI = new Set(), blocca = (x0, z0, x1, z1) => { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) BL.add(z * W + x); };
  const targa = (testo, sf, w, h, x, y, z, ry, o) => { o = o || {}; const c = hd.canvas(1024, Math.round(1024 * h / w)), g = c.getContext('2d'), R = testo.split('\n'), H1 = c.height; g.fillStyle = sf; g.fillRect(0, 0, 1024, H1); if (o.bordo) { g.strokeStyle = o.bordo; g.lineWidth = 12; g.strokeRect(10, 10, 1004, H1 - 20); }
    g.fillStyle = o.col || '#f3ead2'; g.font = 'bold ' + Math.round(H1 / R.length * .62) + 'px ' + (o.font || 'Arial, sans-serif'); g.textAlign = 'center'; g.textBaseline = 'middle'; R.forEach((r, i) => g.fillText(r, 512, H1 * (i + .53) / R.length, 960));
    const t = hd.texture(c, { repeat: false }), m = new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: new THREE.Color(1, 1, 1), emissiveMap: t, emissiveIntensity: 0, side: THREE.DoubleSide }); hd.onTick(() => { m.emissiveIntensity = hd.night * (o.luce || .45); });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.rotation.set(o.rx || 0, ry || 0, 0, 'YXZ'); q.userData.hd = 1; scene.add(q); return q; };
  /* rete con paletti lungo una riga di caselle: si vede e ferma */
  const rete = (x0, z0, x1, z1, alt) => { const o = z0 === z1, H1 = alt || 1.05; blocca(Math.floor(Math.min(x0, x1)), Math.floor(Math.min(z0, z1)), Math.floor(Math.max(x0, x1 - .01)), Math.floor(Math.max(z0, z1 - .01)));
    const n = Math.round(Math.hypot(x1 - x0, z1 - z0)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; box('metal', x - .03, 0, z - .03, x + .03, H1, z + .03, '#8c9196'); }
    for (const y of [.08, .32, .56, .8, H1 - .04]) box('metal', o ? x0 : x0 - .008, y, o ? z0 - .008 : z0, o ? x1 : x0 + .008, y + .018, o ? z0 + .008 : z1, '#9aa0a5');
    for (let i = 0; i < n * 4; i++) { const x = x0 + (x1 - x0) * (i + .5) / (n * 4), z = z0 + (z1 - z0) * (i + .5) / (n * 4); box('metal', x - .006, .08, z - .006, x + .006, H1 - .04, z + .006, '#8f959a'); } };
  const edif = id => BUILD.find(b => b.id === id);
  /* confini: la città finisce qui, oltre c'è solo bosco */
  blocca(64, HP, W - 1, HP + 1);
  /* ===== aeroporto ===== */
  const A = HP - 14, asf = C('#3a3c41'), asf2 = C('#4b4d52'), bia = C('#e9e6dc'), gia = C('#e3b52c');
  box('trim', 14, .004, A + 5, 57, .022, A + 11, asf2); for (const x of [9, 54]) box('trim', x, .004, A + 9, x + 3, .02, A + 13, asf2); box('trim', 9, .004, A + 9, 14, .02, A + 11, asf2); box('trim', 3, .004, A + 13, 63, .024, A + 16, asf);
  for (let x = 14; x < 50; x += 1.7) box('trim', x, .02, A + 14.44, x + .95, .03, A + 14.56, bia);
  for (const x of [4, 60.4]) for (let i = 0; i < 6; i++) box('trim', x, .02, A + 13.25 + i * .44, x + 1.6, .03, A + 13.49 + i * .44, bia);
  for (const z of [A + 13.06, A + 15.86]) box('trim', 3.3, .02, z, 62.7, .03, z + .07, bia);
  box('trim', 10.45, .018, A + 9.4, 10.55, .028, A + 13.6, gia); box('trim', 10.45, .018, A + 9.4, 50, .028, A + 9.5, gia); box('trim', 55.45, .018, A + 9.4, 55.55, .028, A + 13.6, gia); for (const x of [22, 35, 48]) box('trim', x - .04, .018, A + 6.6, x + .04, .028, A + 9.4, gia);
  for (let x = 4; x < 63; x += 3) for (const z of [A + 12.7, A + 16.3]) { box('trim', x - .05, 0, z - .05, x + .05, .12, z + .05, '#50555a'); box('bulb', x - .045, .12, z - .045, x + .045, .19, z + .045, '#ffe9b0'); }
  rete(14, A + 4.99, 26, A + 4.99); rete(47, A + 4.99, 50, A + 4.99); rete(52, A + 4.99, 59, A + 4.99); rete(59.5, A + 2, 59.5, A + 5); rete(3, A + 5.5, 14, A + 5.5); /* a ovest la rete sta più in basso: sopra c'è il campo dietro il carcere */ rete(59, A + 2.5, 64, A + 2.5);
  rete(2.5, A + 5, 2.5, A + 18); rete(63.5, A + 2, 63.5, A + 18); rete(3, A + 18.5, 64, A + 18.5);
  /* varco merci: sbarra alzata e gabbiotto */
  box('trim', 49.2, 0, A + 3.2, 49.95, 1.05, A + 4.3, '#d8d2c2'); box('trim', 49.12, 1.05, A + 3.1, 50.05, 1.13, A + 4.4, '#8a3b2e'); box('metal', 52.05, 0, A + 3.9, 52.2, .8, A + 4.05, '#777'); for (let i = 0; i < 5; i++) box('trim', 52.09, .8 + i * .34, A + 3.94, 52.16, 1.14 + i * .34, A + 4.01, i % 2 ? '#e9e6dc' : '#c8281e');
  targa('MERCI', '#214a86', 1.5, .34, 51, 1.7, A + 3.1, 0, {}); 
  const ter = edif('aeroporto');
  if (ter) { const h = ter.fl * FL, xm = (ter.x0 + ter.x1 + 1) / 2; targa('AEROPORTO DI PESCARA', '#123a66', 7, .62, xm, h + .5, A + 4.6, 0, { luce: .8 }); targa('AEROPORTO DI PESCARA', '#123a66', 7, .62, xm, h + .5, A + 3.35, Math.PI, { luce: .8 });
    box('metal', xm - 3.4, h, A + 3.9, xm - 3.3, h + .8, A + 4, '#777'); box('metal', xm + 3.3, h, A + 3.9, xm + 3.4, h + .8, A + 4, '#777');
    // pensilina lato piazzale, nastro bagagli all'aperto, torre di controllo
    box('trim', 27, 1.15, A + 5, 46, 1.23, A + 6.1, '#c9c4b6'); for (let x = 27.5; x < 46; x += 3) box('metal', x - .04, 0, A + 5.95, x + .04, 1.15, A + 6.03, '#7a8085');
    const tx = 44.2, tz = A + 4; box('trim', tx - .8, h, tz - .75, tx + .8, h + 2.3, tz + .75, '#d6cfbf'); box('metal', tx - 1.05, h + 2.3, tz - 1, tx + 1.05, h + 2.42, tz + 1, '#555b61'); box('bulb', tx - .95, h + 2.42, tz - .9, tx + .95, h + 2.95, tz + .9, '#bfe8d8'); box('trim', tx - 1.1, h + 2.95, tz - 1.05, tx + 1.1, h + 3.1, tz + 1.05, '#a33b2c'); box('metal', tx - .02, h + 3.1, tz - .02, tx + .02, h + 4.3, tz + .02, '#c0342a'); }
  /* manica a vento */
  box('metal', 18.97, 0, A + 11.97, 19.03, 1.9, A + 12.03, '#c9c9c9'); for (let i = 0; i < 5; i++) box('cloth', 19.05 + i * .22, 1.72 - i * .02, A + 11.88 + i * .015, 19.27 + i * .22, 1.94 - i * .035, A + 12.12 - i * .015, i % 2 ? '#f0ede4' : '#e0532a');
  /* scaletta e casse sul piazzale */
  for (const [x, z, c] of [[16.4, A + 6, '#b5832f'], [17.1, A + 6.1, '#8b6a3a'], [16.7, A + 6.9, '#a87a35'], [54.7, A + 6.2, '#6d7378'], [55.3, A + 6.2, '#6d7378']]) box('trim', x - .28, 0, z - .28, x + .28, .5, z + .28, c);
  /* ===== la bisca: circolo ricreativo ===== */
  const bis = edif('bisca');
  if (bis) { const z = bis.z1 + 1, xp = POI.bisca.x + .5, x0 = bis.x0, x1 = bis.x1 + 1; box('trim', x0, 0, z, x1, .5, z + .05, '#4a1f2a'); box('trim', xp - .36, 0, z, xp + .36, .95, z + .07, '#2a1712'); box('trim', xp - .06, .5, z + .06, xp + .06, .56, z + .1, '#d9b24a');
    box('cloth', xp - .8, 1.05, z, xp + .8, 1.12, z + .7, '#7a1730'); box('cloth', xp - .8, .93, z + .66, xp + .8, 1.08, z + .7, '#d9b24a'); for (const d of [-.74, .74]) box('metal', xp + d - .02, 0, z + .64, xp + d + .02, 1.05, z + .68, '#c9a94a'); box('cloth', xp - .34, 0, z + .05, xp + .34, .015, z + .95, '#8a1a34');
    targa('CIRCOLO LUNGOFIUME', '#4a1022', 3.4, .4, (x0 + x1) / 2, 1.55, z + .07, 0, { col: '#ffd98a', bordo: '#d9b24a', luce: 1.1, font: 'Georgia, serif' }); targa('CARTE · BILIARDO · SOLO SOCI', '#1d1216', 2.4, .2, (x0 + x1) / 2, 1.25, z + .06, 0, { col: '#e8dcc0' }); }
  /* ===== la comunità sui Colli: recinto basso, orto, panca ===== */
  const com = edif('comunita');
  if (com) { const x = com.x0, zp = POI.comunita.z + .5; targa('CASA DEI COLLI', '#e8e0cc', 1.9, .32, x - .06, 1.15, zp, -Math.PI / 2, { col: '#3f5a34', font: 'Georgia, serif' }); box('trim', x - .06, 0, zp - .32, x + .02, .85, zp + .32, '#4f6b43'); box('trim', x - .42, .24, zp + .8, x - .16, .3, zp + 1.7, '#7a5a38'); for (const d of [.85, 1.6]) box('trim', x - .4, 0, zp + d, x - .18, .24, zp + d + .06, '#5a4228');
    for (let i = 0; i < 5; i++) for (let k = 0; k < 6; k++) { const px = com.x0 + .4 + k * .75, pz = com.z1 + 1.35 + i * .28; if (T(Math.floor(px), Math.floor(pz)) === 'F') box('trim', px - .08, 0, pz - .08, px + .08, .16, pz + .08, i % 2 ? '#4f7a35' : '#6a8f3c'); } }
  /* ===== Roma, Via Tiburtina ===== */
  const Q = HP + 12, tufo = C('#b08256'), tufo2 = C('#99704a'), ombra = C('#7d5b3c'), zA = Q + 17.5;
  blocca(3, Q, 3, Q + 26); blocca(61, Q, 62, Q + 26); blocca(3, Q, 62, Q); blocca(3, Q + 26, 62, Q + 26);
  { // l'acquedotto: arcate vere sopra le strade, con un tratto crollato
    const r = hd.rng(86), P0 = 5.5, crollo = k => k === 5 || k === 6;
    for (let k = 0; k < 19; k++) { const x = P0 + k * 3; if (x > 60) break; const hP = crollo(k) ? 1.1 + r() * .9 : 2.5; box('trim', x - .45, 0, zA - .5, x + .45, .3, zA + .5, tufo2); box('trim', x - .38, .3, zA - .42, x + .38, hP, zA + .42, tufo); if (!crollo(k)) box('trim', x - .44, 2.4, zA - .47, x + .44, 2.52, zA + .47, tufo2); BL.add(Math.floor(zA) * W + Math.floor(x));
      if (k < 18 && x + 3 < 60.6 && !crollo(k) && !crollo(k + 1)) { const xm = x + 1.5, N = 9, R1 = 1.12; for (let i = 0; i < N; i++) { const a0 = Math.PI * i / N, a1 = Math.PI * (i + 1) / N, xa = xm - Math.cos(a0) * R1, xb = xm - Math.cos(a1) * R1, y = 2.5 + Math.min(Math.sin(a0), Math.sin(a1)) * R1; box('trim', xa, y, zA - .42, xb + .001, 3.86, zA + .42, i % 2 ? tufo : tufo2); }
        box('trim', x - .45, 3.86, zA - .5, x + 3.45, 3.98, zA + .5, ombra); box('trim', x - .45, 3.98, zA - .45, x + 3.45, 4.5, zA - .28, tufo); box('trim', x - .45, 3.98, zA + .28, x + 3.45, 4.5, zA + .45, tufo); box('trim', x - .45, 3.98, zA - .28, x + 3.45, 4.02, zA + .28, C('#5f6b45')); }
      else if (!crollo(k)) box('trim', x - .45, 2.5, zA - .42, x + .45, 3.2 + r() * 1.2, zA + .42, tufo); }
    for (let i = 0; i < 26; i++) { const x = 20 + r() * 6, z = zA + (r() - .5) * 2.6, s = .1 + r() * .22; if (T(Math.floor(x), Math.floor(z)) === 'F') box('trim', x - s, 0, z - s, x + s, s * 1.3, z + s, r() < .5 ? tufo : tufo2); } }
  { // l'autorimessa: rete, cancello, gabbiotto del guardiano, tettoia, caveau dietro la porta di ferro
    const zf = Q + 11, aut = edif('tiburtina'); rete(26, zf - .01, 31, zf - .01, 1.2); rete(34, zf - .01, 42, zf - .01, 1.2); for (const x of [31, 34]) { box('trim', x - .16, 0, zf - .3, x + .16, 1.7, zf + .02, '#c9b28a'); box('bulb', x - .1, 1.7, zf - .24, x + .1, 1.9, zf - .04, '#ffd9a0'); }
    targa('AUTORIMESSA TIBURTINA', '#7a1a14', 3.2, .42, 32.5, 2.2, zf - .14, 0, { col: '#ffe9c4', bordo: '#ffe9c4', luce: .9 }); box('metal', 30.95, 1.9, zf - .18, 34.05, 2.0, zf - .1, '#777');
    box('trim', 27.1, 0, Q + 8.2, 28.7, 1.0, Q + 9.6, '#cfc7b2'); box('bulb', 28.7, .42, Q + 8.5, 28.72, .82, Q + 9.3, '#9fc8ff'); box('trim', 27, 1, Q + 8.1, 28.85, 1.1, Q + 9.7, '#6b4a34'); box('metal', 27.4, 1.1, Q + 8.5, 27.43, 2.1, Q + 8.53, '#999'); for (const y of [1.6, 1.8, 2]) box('metal', 27.1, y, Q + 8.5, 27.75, y + .02, Q + 8.52, '#aaa'); blocca(27, Q + 8, 28, Q + 9);
    if (aut) { const z = aut.z1 + 1, xp = POI.caveau.x + .5; box('metal', xp - .5, 0, z, xp + .5, 1.05, z + .07, '#5c6268'); for (const y of [.2, .5, .8]) box('metal', xp - .5, y, z + .06, xp + .5, y + .05, z + .1, '#43484d'); box('metal', xp + .22, .46, z + .08, xp + .36, .6, z + .14, '#d9b24a'); targa('UFFICIO · NON SI ENTRA', '#e8e0cc', 1.5, .2, xp, 1.22, z + .05, 0, { col: '#7a1a14' }); } }
  { // raccordo: portale verde in fondo alla Tiburtina
    const x = 58.6, z0 = Q + 11; for (const z of [z0 - .5, z0 + 2.5]) box('metal', x - .08, 0, z - .08, x + .08, 2.7, z + .08, '#6c7277'); box('metal', x - .06, 2.6, z0 - .5, x + .06, 2.74, z0 + 2.5, '#6c7277');
    targa('A24  L\'AQUILA · PESCARA\nGRANDE RACCORDO ANULARE', '#14703c', 3, .95, x - .1, 2.2, z0 + 1, -Math.PI / 2, { col: '#fff', bordo: '#fff' }); targa('A24 · L\'AQUILA · PESCARA', '#14703c', 3, .4, x, 2.95, z0 + 1, -Math.PI / 2, { col: '#fff', rx: -1.1 }); }
  /* un'insegna sola, romana e inventata, per capire subito dove sei */
  targa('ROMA', '#e9e6dc', 1.5, .5, 9, 1.7, Q + 10.4, 0, { col: '#23262c', bordo: '#23262c' }); for (const d of [-.6, .6]) box('metal', 9 + d - .03, 0, Q + 10.35, 9 + d + .03, 1.5, Q + 10.41, '#777');
});
