// Archive page (Figma 124:15478): every project as a smaller card (300x210, radius 24), grouped by discipline.
const F = "font-family:'Nacelle',system-ui,-apple-system,'Segoe UI',sans-serif";
const BE = 'https://www.behance.net/gallery/';

function sections(up) {
  const H = `${up}img/home/`, V = `${up}img/home2/`;
  return [
    { id: 'interaction-design', title: 'Interaction Design',
      icon: { src: H + '21-5559.webp', w: 47.07, h: 28.39, l: -5.259, t: 6.4729, iw: 109.9602 }, cards: [
      { img: H + '21-5564.webp', title: 'Tohands Design System', status: 'Shipped', href: `${up}tohands-design-system/` },
      { img: H + '21-5646.webp', title: 'ZO Astro', status: 'Shipped', href: `${up}zo-astro/` },
      { img: H + '21-5717.webp', title: 'InstiJunta', status: 'Academic', href: `${up}instijunta/` },
      { img: H + '21-5662.webp', title: 'Maidan', status: 'Academic', href: `${up}maidan/` },
      { title: 'Grapevine Menus', status: 'Academic', href: BE + '212455227/Grapevine-Menus-Quick-Payment-Categorization', ext: true },
      { title: 'Play', status: 'Academic', href: BE + '239083801/Play-UX-Research-System-Design', ext: true },
      { title: 'Batmash', status: 'Academic', href: BE + '230142417/Batmash-Mobile-VR-Game', ext: true },
      { title: 'InstiApp Redesign', status: 'Academic', href: BE + '181838121/IITB-InstiApp-Ergonomic-Analysis-and-Redesign', ext: true },
    ] },
    { id: 'visual-design', title: 'Visual Design',
      icon: { src: V + 'icon-visual.webp', w: 33.85, h: 30.85, px: true, l: -3.75, t: -1.5, iwpx: 42, ihpx: 39.75 }, cards: [
      { img: V + 'anomaly.webp', title: 'Work @ Anomaly Bio', status: 'Shipped' },
      { img: V + 'cry.webp', title: 'Work @ CRY', status: 'Shipped' },
      { img: V + 'banyan.webp', title: 'Banyan', status: 'Academic', href: BE + '224095831/Banyan-Board-Game', ext: true },
      { img: V + 'sur.webp', title: 'Sur Branding', status: 'Academic', href: BE + '181544367/Sur-Liqueur-Visual-Identity-and-Packaging', ext: true },
      { title: 'IITB Sex Ed Newsletter', status: 'Shipped', href: BE + '208490991/Sex-Ed-Insight-IITB-newsletter', ext: true },
      { title: 'Mood Indigo Branding', status: 'Shipped', href: BE + '161828539/Mood-Indigo-Branding', ext: true },
    ] },
    { id: 'illustration', title: 'Illustration',
      icon: { src: V + 'icon-illus.webp', w: 39, h: 32.63, px: true, l: -3, t: 0, iwpx: 45, ihpx: 39.75 }, cards: [
      { title: 'Placeholder', status: 'Academic' }, { title: 'Placeholder', status: 'Academic' },
      { title: 'Placeholder', status: 'Academic' }, { title: 'Placeholder', status: 'Academic' },
    ] },
  ];
}

function card(c) {
  const th = c.img
    ? `<div class="ar-th"><img src="${c.img}" alt="" width="300" height="210" loading="lazy" decoding="async"></div>`
    : `<div class="ar-th ar-blank"></div>`;
  const inner = `${th}<div class="ar-cap"><span class="t">${c.title}</span><span class="s">/ ${c.status}</span></div>`;
  if (!c.href) return `<div class="ar-card ar-static">${inner}</div>`;
  return `<a class="ar-card" href="${c.href}"${c.ext ? ` target="_blank" rel="noopener" aria-label="${c.title} on Behance (opens in a new tab)"` : ''}>${inner}</a>`;
}

function icon(i) {
  const img = i.px
    ? `<img src="${i.src}" alt="" style="position:absolute;left:${i.l}px;top:${i.t}px;width:${i.iwpx}px;height:${i.ihpx}px;max-width:none">`
    : `<img src="${i.src}" alt="" style="position:absolute;left:${i.l}%;top:${i.t}%;width:${i.iw}%;max-width:none">`;
  return `<span class="ar-ic" style="width:${i.w}px;height:${i.h}px">${img}</span>`;
}

function archiveBody(up) {
  return `<h1 class="ar-title">Archives</h1>
${sections(up).map(s => `<section class="ar-sec" id="${s.id}" aria-labelledby="${s.id}-h">
<div class="ar-sh">${icon(s.icon)}<h2 id="${s.id}-h">${s.title}</h2></div>
<div class="ar-grid">${s.cards.map(card).join('')}</div>
</section>`).join('\n')}`;
}

const archiveCss = `
.ar-main{padding-bottom:clamp(80px,13.2vw,200px)}
.ar-title{margin:10px 0 0;text-align:center;${F};font-weight:600;font-size:clamp(34px,3.175vw,48px);line-height:1.4;color:#000}
.ar-sec{max-width:1296px;margin:0 auto;padding:64px 0;display:flex;flex-direction:column;gap:36px;width:calc(100% - 2*clamp(20px,7.143vw,108px))}
.ar-sh{display:flex;align-items:center;gap:16px}
.ar-ic{position:relative;flex-shrink:0;display:block}
.ar-sh h2{margin:0;${F};font-weight:600;font-size:clamp(22px,1.852vw,28px);line-height:1.4;color:#000}
.ar-grid{display:grid;grid-template-columns:repeat(4,minmax(0,300px));column-gap:32px;row-gap:48px}
.ar-card{display:flex;flex-direction:column;gap:12px;text-decoration:none;color:inherit;min-width:0}
.ar-th{position:relative;width:100%;aspect-ratio:300/210;border-radius:24px;overflow:hidden;background:#fff;transition:transform .25s ease,box-shadow .25s ease}
.ar-th img{display:block;width:100%;height:100%;object-fit:cover}
a.ar-card:hover .ar-th{transform:translateY(-4px);box-shadow:0 10px 24px rgba(0,0,0,.12)}
a.ar-card:focus-visible{outline:none}
a.ar-card:focus-visible .ar-th{outline:2px solid #ff5e00;outline-offset:3px}
.ar-static{cursor:default}
.ar-cap{display:flex;gap:6px;${F};font-size:16px;line-height:24px;color:#000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ar-cap .t{font-weight:600;opacity:.8}
.ar-cap .s{font-weight:400;opacity:.4}
.ar-ctas{display:flex;gap:16px;align-items:center}
.ar-resume{display:flex;align-items:center;padding:12px 24px;border:2px solid #d0d0d0;border-radius:16px;${F};font-size:18px;line-height:1.333;color:#000;text-decoration:none;white-space:nowrap;transition:background-color .2s}
.ar-resume:hover{background:#d0d0d0}
@media (max-width:1180px){.ar-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:860px){.ar-grid{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;row-gap:28px}.ar-sec{padding:40px 0;gap:24px}.ar-th{border-radius:16px}.ar-cap{font-size:14px;line-height:20px;flex-wrap:wrap;white-space:normal;column-gap:6px;row-gap:0}}
@media (max-width:520px){.ar-ctas .ar-resume{padding:10px 16px;font-size:16px}}
`;

module.exports = { archiveBody, archiveCss };
