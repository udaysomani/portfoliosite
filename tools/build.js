// Assemble the final static site from converted bodies + matted images.
const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const { execSync } = require('child_process');

const SITE = '/home/claude/site';
const CONF = {
  name: 'Uday Somani',
  email: 'REPLACE_WITH_YOUR_EMAIL@example.com',
  resume: 'REPLACE_WITH_RESUME_LINK',
};
const PAGES = [
  { key: 'home', dir: '', title: 'Uday Somani — Interaction Designer', desc: 'Portfolio of Uday Somani, interaction designer. Case studies: Tohands Design System, ZO Astro, Maidan and InstiJunta.', bg: '#f6f6f6' },
  { key: 'tohands', dir: 'tohands-design-system', title: 'Tohands Design System — Uday Somani', desc: 'Case study: building the Tohands UI design system for a billing app paired with a smart calculator.' },
  { key: 'zo-astro', dir: 'zo-astro', title: 'ZO Astro — Uday Somani', desc: 'Case study: ZO Astro, an astrology product within ZO Play.' },
  { key: 'maidan', dir: 'maidan', title: 'Maidan — Uday Somani', desc: 'Case study: Maidan, a gully cricket assistant.' },
  { key: 'instijunta', dir: 'instijunta', title: 'InstiJunta — Uday Somani', desc: 'Case study: InstiJunta, a community platform for IIT Bombay students.' },
];
const PROJECTS = { 'Tohands Design System': 'tohands-design-system', 'ZO Astro': 'zo-astro', 'Maidan': 'maidan', 'InstiJunta': 'instijunta' };
const META = JSON.parse(fs.readFileSync(__dirname + '/out/img_meta.json', 'utf8'));
const pct = v => +(v * 100).toFixed(4) + '%';

fs.rmSync(SITE, { recursive: true, force: true });
fs.mkdirSync(SITE + '/assets/fonts', { recursive: true });

// ---------- images ----------
execSync(`cp -r ${__dirname}/out/img ${SITE}/img`);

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
.page{width:100%;overflow-x:hidden}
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
@media (max-width:1100px){
  .row{flex-shrink:1}
  .row>*{flex-shrink:1!important}
}
@media (max-width:860px){
  .stk{flex-direction:column!important;align-items:stretch!important}
  .stk,.wrp{align-self:stretch!important;width:100%!important;max-width:100%!important}
  .stk>*{width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;flex:none!important}
  .stk>.lf{width:auto!important;max-width:100%!important;align-self:center}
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
}
`;
fs.writeFileSync(`${SITE}/assets/site.css`, css);

// ---------- pages ----------
const { execFileSync } = require('child_process');
for (const P of PAGES) {
  let body = fs.readFileSync(`${__dirname}/out/${P.key}.body.html`, 'utf8');
  const $ = cheerio.load(body, null, false);
  const up = P.dir ? '../' : '';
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
    $(el).html(`<img src="${up}${m.file}" alt="${alt}" width="${Math.round(m.w / 2)}" height="${Math.round(m.h / 2)}" loading="${i < 6 || P.key === 'home' ? 'eager' : 'lazy'}" decoding="async" style="left:${pct(-bdx / bw)};top:${pct(-bdy / bh)};width:${pct(m.w / bw)}">`);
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
    if (t === 'Resume' && !btn.parents('a').length) btn.wrap(`<a class="btn-link" href="${CONF.resume}" target="_blank" rel="noopener"></a>`);
    if (t === 'Get in Touch!' && !btn.parents('a').length) btn.wrap(`<a class="btn-link" href="mailto:${CONF.email}"></a>`);
  });
  // logo (first image in header) -> home
  const header = $('[data-id]').filter((i, el) => $(el).find('.btn-link').length && $(el).find('.lf').length).first();
  const logo = header.find('.lf').first();
  if (logo.length) logo.wrap(`<a href="${up || './'}" aria-label="Home"></a>`);
  // home nav bar image -> hotspots
  if (P.key === 'home') {
    const nav = $('img[src*="1-5520"]').parent();
    if (nav.length) {
      const spots = [['Home', up || './'], ['About me', '#about'], ['Resume', CONF.resume], ['Archive', '#work']];
      spots.forEach(([label, href], k) => nav.append(`<a class="hotspot" href="${href}" aria-label="${label}" style="left:${pct((8 + 52 * k) / 212)};top:${pct(8 / 56)};width:${pct(40 / 212)};height:${pct(40 / 56)}"></a>`));
      nav.css('pointer-events', 'auto');
      const st = (nav.attr('style') || '').replace(/(^|;)\s*(position|left|top|transform)\s*:[^;]*/g, '$1');
      nav.attr('style', st + ';position:relative;align-self:center;margin-top:41px;margin-bottom:-97px').addClass('navbar');
    }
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
<meta property="og:title" content="${P.title}">
<meta property="og:description" content="${P.desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="${up}og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${up}favicon.png">
<link rel="preload" href="${up}assets/fonts/nacelle-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${up}assets/fonts/nacelle-semibold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body style="background:${P.bg || '#f6f6f6'}">
<main class="page">
${$.html()}
</main>
<script>
/* Free-positioned cards keep their exact Figma layout and scale down to fit narrow screens. */
(function(){function fit(){document.querySelectorAll('[data-dw]').forEach(function(e){e.style.zoom='';var p=e.parentElement,cs=getComputedStyle(p),avail=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),s=Math.min(1,avail/+e.dataset.dw);if(s<1)e.style.zoom=s;});}
var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,100)});fit();})();
</script>
</body>
</html>
`;
  const out = `${SITE}/${P.dir ? P.dir + '/' : ''}index.html`;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('wrote', out, (html.length / 1024).toFixed(0) + 'KB');
}
