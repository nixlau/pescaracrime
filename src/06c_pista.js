/* ---------- il percorso della gara (Atto IV) ----------
   Serve già mentre si costruisce la città: in gara i marciapiedi del percorso diventano asfalto, larga il doppio, quindi lampioni e cordoli lì sopra
   finiscono in mesh a parte (tipi che finiscono con G: città · H: gli stessi lampioni, addossati ai palazzi, solo in gara). */
HDX.GP = (() => {
  const L = [[118, 108], [118, 13], [68, 13], [68, 53], [82, 53], [82, 108]], P = []; for (let i = 0; i < 3; i++) P.push(...L);
  P.push([68, 108], [68, 91], [30, 91], [30, 115], [37, 115], [37, 214]); // la deviazione: il ponte del parco è chiuso, resta la rampa
  const R = [...P.slice(0, -1), [37, 188]], dist = (x, z) => { let b = 1e9; for (let i = 0; i < R.length - 1; i++) { const [ax, az] = R[i], [bx, bz] = R[i + 1], L2 = (bx - ax) ** 2 + (bz - az) ** 2, k = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / L2)); b = Math.min(b, Math.hypot(ax + (bx - ax) * k - x, az + (bz - az) * k - z)); } return b; };
  const dentro = new Set(), nastro = new Set(); for (let z = 8; z < 196; z++) for (let x = 26; x < 124; x++) if (dist(x + .5, z + .5) < 2.05) { const k = z * W + x; dentro.add(k); if ('RXWPTB'.includes(G[z][x]) && !(x < 34 && z > 92) && !(z > 115 && z < 150)) nastro.add(k); }
  return { P, dist, dentro, nastro, alberi: new Set(), natura: [], giro: 290, su: (x, z) => nastro.has(Math.floor(z) * W + Math.floor(x)) };
})();
