// Anomaly Bio case study (Figma 194:12784), hand-assembled: live text + flat "asset" images rendered from Figma.
const fs = require('fs');
const F = "font-family:'Nacelle', system-ui, -apple-system, 'Segoe UI', sans-serif";
const PX = 'padding-right:clamp(20px, 12.103vw, 183px);padding-left:clamp(20px, 12.103vw, 183px)';
const A = JSON.parse(fs.readFileSync(__dirname + '/site_extra/img/anomaly/meta.json', 'utf8'));
const ARROW = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5.333 15 4.167 13.833 12.167 5.833H5V4.167h10v10h-1.667V7z" fill="#fff"/></svg>';

// names the shared case-study code looks for (sticky nav + pill -> section mapping)
const NODES = {
  '194:12788': { name: 'nav section' },
  '194:12827': { name: 'Section 1 - Overview' },
  '194:12861': { name: 'Section 2 - Pitch Design Language' },
  '194:12884': { name: 'Section 3 - Pruv and Pawsible Brand Systems' },
  '194:12972': { name: 'Section 4 - Fair and Square Packaging' },
  '194:12990': { name: 'Section 5 - Protein-Fibre Matrix Packaging' },
  '239:17745': { name: 'Section 6 - Oddity Skincare Packaging' },
};

function body(up) {
  const I = `${up}img/anomaly/`;
  const img = (id, extra = '') => { const a = A[id]; return `<div class="lf asset" data-asset="${id}" style="position:relative;flex-shrink:0;width:${a.rw}px;max-width:100%;aspect-ratio:${a.rw} / ${a.rh};${extra}"><img src="${I}${a.file}" alt="" width="${Math.round(a.rw)}" height="${Math.round(a.rh)}" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none"></div>`; };
  const full = id => img(id, 'width:100%');
  const pair = (a, b) => `<div class="cry-pair">${img(a)}${img(b)}</div>`;
  const subhead = t => `<div style="display:flex;flex-direction:column;gap:8px;width:100%"><p style="${F};font-weight:600;font-size:20px;line-height:normal;color:#000;opacity:0.5;margin:0">${t}</p><div aria-hidden="true" style="width:100%;height:1px;background:rgba(0,0,0,0.12)"></div></div>`;
  const brand = (name, assets) => `<div style="display:flex;flex-direction:column;gap:24px;width:100%">${subhead(name)}${assets}</div>`;
  const pill = (t, act) => `<div style="${act ? 'background-color:rgba(255,255,255,0.15);' : ''}display:flex;align-items:center;justify-content:center;padding:8px 16px;position:relative;border-radius:8px;flex-shrink:0"><p style="word-break:break-word;${F};font-weight:400;line-height:normal;position:relative;flex-shrink:0;font-size:16px;color:#fff;white-space:nowrap">${t}</p></div>`;
  const meta = (k, v) => `<div style="word-break:break-word;display:flex;flex-direction:column;gap:4px;align-items:flex-start;line-height:normal;position:relative;flex-shrink:0;font-size:20px;white-space:nowrap"><p style="${F};font-weight:600;position:relative;flex-shrink:0;color:#ff5e00">${k}</p><p style="${F};font-weight:400;opacity:0.8;position:relative;flex-shrink:0;color:#000">${v}</p></div>`;
  const vline = '<div aria-hidden="true" style="align-self:stretch;width:1px;background:rgba(49,49,49,0.3);flex-shrink:0"></div>';
  const h2 = t => `<p style="word-break:break-word;${F};font-weight:600;line-height:normal;font-size:clamp(24px, 2.116vw, 32px);color:#000;margin:0">${t}</p>`;
  const para = t => `<p style="${F};font-weight:300;font-size:18px;line-height:1.6;color:#000;opacity:0.8;margin:0">${t}</p>`;
  const role = t => `<div style="display:flex;gap:12px;align-items:flex-start"><p style="${F};font-weight:600;font-size:18px;line-height:1.4;color:#ff5e00;margin:0;flex-shrink:0">→</p><p style="${F};font-weight:300;font-size:18px;line-height:1.5;color:#000;opacity:0.8;margin:0">${t}</p></div>`;
  const cta = (t, href) => `<a class="see-more" href="${href}" target="_blank" rel="noopener">${t}${ARROW}</a>`;
  const project = (secId, n, title, desc, ctaHtml, assets, last) => `<div data-id="${secId}" class="cry-proj" style="display:flex;flex-direction:column;gap:clamp(24px, 3.175vw, 48px);align-items:flex-start;${PX};padding-top:clamp(64px, 9.921vw, 150px);${last ? 'padding-bottom:clamp(60px, 13.228vw, 200px);' : ''}position:relative;flex-shrink:0;width:100%">
<div style="display:flex;flex-direction:column;gap:32px;align-items:flex-start;width:100%">
<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start;width:731px;max-width:100%">
<p style="${F};font-weight:400;font-size:18px;line-height:1.4;color:#8d8d8d;margin:0">${n}</p>
<p style="${F};font-weight:600;font-size:clamp(26px, 2.381vw, 36px);line-height:1.15;letter-spacing:-0.02em;color:#000;margin:0">${title}</p>
${desc.split('\n\n').map(d => `<p style="${F};font-weight:300;font-size:18px;line-height:1.55;color:#000;opacity:0.8;margin:0">${d}</p>`).join('')}
</div>${ctaHtml || ''}
</div>
<div style="display:flex;flex-direction:column;gap:${secId === '194:12884' ? 64 : 24}px;align-items:flex-start;width:100%">${assets}</div>
</div>`;

  return `<div data-id="194:12787" style="display:flex;flex-direction:column;isolation:isolate;align-items:center;position:relative;width:100%;height:100%">
<div data-id="194:12788" style="display:flex;align-items:center;justify-content:space-between;overflow:clip;padding-right:clamp(20px, 7.143vw, 108px);padding-left:clamp(20px, 7.143vw, 108px);padding-top:clamp(16px, 2.116vw, 32px);padding-bottom:clamp(16px, 2.116vw, 32px);flex-shrink:0;position:sticky;top:0;width:100%;z-index:10">
<div style="background-color:#313131;filter:drop-shadow(0px 4px 2px rgba(0,0,0,0.1));display:flex;align-items:center;justify-content:center;padding:8px;position:relative;border-radius:12px;flex-shrink:0;width:54px;height:54px"><div class="lf" style="position:relative;flex-shrink:0;width:24px;max-width:100%;aspect-ratio:24 / 24"><img src="${up}img/maidan/21-5957.webp" alt="" width="24" height="24" style="position:absolute;left:0;top:0;width:100%;height:100%"></div></div>
<div style="background-color:#313131;filter:drop-shadow(0px 4px 2px rgba(0,0,0,0.1));display:flex;gap:12px;align-items:center;padding:8px;position:relative;border-radius:16px;flex-shrink:0">${pill('Overview', true)}${['1', '2', '3', '4', '5'].map(t => pill(t)).join('')}</div>
<div style="display:flex;align-items:center;justify-content:center;padding:8px;position:relative;border-radius:12px;flex-shrink:0;width:54px;height:54px"></div>
</div>
<div style="display:flex;align-items:flex-start;overflow:clip;padding-right:clamp(20px, 7.143vw, 108px);padding-left:clamp(20px, 7.143vw, 108px);padding-top:24px;padding-bottom:24px;position:relative;flex-shrink:0;width:100%;z-index:9">
<div class="fh" style="border-width:4px;border-color:#313131;border-style:solid;display:flex;flex:1 0 0;flex-direction:column;height:180px;align-items:flex-start;min-width:1px;overflow:clip;padding-right:clamp(20px, 3.175vw, 48px);padding-left:clamp(20px, 3.175vw, 48px);padding-top:24px;padding-bottom:24px;position:relative;border-radius:2px">
<div style="display:flex;flex:1 0 0;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:12px;min-height:1px;position:relative;width:686px;max-width:100%">
<div style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;position:relative;flex-shrink:0"><p style="word-break:break-word;${F};font-weight:600;line-height:normal;position:relative;flex-shrink:0;font-size:clamp(22px, 2.381vw, 36px);color:#000;white-space:nowrap">Work @ Anomaly Bio</p></div>
<div class="row" style="display:flex;gap:clamp(12px, 2.646vw, 40px);align-items:center;position:relative;flex-shrink:0;width:100%">${meta('Timeline', 'Mar 2026 - Present')}${vline}${meta('Project Type', 'Industry')}${vline}${meta('Roles', 'Brand, Packaging, Deck Design')}</div>
</div>
</div>
</div>
<div data-id="194:12827" style="display:flex;flex-direction:column;align-items:flex-start;position:relative;flex-shrink:0;width:100%;z-index:8">
<div class="stk" style="display:flex;gap:clamp(41px, 8.929vw, 135px);align-items:center;${PX};padding-top:clamp(19px, 4.233vw, 64px);padding-bottom:clamp(19px, 4.233vw, 64px);position:relative;flex-shrink:0;width:100%">
${img('194:12829')}
<div style="display:flex;flex-direction:column;gap:32px;align-items:flex-start;width:414px;max-width:100%;flex-shrink:0">${h2('Overview')}<div style="display:flex;flex-direction:column;gap:30px">${para('Anomaly turns microbes into micro-factories that “brew” ingredients such as protein and fibre. This process rebuilds ingredient supply chains to produce on-tap anywhere in the world.')}${para('As the sole designer, I covered everything the company showed to the outside world: the decks that pitched it to global companies, the brands it sells under, and the packaging and websites behind them.')}</div></div>
</div>
<div class="stk" style="display:flex;gap:clamp(41px, 8.929vw, 135px);align-items:center;${PX};padding-top:clamp(19px, 4.233vw, 64px);padding-bottom:clamp(19px, 4.233vw, 64px);position:relative;flex-shrink:0;width:100%">
<div style="display:flex;flex-direction:column;gap:32px;align-items:flex-start;width:414px;max-width:100%;flex-shrink:0">${h2('My Role')}<div style="display:flex;flex-direction:column;gap:24px">${[
    'Designed 60+ pitch decks for major global food, pet care and personal care companies, along with investor memos and product mockups',
    'Refreshed the company’s design language and built its two main brands, Pawsible (pets) and Pruv (people), with their sub-brands and a brand guidebook for each',
    'Created full brand, packaging, print and web experiences for their product formats'].map(role).join('')}</div></div>
${img('194:12859')}
</div>
</div>
${project('194:12861', 'Project 1', 'Pitch Design Language', 'Pitching to major multi-national companies as a disruptive ingredient supplier, Anomaly needed a design language to match its future-forward and scientific positioning.', '', full('194:12873') + pair('194:12880', '194:12882') + full('198:15261') + pair('198:15519', '198:15524'))}
${project('194:12884', 'Project 2', 'Pruv and Pawsible Brand Systems', 'Anomaly started as Pawsible, a B2C pet protein brand. After transitioning to a B2B supplier of ingredients for both pets and people, Pawsible® needed a more scientific and serious tone, and Pruv® was born as a sister brand for the human side.\n\nI set up the brand systems for both, along with design style guides for appropriate usage.', '', brand('Pawsible®', full('194:12896') + pair('194:12904', '194:12970') + pair('214:16285', '214:16397')) + brand('Pruv®', full('217:16535') + pair('222:16753', '222:16641') + pair('222:16827', '222:16829')))}
${project('194:12972', 'Project 3', 'Fair &amp; Square Packaging', '“Fair &amp; Square” brownies were a sample product format created using Anomaly’s proprietary protein and fibre ingredient. I created the brand and packaging design, along with an NFC tag enabled web experience for more information on the ingredient.', '', pair('194:12980', '194:12982') + pair('228:17429', '228:17427'))}
${project('194:12990', 'Project 4', 'Protein-Fibre Matrix Packaging', 'The Pruv® Protein-Fibre Matrix was a sample product format in its pure, ingredient form. I designed the packaging for these 1 kg powder pouches.', '', full('194:12997') + pair('194:13001', '194:13014'))}
${project('239:17745', 'Project 5', 'Oddity Skincare Packaging', 'Oddity was a scientific skincare brand trialed by Anomaly. I created the brand, packaging, and a web experience to learn more about the science behind the same.', '', pair('239:17770', '239:17768') + full('239:17752'), true)}
<div data-id="194:13072" style="background-color:#f6f6f6;display:flex;flex-direction:column;gap:clamp(14px, 3.175vw, 48px);align-items:flex-start;padding-bottom:clamp(40px, 6.614vw, 100px);${PX};position:relative;flex-shrink:0;width:100%;z-index:1">
<div aria-hidden="true" style="width:100%;height:1px;background:rgba(0,0,0,0.12)"></div>
<p style="word-break:break-word;${F};font-weight:600;line-height:normal;position:relative;flex-shrink:0;color:#8d8d8d;font-size:20px;white-space:nowrap">Also check out -</p>
<div class="stk" style="display:flex;gap:clamp(19px, 4.233vw, 64px);align-items:flex-start;position:relative;flex-shrink:0">
${[['Tohands Design System', 'Shipped', `${up}img/maidan/21-10565.webp`], ['Maidan', 'Academic', `${up}img/tohands/21-14744.webp`]].map(([t, s, src]) => `<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start;position:relative;flex-shrink:0">
<div class="lf" style="position:relative;flex-shrink:0;width:500px;max-width:100%;aspect-ratio:500 / 350"><img src="${src}" alt="" width="500" height="350" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%"></div>
<div class="nw" style="word-break:break-word;display:flex;gap:8px;align-items:flex-start;line-height:1.200;position:relative;flex-shrink:0;font-size:20px;color:#000;white-space:nowrap"><p style="${F};font-weight:600;opacity:0.8;position:relative;flex-shrink:0">${t}</p><p style="${F};font-weight:400;opacity:0.4;position:relative;flex-shrink:0">/ ${s}</p></div>
</div>`).join('\n')}
</div>
</div>
</div>
<style>.cry-pair{display:flex;gap:24px;width:100%}.cry-pair>.lf{flex:1 1 0;min-width:0;width:auto!important}
@media (max-width:700px){.cry-pair{flex-direction:column;gap:16px}.cry-pair>.lf{width:100%!important}}</style>`;
}

module.exports = { body, NODES };
