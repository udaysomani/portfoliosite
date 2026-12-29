// Interactive hero: four comic panels that smart-animate to their hover variant,
// plus a speech bubble whose text and width follow the hovered panel.
const fs = require('fs');
const A = JSON.parse(fs.readFileSync(__dirname + '/hero/atoms.json', 'utf8'));
const L = JSON.parse(fs.readFileSync(__dirname + '/hero/layers.json', 'utf8'));
const r = v => +v.toFixed(3);

const PANEL_POS = {
  'interaction design': [0, 0],
  'me': [224.1875, 0],
  'visual design': [0, 224.5625],
  'illustration': [224.1875, 224.5625],
};
// Bubble group sits at (532.977, 24) in the hero section, panels frame at (543.8125, 128.6558).
const BOX = { w: 446.046, h: 553.781 - 24 };
const PANELS_AT = [543.8125 - 532.977, 128.6558 - 24];

function cssMatrix(m, l) {
  const [[a, b, tx], [c, d, ty]] = m;
  const TX = a * l.ox + b * l.oy + tx, TY = c * l.ox + d * l.oy + ty;
  return `matrix(${r(a)},${r(c)},${r(b)},${r(d)},${r(TX)},${r(TY)})`;
}

function layerImg(id, md, mh, od, oh, up) {
  const l = L[id];
  return `<img class="hl" src="${up}img/hero/${l.f}" alt="" width="${r(l.w)}" height="${r(l.h)}" style="width:${r(l.w)}px;height:${r(l.h)}px;--md:${cssMatrix(md, l)};--mh:${cssMatrix(mh, l)};--od:${od};--oh:${oh}">`;
}

function panelHtml(name, up) {
  const [x, y] = PANEL_POS[name];
  const [bg0, bg1] = A.bg[name];
  const imgs = A.atoms[name].map(([, id, hid, md, mh, od, oh]) => {
    if (!hid || hid === id) return layerImg(id, md, mh, od, oh, up);
    // different hover layer: cross-fade the two while both follow the same motion
    return layerImg(id, md, mh, od, 0, up) + layerImg(hid, md, mh, 0, oh, up);
  }).join('');
  return `<div class="hp" tabindex="0" role="button" aria-label="${name === 'illustration' ? 'art' : name}" data-say="${A.text[name]}" data-col="${({"interaction design":"#0080FF","illustration":"#53BB00","visual design":"#FF2828"})[name] || "#ff5e00"}" style="left:${r(x)}px;top:${r(y)}px;--bg0:${bg0};--bg1:${bg1}">${imgs}</div>`;
}

const BUBBLE_D = `function bubblePath(dL,dR){var R=function(v){return (v+dR).toFixed(3)},Lx=function(v){return (v+dL).toFixed(3)};return 'M'+R(409.034)+' 3.72559C'+R(428.464)+' 3.72578 '+R(445.669)+' 16.2752 '+R(451.605)+' 34.7764C'+R(460.116)+' 61.3035 '+R(442.612)+' 88.3836 '+R(416.187)+' 92.582'+(dR>0?'L416.187 92.582':'')+'C416.056 106.324 409.05 124.87 394.847 132.296C394.186 132.641 393.533 131.869 393.912 131.227C399.933 121.007 400.464 107.345 397.741 93.1445H'+Lx(52.4741)+'C'+Lx(21.7466)+' 93.1442 '+Lx(0.177322)+' 62.8624 '+Lx(10.2202)+' 33.8223C'+Lx(16.4498)+' 15.809 '+Lx(33.4151)+' 3.72559 '+Lx(52.4751)+' 3.72559H'+R(409.034)+'Z';}`;
const bubblePath = new Function(BUBBLE_D + 'return bubblePath;')();
// phone bubble (Figma 257:12688): both ends move out by g, the tail stays put
const BUBBLE_M = `function bubblePhone(g){var R=function(v){return (v+g).toFixed(2)},L=function(v){return (v-g).toFixed(2)};return 'M'+R(254.334)+' 2.317C'+R(266.416)+' 2.317 '+R(277.115)+' 10.12 '+R(280.806)+' 21.624C'+R(286.098)+' 38.119 '+R(275.212)+' 54.957 '+R(258.781)+' 57.567L258.781 57.567C258.7 66.111 254.345 77.644 245.514 82.261C245.103 82.476 244.696 81.996 244.932 81.596C248.676 75.241 249.006 66.747 247.313 57.917H'+L(32.628)+'C'+L(13.522)+' 57.917 '+L(0.11)+' 39.088 '+L(6.355)+' 21.031C'+L(10.228)+' 9.83 '+L(20.777)+' 2.317 '+L(32.628)+' 2.317Z';}`;
const bubblePhone = new Function(BUBBLE_M + 'return bubblePhone;')();

function heroHtml(up) {
  const panels = A.order.map(n => panelHtml(n, up)).join('');
  return `<div class="hero-x" data-dw="${BOX.w + 24}" style="width:${BOX.w}px;height:${r(BOX.h)}px">
<div class="hb" aria-live="polite">
<svg class="hb-s" width="480" height="145" viewBox="0 0 480 145" aria-hidden="true" style="left:-7.477px;top:-3.73px"><path d="${bubblePath(0, 0)}"/></svg>
<svg class="hb-m" width="411.8" height="129.1" viewBox="0 0 287 90" aria-hidden="true"><path d="${bubblePhone(0)}"/></svg>
<p class="hb-t"><b class="hb-pre">Hi, I’m </b><span>${A.text.me.replace('!', '<i class="hb-x">!</i>')}</span></p>
</div>
<div class="hps" style="left:${r(PANELS_AT[0])}px;top:${r(PANELS_AT[1])}px">${panels}</div>
</div>`;
}

const heroCss = `
.hero-x{position:relative;flex-shrink:0;max-width:none!important}
.hb{position:absolute;left:0;top:0;width:446.046px;height:128.656px;z-index:2;pointer-events:none}
.hb-s{position:absolute;overflow:visible;filter:drop-shadow(0 4px 4px rgba(0,0,0,.15))}
.hb-s path{fill:#fbfbfb;stroke:#313131;stroke-width:8;paint-order:stroke;stroke-linejoin:round}
.hb-t{position:absolute;left:50%;top:14px;height:59px;line-height:59px;transform:translateX(-50%);white-space:nowrap;font-family:'Nacelle',system-ui,sans-serif;font-weight:600;font-size:42px;letter-spacing:-0.01em;color:#000;transition:opacity .15s ease-in-out}
.hb-t span{color:#ff5e00}
.hb-pre{font-weight:inherit}
.hb-t.fade{opacity:0}
.hps{position:absolute;width:424.375px;height:425.125px;z-index:1}
.hp{position:absolute;width:200px;height:200px;overflow:hidden;background:var(--bg0);outline:3.75px solid #313131;cursor:pointer;transition:background-color .3s ease-in-out;-webkit-tap-highlight-color:transparent}
.hp:focus-visible{outline-color:#ff5e00}
.hp.on{background:var(--bg1)}
.hl{position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;transform:var(--md);opacity:var(--od);transition:transform .3s ease-in-out,opacity .3s ease-in-out;pointer-events:none;user-select:none}
.hp.on .hl{transform:var(--mh);opacity:var(--oh)}
@media (prefers-reduced-motion:reduce){.hl,.hp,.hb-t{transition:none}}
`;

const heroJs = `(function(){
var root=document.querySelector('.hero-x');if(!root)return;
${BUBBLE_D}
${BUBBLE_M}
var pathM=root.querySelector('.hb-m path'),path=root.querySelector('.hb-s path'),txt=root.querySelector('.hb-t'),word=txt.querySelector('span'),pre=txt.querySelector('.hb-pre'),panels=root.querySelectorAll('.hp');
var DEF=${JSON.stringify(A.text.me)},BASE_TW=0,cur=0,target=0,anim=null,fs=42,swapT=null;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,PHONE=matchMedia('(max-width: 700px)');
function measure(s){var m=document.createElement('span');m.className='hb-t';m.style.cssText='visibility:hidden;position:absolute;left:0;top:0;transform:none;font-size:42px';m.innerHTML=(s===DEF?'Hi, I\\u2019m ':'')+'<span>'+s+'</span>';document.body.appendChild(m);var w=m.getBoundingClientRect().width;document.body.removeChild(m);return w;}
function draw(g){if(PHONE.matches)pathM.setAttribute('d',bubblePhone(g));else path.setAttribute('d',bubblePath(-g,g));}
function tween(to){if(reduce){cur=to;draw(cur);return;}var from=cur,t0=performance.now();cancelAnimationFrame(anim);(function step(t){var p=Math.min(1,(t-t0)/300),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;cur=from+(to-from)*e;draw(cur);if(p<1)anim=requestAnimationFrame(step);})(t0);}
var lastSay=DEF;
function say(s,col){
  if(PHONE.matches&&s===lastSay)return;lastSay=s;
  if(!BASE_TW)BASE_TW=measure(DEF);
  var tw=measure(s),z=parseFloat(root.style.zoom)||1,avail=document.documentElement.clientWidth/z-16;
  var need=446.046+Math.max(0,tw-BASE_TW),scale=1;
  if(!PHONE.matches&&need>avail){need=Math.max(446.046,avail);scale=Math.min(1,(need-64)/tw);}
  // phones: text is always 24px, the bubble widens only when a line needs the room
  tween(PHONE.matches?Math.max(0,(tw*.697+52-277)/2):Math.max(0,(need-446.046)/2));
  clearTimeout(swapT);txt.classList.add('fade');
  swapT=setTimeout(function(){if(s===DEF){word.innerHTML=s.replace('!','<i class="hb-x">!</i>');word.style.color='';}else{var k=s.indexOf(' ');word.innerHTML='<i style="font-style:normal;color:#000">'+s.slice(0,k+1)+'</i>'+s.slice(k+1);word.style.color=col;}pre.style.display=s===DEF?'':'none';txt.style.fontSize=(42*scale)+'px';txt.classList.remove('fade');},reduce?0:150);
}
var active=null,GO={'interaction design':'interaction-design','visual design':'visual-design','art':'art'};
function on(p){if(active===p)return;if(active)active.classList.remove('on');active=p;if(p){p.classList.add('on');say(p.dataset.say,p.dataset.col);}else say(DEF);}
panels.forEach(function(p){
  p.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')on(p);});
  p.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&active===p)on(null);});
  p.addEventListener('click',function(e){var t=document.getElementById(GO[p.getAttribute('aria-label')]);if(!t&&PHONE.matches&&!reduce){on(p);hold(4000);return;}if(!t){if(e.pointerType&&e.pointerType==='mouse')return;on(active===p?null:p);return;}on(p);if(PHONE.matches)hold(4000);t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});});
  p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();p.click();}});
  p.addEventListener('focus',function(){var fv=true;try{fv=p.matches(':focus-visible');}catch(_){}if(fv)on(p);});
  p.addEventListener('blur',function(){if(active===p)on(null);});
  p.addEventListener('keydown',function(e){if(e.key==='Escape')p.blur();});
});
document.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'&&active&&!root.contains(e.target)&&!(PHONE.matches&&!reduce))on(null);});
// phones: panels play themselves in order, on a loop. Only runs while the hero is on screen and the tab is open;
// a tap plays that panel and the loop carries on from there.
var SEQ=['me','interaction design','visual design','art'].map(function(n){return [].filter.call(panels,function(p){return p.getAttribute('aria-label')===n;})[0];}).filter(Boolean),STEP=2000,REST=15000,rest=0,lt=null,seen=true,over=false;
if(!SEQ.length||SEQ.length<panels.length)SEQ=[].slice.call(panels);
function running(){return PHONE.matches&&!reduce&&seen&&!document.hidden&&!over;}
function hold(ms){clearTimeout(lt);lt=null;if(running())lt=setTimeout(next,active?ms:Math.max(ms,rest-Date.now()));}
function next(){lt=null;if(!running())return;
  // one full round, then back to the default state for a while before playing again
  if(active===SEQ[SEQ.length-1]){on(null);rest=Date.now()+REST;hold(REST);return;}
  on(SEQ[SEQ.indexOf(active)+1]);hold(STEP);}
root.addEventListener('pointerover',function(e){if(e.pointerType==='mouse'&&!over){over=true;hold(0);}});
root.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){over=false;hold(800);}});
document.addEventListener('visibilitychange',function(){hold(800);});
if('IntersectionObserver' in window)new IntersectionObserver(function(es){var v=es[es.length-1].isIntersecting;if(v!==seen){seen=v;hold(600);}},{threshold:.25}).observe(root);
function live(){root.querySelector('.hb').setAttribute('aria-live',PHONE.matches&&!reduce?'off':'polite');}
function sw(){live();if(!PHONE.matches&&active)on(null);hold(1200);}
if(PHONE.addEventListener)PHONE.addEventListener('change',sw);
live();if(document.readyState==='complete')hold(1200);else addEventListener('load',function(){hold(1200);});
})();`;

module.exports = { heroHtml, heroCss, heroJs };
