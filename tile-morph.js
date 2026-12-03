// Tile morph: the scroll from the hero into "About" carries every glazed tile of
// the name across the screen and re-lays it inside the eight-point star of the
// about section. Same pieces, same colours: the name becomes the ornament.
// Everything is a pure function of scroll position, so it plays backwards too.

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Lattice geometry, period 92 (same as tile-type.js).
const R_IN = 32.5 / Math.cos(Math.PI / 8);
const A = 13.5, B = 32.54;
const INNER = Array.from({ length: 8 }, (_, n) => { const a = (n * 45 + 22.5) * Math.PI / 180; return [Math.cos(a) * R_IN, Math.sin(a) * R_IN]; });
const STAR = [{ type: 2, pts: INNER }, ...Array.from({ length: 8 }, (_, n) => { const a = n * 45 * Math.PI / 180; return { type: 1, pts: [INNER[(n + 7) % 8], [Math.cos(a) * 46, Math.sin(a) * 46], INNER[n]] }; })];
const ARM = [[A, -A], [B, -A], [46, 0], [B, A], [A, A]];
const CROSS = [{ type: 3, pts: [[-A, -A], [A, -A], [A, A], [-A, A]] }, ...[0, 1, 2, 3].map(n => { const c = Math.cos(n * Math.PI / 2), s = Math.sin(n * Math.PI / 2); return { type: 0, pts: ARM.map(([x, y]) => [x * c - y * s, x * s + y * c]) }; })];

// The about star's outline: 16 vertices alternating outer (46) and inner (35.2) radius, viewBox units.
const OUTLINE = Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8 - Math.PI / 2; const r = k % 2 ? 46 * 0.765 : 46; return [Math.cos(a) * r, Math.sin(a) * r]; });
function inStar(x, y, scale) {
  let inside = false;
  for (let i = 0, j = OUTLINE.length - 1; i < OUTLINE.length; j = i++) {
    const xi = OUTLINE[i][0] * scale, yi = OUTLINE[i][1] * scale, xj = OUTLINE[j][0] * scale, yj = OUTLINE[j][1] * scale;
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const hash = (x, y) => { const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return s - Math.floor(s); };

export function createTileMorph({ tiles, hero, track, star }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'tile-stage';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  document.documentElement.classList.add('has-morph');
  const ctx = canvas.getContext('2d');
  let dpr = 1, colors = [], flights = [], extras = [], ready = false, key = '', blank = true;

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    colors = ['--tile-arm', '--tile-point', '--tile-octagon', '--tile-square'].map(n => cs.getPropertyValue(n).trim());
  }

  // Targets live in the star's own frame (unrotated, scale 1); the frame loop places them.
  function layout() {
    const src = tiles.pieces();
    const width = star.clientWidth || star.getBoundingClientRect().width;
    if (!src.length || !width) { ready = false; return; }
    dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    readColors();
    const unit = width / 120; // px per viewBox unit
    const R = 46 * unit;
    const lay = S => {
      const k = S / 92, gap = Math.max(0.6, S * 0.03), out = [];
      const n = Math.ceil(R / S) + 1;
      for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
        for (const [set, cx, cy] of [[STAR, i * S, j * S], [CROSS, (i + 0.5) * S, (j + 0.5) * S]]) {
          for (const piece of set) {
            const pts = piece.pts.map(([x, y]) => [cx + x * k, cy + y * k]);
            const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
            if (!inStar(mx / unit, my / unit, 1)) continue;
            const rel = pts.map(([x, y]) => { const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy) || 1; return [dx - (dx / d) * gap, dy - (dy / d) * gap]; });
            out.push({ x: mx, y: my, pts: rel, type: piece.type, angle: (Math.atan2(mx, -my) + Math.PI * 2) % (Math.PI * 2), r: Math.hypot(mx, my) });
          }
        }
      }
      return out;
    };
    // Size the star's tiles so it holds about as many pieces as the name.
    let S = R / 4;
    const probe = lay(S).length;
    S = clamp(S * Math.sqrt(probe / src.length), 5, R / 2);
    const targets = lay(S);
    flights = []; extras = [];
    const left = Math.min(...src.map(p => p.x)), right = Math.max(...src.map(p => p.x));
    for (let type = 0; type < 4; type++) {
      const from = src.filter(p => p.type === type).sort((a, b) => a.x - b.x || a.y - b.y);
      const to = targets.filter(p => p.type === type).sort((a, b) => a.angle - b.angle || a.r - b.r);
      if (!to.length) continue;
      const used = new Set();
      from.forEach((p, i) => {
        const index = Math.min(to.length - 1, Math.floor((i * to.length) / Math.max(1, from.length)));
        used.add(index);
        const h = hash(p.x, p.y);
        flights.push({ src: p, dst: to[index], type, delay: 0.38 * ((p.x - left) / Math.max(1, right - left)) + h * 0.06, h });
      });
      to.forEach((t, i) => { if (!used.has(i)) extras.push(t); });
    }
    ready = true;
    key = '';
  }

  // Returns the morph progress so the hero knows whether to draw its own copy.
  function frame(y, vh, reduced) {
    if (!ready || reduced) { clear(); return 0; }
    const tr = track.getBoundingClientRect();
    const start = vh * 0.04;
    const end = Math.max(start + 1, tr.top + y);
    const m = clamp((y - start) / (end - start));
    if (m <= 0 || tr.bottom < -vh * 0.2) { clear(); return m; }
    const raw = clamp(-tr.top / Math.max(tr.height - vh, 1));
    const next = `${y.toFixed(1)}|${vh}|${innerWidth}`;
    if (next === key) return m;
    key = next;
    const hb = hero.getBoundingClientRect();
    const sb = star.getBoundingClientRect();
    const cx = sb.left + sb.width / 2, cy = sb.top + sb.height / 2;
    const theta = raw * 67.5 * Math.PI / 180, scale = 0.82 + raw * 0.26;
    const cos = Math.cos(theta) * scale, sin = Math.sin(theta) * scale;
    const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const place = (x, y) => [cx + x * cos - y * sin, cy + x * sin + y * cos];
    for (const f of flights) {
      const a = clamp((m * 1.44 - f.delay) / 1);
      const e = ease(a);
      const sx = hb.left + f.src.x, sy = hb.top + f.src.y;
      const [tx, ty] = place(f.dst.x, f.dst.y);
      // A curved path: the control point swings out to one side, so the name streams in a spiral.
      const dx = tx - sx, dy = ty - sy;
      const bend = 0.32 + f.h * 0.3;
      const qx = (sx + tx) / 2 - dy * bend, qy = (sy + ty) / 2 + dx * bend;
      const u = 1 - e;
      const px = u * u * sx + 2 * u * e * qx + e * e * tx;
      const py = u * u * sy + 2 * u * e * qy + e * e * ty;
      const spin = Math.sin(Math.PI * e) * (f.h - 0.5) * 4;
      const bump = 1 + Math.sin(Math.PI * e) * (0.7 + f.h * 1.1);
      const sc = Math.cos(spin) * bump, ss = Math.sin(spin) * bump;
      const path = paths[f.type];
      const s = f.src.pts, d = f.dst.pts;
      for (let i = 0; i < s.length; i++) {
        const lx = s[i][0] + ((d[i][0] * cos - d[i][1] * sin) - s[i][0]) * e;
        const ly = s[i][1] + ((d[i][0] * sin + d[i][1] * cos) - s[i][1]) * e;
        const vx = px + lx * sc - ly * ss, vy = py + lx * ss + ly * sc;
        if (i) path.lineTo(vx, vy); else path.moveTo(vx, vy);
      }
      path.closePath();
    }
    // Star cells the name could not fill grow in place at the end.
    const grow = clamp((m - 0.72) / 0.28);
    if (grow > 0) for (const t of extras) {
      const [tx, ty] = place(t.x, t.y);
      const path = paths[t.type];
      t.pts.forEach(([x, yy], i) => { const vx = tx + (x * cos - yy * sin) * grow, vy = ty + (x * sin + yy * cos) * grow; if (i) path.lineTo(vx, vy); else path.moveTo(vx, vy); });
      path.closePath();
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    // Once laid, the star steps back so the words of the section can be read over it.
    ctx.globalAlpha = m < 1 ? 1 : 1 - 0.62 * clamp(raw / 0.3);
    paths.forEach((path, i) => { ctx.fillStyle = colors[i]; ctx.fill(path); });
    ctx.globalAlpha = 1;
    blank = false;
    return m;
  }

  function clear() {
    if (blank) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    blank = true;
    key = '';
  }

  return {
    layout,
    frame,
    recolor() { readColors(); key = ''; },
    destroy() { canvas.remove(); document.documentElement.classList.remove('has-morph'); },
  };
}
