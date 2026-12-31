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
  .hb-t{font-size:34.43px!important;top:15.8px!important;letter-spacing:0}
  ${H}{gap:0!important}
  ${H} [data-id="21:5532"]{padding:16px!important;height:68px!important;box-sizing:border-box}
  ${H} [data-id="21:5532"]>a>.lf,${H} [data-id="21:5532"]>a img{width:61.5px!important;height:36px!important}
  ${H} [data-id="21:5538"]{gap:8px!important}
  /* archive + resume: same header as home */
  .rx-header.hd-home{padding:16px;height:68px;margin:0;box-sizing:border-box}
  .rx-header.hd-home img{width:61.5px;height:36px;display:block}
  .rx-header.hd-home .ar-ctas{gap:8px}
  /* resume sizing + spacing (Figma 297:9508) */
  .rx-page .rx-profile{gap:16px}
  .rx-page .rx-wrap{gap:24px;margin-top:24px}
  .rx-page .rx-me{width:56px;height:56px;border-radius:11.2px}
  .rx-page .rx-name{font-size:20px}
  .rx-page .rx-sec{border-top:1px solid rgba(0,0,0,.1);padding-top:23px}
  .rx-page .rx-sec:last-child{border-bottom:1px solid rgba(0,0,0,.1);padding-bottom:23px}
  .rx-page .rx-sub,.rx-page .rx-label{font-size:14px;line-height:20px}
  .rx-page .rx-txt{gap:4px}
  .rx-page .rx-title{column-gap:6px;font-size:14px;line-height:20px}
  .rx-page .rx-meta{column-gap:6px;font-size:12px;line-height:17px}
  /* dropdown lines up with the title text: 40px logo + 16px gap */
  .rx-page .rx-inner{padding-left:56px}
  .rx-page .rx-inner ul{font-size:14px;padding-left:16px}
  .rx-page .rx-photos{flex-wrap:nowrap}
  .rx-page .rx-photos img{flex:0 1 150px;min-width:0;height:auto;aspect-ratio:3/2}
  .rx-page .rx-logo{border-radius:10px}
  /* archive (Figma 277:14184), same treatment for every section */
  .ar-main .ar-title{margin:0 20px;padding:48px 0 11px;justify-content:flex-start;gap:12px;font-size:24px;line-height:34px;border-bottom:1px solid rgba(0,0,0,.1)}
  .ar-main .ar-ti{display:none}
  .tv-thumb .tv-play{animation:tv-pulse 2.4s ease-out 1s infinite}
  .ar-main .ar-sec{width:calc(100% - 40px)}
  .ar-main .ar-sh{gap:12px}
  .ar-main .ar-sh h2{font-size:20px;line-height:28px}
  .ar-main .ar-ic{zoom:.7}
  .ar-main .ti-boat{zoom:.75}
  .ar-main .ar-grid{row-gap:24px}
  .ar-main .ar-card{gap:10px}
  .ar-main .ar-cap{line-height:21px}
  .ar-main .ar-cap .t{opacity:.6}
  .ar-main .ar-cap .s{display:none}
  /* header buttons (Figma 257:12695). Phones keep :hover stuck after a tap, so no state may move or resize them:
     same box, same baseline, always. Resume shows its icon permanently and has no tap animation. */
  .btn-link.rsm,.git .git-btn{height:36px;border-radius:12px;font-size:14px;line-height:20px;margin:0;vertical-align:top}
  .git{height:36px;vertical-align:top}
  .git .git-btn{padding:0 16px}
  .btn-link.rsm,.btn-link.rsm:hover,.btn-link.rsm:focus-visible,.btn-link.rsm:active{padding:0 14.5px;border:1.5px solid #d0d0d0;background:#fff;transform:none;box-shadow:none;transition:none}
  .git .git-btn:hover,.git .git-btn:active,.git.open .git-btn{transform:none;box-shadow:none}
  .git:not(.open) .git-btn:hover{background:#313131}
  .rsm .rsm-ic,.rsm:hover .rsm-ic,.rsm:focus-visible .rsm-ic{width:16px;height:16px;margin-right:6px;transition:none}
  .rsm .rsm-ic svg,.rsm:hover .rsm-ic svg,.rsm:focus-visible .rsm-ic svg{width:16px;height:16px;opacity:1;transform:none;transition:none}
  .rsm .rsm-t,.rsm:hover .rsm-t,.rsm:focus-visible .rsm-t{font-weight:400;transition:none}
  .rsm .rsm-t::after{content:none}
  ${H} .home-sec{margin-top:98px!important}
  ${H} #interaction-design,${H} .home-sec{padding-left:20px!important;padding-right:20px!important;gap:32px!important}
  ${H} #interaction-design>div:nth-child(2),${H} .home-sec>div:nth-child(2){width:100%!important;max-width:300px!important;gap:32px!important}
  ${H} .stk{gap:32px!important}
  /* cards + See More (Figma 257:13323), same for every section */
  ${H} .card-link>div{gap:12px!important}
  ${H} .card-link .lf{border-radius:24px}
  ${H} .card-link .row{gap:6px!important;font-size:16px!important;line-height:24px!important}
  ${H} #interaction-design .stk:last-child>:first-child{order:2}
  ${H} .see-more{height:36px;box-sizing:border-box;padding:0 16px;gap:6px;border-radius:12px;font-size:14px;line-height:20px}
  ${H} .see-more svg{width:12px;height:12px}
  ${H} .see-more:hover{transform:none;box-shadow:none;background:#313131}
  ${H} .see-more:hover svg{transform:none}
  ${H} .see-more:active{background:#000}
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
  ${H} #about::before{content:'';flex:1 1 0}
  ${H} #about::after{content:'';flex:2 1 0}
  ${H} .scroll-cue{position:absolute!important;left:calc(50% - 12px)!important;top:calc(var(--mh) - var(--cue-b) - 24px)!important}
}
@media (max-width:700px) and (prefers-reduced-motion:reduce){.dock,.dock.dk-hide{transition:none}}
`;
module.exports = { css };
