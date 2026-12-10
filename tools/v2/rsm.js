// Resume button: outlined at rest; on hover it lifts with a shadow (like Get in Touch), turns semibold and a document icon pops in (Figma 124:15661).
const ICON = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><mask id="rsmM" fill="#fff"><path d="M1.5 7C1.5 3.13401 4.63401 0 8.5 0H15.75L22.5 7V17C22.5 20.866 19.366 24 15.5 24H8.5C4.63401 24 1.5 20.866 1.5 17V7Z"/></mask><path d="M22.5 7V17C22.5 20.866 19.366 24 15.5 24H8.5C4.63401 24 1.5 20.866 1.5 17V7C1.5 3.13401 4.63401 0 8.5 0H15.75L22.5 7Z" stroke-width="6" stroke="#313131" mask="url(#rsmM)"/><rect x="7.5" y="10.5" width="9" height="3" rx="1.5" fill="#313131"/><rect x="7.5" y="15" width="9" height="3" rx="1.5" fill="#313131"/><path d="M13.5 0L17.75 4.25L22.5 9H17.5C15.2909 9 13.5 7.20914 13.5 5V0Z" fill="#313131"/></svg>';
const resumeBtn = href => `<a class="btn-link rsm" href="${href}"><span class="rsm-ic">${ICON}</span><span class="rsm-t" data-t="Resume">Resume</span></a>`;
const rsmCss = `
.rsm{display:inline-flex;align-items:center;box-sizing:border-box;height:48px;padding:0 24px;border:2px solid #d0d0d0;border-radius:16px;background:#f6f6f6;box-shadow:0 0 0 rgba(0,0,0,0);text-decoration:none;color:#000;font-family:'Nacelle',system-ui,-apple-system,'Segoe UI',sans-serif;font-size:18px;line-height:24px;white-space:nowrap;flex-shrink:0;
  transition:transform .2s cubic-bezier(.3,.7,.4,1),box-shadow .2s ease,background-color .2s ease,padding .35s cubic-bezier(.2,.8,.2,1)}
.btn-link.rsm:hover{opacity:1}
.rsm-ic{display:inline-flex;width:0;margin-right:0;overflow:hidden;flex-shrink:0;transition:width .35s cubic-bezier(.2,.8,.2,1),margin-right .35s cubic-bezier(.2,.8,.2,1)}
.rsm-ic svg{flex-shrink:0;opacity:0;transform:translateX(-8px) scale(.5) rotate(-18deg);transition:opacity .2s ease,transform .45s cubic-bezier(.34,1.56,.64,1)}
/* reserve the semibold width so the label doesn't jitter when the weight changes */
.rsm-t{display:inline-grid}
.rsm-t::after{content:attr(data-t);font-weight:600;visibility:hidden;height:0;overflow:hidden}
.rsm-t{font-weight:400;transition:font-weight 0s .08s}
.rsm:hover,.rsm:focus-visible{padding-left:16px;background:#fff;transform:translateY(-2px);box-shadow:0 4px 4px rgba(0,0,0,.07)}
.rsm:hover .rsm-ic,.rsm:focus-visible .rsm-ic{width:24px;margin-right:16px}
.rsm:hover .rsm-ic svg,.rsm:focus-visible .rsm-ic svg{opacity:1;transform:none;transition-delay:.06s}
.rsm:hover .rsm-t,.rsm:focus-visible .rsm-t{font-weight:600}
.rsm:active{transform:translateY(0) scale(.97);box-shadow:0 1px 2px rgba(0,0,0,.07);transition-duration:.08s,.08s,.2s,.35s}
.rsm:focus-visible{outline:2px solid #ff5e00;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.rsm,.rsm-ic,.rsm-ic svg{transition:none!important}}
@media (max-width:520px){.rsm{height:44px;padding:0 16px;font-size:16px;border-radius:14px}.rsm:hover,.rsm:focus-visible{padding-left:12px}.rsm:hover .rsm-ic,.rsm:focus-visible .rsm-ic{width:20px;margin-right:10px}.rsm-ic svg{width:20px;height:20px}}
`;
module.exports = { resumeBtn, rsmCss };
