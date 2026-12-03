import { projects, profile, portfolioBackground, capabilityEvidence } from './projects.js';
import { copy } from './i18n.js';
import { v2copy } from './content.js';
import { renderCase, bindCaseMedia } from './cases.js';
import { renderCover } from './covers.js';
import { initMotion } from './motion.js';
import { editorial } from './editorial.js';
import { ui6 } from './ui-v6.js';

const languages = ['ru', 'en', 'uz'];
const catalogBreakpoint = matchMedia('(max-width:700px)');
const app = document.getElementById('app');
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const nl = value => esc(value).replace(/\n/g, '<br>');
const ink = value => String(value??'').split(/\s+/).map((word,i,words)=>`<span class="ink-word" style="--word:${i};--words:${words.length}">${esc(word)}</span>`).join(' ');
const headline = value => String(value??'').split('\n').map((line,index)=>`<span class="headline-line" style="--line:${index}"><span>${esc(line)}</span></span>`).join('');
const stored = key => { try { return localStorage.getItem(key); } catch { return null; } };
const remember = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
const initialLanguage = () => {
  const code = location.pathname.split('/').filter(Boolean)[1];
  if (languages.includes(code)) return code;
  const saved = stored('samandar.language');
  if (languages.includes(saved)) return saved;
  return (navigator.languages || [navigator.language]).map(value=>value.slice(0,2)).find(value=>languages.includes(value)) || 'en';
};
let lang = initialLanguage();
let motion, overlay = null, restoreFocus = null, renderPath = '';
let category = 'all', search = '', limit = 12, contactMode = 'project', expertise = 0;
let catalogView = stored('samandar.catalogView') === 'list' ? 'list' : 'gallery';
let catalogPage=0,activeDelivery=0,deliveryRevision=0,activeApproach=0,activeExperience=-1,previewSlug=null;
let catalogBookmark = null, wallReturn = null, historySaveTimer, navigationRevision = 0;
let toastTimer, overlayCloseTimer;
const t = key => ui6[lang][key] ?? editorial[lang][key] ?? v2copy[lang][key] ?? copy[lang][key] ?? copy.en[key] ?? key;
const loc = value => typeof value === 'object' ? value?.[lang] ?? value?.en ?? '' : value;
const base = () => '/samandar-portfolio/' + lang + '/';
const caseURL = slug => base() + 'work/' + slug + '/';
const navURL = id => base() + '#' + id;
const currentCase = () => location.pathname.split('/work/')[1]?.split('/')[0] || null;
const shortCategory = key => t({web:'filterWeb',product:'filterProduct',automation:'filterAutomation',experiment:'filterExperiment',all:'filterAll'}[key]);
const featuredSlugs = ['polus','helion','byro','stones','darcha','baburism'];
const prioritySlugs = ['polus','helion','byro','stones','darcha','baburism','button','gorilla','softly','smilemax','tayvero','ai-classroom','wedding-invitations','klawis','ttyl','meetingflow','forge','darcha','button','stones'];
const orderedProjects = [...[...new Set(prioritySlugs)].map(slug=>projects.find(project=>project.slug===slug)).filter(Boolean),...projects.filter(project=>!prioritySlugs.includes(project.slug))];
const selectedWork = () => featuredSlugs.map(slug=>projects.find(project=>project.slug===slug)).filter(Boolean);

function icon(name='arrow') {
  const paths = {arrow:'<path d="M4 16 16 4M4 4h12v12"/>',right:'<path d="M3 10h14m-6-6 6 6-6 6"/>',down:'<path d="M10 3v14m-6-6 6 6 6-6"/>',back:'<path d="M17 10H3m6-6-6 6 6 6"/>',close:'<path d="m5 5 10 10M15 5 5 15"/>',sun:'<circle cx="10" cy="10" r="4"/><path d="M10 0v2m0 16v2M0 10h2m16 0h2M3 3l2 2m10 10 2 2M3 17l2-2M15 5l2-2"/>',moon:'<path d="M17 12A8 8 0 0 1 8 3 8 8 0 1 0 17 12Z"/>',plus:'<path d="M10 3v14M3 10h14"/>',check:'<path d="m4 10 4 4 8-8"/>',search:'<circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 5 5"/>'};
  return `<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.arrow}</svg>`;
}
function external(url,label,cls='text-link') {
  return url ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span>${esc(label)}</span>${icon()}</a>` : '';
}
function button(label,attributes='',type='primary') {
  return `<button ${/\btype=/.test(attributes)?'':'type="button"'} class="button button-${type}" ${attributes}><span class="button-fill" aria-hidden="true"></span><span class="button-label">${roll(label)}</span><span class="button-arrow">${icon()}</span></button>`;
}
function routeButton(label,id,cls='button button-outline') {
  return `<a class="${cls}" href="${navURL(id)}" aria-label="${esc(label)}" data-route><span class="button-fill" aria-hidden="true"></span><span class="button-label">${roll(label)}</span><span class="button-arrow">${icon()}</span></a>`;
}
function header() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const nav = [['showcase',t('navWork')],['expertise',t('navExpertise')],['about',t('navAbout')],['contact',ui6[lang].menuLabels.contact]];
  return `<a class="skip-link" href="#main">${esc(t('skipLabel'))}</a>
  <header class="site-header">
    <a class="brand" href="${base()}" data-route aria-label="Samandar — ${lang==='ru'?'главная':lang==='uz'?'bosh sahifa':'home'}">${girihMark('brand-mark')}<span class="brand-word">samandar</span></a>
    <nav class="desktop-nav" aria-label="${esc(t('menuHeading'))}">${nav.map(([id,label],i)=>`<a href="${navURL(id)}" data-route>${roll(label)}</a>`).join('')}</nav>
    <div class="header-controls">
      <div class="language-switch"><button type="button" data-action="language" aria-label="${esc(t('language'))}" aria-expanded="false" aria-controls="language-list" class="language-trigger">${lang.toUpperCase()}<span class="chevron" aria-hidden="true"></span></button>
      <div id="language-list" class="language-list" hidden>${languages.map(code=>`<button type="button" data-lang="${code}" lang="${code}" aria-current="${code===lang?'true':'false'}"><span>${{ru:'Русский',en:'English',uz:'O‘zbekcha'}[code]}</span><b>${code.toUpperCase()}</b></button>`).join('')}</div></div>
      <button type="button" class="sound-toggle" data-sound aria-pressed="${document.documentElement.classList.contains('sound-on')}" aria-label="${esc(t('soundLabel'))}"><span class="sound-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>
      <button type="button" class="theme-toggle" data-action="theme" aria-label="${esc(t(dark?'themeLight':'themeDark'))}"><span class="theme-orb" aria-hidden="true"></span></button>
      <button type="button" class="menu-toggle" data-action="menu" aria-expanded="false" aria-controls="site-menu" aria-label="${esc(t('openMenu'))}"><span class="menu-toggle-text">${roll(t('menu'))}</span><span class="menu-glyph" aria-hidden="true"><i></i><i></i></span></button>
    </div>
  </header>`;
}
const GIRIH_STAR='M0-46 13.5-32.5 32.5-32.5 32.5-13.5 46 0 32.5 13.5 32.5 32.5 13.5 32.5 0 46-13.5 32.5-32.5 32.5-32.5 13.5-46 0-32.5-13.5-32.5-32.5-13.5-32.5Z';
function roll(label){return `<span class="roll"><span>${esc(label)}</span></span>`;}
function chars(text,cls='ch'){return [...String(text)].map((c,i)=>`<span class="${cls}" style="--i:${i}"><span>${c===' '?'&nbsp;':esc(c)}</span></span>`).join('');}
function eyebrow(index,label){return `<span class="eyebrow">${esc(label)}</span>`;}
function girihMark(cls='girih-mark'){return `<svg class="${cls}" viewBox="-50 -50 100 100" aria-hidden="true"><path d="${GIRIH_STAR}"/></svg>`;}
// The three construction stages of a khatam tile: compass, ruler, repeat.
function constructionGlyph(stage){
  const star='M33 0 25.4 6.3 23.3 23.3 6.3 25.4 0 33-6.3 25.4-23.3 23.3-25.4 6.3-33 0-25.4-6.3-23.3-23.3-6.3-25.4 0-33 6.3-25.4 23.3-23.3 25.4-6.3Z';
  const shapes=[
    '<circle r="40" pathLength="1"/><path d="M-48 0H48M0-48V48" pathLength="1"/><path d="M-34-34 34 34M34-34-34 34" pathLength="1"/>',
    '<circle r="40" pathLength="1" class="ghost"/><path d="M-28-28H28V28H-28Z" pathLength="1"/><path d="M0-40 40 0 0 40-40 0Z" pathLength="1"/>',
    `<path d="${star}" pathLength="1"/><path d="M33 0H50M0 33V50M-33 0H-50M0-33V-50M23.3 23.3 50 50M-23.3 23.3-50 50M-23.3-23.3-50-50M23.3-23.3 50-50" pathLength="1"/><path d="M-50-50H50V50H-50Z" pathLength="1" class="ghost"/>`,
  ];
  return `<svg class="construction" viewBox="-54 -54 108 108" aria-hidden="true" data-draw>${shapes[stage%3]}</svg>`;
}
function surfaceField(){return '';}
function sceneHero() {
  const lines=t('heroHeadline').split('\n');
  return `<section class="hero" id="home" data-scroll-anchor data-reveal aria-labelledby="hero-title">
  <div class="hero-top"><p class="eyebrow hero-role">Software / Product Engineer</p><p class="eyebrow hero-geo">${esc(t('heroCity'))}</p></div>
  <h1 class="hero-name" id="hero-title" aria-label="Samandar"><span class="hero-name-row hero-name-wide" aria-hidden="true">${chars('SAMANDAR')}</span><span class="hero-name-row hero-name-stack" aria-hidden="true">${chars('SAMAN')}</span><span class="hero-name-row hero-name-stack" aria-hidden="true">${chars('DAR')}</span></h1>
  <div class="hero-bottom">
    <p class="hero-claim">${lines.map((line,i)=>`<span class="line" style="--l:${i}"><span>${esc(line)}</span></span>`).join('')}</p>
    <div class="hero-summary"><p>${esc(t('heroSupport'))}</p><div class="hero-actions">${routeButton(t('heroExplore'),'showcase','button button-primary')}${button(t('heroContact'),'data-contact="project"','outline')}<button class="text-link hero-hire" type="button" data-contact="hire">${roll(t('heroHire'))}${icon()}</button></div></div>
    <a class="hero-cue" href="${navURL('about')}" data-route aria-label="${esc(t('scrollCue'))}">${girihMark('hero-cue-mark')}<span>${esc(t('scrollCue'))}</span></a>
  </div>
</section>`;
}
function approachSection(){
  const e=editorial[lang];
  return `<section class="approach chapter" id="approach" data-scroll-anchor aria-labelledby="approach-title">
  <div class="chapter-head" data-reveal>${eyebrow(2,e.approachKicker)}<h2 id="approach-title" class="title-xl">${headline(e.approachTitle)}</h2><p class="chapter-lead">${esc(e.approachLead)}</p></div>
  <ol class="approach-steps">${e.approachSteps.map((step,i)=>`<li class="approach-step" data-reveal data-spotlight style="--i:${i}">${constructionGlyph(i)}<h3 class="step-title">${esc(step.title)}</h3><p class="step-question">${esc(step.question)}</p><p class="step-answer">${esc(step.answer)}</p><p class="step-check">${icon('check')}<span>${esc(step.check)}</span></p></li>`).join('')}</ol>
</section>`;
}
function aboutStar(){
  // A khatam built in the order a craftsman would draw it: circle, axes, two squares, the star, the inner ring.
  const parts=[['circle','r="46"'],['path','d="M0-58V58M-58 0H58M-41-41 41 41M41-41-41 41"','about-star-axis'],['path','d="M-32.5-32.5H32.5V32.5H-32.5Z"'],['path','d="M0-46 46 0 0 46-46 0Z"'],['path','d="M0-46 13.5-32.5 32.5-32.5 32.5-13.5 46 0 32.5 13.5 32.5 32.5 13.5 32.5 0 46-13.5 32.5-32.5 32.5-32.5 13.5-46 0-32.5-13.5-32.5-32.5-13.5-32.5Z"','about-star-line'],['circle','r="19"'],['path','d="M0-19 5.6-13.4 13.4-13.4 13.4-5.6 19 0 13.4 5.6 13.4 13.4 5.6 13.4 0 19-5.6 13.4-13.4 13.4-13.4 5.6-19 0-13.4-5.6-13.4-13.4-5.6-13.4Z"','about-star-line']];
  return `<svg class="about-star" viewBox="-60 -60 120 120" aria-hidden="true">${parts.map(([tag,attrs,cls],i)=>`<${tag} ${attrs} pathLength="1" style="--k:${i}"${cls?` class="${cls}"`:''}/>`).join('')}</svg>`;
}
function aboutSection(){
  const e=editorial[lang];
  return `<section class="about chapter" id="about" data-scroll-anchor aria-labelledby="about-title">
  <div class="about-track" data-pin-track>
    <div class="about-pin">
      ${aboutStar()}
      <div class="about-head" data-reveal>${eyebrow(1,e.aboutKicker)}<h2 id="about-title" class="title-l">${headline(e.aboutTitle)}</h2></div>
      <p class="about-lead" data-words>${esc(e.aboutLead)}</p>
      <div class="about-meter" aria-hidden="true"><span class="about-meter-bar"><i></i></span></div>
    </div>
  </div>
  <div class="about-body"><div class="about-paragraphs" data-reveal>${e.aboutParagraphs.map(text=>`<p>${esc(text)}</p>`).join('')}</div></div>
  <dl class="about-facts" data-reveal>${e.aboutFacts.map((fact,i)=>`<div style="--i:${i}"><dt>${esc(fact.label)}</dt><dd>${esc(fact.value)}</dd></div>`).join('')}</dl>
  <div class="about-actions" data-reveal><a class="button button-primary" href="${e.resumeURL}" download><span class="button-fill" aria-hidden="true"></span><span class="button-label">${roll(e.resumeLabel)}</span><span class="button-arrow">${icon('down')}</span></a><span class="about-hint">${esc(e.resumeHint)}</span><a class="text-link" href="${navURL('experience')}" data-route>${roll(t('experienceLabel'))}${icon('down')}</a></div>
</section>`;
}
function workBridge(){return '';}
function featured(){
  const items=selectedWork(),total=String(items.length).padStart(2,'0'),first=items[0];
  return `<section class="works" id="work" data-scroll-anchor aria-labelledby="works-title">
  <div class="works-track" id="showcase" style="--count:${items.length}" data-images="${esc(JSON.stringify(items.map(p=>p.image)))}">
    <div class="works-stage">
      <canvas class="works-canvas" aria-hidden="true"></canvas>
      <div class="works-intro" aria-hidden="true"><span class="eyebrow">${esc(t('workKicker'))}</span><p class="works-intro-title">${headline(t('workHeadline'))}</p><p class="works-intro-text">${esc(t('workIntro'))}</p></div>
      <div class="works-grid">
        <div class="works-head"><h2 class="eyebrow" id="works-title">${esc(t('featuredLabel'))}</h2><div class="works-progress" aria-hidden="true">${items.map(()=>'<i></i>').join('')}</div><p class="works-count" aria-hidden="true"><span data-works-index>01</span> / ${total}</p><p class="works-swipe" aria-hidden="true"><i></i>${esc(t('swipeHint'))}</p></div>
        <ol class="works-info">${items.map((p,i)=>`<li class="work-info" data-work="${i}" ${i?'inert':''}><p class="work-kind"><b aria-hidden="true">${String(i+1).padStart(2,'0')}</b><span>${esc(loc(p.kind))}</span></p><div class="work-meta"><h3 class="work-name">${esc(p.title)}</h3><p class="work-summary">${esc(loc(p.summary))}</p><p class="work-role">${esc(loc(p.role))}</p><p class="work-tags">${p.tags.slice(0,3).map(tag=>`<span>${esc(tag)}</span>`).join('')}</p></div><a class="button button-primary work-link" href="${caseURL(p.slug)}" data-route><span class="button-fill" aria-hidden="true"></span><span class="button-label">${roll(t('viewCase'))}</span><span class="button-arrow">${icon()}</span></a></li>`).join('')}</ol>
        <a class="works-frame" href="${caseURL(first.slug)}" data-route aria-label="${esc(first.title+' — '+t('viewCase'))}" tabindex="-1">${items.map((p,i)=>`<img class="works-fallback" data-work-image="${i}" src="${esc(p.image)}" alt="" loading="lazy" decoding="async">`).join('')}<span class="frame-corner" aria-hidden="true"></span></a>
        <div class="works-titles" aria-hidden="true">${items.map((p,i)=>`<p class="work-title" data-work-title="${i}">${chars(p.title)}</p>`).join('')}</div>
      </div>
    </div>
  </div>
</section>`;
}
function matches() {
  const query=search.trim().toLocaleLowerCase();
  return orderedProjects.filter(project=>(category==='all'||project.category===category)&&(!query||[project.title,loc(project.kind),loc(project.summary),...(project.tags||[])].join(' ').toLocaleLowerCase().includes(query)));
}
function pageSize(){return 12;}
function indexRows(){
  const rows=matches();
  if(!rows.length)return `<li class="empty-index">${esc(t('searchNone'))}</li>`;
  return rows.slice(0,limit).map((p,i)=>`<li class="index-row" data-index-project="${esc(p.slug)}" style="--i:${i%12}"><a class="index-link" href="${caseURL(p.slug)}" data-route><span class="index-num">${String(orderedProjects.indexOf(p)+1).padStart(2,'0')}</span><span class="index-title">${esc(p.title)}</span><span class="index-kind">${esc(loc(p.kind))}</span><span class="index-tags">${esc(p.tags.slice(0,3).join(' · '))}</span><span class="index-arrow" aria-hidden="true">${icon()}</span></a></li>`).join('');
}
function catalogPager(){
  const total=matches().length,shown=Math.min(limit,total);
  return `<p class="catalog-shown"><span>${esc(t('shownLabel'))}</span><b>${String(shown).padStart(2,'0')}</b><span>/ ${String(total).padStart(2,'0')}</span></p><span class="catalog-progress" style="--p:${total?shown/total:1}" aria-hidden="true"></span>${shown<total?`<button type="button" class="button button-outline catalog-more" data-catalog-more><span class="button-fill" aria-hidden="true"></span><span class="button-label">${roll(t('showMore'))}</span><span class="button-arrow">${icon('down')}</span></button>`:''}`;
}
function resultNoun(count) {
  if(lang==='ru'){const tail=count%100,unit=count%10;return tail>=11&&tail<=14?'работ':unit===1?'работа':unit>=2&&unit<=4?'работы':'работ';}
  return lang==='uz'?'ta loyiha':count===1?'project':'projects';
}
function catalog(){
  const rows=matches();
  return `<section class="catalog chapter" id="catalog" data-scroll-anchor aria-labelledby="catalog-title">
  <div class="catalog-heading" data-reveal>${eyebrow(4,t('allWork'))}<h2 id="catalog-title" class="title-xl"><span class="headline-line"><span>${esc(t('catalogTitle'))}<sup>${projects.length}</sup></span></span></h2><p class="chapter-lead">${esc(t('catalogHint'))}</p></div>
  <div class="catalog-controls" data-reveal><div class="catalog-filters" role="group" aria-label="${esc(t('filterLabel'))}">${['all','web','product','automation','experiment'].map(key=>`<button type="button" data-filter="${key}" aria-pressed="${category===key}"><span>${esc(shortCategory(key))}</span><b>${key==='all'?projects.length:projects.filter(p=>p.category===key).length}</b></button>`).join('')}</div><label class="catalog-search">${icon('search')}<input type="search" name="project-search" autocomplete="off" placeholder="${esc(t('searchPlaceholder'))}" aria-label="${esc(t('searchPlaceholder'))}" value="${esc(search)}"></label></div>
  <p class="catalog-results visually-hidden" role="status" aria-live="polite"><b class="result-count">${rows.length}</b> <span class="result-label">${esc(resultNoun(rows.length))}</span></p>
  <ol class="project-index">${indexRows()}</ol>
  <nav class="catalog-pagination" aria-label="${esc(t('catalogPaginationLabel'))}">${catalogPager()}</nav>
</section>`;
}
function expertiseDetail(index){
  const item=ui6[lang].expertiseOutcomes[index];
  return `<div class="expertise-evidence"><span class="expertise-domain" aria-hidden="true">${['WEB','FULL-STACK','AI','QA','DELIVERY'][index]}</span><h3>${esc(item.lead)}</h3><ul class="expertise-points">${item.points.map((text,i)=>`<li style="--i:${i}">${esc(text)}</li>`).join('')}</ul><div class="expertise-proof"><div><span class="eyebrow">${esc(t('expertiseScenario'))}</span><p>${esc(item.scenario)}</p></div><div><span class="eyebrow">${esc(t('expertiseResult'))}</span><p>${esc(item.result)}</p></div></div><p class="expertise-skills">${capabilityEvidence[index].skills.map(text=>`<span>${esc(text)}</span>`).join('')}</p></div>`;
}
function expertiseSection(){
  return `<section class="expertise chapter" id="expertise" data-scroll-anchor data-expertise-index="${expertise}" aria-labelledby="expertise-title">
  <div class="chapter-head" data-reveal>${eyebrow(5,t('capabilitiesKicker'))}<h2 id="expertise-title" class="title-xl">${headline(t('capabilitiesTitle'))}</h2><p class="chapter-lead">${esc(t('capabilitiesIntro'))}</p></div>
  <div class="expertise-layout"><div class="expertise-list" role="tablist" aria-label="${esc(t('navExpertise'))}" aria-orientation="vertical">${capabilityEvidence.map((item,i)=>`<button type="button" class="expertise-tab" role="tab" id="expertise-tab-${i}" aria-controls="expertise-detail" aria-selected="${i===expertise}" tabindex="${i===expertise?0:-1}" data-expertise="${i}" style="--i:${i}"><span class="tab-index">0${i+1}</span><span class="tab-name">${esc(loc(item.title))}</span><span class="tab-sign" aria-hidden="true">${icon('right')}</span></button>`).join('')}</div><div id="expertise-detail" class="expertise-detail" role="tabpanel" aria-labelledby="expertise-tab-${expertise}" data-spotlight>${expertiseDetail(expertise)}</div></div>
</section>`;
}
function experienceSection(){
  const e=editorial[lang];
  return `<section class="experience chapter" id="experience" data-scroll-anchor aria-labelledby="experience-title">
  <div class="chapter-head" data-reveal>${eyebrow(6,e.experienceKicker)}<h2 id="experience-title" class="title-xl">${headline(e.experienceTitle)}</h2><p class="chapter-lead">${esc(e.experienceLead)}</p></div>
  <div class="experience-list">${e.experienceItems.map((item,i)=>`<article class="experience-row ${i===activeExperience?'is-open':''}" data-reveal data-spotlight style="--i:${i}"><div class="experience-context"><span>${esc(e.experienceContexts[i])}</span><span>${esc(e.experienceKinds[i])}</span></div><h3 class="experience-company">${esc(item.company).replace(' · ','<span class="experience-divider"> / </span>')}</h3><p class="experience-role">${esc(item.role)}</p><p class="experience-description">${esc(item.description)}</p><div class="experience-disclosure"><button type="button" data-experience="${i}" aria-expanded="${i===activeExperience}" aria-controls="experience-panel-${i}">${roll(e.experienceAction)}<span class="experience-toggle" aria-hidden="true">${icon('plus')}</span></button><div class="experience-panel" id="experience-panel-${i}" ${i===activeExperience?'':'hidden'}><ul>${item.points.map(point=>`<li>${esc(point)}</li>`).join('')}</ul>${item.linkSlug?`<a href="${caseURL(item.linkSlug)}" data-route class="text-link">${roll(e.experienceLinks[i])}${icon()}</a>`:''}</div></div></article>`).join('')}</div>
</section>`;
}
function hiringSection(){
  const e=editorial[lang];
  return `<section class="hiring chapter" id="hiring" data-scroll-anchor aria-labelledby="hiring-title">
  <div class="chapter-head" data-reveal>${eyebrow(7,e.hiringKicker)}<h2 id="hiring-title" class="title-xl">${headline(e.hiringTitle)}</h2><p class="chapter-lead">${esc(e.hiringLead)}</p></div>
  <div class="hiring-paths">${e.hiringModes.map((mode,i)=>`<article class="hiring-path ${i?'is-team':'is-task'}" data-reveal data-spotlight style="--i:${i}">${girihMark('hiring-star')}<span class="hiring-index">0${i+1}</span><h3>${esc(mode.title)}</h3><p>${esc(mode.text)}</p><ul>${mode.points.map(point=>`<li>${esc(point)}</li>`).join('')}</ul>${button(t(i?'heroHire':'heroContact'),`data-contact="${i?'hire':'project'}"`,i?'outline':'primary')}</article>`).join('')}</div>
</section>`;
}
function deliverySection(){
  const e=editorial[lang];
  return `<section class="delivery chapter" id="delivery" data-scroll-anchor aria-labelledby="delivery-title">
  <div class="chapter-head" data-reveal>${eyebrow(8,e.deliveryKicker)}<h2 id="delivery-title" class="title-xl">${headline(e.deliveryTitle)}</h2><p class="chapter-lead">${esc(e.deliveryLead)}</p></div>
  <ol class="delivery-steps">${e.deliverySteps.map((step,i)=>`<li class="delivery-step" data-reveal style="--i:${i}"><span class="delivery-number" aria-hidden="true">0${i+1}</span><span class="delivery-line" aria-hidden="true"></span><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p><ul>${step.outputs.map(item=>`<li>${icon('check')}<span>${esc(item)}</span></li>`).join('')}</ul></li>`).join('')}</ol>
</section>`;
}
function contactSection() {
  return `<section class="contact-section" id="contact" data-scroll-anchor aria-labelledby="contact-title">
  <canvas class="girih-field" data-field="contact" aria-hidden="true"></canvas>
  <div class="contact-inner">
    <div class="contact-top" data-reveal>${eyebrow(9,t('contactKicker'))}</div>
    <h2 class="contact-headline" id="contact-title" data-reveal>${headline(t('contactHeadline'))}</h2>
    <div class="contact-bottom" data-reveal><p>${esc(t('contactSubline'))}</p><div class="contact-actions">${button(t('heroContact'),'data-contact="project"','primary')}${button(t('heroHire'),'data-contact="hire"','outline')}</div></div>
    <div class="direct-contact" data-reveal><a class="contact-mail" href="mailto:${profile.email}" data-cursor-text="Email"><span>${esc(profile.email)}</span>${icon()}</a>${external(profile.telegram,'Telegram','text-link contact-tg')}</div>
  </div>
</section>`;
}
function footer(){
  return `<footer class="site-footer"><div class="footer-primary"><p class="footer-statement">${esc(t('footerStatement'))}</p><nav aria-label="${esc(t('footerNav'))}"><a href="${navURL('about')}" data-route>${roll(t('navAbout'))}</a><a href="${navURL('catalog')}" data-route>${roll(t('allWork'))}</a><a href="${editorial[lang].resumeURL}" download>${roll(t('resumeLabel'))}</a></nav><div class="footer-social">${external(profile.github,'GitHub')}${external(profile.linkedin,'LinkedIn')}${external(profile.telegram,'Telegram')}</div></div><div class="footer-mark" aria-hidden="true">${chars('SAMANDAR')}</div><div class="footer-secondary"><span>© ${new Date().getFullYear()} ${esc(profile.name)}</span><span class="footer-geo">${esc(t('heroCity'))}</span><div>${!currentCase()?`<button type="button" data-replay-intro>${esc(t('replayIntro'))}</button>`:''}<button type="button" data-sound aria-pressed="${document.documentElement.classList.contains('sound-on')}">${esc(t('soundLabel'))}</button><button type="button" data-action="motion">${esc(t(document.body.classList.contains('motion-paused')?'resumeMotion':'pauseMotion'))}</button><button type="button" data-action="top">${esc(t('backTop'))}${icon('arrow')}</button></div></div></footer>`;
}
function menu(){
  const labels=ui6[lang].menuLabels,items=['home','about','work','catalog','expertise','experience','contact'];
  return `<div class="menu-overlay overlay" id="site-menu" role="dialog" aria-modal="true" aria-label="${esc(t('menuHeading'))}" hidden>
  <div class="menu-backdrop" aria-hidden="true"></div>
  <div class="overlay-top"><a class="brand" href="${base()}" data-route>${girihMark('brand-mark')}<span class="brand-word">samandar</span></a><button type="button" class="close-button" data-action="close" aria-label="${esc(t('closeMenu'))}">${roll(t('closeLabel'))}<span class="close-glyph" aria-hidden="true"><i></i><i></i></span></button></div>
  <div class="menu-layout">
    <nav class="menu-links" aria-label="${esc(t('menuHeading'))}">${items.map((id,i)=>{const label=labels[id]||t('experienceLabel');return `<a href="${id==='home'?base():navURL(id==='work'?'showcase':id)}" aria-label="${esc(label)}" data-menu-section="${id}" data-route data-menu-preview="${i}" style="--i:${i}"><span class="menu-item-name" aria-hidden="true">${chars(label,'mch')}</span>${girihMark('menu-star')}</a>`;}).join('')}</nav>
    <aside class="menu-aside">
      <div class="menu-block"><span class="eyebrow">${esc(t('language'))}</span><div class="menu-locales">${languages.map(code=>`<button type="button" data-lang="${code}" class="${code===lang?'active':''}" aria-pressed="${code===lang}">${code.toUpperCase()}</button>`).join('')}</div></div>
      <div class="menu-block"><span class="eyebrow">${esc(t('contactKicker'))}</span><a class="menu-mail" href="mailto:${profile.email}">${esc(profile.email)}</a><div class="menu-social">${external(profile.telegram,'Telegram')}${external(profile.github,'GitHub')}${external(profile.linkedin,'LinkedIn')}</div></div>
      <div class="menu-block"><a class="button button-primary" href="${editorial[lang].resumeURL}" download><span class="button-fill" aria-hidden="true"></span><span class="button-label">${roll(t('resumeLabel'))}</span><span class="button-arrow">${icon('down')}</span></a></div>
    </aside>
  </div>
  <div class="menu-foot" aria-hidden="true"><span>Software / Product Engineer</span><span>${esc(t('heroCity'))}</span></div>
</div>`;
}
function contactDialog() {
  return `<div class="contact-overlay overlay" id="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title" hidden><div class="contact-dialog-inner">
    <div class="overlay-top"><span class="section-label">${esc(t('contactKicker'))}</span><button type="button" class="close-button" data-action="close" aria-label="${esc(t('closeLabel'))}">${roll(t('closeLabel'))}<span class="close-glyph" aria-hidden="true"><i></i><i></i></span></button></div><h2 id="contact-dialog-title">${headline(t('contactHeadline'))}</h2><div class="contact-modes" role="group" aria-label="${esc(t('contactKicker'))}"><button type="button" data-contact-mode="project" aria-pressed="${contactMode==='project'}">${esc(t('contactProject'))}</button><button type="button" data-contact-mode="hire" aria-pressed="${contactMode==='hire'}">${esc(t('contactHire'))}</button></div>
    <form id="contact-form"><label>${esc(t('formName'))}<input name="name" autocomplete="name" required maxlength="100"></label><label>${esc(t('formEmail'))}<input name="email" type="email" autocomplete="email" required maxlength="180"></label><label class="form-wide">${esc(t('formTask'))}<textarea name="message" rows="3" required minlength="8" maxlength="5000" placeholder="${esc(t('formTaskPlaceholder'))}"></textarea></label><div class="form-wide form-actions">${button(t('formSubmit'),'type="submit"')}<button type="button" class="text-link" data-action="copy-brief">${esc(t('formCopy'))}</button></div><p class="form-wide form-hint">${esc(t('formHint'))}</p></form><div class="contact-dialog-links">${external(profile.telegram,'Telegram')}<a href="mailto:${profile.email}">${profile.email}</a></div>
  </div></div>`;
}
// Phones: the header's controls sit out of thumb reach, so a dock carries the main jumps at the bottom.
function thumbDock(){
  const items=[['showcase','work',t('navWork')],['about','about',t('navAbout')]];
  return `<nav class="thumb-dock" aria-label="${esc(t('dockLabel'))}"><span class="dock-mark" aria-hidden="true"></span>${items.map(([id,key,label])=>`<a href="${navURL(id)}" data-route data-dock="${key}">${esc(label)}</a>`).join('')}<button type="button" class="dock-cta" data-contact="project">${girihMark('dock-star')}<span>${esc(t('dockContact'))}</span></button><button type="button" class="dock-menu" data-action="menu" aria-controls="site-menu" aria-label="${esc(t('openMenu'))}"><span class="menu-glyph" aria-hidden="true"><i></i><i></i></span></button></nav>`;
}
function home() {
  return '<main id="main">'+sceneHero()+aboutSection()+approachSection()+featured()+catalog()+expertiseSection()+experienceSection()+hiringSection()+deliverySection()+contactSection()+'</main>'+thumbDock();
}
function updateMetadata() {
  const p=projects.find(item=>item.slug===currentCase()), origin='https://samandarmansurkhodjaev2713.github.io';
  const missing=Boolean(currentCase()&&!p);
  const title=missing?t('caseNotFound')+' — Samandar':p?p.title+' — Samandar Mansurkhodjaev':(lang==='ru'?profile.nameRu:profile.name)+' — '+profile.title;
  const description=missing?t('caseNotFound'):loc(p?.summary??profile.bio), image=origin+(p?.image||'/samandar-portfolio/assets/social.jpg');
  document.title=title;
  const meta=(attr,name,value)=>{let node=document.head.querySelector(`meta[${attr}="${name}"]`);if(!node){node=document.createElement('meta');node.setAttribute(attr,name);document.head.append(node)}node.content=value};
  meta('name','theme-color',document.documentElement.dataset.theme==='dark'?'#0b1221':'#eee5d2');meta('name','robots',missing?'noindex,follow':'index,follow');meta('name','description',description);meta('property','og:title',title);meta('property','og:description',description);meta('property','og:url',origin+location.pathname);meta('property','og:image',image);meta('property','og:locale',{ru:'ru_RU',en:'en_US',uz:'uz_UZ'}[lang]);meta('name','twitter:title',title);meta('name','twitter:description',description);meta('name','twitter:image',image);
  const canonical=document.head.querySelector('link[rel="canonical"]');if(canonical)canonical.href=origin+location.pathname;
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(node=>{const code=node.hreflang;node.href=origin+'/samandar-portfolio'+(code==='x-default'?(p?'/en/work/'+p.slug+'/':'/'):(p?'/'+code+'/work/'+p.slug+'/':'/'+code+'/'))});
  let schema=document.getElementById('portfolio-structured-data');
  if(missing){schema?.remove();return;}
  if(!schema){schema=document.createElement('script');schema.type='application/ld+json';schema.id='portfolio-structured-data';document.head.append(schema);}
  const person={'@type':'Person','@id':origin+'/#samandar',name:profile.name,alternateName:[profile.nameRu,'Samandar'],jobTitle:profile.title,url:origin+'/',email:profile.email,sameAs:[profile.github,profile.linkedin,profile.telegram]};
  const projectEntity=item=>({'@type':'CreativeWork','@id':origin+caseURL(item.slug)+'#project',url:origin+caseURL(item.slug),name:item.title,description:loc(item.summary),genre:loc(item.kind),contributor:{'@id':person['@id']},...(item.sourceURL?{citation:item.sourceURL}:{}),...(item.liveURL?{sameAs:item.liveURL}:{})});
  const page={'@type':p?'WebPage':'ProfilePage','@id':origin+location.pathname+'#webpage',url:origin+location.pathname,name:title,description,inLanguage:lang,mainEntity:{'@id':p?origin+caseURL(p.slug)+'#project':person['@id']}};
  schema.textContent=JSON.stringify({'@context':'https://schema.org','@graph':[person,page,p?projectEntity(p):{'@type':'ItemList',name:t('catalogTitle'),numberOfItems:orderedProjects.length,itemListElement:orderedProjects.map((item,index)=>({'@type':'ListItem',position:index+1,item:projectEntity(item)}))}]});
}
function render({refresh=true}={}) {
  const slug=currentCase();
  app.innerHTML=header()+(slug?renderCase(slug,{lang,t,loc,esc,nl,icon,caseURL,navURL,external}):home())+footer()+menu()+contactDialog()+'<div class="catalog-preview" data-cover-preview hidden aria-hidden="true"></div>';
  bindCaseMedia(app);
  document.documentElement.lang=lang;
  const skipIntro=document.querySelector('[data-skip-intro]');if(skipIntro)skipIntro.textContent=lang==='ru'?'Пропустить':lang==='uz'?'O‘tkazib yuborish':'Skip intro';
  document.body.classList.toggle('is-case',Boolean(slug));
  renderPath=location.pathname;
  updateMetadata();if(refresh)motion?.refresh();
}
function focusable(container) {return [...container.querySelectorAll('a[href],button:not([disabled]),input,textarea,[tabindex="0"]')].filter(node=>!node.hidden&&!node.closest('[inert]')&&node.getBoundingClientRect().width>0);}
function setBackgroundInert(value) {document.querySelectorAll('.site-header,main,.site-footer').forEach(node=>{node.inert=value});}
function openOverlay(id) {
  closeOverlay(false);
  hideCatalogPreview();hideLanguage();
  overlay=document.getElementById(id);if(!overlay)return;
  restoreFocus=document.activeElement;overlay.hidden=false;document.body.classList.add('overlay-open');setBackgroundInert(true);
  if(id==='site-menu')syncMenuLocation();
  document.querySelector('.menu-toggle').setAttribute('aria-expanded',String(id==='site-menu'));motion?.setMenu(true);
  const active=overlay;
  requestAnimationFrame(()=>{if(active!==overlay)return;active.classList.add('is-open');(active.querySelector('.close-button')||focusable(active)[0])?.focus({preventScroll:true})});
}
function closeOverlay(focus=true) {
  if(!overlay)return;
  clearTimeout(overlayCloseTimer);
  const active=overlay;
  active.classList.remove('is-open');active.classList.add('is-closing');
  const finish=()=>{
    active.hidden=true;active.classList.remove('is-closing');
    if(overlay!==active)return;
    overlay=null;document.body.classList.remove('overlay-open');setBackgroundInert(false);
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded','false');motion?.setMenu(false);
    if(focus&&restoreFocus?.isConnected)restoreFocus.focus({preventScroll:true});
  };
  if(focus&&!document.body.classList.contains('reduced-motion'))overlayCloseTimer=setTimeout(finish,active.id==='site-menu'?450:260);else finish();
}

function hideLanguage() {
  const list=document.getElementById('language-list');
  if(list?.contains(document.activeElement))document.querySelector('.language-trigger')?.focus({preventScroll:true});
  if(list)list.hidden=true;document.querySelector('.language-trigger')?.setAttribute('aria-expanded','false');
}
function getTarget(hash) {try{return document.getElementById(decodeURIComponent(hash.replace(/^#/,'')))}catch{return null;}}
function anchorTop(id) {
  const track=document.querySelector('.opening-sequence'),stage=track?.querySelector('.opening-stage');
  if(id==='about'&&!document.body.classList.contains('reduced-motion')&&track&&stage&&getComputedStyle(stage).position==='sticky') {
    return track.getBoundingClientRect().top+scrollY+Math.max(0,track.offsetHeight-stage.offsetHeight)*.78;
  }
  const element=document.getElementById(id);
  if(!element)return 0;
  // Reveal transforms are visual offsets, not the destination in document flow.
  // Their bounding boxes can place the final heading underneath the fixed header.
  let top=0;for(let node=element;node;node=node.offsetParent)top+=node.offsetTop;
  const headerOffset=document.querySelector('.site-header')?.offsetHeight||0;
  const featuredFlow=id==='showcase'&&Boolean(element.querySelector('.works-stage'))&&getComputedStyle(element.querySelector('.works-stage')).position!=='sticky';
  const offset=featuredFlow?headerOffset:['work','showcase','home'].includes(id)?0:id.startsWith('case-')?(parseFloat(getComputedStyle(element).scrollMarginTop)||headerOffset+88):headerOffset+24;
  return Math.max(0,top-offset);
}
function snapshotView() {
  const project=document.activeElement?.closest('[data-index-project]');
  return {path:renderPath,y:scrollY,category,search,limit,catalogView,catalogPage,expertise,
    focusProject:project?.dataset.indexProject||null,
    focusProjectTop:project?project.getBoundingClientRect().top:null};
}
function checkpointView() {
  if(renderPath!==location.pathname)return;
  history.replaceState({...history.state,samandarView:snapshotView()},'');
}
function restoreViewState(view) {
  category=['all','web','product','automation','experiment'].includes(view.category)?view.category:'all';
  search=typeof view.search==='string'?view.search:'';
  limit=Math.min(projects.length,Math.max(12,Number(view.limit)||12));
  const restoredIndex=matches().findIndex(project=>project.slug===view.focusProject);
  if(restoredIndex>=limit)limit=Math.ceil((restoredIndex+1)/12)*12;
  expertise=Math.min(capabilityEvidence.length-1,Math.max(0,Number(view.expertise)||0));
}
// A case opens out of the picture that was clicked: the gallery frame, the link's own preview, or the row itself.
function caseOrigin(route,target){
  const slug=target.pathname.split('/work/')[1]?.split('/')[0];
  const project=slug&&projects.find(item=>item.slug===slug);
  if(!project?.image)return null;
  const stage=route.closest('.works-stage');
  const source=stage?stage.querySelector('.works-frame'):route.querySelector('img')||route;
  const rect=source.getBoundingClientRect();
  if(rect.width<8||rect.height<8||rect.bottom<0||rect.top>innerHeight)return null;
  if(stage)wallReturn={slug,y:scrollY,path:base()};
  return {title:project.title,src:project.image,rect:{left:rect.left,top:rect.top,width:rect.width,height:rect.height}};
}
// Leaving a case for the home page: the picture folds back into its tile, found once home has rendered.
function caseTarget(slug){
  const frame=document.querySelector('.works-stage .works-frame');
  if(frame&&document.querySelector(`.work-info.is-active a[href*="/work/${CSS.escape(slug)}/"]`))return frame.getBoundingClientRect();
  const row=document.querySelector(`[data-index-project="${CSS.escape(slug)}"]`)||document.querySelector(`.project-index a[href*="/work/${CSS.escape(slug)}/"]`)?.closest('li');
  return row?(row.querySelector('img')||row).getBoundingClientRect():null;
}
function caseClosing(target){
  const slug=currentCase(),project=slug&&projects.find(item=>item.slug===slug);
  if(!project?.image||target.pathname!==base())return null;
  return {title:project.title,src:project.image,close:true,target:()=>caseTarget(slug)};
}
async function navigate(url,{push=true,animate=true,label='',restore=null,from=null,returnY=null}={}) {
  const next=new URL(url,location.origin);
  const revision=++navigationRevision;
  const action=()=>{
    if(revision!==navigationRevision)return;
    const samePage=next.pathname===renderPath;
    if(push){
      checkpointView();
      const catalog=document.getElementById('catalog');
      if(catalog&&next.pathname.includes('/work/')){
        const rect=catalog.getBoundingClientRect();
        if(rect.top<innerHeight&&rect.bottom>100)catalogBookmark=snapshotView();
      }
    }
    closeOverlay(false);hideLanguage();
    if(push&&next.pathname+next.hash!==location.pathname+location.hash)history.pushState({catalogBookmark},'',next.pathname+next.hash);
    const nextLang=next.pathname.split('/').filter(Boolean)[1];if(languages.includes(nextLang))lang=nextLang;
    if(restore)restoreViewState(restore);
    if(!samePage||restore)render({refresh:false});
    const id=next.hash.replace('#','');
    const savedTarget=restore?.focusProject?document.querySelector(`[data-index-project="${CSS.escape(restore.focusProject)}"] .index-link`):null;
    const target=savedTarget||(id?getTarget(next.hash):document.querySelector('main'));
    window.scrollTo({top:returnY!=null?returnY:restore?Math.max(0,Number(restore.y)||0):id?anchorTop(id):0,behavior:'instant'});
    if(id==='about'){
      document.querySelector('.opening-sequence')?.setAttribute('data-phase','about');
      const about=document.getElementById('about');if(about){about.inert=false;about.setAttribute('aria-hidden','false');}
    }
    if(samePage&&!restore)motion?.invalidateLayout({reveal:false});else motion?.refresh();
    if(savedTarget&&Number.isFinite(restore.focusProjectTop)){
      const row=savedTarget.closest('[data-index-project]');
      window.scrollTo({top:Math.max(0,scrollY+row.getBoundingClientRect().top-restore.focusProjectTop),behavior:'instant'});
    }
    if(target&&!target.matches('a,button,input,textarea'))target.setAttribute('tabindex','-1');
    target?.focus({preventScroll:true});
    checkpointView();
  };
  if(animate&&motion)await motion.transition(label||t('navWork'),action,{kind:next.pathname===renderPath?'section':from?.close?'close':from?'case':'page',from});else action();
}
function capturePosition() {
  const y=scrollY, anchors=[...document.querySelectorAll('[data-scroll-anchor]')];
  const about=document.getElementById('about'),stage=document.querySelector('.opening-stage');
  if(about&&stage&&getComputedStyle(stage).position!=='sticky'){
    const rect=about.getBoundingClientRect();
    if(rect.top<=120&&rect.bottom>120)return {id:'about',ratio:-rect.top/Math.max(rect.height,1),y};
  }
  const element=anchors.find(el=>{const r=el.getBoundingClientRect();return r.top<=120&&r.bottom>120})||anchors[0];
  return element?{id:element.id,ratio:(y-element.offsetTop)/Math.max(element.offsetHeight,1),y}:{y};
}
async function changeLanguage(next) {
  if(!languages.includes(next))return;
  if(next===lang){hideLanguage();return;}
  const position=capturePosition(),slug=currentCase();
  const revision=++navigationRevision;
  await motion.transition(next.toUpperCase(),()=>{
    if(revision!==navigationRevision)return;
    closeOverlay(false);lang=next;remember('samandar.language',next);
    const bookmark=history.state?.catalogBookmark||catalogBookmark;
    if(bookmark)catalogBookmark={...bookmark,path:base()};
    history.replaceState({...history.state,catalogBookmark},'',slug?caseURL(slug):base()+location.hash);
    render({refresh:false});
    const element=document.getElementById(position.id);
    window.scrollTo({top:element?scrollY+element.getBoundingClientRect().top+position.ratio*element.offsetHeight:position.y,behavior:'instant'});
    motion.refresh();document.querySelector('.language-trigger')?.focus({preventScroll:true});checkpointView();
  },{kind:'language'});
}
async function toggleTheme() {
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  await motion.transition(t(next==='dark'?'themeDark':'themeLight'),()=>{
    document.documentElement.dataset.theme=next;remember('samandar.theme',next);motion.setMode(next);
    const control=document.querySelector('[data-action="theme"]');control.setAttribute('aria-label',t(next==='dark'?'themeLight':'themeDark'));
    document.querySelector('meta[name="theme-color"]').content=next==='dark'?'#0b1221':'#eee5d2';
  },{kind:'theme'});
}
function updateIndex({animate=true}={}){
  const container=document.querySelector('.project-index');if(!container)return;
  hideCatalogPreview();const rows=matches(),before=animate==='append'?container.children.length:0;
  container.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
  container.innerHTML=indexRows();
  document.querySelector('.result-count').textContent=rows.length;
  document.querySelector('.result-label').textContent=resultNoun(rows.length);
  document.querySelector('.catalog-pagination').innerHTML=catalogPager();
  motion?.invalidateLayout();
  if(animate&&!document.body.matches('.reduced-motion,.motion-paused'))[...container.children].slice(before).forEach((row,i)=>row.animate([{opacity:0,transform:'translate3d(0,32px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:700,delay:Math.min(i,12)*38,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
  checkpointView();
}
function chooseCatalogView(view) {
  if(!['gallery','list'].includes(view)||view===catalogView)return;
  catalogView=view;catalogPage=0;remember('samandar.catalogView',view);
  document.getElementById('catalog').dataset.view=view;
  document.querySelectorAll('[data-catalog-view]').forEach(node=>node.setAttribute('aria-pressed',String(node.dataset.catalogView===view)));
  updateIndex();
  checkpointView();
}
function chooseExpertise(index,focus=false) {
  const previous=expertise;
  expertise=(index+capabilityEvidence.length)%capabilityEvidence.length;
  document.querySelectorAll('[data-expertise]').forEach((el,i)=>{el.setAttribute('aria-selected',String(i===expertise));el.tabIndex=i===expertise?0:-1});
  document.getElementById('expertise').dataset.expertiseIndex=String(expertise);
  const panel=document.getElementById('expertise-detail');
  panel.getAnimations().forEach(animation=>animation.cancel());
  panel.innerHTML=expertiseDetail(expertise);panel.setAttribute('aria-labelledby','expertise-tab-'+expertise);
  if(focus)document.getElementById('expertise-tab-'+expertise).focus();
  if(!document.body.matches('.reduced-motion,.motion-paused')){
    const direction=expertise>=previous?1:-1;
    panel.animate([{opacity:.2,transform:`translate3d(${direction*22}px,10px,0)`},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:480,easing:'cubic-bezier(.18,.76,.2,1)'});
  }
  motion?.invalidateLayout();checkpointView();
}
function setDisclosurePanel(panel,open,animate=true){
  if(!panel)return;
  const initial=panel.hidden?0:panel.getBoundingClientRect().height;
  panel.getAnimations().forEach(item=>item.cancel());
  panel.hidden=false;panel.inert=!open;
  const finalHeight=open?panel.scrollHeight:0;
  const skip=!animate||document.body.matches('.reduced-motion,.motion-paused');
  if(skip){panel.hidden=!open;panel.style.removeProperty('overflow');motion?.invalidateLayout();return Promise.resolve()}
  panel.style.overflow='hidden';
  const animation=panel.animate([{height:initial+'px',opacity:initial?1:0},{height:finalHeight+'px',opacity:open?1:0}],{duration:380,easing:'cubic-bezier(.22,.72,.22,1)'});
  const finished=new Promise(resolve=>{
    animation.onfinish=()=>{panel.hidden=!open;panel.style.removeProperty('overflow');motion?.invalidateLayout();resolve()};
    animation.oncancel=()=>resolve();
  });
  motion?.invalidateLayout();
  return finished;
}
function chooseExperience(index){
  activeExperience=activeExperience===index?-1:index;
  document.querySelectorAll('[data-experience]').forEach((node,i)=>{
    const open=i===activeExperience,was=node.getAttribute('aria-expanded')==='true';
    node.setAttribute('aria-expanded',String(open));node.closest('.experience-row').classList.toggle('is-open',open);
    if(open!==was)setDisclosurePanel(document.getElementById('experience-panel-'+i),open);
  });
}
function chooseDelivery(index){
  const changed=activeDelivery!==index;
  const revision=changed?++deliveryRevision:deliveryRevision;
  const selected=document.querySelector('[data-delivery="'+index+'"]');
  activeDelivery=index;
  const animate=matchMedia('(max-width:760px)').matches;
  const transitions=[];
  document.querySelectorAll('[data-delivery]').forEach((node,i)=>{
    const open=i===activeDelivery,was=node.getAttribute('aria-expanded')==='true';
    node.setAttribute('aria-expanded',String(open));node.querySelector('.fold-mark').textContent=open?'−':'+';
    node.closest('.delivery-fold').classList.toggle('is-open',open);
    if(open!==was)transitions.push(setDisclosurePanel(document.getElementById('delivery-panel-'+i),open,animate));
  });
  motion?.invalidateLayout();
  if(animate&&changed)Promise.all(transitions).then(()=>{
    // Returning to the same index is a new request. An earlier cancelled
    // expansion must not scroll during it, or after a route/locale re-render.
    if(revision!==deliveryRevision||activeDelivery!==index||!selected?.isConnected)return;
    const top=selected.getBoundingClientRect().top,edge=(document.querySelector('.site-header')?.offsetHeight||0)+12;
    if(top<edge)window.scrollTo({top:Math.max(0,scrollY+top-edge),behavior:document.body.matches('.reduced-motion,.motion-paused')?'instant':'smooth'});
  });
}
function notify(message) {const el=document.getElementById('toast');el.textContent=message;el.classList.add('is-visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('is-visible'),3200);}
function brief() {
  const form=document.getElementById('contact-form');if(!form.reportValidity())return null;
  const data=new FormData(form);
  return (contactMode==='hire'?t('contactHire'):t('contactProject'))+'\n\n'+t('formName')+': '+data.get('name')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message');
}
async function copyBrief() {
  const value=brief();if(!value)return;
  try{await navigator.clipboard.writeText(value);notify(t('formCopied'));}
  catch{const field=document.querySelector('[name="message"]');field.value=value;field.focus();field.select();notify(t('formEmailFallback'));}
}
document.addEventListener('click',event=>{
  const route=event.target.closest('a[data-route]');
  if(route&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
    event.preventDefault();const target=new URL(route.href),bookmark=history.state?.catalogBookmark||catalogBookmark;
    const restore=currentCase()&&target.pathname===base()&&target.hash==='#catalog'&&bookmark?.path===base()?bookmark:null;
    const opening=caseOrigin(route,target),closing=opening?null:caseClosing(target);
    // A case opened from the gallery returns to the gallery, standing on that project.
    const toWall=closing&&wallReturn?.slug===currentCase()&&wallReturn.path===base()&&['#catalog','#showcase'].includes(target.hash);
    navigate(toWall?navURL('showcase'):route.href,{label:opening?.title||closing?.title||route.getAttribute('aria-label')||route.querySelector('.button-label>span:not([aria-hidden])')?.textContent||route.textContent.trim().slice(0,40),restore:toWall?null:restore,from:opening||closing,returnY:toWall?wallReturn.y:null});return;
  }
  const locale=event.target.closest('[data-lang]');if(locale){changeLanguage(locale.dataset.lang);return;}
  const contact=event.target.closest('[data-contact]');if(contact){contactMode=contact.dataset.contact;document.querySelectorAll('[data-contact-mode]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.contactMode===contactMode)));openOverlay('contact-dialog');return;}
  const mode=event.target.closest('[data-contact-mode]');if(mode){contactMode=mode.dataset.contactMode;document.querySelectorAll('[data-contact-mode]').forEach(el=>el.setAttribute('aria-pressed',String(el===mode)));return;}
  const filter=event.target.closest('[data-filter]');if(filter){category=filter.dataset.filter;catalogPage=0;document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el===filter)));updateIndex();return;}
  const more=event.target.closest('[data-catalog-more]');if(more){limit=Math.min(projects.length,limit+12);updateIndex({animate:'append'});document.querySelector(`.project-index > li:nth-child(${limit-11}) a`)?.focus({preventScroll:true});return;}
  const page=event.target.closest('[data-catalog-page]');if(page){if(page.disabled||Number(page.dataset.catalogPage)===catalogPage)return;const total=Math.ceil(matches().length/pageSize());catalogPage=Math.min(total-1,Math.max(0,Number(page.dataset.catalogPage)));updateIndex();const toolbar=document.querySelector('.catalog-toolbar');const target=Math.max(0,scrollY+toolbar.getBoundingClientRect().top-document.querySelector('.site-header').offsetHeight-18);if(toolbar.getBoundingClientRect().top<document.querySelector('.site-header').offsetHeight)window.scrollTo({top:target,behavior:document.body.classList.contains('reduced-motion')?'instant':'smooth'});document.querySelector('.project-index h3 a')?.focus({preventScroll:true});return;}
  const decision=event.target.closest('[data-approach]');if(decision){activeApproach=Number(decision.dataset.approach);document.querySelectorAll('[data-approach]').forEach((node,i)=>{const open=i===activeApproach;node.setAttribute('aria-expanded',String(open));node.querySelector('.fold-mark').textContent=open?'−':'+';node.closest('.decision').classList.toggle('is-open',open);document.getElementById('decision-'+i).hidden=!open;});motion?.invalidateLayout();return;}
  const experienceControl=event.target.closest('[data-experience]');if(experienceControl){chooseExperience(Number(experienceControl.dataset.experience));return;}
  const fold=event.target.closest('[data-delivery]');if(fold){chooseDelivery(Number(fold.dataset.delivery));return;}
  const view=event.target.closest('[data-catalog-view]');if(view){chooseCatalogView(view.dataset.catalogView);return;}
  const expert=event.target.closest('[data-expertise]');if(expert){chooseExpertise(Number(expert.dataset.expertise));return;}
  const action=event.target.closest('[data-action]');
  if(!action){if(!event.target.closest('.language-switch'))hideLanguage();return;}
  switch(action.dataset.action){
    case 'language': {const list=document.getElementById('language-list');list.hidden=!list.hidden;action.setAttribute('aria-expanded',String(!list.hidden));break;}
    case 'menu':openOverlay('site-menu');break;
    case 'close':closeOverlay();break;
    case 'theme':toggleTheme();break;

    case 'top':navigate(location.pathname,{label:currentCase()?projects.find(project=>project.slug===currentCase())?.title||'SAMANDAR':'SAMANDAR'});break;
    case 'motion': {const paused=!document.body.classList.contains('motion-paused');motion.setPaused(paused);remember('samandar.motion',paused?'paused':'full');action.textContent=t(paused?'resumeMotion':'pauseMotion');break;}
    case 'copy-brief':copyBrief();break;
  }
});
document.addEventListener('input',event=>{if(event.target.name==='project-search'){search=event.target.value;catalogPage=0;updateIndex();}});
document.addEventListener('pointerover',event=>{
  const item=event.target.closest('[data-menu-preview]');if(item)updateMenuPreview(item);
  const row=event.target.closest('[data-index-project]');if(row&&event.pointerType!=='touch')showCatalogPreview(row);
});

document.addEventListener('pointerout',event=>{const row=event.target.closest('[data-index-project]');if(row&&!row.contains(event.relatedTarget))hideCatalogPreview();});
function showCatalogPreview(row){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  const preview=document.querySelector('[data-cover-preview]'),project=projects.find(p=>p.slug===row.dataset.indexProject);if(!preview||!project)return;
  if(previewSlug!==project.slug){
    previewSlug=project.slug;
    preview.innerHTML=`<div class="preview-card">${project.image?`<img src="${esc(project.image)}" alt="" decoding="async">`:renderCover(project,{lang,variant:'preview',loading:'eager'})}</div><span class="preview-kind">${esc(loc(project.kind))}</span>`;
    preview.classList.remove('is-swap');void preview.offsetWidth;preview.classList.add('is-swap');
  }
  preview.hidden=false;preview.classList.add('is-visible');
}
function hideCatalogPreview(){const preview=document.querySelector('[data-cover-preview]');if(preview)preview.classList.remove('is-visible');previewSlug=null;}
function syncMenuLocation() {
  let id='home';
  if(currentCase())id='catalog';
  else {
    const anchors=[...document.querySelectorAll('[data-scroll-anchor]')];
    const visible=anchors.find(node=>{const rect=node.getBoundingClientRect();return rect.top<=140&&rect.bottom>140});
    id=visible?.id||'home';
    const about=document.querySelector('.about-scene'),aboutRect=about?.getBoundingClientRect();
    if(id==='home'&&about?.getAttribute('aria-hidden')==='false'&&aboutRect.top<=140&&aboutRect.bottom>140)id='about';
    id={profile:'about',hiring:'contact',delivery:'approach',showcase:'work'}[id]||id;
  }
  document.querySelectorAll('[data-menu-section]').forEach(node=>{const active=node.dataset.menuSection===id;node.classList.toggle('is-current',active);if(active)node.setAttribute('aria-current','location');else node.removeAttribute('aria-current');});
  const active=document.querySelector('.menu-links .is-current');if(active)updateMenuPreview(active);
}

function updateMenuPreview(item){
 document.querySelectorAll('.menu-links a').forEach(link=>link.classList.toggle('is-preview',link===item));
}
document.addEventListener('focusin',event=>{const item=event.target.closest('[data-menu-preview]');if(item)updateMenuPreview(item);});
document.addEventListener('focusout',event=>{if(event.target.closest('[data-index-project]'))hideCatalogPreview();});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){if(overlay){event.preventDefault();closeOverlay();}else hideLanguage();}
  if(overlay&&event.key==='Tab'){const nodes=focusable(overlay);if(!nodes.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  if(event.target.matches('[data-expertise]')&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();chooseExpertise(event.key==='Home'?0:event.key==='End'?capabilityEvidence.length-1:expertise+(['ArrowDown','ArrowRight'].includes(event.key)?1:-1),true);}
});
document.addEventListener('submit',event=>{
  if(event.target.id!=='contact-form')return;event.preventDefault();const value=brief();if(!value)return;
  location.href='mailto:'+profile.email+'?subject='+encodeURIComponent((contactMode==='hire'?t('contactHire'):t('contactProject'))+' / Samandar')+'&body='+encodeURIComponent(value);notify(t('formHint'));
});
window.addEventListener('popstate',event=>{
  clearTimeout(historySaveTimer);catalogBookmark=event.state?.catalogBookmark||null;
  const revision=++navigationRevision,url=location.href,restore=event.state?.samandarView||null;
  // A native hash traversal scrolls after popstate; restore our scene afterward.
  requestAnimationFrame(()=>{if(revision===navigationRevision)navigate(url,{push:false,animate:false,restore});});
});
window.addEventListener('scroll',()=>{clearTimeout(historySaveTimer);historySaveTimer=setTimeout(checkpointView,180);},{passive:true});
window.addEventListener('pagehide',checkpointView);
catalogBreakpoint.addEventListener('change',()=>{
  const catalog=document.getElementById('catalog');if(!catalog)return;
  const reading=(document.querySelector('.site-header')?.offsetHeight||70)+20;
  const focused=document.activeElement?.closest('[data-index-project]');
  const anchor=focused||[...catalog.querySelectorAll('[data-index-project]')].find(node=>node.getBoundingClientRect().bottom>reading)||catalog.querySelector('[data-index-project]');
  const slug=anchor?.dataset.indexProject,oldTop=anchor?.getBoundingClientRect().top;
  const catalogRect=catalog.getBoundingClientRect(),onScreen=catalogRect.top<innerHeight&&catalogRect.bottom>reading;
  const index=matches().findIndex(project=>project.slug===slug);catalogPage=index>=0?Math.floor(index/pageSize()):0;
  updateIndex();
  const replacement=slug?catalog.querySelector(`[data-index-project="${CSS.escape(slug)}"]`):null;
  if(onScreen&&replacement&&Number.isFinite(oldTop))window.scrollTo({top:Math.max(0,scrollY+replacement.getBoundingClientRect().top-oldTop),behavior:'instant'});
  if(focused)replacement?.querySelector('h3 a')?.focus({preventScroll:true});
  checkpointView();
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
if(location.pathname==='/samandar-portfolio/'||location.pathname==='/samandar-portfolio')history.replaceState({...history.state},'',base()+location.hash);
if(stored('samandar.motion')==='paused')document.body.classList.add('motion-paused');
render();motion=initMotion();motion.setMode(document.documentElement.dataset.theme||'light');
if(location.hash){
  // Align once before first paint. Fonts and native fragment scrolling can
  // change geometry again, so perform one final alignment if the reader has
  // not interacted with the page in the meantime.
  const initialURL=location.href,initialInput=new AbortController();
  navigate(initialURL,{push:false,animate:false});
  const initialRevision=navigationRevision;
  let interrupted=false;
  for(const event of ['pointerdown','wheel','touchstart','keydown'])window.addEventListener(event,()=>{interrupted=true;},{once:true,passive:true,signal:initialInput.signal});
  const alignInitialAnchor=()=>requestAnimationFrame(()=>{
    initialInput.abort();
    if(!interrupted&&navigationRevision===initialRevision&&location.href===initialURL)navigate(initialURL,{push:false,animate:false});
  });
  const loaded=document.readyState==='complete'?Promise.resolve():new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
  Promise.all([loaded,document.fonts?.ready||Promise.resolve()]).then(alignInitialAnchor);
}else checkpointView();

