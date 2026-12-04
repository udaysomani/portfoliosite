// Figma design-context (React+Tailwind) -> static responsive HTML.
// Pass 1: classify nodes into TEXT / LAYOUT / LEAF (raster), emit HTML with leaf placeholders.
const fs = require('fs');
const { parse } = require('@babel/parser');
const META = JSON.parse(fs.readFileSync(__dirname + '/meta_nodes.json', 'utf8'));

// ---------- JSX -> simple tree ----------
function cleanJSXText(raw) {
  // React JSX whitespace rules
  const lines = raw.split(/\r\n|\n|\r/);
  let out = [];
  lines.forEach((line, i) => {
    let l = line.replace(/\t/g, ' ');
    if (i !== 0) l = l.replace(/^[ ]+/, '');
    if (i !== lines.length - 1) l = l.replace(/[ ]+$/, '');
    if (l) out.push(l);
  });
  return out.join(' ');
}
function toTree(node) {
  if (node.type === 'JSXText') { const t = cleanJSXText(node.value); return t ? { text: t } : null; }
  if (node.type === 'JSXExpressionContainer') {
    const e = node.expression;
    if (e.type === 'TemplateLiteral') return { text: e.quasis.map(q => q.value.cooked).join('') };
    if (e.type === 'StringLiteral') return { text: e.value };
    if (e.type === 'JSXEmptyExpression') return null;
    return null;
  }
  if (node.type === 'JSXFragment') return { tag: 'frag', attrs: {}, cls: [], kids: node.children.map(toTree).filter(Boolean) };
  if (node.type !== 'JSXElement') return null;
  const op = node.openingElement;
  const tag = op.name.type === 'JSXIdentifier' ? op.name.name : 'X';
  const attrs = {};
  for (const a of op.attributes) {
    if (a.type !== 'JSXAttribute') continue;
    const k = a.name.name;
    if (!a.value) attrs[k] = true;
    else if (a.value.type === 'StringLiteral') attrs[k] = a.value.value;
    else if (a.value.type === 'JSXExpressionContainer') attrs[k] = { expr: true };
  }
  const cls = (typeof attrs.className === 'string' ? attrs.className : '').split(/\s+/).filter(Boolean);
  return { tag, attrs, cls, id: attrs['data-node-id'], name: attrs['data-name'], kids: node.children.map(toTree).filter(Boolean) };
}
function loadPage(file, rootId) {
  const code = fs.readFileSync(file, 'utf8').split('=====PART=====')[0];
  const ast = parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] });
  let found = null;
  (function walk(n) {
    if (found || !n || typeof n !== 'object') return;
    if (Array.isArray(n)) return n.forEach(walk);
    if (n.type === 'ExportDefaultDeclaration') {
      (function w2(m) {
        if (found || !m || typeof m !== 'object') return;
        if (Array.isArray(m)) return m.forEach(w2);
        if (m.type === 'JSXElement') {
          const t = toTree(m);
          (function find(x) { if (found || !x || !x.tag) return; if (x.id === rootId) { found = x; return; } x.kids.forEach(find); })(t);
          return;
        }
        for (const k in m) if (!['loc', 'start', 'end'].includes(k)) w2(m[k]);
      })(n);
      return;
    }
    for (const k in n) if (!['loc', 'start', 'end'].includes(k)) walk(n[k]);
  })(ast.program);
  return found;
}

// ---------- classification ----------
const TEXT_TAGS = new Set(['p', 'span', 'br', 'ul', 'ol', 'li', 'a']);
const els = x => x.kids.filter(k => k.tag);
const has = (x, c) => x.cls.includes(c);
function hasComp(x) { return x.tag && (/^[A-Z]/.test(x.tag) || x.kids.some(k => k.tag && hasComp(k))); }
function hasImg(x) { return x.tag && (x.tag === 'img' || x.kids.some(k => k.tag && hasImg(k))); }
function allTextDesc(x) { return els(x).every(k => TEXT_TAGS.has(k.tag) && allTextDesc(k)); }
function textOf(x) { return x.kids.map(k => k.text !== undefined ? k.text : textOf(k)).join(''); }
function isText(x) {
  if (!x.id) return false;
  if (x.tag === 'p') return allTextDesc(x);
  if (x.tag === 'ul' || x.tag === 'ol') return els(x).every(k => k.tag === 'li') && allTextDesc(x);
  if (x.tag === 'div') { const e = els(x); return e.length > 0 && e.every(k => ['p', 'ul', 'ol'].includes(k.tag)) && allTextDesc(x); }
  return false;
}
function isBgWrap(x) { return !x.id && x.attrs['aria-hidden'] && has(x, 'absolute') && has(x, 'inset-0'); }
function isLayoutCandidate(x) {
  return (x.tag === 'div') && (has(x, 'flex') || has(x, 'grid')) && !has(x, 'inline-grid');
}
// classify returns node with .k = 'text' | 'layout' | 'leaf' ; or null if cannot (escalate)
function classify(x, depth = 0) {
  if (isText(x)) return { ...x, k: 'text' };
  if (isLayoutCandidate(x)) {
    const kids = []; let ok = true; let bg = null;
    for (const c of els(x)) {
      if (isBgWrap(c)) {
        if (hasImg(c) || hasComp(c)) bg = { mode: 'bg' };
        else kids.push({ ...c, k: 'deco' });
        continue;
      }
      const r = classify(c, depth + 1);
      if (!r) { ok = false; break; }
      kids.push(r);
    }
    if (ok) return { ...x, k: 'layout', kids, bg };
  }
  if (x.id) { const d = derive(x, depth); if (d) return d; return { ...x, k: 'leaf' }; }
  return null;
}
// Infer a flow layout (XY-cut) for absolutely positioned frames whose children don't overlap.
function xycut(items) {
  if (items.length === 1) return items[0];
  const split = (axis) => {
    const P = axis === 'y' ? ['y', 'h'] : ['x', 'w'];
    const srt = [...items].sort((a, b) => a[P[0]] - b[P[0]]);
    const bands = []; let cur = [srt[0]]; let end = srt[0][P[0]] + srt[0][P[1]];
    for (const it of srt.slice(1)) {
      if (it[P[0]] >= end - 1) { bands.push(cur); cur = [it]; } else cur.push(it);
      end = Math.max(end, it[P[0]] + it[P[1]]);
    }
    bands.push(cur);
    return bands.length > 1 ? bands : null;
  };
  for (const [ax, dir] of [['y', 'col'], ['x', 'row']]) {
    const bands = split(ax);
    if (bands) {
      const kids = bands.map(xycut); if (kids.some(k => !k)) return null;
      const x0 = Math.min(...kids.map(k => k.x)), y0 = Math.min(...kids.map(k => k.y));
      const x1 = Math.max(...kids.map(k => k.x + k.w)), y1 = Math.max(...kids.map(k => k.y + k.h));
      return { group: true, dir, kids, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
  }
  return null;
}
function derive(x, depth) {
  const kids = els(x).filter(c => !isBgWrap(c));
  const bgw = els(x).filter(c => isBgWrap(c));
  if (kids.length < 2 || kids.some(c => !c.id || !META[c.id])) return null;
  if (!kids.some(c => /[A-Za-z]{3}/.test(textOf(c)))) return null;
  const items = kids.map(c => ({ c, ...META[c.id] }));
  const tree = xycut(items);
  if (!tree || !tree.group) return null;
  const mm = META[x.id];
  const clips = x.cls.some(t => /^overflow-(clip|hidden)$/.test(t));
  const outside = items.some(b => b.x < -2 || b.y < -2 || b.x + b.w > mm.w + 2 || b.y + b.h > mm.h + 2);
  if (outside || (clips && items.some(b => b.x + b.w > mm.w || b.y + b.h > mm.h))) {
    const out = [];
    for (const b of items) { const r = classify(b.c, depth + 1); if (!r) return null; out.push({ ...r, absBox: b }); }
    let bg = null; const deco = [];
    for (const w of bgw) { if (hasImg(w) || hasComp(w)) bg = { mode: 'bg' }; else deco.push({ ...w, k: 'deco' }); }
    return { ...x, k: 'layout', absMode: true, kids: [...deco, ...out], bg, box: { x: 0, y: 0, w: mm.w, h: mm.h, root: true } };
  }

  function build(g) {
    if (!g.group) { const r = classify(g.c, depth + 1); if (!r) throw 0; return { ...r, box: g, ownBox: r.box }; }
    return { k: 'layout', synthetic: true, dir: g.dir, box: g, kids: g.kids.map(build), cls: [], attrs: {} };
  }
  let built; try { built = build(tree); } catch (e) { return null; }
  const m = META[x.id];
  let bg = null; const deco = [];
  for (const w of bgw) { if (hasImg(w) || hasComp(w)) bg = { mode: 'bg' }; else deco.push({ ...w, k: 'deco' }); }
  return { ...x, k: 'layout', derivedDir: 'col', kids: [...deco, built], bg, box: { x: 0, y: 0, w: m.w, h: m.h, root: true } };
}
// ---------- tailwind -> css ----------
const PX = 15.12; // 1512px design width -> vw factor
function arb(t) { const m = t.match(/\[(.*)\]$/); return m ? m[1].replace(/_/g, ' ') : null; }
const isColor = v => /^(#|rgb|hsl|var\(|color:)/.test(v) && !/^var\(--[^,]*,\s*[\d.]+px/.test(v);
const colorVal = v => v.replace(/^color:/, '');
function fontFromFigma(v) {
  const s = v.replace(/^'|'$/g, '');
  const [fam, styleRaw = 'Regular'] = s.split(':');
  const st = styleRaw.replace(/ /g, '').toLowerCase();
  const W = { thin: 100, extralight: 200, light: 300, regular: 400, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900, heavy: 900 };
  let w = 400; for (const k of Object.keys(W).sort((a, b) => b.length - a.length)) if (st.includes(k)) { w = W[k]; break; }
  if (/^\d+pt/.test(st)) { w = st.includes('regular') ? 400 : w; }
  return { fam: fam.trim(), w, italic: st.includes('italic') };
}
const FONTS = {};
function famStack(fam) {
  if (/^(SF Pro|SF Pro Text|SF Pro Display|Helvetica|Helvetica Neue|Avenir)/.test(fam)) return `-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif`;
  if (/Mono/.test(fam)) return `'${fam}', ui-monospace, monospace`;
  return `'${fam}', system-ui, -apple-system, 'Segoe UI', sans-serif`;
}
function scaleLen(v, kind) { // px number -> clamp string for responsive scaling
  if (v < 32) return v + 'px';
  const lo = kind === 'x' ? Math.min(v, 20) : Math.max(kind === 'y' ? 16 : 12, Math.round(v * 0.3));
  return `clamp(${lo}px, ${(v / PX).toFixed(3)}vw, ${v}px)`;
}
function len(v, scale, kind) { // value string
  const m = v.match(/^(-?[\d.]+)px$/);
  if (m && scale) return scaleLen(parseFloat(m[1]), kind);
  return v;
}
function twToCss(cls, ctx = {}) {
  const s = {}; const tf = []; const flags = new Set();
  const pad = [null, null, null, null];
  for (const t of cls) {
    let v = arb(t);
    if (t.startsWith('[') && t.endsWith(']')) { const kv = t.slice(1, -1).replace(/_/g, ' '); const i = kv.indexOf(':'); s[kv.slice(0, i)] = kv.slice(i + 1); continue; }
    // display / position
    if (t === 'flex') { s.display = 'flex'; continue; }
    if (t === 'grid') { s.display = 'grid'; continue; }
    if (t === 'inline-grid') { s.display = 'inline-grid'; continue; }
    if (t === 'contents') { s.display = 'contents'; continue; }
    if (t === 'block') { s.display = 'block'; continue; }
    if (t === 'hidden') { s.display = 'none'; continue; }
    if (['relative', 'absolute', 'sticky', 'fixed'].includes(t)) { s.position = t; continue; }
    if (t === 'flex-col') { s['flex-direction'] = 'column'; continue; }
    if (t === 'flex-row') { s['flex-direction'] = 'row'; continue; }
    if (t === 'flex-wrap') { s['flex-wrap'] = 'wrap'; continue; }
    if (t === 'shrink-0') { s['flex-shrink'] = '0'; continue; }
    if (t === 'flex-none') { s.flex = 'none'; continue; }
    if (t.startsWith('flex-[')) { s.flex = v; continue; }
    if (t === 'self-stretch') { s['align-self'] = 'stretch'; continue; }
    if (t.startsWith('items-')) { s['align-items'] = { start: 'flex-start', end: 'flex-end', center: 'center', baseline: 'baseline', stretch: 'stretch' }[t.slice(6)]; continue; }
    if (t.startsWith('justify-')) { s['justify-content'] = { start: 'flex-start', end: 'flex-end', center: 'center', between: 'space-between', around: 'space-around' }[t.slice(8)]; continue; }
    if (t === 'content-start') { s['align-content'] = 'flex-start'; continue; }
    if (t === 'content-stretch') continue;
    if (t === 'place-items-start') { s['place-items'] = 'start'; continue; }
    if (t.startsWith('grid-cols-[')) { s['grid-template-columns'] = v; continue; }
    if (t.startsWith('grid-rows-[')) { s['grid-template-rows'] = v; continue; }
    if (t === 'col-1') { s['grid-column'] = '1'; continue; }
    if (t === 'row-1') { s['grid-row'] = '1'; continue; }
    if (t.startsWith('gap-x-[')) { s['column-gap'] = len(v, 1); continue; }
    if (t.startsWith('gap-y-[')) { s['row-gap'] = len(v, 1); continue; }
    if (t === 'gap-y-0') { s['row-gap'] = '0'; continue; }
    if (t.startsWith('gap-[')) { s.gap = len(v, 1); continue; }
    // sizing
    const sizeK = { 'w': 'width', 'h': 'height', 'min-w': 'min-width', 'min-h': 'min-height', 'max-w': 'max-width', 'max-h': 'max-height' };
    let m;
    if ((m = t.match(/^(min-w|min-h|max-w|max-h|w|h|size)-(.*)$/))) {
      const k = m[1], rest = m[2];
      let val = v ?? ({ full: '100%', px: '1px', '0': '0', auto: 'auto', fit: 'fit-content' })[rest] ?? (rest.includes('/') ? (eval(rest) * 100) + '%' : null);
      if (val == null) { flags.add('unk:' + t); continue; }
      if (k === 'size') { s.width = val; s.height = val; } else s[sizeK[k]] = val;
      continue;
    }
    if (t.startsWith('aspect-[')) { s['aspect-ratio'] = v.replace('/', ' / '); continue; }
    // spacing
    if ((m = t.match(/^(-?)(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|ms|me)-(.*)$/))) {
      const neg = m[1] === '-'; const k = m[2]; let val = v ?? (m[3] === '0' ? '0' : m[3] === 'px' ? '1px' : m[3] === 'auto' ? 'auto' : null);
      if (val == null) { flags.add('unk:' + t); continue; }
      if (neg) val = '-' + val;
      const isP = k[0] === 'p';
      const base = isP ? 'padding' : 'margin';
      const map = { '': ['top', 'right', 'bottom', 'left'], x: ['right', 'left'], y: ['top', 'bottom'], t: ['top'], r: ['right'], b: ['bottom'], l: ['left'], s: ['inline-start'], e: ['inline-end'] };
      for (const side of map[k.slice(1)]) s[`${base}-${side}`] = isP ? len(val, 1, /left|right|inline/.test(side) ? 'x' : 'y') : val;
      continue;
    }
    // inset / position
    if ((m = t.match(/^(-?)(inset|inset-x|inset-y|top|left|right|bottom)-(.*)$/))) {
      let val = v ?? ({ '0': '0', px: '1px', full: '100%' })[m[3]] ?? (m[3].includes('/') ? (eval(m[3]) * 100) + '%' : null);
      if (val == null) { flags.add('unk:' + t); continue; }
      if (m[1]) val = '-' + val;
      if (m[2] === 'inset') { const p = val.split(' '); const [a, b = a, c = a, d = b] = p; s.top = a; s.right = b; s.bottom = c; s.left = d; }
      else if (m[2] === 'inset-x') { s.left = val; s.right = val; }
      else if (m[2] === 'inset-y') { s.top = val; s.bottom = val; }
      else s[m[2]] = val;
      continue;
    }
    if ((m = t.match(/^(-?)translate-([xy])-(.*)$/))) { const val = v ?? (m[3] === 'full' ? '100%' : (eval(m[3]) * 100) + '%'); tf.push(`translate${m[2].toUpperCase()}(${m[1]}${val})`); continue; }
    if ((m = t.match(/^(-?)rotate-(.*)$/))) { const val = v ?? m[2] + 'deg'; tf.push(`rotate(${m[1]}${val})`); continue; }
    if ((m = t.match(/^(-?)skew-([xy])-(.*)$/))) { tf.push(`skew${m[2].toUpperCase()}(${m[1]}${v ?? m[3] + 'deg'})`); continue; }
    if ((m = t.match(/^(-?)scale-([xy])-(.*)$/))) { tf.push(`scale${m[2].toUpperCase()}(${m[1]}${parseInt(m[3]) / 100})`); continue; }
    if (t.startsWith('transform-[')) { tf.push(v); continue; }
    if (t.startsWith('z-[')) { s['z-index'] = v; continue; }
    if (t === 'isolate') { s.isolation = 'isolate'; continue; }
    // typography
    if (/^font-\[\d+\]$/.test(t)) { s['font-weight'] = v; continue; }
    if (t.startsWith('font-[family-name:')) { const mm = v.match(/var\([^,]+,\s*'?([^')]+)'?\)/); if (mm) { const f = fontFromFigma(mm[1]); s['font-family'] = famStack(f.fam); if (!s['font-weight']) s['font-weight'] = f.w; (FONTS[f.fam] ||= new Set()).add(String(f.w)); } continue; }
    if (t.startsWith("font-['") || t.startsWith('font-[')) { const f = fontFromFigma(v); s['font-family'] = famStack(f.fam); s['font-weight'] = f.w; if (f.italic) s['font-style'] = 'italic'; (FONTS[f.fam] ||= new Set()).add(f.w + (f.italic ? 'i' : '')); continue; }
    if (['font-normal', 'font-medium', 'font-semibold', 'font-bold', 'font-extrabold', 'font-black', 'font-light'].includes(t)) { if (!s['font-weight']) s['font-weight'] = { 'font-normal': 400, 'font-medium': 500, 'font-semibold': 600, 'font-bold': 700, 'font-extrabold': 800, 'font-black': 900, 'font-light': 300 }[t]; continue; }
    if (t === 'italic') { s['font-style'] = 'italic'; continue; }
    if (t === 'not-italic') { continue; }
    if (t.startsWith('text-[')) { if (isColor(v)) s.color = colorVal(v); else s['font-size'] = v; continue; }
    if (t === 'text-white') { s.color = '#fff'; continue; }
    if (t === 'text-black') { s.color = '#000'; continue; }
    if (t === 'text-transparent') { s.color = 'transparent'; continue; }
    if (['text-center', 'text-left', 'text-right'].includes(t)) { s['text-align'] = t.slice(5); continue; }
    if (t.startsWith('leading-[')) { s['line-height'] = v === '0' ? '0' : v; continue; }
    if (t === 'leading-none') { s['line-height'] = '1'; continue; }
    if (t.startsWith('tracking-[')) { s['letter-spacing'] = v; continue; }
    if (t.startsWith('whitespace-')) { s['white-space'] = t.slice(11); continue; }
    if (['uppercase', 'lowercase', 'capitalize'].includes(t)) { s['text-transform'] = t; continue; }
    if (t === 'text-ellipsis') { s['text-overflow'] = 'ellipsis'; continue; }
    if (t === 'list-disc') { s['list-style'] = 'disc'; continue; }
    if (t.startsWith('text-shadow-[')) { s['text-shadow'] = v; continue; }
    if (t === 'underline') { s['text-decoration'] = 'underline'; continue; }
    if (t === 'line-through') { s['text-decoration'] = 'line-through'; continue; }
    // background
    if (t.startsWith('bg-[')) { if (v.startsWith('url(')) s['background-image'] = v; else s['background-color'] = colorVal(v); continue; }
    if (t === 'bg-white') { s['background-color'] = '#fff'; continue; }
    if (t === 'bg-black') { s['background-color'] = '#000'; continue; }
    if (t.startsWith('bg-gradient-to-')) { ctx.grad = { dir: { t: 'to top', b: 'to bottom', l: 'to left', r: 'to right' }[t.slice(15)] }; continue; }
    if ((m = t.match(/^(from|via|to)-(.*)$/)) && !t.startsWith('to-1')) { ctx.stops ||= {}; ctx.stops[m[1]] = v ? colorVal(v) : { white: '#fff', black: '#000' }[m[2]]; continue; }
    if (t === 'bg-clip-text') { s['-webkit-background-clip'] = 'text'; s['background-clip'] = 'text'; continue; }
    // borders
    if (t === 'border') { s['border-width'] = '1px'; continue; }
    if ((m = t.match(/^border-(\d+)$/))) { s['border-width'] = m[1] + 'px'; continue; }
    if (t === 'border-solid') { s['border-style'] = 'solid'; continue; }
    if (t === 'border-dashed') { s['border-style'] = 'dashed'; continue; }
    if (t === 'border-white') { s['border-color'] = '#fff'; continue; }
    if (t === 'border-black') { s['border-color'] = '#000'; continue; }
    if ((m = t.match(/^border-([trbl])-\[/))) { const side = { t: 'top', r: 'right', b: 'bottom', l: 'left' }[m[1]]; if (isColor(v)) s[`border-${side}-color`] = colorVal(v); else s[`border-${side}-width`] = v; continue; }
    if ((m = t.match(/^border-([trbl])$/))) { s[`border-${{ t: 'top', r: 'right', b: 'bottom', l: 'left' }[m[1]]}-width`] = '1px'; continue; }
    if (t.startsWith('border-[')) { if (isColor(v)) s['border-color'] = colorVal(v); else s['border-width'] = v; continue; }
    if ((m = t.match(/^rounded-(tl|tr|bl|br)-\[/))) { s[`border-${{ tl: 'top-left', tr: 'top-right', bl: 'bottom-left', br: 'bottom-right' }[m[1]]}-radius`] = v; continue; }
    if (t.startsWith('rounded-[')) { s['border-radius'] = v; continue; }
    if (t === 'rounded-full') { s['border-radius'] = '9999px'; continue; }
    // effects
    if (t.startsWith('shadow-[')) { s['box-shadow'] = v; continue; }
    if (t.startsWith('drop-shadow-[')) { s.filter = (s.filter ? s.filter + ' ' : '') + `drop-shadow(${v})`; continue; }
    if (t.startsWith('blur-[')) { s.filter = (s.filter ? s.filter + ' ' : '') + `blur(${v})`; continue; }
    if (t.startsWith('backdrop-blur-[')) { s['backdrop-filter'] = `blur(${v})`; s['-webkit-backdrop-filter'] = `blur(${v})`; continue; }
    if ((m = t.match(/^opacity-(\d+)$/))) { s.opacity = parseInt(m[1]) / 100; continue; }
    if (t.startsWith('mix-blend-')) { s['mix-blend-mode'] = t.slice(10); continue; }
    if (t.startsWith('overflow-')) { const r = t.slice(9); const val = r.replace(/^[xy]-/, ''); const vv = val === 'clip' ? 'clip' : val; if (r.startsWith('x-')) s['overflow-x'] = vv; else if (r.startsWith('y-')) s['overflow-y'] = vv; else s.overflow = vv; continue; }
    if (t === 'pointer-events-none') { s['pointer-events'] = 'none'; continue; }
    if (t === 'pointer-events-auto' || t === 'cursor-pointer') continue;
    if (t.startsWith('object-')) { s['object-fit'] = t.slice(7); continue; }
    if (t === 'max-w-none' || t === 'transform-3d') continue;
    if (t.startsWith('mask-')) continue;
    flags.add('unk:' + t);
  }
  if (ctx.grad && ctx.stops) {
    const st = [ctx.stops.from, ctx.stops.via, ctx.stops.to].filter(Boolean);
    s['background-image'] = `linear-gradient(${ctx.grad.dir}, ${st.join(', ')})`;
  }
  if (tf.length) s.transform = tf.join(' ');
  return { s, flags };
}
const styleStr = s => Object.entries(s).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}:${v}`).join(';');
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- emit ----------
const UNK = {};
let PLACE = null;
function css(x, extra = {}) {
  const { s, flags } = twToCss(x.cls);
  for (const f of flags) UNK[f] = (UNK[f] || 0) + 1;
  if (x.derived) { for (const k of POSK) delete s[k]; s.position = 'relative'; if (x.derivedPlace) Object.assign(s, x.derivedPlace); }
  return Object.assign(s, extra);
}
function respText(s) {
  // scale big font sizes; convert px line-height to unitless; px tracking -> em
  const fs = parseFloat(s['font-size']);
  if (fs && /px$/.test(s['font-size'])) {
    if (/px$/.test(s['line-height'] || '')) s['line-height'] = (parseFloat(s['line-height']) / fs).toFixed(3);
    if (/px$/.test(s['letter-spacing'] || '')) s['letter-spacing'] = (parseFloat(s['letter-spacing']) / fs).toFixed(4) + 'em';
    if (fs >= 28) s['font-size'] = `clamp(${Math.max(20, Math.round(fs * 0.62))}px, ${(fs / PX).toFixed(3)}vw, ${fs}px)`;
  }
  return s;
}
function emitTextKids(x) {
  return x.kids.map(k => {
    if (k.text !== undefined) return esc(k.text);
    if (k.tag === 'br') return '<br>';
    const s = respText(css(k));
    const tag = ['p', 'span', 'ul', 'ol', 'li', 'a'].includes(k.tag) ? k.tag : 'span';
    return `<${tag}${Object.keys(s).length ? ` style="${styleStr(s)}"` : ''}>${emitTextKids(k)}</${tag}>`;
  }).join('');
}
const LEAVES = [];
function sizeOf(id) { const m = META[id]; return m ? { w: m.w, h: m.h } : null; }
const POSK = ['position', 'top', 'left', 'right', 'bottom', 'transform'];
function emit(x, parent, place) {
  const cls = [];

  if (x.k === 'deco') { const s = css(x); return `<div style="${styleStr(s)}"></div>`; }
  if (x.k === 'text') {
    const s = respText(css(x));
    const m = META[x.id];
    if (s['white-space'] === 'nowrap' && m && m.w > 260) cls.push('nw');
    if (s.width && /px$/.test(s.width)) { s['max-width'] = '100%'; }
    const tag = x.tag === 'p' ? 'p' : 'div';
    return `<${tag} data-id="${x.id}"${cls.length ? ` class="${cls.join(' ')}"` : ''} style="${styleStr(s)}">${emitTextKids(x)}</${tag}>`;
  }
  if (x.k === 'leaf') {
    const s = css(x);
    const sz = sizeOf(x.id) || { w: parseFloat(s.width) || 0, h: parseFloat(s.height) || 0 };
    LEAVES.push({ id: x.id, name: x.name || '', w: sz.w, h: sz.h, mode: 'node' });
    const keep = {};
    for (const k of ['position', 'top', 'left', 'right', 'bottom', 'transform', 'flex', 'flex-shrink', 'align-self', 'z-index', 'grid-column', 'grid-row', 'margin-top', 'margin-left', 'margin-bottom', 'margin-right', 'opacity', 'mix-blend-mode']) if (s[k] !== undefined) keep[k] = s[k];
    if (keep.position !== 'absolute') keep.position = 'relative';
    const fillW = s.width === '100%' || (s.flex && s.flex.startsWith('1'));
    keep.width = fillW ? '100%' : sz.w + 'px';
    if (!fillW) keep['max-width'] = '100%';
    keep['aspect-ratio'] = `${+sz.w.toFixed(2)} / ${+sz.h.toFixed(2)}`;
    if (keep.flex && keep.flex.startsWith('1')) keep['min-width'] = '0';
    return `<div class="lf" data-leaf="${x.id}" style="${styleStr(keep)}"></div>`;
  }
  // layout
  const s = css(x);
  const m = x.synthetic ? x.box : META[x.id];
  if (x.absMode) {
    for (const k of ['display', 'flex-direction', 'gap', 'align-items', 'justify-content', 'min-height']) delete s[k];
    s.position = 'relative'; s.width = m.w + 'px'; s.height = m.h + 'px'; s['flex-shrink'] = '0';
    const inner = x.kids.map(k => {
      if (!k.absBox) return emit(k, {});
      const b = k.absBox;
      return emit({ ...k, derived: true, derivedPlace: { position: 'absolute', left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', 'max-width': 'none', margin: '0' } }, {});
    }).join('\n');
    if (x.bg) { LEAVES.push({ id: x.id, name: x.name || '', w: m.w, h: m.h, mode: 'bg' }); }
    return `<div data-id="${x.id}" data-dw="${m.w}"${x.bg ? ` class="bgl" data-bg="${x.id}"` : ''} style="${styleStr(s)}">\n${inner}\n</div>`;
  }
  if (x.synthetic) { s.display = 'flex'; s['flex-direction'] = x.dir === 'col' ? 'column' : 'row'; s['align-items'] = 'flex-start'; s.position = 'relative'; }
  if (x.derivedDir) {
    delete s.height;
    s.display = 'flex'; s['flex-direction'] = 'column'; s['align-items'] = 'flex-start';
    if (!s.width) s.width = m.w + 'px';
    s['min-height'] = m.h + 'px';
  }
  const isRow = s.display === 'flex' && s['flex-direction'] !== 'column';
  // widths: fixed px -> max-width
  if (s.width && /px$/.test(s.width) && parseFloat(s.width) > 120) { s['max-width'] = '100%'; if (parent && parent.isRow) { s['flex-shrink'] = '1'; s['min-width'] = '0'; } }
  // heights: fixed -> min-height for layout containers (keep small fixed ones)
  if (s.height && /px$/.test(s.height) && parseFloat(s.height) > 60 && s.overflow !== 'clip') { s['min-height'] = s.height; delete s.height; }
  if (s.height && /px$/.test(s.height) && parseFloat(s.height) > 60 && !x.absMode) cls.push('fh');
  const kidsEl = x.kids.filter(k => k.k !== 'deco');
  if ((isRow || (x.synthetic && x.dir === 'row')) && m && m.w >= 600 && kidsEl.length >= 2) {
    const wide = kidsEl.filter(k => ((k.box) || META[k.id] || {}).w >= 140).length;
    if (wide >= 2) cls.push('stk');
  }
  if (x.bg) { LEAVES.push({ id: x.id, name: x.name || '', w: m ? m.w : 0, h: m ? m.h : 0, mode: 'bg' }); cls.push('bgl'); }
  const ctxp = { isRow: isRow || (x.synthetic && x.dir === 'row') };
  let prev = null;
  const dirc = x.synthetic ? x.dir : (x.derivedDir ? 'col' : null);
  const inner = x.kids.map(k => {
    if (dirc && k.box) {
      const b = k.box; const o = x.ownBox || x.box; const sp = {};
      const L = v => v < 0 ? v + 'px' : scaleLen(v);
      if (dirc === 'col') { sp['margin-top'] = L(Math.round(b.y - (prev ? prev.y + prev.h : o.root ? 0 : o.y))); sp['margin-left'] = L(Math.round(b.x - (o.root ? 0 : o.x))); }
      else { sp['margin-left'] = L(Math.round(b.x - (prev ? prev.x + prev.w : o.root ? 0 : o.x))); sp['margin-top'] = L(Math.round(b.y - (o.root ? 0 : o.y))); }
      prev = b;
      if (k.k !== 'leaf') { sp.width = Math.round(b.w) + 'px'; sp['max-width'] = '100%'; sp['flex-shrink'] = '0'; }
      return emit({ ...k, derived: true, derivedPlace: sp }, ctxp);
    }
    return emit(k, ctxp);
  }).join('\n');
  return `<div${x.id ? ` data-id="${x.id}"` : ''}${cls.length ? ` class="${cls.join(' ')}"` : ''}${x.bg ? ` data-bg="${x.id}"` : ''} style="${styleStr(s)}">\n${inner}\n</div>`;
}

function stats(t, acc = { text: 0, layout: 0, leaf: 0, chars: 0 }) {
  acc[t.k] = (acc[t.k] || 0) + 1;
  if (t.k === 'text') acc.chars += textOf(t).length;
  if (t.k === 'layout') t.kids.forEach(k => stats(k, acc));
  return acc;
}
function leafChars(t, acc = []) {
  if (t.k === 'leaf') { const c = textOf(t).length; if (c > 40) acc.push([t.id, t.name, c, textOf(t).slice(0, 80)]); }
  if (t.k === 'layout') t.kids.forEach(k => leafChars(k, acc));
  return acc;
}
module.exports = { loadPage, classify, emit, stats, leafChars, LEAVES, UNK, FONTS, META, textOf };

if (require.main === module) {
  const pages = { home: '21:5529', maidan: '21:5954', tohands: '21:10647', 'zo-astro': '21:14814', instijunta: '21:19599' };
  const out = {};
  fs.mkdirSync(__dirname + '/out', { recursive: true });
  for (const [p, rid] of Object.entries(pages)) {
    const tree = loadPage(`/home/claude/v2/ctx/${p}.txt`, rid);
    const c = classify(tree);
    const before = LEAVES.length;
    const html = emit(c, null);
    fs.writeFileSync(`${__dirname}/out/${p}.body.html`, html);
    out[p] = { leaves: LEAVES.slice(before), stats: stats(c), rasterText: leafChars(c) };
    console.log(p, JSON.stringify(out[p].stats), 'leaves', out[p].leaves.length);
  }
  fs.writeFileSync(__dirname + '/out/leaves.json', JSON.stringify(out, null, 1));
  console.log('UNKNOWN', JSON.stringify(UNK));
  console.log('FONTS', JSON.stringify(Object.fromEntries(Object.entries(FONTS).map(([k, v]) => [k, [...v]]))));
}
