// Experience layer: the opening tile sequence, optional sound,
// the animated favicon and the hoshiya frame that tracks the page. motion.js owns the frame loop
// and calls into these helpers; nothing here runs its own requestAnimationFrame
// except the short-lived intro.

const STAR = 'M0-46 13.5-32.5 32.5-32.5 32.5-13.5 46 0 32.5 13.5 32.5 32.5 13.5 32.5 0 46-13.5 32.5-32.5 32.5-32.5 13.5-46 0-32.5-13.5-32.5-32.5-13.5-32.5Z';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/* ---------- intro: a patch of star-and-cross tiles is laid from the centre out,
   everything but the middle star lifts away, and the screen folds into that star ---------- */

// One lattice period is 92 units: an eight-point star on every lattice point,
// a cross (square + four arms) in every cell centre. Same geometry as the hero name.
const OCT = [[13.5,-32.5],[32.5,-13.5],[32.5,13.5],[13.5,32.5],[-13.5,32.5],[-32.5,13.5],[-32.5,-13.5],[-13.5,-32.5]];
const TIPS = [[0,-46],[32.5,-32.5],[46,0],[32.5,32.5],[0,46],[-32.5,32.5],[-46,0],[-32.5,-32.5]];
const ARM = [[13.5,-13.5],[32.5,-13.5],[46,0],[32.5,13.5],[13.5,13.5]];
const rot = ([x, y], k) => [[x, y], [-y, x], [-x, -y], [y, -x]][k];
const poly = (pts, ox, oy) => pts.map(([x, y]) => `${(x + ox).toFixed(1)},${(y + oy).toFixed(1)}`).join(' ');

function tilePatch(radius = 150) {
  const pieces = [];
  const add = (kind, pts, ox, oy, centre = false) => {
    const d = Math.hypot(ox, oy);
    if (d - 46 > radius) return;
    pieces.push({ kind, pts: poly(pts, ox, oy), d, centre });
  };
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    const ox = i * 92, oy = j * 92, centre = !i && !j;
    add('octagon', OCT, ox, oy, centre);
    TIPS.forEach((tip, k) => add('point', [tip, OCT[(k + 7) % 8], OCT[k]], ox, oy, centre));
    const cx = ox + 46, cy = oy + 46;
    add('square', [[-13.5,-13.5],[13.5,-13.5],[13.5,13.5],[-13.5,13.5]], cx, cy);
    for (let k = 0; k < 4; k++) add('arm', ARM.map(pt => rot(pt, k)), cx, cy);
  }
  return pieces.map(p => `<polygon class="intro-${p.kind}${p.centre ? ' is-centre' : ''}" style="--d:${(p.d / radius * .8 + (p.kind === 'arm' || p.kind === 'point' ? .12 : 0)).toFixed(3)}s" points="${p.pts}"/>`).join('');
}

export function shouldPlayIntro() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('motion-paused')) return false;
  if (location.pathname.includes('/work/')) return false;
  try { return !sessionStorage.getItem('samandar.intro'); } catch { return true; }
}

export async function playIntro({ onReveal = () => {} } = {}) {
  try { sessionStorage.setItem('samandar.intro', '1'); } catch {}
  const el = document.createElement('div');
  el.className = 'intro-loader';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <svg class="intro-patch" viewBox="-160 -160 320 320">
      <defs><clipPath id="intro-clip"><circle r="150"/></clipPath></defs>
      <g clip-path="url(#intro-clip)">${tilePatch()}</g>
    </svg>
    <div class="intro-top"><span>Samandar</span><span>Software / Product Engineer</span></div>`;
  document.body.append(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-laying')));

  // The tiles take ~1.4s to settle; the reveal also waits for the fonts, but never longer than 3.5s.
  const fonts = document.fonts?.ready || Promise.resolve();
  await Promise.race([Promise.all([fonts, wait(1500)]), wait(3500)]);
  el.classList.add('is-lifted');
  await wait(520);
  el.classList.add('is-out');
  onReveal();
  await wait(1100);
  el.remove();
}

/* ---------- sound: a soft drone and tactile ticks, off by default ---------- */
export function createSound() {
  let ctx = null;
  let master = null;
  let drone = null;
  let on = false;
  let lastTick = 0;
  try { on = localStorage.getItem('samandar.sound') === 'on'; } catch {}
  const wanted = on;
  on = false;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    return ctx;
  }
  function startDrone() {
    if (drone || !ensure()) return;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 520;
    filter.Q.value = 0.7;
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.07;
    lfoGain.gain.value = 240;
    lfo.connect(lfoGain).connect(filter.frequency);
    const gain = ctx.createGain();
    gain.gain.value = 0.05;
    const voices = [[110, 'sine', 0], [164.81, 'triangle', 4], [220.5, 'sine', -6]].map(([freq, type, detune]) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      osc.connect(filter);
      osc.start();
      return osc;
    });
    filter.connect(gain).connect(master);
    lfo.start();
    drone = { voices, lfo, gain };
  }
  function set(next) {
    on = next;
    try { localStorage.setItem('samandar.sound', on ? 'on' : 'off'); } catch {}
    document.documentElement.classList.toggle('sound-on', on);
    document.querySelectorAll('[data-sound]').forEach(button => button.setAttribute('aria-pressed', String(on)));
    if (on) {
      if (!ensure()) return;
      ctx.resume();
      startDrone();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.8, ctx.currentTime, 0.6);
    } else if (ctx) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    }
  }
  function blip(kind = 'tick') {
    if (!on || !ctx) return;
    const now = ctx.currentTime;
    if (kind !== 'whoosh' && performance.now() - lastTick < 60) return;
    lastTick = performance.now();
    if (kind === 'whoosh') {
      const length = 0.9;
      const buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const band = ctx.createBiquadFilter();
      band.type = 'bandpass';
      band.Q.value = 1.4;
      band.frequency.setValueAtTime(300, now);
      band.frequency.exponentialRampToValueAtTime(2400, now + length * 0.8);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + length);
      src.connect(band).connect(gain).connect(master);
      src.start(now);
      return;
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const freq = kind === 'hover' ? 1320 : kind === 'press' ? 520 : 880;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.6, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(kind === 'hover' ? 0.018 : 0.035, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain).connect(master);
    osc.start(now);
    osc.stop(now + 0.2);
  }
  // Browsers only start audio after a gesture: honour a saved preference on the first one.
  if (wanted) addEventListener('pointerdown', () => set(true), { once: true });
  return { toggle: () => set(!on), set, blip, get on() { return on; } };
}

/* ---------- animated favicon: the star turns slowly while the tab is visible ---------- */
export function animateFavicon() {
  const link = document.querySelector('link[rel="icon"]');
  if (!link || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const original = link.href;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const path = new Path2D(STAR);
  let angle = 0;
  const draw = () => {
    if (document.hidden || document.body.classList.contains('motion-paused')) return;
    angle = (angle + Math.PI / 32) % (Math.PI / 2);
    ctx.clearRect(0, 0, 64, 64);
    ctx.fillStyle = '#1f3f9b';
    ctx.beginPath();
    ctx.roundRect(0, 0, 64, 64, 14);
    ctx.fill();
    ctx.save();
    ctx.translate(32, 32);
    ctx.rotate(angle);
    ctx.scale(0.56, 0.56);
    ctx.fillStyle = '#e2a947';
    ctx.fill(path);
    ctx.restore();
    link.href = canvas.toDataURL('image/png');
  };
  const timer = setInterval(draw, 140);
  return () => { clearInterval(timer); link.href = original; };
}

/* ---------- hoshiya frame: an ornamental border around the whole screen, the way a
   tiled portal frames its arch. Glazed stars are laid clockwise around it as the page
   scrolls; a loose star rides the leading edge. The band is wide in the hero, thins to a
   line over the work and thickens again, corners lit, at the contact section. ---------- */
const bandStar = (cx, cy, r) => TIPS.map((tip, k) => [tip, OCT[k]]).flat()
  .map(([x, y]) => `${(cx + x * r / 46).toFixed(2)} ${(cy + y * r / 46).toFixed(2)}`).join(' L');
const svgURL = (w, h, svg) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'>${svg}</svg>`)}")`;
const BAND = {
  starsV: svgURL(16, 20, `<path d='M${bandStar(8, 8, 7)}Z'/>`),
  linksV: svgURL(16, 20, `<path d='M8 15.6 10.4 18 8 20.4 5.6 18Z M8 -4.4 10.4 -2 8 .4 5.6 -2Z'/>`),
  starsH: svgURL(20, 16, `<path d='M${bandStar(8, 8, 7)}Z'/>`),
  linksH: svgURL(20, 16, `<path d='M15.6 8 18 5.6 20.4 8 18 10.4Z M-4.4 8 -2 5.6 .4 8 -2 10.4Z'/>`),
};
const ZONES = [['home', 'hero'], ['work', 'work'], ['contact', 'contact']];

export function createMeter() {
  const el = document.createElement('div');
  el.className = 'tile-frame';
  el.setAttribute('aria-hidden', 'true');
  const sides = ['top', 'right', 'bottom', 'left'];
  el.innerHTML = sides.map(side => `<span class="frame-band is-${side}"><i class="band-stars"></i><i class="band-links"></i></span>`).join('')
    + sides.map(side => `<svg class="band-corner is-${side}" viewBox="-50 -50 100 100"><path d="${STAR}"/></svg>`).join('')
    + `<svg class="band-head" viewBox="-50 -50 100 100"><path d="${STAR}"/></svg>`;
  for (const [k, v] of Object.entries(BAND)) el.style.setProperty(`--${k}`, v);
  document.body.append(el);
  const bands = sides.map(side => el.querySelector(`.frame-band.is-${side}`));
  const corners = sides.map(side => el.querySelector(`.band-corner.is-${side}`));
  const head = el.querySelector('.band-head');
  let max = 1, W = 0, H = 0, fw = 10, cell = 12, zones = [], zone = '', laid = -1, turn = '';
  const measure = () => { fw = parseFloat(getComputedStyle(el).getPropertyValue('--fw')) || 10; cell = Math.max(6, fw * 1.25); W = el.clientWidth - fw; H = el.clientHeight - fw; laid = -1; };
  return {
    // Measured once per layout (bind, resize, content change), never inside the frame loop.
    bind() {
      const y = scrollY;
      max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      zones = ZONES.map(([id, name]) => {
        const section = document.getElementById(id);
        if (!section) return null;
        const r = section.getBoundingClientRect();
        return { name, top: r.top + y, bottom: r.bottom + y };
      }).filter(Boolean);
      measure();
    },
    update(y, vh) {
      const mid = y + vh * 0.5;
      const next = zones.find(z => mid >= z.top && mid < z.bottom)?.name || 'page';
      if (next !== zone) { zone = next; el.dataset.zone = zone; measure(); }
      const L = 2 * (W + H);
      const f = Math.min(L, Math.round((clamp(y / max) * L) / cell) * cell);
      if (f !== laid) {
        laid = f;
        // Clockwise from the top-left corner: top, right, bottom (right to left), left (bottom to top).
        const top = clamp(f / W), right = clamp((f - W) / H), bottom = clamp((f - W - H) / W), left = clamp((f - 2 * W - H) / H);
        bands[0].style.clipPath = `inset(0 ${((1 - top) * 100).toFixed(2)}% 0 0)`;
        bands[1].style.clipPath = `inset(0 0 ${((1 - right) * 100).toFixed(2)}% 0)`;
        bands[2].style.clipPath = `inset(0 0 0 ${((1 - bottom) * 100).toFixed(2)}%)`;
        bands[3].style.clipPath = `inset(${((1 - left) * 100).toFixed(2)}% 0 0 0)`;
        [f > 0, top >= 1, right >= 1, bottom >= 1].forEach((on, i) => corners[i].classList.toggle('is-lit', on));
        // The travelling star stands in for the first corner while it sits on it.
        corners[0].classList.toggle('is-under', f < cell * 2 || f > L - cell * 2);
      }
      let hx, hy;
      if (f <= W) { hx = f; hy = 0; }
      else if (f <= W + H) { hx = W; hy = f - W; }
      else if (f <= 2 * W + H) { hx = W - (f - W - H); hy = H; }
      else { hx = 0; hy = H - (f - 2 * W - H); }
      const nextTurn = `translate3d(${hx.toFixed(0)}px,${hy.toFixed(0)}px,0) rotate(${(y * 0.12 % 360).toFixed(1)}deg)`;
      if (nextTurn !== turn) { turn = nextTurn; head.style.transform = nextTurn; }
    },
  };
}
