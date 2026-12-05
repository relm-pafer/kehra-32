/* Oak herringbone floor texture for the Korter 32 viewer, drawn on a canvas.
   Planks are 600 × 120 mm, laid at 45° with the spines along the canvas x axis.
   One tile is 10 plank steps wide and 2 rows high (1697 mm square) and repeats without a seam.
   makeHerringbone(px) returns the canvas; canvas.tileMm is the tile's size in mm. */
window.makeHerringbone = (px = 2048) => {
  const L = 600, w = 120, n = L / w, r2 = Math.SQRT2;
  const tile = 10 * w * r2;            // equals 2 * L * r2
  const s = px / tile, k2 = s / r2;    // canvas px per mm, and the same along a 45° axis
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = px;
  canvas.tileMm = tile;
  const g = canvas.getContext('2d');

  const tones = ['#c9ae8a', '#bfa27c', '#d2b994', '#b8986f', '#c4a682', '#ccb18d'];
  const shade = v => v > 0 ? `rgba(255,248,232,${v.toFixed(3)})` : `rgba(80,56,32,${(-v).toFixed(3)})`;
  const rng = seed => () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  // Planks in a straight-laid staircase frame (u, v): plank k of row m is
  //   lying:    u in [kw, kw+L], v in [kw + 2Lm, (k+1)w + 2Lm]
  //   standing: u in [kw, (k+1)w], v in [(k+1)w + 2Lm, (k+1)w + L + 2Lm]
  // turned 45° so the staircase runs along x: x = (u+v)/√2, y = (v-u)/√2, canvas y downward.
  const planks = [];
  for (let m = -3; m <= 5; m++) for (let k = -20; k <= 20; k++) for (const up of [0, 1]) {
    const u0 = k * w, v0 = (k + up) * w + 2 * L * m;
    const cu = u0 + (up ? w / 2 : L / 2), cv = v0 + (up ? L / 2 : w / 2);
    const cx = (cu + cv) * k2, cy = px - (cv - cu) * k2;
    if (cx < -L * s || cx > px + L * s || cy < -L * s || cy > px + L * s) continue;
    // A plank and its copies in the next tiles get the same seed: (k, m) ~ (k+10, m) ~ (k-2n, m+2)
    const q = Math.floor(m / 2), kk = ((k + 2 * n * q) % 10 + 10) % 10;
    const e = (u0 + v0) * k2, f = px - (v0 - u0) * k2;
    // Local frame per plank: a along it (0..L), c across it (0..w), in mm
    planks.push({ t: up ? [k2, -k2, k2, k2, e, f] : [k2, k2, k2, -k2, e, f], seed: 1 + kk * 7919 + (m - 2 * q) * 104729 + up * 15485863 });
  }

  for (const p of planks) {
    const rand = rng(p.seed);
    g.setTransform(...p.t);
    g.save();
    g.beginPath(); g.rect(0, 0, L, w); g.clip();
    g.fillStyle = tones[Math.floor(rand() * tones.length)];
    g.fillRect(0, 0, L, w);
    const gr = g.createLinearGradient(0, 0, L, 0);
    gr.addColorStop(0, shade((rand() - 0.5) * 0.14));
    gr.addColorStop(0.5, shade((rand() - 0.5) * 0.08));
    gr.addColorStop(1, shade((rand() - 0.5) * 0.14));
    g.fillStyle = gr;
    g.fillRect(0, 0, L, w);
    // Grain: long, slightly wavy streaks, mostly darker, a few lighter
    const lines = 14 + Math.floor(rand() * 12);
    for (let i = 0; i < lines; i++) {
      const c0 = rand() * w, dc = (rand() - 0.5) * 10;
      g.strokeStyle = rand() < 0.78 ? `rgba(112,80,48,${(0.05 + rand() * 0.11).toFixed(3)})` : `rgba(255,246,226,${(0.06 + rand() * 0.1).toFixed(3)})`;
      g.lineWidth = 0.5 + rand() * 2;
      g.beginPath();
      g.moveTo(-5, c0);
      g.bezierCurveTo(L * 0.3, c0 + dc + (rand() - 0.5) * 6, L * 0.7, c0 - dc + (rand() - 0.5) * 6, L + 5, c0 + dc * 0.4);
      g.stroke();
    }
    // An occasional small knot
    if (rand() < 0.18) {
      g.fillStyle = `rgba(105,72,40,${(0.25 + rand() * 0.2).toFixed(3)})`;
      g.beginPath();
      g.ellipse(40 + rand() * (L - 80), 20 + rand() * (w - 40), 3 + rand() * 4, 1.5 + rand() * 2, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }
  // Joints last, so every shared edge is drawn twice and looks the same everywhere
  g.strokeStyle = 'rgba(88,66,42,0.26)';
  g.lineWidth = 1;
  for (const p of planks) {
    g.setTransform(...p.t);
    g.strokeRect(0, 0, L, w);
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  return canvas;
};
