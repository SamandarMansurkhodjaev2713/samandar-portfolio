import { projects } from './projects.js';
import { renderCover } from './covers.js';

// Keep the reader in the same discipline, using the homepage's editorial order.
function nextInCategory(project) {
  const featured = ['polus', 'helion', 'byro', 'stones', 'darcha', 'baburism', 'button', 'gorilla', 'softly', 'smilemax', 'tayvero', 'ai-classroom', 'wedding-invitations', 'klawis', 'ttyl', 'meetingflow'];
  const ordered = [
    ...featured.map(slug => projects.find(item => item.slug === slug)).filter(Boolean),
    ...projects.filter(item => !featured.includes(item.slug)),
  ];
  const related = ordered.filter(item => item.category === project.category);
  const sequence = related.length > 1 ? related : ordered;
  return sequence[(sequence.indexOf(project) + 1) % sequence.length];
}

// Only verified local material is presented as an image of a project. Sources
// and dimensions are documented in assets/projects/sources.json. In particular,
// Echelon's supplied asset is an original cover, not an interface screenshot.
const caseMedia = {
  polus: { src:'/samandar-portfolio/assets/projects/polus.webp', width:1600, height:1000, type:'screen' },
  helion: { src:'/samandar-portfolio/assets/projects/helion.webp', width:1600, height:1000, type:'screen' },
  byro: { src:'/samandar-portfolio/assets/projects/byro.webp', width:1600, height:1000, type:'screen' },
  stones: { src:'/samandar-portfolio/assets/projects/stones.webp', width:1600, height:1000, type:'screen' },
  darcha: { src:'/samandar-portfolio/assets/projects/darcha.webp', width:1600, height:1000, type:'screen' },
  baburism: { src:'/samandar-portfolio/assets/projects/baburism.webp', width:1600, height:1000, type:'screen' },
  gorilla: { src:'/samandar-portfolio/assets/projects/gorilla.webp', width:1600, height:1000, type:'screen' },
  button: { src:'/samandar-portfolio/assets/projects/button.webp', width:1348, height:926, type:'screen' },
  klawis: { src:'/samandar-portfolio/assets/projects/klawis.webp', width:1348, height:926, type:'screen' },
  echelon: { src:'/samandar-portfolio/assets/projects/echelon.webp', width:2400, height:1260, type:'cover' },
};

// Frames for the pinned case film: published screens, then the phone view.
const caseGallery = {
  polus: { screens: ['/samandar-portfolio/assets/projects/gallery/polus-2.webp', '/samandar-portfolio/assets/projects/gallery/polus-3.webp'], phone: '/samandar-portfolio/assets/projects/gallery/polus-phone.webp' },
  helion: { screens: ['/samandar-portfolio/assets/projects/gallery/helion-2.webp', '/samandar-portfolio/assets/projects/gallery/helion-3.webp'], phone: '/samandar-portfolio/assets/projects/gallery/helion-phone.webp' },
  byro: { screens: ['/samandar-portfolio/assets/projects/gallery/byro-2.webp', '/samandar-portfolio/assets/projects/gallery/byro-3.webp'], phone: '/samandar-portfolio/assets/projects/gallery/byro-phone.webp' },
  stones: { screens: ['/samandar-portfolio/assets/projects/gallery/stones-2.webp', '/samandar-portfolio/assets/projects/gallery/stones-3.webp'], phone: '/samandar-portfolio/assets/projects/gallery/stones-phone.webp' },
  gorilla: { screens: ['/samandar-portfolio/assets/projects/gallery/gorilla-2.webp', '/samandar-portfolio/assets/projects/gallery/gorilla-3.webp'], phone: '/samandar-portfolio/assets/projects/gallery/gorilla-phone.webp' },
  darcha: { screens: [], phone: '/samandar-portfolio/assets/projects/gallery/darcha-phone.webp' },
  baburism: { screens: ['/samandar-portfolio/assets/projects/gallery/baburism-2.webp'], phone: '/samandar-portfolio/assets/projects/gallery/baburism-phone.webp' },
  button: { screens: ['/samandar-portfolio/assets/projects/gallery/button-2.webp'], phone: '/samandar-portfolio/assets/projects/gallery/button-phone.webp' },
};

// These short openings restate the existing summary/challenge/evidence facts;
// they describe the product before discussing its visual language.
const caseOpening = {
  button: {
    ru:'Сайт маркетингового агентства, где услуги и примеры работ подводят посетителя к разговору о его проекте.',
    en:'A marketing agency website where the services and selected work lead visitors towards a conversation about their own project.',
    uz:'Marketing agentligi sayti. Xizmatlar va ish namunalari tashrifchini o‘z loyihasini muhokama qilishga olib boradi.',
  },
  darcha: {
    ru:'Сайт Darcha в ICHKARI. Гости заранее узнают про кухню, двор и программу и находят всё, что нужно для визита.',
    en:'A website for Darcha at ICHKARI, where guests learn about the kitchen, the courtyard and the programme and find what they need before a visit.',
    uz:'ICHKARI’dagi Darcha sayti. Mehmonlar oshxona, hovli va dastur haqida oldindan bilib oladi va tashrif uchun kerakli ma’lumotni topadi.',
  },
  baburism: {
    ru:'Сайт арт-пространства Бабура Исмаилова: произведения, каталог и история места для знакомства с художником.',
    en:'An art-space website introducing Babur Ismailov through his paintings, the catalogue and the story of the space.',
    uz:'Bobur Ismoilovni asarlari, katalog va makon hikoyasi orqali tanishtiruvchi san’at makoni sayti.',
  },
  stones: {
    ru:'Авторский сайт-концепт о геологических экспедициях. Посетитель исследует материал и масштаб времени через прокрутку.',
    en:'An independent website concept about geological expeditions, exploring material and the scale of time through scrolling.',
    uz:'Geologik ekspeditsiyalar haqidagi mualliflik sayt-konsepti. Tashrifchi aylantirish orqali material va vaqt ko‘lamini o‘rganadi.',
  },
};

/** Bind once after the page is rendered; no polling, observers or frame loop. */
export function bindCaseMedia(container) {
  for (const image of container?.querySelectorAll('[data-case-media] img') || []) {
    const figure = image.closest('[data-case-media]');
    const settle = () => {
      const available = image.naturalWidth > 0;
      figure.dataset.mediaState = available ? 'ready' : 'unavailable';
      const link = image.closest('.cs-image-link');
      if (link) link.hidden = !available;
      const fallback = figure.querySelector('.cs-image-fallback');
      if (fallback) fallback.hidden = available;
    };
    if (image.complete) settle();
    else {
      figure.dataset.mediaState = 'loading';
      image.addEventListener('load', settle, { once:true });
      image.addEventListener('error', settle, { once:true });
    }
  }
}

/** The renderer only presents existing project facts. App owns navigation/focus. */
export function renderCase(slug, { lang, t, loc, esc, nl, icon, caseURL, navURL, external }) {
  const text = key => typeof t === 'function' ? t(key) : t?.[key] ?? key;
  const choose = (ru, en, uz) => lang === 'ru' ? ru : lang === 'uz' ? uz : en;
  const p = projects.find(project => project.slug === slug);
  const back = `<a class="text-link cs-back" href="${esc(navURL('catalog'))}" data-route>${icon('back')}<span>${esc(text('caseBack'))}</span></a>`;
  if (!p) return `<main id="main" class="case-page cs-not-found" tabindex="-1">${back}<span class="cs-missing-number">404</span><h1>${esc(text('caseNotFound'))}</h1><p>${esc(choose('По этому адресу нет проекта в портфолио.', 'There is no portfolio project at this address.', 'Bu manzilda portfolio loyihasi yo‘q.'))}</p><a class="text-link" href="${esc(navURL('catalog'))}" data-route>${esc(text('viewWork'))}${icon()}</a></main>`;

  const next = nextInCategory(p);
  const sourceLabel = p.sourceLabel ? loc(p.sourceLabel) : text('sourceCode');
  const sourceKind = p.sourceType === 'public_case'
    ? choose('Публичный разбор приватного проекта', 'Public case study of a private project', 'Yopiq loyihaning ochiq tahlili')
    : p.sourceType === 'public_catalog'
      ? choose('Каталог решений', 'Solution catalogue', 'Yechimlar katalogi')
      : p.sourceURL
        ? choose('Доступен исходный код', 'Source code available', 'Manba kodi mavjud')
        : p.liveURL
          ? choose('Опубликованный сайт', 'Published website', 'Nashr etilgan sayt')
          : choose('Материалы проекта', 'Project materials', 'Loyiha materiallari');
  const titleClass = p.title.length > 23 ? ' cs-title--long' : p.title.length > 12 ? ' cs-title--medium' : '';
  const solutions = Array.isArray(p.solution) ? p.solution : [];
  const evidence = Array.isArray(p.evidence) ? p.evidence : [];
  const tags = Array.isArray(p.tags) ? p.tags : [];
  const media = caseMedia[p.slug]?.src === p.image ? caseMedia[p.slug] : null;
  const mediaLabel = media?.type === 'screen'
    ? choose('Первый экран сайта', 'Website opening screen', 'Saytning ilk ekrani')
    : choose('Оригинальная обложка проекта', 'Original project cover', 'Loyihaning asl muqovasi');
  const gallery = media?.type === 'screen' ? caseGallery[p.slug] : null;
  const frames = gallery ? [
    { src: media.src, label: choose('Первый экран', 'Opening screen', 'Ilk ekran') },
    ...gallery.screens.map((src, i) => ({ src, label: [choose('Сценарий', 'The flow', 'Ssenariy'), choose('Детали', 'Details', 'Tafsilotlar')][i] })),
    ...(gallery.phone ? [{ src: gallery.phone, phone: true, label: choose('Мобильная версия', 'Mobile view', 'Mobil versiya') }] : []),
  ] : [];
  const filmHTML = frames.length > 1 ? `<section class="cs-film" data-film style="--frames:${frames.length}" aria-label="${esc(choose('Кадры проекта', 'Project frames', 'Loyiha kadrlari'))}">
      <div class="cs-film-pin">
        <div class="cs-film-head"><span class="cs-overline">${esc(choose('Кадры проекта', 'Project frames', 'Loyiha kadrlari'))}</span><span class="cs-film-count" aria-hidden="true" data-film-index>${frames.map((_, i) => `<i${i === 0 ? ' class="is-on is-current"' : ''}></i>`).join('')}</span></div>
        <div class="cs-film-rail">${frames.map((frame, i) => `<figure class="cs-film-frame${frame.phone ? ' cs-film-frame--phone' : ''}${i === 0 ? ' is-active' : ''}"><div class="${frame.phone ? 'cs-phone' : 'cs-film-media'}"><img src="${esc(frame.src)}" alt="${esc(`${p.title}: ${frame.label}`)}" width="${frame.phone ? 430 : 1600}" height="${frame.phone ? 932 : 1000}" loading="lazy" decoding="async"></div><figcaption>${esc(frame.label)}</figcaption></figure>`).join('')}</div>
        <div class="cs-film-progress" aria-hidden="true"><i></i></div>
      </div>
    </section>` : '';
  const chapters = [
    ...(solutions.length ? [['case-solution-title', choose('Решение', 'Solution', 'Yechim')]] : []),
    ...(tags.length ? [['case-tech-title', choose('Технологии', 'Technology', 'Texnologiyalar')]] : []),
    ['case-evidence-title', choose('Материалы', 'Materials', 'Materiallar')],
  ];

  return `<main id="main" class="case-page cs-category-${esc(p.category)}" data-case-slug="${esc(p.slug)}" tabindex="-1">
    <section class="cs-intro" aria-labelledby="case-title" data-tone="theme">
      <div class="cs-topline">${back}<span class="cs-format">${esc(loc(p.kind))}</span></div>
      <h1 id="case-title" class="cs-title${titleClass}" data-reveal>${esc(p.title)}</h1>
      <div class="cs-opening">
        <div class="cs-opening-content">
          <span class="cs-overline">${esc(choose('О проекте', 'The project', 'Loyiha haqida'))}</span>
          <p class="cs-lead">${esc(loc(caseOpening[p.slug] || p.summary))}</p>
          <div class="cs-actions">${external(p.liveURL, text('website'), 'text-link cs-live-link')}${external(p.sourceURL, sourceLabel, 'text-link cs-source-link')}</div>
        </div>
        <aside class="cs-facts" aria-label="${esc(choose('Мой вклад в проект', 'My contribution', 'Loyihadagi hissam'))}"><dl>
          <div><dt>${esc(text('caseRole'))}</dt><dd>${esc(loc(p.role))}</dd></div>
          <div class="cs-goal"><dt id="case-task-title">${esc(choose('Задача', 'The task', 'Vazifa'))}</dt><dd>${esc(loc(p.challenge))}</dd></div>
        </dl></aside>
      </div>
    </section>

    <nav class="cs-chapter-nav" style="--cs-chapters:${chapters.length}" aria-label="${esc(choose('В этом кейсе', 'In this case study', 'Ushbu loyiha tahlilida'))}">${chapters.map(([id, label], index) => `<a href="${esc(caseURL(p.slug) + '#' + id)}" data-route><span class="cs-nav-label">${esc(label)}</span>${icon('down')}</a>`).join('')}</nav>

    ${media?.type === 'screen' ? `<figure class="cs-stage cs-stage--media" data-reveal aria-hidden="true"><img src="${esc(media.src)}" alt="" width="${media.width}" height="${media.height}" decoding="async" fetchpriority="high"></figure>` : `<figure class="cs-stage" data-reveal aria-label="${esc(choose('Типографическая обложка проекта', 'Typographic project cover', 'Loyihaning tipografik muqovasi'))}" data-tone="dark">
      ${renderCover(p, { lang, variant:'case', loading:'eager' })}
    </figure>`}

    <section class="cs-overview" aria-label="${esc(choose('Решения и инструменты', 'Decisions and tools', 'Yechimlar va vositalar'))}" data-tone="theme">
      ${solutions.length ? `<div class="cs-solution" aria-labelledby="case-solution-title">
        <h2 id="case-solution-title" class="cs-section-title" data-reveal>${esc(choose('Ключевые решения', 'Key decisions', 'Asosiy yechimlar'))}</h2>
        <ol class="cs-solution-list">${solutions.map((solution,index) => `<li data-reveal><span class="cs-decision-number" aria-hidden="true"></span><p>${esc(loc(solution))}</p></li>`).join('')}</ol>
      </div>` : ''}
      <div class="cs-technical">
        ${tags.length ? `<section aria-labelledby="case-tech-title"><h2 id="case-tech-title" class="cs-chapter">${esc(choose('Технологии и направления', 'Technologies and disciplines', 'Texnologiyalar va yo‘nalishlar'))}</h2><ul class="cs-tech-list">${tags.map(tag => `<li>${esc(tag)}</li>`).join('')}</ul></section>` : ''}
        ${p.note ? `<aside class="cs-note"><h3>${esc(choose('Контекст и границы', 'Context and scope', 'Kontekst va chegaralar'))}</h3><p>${esc(loc(p.note))}</p></aside>` : ''}
      </div>
    </section>

    ${filmHTML}

    <section class="cs-evidence" aria-labelledby="case-evidence-title" data-tone="theme">
      <div class="cs-evidence-heading"><h2 id="case-evidence-title" data-reveal>${esc(text('caseEvidence'))}</h2><p class="cs-source-kind">${esc(sourceKind)}</p></div>
      ${media ? `<figure class="cs-interface" data-case-media>
        <a class="cs-image-link" href="${esc(media.src)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(choose('Открыть изображение целиком', 'Open full-size image', 'Tasvirni to‘liq ochish'))}"><img src="${esc(media.src)}" alt="${esc(`${p.title}: ${mediaLabel}`)}" width="${media.width}" height="${media.height}" loading="lazy" decoding="async"><span class="cs-image-open">${esc(choose('Рассмотреть целиком', 'View full image', 'To‘liq ko‘rish'))}${icon()}</span></a>
        <div class="cs-image-fallback" hidden><p>${esc(choose('Изображение не загрузилось. Проект можно открыть отдельно.', 'The image could not be loaded. You can open the project separately.', 'Tasvir yuklanmadi. Loyihani alohida ochish mumkin.'))}</p>${external(p.liveURL || p.sourceURL, choose('Открыть проект', 'Open project', 'Loyihani ochish'), 'text-link')}</div>
        <figcaption><span>${esc(mediaLabel)}</span><span>${esc(media.type === 'screen' ? choose('Снимок опубликованного сайта · без кадрирования', 'Published website capture · uncropped', 'Nashr etilgan sayt tasviri · kesilmagan') : choose('Материал из проекта', 'Original project material', 'Loyihadan olingan material'))}</span></figcaption>
      </figure>` : ''}
      <div class="cs-resources">${evidence.map(item => `<article class="cs-resource" data-reveal><h3>${esc(loc(item.title))}</h3><div class="cs-resource-body"><p>${esc(loc(item.text))}</p>${item.url ? external(item.url, choose('Открыть материал', 'Open material', 'Materialni ochish'), 'text-link cs-resource-link') : ''}</div></article>`).join('')}
      ${!evidence.length ? `<p class="cs-no-evidence">${esc(choose('Доступные ссылки указаны в начале кейса.', 'Available links are listed at the start of this case.', 'Mavjud havolalar loyiha boshida ko‘rsatilgan.'))}</p>` : ''}</div>
    </section>

    <section class="cs-contact" aria-labelledby="case-contact-title" data-tone="theme"><h2 id="case-contact-title" data-reveal>${nl(text('contactTitle'))}</h2><button type="button" class="button button-primary cs-contact-button" data-contact="project"><span class="button-fill" aria-hidden="true"></span><span class="button-label"><span class="roll"><span>${esc(text('contactProject'))}</span></span></span><span class="button-arrow">${icon()}</span></button></section>
    <nav class="cs-next" aria-label="${esc(text('caseNext'))}"><div class="cs-next-topline"><span class="cs-next-label">${esc(text('caseNext'))}</span><a class="text-link cs-return" href="${esc(navURL('catalog'))}" data-route><span>${esc(text('caseBack'))}</span>${icon('back')}</a></div><a class="cs-next-link" href="${esc(caseURL(next.slug))}" data-route data-cursor-text="${esc(text('viewProject'))}"><span class="cs-next-preview" aria-hidden="true">${next.image ? `<img src="${esc(next.image)}" alt="" loading="lazy" decoding="async">` : renderCover(next, { lang, variant:'next' })}</span><span class="cs-next-text"><strong>${esc(next.title)}</strong><span>${esc(loc(next.kind))}</span></span><span class="cs-next-arrow">${icon()}</span></a></nav>
  </main>`;
}
