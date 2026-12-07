// Subtle fade-up of case-study content as it scrolls into view.
// Hidden state only applies while html.rvx is set, and a fallback removes it if the script never runs.
const revealHead = `<script>document.documentElement.classList.add('rvx');setTimeout(function(){if(!window.__rv)document.documentElement.classList.remove('rvx')},2500)</script>`;

const revealCss = `
.rvx .rv{transition:opacity .6s ease,translate .7s cubic-bezier(.2,.7,.3,1);transition-delay:var(--rvd,0ms)}
.rvx .rv:not(.in){opacity:0!important;translate:0 16px}
.rvx .rv.now{transition:none!important}
@media (prefers-reduced-motion:reduce){.rvx .rv{transition:none!important}.rvx .rv:not(.in){opacity:1!important;translate:none}}
@media print{.rvx .rv:not(.in){opacity:1!important;translate:none}}
`;

const revealJs = `(function(){
window.__rv=1;var root=document.documentElement;
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.remove('rvx');return;}
var secs=[].slice.call(document.querySelectorAll('.cs-sec'));
var set=new Set();
function blk(e){var d=null;for(var a=e;a&&!a.classList.contains('cs-sec');a=a.parentElement){if(a.hasAttribute&&a.hasAttribute('data-dw'))d=a;}return d||e;}
secs.forEach(function(s){
  s.querySelectorAll('.lf').forEach(function(e){if(!e.closest('.csnav'))set.add(blk(e));});
  s.querySelectorAll('p,h1,h2,h3,h4,ul,ol').forEach(function(e){if(e.closest('.lf,.csnav')||e.parentElement.closest('p,ul,ol'))return;set.add(blk(e));});
});
var els=Array.from(set).filter(function(e){for(var a=e.parentElement;a;a=a.parentElement){if(set.has(a))return false;}return true;});
els.forEach(function(e){e.classList.add('rv');});
function show(e,instant){if(instant)e.classList.add('now');e.classList.add('in');io.unobserve(e);if(instant)requestAnimationFrame(function(){requestAnimationFrame(function(){e.classList.remove('now');});});}
var io=new IntersectionObserver(function(entries){
  var vis=entries.filter(function(x){return x.isIntersecting;}).map(function(x){return x.target;});
  vis.sort(function(a,b){var ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return (ra.top-rb.top)||(ra.left-rb.left);});
  vis.forEach(function(e,i){e.style.setProperty('--rvd',Math.min(i,6)*70+'ms');show(e,false);});
},{rootMargin:'0px 0px -8% 0px',threshold:0.01});
function revealAbove(y){els.forEach(function(e){if(!e.classList.contains('in')&&e.getBoundingClientRect().top<y)show(e,true);});}
function init(){revealAbove(innerHeight);els.forEach(function(e){if(!e.classList.contains('in'))io.observe(e);});}
var tk=0;addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;var lim=innerHeight*0.95,k=0;els.forEach(function(e){if(e.classList.contains('in'))return;var r=e.getBoundingClientRect();if(r.top<lim){e.style.setProperty('--rvd',Math.min(k++,6)*70+'ms');show(e,r.bottom<0);}});});},{passive:true});
if(document.readyState==='complete')init();else addEventListener('load',init);
document.addEventListener('click',function(ev){var p=ev.target.closest&&ev.target.closest('.pill');if(!p)return;var s=document.getElementById(p.dataset.target);if(!s)return;
  var top=s.getBoundingClientRect().top;els.forEach(function(e){var r=e.getBoundingClientRect().top;if(r>=top-innerHeight&&r<top+innerHeight*1.2&&!e.classList.contains('in'))show(e,true);});},true);
})();`;

module.exports = { revealHead, revealCss, revealJs };
