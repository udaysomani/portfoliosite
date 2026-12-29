// Resume page: layout from Figma 21:5772, expandable bodies from the PDF resume (45:10361).
const b = s => `<strong>${s}</strong>`;

const DATA = {
  education: [
    { logo: 'iitb', logoStyle: 'plain', title: 'IDC School of Design, IIT Bombay', role: 'Bachelor of Design', meta: ['2021 – 2025', 'CPI 8.97'] },
  ],
  experience: [
    { logo: 'anomaly', title: 'Anomaly Bio', role: 'Design Generalist', meta: ['Mar 2026 - Present'], body: [
      `Designed ${b('60+ pitch decks')} for major global food, pet care and personal care companies, along with ${b('investor memos')} and ${b('product spec sheets')}.`,
      `Refreshed the company’s ${b('design language')} and built its two main brands, ${b('Pawsible')} (pets) and ${b('Pruv')} (people), with their sub-brands and a ${b('brand guidebook')} for each.`,
      `Created full ${b('brand, packaging, print and web')} experiences for products, including the “Fair and Square” protein brownie, the “Pruv Protein-Fibre Matrix” powder pouch, and the skincare brand “Oddity”.`,
    ] },
    { logo: 'winzo', title: 'WinZO Games', role: 'UX/UI Designer', meta: ['Jun 2025 – Mar 2026'], body: [
      `Designed for ${b('250M+ users')}, leading cross-functional collaboration with Product, Engineering (iOS/Android), Motion, and Brand teams from discovery to launch.`,
      `${b('Owned')} product design for ${b('ZO Social')}, a social gaming feature enabling real-time ${b('voice chat')} with other gamers and ${b('text chat')} with ${b('AI companions')}.`,
      `${b('Owned')} product design for ${b('ZO Astro')}, a consumer ${b('digital astrology')} product enabling instant astrologer ${b('consultations')} and automated birth reports.`,
      `Redesigned the ${b('WinZO Superstars')} influencer ${b('dashboard')}, improving referral tracking, performance analytics, and asset management for creators.`,
      `Built a ${b('scalable design system')} post-RMG ban, standardizing UI across ${b('6 new verticals')} of gaming, social, astrology, micro-dramas, investments, and digital gold.`,
    ] },
    { logo: '3minds', title: '3 Minds', role: 'UX/UI Design Intern', meta: ['May – Jul 2024'], body: [
      `Executed web design projects for 7+ clients including ${b('Speedo, Momentum, and DishTV')}, collaborating directly with clients and multidisciplinary teams.`,
      `Created a scalable icon system of ${b('120+ icons for Speedo')}, deployed across ${b('all active product verticals')}, leading to ${b('+30% higher engagement')} on their website.`,
      `Designed a refreshed ${b('UI system')} for ${b('Lightbeam.AI')}, paired with a ${b('generative AI illustration prompt system')} to enable faster content generation and consistency.`,
    ] },
    { logo: 'cry', title: 'Child Rights and You (CRY)', role: 'Design Consultant / Intern', meta: ['2021 - 2025'], body: [
      `Created brand collaterals such as standees, banners, and bookmarks for CRY’s stall at the Jaipur Literature Fest 2025, attended by ${b('400K+ visitors')}.`,
      `Illustrated “Gamechanger Girls”, a graphic novel available to ${b('110K+ readers')} online.`,
      `Created a deck of ${b('48 interactive cards')} used in ${b('psychological testing')} for children.`,
      `${b('6-month design internship')} in 2021, creating collaterals for CRY’s vaccination program, and a decal for a library-van commissioned by ${b('General Electric (GE)')}.`,
    ] },
  ],
  cocurricular: [
    { logo: 'dip', title: 'Design of Interactive Products, ePGD IITB', role: 'Teaching Assistant', meta: ['Jun 2024'], body: [
      `Mentored ${b('12 professional designers')} enrolled in Prof. Anirudha Joshi’s course on user research methods for HCI.`,
      `Facilitated ${b('contextual enquiry')}, interpretation of ${b('qualitative data')}, ${b('affinity mapping')}, ${b('prototyping')}, ${b('design testing, and evaluation')}.`,
    ] },
    { logo: 'insight', photos: [['insight-1', 'Insight design team, IIT Bombay']], title: 'Insight, IIT Bombay', role: 'Design Manager', meta: ['2022 – 2024'], body: [
      `Led a ${b('5-member design team')} for social media and newsletter design for Insight’s print and web articles, for a readership of ${b('10K+')} in print and ${b('400K+')} online.`,
    ] },
    { logo: 'moodi', photos: [['moodi-1', 'Mood Indigo team in front of a mural'], ['moodi-2', 'Mood Indigo team on scaffolding in front of a mural']], title: 'Mood Indigo', role: 'Coordinator', meta: ['2022 - 2024'], body: [
      `Designed the logo unit, schematic map, and identity for Asia’s largest college cultural fest, with ${b('100K+ visitors')} and ${b('140K+ viewers online')}.`,
    ] },
  ],
  achievements: [
    { logo: 'iitb', logoStyle: 'plain', title: 'All India Rank 9', role: 'UCEED 2021', meta: ['Among 15,000+ applicants'] },
    { logo: 'iitb', logoStyle: 'plain', title: 'Institute Academic Prize', role: 'IIT Bombay', meta: ['For academic performance in 2023–24'] },
    { logo: 'idc', logoStyle: 'plain', title: 'Department Rank 2', role: 'B.Des 2025', meta: ['IDC School of Design, IIT Bombay'] },
  ],
};

const PLUS = `<svg class="rx-plus" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 4v16M4 12h16" stroke="#8d8d8d" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>`;

let uid = 0;
function entry(e, up) {
  const logoCls = e.logoStyle === 'plain' ? 'rx-logo plain' : 'rx-logo';
  const head = `<span class="${logoCls}"><img src="${up}img/resume/${e.logo}.webp" alt="" width="48" height="48"></span>
<span class="rx-txt"><span class="rx-title"><span class="rx-org">${e.title}</span><span class="rx-sep">|</span><span class="rx-role">${e.role}</span></span>
<span class="rx-meta">${e.meta.map(m => `<span>${m}</span>`).join('<span class="rx-sep">|</span>')}</span></span>`;
  if (!e.body) return `<div class="rx-entry">${head}</div>`;
  const id = 'rx-b' + (++uid);
  return `<div class="rx-entry rx-exp">
<button class="rx-head" type="button" aria-expanded="false" aria-controls="${id}">${head}${PLUS}</button>
<div class="rx-body" id="${id}" role="region" aria-hidden="true"><div class="rx-inner"><ul>${e.body.map(li => `<li>${li}</li>`).join('')}</ul>${e.photos ? `<div class="rx-photos">${e.photos.map(([f, alt]) => `<img src="${up}img/resume-${f}.webp" alt="${alt}" width="150" height="100" loading="lazy" decoding="async">`).join('')}</div>` : ''}</div></div>
</div>`;
}

function section(label, items, up) {
  return `<section class="rx-sec"><h2 class="rx-label">${label}</h2><div class="rx-list">${items.map(e => entry(e, up)).join('')}</div></section>`;
}

function resumeBody(up, CONF) {
  return `<header class="rx-header hd-home">
<a href="${up}" aria-label="Home" class="rx-home"><img src="${up}img/logo-header.svg" alt="uday somani" width="82" height="48"></a>
${require('./contact.js').contactHtml(CONF.email, require('./footer.js').ICONS)}
</header>
<div class="rx-wrap">
<div class="rx-profile"><img class="rx-me" src="${up}img/resume/me.webp" alt="Uday Somani" width="64" height="64">
<div><h1 class="rx-name">Uday Somani</h1><p class="rx-sub">Interaction and Visual Designer</p></div></div>
${section('Education', DATA.education, up)}
${section('Experience', DATA.experience, up)}
${section('Co-curricular', DATA.cocurricular, up)}
${section('Achievements', DATA.achievements, up)}
</div>`;
}

const resumeCss = `
.rx-page{font-family:'Nacelle',system-ui,sans-serif;color:#000;padding-bottom:200px}
.rx-header{display:flex;align-items:center;justify-content:space-between;padding:36px 48px 16px}
.rx-home img{display:block;width:82px;height:48px}
.rx-cta{background:#313131;color:#fff;text-decoration:none;font-size:18px;line-height:24px;padding:12px 24px;border-radius:16px;transition:background-color .2s}
.rx-cta:hover{background:#000}
.rx-wrap{width:1000px;max-width:calc(100% - 48px);margin:48px auto 0;display:flex;flex-direction:column;gap:96px}
.rx-profile{display:flex;align-items:center;gap:24px}
.rx-me{width:64px;height:64px;border-radius:12.8px;display:block}
.rx-name{margin:0;font-weight:600;font-size:24px;line-height:1.4;opacity:.8}
.rx-sub{margin:2px 0 0;font-size:18px;line-height:1.4;color:#8d8d8d}
.rx-sec{display:flex;align-items:flex-start}
.rx-label{flex:0 0 200px;margin:0;font-weight:400;font-size:18px;line-height:1.4;color:#8d8d8d}
.rx-list{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:40px}
.rx-entry{display:flex;gap:24px;align-items:flex-start}
.rx-exp{display:block}
.rx-head{all:unset;box-sizing:border-box;display:flex;gap:24px;align-items:flex-start;width:100%;cursor:pointer;border-radius:12px;-webkit-tap-highlight-color:transparent}
.rx-head:focus-visible{outline:2px solid #ff5e00;outline-offset:6px}
.rx-logo{flex:0 0 48px;width:48px;height:48px;border-radius:12px;overflow:hidden;box-shadow:0 2px 4px rgba(0,0,0,.15);display:block}
.rx-logo.plain{box-shadow:none}
.rx-logo img{display:block;width:48px;height:48px}
.rx-txt{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:6px}
.rx-title{display:flex;flex-wrap:wrap;align-items:center;gap:0 8px;font-size:18px;line-height:1.4}
.rx-org{font-weight:600;opacity:.8}
.rx-role{opacity:.8}
.rx-sep{color:#8d8d8d}
.rx-meta{display:flex;flex-wrap:wrap;gap:0 10px;font-size:16px;line-height:1.4;color:#8d8d8d}
.rx-plus{flex:0 0 24px;transition:transform .35s cubic-bezier(.4,0,.2,1)}
.rx-head:hover .rx-org{opacity:1}
.rx-head:hover .rx-plus path{stroke:#313131}
.rx-exp.open .rx-plus{transform:rotate(135deg)}
.rx-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s cubic-bezier(.4,0,.2,1)}
.rx-exp.open .rx-body{grid-template-rows:1fr}
.rx-inner{overflow:hidden;min-height:0;padding-left:72px;padding-right:48px}
.rx-photos{display:flex;flex-wrap:wrap;gap:12px;padding:12px 0 4px;opacity:0;transform:translateY(-6px);transition:opacity .25s ease,transform .35s cubic-bezier(.4,0,.2,1)}
.rx-exp.open .rx-photos{opacity:1;transform:none;transition-delay:.08s}
.rx-photos img{display:block;width:150px;height:100px;border-radius:16px;object-fit:cover;background:#e8e8e8}
.rx-inner ul{margin:0;padding:16px 0 4px 20px;font-size:16px;line-height:1.5;color:#515151;opacity:0;transform:translateY(-6px);transition:opacity .25s ease,transform .35s cubic-bezier(.4,0,.2,1)}
.rx-exp.open .rx-inner ul{opacity:1;transform:none;transition-delay:.08s}
.rx-inner li{margin:0 0 8px}
.rx-inner li::marker{color:#8d8d8d}
.rx-inner strong{font-weight:600;color:#313131}
@media (max-width:760px){
  .rx-header{padding:24px 20px 8px}
  .rx-cta{font-size:16px;padding:10px 18px;border-radius:14px}
  .rx-wrap{max-width:calc(100% - 40px);gap:56px;margin-top:32px}
  .rx-sec{flex-direction:column;gap:20px}
  .rx-label{flex:none}
  .rx-entry,.rx-head{gap:16px}
  .rx-list{gap:28px;width:100%}
  .rx-logo,.rx-logo img{width:40px;height:40px;flex-basis:40px}
  .rx-title{font-size:16px}
  .rx-meta{font-size:14px}
  .rx-inner{padding-left:0;padding-right:0}
  .rx-inner ul{font-size:15px}
}
@media (prefers-reduced-motion:reduce){.rx-plus,.rx-body,.rx-inner ul,.rx-photos{transition:none}}
`;

const resumeJs = `(function(){
document.querySelectorAll('.rx-exp').forEach(function(ex){
  var btn=ex.querySelector('.rx-head'),body=ex.querySelector('.rx-body');
  btn.addEventListener('click',function(){var open=!ex.classList.contains('open');ex.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);body.setAttribute('aria-hidden',!open);});
});
})();`;

module.exports = { resumeBody, resumeCss, resumeJs };
