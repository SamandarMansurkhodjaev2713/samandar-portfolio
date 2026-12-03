// Tile type: the hero name is laid in star-and-cross tiles, the pattern of
// Kashan and Samarkand tilework. Stars sit on a square lattice; crosses fill
// the cells between them. Each star splits into an octagon and eight points,
// each cross into a square and four arms, so a letter reads as a mosaic.
// Tiles whose centre falls inside a glyph are glazed and animated; the rest
// of the lattice is drawn once as a faint ground.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const TAU = Math.PI * 2;

// Unit geometry for a lattice period of 92 (star outer radius 46).
const R_OUT = 46;
const R_IN = 32.5 / Math.cos(Math.PI / 8);
const A = 13.5;   // 46 - 32.5
const B = 32.54;  // 46 - 13.46

function starPieces() {
  const inner = [];
  for (let n = 0; n < 8; n++) {
    const a = (n * 45 + 22.5) * Math.PI / 180;
    inner.push([Math.cos(a) * R_IN, Math.sin(a) * R_IN]);
  }
  const pieces = [{ type: 2, pts: inner }];
  for (let n = 0; n < 8; n++) {
    const a = n * 45 * Math.PI / 180;
    pieces.push({ type: 1, pts: [inner[(n + 7) % 8], [Math.cos(a) * R_OUT, Math.sin(a) * R_OUT], inner[n]] });
  }
  return pieces;
}

function crossPieces() {
  const pieces = [{ type: 3, pts: [[-A, -A], [A, -A], [A, A], [-A, A]] }];
  const arm = [[A, -A], [B, -A], [46, 0], [B, A], [A, A]];
  for (let n = 0; n < 4; n++) {
    const c = Math.cos(n * Math.PI / 2), s = Math.sin(n * Math.PI / 2);
    pieces.push({ type: 0, pts: arm.map(([x, y]) => [x * c - y * s, x * s + y * c]) });
  }
  return pieces;
}

const STAR = starPieces();
const CROSS = crossPieces();

function hash(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function createTileName(section, nameEl) {
  const ground = document.createElement('canvas');
  const glaze = document.createElement('canvas');
  ground.className = 'tile-ground';
  glaze.className = 'tile-glaze';
  ground.setAttribute('aria-hidden', 'true');
  glaze.setAttribute('aria-hidden', 'true');
  section.prepend(glaze);
  section.prepend(ground);
  section.classList.add('has-tiles');
  const gctx = ground.getContext('2d');
  const ctx = glaze.getContext('2d');
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('motion-paused');

  let W = 0, H = 0, dpr = 1, S = 20;
  let pieces = [];
  let colors = ['#1f3f9b', '#152c70', '#22908f', '#c4842a'];
  let line = 'rgba(0,0,0,.1)';
  let startAt = Infinity;
  let maxDelay = 0;
  let lastKey = '';
  let settled = false;
  let built = false;

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    const v = name => cs.getPropertyValue(name).trim();
    colors = [v('--tile-arm'), v('--tile-point'), v('--tile-octagon'), v('--tile-square')].map((c, i) => c || colors[i]);
    line = v('--tile-line') || line;
  }

  // Draw the real glyphs, fitted to each letter box of the (invisible) heading.
  function glyphMask() {
    const mask = document.createElement('canvas');
    mask.width = Math.ceil(W);
    mask.height = Math.ceil(H);
    const m = mask.getContext('2d', { willReadFrequently: true });
    const box = section.getBoundingClientRect();
    const cs = getComputedStyle(nameEl);
    const family = cs.fontFamily;
    const pct = parseFloat(cs.fontStretch) || 100;
    const stretch = pct <= 56 ? 'ultra-condensed' : pct <= 69 ? 'extra-condensed' : pct <= 81 ? 'condensed' : pct <= 95 ? 'semi-condensed' : pct <= 106 ? 'normal' : pct <= 118 ? 'semi-expanded' : 'expanded';
    let cap = Infinity;
    m.fillStyle = '#000';
    m.textBaseline = 'alphabetic';
    for (const letter of nameEl.querySelectorAll('.ch > span')) {
      const r = letter.getBoundingClientRect();
      if (!r.width) continue;
      const ch = letter.textContent;
      const lcs = getComputedStyle(letter.parentElement);
      const size = parseFloat(lcs.fontSize);
      m.font = `${lcs.fontWeight || '700'} ${stretch} ${size}px ${family}`;
      const metrics = m.measureText(ch);
      const glyphCap = metrics.actualBoundingBoxAscent || size * 0.7;
      cap = Math.min(cap, glyphCap);
      const scaleX = metrics.width ? r.width / metrics.width : 1;
      const base = r.top - box.top + r.height / 2 + glyphCap / 2;
      m.save();
      m.translate(r.left - box.left, 0);
      m.scale(scaleX, 1);
      m.fillText(ch, 0, base);
      m.restore();
    }
    if (!isFinite(cap)) cap = 60;
    return { data: m.getImageData(0, 0, mask.width, mask.height).data, width: mask.width, cap };
  }

  function build() {
    const box = section.getBoundingClientRect();
    W = box.width; H = box.height;
    if (!W || !H) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    for (const c of [ground, glaze]) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    readColors();
    const mask = glyphMask();
    S = clamp(mask.cap / 9, 8, 34);
    const k = S / 92;
    const gap = Math.max(0.7, S * 0.03);
    const inside = (x, y) => {
      const xi = Math.round(x), yi = Math.round(y);
      if (xi < 0 || yi < 0 || xi >= mask.width || yi >= H) return false;
      return mask.data[(yi * mask.width + xi) * 4 + 3] > 120;
    };
    const ox = (W % S) / 2, oy = S * 0.5;
    const next = [];
    // Ground: one lattice cell drawn once and repeated as a pattern.
    const cell = document.createElement('canvas');
    cell.width = cell.height = Math.max(1, Math.round(S * dpr));
    const cc = cell.getContext('2d');
    cc.scale(cell.width / S, cell.height / S);
    cc.strokeStyle = line;
    cc.lineWidth = Math.max(0.6, 1 / dpr * 1.2);
    cc.beginPath();
    for (const [set, cx, cy] of [[STAR, 0, 0], [STAR, S, 0], [STAR, 0, S], [STAR, S, S], [CROSS, S / 2, S / 2]]) {
      for (const piece of set) {
        piece.pts.forEach(([x, y], i) => (i ? cc.lineTo(cx + x * k, cy + y * k) : cc.moveTo(cx + x * k, cy + y * k)));
        cc.closePath();
      }
    }
    cc.stroke();
    gctx.setTransform(1, 0, 0, 1, 0, 0);
    gctx.clearRect(0, 0, ground.width, ground.height);
    const pattern = gctx.createPattern(cell, 'repeat');
    pattern.setTransform?.(new DOMMatrix().translate(ox * dpr, oy * dpr));
    gctx.fillStyle = pattern;
    gctx.fillRect(0, 0, ground.width, ground.height);
    // Glaze: only the cells under the name are tested against the glyph mask.
    const nb = nameEl.getBoundingClientRect();
    const x0 = nb.left - box.left - S * 2, x1 = nb.right - box.left + S * 2;
    const y0 = nb.top - box.top - S * 2, y1 = nb.bottom - box.top + S * 2;
    for (let j = Math.floor((y0 - oy) / S); j <= Math.ceil((y1 - oy) / S); j++) {
      for (let i = Math.floor((x0 - ox) / S); i <= Math.ceil((x1 - ox) / S); i++) {
        for (const [set, cx, cy] of [[STAR, ox + i * S, oy + j * S], [CROSS, ox + (i + 0.5) * S, oy + (j + 0.5) * S]]) {
          for (const piece of set) {
            const pts = piece.pts.map(([x, y]) => [cx + x * k, cy + y * k]);
            let mx = 0, my = 0;
            for (const p of pts) { mx += p[0]; my += p[1]; }
            mx /= pts.length; my /= pts.length;
            // Coverage over centroid and corners keeps strokes bold and edges clean.
            let hits = inside(mx, my) ? 2 : 0;
            for (const p of pts) if (inside(p[0], p[1])) hits++;
            if (hits / (pts.length + 2) < 0.5) continue;
            const rel = pts.map(([x, y]) => {
              const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy) || 1;
              return [dx - (dx / d) * gap, dy - (dy / d) * gap];
            });
            const h = hash(mx, my), h2 = hash(my, mx);
            const angle = -Math.PI / 2 + (h - 0.5) * 2.2;
            const dist = H * (0.35 + h2 * 0.7);
            next.push({
              x: mx, y: my, pts: rel, type: piece.type,
              delay: (mx / W) * 0.75 + h2 * 0.35,
              fx: Math.cos(angle) * dist * 0.6, fy: -Math.sin(angle) * dist,
              fr: (h - 0.5) * TAU,
              sx: (h2 - 0.5) * W * 0.5, sy: -(0.3 + h) * H * 0.6, sr: (h2 - 0.5) * 5,
              dx: 0, dy: 0, dr: 0,
            });
          }
        }
      }
    }
    pieces = next;
    maxDelay = pieces.reduce((m, p) => Math.max(m, p.delay), 0);
    built = true;
    settled = false;
    lastKey = '';
  }

  let hiddenNow = false;
  function frame(progress, pointer, hidden = false) {
    if (!built) return;
    // While the morph carries the tiles, the hero's own copy steps aside.
    if (hidden) {
      if (!hiddenNow) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, glaze.width, glaze.height); hiddenNow = true; }
      return;
    }
    if (hiddenNow) { hiddenNow = false; lastKey = ''; settled = false; }
    const now = performance.now();
    const still = reduced();
    const t = still ? 1e3 : (now - startAt) / 1000;
    const box = section.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) return;
    const px = pointer.x - box.left, py = pointer.y - box.top;
    const reach = S * 4.2;
    // Only a pointer that actually moved recently disturbs the wall.
    const live = now - (pointer.last ?? -1e9) < 2500;
    const key = `${progress.toFixed(4)}|${Math.round(px)}|${Math.round(py)}|${live}`;
    if (settled && key === lastKey) return;
    lastKey = key;
    const scatter = still ? 0 : Math.pow(clamp(progress * 1.15), 1.6);
    let moving = t < maxDelay + 1.3;
    const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    for (const p of pieces) {
      const a = clamp((t - p.delay) / 1.15);
      if (a <= 0) continue;
      const e = 1 - Math.pow(1 - a, 4);
      // The cursor lifts nearby tiles off the wall; they settle back with a spring-like ease.
      let tx = 0, ty = 0, tr = 0;
      if (!still && a >= 1 && live) {
        const ddx = p.x - px, ddy = p.y - py, d = Math.hypot(ddx, ddy);
        if (d < reach) {
          const f = (1 - d / reach) ** 2;
          tx = (ddx / (d || 1)) * f * S * 1.4;
          ty = (ddy / (d || 1)) * f * S * 1.4;
          tr = f * (p.fr > 0 ? 0.9 : -0.9);
        }
      }
      p.dx += (tx - p.dx) * 0.16; p.dy += (ty - p.dy) * 0.16; p.dr += (tr - p.dr) * 0.16;
      if (Math.abs(tx - p.dx) + Math.abs(ty - p.dy) > 0.05) moving = true;
      const ox = p.x + p.fx * (1 - e) + p.sx * scatter + p.dx;
      const oy = p.y + p.fy * (1 - e) + p.sy * scatter + p.dy;
      const rot = p.fr * (1 - e) + p.sr * scatter + p.dr;
      const scale = (0.25 + 0.75 * e) * (1 - scatter * 0.5);
      const c = Math.cos(rot) * scale, s = Math.sin(rot) * scale;
      const path = paths[p.type];
      const pts = p.pts;
      path.moveTo(ox + pts[0][0] * c - pts[0][1] * s, oy + pts[0][0] * s + pts[0][1] * c);
      for (let i = 1; i < pts.length; i++) path.lineTo(ox + pts[i][0] * c - pts[i][1] * s, oy + pts[i][0] * s + pts[i][1] * c);
      path.closePath();
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = 1 - scatter * 0.85;
    paths.forEach((path, i) => { ctx.fillStyle = colors[i]; ctx.fill(path); });
    settled = !moving;
  }

  return {
    build,
    frame,
    pieces: () => pieces,
    start(at = performance.now()) { startAt = at; settled = false; },
    recolor() { readColors(); build(); },
    destroy() { ground.remove(); glaze.remove(); section.classList.remove('has-tiles'); },
  };
}
