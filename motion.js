// Motion layer for the Girih design system.
// One requestAnimationFrame loop drives: wheel smoothing, the cursor, magnetic
// controls, the WebGL girih fields, the featured-work reveal, scroll-lit text,
// marquees and the tile page transition. The DOM is owned by app.js; refresh()
// rebinds after every render and releases the previous WebGL contexts.
import { createField, createReveal } from './girih-gl.js';
import { createTileName } from './tile-type.js';
import { createTileMorph } from './tile-morph.js';
import { createTileScenes } from './tile-scenes.js';
import { shouldPlayIntro, playIntro, createSound, animateFavicon, createMeter } from './experience.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = t => t * t * (3 - 2 * t);
const easeInOut = t => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const hex = value => {
  const h = String(value).trim().replace('#', '');
  return h.length === 6 ? [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255) : [0, 0, 0];
};
const clockFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tashkent' });

export function initMotion() {
  const root = document.documentElement;
  const body = document.body;
  const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const fineQuery = matchMedia('(hover: hover) and (pointer: fine)');
  const listeners = [];
  const listen = (target, type, fn, options) => { target.addEventListener(type, fn, options); listeners.push(() => target.removeEventListener(type, fn, options)); };
  let reduced = false;
  let fine = fineQuery.matches;
  let menuOpen = false;
  let disposed = false;
  let introActive = false;
  const sound = createSound();
  const meter = createMeter();
  const stopFavicon = animateFavicon();
  const tilt = { x: 0, y: 0, at: -1e9 };
  // Page height changes (filters, accordions, late images) move chapter offsets; re-measure lazily.
  let meterQueued = false;
  const pageObserver = 'ResizeObserver' in window ? new ResizeObserver(() => { if (meterQueued) return; meterQueued = true; requestAnimationFrame(() => { meterQueued = false; meter.bind(); }); }) : null;
  pageObserver?.observe(document.body);

  /* ---------- palette: tweened so WebGL follows the CSS theme ---------- */
  const readPalette = () => {
    const cs = getComputedStyle(root);
    const get = name => hex(cs.getPropertyValue(name));
    return { bg: get('--bg'), ink: get('--ink'), hot: get('--hot'), acid: get('--acid'), onAcid: get('--on-acid'), t0: get('--tile-arm'), t1: get('--tile-point'), t2: get('--tile-octagon'), t3: get('--tile-square') };
  };
  let paletteTarget = readPalette();
  const palette = structuredClone(paletteTarget);
  let paletteDirty = true;
  const stepPalette = () => {
    let moving = false;
    for (const key of Object.keys(palette)) for (let i = 0; i < 3; i++) {
      const next = lerp(palette[key][i], paletteTarget[key][i], 0.14);
      const settled = Math.abs(next - paletteTarget[key][i]) < 0.002;
      palette[key][i] = settled ? paletteTarget[key][i] : next;
      if (!settled) moving = true;
    }
    return moving;
  };
  const cssColor = name => getComputedStyle(root).getPropertyValue(name).trim();

  /* ---------- pointer ---------- */
  const pointer = { x: innerWidth * 0.62, y: innerHeight * 0.42, fx: innerWidth * 0.62, fy: innerHeight * 0.42, speed: 0, last: -1e9, on: 0 };

  /* ---------- smooth wheel scrolling (fine pointers only) ---------- */
  const smooth = { target: scrollY, current: scrollY, active: false, tween: null };
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const scrollableAncestor = node => {
    for (let el = node; el && el !== body && el !== root; el = el.parentElement) {
      if (el.nodeType !== 1) continue;
      const style = getComputedStyle(el);
      if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
    }
    return false;
  };
  function scrollToY(y, { instant = false } = {}) {
    const to = clamp(y, 0, maxScroll());
    if (instant || reduced) { smooth.active = false; smooth.tween = null; window.scrollTo({ top: to, behavior: 'instant' }); return; }
    const from = scrollY;
    smooth.tween = { from, to, start: performance.now(), duration: clamp(Math.abs(to - from) * 0.45, 650, 1500) };
    smooth.active = true;
  }

  /* ---------- cursor & magnetic controls ---------- */
  const cursor = { el: null, dot: null, ring: null, label: null, rx: pointer.x, ry: pointer.y, state: '' };
  let magnet = null;
  const releaseMagnet = () => {
    if (!magnet) return;
    const el = magnet.el;
    el.classList.add('is-magnet-release');
    el.style.transform = '';
    setTimeout(() => el.classList.remove('is-magnet-release'), 650);
    magnet = null;
  };

  /* ---------- scene (rebuilt after each render) ---------- */
  let scene = null;
  let revealObserver = null;
  let pendingReveal = [];
  let sweepAt = 0;
  let vh = innerHeight;
  let lastScroll = scrollY;
  let scrollVelocity = 0;
  let headerHidden = false;
  let loadTime = performance.now();
  let introKick = performance.now();

  function splitWords(el) {
    if (el.dataset.split) return [...el.querySelectorAll('.w')];
    el.dataset.split = 'true';
    const words = el.textContent.trim().split(/ +/);
    el.textContent = '';
    return words.map((word, i) => {
      const span = document.createElement('span');
      span.className = 'w';
      span.textContent = word;
      if (i) el.append(' ');
      el.append(span);
      return span;
    });
  }

  function bindHero(section) {
    if (!section) return null;
    const name = section.querySelector('.hero-name');
    const letters = [...section.querySelectorAll('.hero-name .ch')];
    const tiles = name ? createTileName(section, name) : null;
    // The name's tiles travel into the about star; only on the home page and with motion allowed.
    const track = document.querySelector('.about-track');
    const star = track?.querySelector('.about-star');
    const morph = tiles && track && star ? createTileMorph({ tiles, hero: section, track, star }) : null;
    return { section, name, letters, tiles, morph, state: letters.map(() => ({ w: 260, cx: 0 })), centerY: 0 };
  }

  // Share of the works track (in projects) given to the intro headline before the first project.
  const WORKS_INTRO = 0.8;

  // Scroll to where project i stands fully revealed.
  function goToWork(i) {
    const w = scene?.works;
    if (!w) return;
    const index = clamp(i, 0, w.count - 1);
    const raw = (index + 0.68 + WORKS_INTRO) / (w.count + WORKS_INTRO);
    scrollToY(w.top + raw * (w.height - vh));
  }

  // Phones: a sideways swipe on the gallery moves one project; vertical scrolling stays native.
  function swipeWorks(works) {
    let x0 = 0, y0 = 0, t0 = 0, live = false;
    works.stage.addEventListener('touchstart', event => {
      live = event.touches.length === 1;
      if (!live) return;
      x0 = event.touches[0].clientX; y0 = event.touches[0].clientY; t0 = performance.now();
    }, { passive: true });
    works.stage.addEventListener('touchend', event => {
      if (!live) return;
      live = false;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - x0, dy = touch.clientY - y0;
      if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.4 || performance.now() - t0 > 800) return;
      works.stage.classList.add('has-swiped');
      sound.blip('tick');
      goToWork(Math.max(works.active, dx < 0 ? -1 : 0) + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  function bindWorks(track) {
    if (!track) return null;
    let images = [];
    try { images = JSON.parse(track.dataset.images || '[]'); } catch {}
    const stage = track.querySelector('.works-stage');
    const canvas = track.querySelector('.works-canvas');
    const reveal = canvas && images.length ? createReveal(canvas, images) : null;
    const works = {
      track, stage, reveal, count: images.length,
      frame: track.querySelector('.works-frame'),
      infos: [...track.querySelectorAll('.work-info')],
      titles: [...track.querySelectorAll('.work-title')],
      fallbacks: [...track.querySelectorAll('[data-work-image]')],
      ticks: [...track.querySelectorAll('.works-progress i')],
      index: track.querySelector('[data-works-index]'),
      intro: track.querySelector('.works-intro'),
      top: 0, height: 1, active: -2, dirty: true, key: '', hover: 0,
      links: [...track.querySelectorAll('.work-link')].map(link => ({ href: link.getAttribute('href'), label: link.closest('.work-info')?.querySelector('.work-name')?.textContent || '' })),
    };
    if (reveal) reveal.onReady = () => { works.dirty = true; };
    if (stage) swipeWorks(works);
    return works;
  }

  function bindDock(el) {
    if (!el) return null;
    return { el, mark: el.querySelector('.dock-mark'), links: [...el.querySelectorAll('[data-dock]')], zones: [], contact: Infinity, on: null, current: null };
  }
  // Which dock item the reader is in, measured once per layout.
  function layoutDock(dock) {
    const top = id => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + scrollY : null; };
    const bottom = id => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().bottom + scrollY : null; };
    dock.zones = [['about', top('about'), bottom('approach')], ['work', top('work'), bottom('catalog')]].filter(z => z[1] !== null && z[2] !== null);
    dock.contact = top('contact') ?? Infinity;
    dock.places = dock.links.map(link => ({ key: link.dataset.dock, x: link.offsetLeft, w: link.offsetWidth }));
    dock.on = dock.current = null;
  }
  function updateDock(y) {
    const dock = scene.dock;
    if (!dock) return;
    // Shown once past the hero, put away where the contact section's own buttons take over.
    const on = y > vh * 0.7 && y + vh * 0.62 < dock.contact;
    if (on !== dock.on) { dock.on = on; dock.el.classList.toggle('is-on', on); }
    const mid = y + vh * 0.4;
    const current = dock.zones.find(z => mid >= z[1] && mid < z[2])?.[0] || '';
    if (current === dock.current) return;
    dock.current = current;
    dock.links.forEach(link => link.classList.toggle('is-current', link.dataset.dock === current));
    const place = dock.places.find(p => p.key === current);
    dock.el.classList.toggle('has-current', Boolean(place));
    if (place) { dock.el.style.setProperty('--mx', `${place.x}px`); dock.el.style.setProperty('--mw', `${place.w}px`); }
  }

  function unbind() {
    revealObserver?.disconnect();
    revealObserver = null;
    if (!scene) return;
    scene.fields.forEach(f => f.gl?.dispose());
    scene.works?.reveal?.dispose();
    scene.hero?.tiles?.destroy();
    scene.hero?.morph?.destroy();
    scene.scenes?.destroy();
    scene = null;
  }

  function bind() {
    unbind();
    const fields = [...document.querySelectorAll('canvas[data-field]')].map(canvas => ({
      canvas, kind: canvas.dataset.field, section: canvas.parentElement, gl: createField(canvas), start: null, visible: false,
    }));
    const works = bindWorks(document.querySelector('.works-track'));
    root.classList.toggle('no-webgl', fields.some(f => !f.gl) || Boolean(works && !works.reveal));
    scene = {
      fields, works,
      hero: bindHero(document.querySelector('.hero')),
      scenes: document.querySelector('.works-track, .approach-steps') ? createTileScenes() : null,
      dock: bindDock(document.querySelector('.thumb-dock')),
      words: [...document.querySelectorAll('[data-words]')].map(el => ({ el, track: el.closest('[data-pin-track]'), words: splitWords(el), values: [] })),
      films: [...document.querySelectorAll('[data-film]')].map(el => ({ el, rail: el.querySelector('.cs-film-rail'), frames: [...el.querySelectorAll('.cs-film-frame')], index: el.querySelector('[data-film-index]'), bar: el.querySelector('.cs-film-progress'), shift: 0, active: -1 })),
      marquees: [...document.querySelectorAll('[data-marquee]')].map(el => ({ el, track: el.querySelector('.marquee-track'), run: el.querySelector('.marquee-run'), offset: 0, width: 1, dir: 1 })),
      parallax: [...document.querySelectorAll('[data-parallax]')].map(el => ({ el, speed: Number(el.dataset.parallax) || 0.1 })),
      clocks: [...document.querySelectorAll('[data-clock]')],
      preview: document.querySelector('[data-cover-preview]'),
      header: document.querySelector('.site-header'),
      previewPos: { x: pointer.x, y: pointer.y, tilt: 0 },
    };
    paletteDirty = true;
    const targets = [...document.querySelectorAll('[data-reveal],[data-draw]')].filter(el => !(introActive && el.classList.contains('hero')));
    if (reduced || !('IntersectionObserver' in window)) targets.forEach(el => el.classList.add('is-in'));
    else {
      revealObserver = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); revealObserver.unobserve(entry.target); }
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      targets.forEach(el => revealObserver.observe(el));
    }
    pendingReveal = [...targets].filter(el => !el.classList.contains('is-in'));
    tickClock();
    layout();
    if (!introActive) scene.hero?.tiles?.start(performance.now() + 200);
  }

  function fitHeroName() {
    const hero = scene?.hero;
    if (!hero?.name) return;
    const narrow = innerWidth < 700;
    if (hero.tiles) {
      // Tile type: each visible row is fitted to the full width on its own (one row on desktop, SAMAN / DAR on phones).
      // Tall desktop screens (4:3 and squarer) also stack, with wider letters and a height cap.
      const rows = [...hero.name.querySelectorAll('.hero-name-row')].filter(row => getComputedStyle(row).display !== 'none');
      const stacked = rows.length > 1 && !narrow;
      hero.name.style.fontStretch = narrow ? '50%' : stacked ? '100%' : '62.5%';
      const available = hero.name.clientWidth;
      const cap = stacked ? innerHeight * 0.26 : Infinity;
      hero.name.classList.toggle('is-stacked', stacked);
      const sizes = rows.map(row => {
        row.style.fontSize = '100px';
        const letters = [...row.querySelectorAll('.ch')];
        letters.forEach(l => { l.style.fontWeight = narrow ? '700' : '640'; });
        const natural = letters.reduce((sum, l) => sum + l.getBoundingClientRect().width, 0);
        return natural > 0 && available > 0 ? Math.min(cap, (100 * available / natural) * 0.985) : 100;
      });
      // Phones let DAR grow to the full width; tall desktops keep both rows at one size.
      const shared = Math.min(...sizes);
      rows.forEach((row, i) => { row.style.fontSize = `${stacked ? shared : sizes[i]}px`; });
      hero.tiles.build();
      hero.morph?.layout();
      return;
    }
    hero.base = hero.tiles ? (narrow ? 50 : 62.5) : narrow ? 58 : 125;
    hero.max = narrow ? 640 : 900;
    hero.name.style.fontSize = '100px';
    hero.name.style.fontStretch = `${hero.base}%`;
    hero.letters.forEach(l => { l.style.fontWeight = hero.tiles ? '640' : String(hero.max - 80); });
    const natural = hero.letters.reduce((sum, l) => sum + l.getBoundingClientRect().width, 0);
    const available = hero.name.clientWidth;
    if (natural > 0 && available > 0) hero.name.style.fontSize = `${(100 * available / natural) * 0.985}px`;
    hero.letters.forEach((l, i) => { const r = l.getBoundingClientRect(); hero.state[i].cx = r.left + r.width / 2; if (!hero.tiles) l.style.fontWeight = String(Math.round(hero.state[i].w)); });
    hero.tiles?.build();
    const r = hero.name.getBoundingClientRect();
    hero.centerY = r.top + scrollY + r.height / 2;
  }

  // Each title fills the stage width, capped by viewport height, so short
  // names become monumental and long names still fit on one line.
  function fitWorkTitles() {
    const works = scene?.works;
    if (!works?.titles.length) return;
    const width = works.titles[0].parentElement.clientWidth;
    const cap = innerHeight * (innerWidth < 700 ? 0.11 : 0.2);
    let tallest = 0;
    works.titles.forEach(title => {
      title.style.setProperty('--size', '100px');
      const natural = [...title.children].reduce((sum, ch) => sum + ch.getBoundingClientRect().width, 0);
      const size = natural > 0 ? Math.min((100 * width) / natural * 0.99, cap) : cap;
      title.style.setProperty('--size', `${size.toFixed(1)}px`);
      tallest = Math.max(tallest, size);
    });
    works.stage.style.setProperty('--title-size', `${tallest.toFixed(1)}px`);
  }

  function layout() {
    if (!scene) { meter.bind(); return; }
    vh = innerHeight;
    scene.fields.forEach(f => f.gl?.resize());
    fitHeroName();
    const works = scene.works;
    if (works) {
      works.reveal?.resize();
      fitWorkTitles();
      works.top = works.track.getBoundingClientRect().top + scrollY;
      works.height = works.track.offsetHeight;
      works.dirty = true;
    }
    scene.marquees.forEach(m => { m.width = m.run?.getBoundingClientRect().width || 1; });
    scene.films.forEach(f => { f.shift = Math.max(0, (f.rail?.scrollWidth || 0) - f.el.clientWidth); });
    scene.scenes?.layout();
    if (scene.dock) layoutDock(scene.dock);
    meter.bind();
    paletteDirty = true;
  }

  function tickClock() {
    const value = clockFormat.format(new Date());
    scene?.clocks.forEach(el => { if (el.textContent !== value) el.textContent = value; });
  }

  /* ---------- page transition: star-and-cross tiles laid over the page ---------- */
  const tr = { el: document.getElementById('page-transition'), canvas: null, ctx: null, label: null, busy: false };
  if (tr.el) {
    tr.canvas = tr.el.querySelector('canvas');
    tr.ctx = tr.canvas?.getContext('2d') || null;
    tr.label = tr.el.querySelector('.transition-label');
  }
  function sizeTransition() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(innerWidth * dpr);
    const h = Math.round(innerHeight * dpr);
    if (tr.canvas.width !== w || tr.canvas.height !== h) { tr.canvas.width = w; tr.canvas.height = h; }
    tr.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  // The same star-and-cross tiling as the hero name: every piece is laid in place, rotating in
  // from its own centre, then the glaze closes into one colour so the label can sit on it.
  const OCT = [[13.5,-32.5],[32.5,-13.5],[32.5,13.5],[13.5,32.5],[-13.5,32.5],[-32.5,13.5],[-32.5,-13.5],[-13.5,-32.5]];
  const TIPS = [[0,-46],[32.5,-32.5],[46,0],[32.5,32.5],[0,46],[-32.5,32.5],[-46,0],[-32.5,-32.5]];
  const ARM = [[13.5,-13.5],[32.5,-13.5],[46,0],[32.5,13.5],[13.5,13.5]];
  const SQUARE = [[-13.5,-13.5],[13.5,-13.5],[13.5,13.5],[-13.5,13.5]];
  function tilePieces(w, h, div = w < 700 ? 4 : 7) {
    const key = `${w}x${h}x${div}`;
    if (tr.pieces?.key === key) return tr.pieces.list;
    const cell = Math.max(w, h) / div;
    const k = cell / 92;
    const cols = Math.ceil(w / cell) + 1;
    const rows = Math.ceil(h / cell) + 1;
    const ox = (w - (cols - 1) * cell) / 2;
    const oy = (h - (rows - 1) * cell) / 2;
    const list = [];
    const add = (type, pts, x0, y0) => {
      const abs = pts.map(([x, y]) => [x0 + x * k, y0 + y * k]);
      const cx = abs.reduce((sum, pt) => sum + pt[0], 0) / abs.length;
      const cy = abs.reduce((sum, pt) => sum + pt[1], 0) / abs.length;
      if (cx < -cell || cy < -cell || cx > w + cell || cy > h + cell) return;
      list.push({ type, cx, cy, pts: abs.map(([x, y]) => [x - cx, y - cy]) });
    };
    for (let j = -1; j <= rows; j++) for (let i = -1; i <= cols; i++) {
      const x = ox + i * cell, y = oy + j * cell;
      add(2, OCT, x, y);
      TIPS.forEach((tip, n) => add(1, [tip, OCT[(n + 7) % 8], OCT[n]], x, y));
      add(3, SQUARE, x + cell / 2, y + cell / 2);
      for (let r = 0; r < 4; r++) add(0, ARM.map(([px, py]) => [[px, py], [-py, px], [-px, -py], [py, -px]][r]), x + cell / 2, y + cell / 2);
    }
    tr.pieces = { key, list };
    return list;
  }
  function drawTiles(progress, entering, color, origin) {
    const ctx = tr.ctx;
    const w = innerWidth;
    const h = innerHeight;
    ctx.clearRect(0, 0, w, h);
    const far = Math.hypot(w, h);
    const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    for (const piece of tilePieces(w, h)) {
      const d = Math.hypot(piece.cx - origin.x, piece.cy - origin.y) / far;
      const local = smoothstep(clamp((progress * 1.6 - d * 0.6 - (piece.type < 2 ? .06 : 0)) / 0.62));
      const s = entering ? local : 1 - local;
      if (s < 0.02) continue;
      const scale = s * 1.06;
      const turn = (1 - s) * (entering ? -0.9 : 0.9);
      const cos = Math.cos(turn) * scale, sin = Math.sin(turn) * scale;
      const path = paths[piece.type];
      piece.pts.forEach(([x, y], n) => {
        const px = piece.cx + x * cos - y * sin, py = piece.cy + x * sin + y * cos;
        if (n) path.lineTo(px, py); else path.moveTo(px, py);
      });
      path.closePath();
    }
    tr.colors.forEach((fill, n) => { ctx.fillStyle = fill; ctx.fill(paths[n]); });
    const glaze = entering ? clamp((progress - 0.72) / 0.28) : 1 - clamp(progress / 0.28);
    if (glaze > 0) { ctx.globalAlpha = smoothstep(glaze); ctx.fillStyle = color; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1; }
  }
  // Case opening: the project's picture spreads out of the frame that was clicked, tile by tile, until it
  // fills the screen; once the case has rendered underneath, the tiles lift off it from the centre.
  const loadImage = src => new Promise(resolve => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
    setTimeout(() => resolve(img.complete && img.naturalWidth ? img : null), 450);
  });
  const coverRect = (iw, ih, r) => { const k = Math.max(r.width / iw, r.height / ih); return { x: r.left + (r.width - iw * k) / 2, y: r.top + (r.height - ih * k) / 2, w: iw * k, h: ih * k }; };
  function drawCase(progress, entering, img, from) {
    const ctx = tr.ctx, w = innerWidth, h = innerHeight, r = from.rect;
    ctx.clearRect(0, 0, w, h);
    const far = Math.hypot(w, h);
    const clip = new Path2D(), glaze = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    for (const piece of tilePieces(w, h, w < 700 ? 7 : 13)) {
      let s;
      if (entering) {
        // Distance from the clicked frame: tiles inside it are there from the first frame.
        const dx = Math.max(r.left - piece.cx, 0, piece.cx - (r.left + r.width));
        const dy = Math.max(r.top - piece.cy, 0, piece.cy - (r.top + r.height));
        const d = Math.hypot(dx, dy) / far;
        s = d === 0 ? 1 : smoothstep(clamp((progress * 1.5 - d * 1.3 - (piece.type < 2 ? 0.04 : 0)) / 0.42));
      } else {
        const d = Math.hypot(piece.cx - w / 2, piece.cy - h * 0.45) / far;
        s = 1 - smoothstep(clamp((progress * 1.55 - d * 0.95 - (piece.type < 2 ? 0 : 0.05)) / 0.5));
      }
      if (s < 0.02) continue;
      const turn = (1 - s) * (entering ? -0.7 : 0.8);
      const cos = Math.cos(turn) * s, sin = Math.sin(turn) * s;
      piece.pts.forEach(([x, y], n) => {
        const px = piece.cx + x * cos - y * sin, py = piece.cy + x * sin + y * cos;
        if (n) { clip.lineTo(px, py); glaze[piece.type].lineTo(px, py); } else { clip.moveTo(px, py); glaze[piece.type].moveTo(px, py); }
      });
      clip.closePath(); glaze[piece.type].closePath();
    }
    // The picture travels from how the frame showed it to filling the screen.
    const a = coverRect(img.naturalWidth, img.naturalHeight, r);
    const b = coverRect(img.naturalWidth, img.naturalHeight, { left: 0, top: 0, width: w, height: h });
    const k = entering ? easeInOut(clamp(progress / 0.92)) : 1;
    const zoom = entering ? 1 : 1 + progress * 0.05;
    const iw = (a.w + (b.w - a.w) * k) * zoom, ih = (a.h + (b.h - a.h) * k) * zoom;
    const ix = a.x + (b.x - a.x) * k - (iw - (a.w + (b.w - a.w) * k)) / 2, iy = a.y + (b.y - a.y) * k - (ih - (a.h + (b.h - a.h) * k)) / 2;
    // Tiles beyond the picture show their glaze until the picture grows over them.
    tr.colors.forEach((fill, n) => { ctx.fillStyle = fill; ctx.fill(glaze[n]); });
    ctx.save();
    ctx.clip(clip, 'nonzero');
    ctx.drawImage(img, ix, iy, iw, ih);
    // A dark glaze rises so the title can sit on the picture.
    const dim = entering ? clamp((progress - 0.5) / 0.5) * 0.52 : 0.52 * (1 - clamp(progress / 0.3));
    if (dim > 0) { ctx.fillStyle = `rgba(7,10,18,${dim.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
    ctx.restore();
    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = tr.seam;
    ctx.lineWidth = 1;
    ctx.stroke(clip);
    ctx.globalAlpha = 1;
  }
  const animate = (duration, fn) => new Promise(resolve => {
    const start = performance.now();
    const step = now => {
      const p = clamp((now - start) / duration);
      fn(p);
      if (p < 1) requestAnimationFrame(step); else resolve();
    };
    requestAnimationFrame(step);
  });
  const frames = n => new Promise(resolve => { const step = () => (--n <= 0 ? resolve() : requestAnimationFrame(step)); requestAnimationFrame(step); });

  async function transition(label, action, { kind = 'page', from = null } = {}) {
    if (kind === 'section') {
      const from = scrollY;
      action();
      const to = scrollY;
      if (!reduced && Math.abs(to - from) > 2) { window.scrollTo({ top: from, behavior: 'instant' }); scrollToY(to); }
      return;
    }
    if (reduced || !tr.ctx || tr.busy) { action(); return; }
    if (kind === 'close' && from?.src) {
      tr.busy = true;
      const img = await loadImage(from.src);
      if (img) {
        // Leaving a case: tiles close in over it carrying its picture, then the picture folds back
        // into the frame or card it came from; with no such tile in view it lifts off from the centre.
        const full = { rect: { left: 0, top: 0, width: innerWidth, height: innerHeight } };
        sound.blip('whoosh');
        tr.seam = cssColor('--bg');
        tr.colors = ['--tile-arm', '--tile-point', '--tile-octagon', '--tile-square'].map(cssColor);
        tr.el.style.setProperty('--transition-ink', '#f4ecdb');
        tr.label.textContent = label || '';
        tr.el.dataset.kind = 'case';
        tr.el.hidden = false;
        sizeTransition();
        smooth.active = false;
        await animate(680, p => drawCase(1 - p, false, img, full));
        tr.el.classList.add('is-covered');
        try { action(); } finally {
          await frames(3);
          const r = from.target?.();
          const into = r && r.width > 8 && r.height > 8 && r.bottom > 0 && r.top < innerHeight ? { rect: { left: r.left, top: r.top, width: r.width, height: r.height } } : null;
          await animate(220, () => {});
          tr.el.classList.remove('is-covered');
          if (into) {
            await animate(920, p => drawCase(1 - p, true, img, into));
            await animate(180, p => { tr.el.style.opacity = String(1 - p); });
          } else {
            await animate(900, p => drawCase(p, false, img, full));
          }
          tr.el.hidden = true;
          tr.el.style.opacity = '';
          tr.busy = false;
        }
        return;
      }
      tr.busy = false;
      kind = 'page';
    }
    if (kind === 'case' && from?.src) {
      tr.busy = true;
      const img = await loadImage(from.src);
      if (img) {
        sound.blip('whoosh');
        tr.seam = cssColor('--bg');
        tr.colors = ['--tile-arm', '--tile-point', '--tile-octagon', '--tile-square'].map(cssColor);
        tr.el.style.setProperty('--transition-ink', '#f4ecdb');
        tr.label.textContent = label || '';
        tr.el.dataset.kind = 'case';
        tr.el.hidden = false;
        sizeTransition();
        smooth.active = false;
        await animate(860, p => drawCase(p, true, img, from));
        tr.el.classList.add('is-covered');
        try { action(); } finally {
          await frames(3);
          await animate(260, () => {});
          tr.el.classList.remove('is-covered');
          await animate(900, p => drawCase(p, false, img, from));
          tr.el.hidden = true;
          tr.busy = false;
        }
        return;
      }
      tr.busy = false;
      kind = 'page';
    }
    tr.busy = true;
    sound.blip('whoosh');
    const page = kind === 'page';
    const color = page ? cssColor('--ink') : cssColor('--acid');
    tr.colors = ['--tile-arm', '--tile-point', '--tile-octagon', '--tile-square'].map(cssColor);
    tr.el.style.setProperty('--transition-ink', page ? cssColor('--bg') : cssColor('--on-acid'));
    tr.label.textContent = label || '';
    tr.el.dataset.kind = kind;
    tr.el.hidden = false;
    sizeTransition();
    const recent = performance.now() - pointer.last < 1500;
    const origin = recent ? { x: pointer.x, y: pointer.y } : { x: innerWidth / 2, y: innerHeight / 2 };
    smooth.active = false;
    await animate(720, p => drawTiles(p, true, color, origin));
    tr.el.classList.add('is-covered');
    try { action(); } finally {
      await frames(3);
      tr.el.classList.remove('is-covered');
      await animate(760, p => drawTiles(p, false, color, { x: innerWidth / 2, y: innerHeight * 0.45 }));
      tr.el.hidden = true;
      tr.busy = false;
    }
  }

  /* ---------- events ---------- */
  listen(window, 'pointermove', event => {
    if (event.pointerType === 'touch' && !event.isPrimary) return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.last = performance.now();
    const target = event.target.closest?.('[data-spotlight],.button,.index-link');
    if (target) {
      const r = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${(event.clientX - r.left).toFixed(0)}px`);
      target.style.setProperty('--my', `${(event.clientY - r.top).toFixed(0)}px`);
    }
  }, { passive: true });
  listen(document, 'pointerover', event => {
    if (event.pointerType === 'touch') return;
    const magnetic = event.target.closest('[data-magnetic]');
    if (magnet && magnet.el !== magnetic) releaseMagnet();
    if (magnetic && !magnet && fine && !reduced) { magnetic.classList.remove('is-magnet-release'); magnet = { el: magnetic, x: 0, y: 0 }; sound.blip('hover'); }
    if (!cursor.el) return;
    const labelled = event.target.closest('[data-cursor-text]');
    const field = event.target.closest('input,textarea');
    const control = event.target.closest('a,button,label,[role="tab"],summary');
    const text = labelled?.dataset.cursorText || '';
    const state = text ? 'label' : field ? 'text' : control ? 'link' : '';
    if (state !== cursor.state) { cursor.state = state; cursor.el.dataset.state = state; }
    if (cursor.label.textContent !== text) cursor.label.textContent = text;
  });
  listen(document, 'pointerleave', () => { if (cursor.el) cursor.el.dataset.hidden = 'true'; releaseMagnet(); });
  listen(document, 'pointerenter', () => { if (cursor.el) cursor.el.dataset.hidden = 'false'; });
  listen(window, 'pointerdown', event => {
    smooth.active = false; smooth.tween = null;
    if (event.pointerType === 'mouse') cursor.el?.classList.add('is-down');
    // Touch has no cursor: answer each tap on an interactive element with a small star that blooms and fades.
    else if (event.pointerType === 'touch' && !reduced && event.target.closest('a, button, [role=button]')) {
      const star = document.createElement('span');
      star.className = 'tap-star';
      star.style.left = event.clientX + 'px';
      star.style.top = event.clientY + 'px';
      document.body.append(star);
      setTimeout(() => star.remove(), 700);
    }
  }, { passive: true });
  listen(window, 'pointerup', () => cursor.el?.classList.remove('is-down'), { passive: true });
  listen(window, 'wheel', event => {
    if (reduced || !fine || menuOpen || event.ctrlKey || event.defaultPrevented || body.classList.contains('overlay-open')) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || scrollableAncestor(event.target)) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? innerHeight : 1;
    if (!smooth.active || smooth.tween) { smooth.target = scrollY; smooth.current = scrollY; smooth.tween = null; }
    smooth.target = clamp(smooth.target + event.deltaY * unit, 0, maxScroll());
    smooth.active = true;
  }, { passive: false });
  listen(window, 'scroll', () => { if (!smooth.active) { smooth.target = scrollY; smooth.current = scrollY; } }, { passive: true });
  listen(window, 'keydown', event => { if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) { smooth.active = false; smooth.tween = null; } });
  listen(window, 'resize', () => { layout(); }, { passive: true });
  listen(document, 'click', event => {
    if (event.target.closest('[data-replay-intro]')) { event.preventDefault(); api.replayIntro(); }
    if (event.target.closest('[data-sound]')) { event.preventDefault(); sound.toggle(); sound.blip('press'); }
  });
  listen(window, 'deviceorientation', event => {
    if (event.gamma == null || event.beta == null) return;
    tilt.x = clamp(event.gamma / 30, -1, 1);
    tilt.y = clamp((event.beta - 45) / 30, -1, 1);
    tilt.at = performance.now();
  }, { passive: true });
  listen(reduceQuery, 'change', preferences);
  listen(fineQuery, 'change', preferences);
  listen(window, 'pageshow', () => layout());
  const clockTimer = setInterval(tickClock, 10000);

  function preferences() {
    reduced = reduceQuery.matches || body.classList.contains('motion-paused');
    fine = fineQuery.matches;
    body.classList.toggle('reduced-motion', reduceQuery.matches);
    cursor.el = document.querySelector('.smart-cursor');
    cursor.dot = cursor.el?.querySelector('.cursor-dot') || null;
    cursor.ring = cursor.el?.querySelector('.cursor-ring') || null;
    cursor.label = cursor.el?.querySelector('[data-cursor-label]') || null;
    if (!cursor.label) cursor.el = null;
    root.classList.remove('has-cursor'); // the native cursor stays: no ring, no label
    if (reduced) { releaseMagnet(); document.querySelectorAll('[data-reveal],[data-draw]').forEach(el => el.classList.add('is-in')); }
  }

  /* ---------- frame ---------- */
  let last = performance.now();
  let raf = 0;
  function frame(now) {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    // Scroll smoothing: tween for programmatic jumps, inertia for the wheel.
    if (smooth.active) {
      if (smooth.tween) {
        const tw = smooth.tween;
        const p = clamp((now - tw.start) / tw.duration);
        smooth.current = lerp(tw.from, tw.to, easeInOut(p));
        if (p >= 1) { smooth.active = false; smooth.tween = null; }
      } else {
        smooth.current = lerp(smooth.current, smooth.target, 1 - Math.pow(0.0009, dt));
        if (Math.abs(smooth.target - smooth.current) < 0.4) { smooth.current = smooth.target; smooth.active = false; }
      }
      window.scrollTo(0, smooth.current);
    }
    const y = scrollY;
    scrollVelocity = lerp(scrollVelocity, (y - lastScroll) / Math.max(dt, 0.001), 0.2);
    const delta = y - lastScroll;
    lastScroll = y;

    // Pointer smoothing; without a fine pointer the lens drifts on its own.
    const time = (now - loadTime) / 1000;
    const idle = now - pointer.last > 3200 || !fine;
    const tilted = !fine && now - tilt.at < 1500;
    const tx = tilted ? innerWidth * (0.5 + 0.42 * tilt.x) : idle ? innerWidth * (0.5 + 0.34 * Math.cos(time * 0.21)) : pointer.x;
    const ty = tilted ? vh * (0.45 + 0.34 * tilt.y) : idle ? vh * (0.45 + 0.24 * Math.sin(time * 0.29)) : pointer.y;
    const px = pointer.fx;
    const py = pointer.fy;
    const k = tilted ? 0.08 : idle ? 0.04 : 0.15;
    pointer.fx = lerp(pointer.fx, tx, k);
    pointer.fy = lerp(pointer.fy, ty, k);
    pointer.speed = lerp(pointer.speed, clamp((Math.hypot(pointer.fx - px, pointer.fy - py) / Math.max(vh, 1)) * 18), 0.08);
    pointer.on = lerp(pointer.on, reduced ? 0 : 1, 0.03);

    if (paletteDirty) {
      const moving = stepPalette();
      scene?.fields.forEach(f => f.gl?.colors(palette));
      scene?.works?.reveal?.colors(palette);
      if (scene?.works) scene.works.dirty = true;
      paletteDirty = moving;
    }

    // Header hides while reading downward and returns on the way back up.
    const header = scene?.header;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      if (!menuOpen && Math.abs(delta) > 3) {
        const hide = delta > 0 && y > vh * 0.7;
        if (hide !== headerHidden) { headerHidden = hide; header.classList.toggle('is-hidden', hide); }
      }
    }

    // Anchor jumps skip over blocks; reveal anything already above the fold.
    if (pendingReveal.length && now > sweepAt) {
      sweepAt = now + 400;
      pendingReveal = pendingReveal.filter(el => {
        if (el.classList.contains('is-in')) return false;
        if (el.getBoundingClientRect().bottom < 0) { el.classList.add('is-in'); revealObserver?.unobserve(el); return false; }
        return true;
      });
    }
    if (scene) {
      updateFields(now, y);
      updateHero(y);
      updateWords();
      updateWorks(y);
      scene.scenes?.frame(y, vh, reduced);
      updateDock(y);
      updateMarquees(dt);
      updateParallax();
      updatePreview();
      updateFilms();
    }
    meter.update(y, vh);

    // Cursor and magnetic element follow with different inertia.
    if (cursor.el && fine && !reduced) {
      cursor.rx = lerp(cursor.rx, pointer.x, 0.2);
      cursor.ry = lerp(cursor.ry, pointer.y, 0.2);
      cursor.dot.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0)`;
      cursor.ring.style.transform = `translate3d(${cursor.rx.toFixed(1)}px,${cursor.ry.toFixed(1)}px,0)`;
    }
    if (magnet && fine && !reduced) {
      const r = magnet.el.getBoundingClientRect();
      const inside = pointer.x > r.left - 30 && pointer.x < r.right + 30 && pointer.y > r.top - 30 && pointer.y < r.bottom + 30;
      if (!inside) releaseMagnet();
      else {
        const cx = r.left + r.width / 2 - magnet.x;
        const cy = r.top + r.height / 2 - magnet.y;
        magnet.x = lerp(magnet.x, (pointer.x - cx) * 0.26, 0.2);
        magnet.y = lerp(magnet.y, (pointer.y - cy) * 0.34, 0.2);
        magnet.el.style.transform = `translate3d(${magnet.x.toFixed(2)}px,${magnet.y.toFixed(2)}px,0)`;
      }
    }
  }

  function updateFields(now, y) {
    for (const f of scene.fields) {
      // The hero field keeps rendering under the intro so its shaders compile before the reveal.
      if (!f.gl) continue;
      const r = f.section.getBoundingClientRect();
      const visible = r.bottom > 0 && r.top < vh;
      if (!visible) { f.visible = false; continue; }
      if (f.start === null) f.start = f.kind === 'hero' ? introKick : now;
      f.visible = true;
      const progress = f.kind === 'hero' ? clamp(y / Math.max(r.height, 1)) : clamp(1 - (r.bottom - vh * 0.3) / Math.max(r.height, 1));
      const name = f.kind === 'hero' ? scene.hero?.name?.getBoundingClientRect() : f.section.querySelector('.contact-headline')?.getBoundingClientRect();
      f.gl.render({
        time: (now - loadTime) / 1000,
        intro: reduced ? 99 : (now - f.start) / 1000 * 1.05,
        scroll: f.kind === 'hero' ? progress : 0.18 + progress * 0.25,
        mouseX: pointer.fx - r.left, mouseY: pointer.fy - r.top,
        mouseOn: pointer.on, speed: pointer.speed, motion: reduced ? 0 : 1,
        bandTop: name ? name.top - r.top : -1e4, bandBottom: name ? name.bottom - r.top : -1e4,
      });
    }
  }

  function updateHero(y) {
    const hero = scene.hero;
    if (!hero?.name) return;
    const height = hero.section.offsetHeight || vh;
    const progress = clamp(y / height);
    if (hero.tiles) {
      if (hero.morph && !reduced) {
        const m = hero.morph.frame(y, vh, reduced);
        hero.tiles.frame(0, pointer, m > 0);
      } else hero.tiles.frame(progress, pointer);
      return;
    }
    if (progress >= 1) return;
    hero.name.style.fontStretch = `${(hero.base - (hero.base - 50) * progress).toFixed(1)}%`;
    hero.name.style.transform = `translate3d(0,${(-progress * vh * 0.16).toFixed(1)}px,0)`;
    const near = Math.exp(-(((pointer.fy + y - hero.centerY) / (vh * 0.32)) ** 2));
    const spread = innerWidth * 0.085;
    hero.letters.forEach((letter, i) => {
      const s = hero.state[i];
      const target = reduced ? 560 : 260 + (hero.max - 260) * near * Math.exp(-(((pointer.fx - s.cx) / spread) ** 2));
      const next = lerp(s.w, target, 0.16);
      if (Math.abs(next - s.w) > 0.5) { s.w = next; letter.style.fontWeight = String(Math.round(next)); }
    });
  }

  function updateWords() {
    for (const block of scene.words) {
      let p;
      if (block.track) {
        const tr = block.track.getBoundingClientRect();
        if (tr.bottom < 0 || tr.top > vh) continue;
        const raw = clamp(-tr.top / Math.max(tr.height - vh, 1));
        block.track.style.setProperty('--p', raw.toFixed(4));
        p = reduced ? 1 : clamp(raw * 1.25);
      } else {
        const r = block.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        p = reduced ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.25));
      }
      const n = block.words.length;
      block.words.forEach((word, i) => {
        const o = Math.round((0.16 + 0.84 * clamp(p * (n + 3) - i)) * 50) / 50;
        if (o !== block.values[i]) { block.values[i] = o; word.style.setProperty('--o', o); }
      });
    }
  }

  function updateWorks(y) {
    const w = scene.works;
    if (!w) return;
    const sr = w.stage.getBoundingClientRect();
    if (sr.bottom <= 0 || sr.top >= vh) return;
        const raw = clamp((y - w.top) / Math.max(w.height - vh, 1));
    const units = raw * (w.count + WORKS_INTRO) - WORKS_INTRO;
    const idx = clamp(Math.floor(units), 0, w.count - 1);
    const t = units < 0 ? 0 : units >= w.count ? 1 : units - idx;
    const progress = clamp(t / 0.62);
    const active = units < 0 ? -1 : progress >= 0.42 ? idx : idx - 1;
    const introVis = units < 0 ? 1 : idx === 0 ? 1 - clamp(progress / 0.45) : 0;
    const fr = w.frame.getBoundingClientRect();
    const inFrame = fine && pointer.x >= fr.left && pointer.x <= fr.right && pointer.y >= fr.top && pointer.y <= fr.bottom;
    w.hover = lerp(w.hover, inFrame && !reduced ? 1 : 0, 0.08);
    if (w.reveal) {
      const frame = { x: fr.left - sr.left, y: fr.top - sr.top, w: fr.width, h: fr.height };
      const key = `${idx}|${progress.toFixed(4)}|${w.hover.toFixed(3)}|${Math.round(pointer.fx)}|${Math.round(pointer.fy)}|${Math.round(frame.y)}|${Math.round(frame.w)}`;
      if (w.dirty || key !== w.key) {
        w.key = key;
        w.dirty = false;
        w.reveal.render({ index: idx, progress, hover: w.hover, frame, cells: innerWidth < 700 ? 6 : 8, mouseX: pointer.fx - sr.left, mouseY: pointer.fy - sr.top });
      }
    }
    if (active !== w.active) {
      if (w.active !== -2) sound.blip('tick');
      w.active = active;
      w.infos.forEach((info, i) => { const on = i === Math.max(active, 0); info.classList.toggle('is-active', on && active >= 0); info.inert = !on; });
      w.titles.forEach((title, i) => { title.classList.toggle('is-active', i === active); title.classList.toggle('is-past', i < active); });
      w.fallbacks.forEach((img, i) => img.classList.toggle('is-active', i === Math.max(active, 0)));
      if (w.index) w.index.textContent = String(Math.max(active, 0) + 1).padStart(2, '0');
      const link = w.links[Math.max(active, 0)];
      if (link && w.frame) { w.frame.setAttribute('href', link.href); w.frame.setAttribute('aria-label', link.label); }
      w.stage.classList.toggle('has-active', active >= 0);
    }
    w.intro?.style.setProperty('--intro', introVis.toFixed(3));
    w.ticks.forEach((tick, i) => tick.style.setProperty('--p', clamp((units - i) / 0.62).toFixed(3)));
  }

  // Case films: vertical scroll drives a horizontal rail of screens.
  function updateFilms() {
    for (const f of scene.films) {
      const r = f.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh || !f.rail || reduced) continue;
      const p = clamp(-r.top / Math.max(r.height - vh, 1));
      const skew = reduced ? 0 : clamp(-scrollVelocity / 320, -6, 6);
      f.rail.style.transform = `translate3d(${(-p * f.shift).toFixed(1)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
      f.bar?.style.setProperty('--p', p.toFixed(4));
      const center = innerWidth / 2;
      const best = Math.round(p * (f.frames.length - 1));
      f.frames.forEach(frame => {
        const fr = frame.getBoundingClientRect();
        const d = (fr.left + fr.width / 2 - center) / innerWidth;
        frame.style.setProperty('--d', d.toFixed(3));
        frame.style.setProperty('--s', (1 - Math.min(Math.abs(d), 0.7) * 0.16).toFixed(3));
      });
      if (best !== f.active) {
        f.active = best;
        f.index?.querySelectorAll('i').forEach((pip, i) => { pip.classList.toggle('is-on', i <= best); pip.classList.toggle('is-current', i === best); });
        f.frames.forEach((frame, i) => frame.classList.toggle('is-active', i === best));
      }
    }
  }

  function updateMarquees(dt) {
    for (const m of scene.marquees) {
      const r = m.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh || !m.track) continue;
      if (Math.abs(scrollVelocity) > 30) m.dir = scrollVelocity > 0 ? 1 : -1;
      const speed = reduced ? 0 : 60 + Math.min(Math.abs(scrollVelocity) * 0.35, 900);
      m.offset = (m.offset + speed * m.dir * dt) % m.width;
      if (m.offset < 0) m.offset += m.width;
      m.track.style.transform = `translate3d(${(-m.offset).toFixed(1)}px,0,0) skewX(${reduced ? 0 : clamp(-scrollVelocity / 260, -8, 8).toFixed(2)}deg)`;
    }
  }

  function updateParallax() {
    if (reduced) return;
    for (const p of scene.parallax) {
      const r = p.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const offset = (r.top + r.height / 2 - vh / 2) * -p.speed;
      p.el.style.translate = `0 ${offset.toFixed(1)}px`;
    }
  }

  function updatePreview() {
    const el = scene.preview;
    if (!el || !el.classList.contains('is-visible') || !fine) return;
    const pos = scene.previewPos;
    const nx = lerp(pos.x, pointer.x, 0.14);
    pos.tilt = lerp(pos.tilt, clamp((pointer.x - pos.x) * 0.06, -10, 10), 0.12);
    pos.x = nx;
    pos.y = lerp(pos.y, pointer.y, 0.14);
    el.style.transform = `translate3d(${(pos.x + 28).toFixed(1)}px,${(pos.y - el.offsetHeight / 2).toFixed(1)}px,0) rotate(${pos.tilt.toFixed(2)}deg)`;
  }

  /* ---------- API used by app.js ---------- */
  const api = {
    refresh() { preferences(); bind(); },
    invalidateLayout() { layout(); },
    destroy() { disposed = true; cancelAnimationFrame(raf); clearInterval(clockTimer); stopFavicon(); pageObserver?.disconnect(); unbind(); listeners.forEach(off => off()); },
    setMenu(open) { menuOpen = open; if (open) { smooth.active = false; headerHidden = false; scene?.header?.classList.remove('is-hidden'); } },
    transition,
    scrollTo: scrollToY,
    setPaused(paused) { body.classList.toggle('motion-paused', paused); preferences(); paletteDirty = true; },
    setMode() { paletteTarget = readPalette(); paletteDirty = true; requestAnimationFrame(() => { scene?.hero?.tiles?.recolor(); scene?.hero?.morph?.layout(); scene?.scenes?.recolor(); }); },
    replayIntro() {
      const hero = scene?.hero?.section;
      if (!hero || reduced || introActive) { scrollToY(0); return; }
      scrollToY(0, { instant: true });
      startIntro();
    },
    sound,
    goToFeatured() { const track = document.querySelector('.works-track'); if (track) scrollToY(track.getBoundingClientRect().top + scrollY); },
  };

  function revealHero() {
    introActive = false;
    introKick = performance.now();
    scene?.fields.forEach(f => { if (f.kind === 'hero') f.start = introKick; });
    scene?.hero?.tiles?.start(introKick + 150);
    const hero = scene?.hero?.section;
    if (hero) { hero.classList.remove('is-in'); void hero.offsetWidth; hero.classList.add('is-in'); }
  }
  function startIntro() {
    introActive = true;
    scene?.hero?.section.classList.remove('is-in');
    root.classList.add('is-intro');
    playIntro({ lang: root.lang, onReveal: () => { root.classList.remove('is-intro'); revealHero(); } });
  }

  preferences();
  introActive = Boolean(document.querySelector('.hero')) && shouldPlayIntro();
  bind();
  if (introActive) startIntro();
  raf = requestAnimationFrame(frame);
  root.classList.remove('is-booting');
  root.dataset.appReady = 'true';
  document.fonts?.ready.then(() => { if (!disposed) { layout(); root.classList.add('is-ready'); } });
  return api;
}
