// Homepage: Visual Design + Illustration sections (Figma 107:12883, 107:13396), 200px below Interaction Design.
const F = "font-family:'Nacelle', system-ui, -apple-system, 'Segoe UI', sans-serif";
const cap = (t, s) => `<div class="row" style="word-break:break-word;display:flex;gap:8px;align-items:flex-start;line-height:1.200;position:relative;flex-shrink:0;font-size:18px;color:#000;white-space:nowrap"><p style="${F};font-weight:600;opacity:0.8;position:relative;flex-shrink:0">${t}</p><p style="${F};font-weight:400;opacity:0.4;position:relative;flex-shrink:0">/ ${s}</p></div>`;
const thumb = (src, alt) => src
  ? `<div class="lf" style="width:500px;aspect-ratio:1000 / 700;position:relative;flex-shrink:0;max-width:100%;"><img src="${src}" alt="${alt}" width="500" height="350" loading="lazy" decoding="async" style="left:0;top:0;width:100%"></div>`
  : `<div class="lf ph" style="width:500px;aspect-ratio:1000 / 700;position:relative;flex-shrink:0;max-width:100%;background:#d5d5d5"></div>`;
// card: {img, alt, title, status, href, external}
function card(c) {
  const inner = `<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start;position:relative;flex-shrink:0">${thumb(c.img, c.alt || '')}${cap(c.title, c.status)}</div>`;
  if (c.href) return `<a class="card-link" href="${c.href}"${c.external ? ' target="_blank" rel="noopener"' : ''} aria-label="${c.title}${c.external ? ' on Behance (opens in a new tab)' : ''}">${inner}</a>`;
  return `<div class="card-link card-static">${inner}</div>`;
}
function section(id, title, icon, cards) {
  const row = cs => `<div class="stk row" style="display:flex;gap:clamp(14px, 3.175vw, 48px);align-items:flex-start;justify-content:center;position:relative;flex-shrink:0">${cs.map(card).join('')}</div>`;
  return `<div id="${id}" class="home-sec" style="display:flex;flex-direction:column;gap:clamp(22px, 4.762vw, 72px);align-items:center;padding-right:clamp(20px, 12.103vw, 183px);padding-left:clamp(20px, 12.103vw, 183px);position:relative;flex-shrink:0;width:100%;margin-top:calc(clamp(100px, 13.228vw, 200px) - clamp(29px, 6.349vw, 96px))">
<div style="display:flex;gap:24px;align-items:center;position:relative;flex-shrink:0" class="row">
<div style="position:relative;flex-shrink:0;width:${icon.w}px;height:${icon.h}px"><img src="${icon.src}" alt="" width="${icon.iw}" height="${icon.ih}" style="position:absolute;left:${icon.l}px;top:${icon.t}px;width:${icon.iw}px;height:${icon.ih}px;max-width:none"></div>
<h2 class="nw" style="word-break:break-word;${F};font-weight:600;line-height:0.667;position:relative;flex-shrink:0;font-size:clamp(22px, 2.381vw, 36px);color:#000;white-space:nowrap;margin:0">${title}</h2>
</div>
<div style="display:flex;flex-direction:column;gap:clamp(14px, 3.175vw, 48px);align-items:flex-start;position:relative;flex-shrink:0">
${row(cards.slice(0, 2))}
${row(cards.slice(2, 4))}
</div>
</div>`;
}
function homeSections(up) {
  const I = `${up}img/home2/`;
  return section('visual-design', 'Visual Design', { src: I + 'icon-visual.webp', w: 45.13, h: 41.14, l: -5, t: -2, iw: 56, ih: 53 }, [
    { img: I + 'anomaly.webp', alt: 'Anomaly Bio', title: 'Work @ Anomaly Bio', status: 'Shipped' },
    { img: I + 'cry.webp', alt: 'CRY – Child Rights and You', title: 'Work @ CRY', status: 'Shipped' },
    { img: I + 'banyan.webp', alt: 'Banyan board game', title: 'Banyan', status: 'Academic', href: 'https://www.behance.net/gallery/224095831/Banyan-Board-Game', external: true },
    { img: I + 'sur.webp', alt: 'Sur liqueur packaging', title: 'Sur Branding', status: 'Academic', href: 'https://www.behance.net/gallery/181544367/Sur-Liqueur-Visual-Identity-and-Packaging', external: true },
  ]) + '\n' + section('illustration', 'Illustration', { src: I + 'icon-illus.webp', w: 52, h: 43.5, l: -4, t: 0, iw: 60, ih: 53 }, [
    { title: 'Placeholder', status: 'Shipped' }, { title: 'Placeholder', status: 'Shipped' },
    { title: 'Placeholder', status: 'Academic' }, { title: 'Placeholder', status: 'Academic' },
  ]);
}
const homeCss = `
.card-static{cursor:default}
.card-static:hover{transform:none}
.home-sec,#interaction-design{scroll-margin-top:48px}
`;
module.exports = { homeSections, homeCss };
