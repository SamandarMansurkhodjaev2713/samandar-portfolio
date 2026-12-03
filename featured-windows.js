/**
 * Featured-only art direction. The project names in the catalogue continue to
 * use covers.js. These are composed windows, never cropped website screenshots.
 * Assets and source rationale are recorded in assets/projects/featured-sources.json.
 */
const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

const descriptions = {
  ru: {
    baburism: 'Baburism: живопись Бабура Исмаилова в пространстве галереи.',
    darcha: 'Darcha: внутренний двор, дерево, свет и современная узбекская кухня.',
    button: 'BUTTON: красная предметная кнопка и типографика сайта агентства.',
    stones: 'STONES: каменный пласт в тёмном пространстве.'
  },
  en: {
    baburism: 'Baburism: a painting by Babur Ismailov in a gallery composition.',
    darcha: 'Darcha: an inner courtyard, a tree, light and contemporary Uzbek cuisine.',
    button: 'BUTTON: the red physical button and the agency website typography.',
    stones: 'STONES: a geological plate suspended in a dark space.'
  },
  uz: {
    baburism: 'Baburism: Bobur Ismoilov asari galereya kompozitsiyasida.',
    darcha: 'Darcha: ichki hovli, daraxt, yorug‘lik va zamonaviy o‘zbek oshxonasi.',
    button: 'BUTTON: qizil tugma va agentlik saytining tipografik uslubi.',
    stones: 'STONES: qorong‘i makonda tosh qatlami.'
  }
};

const words = {
  ru: { artist: 'Пространство художника', art: 'Живопись · предметы · встречи', courtyard: 'Современная узбекская кухня', courtyardNote: 'Внутренний двор', stoneNote: 'Погружение в материю' },
  en: { artist: 'The artist’s space', art: 'Paintings · objects · encounters', courtyard: 'Contemporary Uzbek cuisine', courtyardNote: 'The inner courtyard', stoneNote: 'A descent into matter' },
  uz: { artist: 'Rassom makoni', art: 'Rangtasvir · buyumlar · uchrashuvlar', courtyard: 'Zamonaviy o‘zbek oshxonasi', courtyardNote: 'Ichki hovli', stoneNote: 'Moddiyat sari sayohat' }
};

function arrow() {
  return '<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="7"><path d="M20 80 79 21M22 20h58v58"/></svg>';
}

export function renderFeaturedWindow(project, { lang = 'ru', loading = 'lazy' } = {}) {
  const slug = project?.slug;
  if (!descriptions.en[slug]) return '';
  const copy = words[lang] || words.en;
  const image = (file, className, width, height) => `<img class="${className}" src="/samandar-portfolio/assets/projects/${file}" width="${width}" height="${height}" loading="${loading === 'eager' ? 'eager' : 'lazy'}" decoding="async" alt="">`;
  let scene = '';
  if (slug === 'baburism') {
    scene = `<div class="fw-baburism-wall"><div class="fw-baburism-rule"></div><span class="fw-baburism-brand">baburism</span><span class="fw-baburism-caption">${esc(copy.artist)}</span><div class="fw-art-frame">${image('baburism-art.webp', 'fw-art-image', 1280, 648)}<span class="fw-art-glaze"></span></div><div class="fw-baburism-name">Babur<br><em>Ismailov.</em></div><span class="fw-baburism-note">${esc(copy.art)}</span><span class="fw-gallery-mark">↗</span></div>`;
  } else if (slug === 'darcha') {
    scene = `<div class="fw-darcha-wall"><span class="fw-darcha-caption">${esc(copy.courtyard)}</span><div class="fw-courtyard-window">${image('darcha-photo.webp', 'fw-courtyard-photo', 1280, 1920)}<span class="fw-courtyard-light"></span></div><span class="fw-darcha-word">darcha</span><div class="fw-darcha-note"><span>ICHKARI</span><span>${esc(copy.courtyardNote)}</span></div><span class="fw-darcha-sill"></span></div>`;
  } else if (slug === 'button') {
    scene = `<div class="fw-button-stage"><div class="fw-button-waves"><i></i><i></i><i></i></div><span class="fw-button-brand"><i></i><span>button<sup>®</sup><br>agency</span></span><div class="fw-button-headline">BRANDS<br>PEOPLE<br><span>CHOOSE.</span></div><div class="fw-button-object"><div class="fw-button-shadow"></div><div class="fw-button-base"></div><div class="fw-button-cap"><span class="fw-button-arrow">${arrow()}</span><strong>LET’S GO</strong><small>START WITH YOUR GOAL</small></div></div><span class="fw-button-bottom">STRATEGY × CREATIVITY × ADVERTISING</span></div>`;
  } else if (slug === 'stones') {
    scene = `<div class="fw-stones-space"><span class="fw-stones-brand">STONES</span><span class="fw-stones-caption">${esc(copy.stoneNote)}</span><div class="fw-stones-title">STONE<br><span>REMEMBERS</span></div><div class="fw-stones-slice">${image('stones-scene.webp', 'fw-stones-image', 2000, 1125)}<span class="fw-stones-glow"></span></div><div class="fw-depth-rail"><i></i><b></b><i></i><i></i><i></i></div><span class="fw-stones-note">WHAT TIME FORGOT</span><span class="fw-stones-orbit"></span></div>`;
  }
  return `<div class="featured-window featured-window--${slug}" data-window="${slug}" data-motion-scene role="img" aria-label="${esc((descriptions[lang] || descriptions.en)[slug])}"><div class="fw-content" aria-hidden="true">${scene}</div></div>`;
}
