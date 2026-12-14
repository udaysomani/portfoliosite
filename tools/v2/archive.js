// Archive page (Figma 124:15478): every project as a smaller card (300x210, radius 24), grouped by discipline.
const F = "font-family:'Nacelle',system-ui,-apple-system,'Segoe UI',sans-serif";
const BE = 'https://www.behance.net/gallery/';
const TITLE_ICON = '<svg viewBox="0 0 36 36" fill="none"><mask id="arM0" fill="#fff"><path d="M0 15C0 9.20101 4.70101 4.5 10.5 4.5H18H25.5C31.299 4.5 36 9.20101 36 15V23.25C36 29.049 31.299 33.75 25.5 33.75H10.5C4.70101 33.75 0 29.049 0 23.25V15Z"/></mask><path d="M18 4.5H10.5C4.70101 4.5 0 9.20101 0 15V23.25C0 29.049 4.70101 33.75 10.5 33.75H25.5C31.299 33.75 36 29.049 36 23.25V15C36 9.20101 31.299 4.5 25.5 4.5H18Z" stroke-width="9" stroke="#313131" mask="url(#arM0)"/><path d="M0 4.5C0 2.01472 2.01472 0 4.5 0H9H13.5C15.9853 0 18 2.01472 18 4.5L18 7.5H8.90732C7.33504 7.5 5.87676 8.32063 5.06078 9.6646L0 18V4.5Z" fill="#313131"/><mask id="arM1" fill="#fff"><path d="M0 4.5C0 2.01472 2.01472 0 4.5 0H9H13.5C15.9853 0 18 2.01472 18 4.5L18 7.5H8.90732C7.33504 7.5 5.87676 8.32063 5.06078 9.6646L0 18V4.5Z"/></mask><path d="M18 7.5L18 4.5C18 2.01472 15.9853 0 13.5 0H9H4.5C2.01472 0 0 2.01472 0 4.5V18L5.06078 9.6646C5.87676 8.32063 7.33504 7.5 8.90732 7.5H18Z" stroke-width="9" stroke="#313131" mask="url(#arM1)"/><circle cx="11.25" cy="13.5" r="2.25" fill="#313131"/><path d="M17.4356 15.6451C17.7344 15.3036 18.2656 15.3036 18.5644 15.6451L27.4116 25.7561C27.8359 26.2411 27.4915 27 26.8472 27H9.15283C8.50846 27 8.16407 26.2411 8.58839 25.7561L17.4356 15.6451Z" fill="#313131"/></svg>';

function sections(up) {
  const H = `${up}img/home/`, V = `${up}img/home2/`, A = `${up}img/archive/`;
  return [
    { id: 'interaction-design', title: 'Interaction Design',
      icon: { src: H + '21-5559.webp', w: 47.07, h: 28.39, l: -5.259, t: 6.4729, iw: 109.9602 }, cards: [
      { img: H + '21-5564.webp', title: 'Tohands Design System', status: 'Shipped', href: `${up}tohands-design-system/` },
      { img: H + '21-5646.webp', title: 'ZO Astro', status: 'Shipped', href: `${up}zo-astro/` },
      { img: H + '21-5717.webp', title: 'InstiJunta', status: 'Academic', href: `${up}instijunta/` },
      { img: H + '21-5662.webp', title: 'Maidan', status: 'Academic', href: `${up}maidan/` },
      { img: A + 'grapevine.webp', title: 'Grapevine Menus', status: 'Academic', href: BE + '212455227/Grapevine-Menus-Quick-Payment-Categorization', ext: true },
      { img: A + 'play.webp', title: 'Play', status: 'Academic', href: BE + '239083801/Play-UX-Research-System-Design', ext: true },
      { img: A + 'batmash.webp', title: 'Batmash', status: 'Academic', href: BE + '230142417/Batmash-Mobile-VR-Game', ext: true },
      { img: A + 'instiapp.webp', title: 'InstiApp Redesign', status: 'Academic', href: BE + '181838121/IITB-InstiApp-Ergonomic-Analysis-and-Redesign', ext: true },
    ] },
    { id: 'visual-design', title: 'Visual Design',
      icon: { src: V + 'icon-visual.webp', w: 33.85, h: 30.85, px: true, l: -3.75, t: -1.5, iwpx: 42, ihpx: 39.75 }, cards: [
      { img: V + 'anomaly.webp', title: 'Work @ Anomaly Bio', status: 'Shipped', href: `${up}anomaly/` },
      { img: V + 'cry.webp', title: 'Work @ CRY', status: 'Shipped', href: `${up}cry/` },
      { img: V + 'banyan.webp', title: 'Banyan', status: 'Academic', href: BE + '224095831/Banyan-Board-Game', ext: true },
      { img: V + 'sur.webp', title: 'Sur Branding', status: 'Academic', href: BE + '181544367/Sur-Liqueur-Visual-Identity-and-Packaging', ext: true },
      { img: A + 'sexed.webp', title: 'IITB Sex Ed Newsletter', status: 'Shipped', href: BE + '208490991/Sex-Ed-Insight-IITB-newsletter', ext: true },
      { img: A + 'moodi.webp', title: 'Mood Indigo Branding', status: 'Shipped', href: BE + '161828539/Mood-Indigo-Branding', ext: true },
    ] },
    { id: 'art', title: 'Art',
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
  return `<h1 class="ar-title"><span class="ar-ti" aria-hidden="true">${TITLE_ICON}</span>Archives</h1>
${sections(up).map(s => `<section class="ar-sec" id="${s.id}" aria-labelledby="${s.id}-h">
<div class="ar-sh">${icon(s.icon)}<h2 id="${s.id}-h">${s.title}</h2></div>
<div class="ar-grid">${s.cards.map(card).join('')}</div>
</section>`).join('\n')}`;
}

const archiveCss = `
.ar-main{padding-bottom:clamp(80px,13.2vw,200px)}
.ar-title{margin:10px 0 0;display:flex;align-items:center;justify-content:center;gap:16px;${F};font-weight:600;font-size:clamp(28px,2.381vw,36px);line-height:1.4;color:#000}
.ar-ti{display:flex;width:36px;height:36px}.ar-ti svg{width:100%;height:100%}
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
/* case-study footer: other 3 projects of the same discipline (Figma 21:22721) */
.ac-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:33px;row-gap:28px;width:100%;max-width:1146px}
@media (max-width:860px){.ac-grid{column-gap:16px}}@media (max-width:600px){.ac-grid{grid-template-columns:minmax(0,1fr)}}
@media (max-width:1180px){.ar-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:860px){.ar-grid{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;row-gap:28px}.ar-sec{padding:40px 0;gap:24px}.ar-th{border-radius:16px}.ar-cap{font-size:14px;line-height:20px;flex-wrap:wrap;white-space:normal;column-gap:6px;row-gap:0}}
@media (max-width:520px){.ar-ti{width:28px;height:28px}}
`;

module.exports = { archiveBody, archiveCss, sections, card };
