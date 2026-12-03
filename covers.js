/** V6: the project's name is the artwork. No screenshots or placeholder objects. */
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
const choose = (value, lang) => typeof value === 'object' ? value?.[lang] ?? value?.en ?? '' : value ?? '';
// Advance widths from the bundled Science Gothic at weight 600 / width 108.
// Keeping this small alphabet local avoids DOM measuring, reflows and a font race.
const glyphAdvance = {A:.9205,B:.89,C:.889,D:.971,E:.858,F:.812,G:.943,H:.991,I:.38,J:.829,K:.9275,L:.757,M:1.0715,N:.995,O:.981,P:.869,Q:.981,R:.909,S:.8735,T:.779,U:.927,V:.8805,W:1.102,X:.853,Y:.871,Z:.786,'0':.928,'1':.4795,'2':.8855,'3':.903,'4':.8795,'5':.831,'6':.8715,'7':.75,'8':.9385,'9':.8885,' ':.3235,'/':.531,'×':.7395,'¡':.405,'!':.405,'-':.534,'.':.3775};
const typeWidth = value => {
  const letters = [...value.toUpperCase()];
  return letters.reduce((width, letter) => width + (glyphAdvance[letter] ?? 1.12), 0) - .055 * Math.max(0, letters.length - 1);
};

export function coverDescription(project, lang = 'ru') {
  return choose(project.kind, lang);
}

// Keep the complete name readable, including small two-column mobile covers.
// This is type sizing from editorial text, not a layout read or a runtime loop.
function titleLines(name) {
  const words = name.trim().split(/\s+/);
  if (words.length < 2 || name.length < 11) return [name];
  let best = [name], difference = Infinity;
  for (let split = 1; split < words.length; split++) {
    const lines = [words.slice(0, split).join(' '), words.slice(split).join(' ')];
    if (lines.some(line => line === '/' || line === '×') || /^[\/×]\s/.test(lines[1])) continue;
    const score = Math.abs(typeWidth(lines[0]) - typeWidth(lines[1]));
    if (score < difference) { best = lines; difference = score; }
  }
  return best;
}

/** Non-interactive cover; visibility and motion budgets belong to motion.js. */
export function renderCover(project, { lang = 'ru', variant = 'card' } = {}) {
  if (!project) return '';
  const safeVariant = ['hero', 'featured', 'card', 'case', 'next', 'preview'].includes(variant) ? variant : 'card';
  const name = String(project.title);
  const lines = titleLines(name);
  const widest = Math.max(...lines.map(typeWidth));
  const size = Math.min(lines.length > 1 ? 11.1 : 21, 87 / Math.max(1, widest)).toFixed(2);
  const seed = [...String(project.slug)].reduce((total, char) => total + char.charCodeAt(0), 0);
  const repeatCount = name.length < 9 ? 3 : 2;
  const run = `<span class="cover-run">${Array.from({ length: repeatCount }, () => `<span>${esc(name)}</span>`).join('')}</span>`;
  const ribbon = direction => `<div class="cover-ribbon cover-ribbon--${direction}" aria-hidden="true"><div class="cover-track">${run}${run}</div></div>`;
  return `<div class="project-cover project-cover--${safeVariant} cover--type" data-cover="${esc(project.slug)}" role="img" aria-label="${esc(`${name}. ${coverDescription(project, lang)}`)}" style="--cover-title-size:${size}cqi;--cover-duration:${18 + seed % 6}s;--cover-delay:-${seed % 11}s">
    ${ribbon('top')}
    <div class="cover-name" aria-hidden="true">${lines.map(line => `<strong>${esc(line)}</strong>`).join('')}</div>
    ${ribbon('bottom')}
  </div>`;
}
