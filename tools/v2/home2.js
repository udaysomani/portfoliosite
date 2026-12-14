// Homepage: Visual Design + Art sections (Figma 107:12883, 107:13396), 200px below Interaction Design.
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
function section(id, title, icon, cards, up = '') {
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
${seeMore(up, id)}
</div>`;
}
function seeMore(up, id) {
  return `<a class="see-more" href="${up}archive/${id ? '#' + id : ''}">See More<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M6.5 3.5 12 9l-5.5 5.5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`;
}
function homeSections(up) {
  const I = `${up}img/home2/`;
  return section('visual-design', 'Visual Design', { src: I + 'icon-visual.webp', w: 45.13, h: 41.14, l: -5, t: -2, iw: 56, ih: 53 }, [
    { img: I + 'anomaly.webp', alt: 'Anomaly Bio', title: 'Work @ Anomaly Bio', status: 'Shipped', href: up + 'anomaly/' },
    { img: I + 'cry.webp', alt: 'CRY – Child Rights and You', title: 'Work @ CRY', status: 'Shipped', href: up + 'cry/' },
    { img: I + 'banyan.webp', alt: 'Banyan board game', title: 'Banyan', status: 'Academic', href: 'https://www.behance.net/gallery/224095831/Banyan-Board-Game', external: true },
    { img: I + 'sur.webp', alt: 'Sur liqueur packaging', title: 'Sur Branding', status: 'Academic', href: 'https://www.behance.net/gallery/181544367/Sur-Liqueur-Visual-Identity-and-Packaging', external: true },
  ], up) + '\n' + section('art', 'Art', { src: I + 'icon-illus.webp', w: 52, h: 43.5, l: -4, t: 0, iw: 60, ih: 53 }, [
    { title: 'Placeholder', status: 'Shipped' }, { title: 'Placeholder', status: 'Shipped' },
    { title: 'Placeholder', status: 'Academic' }, { title: 'Placeholder', status: 'Academic' },
  ], up);
}
const homeCss = `
.see-more{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:16px;background:#313131;color:#fff;font-family:'Nacelle',system-ui,-apple-system,'Segoe UI',sans-serif;font-weight:400;font-size:18px;line-height:24px;text-decoration:none;white-space:nowrap;flex-shrink:0;transition:background-color .2s ease,transform .2s ease,box-shadow .2s ease}
.see-more svg{transition:transform .2s ease}
.see-more:hover{background:#000;transform:translateY(-2px);box-shadow:0 6px 16px rgba(0,0,0,.18)}
.see-more:hover svg{transform:translateX(3px)}
.see-more:active{transform:translateY(0);box-shadow:none}
.see-more:focus-visible{outline:2px solid #ff5e00;outline-offset:4px}
.card-static{cursor:default}
.card-static:hover{transform:none}
.home-sec,#interaction-design{scroll-margin-top:48px}
`;
module.exports = { homeSections, homeCss, seeMore };
