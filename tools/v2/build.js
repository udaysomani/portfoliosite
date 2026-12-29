// Assemble the final static site from converted bodies + matted images.
const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const { execSync } = require('child_process');

const SITE = __dirname + '/site';
const HERO = require('./hero.js');
const DOCK = require('./dock.js');
const RESUME = require('./resume.js');
const FOOTER = require('./footer.js');
const CONTACT = require('./contact.js');
const REVEAL = require('./reveal.js');
const VIDEO = require('./video.js');
const LOOP = require('./loopvid.js');
const HOME2 = require('./home2.js');
const ARCHIVE = require('./archive.js');
const RSM = require('./rsm.js');
const CUE_JS = `(function(){var c=document.querySelector('.scroll-cue');if(!c)return;var f=function(){c.classList.toggle('gone',scrollY>40);};addEventListener('scroll',f,{passive:true});f();})();`;
const ORIGIN = 'https://udaysomani.in';
const shareMeta = (path, title, desc) => `<link rel="canonical" href="${ORIGIN}/${path}">
<meta property="og:site_name" content="Uday Somani">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${ORIGIN}/${path}">
<meta property="og:image" content="${ORIGIN}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="uday somani — portfolio">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${ORIGIN}/og.png">`;
const NODES = JSON.parse(fs.readFileSync(__dirname + '/meta_nodes.json', 'utf8'));
const CRY = require('./cry.js');
Object.assign(NODES, CRY.NODES);
const ANOMALY = require('./anomaly.js');
Object.assign(NODES, ANOMALY.NODES);
const CONF = {
  name: 'Uday Somani',
  email: 'uday.somani@gmail.com',
  resume: 'resume/',
};
const PAGES = [
  { key: 'home', dir: '', title: 'Uday Somani — Interaction Designer', desc: 'Portfolio of Uday Somani, interaction designer. Case studies: Tohands Design System, ZO Astro, Maidan and InstiJunta.', bg: '#f6f6f6' },
  { key: 'tohands', dir: 'tohands-design-system', title: 'Tohands Design System — Uday Somani', desc: 'Case study: building the Tohands UI design system for a billing app paired with a smart calculator.' },
  { key: 'zo-astro', dir: 'zo-astro', title: 'ZO Astro — Uday Somani', desc: 'Case study: ZO Astro, an astrology product within ZO Play.' },
  { key: 'maidan', dir: 'maidan', title: 'Maidan — Uday Somani', desc: 'Case study: Maidan, a gully cricket assistant.' },
  { key: 'anomaly', dir: 'anomaly', title: 'Work @ Anomaly Bio — Uday Somani', desc: 'Brand, pitch and packaging design for Anomaly Bio: a pitch design language, the Pruv® and Pawsible® brand systems, and packaging for Fair & Square, Pruv Protein-Fibre Matrix and Oddity.' },
  { key: 'cry', dir: 'cry', title: 'Work @ CRY — Uday Somani', desc: 'Visual design and illustration for Child Rights and You (CRY): flashcards, a graphic novel, a library-on-wheels van, festival collaterals and COVID comics.' },
  { key: 'instijunta', dir: 'instijunta', title: 'InstiJunta — Uday Somani', desc: 'Case study: InstiJunta, a community platform for IIT Bombay students.' },
];
const PROJECTS = { 'Tohands Design System': 'tohands-design-system', 'ZO Astro': 'zo-astro', 'Maidan': 'maidan', 'InstiJunta': 'instijunta' };
const META = JSON.parse(fs.readFileSync(__dirname + '/out/img_meta.json', 'utf8'));
const pct = v => +(v * 100).toFixed(4) + '%';

fs.rmSync(SITE, { recursive: true, force: true });
fs.mkdirSync(SITE + '/assets/fonts', { recursive: true });

// ---------- images ----------
execSync(`cp -r ${__dirname}/out/img ${SITE}/img && mkdir -p ${SITE}/img/hero && cp ${__dirname}/hero/layers/*.webp ${SITE}/img/hero/ && cp ${__dirname}/site_extra/og.png ${SITE}/ && mkdir -p ${SITE}/img && cp ${__dirname}/site_extra/img/logo-header.svg ${__dirname}/site_extra/img/resume-*.webp ${__dirname}/site_extra/img/maidan-tutorial.webp ${SITE}/img/ && mkdir -p ${SITE}/img/cry && cp ${__dirname}/site_extra/img/cry/*.webp ${SITE}/img/cry/ && mkdir -p ${SITE}/img/anomaly && cp ${__dirname}/site_extra/img/anomaly/*.webp ${SITE}/img/anomaly/ && mkdir -p ${SITE}/img/home2 ${SITE}/img/archive && cp ${__dirname}/site_extra/img/home2/* ${SITE}/img/home2/ && cp ${__dirname}/site_extra/img/archive/* ${SITE}/img/archive/ && mkdir -p ${SITE}/img/ij-flows && cp ${__dirname}/site_extra/img/ij-flows/* ${SITE}/img/ij-flows/ && mkdir -p ${SITE}/img/tohands-assets ${SITE}/img/th-goals && cp ${__dirname}/site_extra/img/th-goals/*.svg ${SITE}/img/th-goals/ && cp ${__dirname}/assets_th/out/*.webp ${SITE}/img/tohands-assets/ && mkdir -p ${SITE}/img/instijunta-assets && cp ${__dirname}/assets_ij/out/*.webp ${SITE}/img/instijunta-assets/ && cp ${__dirname}/site_extra/favicon.svg ${__dirname}/site_extra/favicon.png ${__dirname}/site_extra/apple-touch-icon.png ${SITE}/`);

// ---------- fonts ----------
const FONT_FILES = [];
const nac = { 300: 'light', 400: 'regular', 600: 'semibold', 700: 'bold' };
for (const [w, n] of Object.entries(nac)) {
  for (const it of ['', 'italic']) {
    const f = `nacelle-${n === 'regular' && it ? '' : n}${it}`.replace(/^nacelle-italic$/, 'nacelle-italic');
    const file = (n === 'regular' ? (it ? 'nacelle-italic' : 'nacelle-regular') : `nacelle-${n}${it}`) + '.woff2';
    fs.copyFileSync(`/tmp/dotcolon-fonts/nacelle/v1.00/${file}`, `${SITE}/assets/fonts/${file}`);
    FONT_FILES.push({ fam: 'Nacelle', w, style: it ? 'italic' : 'normal', file });
  }
}
const FS = '/home/claude/fonttmp/node_modules/@fontsource';
const FSMAP = { 'Geist': ['geist-sans', [400, 500, 600, 700]], 'Geist Mono': ['geist-mono', [500, 600]], 'Figtree': ['figtree', [500, 600, 700, 800]], 'DM Sans': ['dm-sans', [400, 500, 600, 700, 800]], 'Poppins': ['poppins', [400, 500, 600]], 'Inter': ['inter', [400, 500, 600]], 'Archivo': ['archivo', [600, 800]], 'IBM Plex Sans': ['ibm-plex-sans', [500]] };
for (const [fam, [pkg, ws]] of Object.entries(FSMAP)) for (const w of ws) {
  const file = `${pkg}-latin-${w}-normal.woff2`;
  if (!fs.existsSync(`${FS}/${pkg}/files/${file}`)) continue;
  fs.copyFileSync(`${FS}/${pkg}/files/${file}`, `${SITE}/assets/fonts/${file}`);
  FONT_FILES.push({ fam, w, style: 'normal', file });
}
const fontCss = FONT_FILES.map(f => `@font-face{font-family:'${f.fam}';font-style:${f.style};font-weight:${f.w};font-display:swap;src:url(fonts/${f.file}) format('woff2')}`).join('\n');

// ---------- css ----------
const css = `/* Generated from Figma. Layout styles live inline on each element; global rules below. */
${fontCss}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;border:0 solid}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{font-family:'Nacelle',system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.5;-webkit-font-smoothing:antialiased;color:#181a1c}
img{display:block}
a{color:inherit;text-decoration:none}
ul,ol{padding:0}
.page{width:100%;overflow-x:clip}
html{scroll-padding-top:0}
.page>div{width:100%!important;height:auto!important;min-height:0!important;position:relative!important}
.lf{position:relative;flex-shrink:1!important;min-width:0}
.lf>img{position:absolute;display:block;max-width:none;height:auto;pointer-events:none;user-select:none}
.row>*{min-width:0}
.card-link{display:flex;transition:transform .25s ease}
.card-link:hover{transform:translateY(-4px)}
.card-link .lf{border-radius:16px;overflow:hidden}
.btn-link{cursor:pointer;transition:opacity .2s}
.btn-link:hover{opacity:.85}
.hotspot{position:absolute;display:block;border-radius:8px}
.hotspot:focus-visible,.card-link:focus-visible,.btn-link:focus-visible{outline:2px solid #ff5e00;outline-offset:4px}
/* case-study nav */
.csnav{pointer-events:none}
.csnav>*{pointer-events:auto}
.csnav .back{cursor:pointer;transition:transform .2s ease,opacity .2s}
.csnav .back:hover{transform:translateX(-2px)}
.csnav .pills{scrollbar-width:none;-ms-overflow-style:none}
.csnav .pills::-webkit-scrollbar{display:none}
.csnav .pill{cursor:pointer;transition:background-color .25s ease;color:#fff}
.csnav .pill:hover{background-color:rgba(255,255,255,.08)!important}
.csnav .pill.act,.csnav .pill.act:hover{background-color:rgba(255,255,255,.15)!important}
.csnav>a.back{flex:0 0 auto!important;display:block}
.csnav>a.back>div{flex-shrink:0!important}
.csnav a:focus-visible{outline:2px solid #ff5e00;outline-offset:2px}
${HERO.heroCss}
${DOCK.dockCss}
${RESUME.resumeCss}
${FOOTER.footerCss}
${CONTACT.contactCss}
${REVEAL.revealCss}
${VIDEO.videoCss}
${LOOP.loopCss}
${HOME2.homeCss}
${ARCHIVE.archiveCss}
${RSM.rsmCss}
::selection{background:#FFE2D1;color:#D04A00}
::-moz-selection{background:#FFE2D1;color:#D04A00}
.scroll-cue{transition:opacity .35s ease,transform .35s ease}
.scroll-cue img{animation:cueBob 1.8s ease-in-out infinite}
.scroll-cue.gone{opacity:0;transform:translateY(8px);pointer-events:none}
@keyframes cueBob{0%,100%{transform:translateY(0);opacity:1}50%{transform:translateY(7px);opacity:.55}}
@media (prefers-reduced-motion:reduce){.scroll-cue img{animation:none}}
@media (max-width:1100px){
  .row{flex-shrink:1}
  .row>*{flex-shrink:1!important}
}
@media (max-width:860px){
  .stk{flex-direction:column!important;align-items:stretch!important}
  .stk,.wrp{align-self:stretch!important;width:100%!important;max-width:100%!important}
  .stk>*{width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;flex:none!important}
  .stk>.lf{max-width:100%!important;align-self:center}
  .wrp{flex-wrap:wrap!important;justify-content:flex-start!important;row-gap:16px!important}
  .wrp>*{flex:1 1 150px!important;min-width:150px!important;max-width:100%!important}
  .wrp>.lf{flex:0 1 auto!important;min-width:0!important}
  .page div:not([data-dw] *),.page p:not([data-dw] *),.page h1{max-width:100%!important}
  .page p{overflow-wrap:break-word}
  .nw{white-space:normal!important}
  .card-link{width:100%}
  .card-link>div{width:100%!important;max-width:100%!important}
  .card-link .lf{width:100%!important;max-width:100%!important}
  .lf:not(.bleed):not([data-dw] .lf){max-width:min(100%,calc(100vw - 32px))!important}
  .navbar{margin-bottom:0!important}
  .fh{height:auto!important}
  [style*="flex-direction:column"]>[style*="flex:1 0 0"]:not([data-dw] *){flex:1 0 auto!important}
  div[style*="height:100%"]:not(.lf):not([data-dw] *){height:auto!important}
  [data-id][style*="position:absolute"]:not([data-dw] *),.lf[style*="position:absolute"]:not([data-dw] *){position:relative!important;left:auto!important;top:auto!important;right:auto!important;bottom:auto!important;transform:none!important}
  [style*="display:flex"]:not([data-dw] *):not([data-dw]){height:auto!important}
  .fh>*{flex:0 0 auto!important}
  .fh .row{flex-wrap:wrap;row-gap:12px}
  .csnav{gap:12px!important}
  .csnav>a.back>div{width:46px!important;height:46px!important;min-width:46px}
  .csnav .pills{overflow-x:auto!important;flex:0 1 auto!important;min-width:0!important;max-width:calc(100% - 66px)!important;flex-wrap:nowrap!important;justify-content:flex-start!important}
  .csnav .pills>*{flex:0 0 auto!important;min-width:0!important}
  .hero-x{height:auto}
}
`;
// Phones have no hover, but a tap leaves :hover stuck on. Every :hover rule is therefore limited to widths above 700px.
// Kept on phones: InstiJunta video controls (a tap reveals them), the footer cat, and :not(:hover) states.
const desktopHover = src => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/([^{}]*):hover([^{}]*)\{([^{}]*)\}/g, rule => {
  const at = rule.indexOf('{'), sel = rule.slice(0, at), body = rule.slice(at);
  const isHover = s => /:hover/.test(s.replace(/:not\(:hover\)/g, '')) && !/\.lv\b|\.lv-b|\.ft-catbox/.test(s);
  const list = sel.split(','), hov = list.filter(isHover), rest = list.filter(s => !isHover(s));
  if (!hov.length) return rule;
  return `${rest.length ? rest.join(',') + body : ''}\n@media (min-width:700.02px){${hov.join(',').trim()}${body}}`;
});
// Nacelle has two conflicting sets of vertical metrics: Apple uses one, Android/Windows the other, so text sits
// ~0.09em too high there. On phones, pin every weight to the Apple set (Safari already uses it).
const NAC_ASC = { 700: { normal: 98.88, italic: 98.78 }, 600: { normal: 97.9, italic: 97.9 } };
const phoneFontCss = `@media (max-width:700px){\n${FONT_FILES.filter(f => f.fam === 'Nacelle').map(f => `@font-face{font-family:'Nacelle';font-style:${f.style};font-weight:${f.w};font-display:swap;src:url(fonts/${f.file}) format('woff2');ascent-override:${(NAC_ASC[f.w] || {})[f.style] || 97.61}%;descent-override:24.95%;line-gap-override:0%}`).join('\n')}\n}\n`;
fs.writeFileSync(`${SITE}/assets/site.css`, desktopHover(css + require('./titleicons.js').css) + require('./mobile.js').css + phoneFontCss);

// ---------- case-study nav behaviour ----------
const NAV_JS = `(function(){
// back button: return to wherever the visitor came from (same scroll spot); fall back to home on a direct visit
var back=document.querySelector('.csnav a.back');
if(back)back.addEventListener('click',function(e){try{var r=document.referrer&&new URL(document.referrer);if(r&&r.origin===location.origin&&r.pathname!==location.pathname&&history.length>1){e.preventDefault();history.back();}}catch(err){}});
var nav=document.querySelector('.csnav');if(!nav)return;
var pills=[].slice.call(nav.querySelectorAll('.pill')),bar=nav.querySelector('.pills');
var secs=pills.map(function(p){return document.getElementById(p.dataset.target);});
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,lock=0;
function setAct(i){pills.forEach(function(p,k){p.classList.toggle('act',k===i);if(k===i)p.setAttribute('aria-current','true');else p.removeAttribute('aria-current');});
  var p=pills[i];if(p&&bar.scrollWidth>bar.clientWidth){var l=p.offsetLeft-(bar.clientWidth-p.offsetWidth)/2;bar.scrollTo({left:l,behavior:reduce?'auto':'smooth'});}}
function spy(){if(Date.now()<lock)return;var y=nav.getBoundingClientRect().bottom+8,act=0;
  for(var i=0;i<secs.length;i++){if(secs[i]&&secs[i].getBoundingClientRect().top<=y)act=i;}
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)act=secs.length-1;setAct(act);}
pills.forEach(function(p,i){p.addEventListener('click',function(e){var s=secs[i];if(!s)return;e.preventDefault();
  var nb=nav.getBoundingClientRect().height,h=s.querySelector('p,h1,h2,h3'),top=s.getBoundingClientRect().top+scrollY;if(h)top=Math.min(top,h.getBoundingClientRect().top+scrollY-nb-24);lock=Date.now()+900;setAct(i);
  window.scrollTo({top:top,behavior:reduce?'auto':'smooth'});history.replaceState(null,'','#'+s.id);});});
var tk;addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;spy();});},{passive:true});
addEventListener('scrollend',function(){lock=0;spy();});spy();
})();`;

// ---------- pages ----------
const { execFileSync } = require('child_process');
for (const P of PAGES) {
  let body = P.key === 'cry' ? CRY.body(P.dir ? '../' : '') : P.key === 'anomaly' ? ANOMALY.body(P.dir ? '../' : '') : fs.readFileSync(`${__dirname}/out/${P.key}.body.html`, 'utf8');
  const $ = cheerio.load(body, null, false);
  const up = P.dir ? '../' : '';
  // interactive hero replaces the flat bubble + panels leaves
  if (P.key === 'home') {
    const hs = $('[data-id="21:5543"]');
    hs.find('[data-leaf="21:5544"]').remove();
    hs.find('[data-leaf="21:5549"]').replaceWith(HERO.heroHtml(up));
    // projects grid is the Archive target; hero is the About target
    hs.attr('id','about');
    // new homepage sections below Interaction Design
    $('[data-id="21:5557"]').attr('id', 'interaction-design').append(HOME2.seeMore(up, 'interaction-design')).after(HOME2.homeSections(up));
    // scroll cue (Figma 21:5554): gentle bob, fades away once the visitor scrolls
    $('[data-leaf="21:5554"]').addClass('scroll-cue').attr('aria-hidden', 'true');
  }
  // case-study nav: sticky bar, pills scroll to named sections, back goes home
  const navEl = $('[data-id]').filter((i, el) => (NODES[$(el).attr('data-id')] || {}).name === 'nav section').first();
  if (navEl.length) {
    navEl.addClass('csnav');
    const kids = navEl.children();
    const back = kids.eq(0), bar = kids.eq(1);
    back.wrap(`<a class="back" href="${up || './'}" aria-label="Go back"></a>`);
    const root = navEl.parent();
    const secs = [];
    root.children('[data-id]').each((i, el) => {
      const nm = (NODES[$(el).attr('data-id')] || {}).name || '';
      const m = nm.match(/^Section\s*\d+\s*-\s*(.+)$/);
      if (m) secs.push([m[1].trim(), $(el)]);
    });
    const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    bar.addClass('pills').attr('role', 'navigation').attr('aria-label', 'Sections');
    bar.children().each((i, el) => {
      const label = $(el).text().trim();
      let hit = secs.find(([n]) => n.toLowerCase() === label.toLowerCase()) || secs[i];
      if (!hit) { console.warn('no section for pill', P.key, label); return; }
      const id = slug(hit[0]);
      hit[1].attr('id', id).addClass('cs-sec');
      const st = ($(el).attr('style') || '').replace(/background-color:[^;]+;?/, '');
      $(el).replaceWith(`<a class="pill${i === 0 ? ' act' : ''}" href="#${id}" data-target="${id}" style="${st}">${$(el).html()}</a>`);
    });
  }
  // rotated nodes whose Figma origin sits on the far edge: use their visual box
  $('[data-leaf="21:20805"]').each((i, el) => { $(el).attr('style', ($(el).attr('style') || '').replace(/left:561(\.0+)?px/, 'left:0px')); });
  // text groups exported as display:contents with frame-relative absolute children: make them self-contained boxes
  $('[style*="display:contents"]').each((i, el) => {
    const kids = $(el).children('[style*="position:absolute"]');
    if (!kids.length) return;
    const num = (st, k) => { const m = (st || '').match(new RegExp('(?:^|;)' + k + ':(-?[\\d.]+)px')); return m ? +m[1] : 0; };
    let mx = Infinity, my = Infinity;
    kids.each((j, k) => { const st = $(k).attr('style'); mx = Math.min(mx, num(st, 'left')); my = Math.min(my, num(st, 'top')); });
    kids.each((j, k) => { let st = $(k).attr('style'); st = st.replace(/(^|;)left:(-?[\d.]+)px/, (a, p, v) => `${p}left:${+(v - mx).toFixed(2)}px`).replace(/(^|;)top:(-?[\d.]+)px/, (a, p, v) => `${p}top:${+(v - my).toFixed(2)}px`); $(k).attr('style', st + ';white-space:nowrap'); });
    const n = NODES[$(el).attr('data-id')] || {};
    $(el).attr('style', $(el).attr('style').replace('display:contents', 'display:block') + `;height:${n.h || 0}px`);
  });
  // children of free-positioned (data-dw) frames must be absolutely placed
  $('[data-dw]').children('[style*="position:relative"][style*="left:"]').each((i, el) => {
    const st = $(el).attr('style');
    if (/(^|;)left:-?[\d.]+px/.test(st) && /(^|;)top:-?[\d.]+px/.test(st)) $(el).attr('style', st.replace(/(^|;)position:relative/, '$1position:absolute'));
  });
  // nodes missing from Figma's design export, re-inserted as leaves
  const EXTRA = { instijunta: [['21:21886', '21:21887']] };
  for (const [parent, id] of (EXTRA[P.key] || [])) {
    const n = NODES[id]; const host = $(`[data-id="${parent}"]`);
    if (!host.length || !n) continue;
    host.css('position', 'relative');
    host.prepend(`<div class="lf" data-leaf="${id}" style="position:absolute;left:${n.x}px;top:${n.y}px;width:${n.w}px;max-width:calc(100% - ${n.x * 2}px);aspect-ratio:${n.w} / ${n.h}"></div>`);
  }
  // leaves -> images
  $('.lf[data-leaf]').each((i, el) => {
    const id = $(el).attr('data-leaf');
    const m = META[id];
    if (!m || m.empty) { $(el).attr('aria-hidden', 'true'); return; }
    let bw = m.bw, bh = m.bh, bdx = m.bdx, bdy = m.bdy;
    if (bw < 1 || bh < 1) { bw = m.w; bh = m.h; bdx = 0; bdy = 0; } // lines: use render box
    const st = $(el).attr('style') || '';
    let s2 = st.replace(/aspect-ratio:[^;]+;?/, '').replace(/(^|;)width:[^;]+;?/, '$1');
    const fill = /(^|;)width:100%/.test(st);
    const W = +(bw / 2).toFixed(2);
    s2 = `width:${fill ? '100%' : W + 'px'};aspect-ratio:${+(bw).toFixed(2)} / ${+(bh).toFixed(2)};` + s2;
    if (!fill && !/max-width/.test(s2)) s2 += ';max-width:100%';
    $(el).attr('style', s2);
    if (W >= 1400) $(el).addClass('bleed');
    const alt = '';
    $(el).html(`<img src="${up}${m.file}" alt="${alt}" width="${Math.round(m.w / 2)}" height="${Math.round(m.h / 2)}" loading="${i < 6 || P.key === 'home' ? 'eager' : 'lazy'}" decoding="async" style="left:${pct(-bdx / bw)};top:${pct(-bdy / bh)};width:${pct(m.w / bw)}${m.blend ? ';mix-blend-mode:' + m.blend : ''}">`);
    if (m.blend) $(el).css('mix-blend-mode', m.blend);
    $(el).removeAttr('data-leaf');
  });
  // background leaves
  $('[data-bg]').each((i, el) => {
    const m = META[$(el).attr('data-bg')];
    if (m && m.file) $(el).attr('style', ($(el).attr('style') || '') + `;background-image:url(${up}${m.file});background-size:cover;background-position:center`);
    $(el).removeAttr('data-bg');
  });
  // rows: mark flex rows; 3+ children rows -> wrap instead of stack
  $('[style]').each((i, el) => {
    const st = $(el).attr('style');
    if (/display:flex/.test(st) && !/flex-direction:column/.test(st)) {
      $(el).addClass('row');
      if ($(el).hasClass('stk') && $(el).children().length >= 3) $(el).removeClass('stk').addClass('wrp');
    }
  });
  // rows of wide text-bearing blocks stack on narrow screens
  $('.row').each((i, el) => {
    if ($(el).hasClass('stk') || $(el).hasClass('wrp') || $(el).closest('[data-dw],.csnav').length) return;
    const n = NODES[$(el).attr('data-id')];
    const kids = $(el).children(); if (kids.length < 2) return;
    const flexy = !n && /(^|;)width:100%/.test($(el).attr('style') || '') && kids.toArray().every(k => /flex:1 0 0/.test($(k).attr('style') || ''));
    if (!flexy && (!n || n.w < 600)) return;
    const wide = kids.filter((j, k) => { const m = NODES[$(k).attr('data-id')]; return (flexy || (m && m.w >= 200)) && $(k).text().trim().length > 20; }).length;
    if (wide >= 2) $(el).addClass(kids.length >= 3 ? 'wrp' : 'stk');
  });
  // project cards -> links (container whose text is "<Project> / Shipped|Academic" and that holds an image)
  $('div').each((i, el) => {
    const t = $(el).text().replace(/\s+/g, ' ').trim();
    const m = t.match(/^(Tohands Design System|ZO Astro|Maidan|InstiJunta)\s*\/\s*(Shipped|Academic|Industry)$/);
    if (m && $(el).find('.lf').length && !$(el).parents('a').length && !$(el).find('a').length) {
      const href = `${up}${PROJECTS[m[1]]}/`;
      $(el).wrap(`<a class="card-link" href="${href}" aria-label="${m[1]} case study"></a>`);
    }
  });
  // header buttons and logo
  $('p,div').each((i, el) => {
    const t = $(el).text().trim();
    if ($(el).children('p,div').length) return;
    const btn = $(el).parent();
    if (t === 'Resume' && !btn.parents('a').length) btn.replaceWith(RSM.resumeBtn(`${up}${CONF.resume}`));
    if (t === 'Get in Touch!' && !btn.parents('a').length) btn.replaceWith(CONTACT.contactHtml(CONF.email, FOOTER.ICONS));
  });
  // logo (first image in header) -> home
  const header = $('[data-id]').filter((i, el) => $(el).find('.btn-link').length && $(el).find('.lf').length).first();
  const logo = header.find('.lf').first();
  if (logo.length) logo.wrap(`<a href="${up || './'}" aria-label="Home"></a>`);
  if (P.key === 'home') {
    const cards = $('.card-link');
    let g = cards.first().parent();
    while (g.length && g.find('.card-link').length < cards.length) g = g.parent();
    if (g.length) g.attr('id', 'work');
  }
  // Tohands: nodes labelled "asset" in Figma are flat images that scale, never live UI
  if (P.key === 'tohands') {
    const A = JSON.parse(fs.readFileSync(__dirname + '/assets_th/meta.json', 'utf8'));
    const src = id => `${up}img/tohands-assets/${id.replace(':', '-')}.webp`;
    const keep = st => ((st || '').match(/(^|;)\s*(margin[^:]*|align-self|flex|order):[^;]+/g) || []).map(s => s.replace(/^;/, '')).join(';');
    const box = (id, st, fullWidth) => {
      const a = A[id];
      const w = fullWidth ? 'width:100%' : `width:${a.rw}px;max-width:100%`;
      return `<div class="lf asset" data-asset="${id}" style="position:relative;flex-shrink:0;${w};aspect-ratio:${a.rw} / ${a.rh}${st ? ';' + st : ''}"><img src="${src(id)}" alt="" width="${Math.round(a.rw)}" height="${Math.round(a.rh)}" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none"></div>`;
    };
    const find = id => { let e = $(`[data-id="${id}"],[data-leaf="${id}"]`).first(); if (!e.length) e = $(`img[src$="/tohands/${id.replace(':', '-')}.webp"]`).parent('.lf').first(); return e; };
    const flow = ['21:12475','21:10691','21:11833','21:11958','21:11978','21:11990','21:13475','21:13521','21:11996','21:10916','21:12505','21:10934','21:12645','21:11914','21:11908','21:11920','21:11902','21:11926','21:11932','21:11938','21:11944','21:12685'];
    for (const id of flow) {
      const el = find(id);
      if (!el.length) { console.warn('asset missing', id); continue; }
      const st = el.attr('style') || '';
      el.replaceWith(box(id, keep(st), /(^|;)width:100%/.test(st) && A[id].rw >= 1000));
    }
    // 85:14591 groups the store photo (21:10940) and the product cards (21:10975)
    { const a = find('21:10940'); find('21:10975').remove(); if (a.length) a.replaceWith(box('85:14591', '', true)); }
    // 85:14593: input-field grid inside the white card 21:12559, keep its title
    { const card = $('[data-id="21:12559"]'); const wrap = card.children().first();
      wrap.children().each((i, x) => { if ($(x).attr('data-id') !== '21:12583') $(x).remove(); });
      const a = A['85:14593'];
      card.append(`<div class="lf asset" data-asset="85:14593" style="position:relative;flex-shrink:0;margin:22.84px 0 24px ${(48 / 1146 * 100).toFixed(3)}%;width:${(a.rw / 1146 * 100).toFixed(3)}%;aspect-ratio:${a.rw} / ${a.rh}"><img src="${src('85:14593')}" alt="" width="${Math.round(a.rw)}" height="${Math.round(a.rh)}" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none"></div>`);
      card.addClass('th-card'); }
    // CTA card: title + flat table side by side on desktop, stacked on phones
    { const c = $('[data-id="21:12504"]'); c.addClass('th-card'); c.children().first().addClass('th-cta'); }
    $('[data-id="21:12504"]').before(`<style>.th-card{padding-bottom:24px}
@media (max-width:700px){.th-card{min-height:0!important}.th-cta{flex-direction:column!important;width:calc(100% - 24px)!important}.th-cta>.asset{margin-left:0!important;margin-top:16px!important;width:100%!important}[data-id="21:11900"]{flex-wrap:wrap;row-gap:20px}[data-id="21:11900"]>div{width:25%;gap:10px!important}[data-id="21:11900"]>div>.asset{width:84px!important}[data-id="21:11900"] p{font-size:11px!important;white-space:normal!important;text-align:center!important}}</style>`);
  }
  // InstiJunta: nodes labelled "asset" in Figma are flat images that scale, never live UI
  if (P.key === 'instijunta') {
    const A = JSON.parse(fs.readFileSync(__dirname + '/assets_ij/meta.json', 'utf8'));
    const keep = st => ((st || '').match(/(^|;)\s*(margin[^:]*|align-self|flex|order):[^;]+/g) || []).map(s => s.replace(/^;/, '')).join(';');
    for (const id of Object.keys(A)) {
      let el = $(`[data-id="${id}"],[data-leaf="${id}"]`).first();
      if (!el.length) el = $(`img[src$="/instijunta/${id.replace(':', '-')}.webp"]`).parent('.lf').first();
      if (!el.length) { console.warn('asset missing', id); continue; }
      const a = A[id], st = el.attr('style') || '';
      const full = /(^|;)\s*width:\s*100%/.test(st) && a.rw >= 1000;
      const k = keep(st);
      el.replaceWith(`<div class="lf asset" data-asset="${id}" style="position:relative;flex-shrink:0;${full ? 'width:100%' : `width:${a.rw}px;max-width:100%`};aspect-ratio:${a.rw} / ${a.rh}${k ? ';' + k : ''}"><img src="${up}img/instijunta-assets/${a.file}" alt="" width="${Math.round(a.rw)}" height="${Math.round(a.rh)}" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none"></div>`);
    }
  }
  // InstiJunta "three lenses" cards: each card's screen collage is one flat asset, positioned as in Figma
  if (P.key === 'instijunta') {
    const L = JSON.parse(fs.readFileSync(__dirname + '/assets_ij/lens.json', 'utf8'));
    const find = id => { let e = $(`[data-id="${id}"],[data-leaf="${id}"]`).first(); if (!e.length) e = $(`img[src$="/instijunta/${id.replace(':', '-')}.webp"]`).parent('.lf').first(); return e; };
    for (const [id, a] of Object.entries(L)) {
      const els = a.remove.map(find).filter(e => e.length);
      if (!els.length) { console.warn('lens asset target missing', id); continue; }
      els[0].before(`<div class="lf asset" data-asset="${id}" style="position:absolute;left:${a.left}px;top:${a.top}px;width:${a.rw}px;aspect-ratio:${a.rw} / ${a.rh}"><img src="${up}img/instijunta-assets/${a.file}" alt="" width="${Math.round(a.rw)}" height="${Math.round(a.rh)}" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none"></div>`);
      els.forEach(e => e.remove());
      if (els.length !== a.remove.length) console.warn('lens asset: some parts not found', id, els.length);
    }
    // bottom fade strips in the Time and People cards were offset outside the card; pin them to its left edge
    ['21-20924', '21-21204'].forEach(f => { const e = $(`img[src$="/instijunta/${f}.webp"]`).parent('.lf'); e.attr('style', (e.attr('style') || '').replace(/left:\s*[\d.]+px/, 'left:0px')); });
  }
  // Tohands "App Calculator" section (Figma 21:12587, redesigned): intro + reference asset, old/new asset, 5 change cards
  if (P.key === 'tohands') {
    const sec = $('[data-id="21:12587"]');
    const intro = sec.children('[data-id="21:12588"]').first();
    intro.css('width', '414px').css('max-width', '100%').css('gap', '24px');
    const img = (id, w, h, extra) => `<div class="lf asset" data-asset="${id}" style="position:relative;flex-shrink:0;${extra};aspect-ratio:${w} / ${h}"><img src="${up}img/tohands-assets/${id.replace(':', '-')}.webp" alt="" width="${w}" height="${h}" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none"></div>`;
    const cards = ['Numerals text size increased for better legibility.', 'Removed drop shadows for a flat design to reduce visual clutter.', 'Inverted buttons to grey on white for better contrast in bright environments.', 'Added a “pressed” state for each button for visual feedback on tap.', 'Plus button made same colour as other operations, just like physical calculators.'];
    const introHtml = $.html(intro);
    sec.attr('style', 'display:flex;flex-direction:column;gap:clamp(20px, 2.381vw, 36px);align-items:flex-start;padding-top:clamp(16px, 2.116vw, 32px);padding-bottom:clamp(32px, 4.233vw, 64px);position:relative;flex-shrink:0;width:100%');
    sec.html(`<div class="thc-top">${introHtml}${img('21:12593', 597, 350, 'width:597px;max-width:100%')}</div>
${img('21:12607', 1146, 550, 'width:100%')}
<div class="thc-cards">${cards.map(t => `<div class="thc-card"><p>${t}</p></div>`).join('')}</div>
<style>.thc-top{display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;flex-wrap:wrap}
.thc-cards{display:flex;gap:16px;align-items:stretch;width:100%}
.thc-card{flex:1 1 0;min-width:0;background:#fff;border-radius:20px;padding:28px 24px}
.thc-card p{margin:0;font-family:'Nacelle',system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:300;font-size:18px;line-height:1.5;color:#000;opacity:.8}
@media (max-width:1100px){.thc-top{justify-content:center}.thc-cards{flex-wrap:wrap}.thc-card{flex:1 1 calc(33.333% - 11px)}}
@media (max-width:700px){.thc-card{flex:1 1 calc(50% - 8px);padding:20px 18px}.thc-card p{font-size:16px}}</style>`);
  }
  // Tohands goals (Figma 21:11844 / 21:11864, redesigned): tilted pills + green cards
  if (P.key === 'tohands') {
    const G = `${up}img/th-goals/`;
    const head = t => `<div class="thg-h"><p>${t}</p><div></div></div>`;
    const pill = (ic, t, r) => `<div class="thg-pill" style="--r:${r}deg"><img src="${G}${ic}.svg" alt="" width="50" height="50"><span>${t}</span></div>`;
    const card = (t, ic) => `<div class="thg-card"><p>${t}</p><div class="thg-ic">${ic}</div></div>`;
    const img = n => `<img src="${G}${n}.svg" alt="" width="36" height="36">`;
    $('[data-id="21:11844"]').replaceWith(`<div data-id="21:11844" class="thg">${head('What the system should feel like')}<div class="thg-pills">${pill('waving','Approachable',-2)}${pill('verified','Dependable',2)}${pill('trending','Optimistic',-2)}</div></div>`);
    $('[data-id="21:11864"]').replaceWith(`<div data-id="21:11864" class="thg">${head('What the system needs to do')}<div class="thg-cards">${card('Be the single source of truth for design and code', img('flare'))}${card('Have a structure that an AI agent can read and scale with', img('toy'))}${card('Have components that can flex without detaching', img('fit'))}${card('Have legible text in all scenarios since money is involved', '<span class="thg-aa">aअ</span>')}</div></div>
<style>
.thg{display:flex;flex-direction:column;gap:24px;width:100%;padding:48px clamp(20px,12.103vw,183px);font-family:'Nacelle',system-ui,-apple-system,'Segoe UI',sans-serif}
.thg-h{display:flex;flex-direction:column;gap:8px;width:100%}
.thg-h p{margin:0;font-size:20px;font-weight:600;opacity:.5;color:#000}
.thg-h div{height:1px;background:rgba(0,0,0,.12)}
.thg-pills{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;width:100%}
.thg-pill{box-sizing:border-box;width:360px;margin:2px 2px 4px;display:flex;align-items:center;justify-content:center;gap:16px;padding:32px;background:#fff;border-radius:64px;filter:drop-shadow(0 4px 2.5px rgba(0,0,0,.15));transform:rotate(var(--r))}
.thg-pill img{width:50px;height:50px;margin:-1px;transform:rotate(calc(-1 * var(--r)))}
.thg-pill span{font-size:32px;font-weight:600;line-height:1.4;color:#003814;white-space:nowrap}
.thg-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;width:100%}
.thg-card{box-sizing:border-box;background:#a8ff77;border-radius:20px;padding:28px;display:flex;flex-direction:column;align-items:flex-end;justify-content:space-between;gap:16px}
.thg-card p{margin:0;width:100%;font-size:20px;font-weight:600;line-height:1.4;color:#1d3b0c}
.thg-ic{width:36px;height:36px;position:relative;flex-shrink:0}
.thg-ic img{width:36px;height:36px;display:block}
.thg-aa{position:absolute;left:calc(50% - 17.27px);top:calc(50% - 17.57px);font-family:'Geist Mono',ui-monospace,monospace;font-weight:600;font-size:24.24px;line-height:1.4;color:#3ba500;white-space:nowrap}
@media (max-width:1200px){.thg-pills{justify-content:center}}
@media (max-width:900px){.thg-cards{grid-template-columns:repeat(2,1fr)}}
@media (max-width:700px){.thg{padding:32px 20px}.thg-pill{width:auto;min-width:240px;padding:20px 28px;gap:12px}.thg-pill img{width:38px;height:38px}.thg-pill span{font-size:24px}.thg-card{padding:20px;min-height:150px}.thg-card p{font-size:17px}}
</style>`);
  }
  // InstiJunta "Core flows" (Figma 21:20056): always-playing phone videos with hover controls
  if (P.key === 'instijunta') {
    const V = `${up}img/ij-flows/`;
    [['21:20061', 'a', 'home', -2, -3, 'InstiJunta home screen'],
     ['21:20071', 'b', 'communities', 0, 0, 'InstiJunta communities'],
     ['21:20073', 'a', 'events', 0, 0, 'InstiJunta events'],
     ['21:20083', 'b', 'archive', 0, 0, 'InstiJunta event archive']].forEach(([id, bg, v, dx, dy, label]) => {
      let el = $(`[data-leaf="${id}"]`);
      if (!el.length) el = $(`img[src$="/instijunta/${id.replace(':', '-')}.webp"]`).parent('.lf');
      if (!el.length) { console.warn('loop frame missing', id); return; }
      el.replaceWith(LOOP.loopFrame({ bg: `${V}bg-${bg}.webp`, src: `${V}${v}.mp4`, poster: fs.existsSync(`${__dirname}/site_extra/img/ij-flows/${v}.jpg`) ? `${V}${v}.jpg` : '', dx, dy, label }));
    });
  }
  // project card subtitles: 18px (design tweak after Figma export)
  if (P.key === 'home') $('.card-link [style*="font-size:20px"]').each((i, el) => { $(el).attr('style', $(el).attr('style').replace('font-size:20px', 'font-size:18px')); });
  // case studies: "Also check out" lists the other 3 main projects of the same discipline, as archive-style cards
  if (P.key !== 'home' && P.key !== 'archive') {
    const ac = $('p').filter((i, el) => /Also check out/i.test($(el).text())).first();
    const own = `${up}${P.dir}/`;
    const sec = ARCHIVE.sections(up).find(s => s.cards.slice(0, 4).some(c => c.href === own));
    if (ac.length && sec) {
      const others = sec.cards.slice(0, 4).filter(c => c.href !== own);
      ac.nextAll().remove();
      ac.after(`<div class="ac-grid">${others.map(ARCHIVE.card).join('')}</div>`);
    }
  }
  // case studies: "Also check out" section bottom padding 200 -> 100
  if (P.key !== 'home') {
    const ac = $('p').filter((i, el) => /Also check out/i.test($(el).text())).first();
    ac.parents('[style*="padding-bottom:clamp(60px, 13.228vw, 200px)"]').first().each((i, el) => { $(el).attr('style', $(el).attr('style').replace('padding-bottom:clamp(60px, 13.228vw, 200px)', 'padding-bottom:clamp(40px, 6.614vw, 100px)')); });
  }
  // header logo: vector from the logo set (Figma 64:10620)
  $('img[src$="21-5533.webp"]').each((i, el) => { const box = $(el).parent(); box.attr('style', 'width:82px;height:48px;position:relative;flex-shrink:0'); $(el).replaceWith(`<img src="${up}img/logo-header.svg" alt="uday somani" width="82" height="48" style="display:block;width:82px;height:48px">`); });
  // Maidan tutorial card: hand-built from Figma 21:8975 with an in-page video player
  if (P.key === 'maidan') {
    const tv = $('[data-id="21:8975"]');
    if (tv.length) { tv.attr('style', (tv.attr('style') || '').replace(/display:flex;flex-direction:column;align-items:flex-start;/, '').replace('min-height:500px', 'min-height:0')); tv.html(VIDEO.tutorialCardInner(up)); }
  }
  // headings: biggest text on the page becomes the h1
  let best = null, bestSz = 0;
  $('p').each((i, el) => { const m = ($(el).attr('style') || '').match(/font-size:clamp\([^,]+, [^,]+, (\d+)px\)/); const sz = m ? +m[1] : 0; if (sz > bestSz && $(el).text().trim().length > 2) { bestSz = sz; best = el; } });
  if (best && P.key !== 'home') { best.tagName = 'h1'; $(best).css('font-weight', $(best).css('font-weight') || 'inherit'); }
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${P.title}</title>
<meta name="description" content="${P.desc}">
${P.key === 'home' ? shareMeta('', 'Uday Somani', 'Portfolio') : shareMeta(P.dir + '/', P.title, P.desc)}
<link rel="icon" type="image/svg+xml" href="${up}favicon.svg">
<link rel="icon" type="image/png" sizes="96x96" href="${up}favicon.png">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="preload" href="${up}assets/fonts/nacelle-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${up}assets/fonts/nacelle-semibold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/site.css">
${P.key === 'home' ? '' : REVEAL.revealHead}
</head>
<body style="background:${P.bg || '#f6f6f6'}">
<main class="page"${P.key === 'home' ? ' style="padding-bottom:clamp(48px,8vw,120px)"' : ''}>
${$.html()}
</main>
${FOOTER.footerHtml(up, CONF.email)}
${P.key === 'home' ? DOCK.dockHtml([['home', 'Home', '#top'], ['about', 'About Me', '#about'], ['resume', 'Resume', up + CONF.resume], ['archive', 'Archive', up + 'archive/']]) : ''}
<script>
/* Free-positioned cards keep their exact Figma layout and scale down to fit narrow screens. */
(function(){function fit(){document.querySelectorAll('[data-dw]').forEach(function(e){e.style.zoom='';var p=e.parentElement,cs=getComputedStyle(p),avail=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),s=Math.min(1,avail/+e.dataset.dw);if(e.classList.contains('hero-x')&&matchMedia('(max-width: 700px)').matches){s=Math.min(.697,s);if(matchMedia('(min-height: 480px)').matches)s=Math.max(.4,Math.min(s,(p.clientHeight-32)/530));}if(s<1)e.style.zoom=s;});}
var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,100)});fit();})();
${P.key === 'home' ? HERO.heroJs + DOCK.dockJs + CONTACT.contactJs + CUE_JS : NAV_JS + REVEAL.revealJs + (P.key === 'maidan' ? VIDEO.videoJs : '') + (P.key === 'instijunta' ? LOOP.loopJs : '')}
</script>
</body>
</html>
`;
  const out = `${SITE}/${P.dir ? P.dir + '/' : ''}index.html`;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('wrote', out, (html.length / 1024).toFixed(0) + 'KB');
}

// ---------- thumbnail overrides (updated in Figma after the original export) ----------
for (const f of ['home/21-5662', 'tohands/21-14744', 'zo-astro/21-19545', 'instijunta/21-22808']) fs.copyFileSync(`${__dirname}/site_extra/img/override/maidan-thumb.webp`, `${SITE}/img/${f}.webp`);
fs.copyFileSync(`${__dirname}/site_extra/img/override/instijunta-thumb.webp`, `${SITE}/img/home/21-5717.webp`);

// ---------- archive page (Figma 124:15478) ----------
{
  const up = '../';
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Archive — Uday Somani</title>
<meta name="description" content="All of Uday Somani's work: interaction design, visual design and art projects.">
${shareMeta('archive/', 'Uday Somani — Archive', 'Archive')}
<link rel="icon" type="image/svg+xml" href="${up}favicon.svg">
<link rel="icon" type="image/png" sizes="96x96" href="${up}favicon.png">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="preload" href="${up}assets/fonts/nacelle-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${up}assets/fonts/nacelle-semibold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body style="background:#f6f6f6">
<header class="rx-header hd-home" id="top">
<a href="${up}" aria-label="Home" class="rx-home"><img src="${up}img/logo-header.svg" alt="uday somani" width="82" height="48"></a>
<div class="ar-ctas">${RSM.resumeBtn(up + CONF.resume)}${CONTACT.contactHtml(CONF.email, FOOTER.ICONS)}</div>
</header>
<main class="ar-main">
${ARCHIVE.archiveBody(up)}
</main>
${FOOTER.footerHtml(up, CONF.email)}
${DOCK.dockHtml([['home', 'Home', up], ['about', 'About Me', up + '#about'], ['resume', 'Resume', up + CONF.resume], ['archive', 'Archive', '#top']])}
<script>${DOCK.dockJs}
${CONTACT.contactJs}</script>
</body>
</html>
`;
  fs.mkdirSync(SITE + '/archive', { recursive: true });
  fs.writeFileSync(SITE + '/archive/index.html', html);
  console.log('wrote archive');
}

// ---------- resume page (hand-built from Figma 21:5772) ----------
{
  const up = '../';
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Resume — Uday Somani</title>
<meta name="description" content="Resume of Uday Somani, interaction and visual designer: education, experience, co-curriculars and achievements.">
${shareMeta('resume/', 'Uday Somani — Resume', 'Resume')}
<link rel="icon" type="image/svg+xml" href="${up}favicon.svg">
<link rel="icon" type="image/png" sizes="96x96" href="${up}favicon.png">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="preload" href="${up}assets/fonts/nacelle-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${up}assets/fonts/nacelle-semibold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body style="background:#f6f6f6">
<main class="rx-page">
${RESUME.resumeBody(up, CONF)}
</main>
${FOOTER.footerHtml(up, CONF.email)}
${DOCK.dockHtml([['home', 'Home', up], ['about', 'About Me', up + '#about'], ['resume', 'Resume', '#top'], ['archive', 'Archive', up + 'archive/']])}
<script>${RESUME.resumeJs}
${DOCK.dockJs}
${CONTACT.contactJs}</script>
</body>
</html>
`;
  fs.mkdirSync(SITE + '/resume', { recursive: true });
  fs.writeFileSync(SITE + '/resume/index.html', html);
  execSync(`mkdir -p ${SITE}/img/resume && cp ${__dirname}/site_extra/img/resume/*.webp ${SITE}/img/resume/`);
  console.log('wrote resume');
}

// ---------- section-title icon hover animations (home + archive) ----------
for (const f of [`${SITE}/index.html`, `${SITE}/archive/index.html`]) {
  const r = require('./titleicons.js').tag(fs.readFileSync(f, 'utf8'));
  fs.writeFileSync(f, r.html);
  console.log('title icons', f.replace(SITE, ''), r.n);
}
// ---------- cache-bust the stylesheet so CSS changes show up immediately ----------
{
  const h = require('crypto').createHash('md5').update(fs.readFileSync(`${SITE}/assets/site.css`)).digest('hex').slice(0, 8);
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = `${d}/${e.name}`;
    if (e.isDirectory()) walk(f);
    else if (e.name.endsWith('.html')) { const s = fs.readFileSync(f, 'utf8'); const t = s.replace(/assets\/site\.css(\?v=[0-9a-f]+)?"/g, `assets/site.css?v=${h}"`); if (t !== s) fs.writeFileSync(f, t); }
  });
  walk(SITE);
  console.log('css version', h);
}
