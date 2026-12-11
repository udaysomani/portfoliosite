// CRY case study (Figma 160:20448), hand-assembled: live text + flat "asset" images rendered from Figma.
const fs = require('fs');
const F = "font-family:'Nacelle', system-ui, -apple-system, 'Segoe UI', sans-serif";
const PX = 'padding-right:clamp(20px, 12.103vw, 183px);padding-left:clamp(20px, 12.103vw, 183px)';
const A = JSON.parse(fs.readFileSync(__dirname + '/site_extra/img/cry/meta.json', 'utf8'));
const ARROW = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M5.333 15 4.167 13.833 12.167 5.833H5V4.167h10v10h-1.667V7z" fill="#fff"/></svg>';

// names the shared case-study code looks for (sticky nav + pill -> section mapping)
const NODES = {
  '160:20452': { name: 'nav section' },
  '160:20483': { name: 'Section 1 - Overview' },
  '161:25730': { name: 'Section 2 - Pass the Positives' },
  '166:25812': { name: 'Section 3 - Gamechanger Girls' },
  '168:26390': { name: 'Section 4 - Library on Wheels' },
  '168:26030': { name: 'Section 5 - Jaipur Literature Fest' },
  '171:26465': { name: 'Section 6 - COVID Social Awareness' },
};

function body(up) {
  const I = `${up}img/cry/`;
  const img = (id, extra = '') => { const a = A[id]; return `<div class="lf asset" data-asset="${id}" style="position:relative;flex-shrink:0;width:${a.rw}px;max-width:100%;aspect-ratio:${a.rw} / ${a.rh};${extra}"><img src="${I}${a.file}" alt="" width="${Math.round(a.rw)}" height="${Math.round(a.rh)}" loading="lazy" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none"></div>`; };
  const full = id => img(id, 'width:100%');
  const pair = (a, b) => `<div class="cry-pair">${img(a)}${img(b)}</div>`;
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
<p style="${F};font-weight:300;font-size:18px;line-height:1.55;color:#000;opacity:0.8;margin:0">${desc}</p>
</div>${ctaHtml || ''}
</div>
<div style="display:flex;flex-direction:column;gap:24px;align-items:flex-start;width:100%">${assets}</div>
</div>`;

  return `<div data-id="160:20451" style="display:flex;flex-direction:column;isolation:isolate;align-items:center;position:relative;width:100%;height:100%">
<div data-id="160:20452" style="display:flex;align-items:center;justify-content:space-between;overflow:clip;padding-right:clamp(20px, 7.143vw, 108px);padding-left:clamp(20px, 7.143vw, 108px);padding-top:clamp(16px, 2.116vw, 32px);padding-bottom:clamp(16px, 2.116vw, 32px);flex-shrink:0;position:sticky;top:0;width:100%;z-index:10">
<div style="background-color:#313131;filter:drop-shadow(0px 4px 2px rgba(0,0,0,0.1));display:flex;align-items:center;justify-content:center;padding:8px;position:relative;border-radius:12px;flex-shrink:0;width:54px;height:54px"><div class="lf" style="position:relative;flex-shrink:0;width:24px;max-width:100%;aspect-ratio:24 / 24"><img src="${up}img/maidan/21-5957.webp" alt="" width="24" height="24" style="position:absolute;left:0;top:0;width:100%;height:100%"></div></div>
<div style="background-color:#313131;filter:drop-shadow(0px 4px 2px rgba(0,0,0,0.1));display:flex;gap:12px;align-items:center;padding:8px;position:relative;border-radius:16px;flex-shrink:0">${pill('Overview', true)}${['1', '2', '3', '4', '5'].map(t => pill(t)).join('')}</div>
<div style="display:flex;align-items:center;justify-content:center;padding:8px;position:relative;border-radius:12px;flex-shrink:0;width:54px;height:54px"></div>
</div>
<div style="display:flex;align-items:flex-start;overflow:clip;padding-right:clamp(20px, 7.143vw, 108px);padding-left:clamp(20px, 7.143vw, 108px);padding-top:24px;padding-bottom:24px;position:relative;flex-shrink:0;width:100%;z-index:9">
<div class="fh" style="border-width:4px;border-color:#313131;border-style:solid;background-color:#ededed;display:flex;flex:1 0 0;flex-direction:column;height:180px;align-items:flex-start;min-width:1px;overflow:clip;padding-right:clamp(20px, 3.175vw, 48px);padding-left:clamp(20px, 3.175vw, 48px);padding-top:24px;padding-bottom:24px;position:relative;border-radius:2px">
<div style="display:flex;flex:1 0 0;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:12px;min-height:1px;position:relative;width:686px;max-width:100%">
<div style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;position:relative;flex-shrink:0"><p style="word-break:break-word;${F};font-weight:600;line-height:normal;position:relative;flex-shrink:0;font-size:clamp(22px, 2.381vw, 36px);color:#000;white-space:nowrap">Work @ CRY</p></div>
<div class="row" style="display:flex;gap:clamp(12px, 2.646vw, 40px);align-items:center;position:relative;flex-shrink:0;width:100%">${meta('Timeline', '2021–2025')}${vline}${meta('Project Type', 'Internship / Freelance')}${vline}${meta('Roles', 'Visual Design, Illustration')}</div>
</div>
</div>
</div>
<div data-id="160:20483" style="display:flex;flex-direction:column;align-items:flex-start;position:relative;flex-shrink:0;width:100%;z-index:8">
<div class="stk" style="display:flex;gap:clamp(41px, 8.929vw, 135px);align-items:center;${PX};padding-top:clamp(19px, 4.233vw, 64px);padding-bottom:clamp(19px, 4.233vw, 64px);position:relative;flex-shrink:0;width:100%">
${img('160:20485')}
<div style="display:flex;flex-direction:column;gap:32px;align-items:flex-start;width:414px;max-width:100%;flex-shrink:0">${h2('Overview')}<div style="display:flex;flex-direction:column;gap:30px">${para('Child Rights and You (CRY) is an Indian NGO that works with project partners at the grassroots level to create sustainable change for India’s children.')}${para('Over four years, I\'ve worked with them on a range of projects, starting as a visual communication intern and going on to lead larger freelance projects.')}</div></div>
</div>
<div class="stk" style="display:flex;gap:clamp(41px, 8.929vw, 135px);align-items:center;${PX};padding-top:clamp(19px, 4.233vw, 64px);padding-bottom:clamp(19px, 4.233vw, 64px);position:relative;flex-shrink:0;width:100%">
<div style="display:flex;flex-direction:column;gap:32px;align-items:flex-start;width:414px;max-width:100%;flex-shrink:0">${h2('My Role')}<div style="display:flex;flex-direction:column;gap:24px">${[
    'Created collaterals such as standees, banners, and bookmarks for CRY’s stall at the Jaipur Literature Fest 2025, attended by 400K+ visitors',
    'Illustrated “Gamechanger Girls”, graphic novel available to 110K+ readers online.',
    'Created a deck of 48 interactive cards used in psychological testing for children.',
    '6-month design internship in 2021, creating collaterals for CRY’s vaccination program, and a decal for a library-on-wheels.'].map(role).join('')}</div></div>
${img('160:20768')}
</div>
</div>
${project('161:25730', 'Project 1', 'Pass the Positives', 'This set of interactive flashcards contains 4 decks of cards used in a series of psychosocial modules to create mental health awareness in children and assess their wellbeing.', cta('View full project on Behance', 'https://www.behance.net/gallery/178850373/Pass-the-Positives-Flashcards-for-CRY'), full('161:25736') + pair('166:25784', '166:25791'))}
${project('166:25812', 'Project 2', 'Gamechanger Girls', 'Illustrated and typeset a graphic novel on the lives of Gatika, Bavishya, Ponnila, Devika, and Garima — five brave girls who defied the odds and turned their dreams into reality.', cta('Read the book', 'https://www.cry.org/stories-of-children/'), full('166:25824') + pair('166:25831', '166:25833'))}
${project('168:26390', 'Project 3', 'Library on Wheels', 'General Electric and CRY partnered up to create a “library on wheels” van containing books that would travel across towns in India. I was asked to create a fitting illustration for the same.', '', full('168:26397') + full('171:26459') + pair('168:26401', '168:26414'))}
${project('168:26030', 'Project 4', 'Jaipur Literature Fest', 'Created brand collaterals such as standees, banners, and bookmarks for CRY’s stall at the Jaipur Literature Fest 2025, attended by 400K+ visitors.', '', full('168:26042') + pair('168:26050', '168:26116'))}
${project('171:26465', 'Project 5', 'COVID Social Awareness', 'As a part of my internship during the COVID lockdown in 2020, I was tasked with creating multiple comics that were shared through CRY’s social media.', '', full('171:26472') + pair('171:26476', '171:26478'), true)}
<div data-id="160:25105" style="background-color:#f6f6f6;display:flex;flex-direction:column;gap:clamp(14px, 3.175vw, 48px);align-items:flex-start;padding-bottom:clamp(40px, 6.614vw, 100px);${PX};position:relative;flex-shrink:0;width:100%;z-index:1">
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
