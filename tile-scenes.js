// Tile scenes: the section changes below the hero. Every one is built from the same
// star-and-cross tiling as the name, and every one is a pure function of scroll position,
// so it plays backwards as faithfully as forwards.
//  · approach: a tiled star opens into the three construction glyphs of the steps;
//  · works: the page flips tile by tile into a majolica wall, the wall lifts off the gallery,
//    and after the last project the tiles pour back down and flip to paper over the catalogue;
//  · contact: tiles gather from the edges into a star that closes into the main button.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const hash = (x, y) => { const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return s - Math.floor(s); };
// A staggered window: d in 0..1 is the piece's place in the wave, dur the share each piece takes.
const wave = (p, d, dur) => clamp((p - d * (1 - dur)) / dur);

// Lattice geometry, period 92 (same as tile-type.js and tile-morph.js).
const R_IN = 32.5 / Math.cos(Math.PI / 8);
const A = 13.5, B = 32.54;
const INNER = Array.from({ length: 8 }, (_, n) => { const a = (n * 45 + 22.5) * Math.PI / 180; return [Math.cos(a) * R_IN, Math.sin(a) * R_IN]; });
const STAR = [{ type: 2, pts: INNER }, ...Array.from({ length: 8 }, (_, n) => { const a = n * 45 * Math.PI / 180; return { type: 1, pts: [INNER[(n + 7) % 8], [Math.cos(a) * 46, Math.sin(a) * 46], INNER[n]] }; })];
const ARM = [[A, -A], [B, -A], [46, 0], [B, A], [A, A]];
const CROSS = [{ type: 3, pts: [[-A, -A], [A, -A], [A, A], [-A, A]] }, ...[0, 1, 2, 3].map(n => { const c = Math.cos(n * Math.PI / 2), s = Math.sin(n * Math.PI / 2); return { type: 0, pts: ARM.map(([x, y]) => [x * c - y * s, x * s + y * c]) }; })];

function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const starOutline = (r, inner = 0.765) => Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8 - Math.PI / 2; const rr = k % 2 ? r * inner : r; return [Math.cos(a) * rr, Math.sin(a) * rr]; });

// Pieces of the tiling with period S whose centroid lies in [x0,x1]×[y0,y1] and passes keep().
// Coordinates have a star centre at the origin; pts are relative to the piece's centroid.
function lattice(S, x0, y0, x1, y1, keep = () => true, gapRatio = 0.03) {
  const k = S / 92, gap = S * gapRatio, out = [];
  for (let j = Math.floor(y0 / S) - 1; j <= Math.ceil(y1 / S) + 1; j++) {
    for (let i = Math.floor(x0 / S) - 1; i <= Math.ceil(x1 / S) + 1; i++) {
      for (const [set, cx, cy] of [[STAR, i * S, j * S], [CROSS, (i + 0.5) * S, (j + 0.5) * S]]) {
        for (const piece of set) {
          const pts = piece.pts.map(([x, y]) => [cx + x * k, cy + y * k]);
          const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
          if (mx < x0 || mx > x1 || my < y0 || my > y1 || !keep(mx, my)) continue;
          const rel = pts.map(([x, y]) => { const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy) || 1; return [dx - (dx / d) * gap, dy - (dy / d) * gap]; });
          out.push({ x: mx, y: my, pts: rel, type: piece.type, h: hash(mx + i, my - j) });
        }
      }
    }
  }
  return out;
}

// Adds a piece to a path: rotate by rot, scale by sc, then squash along the screen axes (the flip).
function put(path, cx, cy, pts, rot = 0, sc = 1, fx = 1, fy = 1) {
  const c = Math.cos(rot) * sc, s = Math.sin(rot) * sc;
  for (let i = 0; i < pts.length; i++) {
    const [x, y] = pts[i];
    const vx = cx + (x * c - y * s) * fx, vy = cy + (x * s + y * c) * fy;
    if (i) path.lineTo(vx, vy); else path.moveTo(vx, vy);
  }
  path.closePath();
}

function makeCanvas(className, before, parent = document.body, after = null) {
  const canvas = document.createElement('canvas');
  canvas.className = className;
  canvas.setAttribute('aria-hidden', 'true');
  if (after) after.after(canvas); else if (before) parent.prepend(canvas); else parent.append(canvas);
  return { canvas, ctx: canvas.getContext('2d'), blank: true };
}

export function createTileScenes() {
  const over = makeCanvas('tile-curtain', false);
  const under = makeCanvas('tile-under', true);
  const root = document.documentElement;
  // The contact field paints its own ground, so the contact star lives inside that section, just above the field.
  const contact = document.getElementById('contact');
  const sealLayer = contact ? makeCanvas('tile-seal', true, contact, contact.querySelector('.girih-field')) : null;
  let dpr = 1, w = 0, h = 0, colors = {}, keyOver = '', keyUnder = '', keySeal = '';
  const board = { track: document.querySelector('.works-track'), pieces: [], S: 0 };
  const unfold = { steps: document.querySelector('.approach-steps'), glyphs: [], flights: [], on: false, drawn: -1 };
  const seal = { button: document.querySelector('.contact-actions .button-primary'), arrow: null, pieces: [], R: 0, sealed: false };
  seal.arrow = seal.button?.querySelector('.button-arrow') || seal.button;
  unfold.glyphs = unfold.steps ? [...unfold.steps.querySelectorAll('.construction')] : [];

  function readColors() {
    const cs = getComputedStyle(root);
    const v = n => cs.getPropertyValue(n).trim();
    colors = { glaze: ['--tile-arm', '--tile-point', '--tile-octagon', '--tile-square'].map(v), bg: v('--bg'), grout: v('--grout'), line: v('--stroke-strong') };
  }

  function size(layer) {
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (layer.canvas.width !== W || layer.canvas.height !== H) { layer.canvas.width = W; layer.canvas.height = H; }
  }

  function layout() {
    w = innerWidth; h = innerHeight;
    // Phones fill the whole screen with the wall; 1.5× keeps the edges crisp at a third fewer pixels.
    dpr = Math.min(innerWidth < 700 ? 1.5 : 2, devicePixelRatio || 1);
    size(over); size(under); if (sealLayer) size(sealLayer);
    readColors();
    keyOver = keyUnder = keySeal = '';

    // Works wall: the whole viewport, a star centred on screen.
    if (board.track) {
      const S = w < 700 ? w / 4.2 : clamp(w / 12, 84, 136);
      board.S = S;
      board.pieces = lattice(S, -w / 2 - S * 0.6, -h / 2 - S * 0.6, w / 2 + S * 0.6, h / 2 + S * 0.6, () => true, 0).map(p => {
        const x = p.x + w / 2, y = p.y + h / 2;
        const r = Math.hypot(p.x / w, p.y / h) / 0.71;
        return { ...p, x, y,
          dIn: clamp((1 - y / h) * 0.78 + (x / w) * 0.12 + p.h * 0.1),
          dLift: clamp(r * 0.85 + p.h * 0.15),
          dPour: clamp((1 - y / h) * 0.8 + p.h * 0.2) };
      });
    }

    // Approach: only where the three glyphs share a row (desktop); stacked steps keep their CSS drawing.
    const rects = unfold.glyphs.map(g => g.getBoundingClientRect());
    unfold.on = rects.length === 3 && w >= 900 && Math.abs(rects[0].top - rects[2].top) < 4 && rects[0].width > 0;
    calm = null;
    unfold.flights = [];
    unfold.drawn = -1;
    if (unfold.on) {
      const gw = rects[0].width, u = gw / 108;
      const shapes = [
        (x, y) => Math.hypot(x, y) <= 40 * u,
        (x, y) => (Math.abs(x) <= 28 * u && Math.abs(y) <= 28 * u) || Math.abs(x) + Math.abs(y) <= 40 * u,
        (x, y) => inPoly(x / u, y / u, starOutline(33, 0.735)),
      ];
      const St = gw / 3.8;
      const targets = shapes.flatMap((keep, g) => lattice(St, -46 * u, -46 * u, 46 * u, 46 * u, keep).map(p => ({ ...p, g, angle: (Math.atan2(p.x, -p.y) + Math.PI * 2) % (Math.PI * 2) }))
        .sort((a, b) => a.angle - b.angle));
      const R = Math.min(120, w * 0.082);
      const outline = starOutline(R);
      const src = lattice(R / 4.2, -R, -R, R, R, (x, y) => inPoly(x, y, outline)).sort((a, b) => a.x - b.x || a.y - b.y);
      // The star splits in thirds by x: the left third goes left, the middle stays, the right goes right.
      // Within a glyph every source tile lands somewhere and every target cell is filled.
      for (let g = 0; g < 3; g++) {
        const from = src.slice(Math.round(src.length * g / 3), Math.round(src.length * (g + 1) / 3));
        const to = targets.filter(t => t.g === g);
        for (let type = 0; type < 4; type++) {
          const a = from.filter(p => p.type === type), b = to.filter(p => p.type === type);
          if (!a.length || !b.length) continue;
          const n = Math.max(a.length, b.length);
          for (let i = 0; i < n; i++) {
            const s0 = a[Math.floor((i * a.length) / n)], t0 = b[Math.floor((i * b.length) / n)];
            unfold.flights.push({ src: s0, dst: t0, type, d: clamp(Math.abs(s0.x) / R * 0.6 + hash(i, g + type) * 0.4) });
          }
        }
      }
      unfold.R = R;
    }

    // Contact: a star around the arrow of the main button.
    if (seal.button) {
      const bh = seal.button.getBoundingClientRect().height || 52;
      const R = clamp(bh * 1.9, 70, 118);
      const outline = starOutline(R);
      seal.R = R;
      seal.pieces = lattice(R / 2.7, -R, -R, R, R, (x, y) => inPoly(x, y, outline)).map(p => ({ ...p, ang: Math.atan2(p.y, p.x) + (p.h - 0.5) * 1.4, far: 0.55 + p.h * 0.35, spin: (p.h - 0.5) * 9 }));
    }
  }

  function clearLayer(layer) {
    if (layer.blank) return;
    layer.ctx.setTransform(1, 0, 0, 1, 0, 0);
    layer.ctx.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
    layer.blank = true;
  }
  function begin(layer) {
    layer.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    layer.ctx.clearRect(0, 0, w, h);
    layer.blank = false;
    return layer.ctx;
  }

  /* ---------- works wall ---------- */
  // a: 0 = paper (not drawn), 0..0.5 = the paper face fading in as it turns, 0.5..1 = the glaze face turning up.
  function drawWall(phase, p) {
    const S = board.S, glaze = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const paper = [new Path2D(), new Path2D(), new Path2D(), new Path2D()], shade = new Path2D(), grout = new Path2D(), seams = new Path2D();
    let any = false;
    const flip = (f, a) => {
      if (a <= 0) return;
      any = true;
      const c = Math.cos(Math.PI * a);
      if (a < 0.5) {
        const bucket = Math.min(3, Math.floor(a * 2.6 * 4));
        put(paper[bucket], f.x, f.y, f.pts, 0, 1, 1 + 0.08 * (1 - c), c);
        put(seams, f.x, f.y, f.pts, 0, 1, 1 + 0.08 * (1 - c), c);
      } else {
        const fy = -c;
        put(glaze[f.type], f.x, f.y, f.pts, 0, 1, 1 + 0.08 * (1 - fy), fy);
        put(grout, f.x, f.y, f.pts, 0, 1, 1 + 0.08 * (1 - fy), fy);
        if (fy < 0.6) put(shade, f.x, f.y, f.pts, 0, 1, 1 + 0.08 * (1 - fy), fy);
      }
    };
    for (const f of board.pieces) {
      if (phase === 'in') flip(f, wave(p, f.dIn, 0.32));
      else if (phase === 'lift') flip(f, 1 - wave(p, f.dLift, 0.4));
      // The wall's lower edge dissolves just ahead of the catalogue as it rises, so the gallery never shows again.
      else if (phase === 'out') flip(f, 1 - clamp((f.y - p + (f.h - 0.5) * h * 0.12) / (h * 0.3)));
      else if (phase === 'pour') {
        const t = wave(p, f.dPour, 0.42);
        if (t <= 0) continue;
        any = true;
        const top = -S * (0.8 + f.h * 1.6);
        const y = top + (f.y - top) * t * t;
        const land = t > 0.86 ? Math.sin(Math.PI * (t - 0.86) / 0.14) : 0;
        const rot = (1 - t) * (f.h - 0.5) * 2.4;
        put(glaze[f.type], f.x, y, f.pts, rot, 1, 1 + land * 0.1, 1 - land * 0.2);
        put(grout, f.x, y, f.pts, rot, 1, 1 + land * 0.1, 1 - land * 0.2);
      }
    }
    if (!any) { clearLayer(over); return; }
    const ctx = begin(over);
    const alphas = [0.25, 0.5, 0.75, 1];
    ctx.fillStyle = colors.bg;
    paper.forEach((path, i) => { ctx.globalAlpha = alphas[i]; ctx.fill(path); });
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 1;
    ctx.stroke(seams);
    ctx.globalAlpha = 1;
    glaze.forEach((path, i) => { ctx.fillStyle = colors.glaze[i]; ctx.fill(path); });
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.fill(shade);
    ctx.strokeStyle = colors.grout;
    ctx.lineWidth = Math.max(1, S * 0.016);
    ctx.lineJoin = 'round';
    ctx.stroke(grout);
  }

  function frameWall(vh) {
    const tr = board.track?.getBoundingClientRect();
    if (!tr || !board.pieces.length) return clearLayer(over);
    let phase = null, p = 0;
    // Closed while the gallery is still rising, so a jump straight to it (the nav link) lands on an open wall.
    if (tr.top < vh * 1.05 && tr.top > vh * 0.4) { phase = 'in'; p = (vh * 1.05 - tr.top) / (vh * 0.65); }
    else if (tr.top <= vh * 0.4 && tr.top > -vh * 0.3) { phase = 'lift'; p = (vh * 0.4 - tr.top) / (vh * 0.65); }
    else if (tr.bottom < vh * 1.34 && tr.bottom > vh) { phase = 'pour'; p = (vh * 1.34 - tr.bottom) / (vh * 0.34); }
    else if (tr.bottom <= vh && tr.bottom > -vh * 0.4) { phase = 'out'; p = tr.bottom; }
    if (!phase) { keyOver = ''; return clearLayer(over); }
    if (phase !== 'out') p = clamp(p);
    const key = `${phase}|${p.toFixed(4)}|${w}|${h}`;
    if (key === keyOver) return;
    keyOver = key;
    drawWall(phase, p);
  }

  /* ---------- approach glyphs (under the text) ---------- */
  function frameUnfold(vh) {
    if (!unfold.on) return clearLayer(under);
    const rects = unfold.glyphs.map(g => g.getBoundingClientRect());
    const p = clamp((vh * 0.92 - rects[0].top) / (vh * 0.52));
    const draw = Math.round(clamp((p - 0.66) / 0.3) * 200) / 200;
    if (draw !== unfold.drawn) { unfold.drawn = draw; unfold.steps.style.setProperty('--draw', draw.toFixed(3)); }
    if (p <= 0 || p >= 1 || rects[0].bottom < 0 || rects[0].top > vh) { keyUnder = ''; return clearLayer(under); }
    const key = `${p.toFixed(4)}|${rects[0].top.toFixed(1)}|${w}|${h}`;
    if (key === keyUnder) return;
    keyUnder = key;
    const ctx = begin(under);
    const glaze = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const centres = rects.map(r => [r.left + r.width / 2, r.top + r.height / 2]);
    const cx = (centres[0][0] + centres[2][0]) / 2, cy = centres[1][1];
    const grow = ease(clamp(p / 0.24));
    const turn = (1 - grow) * -0.9;
    const fly = clamp((p - 0.24) / 0.56);
    const fade = clamp((p - 0.8) / 0.2);
    const cos = Math.cos(turn) * grow, sin = Math.sin(turn) * grow;
    for (const f of unfold.flights) {
      const e = ease(clamp((fly - f.d * 0.35) / 0.65));
      const sx = cx + f.src.x * cos - f.src.y * sin, sy = cy + f.src.x * sin + f.src.y * cos;
      const [gx, gy] = centres[f.dst.g];
      const tx = gx + f.dst.x, ty = gy + f.dst.y;
      // Arc upward a little, as if lifted off the table and set down again.
      const qx = (sx + tx) / 2, qy = Math.min(sy, ty) - Math.abs(tx - sx) * 0.18;
      const u = 1 - e;
      const px = u * u * sx + 2 * u * e * qx + e * e * tx, py = u * u * sy + 2 * u * e * qy + e * e * ty;
      const pts = f.src.pts.map(([x, y], i) => { const rx = x * cos - y * sin, ry = x * sin + y * cos; return [rx + (f.dst.pts[i][0] - rx) * e, ry + (f.dst.pts[i][1] - ry) * e]; });
      put(glaze[f.type], px, py, pts, Math.sin(Math.PI * e) * (f.src.h - 0.5) * 2.2, 1);
    }
    ctx.globalAlpha = 1 - fade;
    glaze.forEach((path, i) => { ctx.fillStyle = colors.glaze[i]; ctx.fill(path); });
    ctx.globalAlpha = 1;
  }

  /* ---------- contact star (inside the contact section, over its field, under its text) ---------- */
  function frameSeal(vh) {
    if (!seal.button || !sealLayer) return;
    const br = seal.button.getBoundingClientRect();
    const p = br.bottom > 0 && br.top < vh * 1.4 ? clamp((vh * 1.02 - br.top) / (vh * 0.5)) : -1;
    const sealed = p >= 1;
    if (sealed !== seal.sealed) { seal.sealed = sealed; seal.button.classList.toggle('is-sealed', sealed); }
    if (p <= 0 || p >= 1) { keySeal = ''; return clearLayer(sealLayer); }
    const ar = seal.arrow.getBoundingClientRect();
    const key = `${p.toFixed(4)}|${ar.top.toFixed(1)}|${w}|${h}`;
    if (key === keySeal) return;
    keySeal = key;
    const ctx = begin(sealLayer);
    const glaze = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const cx = ar.left + ar.width / 2, cy = ar.top + ar.height / 2;
    const diag = Math.hypot(w, h);
    const gather = clamp(p / 0.72), close = ease(clamp((p - 0.72) / 0.28));
    const theta = close * Math.PI / 4;
    const scale = 1 - close * (1 - (ar.height * 0.5) / seal.R);
    const cos = Math.cos(theta) * scale, sin = Math.sin(theta) * scale;
    for (const f of seal.pieces) {
      const e = easeOut(clamp((gather - f.h * 0.4) / 0.6));
      if (e <= 0) continue;
      const fx = Math.cos(f.ang) * diag * f.far, fy = Math.sin(f.ang) * diag * f.far;
      const lx = fx + (f.x - fx) * e, ly = fy + (f.y - fy) * e;
      put(glaze[f.type], cx + lx * cos - ly * sin, cy + lx * sin + ly * cos, f.pts, f.spin * (1 - e) + theta, scale * (0.5 + 0.5 * e));
    }
    ctx.globalAlpha = 1 - clamp((p - 0.9) / 0.1);
    glaze.forEach((path, i) => { ctx.fillStyle = colors.glaze[i]; ctx.fill(path); });
    ctx.globalAlpha = 1;
  }

  let calm = null;
  function frame(y, vh, reduced) {
    // Without motion the glyphs draw themselves on reveal, as before.
    if (reduced !== calm) { calm = reduced; root.classList.toggle('has-unfold', unfold.on && !reduced); }
    if (reduced || !w) { clearLayer(over); clearLayer(under); if (sealLayer) clearLayer(sealLayer); return; }
    frameWall(vh);
    frameUnfold(vh);
    frameSeal(vh);
  }

  return {
    layout,
    frame,
    recolor() { readColors(); keyOver = keyUnder = keySeal = ''; },
    destroy() {
      over.canvas.remove(); under.canvas.remove(); sealLayer?.canvas.remove();
      root.classList.remove('has-unfold');
      seal.button?.classList.remove('is-sealed');
    },
  };
}
