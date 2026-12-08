// Always-playing muted phone videos in a square frame (InstiJunta "Core flows", Figma 21:20056).
// Hovering the frame reveals pause/play and restart buttons.
const PAUSE = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2" fill="#fff"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="#fff"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="#fff"/></svg>';
const RESTART = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M6.7 2.9v3.8h3.8"/></svg>';

// frame: square with baked background; v: video centred at 214x450 in a 500 square
function loopFrame({ bg, src, poster, dx = 0, dy = 0, label }) {
  return `<div class="lv" style="--bg:url(${bg})">
<video class="lv-v" style="left:calc(50% + ${dx / 5}%);top:calc(50% + ${dy / 5}%)" src="${src}"${poster ? ` poster="${poster}"` : ''} muted loop playsinline autoplay preload="metadata" aria-label="${label}"></video>
<div class="lv-ctl"><button type="button" class="lv-b lv-pp" aria-label="Pause video">${PAUSE}</button><button type="button" class="lv-b lv-rs" aria-label="Restart video">${RESTART}</button></div>
</div>`;
}

const loopCss = `
.lv{position:relative;flex-shrink:0;width:500px;max-width:100%;aspect-ratio:1;border-radius:21.978px;overflow:hidden;background:var(--bg) center/cover no-repeat;container-type:inline-size}
.lv-v{position:absolute;width:42.8%;height:90%;transform:translate(-50%,-50%);object-fit:cover;border-radius:4cqw;background:transparent;display:block}
.lv-ctl{position:absolute;top:16px;right:16px;display:flex;gap:10px;opacity:0;transform:translateY(-6px);transition:opacity .2s ease,transform .2s ease;pointer-events:none}
.lv:hover .lv-ctl,.lv:has(:focus-visible) .lv-ctl{opacity:1;transform:none;pointer-events:auto}
.lv-b{width:48px;height:48px;border:0;border-radius:50%;padding:0;display:grid;place-items:center;cursor:pointer;background:rgba(40,36,32,.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:transform .15s ease,background .15s ease}
.lv-b:hover{background:rgba(40,36,32,.78);transform:scale(1.06)}
.lv-b:active{transform:scale(.94)}
.lv-b:focus-visible{outline:2px solid #fff;outline-offset:2px}
.lv-b svg{width:22px;height:22px}
@media (hover:none){.lv-ctl{opacity:1;transform:none;pointer-events:auto}}
`;

const loopJs = `(function(){
var P='${PAUSE.replace(/'/g, "\\'")}',L='${PLAY.replace(/'/g, "\\'")}';
document.querySelectorAll('.lv').forEach(function(f){
  var v=f.querySelector('video'),pp=f.querySelector('.lv-pp'),rs=f.querySelector('.lv-rs'),userPaused=false,visible=false;
  function sync(){var paused=v.paused;pp.innerHTML=paused?L:P;pp.setAttribute('aria-label',paused?'Play video':'Pause video');}
  function go(){var p=v.play();if(p&&p.catch)p.catch(function(){});}
  v.muted=true;
  v.addEventListener('play',sync);v.addEventListener('pause',sync);
  pp.addEventListener('click',function(e){e.stopPropagation();if(v.paused){userPaused=false;go();}else{userPaused=true;v.pause();}});
  rs.addEventListener('click',function(e){e.stopPropagation();v.currentTime=0;userPaused=false;go();});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){visible=en.isIntersecting;if(visible){if(!userPaused)go();}else if(!v.paused){v.pause();}});},{rootMargin:'200px'}).observe(f);}else go();
  sync();
});
})();
`;

module.exports = { loopFrame, loopCss, loopJs };
