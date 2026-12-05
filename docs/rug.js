/* Persian-style rug texture for the Korter 32 viewer, drawn on a canvas: a red field with a
   central ivory-and-navy medallion, light-blue corners, a dark red border and fringes.
   makeRug(lengthMm, widthMm, px) draws the long side along x; px is the canvas width. */
window.makeRug = (L = 3080, Wd = 2170, px = 2048) => {
  const s = px / L;
  const canvas = document.createElement('canvas');
  canvas.width = px; canvas.height = Math.round(Wd * s);
  const g = canvas.getContext('2d');
  g.scale(s, s); // draw in mm

  let seed = 1331;
  const rand = () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const pick = a => a[Math.floor(rand() * a.length)];
  const C = { red: '#b81d2b', deep: '#5a1020', navy: '#1f2c63', ivory: '#eee2d0', pink: '#e3bfb5', blue: '#7db5d9', green: '#3e7b5c', gold: '#d6a043' };
  const dia = (x, y, hx, hy, col) => {
    g.fillStyle = col; g.beginPath();
    g.moveTo(x - hx, y); g.lineTo(x, y - hy); g.lineTo(x + hx, y); g.lineTo(x, y + hy); g.closePath(); g.fill();
  };
  const dot = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  const rosette = (x, y, r, petal, core) => {
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; dot(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.62, petal); }
    dot(x, y, r * 0.55, core);
  };

  // Fringes on the short ends, then the pile
  const f = 40, x0 = f, x1 = L - f, y0 = 0, y1 = Wd;
  g.fillStyle = '#d9cdb9'; g.fillRect(0, 0, L, Wd);
  g.strokeStyle = '#f2ebe0'; g.lineWidth = 3;
  for (let y = 4; y < Wd; y += 9) { g.beginPath(); g.moveTo(0, y); g.lineTo(f, y + 2); g.moveTo(L - f, y); g.lineTo(L, y + 2); g.stroke(); }
  const ring = (inset, col) => { g.fillStyle = col; g.fillRect(x0 + inset, y0 + inset, x1 - x0 - 2 * inset, y1 - y0 - 2 * inset); };
  ring(0, C.pink); ring(45, C.red); ring(60, C.deep); ring(300, C.ivory); ring(314, C.navy); ring(326, C.ivory); ring(338, C.red);

  // Motifs along a band: fn(x, y) at even steps on all four sides
  const along = (inset, step, fn) => {
    const ax = x0 + inset, bx = x1 - inset, ay = y0 + inset, by = y1 - inset;
    for (const [sx, sy, ex, ey] of [[ax, ay, bx, ay], [ax, by, bx, by], [ax, ay, ax, by], [bx, ay, bx, by]]) {
      const len = Math.hypot(ex - sx, ey - sy), n = Math.max(1, Math.round(len / step));
      for (let i = 0; i <= n; i++) fn(sx + (ex - sx) * i / n, sy + (ey - sy) * i / n);
    }
  };
  along(22, 42, (x, y) => dia(x, y, 9, 9, C.red));
  along(180, 120, (x, y) => { dia(x, y, 52, 52, C.ivory); dia(x, y, 40, 40, C.navy); dia(x, y, 22, 22, C.red); dot(x, y, 7, C.ivory); });
  {
    // small crosses between the big border motifs
    const ax = x0 + 180, bx = x1 - 180, ay = y0 + 180, by = y1 - 180;
    for (const [sx, sy, ex, ey] of [[ax, ay, bx, ay], [ax, by, bx, by], [ax, ay, ax, by], [bx, ay, bx, by]]) {
      const len = Math.hypot(ex - sx, ey - sy), n = Math.max(1, Math.round(len / 120));
      for (let i = 0; i < n; i++) {
        const x = sx + (ex - sx) * (i + 0.5) / n, y = sy + (ey - sy) * (i + 0.5) / n;
        g.fillStyle = C.pink; g.fillRect(x - 18, y - 5, 36, 10); g.fillRect(x - 5, y - 18, 10, 36);
        dot(x, y, 5, C.blue);
      }
    }
  }

  // Field corners in light blue with a curved inner edge
  const fx0 = x0 + 338, fx1 = x1 - 338, fy0 = y0 + 338, fy1 = y1 - 338;
  const cw = (fx1 - fx0) * 0.24, ch = (fy1 - fy0) * 0.34;
  for (const [cx, cy, dx, dy] of [[fx0, fy0, 1, 1], [fx1, fy0, -1, 1], [fx0, fy1, 1, -1], [fx1, fy1, -1, -1]]) {
    g.fillStyle = C.ivory; g.beginPath();
    g.moveTo(cx, cy); g.lineTo(cx + dx * (cw + 18), cy);
    g.quadraticCurveTo(cx + dx * cw * 0.35, cy + dy * ch * 0.35, cx, cy + dy * (ch + 18)); g.closePath(); g.fill();
    g.fillStyle = C.blue; g.beginPath();
    g.moveTo(cx, cy); g.lineTo(cx + dx * cw, cy);
    g.quadraticCurveTo(cx + dx * cw * 0.3, cy + dy * ch * 0.3, cx, cy + dy * ch); g.closePath(); g.fill();
    for (let i = 0; i < 9; i++) {
      const u = 0.12 + rand() * 0.5, v = 0.12 + rand() * (0.5 - u * 0.6);
      rosette(cx + dx * cw * u, cy + dy * ch * v, 11, pick([C.red, C.navy, C.ivory]), C.gold);
    }
  }

  // Central medallion with pendants at both ends
  const mx = (fx0 + fx1) / 2, my = (fy0 + fy1) / 2, a = (fx1 - fx0) * 0.26, b = (fy1 - fy0) * 0.3;
  for (const sx of [-1, 1]) {
    g.strokeStyle = C.navy; g.lineWidth = 14; g.beginPath(); g.moveTo(mx + sx * a, my); g.lineTo(mx + sx * (a + 120), my); g.stroke();
    dia(mx + sx * (a + 150), my, 78, 62, C.navy); dia(mx + sx * (a + 150), my, 62, 48, C.ivory); dot(mx + sx * (a + 150), my, 14, C.red);
  }
  dia(mx, my, a * 1.05, b * 1.07, C.navy);
  dia(mx, my, a, b, C.ivory);
  for (let i = 0; i < 16; i++) {
    const t = i / 16 * Math.PI * 2, r = 0.8;
    const ex = Math.cos(t), ey = Math.sin(t), k = 1 / (Math.abs(ex) + Math.abs(ey));
    rosette(mx + ex * k * a * r, my + ey * k * b * r, 12, i % 2 ? C.red : C.blue, C.navy);
  }
  dia(mx, my, a * 0.62, b * 0.62, C.navy);
  dia(mx, my, a * 0.5, b * 0.5, C.blue);
  dia(mx, my, a * 0.34, b * 0.34, C.red);
  rosette(mx, my, 22, C.ivory, C.navy);

  // Scattered flowers and leaves over the red field, kept off the medallion and corners
  for (let i = 0; i < 1100; i++) {
    const x = fx0 + 40 + rand() * (fx1 - fx0 - 80), y = fy0 + 40 + rand() * (fy1 - fy0 - 80);
    if (Math.abs(x - mx) / (a * 1.15 + 190) + Math.abs(y - my) / (b * 1.2) < 1) continue;
    const ux = Math.min(x - fx0, fx1 - x) / cw, uy = Math.min(y - fy0, fy1 - y) / ch;
    if (ux < 1 && uy < 1 && ux + uy < 1.05) continue;
    const kind = rand();
    if (kind < 0.45) rosette(x, y, 8 + rand() * 8,pick([C.ivory, C.navy, C.blue, C.green]), pick([C.gold, C.deep, C.ivory]));
    else if (kind < 0.75) dia(x, y, 10 + rand() * 8, 14 + rand() * 10, pick([C.navy, C.ivory, C.blue, C.deep]));
    else {
      g.strokeStyle = C.green; g.lineWidth = 5; g.beginPath();
      const ang = rand() * Math.PI * 2, l = 30 + rand() * 25;
      g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(ang + 0.6) * l * 0.6, y + Math.sin(ang + 0.6) * l * 0.6, x + Math.cos(ang) * l, y + Math.sin(ang) * l);
      g.stroke(); dot(x + Math.cos(ang) * l, y + Math.sin(ang) * l, 7, pick([C.ivory, C.blue]));
    }
  }

  // Wool: fine light and dark speckle, and a soft wash of wear toward the middle
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = rand() < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(255,240,230,0.07)';
    g.fillRect(x0 + rand() * (x1 - x0), rand() * Wd, 3 + rand() * 4, 2 + rand() * 3);
  }
  const wear = g.createRadialGradient(mx, my, 0, mx, my, Math.max(L, Wd) * 0.6);
  wear.addColorStop(0, 'rgba(255,235,225,0.08)'); wear.addColorStop(1, 'rgba(0,0,0,0.06)');
  g.fillStyle = wear; g.fillRect(x0, 0, x1 - x0, Wd);
  return canvas;
};
