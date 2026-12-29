// Phone-only homepage styles (Figma 257:12688 "Home - Mobile"). Nothing here applies above 700px.
// First screen = the visible viewport (svh, so browser bars opening/closing never moves things):
// header, hero, nav bar, then the scroll arrow near the bottom. Projects start right below it.
const H = '#work[data-id="21:5529"]';
const css = `
.hb-m{display:none}
.hb-x{font-style:normal}
@media (max-width:700px){
  /* nav slides down and fades out: browser bars collapsing make the screen taller, so sliding alone can leave it peeking */
  .dock{transition:transform .45s cubic-bezier(.34,1.56,.64,1),opacity .2s ease,visibility 0s}
  .dock.dk-hide{opacity:0;visibility:hidden;transition:transform .35s cubic-bezier(.55,0,.75,.3),opacity .28s ease .04s,visibility 0s .36s}
  .dock.dk-hide .dk-bar{pointer-events:none}
  .hb-s{display:none}
  .hb-m{display:block;position:absolute;overflow:visible;left:17.17px;top:2.1px;filter:drop-shadow(0 3.6px 1.8px rgba(0,0,0,.15))}
  .hb-m path{fill:#fbfbfb;stroke:#313131;stroke-width:4.633;paint-order:stroke;stroke-linejoin:round}
  .hb-t{font-size:34.43px!important;top:19px!important;letter-spacing:0}
  ${H}{gap:0!important}
  ${H} [data-id="21:5532"]{padding:16px!important;height:68px!important;box-sizing:border-box}
  ${H} [data-id="21:5532"]>a>.lf,${H} [data-id="21:5532"]>a img{width:55px!important;height:32px!important}
  ${H} [data-id="21:5538"]{gap:8px!important}
  ${H} .rsm,${H} .git-btn{height:36px;padding:0 14px;border-radius:10px;font-size:14px;line-height:20px}
  ${H} .rsm:hover,${H} .rsm:focus-visible{padding-left:10px}
  ${H} .home-sec{margin-top:98px!important}
  ${H} #interaction-design,${H} .home-sec{padding-left:20px!important;padding-right:20px!important;gap:24px!important}
  ${H} #interaction-design>div:nth-child(2),${H} .home-sec>div:nth-child(2){width:100%!important;max-width:350px!important;gap:32px!important}
  ${H} .stk{gap:32px!important}
  ${H} .card-link>div{gap:12px!important}
  ${H} .ti-row{gap:12px!important}
  ${H} .ti-row p,${H} .ti-row h2{font-size:20px!important;white-space:nowrap!important}
  ${H} .ti-ic{zoom:.7}
}
@media (max-width:700px) and (min-height:480px){
  :root{--mh:100vh;--cue-b:clamp(16px,calc(90px - (917px - var(--mh)) * .35),90px);--cue-g:clamp(16px,calc(43px - (917px - var(--mh)) * .1),43px);--nav-top:calc(var(--mh) - var(--cue-b) - 24px - var(--cue-g) - 56px)}
  @supports (height:100svh){:root{--mh:100svh}}
  .dock{top:var(--nav-top)}
  ${H} [data-id="21:5530"]{height:var(--mh)!important}
  ${H} #about{height:calc(var(--nav-top) - 68px)!important;padding:0!important;overflow:visible!important}
  ${H} #about::before{content:'';flex:2 1 0}
  ${H} #about::after{content:'';flex:3 1 0}
  ${H} .scroll-cue{position:absolute!important;left:calc(50% - 12px)!important;top:calc(var(--mh) - var(--cue-b) - 24px)!important}
}
@media (max-width:700px) and (prefers-reduced-motion:reduce){.dock,.dock.dk-hide{transition:none}}
`;
module.exports = { css };
