// Maidan tutorial card (Figma 21:8975) + in-page YouTube player.
const VID = 'ifuXhdOkEh4';
// const ARROW = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 18L5 16.6L14.6 7H6V5H18V17H16V8.4L6.4 18Z" fill="#fff"/></svg>`;

function tutorialCardInner(up) {
  const href = `https://www.youtube.com/watch?v=${VID}`;
  return `<div class="tv-card">
<div class="tv-txt"><p class="tv-h">Tutorial Video</p><p class="tv-p">A clear explainer of the conceptual model of the app, how it works, and how to set it up.</p></div>
<a class="tv-thumb" href="${href}" data-yt="${VID}" target="_blank" rel="noopener" aria-label="Play the Maidan tutorial video"><img src="${up}img/maidan-tutorial.webp" alt="Maidan — instructional video" width="550" height="305" loading="lazy" decoding="async"><span class="tv-play" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24"><path d="M8 5.6v12.8a1 1 0 0 0 1.52.85l10.24-6.4a1 1 0 0 0 0-1.7L9.52 4.75A1 1 0 0 0 8 5.6Z" fill="#fff"/></svg><span class="tv-pl">Play</span></span></a>
</div>`;
}

const videoCss = `
.tv-card{box-sizing:border-box;width:100%;height:100%;min-height:500px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;gap:32px;padding:36px}
.tv-txt{width:362px;max-width:100%;display:flex;flex-direction:column;gap:24px;color:#000}
.tv-h{margin:0;font-family:'Nacelle',system-ui,sans-serif;font-weight:600;font-size:24px;line-height:1;text-box-trim:trim-both;text-box-edge:cap alphabetic}
.tv-p{margin:0;font-family:'Nacelle',system-ui,sans-serif;font-weight:300;font-size:18px;line-height:1.5;letter-spacing:.01em;opacity:.8;text-box-trim:trim-both;text-box-edge:cap alphabetic}
.tv-thumb{position:relative;display:block;width:100%;aspect-ratio:550/305;border-radius:20.333px;overflow:hidden;background:#f0eee5;cursor:pointer;flex-shrink:0}
.tv-thumb img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.7,.3,1)}
.tv-thumb:hover img{transform:scale(1.03)}
.tv-play{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:12px 22px 12px 18px;border-radius:999px;background:#313131;color:#fff;font-family:'Nacelle',system-ui,sans-serif;font-size:18px;line-height:24px;box-shadow:0 4px 12px rgba(0,0,0,.18);transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .25s ease,background-color .2s ease}
.tv-play svg{display:block;width:22px;height:22px}
.tv-thumb:hover .tv-play{transform:translateX(-50%) scale(1.06);box-shadow:0 8px 18px rgba(0,0,0,.22);background:#ff5e00}
.tv-thumb:active .tv-play{transform:translateX(-50%) scale(.97)}
.tv-thumb:focus-visible{outline:2px solid #ff5e00;outline-offset:3px}
@keyframes tv-pulse{0%{box-shadow:0 4px 12px rgba(0,0,0,.18),0 0 0 0 rgba(49,49,49,.35)}70%{box-shadow:0 4px 12px rgba(0,0,0,.18),0 0 0 14px rgba(49,49,49,0)}100%{box-shadow:0 4px 12px rgba(0,0,0,.18),0 0 0 0 rgba(49,49,49,0)}}
.tv-thumb:not(:hover) .tv-play{animation:tv-pulse 2.4s ease-out 1s infinite}
.tv-modal{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(10,10,10,.8);opacity:0;transition:opacity .25s ease;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.tv-modal.on{opacity:1}
.tv-frame{position:relative;width:min(1100px,100%,calc((100vh - 120px) * 16 / 9));aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000;transform:scale(.96);transition:transform .3s cubic-bezier(.2,.8,.3,1);box-shadow:0 20px 60px rgba(0,0,0,.5)}
.tv-modal.on .tv-frame{transform:none}
.tv-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.tv-x{position:absolute;top:16px;right:16px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:26px;line-height:44px;text-align:center;cursor:pointer;transition:background .2s}
.tv-x:hover{background:rgba(255,255,255,.25)}
@media (max-width:760px){.tv-card{min-height:0;padding:24px;gap:24px}.tv-p{font-size:16px}.tv-play{padding:10px 18px 10px 14px;font-size:16px}}
@media (prefers-reduced-motion:reduce){.tv-modal,.tv-frame,.tv-thumb img,.tv-play{transition:none;animation:none!important}}
`;

const videoJs = `(function(){
var last=null;
function close(m){m.classList.remove('on');document.documentElement.style.overflow='';setTimeout(function(){m.remove();},250);document.removeEventListener('keydown',m._k);if(last)last.focus();}
function open(id){
  var m=document.createElement('div');m.className='tv-modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Maidan tutorial video');
  m.innerHTML='<button class="tv-x" type="button" aria-label="Close video">\\u00d7</button><div class="tv-frame"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="Maidan tutorial video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
  document.body.appendChild(m);document.documentElement.style.overflow='hidden';
  requestAnimationFrame(function(){m.classList.add('on');});
  m.addEventListener('click',function(e){if(e.target===m||e.target.closest('.tv-x'))close(m);});
  m._k=function(e){if(e.key==='Escape')close(m);};document.addEventListener('keydown',m._k);
  m.querySelector('.tv-x').focus();
}
document.querySelectorAll('[data-yt]').forEach(function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();last=a;open(a.dataset.yt);});});
})();`;

module.exports = { tutorialCardInner, videoCss, videoJs };
