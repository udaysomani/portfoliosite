// Maidan tutorial card (Figma 21:8975) + in-page YouTube player.
const VID = 'ifuXhdOkEh4';
const ARROW = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 18L5 16.6L14.6 7H6V5H18V17H16V8.4L6.4 18Z" fill="#fff"/></svg>`;

function tutorialCardInner(up) {
  const href = `https://www.youtube.com/watch?v=${VID}`;
  return `<div class="tv-card">
<div class="tv-txt"><p class="tv-h">Tutorial Video</p><p class="tv-p">A clear explainer of the conceptual model of the app, how it works, and how to set it up.</p></div>
<a class="tv-thumb" href="${href}" data-yt="${VID}" target="_blank" rel="noopener" aria-label="Play the Maidan tutorial video"><img src="${up}img/maidan-tutorial.webp" alt="Sketch of a phone on a tripod filming a batter, with a field diagram" width="428" height="240" loading="lazy" decoding="async"></a>
<a class="tv-btn" href="${href}" data-yt="${VID}" target="_blank" rel="noopener">Watch ${ARROW}</a>
</div>`;
}

const videoCss = `
.tv-card{box-sizing:border-box;width:100%;min-height:500px;display:flex;flex-direction:column;align-items:center;padding:48px 24px 33px}
.tv-txt{box-sizing:border-box;width:min(428px,100%);padding-left:3px;display:flex;flex-direction:column;gap:24px;color:#000}
.tv-h{margin:0;font-family:'Nacelle',system-ui,sans-serif;font-weight:600;font-size:24px;line-height:1;text-box-trim:trim-both;text-box-edge:cap alphabetic}
.tv-p{margin:0;max-width:362px;font-family:'Nacelle',system-ui,sans-serif;font-weight:300;font-size:18px;line-height:1.5;letter-spacing:.01em;opacity:.8;text-box-trim:trim-both;text-box-edge:cap alphabetic}
.tv-thumb{display:block;width:min(428px,100%);aspect-ratio:428/240;margin-top:24px;border-radius:16px;overflow:hidden;background:#f0eee5;cursor:pointer}
.tv-thumb img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .4s cubic-bezier(.2,.7,.3,1)}
.tv-thumb:hover img{transform:scale(1.03)}
.tv-btn{margin-top:25px;display:inline-flex;align-items:center;gap:10px;padding:12px 24px;border-radius:16px;background:#313131;color:#fff;text-decoration:none;font-family:'Nacelle',system-ui,sans-serif;font-size:18px;line-height:24px;transition:transform .2s cubic-bezier(.3,.7,.4,1),box-shadow .2s ease}
.tv-btn svg{display:block;transition:transform .25s ease}
.tv-btn:hover{transform:translateY(-2px);box-shadow:0 4px 2px rgba(0,0,0,.15)}
.tv-btn:hover svg{transform:translate(2px,-2px)}
.tv-btn:focus-visible,.tv-thumb:focus-visible{outline:2px solid #ff5e00;outline-offset:3px}
.tv-modal{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(10,10,10,.8);opacity:0;transition:opacity .25s ease;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.tv-modal.on{opacity:1}
.tv-frame{position:relative;width:min(1100px,100%,calc((100vh - 120px) * 16 / 9));aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000;transform:scale(.96);transition:transform .3s cubic-bezier(.2,.8,.3,1);box-shadow:0 20px 60px rgba(0,0,0,.5)}
.tv-modal.on .tv-frame{transform:none}
.tv-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.tv-x{position:absolute;top:16px;right:16px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:26px;line-height:44px;text-align:center;cursor:pointer;transition:background .2s}
.tv-x:hover{background:rgba(255,255,255,.25)}
@media (max-width:760px){.tv-card{min-height:0;padding:32px 20px 28px}.tv-p{font-size:16px}}
@media (prefers-reduced-motion:reduce){.tv-modal,.tv-frame,.tv-thumb img,.tv-btn{transition:none}}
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
