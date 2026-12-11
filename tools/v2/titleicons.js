// Section-title icons (home + archive): little hover animations.
// boat (Interaction Design) bobs on a wave, plane (Visual Design) loops off and glides back, crane (Art) flaps and hops.
const cheerio = require('cheerio');

const MAP = [
  [/21-5559\.webp$/, 'boat'],
  [/icon-visual\.webp$/, 'plane'],
  [/icon-illus\.webp$/, 'crane'],
];

function tag(html) {
  const $ = cheerio.load(html, { decodeEntities: false });
  let n = 0;
  $('img').each((i, el) => {
    const src = $(el).attr('src') || '';
    const hit = MAP.find(([re]) => re.test(src));
    if (!hit) return;
    const wrap = $(el).parent();
    const row = wrap.parent();
    if (!row.find('h2, p').length) return; // only icons that sit next to a section title
    wrap.addClass(`ti-ic ti-${hit[1]}`);
    row.addClass('ti-row');
    n++;
  });
  return { html: $.html(), n };
}

const css = `
/* section-title icon hover */
.ti-row{cursor:default}
.ti-ic{transform-origin:50% 70%;will-change:transform}
.ti-boat{transform-origin:50% 85%}
.ti-row:hover .ti-boat{animation:ti-bob 1.6s ease-in-out infinite}
@keyframes ti-bob{
  0%,100%{transform:translateY(0) rotate(0)}
  25%{transform:translateY(-3px) rotate(-7deg)}
  50%{transform:translateY(1px) rotate(0)}
  75%{transform:translateY(-3px) rotate(7deg)}
}
.ti-row:hover .ti-plane{animation:ti-fly 1.3s cubic-bezier(.45,0,.25,1) both}
@keyframes ti-fly{
  0%{transform:translate(0,0) rotate(0);opacity:1}
  12%{transform:translate(-4px,3px) rotate(6deg);opacity:1}
  45%{transform:translate(46px,-30px) rotate(-14deg);opacity:0}
  46%{transform:translate(-46px,14px) rotate(-6deg);opacity:0}
  80%{transform:translate(3px,-2px) rotate(-3deg);opacity:1}
  100%{transform:translate(0,0) rotate(0);opacity:1}
}
.ti-crane{transform-origin:50% 100%}
.ti-row:hover .ti-crane{animation:ti-flap .9s cubic-bezier(.3,0,.3,1) both}
@keyframes ti-flap{
  0%{transform:translateY(0) scale(1,1)}
  14%{transform:translateY(0) scale(1.1,.86)}
  32%{transform:translateY(-9px) scale(.92,1.1) rotate(-4deg)}
  48%{transform:translateY(-11px) scale(1.06,.92) rotate(3deg)}
  64%{transform:translateY(-6px) scale(.95,1.06) rotate(-2deg)}
  82%{transform:translateY(0) scale(1.06,.94)}
  100%{transform:translateY(0) scale(1,1)}
}
@media (prefers-reduced-motion:reduce){.ti-row:hover .ti-ic{animation:none}}
`;

module.exports = { tag, css };
