// "Get in Touch!" button: lifts on hover, click spills out 4 contact buttons (Figma 74:14514).
const MAIL = `<path d="M4 6L10.108 10.612L10.11 10.614C10.788 11.111 11.127 11.36 11.499 11.456C11.8276 11.541 12.1724 11.541 12.501 11.456C12.873 11.36 13.213 11.111 13.893 10.612C13.893 10.612 17.81 7.606 20 6M3 15.8V8.2C3 7.08 3 6.52 3.218 6.092C3.41 5.715 3.715 5.41 4.092 5.218C4.52 5 5.08 5 6.2 5H17.8C18.92 5 19.48 5 19.907 5.218C20.284 5.41 20.59 5.715 20.782 6.092C21 6.519 21 7.079 21 8.197V15.804C21 16.922 21 17.48 20.782 17.908C20.59 18.2845 20.2837 18.5904 19.907 18.782C19.48 19 18.921 19 17.803 19H6.197C5.079 19 4.519 19 4.092 18.782C3.71569 18.5903 3.40974 18.2843 3.218 17.908C3 17.48 3 16.92 3 15.8Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" fill="none"/>`;

function contactHtml(email, ICONS) {
  const items = [
    ['Email', `mailto:${email}`, MAIL],
    ['LinkedIn', 'https://www.linkedin.com/in/udaysomani/', ICONS.linkedin],
    ['Instagram', 'https://www.instagram.com/u.day_s/', ICONS.instagram],
    ['Behance', 'https://www.behance.net/uday_somani', ICONS.behance],
  ];
  return `<div class="git">
<button class="git-btn" type="button" aria-expanded="false" aria-controls="git-menu">Get in Touch!</button>
<ul class="git-menu" id="git-menu">${items.map(([label, href, icon], i) => `<li style="--i:${i}"><a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} aria-label="${label}" tabindex="-1"><span class="git-lb" aria-hidden="true">${label}</span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">${icon}</svg></a></li>`).join('')}</ul>
</div>`;
}

const contactCss = `
.btn-link>[data-id]{transition:background-color .2s ease}
.btn-link:hover>[data-id],.btn-link:focus-visible>[data-id]{background-color:#d0d0d0!important}
.git{position:relative;display:inline-block;flex-shrink:0;z-index:60}
.git-btn{all:unset;box-sizing:border-box;position:relative;z-index:2;display:flex;align-items:center;justify-content:center;padding:12px 24px;border-radius:16px;background:#313131;color:#fff;font-family:'Nacelle',system-ui,sans-serif;font-size:18px;line-height:24px;white-space:nowrap;cursor:pointer;box-shadow:0 0 0 rgba(0,0,0,0);transition:transform .2s cubic-bezier(.3,.7,.4,1),box-shadow .2s ease,background-color .2s ease;-webkit-tap-highlight-color:transparent}
.git-btn:hover,.git.open .git-btn{background:#000;transform:translateY(-2px);box-shadow:0 4px 4px rgba(0,0,0,.07)}
.git-btn:active{transform:translateY(0) scale(.97);box-shadow:0 1px 2px rgba(0,0,0,.07);transition-duration:.08s}
.git-btn:focus-visible{outline:2px solid #ff5e00;outline-offset:3px}
.git-menu{list-style:none;margin:0;padding:0;position:absolute;right:0;top:calc(100% + 8px);display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:none;z-index:1}
.git-menu li{opacity:0;transform:translateY(calc(-56px * (var(--i) + 1))) scale(.5) rotate(-8deg);transition:transform .22s cubic-bezier(.55,0,.75,.3),opacity .16s ease;transition-delay:calc((3 - var(--i)) * 25ms)}
.git.open .git-menu{pointer-events:auto}
.git.open .git-menu li{opacity:1;transform:none;transition:transform .5s cubic-bezier(.34,1.7,.5,1),opacity .2s ease;transition-delay:calc(var(--i) * 55ms)}
.git-menu a{display:flex;align-items:center;justify-content:flex-end;height:48px;box-sizing:border-box;padding:12px 16px;border-radius:16px;background:#fff;color:#8d8d8d;text-decoration:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.1));transition:color .2s ease}
.git-menu svg{display:block;flex:0 0 24px}
.git-lb{display:block;max-width:0;overflow:hidden;white-space:nowrap;opacity:0;color:#000;font-family:'Nacelle',system-ui,sans-serif;font-size:18px;line-height:24px;margin-right:0;transition:max-width .3s cubic-bezier(.3,.7,.4,1),margin-right .3s cubic-bezier(.3,.7,.4,1),opacity .2s ease}
.git-menu a:hover,.git-menu a:focus-visible{color:#ff5e00;outline:none}
.git-menu a:hover .git-lb,.git-menu a:focus-visible .git-lb{max-width:120px;margin-right:10px;opacity:1}
.git-menu a:focus-visible{box-shadow:0 0 0 2px #ff5e00}
@media (max-width:480px){
  .git-btn{padding:10px 16px;font-size:16px;line-height:22px;border-radius:14px}
  .btn-link>[data-id]{padding:10px 16px!important;border-radius:14px!important}
  .btn-link>[data-id] p{font-size:16px!important;line-height:22px!important}
  .git-menu{gap:6px}
}
@media (prefers-reduced-motion:reduce){.git-btn,.git-menu li,.git-lb{transition:none!important}}
`;

const contactJs = `(function(){
document.querySelectorAll('.git').forEach(function(g){
  var btn=g.querySelector('.git-btn'),links=g.querySelectorAll('.git-menu a');
  function set(o){g.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);links.forEach(function(a){a.tabIndex=o?0:-1;});}
  btn.addEventListener('click',function(e){e.stopPropagation();set(!g.classList.contains('open'));});
  document.addEventListener('pointerdown',function(e){if(g.classList.contains('open')&&!g.contains(e.target))set(false);});
  addEventListener('scroll',function(){if(g.classList.contains('open'))set(false);},{passive:true});
  addEventListener('wheel',function(){if(g.classList.contains('open'))set(false);},{passive:true});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&g.classList.contains('open')){set(false);btn.focus();}});
  links.forEach(function(a){a.addEventListener('click',function(){setTimeout(function(){set(false);},150);});});
});
})();`;

module.exports = { contactHtml, contactCss, contactJs };
