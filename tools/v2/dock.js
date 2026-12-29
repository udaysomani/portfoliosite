// Floating home nav ("dock"): fixed at y=700, magnifies the hovered icon (and its
// neighbours a little), shows a label pill above it, hides on scroll down and
// pops back on scroll up.
const ICONS = {
  home: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g clip-path="url(#dk-c0)"><mask id="dk-m0" fill="#fff"><path d="M1.5 12.2195C1.5 10.1761 2.39294 8.23462 3.94446 6.90475L7.44446 3.90475C10.0659 1.65781 13.9341 1.65781 16.5555 3.90475L20.0555 6.90475C21.6071 8.23462 22.5 10.1761 22.5 12.2195V17C22.5 20.866 19.366 24 15.5 24H8.5C4.63401 24 1.5 20.866 1.5 17V12.2195Z"/></mask><path d="M7.44446 3.90475L3.94446 6.90475C2.39294 8.23462 1.5 10.1761 1.5 12.2195V17C1.5 20.866 4.63401 24 8.5 24H15.5C19.366 24 22.5 20.866 22.5 17V12.2195C22.5 10.1761 21.6071 8.23462 20.0555 6.90475L16.5555 3.90475C13.9341 1.65781 10.0659 1.65781 7.44446 3.90475Z" stroke-width="6" stroke="#313131" mask="url(#dk-m0)"/><path d="M2.25 9.75L11.6951 2.4845C11.8749 2.34625 12.1251 2.34625 12.3049 2.4845L21.75 9.75" stroke-width="4.5" stroke-linecap="round" stroke="#313131"/><rect x="9" y="12" width="6" height="11" rx="1.5" fill="#313131"/></g><defs><clipPath id="dk-c0"><rect width="24" height="24" fill="#fff"/></clipPath></defs></svg>`,
  about: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="dk-m1" fill="#fff"><path d="M1 8.5C1 4.63401 4.13401 1.5 8 1.5H12H16C19.866 1.5 23 4.63401 23 8.5V16.5C23 20.366 19.866 23.5 16 23.5H8C4.13401 23.5 1 20.366 1 16.5V8.5Z"/></mask><path d="M12 1.5H8C4.13401 1.5 1 4.63401 1 8.5V16.5C1 20.366 4.13401 23.5 8 23.5H16C19.866 23.5 23 20.366 23 16.5V8.5C23 4.63401 19.866 1.5 16 1.5H12Z" stroke-width="6" stroke="#313131" mask="url(#dk-m1)"/><path d="M12 6C13.933 6 15.5 7.567 15.5 9.5V12.5C15.5 13.5464 15.0402 14.4848 14.3122 15.126C14.1254 15.2904 14 15.5194 14 15.7682C14 16.0356 14.1403 16.2834 14.3696 16.421L18.8801 19.128C19.2647 19.3588 19.5 19.7744 19.5 20.223C19.5 20.9282 18.9282 21.5 18.223 21.5H5.77711C5.07178 21.5 4.5 20.9282 4.5 20.2229C4.5 19.7744 4.73526 19.3588 5.11979 19.1279L9.63091 16.4198C9.8599 16.2823 10 16.0348 10 15.7678C10 15.5192 9.87472 15.2905 9.68817 15.1263C8.95993 14.4851 8.5 13.5466 8.5 12.5V9.5C8.5 7.567 10.067 6 12 6Z" fill="#313131"/></svg>`,
  resume: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="dk-m2" fill="#fff"><path d="M1.5 7C1.5 3.13401 4.63401 0 8.5 0H15.75L22.5 7V17C22.5 20.866 19.366 24 15.5 24H8.5C4.63401 24 1.5 20.866 1.5 17V7Z"/></mask><path d="M22.5 7V17C22.5 20.866 19.366 24 15.5 24H8.5C4.63401 24 1.5 20.866 1.5 17V7C1.5 3.13401 4.63401 0 8.5 0H15.75L22.5 7Z" stroke-width="6" stroke="#313131" mask="url(#dk-m2)"/><rect x="7.5" y="10.5" width="9" height="3" rx="1.5" fill="#313131"/><rect x="7.5" y="15" width="9" height="3" rx="1.5" fill="#313131"/><path d="M13.5 0L17.75 4.25L22.5 9H17.5C15.2909 9 13.5 7.20914 13.5 5V0Z" fill="#313131"/></svg>`,
  archive: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><mask id="dk-m3" fill="#fff"><path d="M0 10C0 6.13401 3.13401 3 7 3H12H17C20.866 3 24 6.13401 24 10V15.5C24 19.366 20.866 22.5 17 22.5H7C3.13401 22.5 0 19.366 0 15.5V10Z"/></mask><path d="M12 3H7C3.13401 3 0 6.13401 0 10V15.5C0 19.366 3.13401 22.5 7 22.5H17C20.866 22.5 24 19.366 24 15.5V10C24 6.13401 20.866 3 17 3H12Z" stroke-width="6" stroke="#313131" mask="url(#dk-m3)"/><path d="M0 3C0 1.34315 1.34315 0 3 0H6H9C10.6569 0 12 1.34315 12 3V5H5.93822C4.89002 5 3.91784 5.54708 3.37385 6.44307L0 12V3Z" fill="#313131"/><mask id="dk-m4" fill="#fff"><path d="M0 3C0 1.34315 1.34315 0 3 0H6H9C10.6569 0 12 1.34315 12 3V5H5.93822C4.89002 5 3.91784 5.54708 3.37385 6.44307L0 12V3Z"/></mask><path d="M12 5L12 3C12 1.34315 10.6569 0 9 0H6H3C1.34315 0 0 1.34315 0 3V12L3.37385 6.44307C3.91784 5.54708 4.89002 5 5.93822 5H12Z" stroke-width="6" stroke="#313131" mask="url(#dk-m4)"/><circle cx="7.5" cy="9" r="1.5" fill="#313131"/><path d="M11.6237 10.43C11.8229 10.2024 12.1771 10.2024 12.3763 10.43L18.2744 17.1707C18.5573 17.494 18.3277 18 17.8981 18H6.10188C5.6723 18 5.44272 17.494 5.7256 17.1707L11.6237 10.43Z" fill="#313131"/></svg>`,
};

function dockHtml(items) {
  // items: [[key, label, href], ...]
  const btns = items.map(([k, label, href]) =>
    `<a class="dk-i" href="${href}" aria-label="${label}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}><span class="dk-t" aria-hidden="true">${label}</span><span class="dk-b">${ICONS[k]}</span></a>`).join('');
  return `<nav class="dock" aria-label="Main"><div class="dk-bar">${btns}</div></nav>`;
}

const dockCss = `
.dock{position:fixed;left:50%;top:min(700px,calc(100vh - 80px));top:min(700px,calc(100dvh - 80px));z-index:50;transform:translate(-50%,0);transition:transform .45s cubic-bezier(.34,1.56,.64,1);will-change:transform;pointer-events:none}
.dock.dk-hide{transform:translate(-50%,var(--dk-off,300px));transition:transform .35s cubic-bezier(.55,0,.75,.3)}
.dk-bar{pointer-events:auto;display:flex;align-items:flex-end;gap:12px;padding:8px;height:56px;box-sizing:border-box;border-radius:16px;box-shadow:inset 0 0 0 1px #d0d0d0;background:rgba(231,231,231,.82);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.dk-i{position:relative;display:block;width:40px;height:40px;flex:0 0 auto;transition:width .2s cubic-bezier(.25,.8,.35,1),height .2s cubic-bezier(.25,.8,.35,1);text-decoration:none;-webkit-tap-highlight-color:transparent}
.dk-b{position:absolute;inset:0;display:block;background:#fff;border-radius:20%;overflow:hidden}
.dk-b svg{position:absolute;left:20%;top:20%;width:60%;height:60%;display:block}
.dk-t{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translate(-50%,4px);opacity:0;pointer-events:none;white-space:nowrap;background:#313131;color:#fff;font-family:'Nacelle',system-ui,sans-serif;font-size:14px;line-height:normal;padding:4px 12px;border-radius:8px;transition:opacity .15s ease,transform .2s ease}
.dk-i.on{width:54px;height:54px}
.dk-i.nb{width:46px;height:46px}
.dk-i.on .dk-t{opacity:1;transform:translate(-50%,0)}
.dk-i:focus-visible{outline:none}
.dk-i:focus-visible .dk-b{outline:2px solid #ff5e00;outline-offset:2px}
.dock.dk-hide .dk-t{opacity:0}
@media (prefers-reduced-motion:reduce){.dock,.dock.dk-hide,.dk-i,.dk-t{transition:none}}
`;

const dockJs = `(function(){
var dock=document.querySelector('.dock');if(!dock)return;
var items=[].slice.call(dock.querySelectorAll('.dk-i'));
function set(i){items.forEach(function(el,k){el.classList.toggle('on',k===i);el.classList.toggle('nb',i>=0&&Math.abs(k-i)===1);});}
items.forEach(function(el,i){
  el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')set(i);});
  el.addEventListener('focus',function(){set(i);});
  el.addEventListener('blur',function(){set(-1);});
});
dock.addEventListener('pointerleave',function(){set(-1);});
var lastY=scrollY,hidden=false,acc=0;
function off(){var r=dock.getBoundingClientRect();return Math.ceil(innerHeight-r.top+24);}
function hide(h){if(h===hidden)return;hidden=h;if(h){dock.style.setProperty('--dk-off',off()+'px');set(-1);}dock.classList.toggle('dk-hide',h);}
var PHONE=matchMedia('(max-width: 700px)');
var tk=0;addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;var y=scrollY,d=y-lastY;lastY=y;
  if(y<40||PHONE.matches){acc=0;hide(false);return;}
  if((d>0)!==(acc>0))acc=0;acc+=d;
  if(acc>12)hide(true);else if(acc<-12)hide(false);});},{passive:true});
dock.addEventListener('focusin',function(){hide(false);});
})();`;

module.exports = { dockHtml, dockCss, dockJs };
