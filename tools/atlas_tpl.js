const PAGE_KEY = '__KEY__';
const LEAVES = __LEAVES__; // [id, mode]
const SCALE = 2, AW = 4000, AHMAX = 11000, GAP = 6;
let page = figma.root.children.find(p => p.name === '_web-export (temp)');
if (!page) { page = figma.createPage(); page.name = '_web-export (temp)'; }
await figma.setCurrentPageAsync(page);
for (const old of page.children.filter(n => n.name.startsWith(`atlas ${PAGE_KEY} `))) old.remove();
const startX = page.children.reduce((m, n) => Math.max(m, n.x + n.width), 0) + 500;
const atlases = []; let A = null, cx = 0, cy = 0, shelfH = 0;
function newAtlas() {
  A = figma.createFrame(); A.name = `atlas ${PAGE_KEY} ${atlases.length}`; A.fills = [{type:'SOLID',color:{r:1,g:1,b:1}}]; A.clipsContent = false;
  A.x = startX + atlases.length * (AW + 200); A.y = 0; A.resize(AW, 30000);
  atlases.push({ node: A, h: 0 }); cx = 0; cy = 0; shelfH = 0;
}
newAtlas();
const out = []; const errs = [];
// sort big-first by height for better packing
const items = [];
for (const [id, mode] of LEAVES) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { errs.push(id + ':missing'); continue; }
  let c;
  try { c = n.clone(); } catch (e) { errs.push(id + ':clone ' + e.message); continue; }
  A.appendChild(c);
  if (mode === 'bg') {
    if ('children' in c) for (const ch of [...c.children]) ch.remove();
    if ('strokes' in c) c.strokes = [];
    if ('effects' in c) c.effects = [];
    if ('cornerRadius' in c && typeof c.cornerRadius === 'number') c.cornerRadius = 0;
  }
  if ('layoutPositioning' in c && c.layoutPositioning === 'ABSOLUTE') { try { c.layoutPositioning = 'AUTO'; } catch (e) {} }
  try { c.rescale(SCALE); } catch (e) { errs.push(id + ':rescale ' + e.message); }
  c.x = 0; c.y = 0;
  items.push({ id, c });
}
const meas = items.map(it => {
  const ab = A.absoluteTransform; const ax = ab[0][2], ay = ab[1][2];
  const rb = it.c.absoluteRenderBounds || it.c.absoluteBoundingBox; const bb = it.c.absoluteBoundingBox;
  return { ...it, ox: rb.x - ax, oy: rb.y - ay, rw: Math.ceil(rb.width), rh: Math.ceil(rb.height), bdx: bb.x - rb.x, bdy: bb.y - rb.y, bw: bb.width, bh: bb.height };
});
meas.sort((a, b) => b.rh - a.rh);
for (const m of meas) {
  if (cx + m.rw > AW) { cx = 0; cy += shelfH + GAP; shelfH = 0; }
  if (cy + m.rh > AHMAX && cy > 0) { atlases[atlases.length - 1].h = cy; newAtlas(); }
  if (m.c.parent !== A) A.appendChild(m.c);
  m.c.x = Math.round(cx - m.ox); m.c.y = Math.round(cy - m.oy);
  const px = cx, py = cy;
  cx += m.rw + GAP; shelfH = Math.max(shelfH, m.rh);
  out.push([m.id, atlases.length - 1, px, py, m.rw, m.rh, +m.bdx.toFixed(1), +m.bdy.toFixed(1), +m.bw.toFixed(1), +m.bh.toFixed(1)]);
}
atlases[atlases.length - 1].h = cy + shelfH;
// shift: items placed by rounding; recompute exact render positions
for (const r of out) {
  const it = meas.find(m => m.id === r[0]);
  const at = atlases[r[1]].node; const ab = at.absoluteTransform;
  const rb = it.c.absoluteRenderBounds || it.c.absoluteBoundingBox;
  r[2] = +(rb.x - ab[0][2]).toFixed(1); r[3] = +(rb.y - ab[1][2]).toFixed(1);
}
for (const a of atlases) { a.node.resize(AW, Math.max(1, Math.ceil(a.h))); a.node.clipsContent = true; }
return JSON.stringify({ atlases: atlases.map(a => [a.node.id, AW, Math.ceil(a.h)]), out, errs });
