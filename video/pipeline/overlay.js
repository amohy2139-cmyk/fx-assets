// Slipper ads overlay. Deterministic: every frame depends only on t + plan/vN.json.
// Arabic: whole words only, RTL, no letter-spacing.
import { loadFont, setArabic, clamp01, easeOutCubic } from './arabic.js';

const W = 1080, H = 1920;
const C = { ink: '#1C1917', ink2: '#57534E', cream: '#FAF8F5', gold: '#E3B66A', gold2: '#C8913A', leather: '#7A4416', red: '#E5484D', ok: '#3FB27F', white: '#FFFFFF' };
const F = 'Alexandria';
let P, ctx, IM = {};

const easeOutBack = u => { u = clamp01(u); const c = 1.6; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const win = (t, a, b, fi = 0.2, fo = 0.16) => clamp01((t - a) / fi) * (b == null ? 1 : clamp01((b - t) / fo));
const lerp = (a, b, u) => a + (b - a) * u;
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function shadow(b = 30, y = 14, a = 0.35) { ctx.shadowColor = `rgba(0,0,0,${a})`; ctx.shadowBlur = b; ctx.shadowOffsetY = y; }
function noShadow() { ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; }

function icon(name, cx, cy, size, color, lw = 2.2) {
  ctx.save(); ctx.translate(cx - size / 2, cy - size / 2); ctx.scale(size / 24, size / 24);
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const S = d => ctx.stroke(new Path2D(d));
  if (name === 'shield') { S('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'); S('M9 12l2 2 4-4'); }
  if (name === 'layers') { S('M12 3l9 5-9 5-9-5z'); S('M3 13l9 5 9-5'); S('M3 17.5l9 4.5 9-4.5'); }
  if (name === 'stitch') { S('M3 6h18M3 18h18'); S('M3 12h3M9 12h3M15 12h3M21 12h0'); }
  if (name === 'check') { S('M20 6L9 17l-5-5'); }
  if (name === 'x') { S('M6 6l12 12M18 6L6 18'); }
  if (name === 'truck') { S('M2 6h12v10H2z'); S('M14 9h4l3 3v4h-7'); ctx.beginPath(); ctx.arc(6.5, 17.5, 1.9, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(17, 17.5, 1.9, 0, 7); ctx.stroke(); }
  if (name === 'cash') { S('M2 6h20v12H2z'); ctx.beginPath(); ctx.arc(12, 12, 2.6, 0, 7); ctx.stroke(); }
  if (name === 'eye') { S('M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z'); ctx.beginPath(); ctx.arc(12, 12, 3, 0, 7); ctx.stroke(); }
  if (name === 'down') { S('M12 4v15'); S('M6 13l6 6 6-6'); }
  if (name === 'loop') { S('M17 2l4 4-4 4'); S('M3 11V9a3 3 0 0 1 3-3h15'); S('M7 22l-4-4 4-4'); S('M21 13v2a3 3 0 0 1-3 3H3'); }
  if (name === 'cal') { S('M3 5h18v16H3z'); S('M3 10h18M8 3v4M16 3v4'); }
  if (name === 'sun') { ctx.beginPath(); ctx.arc(12, 12, 4, 0, 7); ctx.stroke(); S('M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4'); }
  if (name === 'bolt') { S('M13 2L4 14h7l-1 8 9-12h-7z'); }
  if (name === 'brush') { S('M4 20l7-7'); S('M11 13l3-3 6 6-3 3z'); S('M14 16l-2 4M17 13l4-2'); }
  if (name === 'noplug') { S('M9 2v5M15 2v5'); S('M6 7h12v4a6 6 0 0 1-12 0z'); S('M12 17v5'); S('M3 3l18 18'); }
  if (name === 'cup') { S('M6 4h12l-1.5 16h-9z'); S('M7 9h10'); }
  if (name === 'clock') { ctx.beginPath(); ctx.arc(12, 12, 9, 0, 7); ctx.stroke(); S('M12 7v5l3 2'); }
  if (name === 'bulb') { S('M9 18h6M10 21h4'); S('M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z'); }
  if (name === 'usb') { S('M12 2v14'); S('M9 5l3-3 3 3'); S('M12 12l-4-2V8'); S('M12 14l4-2V9'); ctx.beginPath(); ctx.arc(12, 19, 2.5, 0, 7); ctx.stroke(); }
  if (name === 'ruler') { S('M3 17L17 3l4 4L7 21z'); S('M7 13l2 2M10 10l2 2M13 7l2 2'); }
  if (name === 'flame') { S('M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-5 5-5 8-1-1-2-2-2-3-1 2-2 4-2 7 0 4 3 7 7 7z'); }
  if (name === 'moon') { S('M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z'); }
  ctx.restore();
}
// simple sandal glyph (top view), w ~ size
function sandal(cx, cy, s, fill, strap) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s / 100, s / 100);
  ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(0, -78); ctx.bezierCurveTo(46, -78, 44, 10, 34, 40); ctx.bezierCurveTo(28, 70, -28, 70, -34, 40); ctx.bezierCurveTo(-44, 10, -46, -78, 0, -78); ctx.fill();
  ctx.fillStyle = strap; rr(-46, -40, 92, 26, 10); ctx.fill(); rr(-46, 0, 92, 26, 10); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)'; rr(14, -30, 12, 14, 3); ctx.fill(); rr(14, 8, 12, 14, 3); ctx.fill();
  ctx.restore();
}

function text(str, x, y, { size = 60, weight = 800, color = C.white, align = 'center', sh = true } = {}) {
  setArabic(ctx, { family: F, size, weight, align }); ctx.textBaseline = 'middle';
  if (sh) shadow(18, 6, 0.45); ctx.fillStyle = color; ctx.fillText(str, x, y + size * 0.06); noShadow();
  return ctx.measureText(str).width;
}
function pill(str, cx, cy, { size = 50, fg = C.ink, bg = C.white, ico = null, icoColor = null, padX = 0.6 } = {}) {
  setArabic(ctx, { family: F, size, weight: 800 });
  const tw = ctx.measureText(str).width, is = ico ? size * 1.05 : 0, gap = ico ? size * 0.35 : 0;
  const w = tw + is + gap + size * padX * 2, h = size * 1.9;
  shadow(26, 10, 0.3); ctx.fillStyle = bg; rr(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill(); noShadow();
  const right = cx + w / 2 - size * padX;
  if (ico) icon(ico, right - is / 2, cy, is, icoColor || fg, 2.6);
  ctx.fillStyle = fg; ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(str, right - is - gap, cy + size * 0.06);
  return w;
}
function pop(t, t0, d = 0.32) { return easeOutBack(clamp01((t - t0) / d)); }

// ---------- captions (word pop, gold highlight, optional strike) ----------
function caption(t, c) {
  const [t0, t1, str, gold, fl] = c; const a = win(t, t0, t1, 0.12, 0.12); if (a <= 0) return;
  const words = str.split(' '), goldSet = new Set((gold || '').split(' ').filter(Boolean));
  const size = 62, y = 1430; setArabic(ctx, { family: F, size, weight: 800 });
  const sp = ctx.measureText(' ').width, ws = words.map(w => ctx.measureText(w).width);
  const full = ws.reduce((x, y) => x + y, 0) + sp * (words.length - 1); let lines = [words.map((_, i) => i)];
  if (full > 900) { let best = 1e9, bk = 1; for (let k = 1; k < words.length; k++) { const a = ws.slice(0, k).reduce((x, y) => x + y, 0) + sp * (k - 1), b = full - a - sp, m = Math.max(a, b); if (m < best) { best = m; bk = k; } }
    lines = [words.map((_, i) => i).slice(0, bk), words.map((_, i) => i).slice(bk)]; }
  const lh = size * 1.45, boxH = lines.length * lh + size * 0.7, widest = Math.max(...lines.map(l => l.reduce((s, i) => s + ws[i], 0) + sp * (l.length - 1)));
  const top = y - boxH / 2;
  ctx.save(); ctx.globalAlpha = a; const sc = lerp(0.92, 1, easeOutCubic((t - t0) / 0.18));
  ctx.translate(W / 2, y); ctx.scale(sc, sc); ctx.translate(-W / 2, -y);
  shadow(30, 12, 0.35); ctx.fillStyle = 'rgba(28,25,23,0.86)'; rr(W / 2 - widest / 2 - 40, top, widest + 80, boxH, 34); ctx.fill(); noShadow();
  const n = words.length, span = Math.min(0.9, (t1 - t0) * 0.55);
  lines.forEach((l, li) => {
    const tot = l.reduce((s, i) => s + ws[i], 0) + sp * (l.length - 1); let right = W / 2 + tot / 2;
    const yy = top + size * 0.35 + lh * (li + 0.5);
    l.forEach(i => {
      const wt = t0 + (i / n) * span, u = clamp01((t - wt) / 0.14), x = right - ws[i] / 2;
      ctx.save(); ctx.globalAlpha = a * lerp(0.25, 1, u); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = goldSet.has(words[i]) ? C.gold : C.white; ctx.translate(x, yy - (1 - u) * 10); ctx.fillText(words[i], 0, size * 0.06); ctx.restore();
      right -= ws[i] + sp;
    });
  });
  if (fl === 'x') { const u = easeOutCubic((t - t0 - 0.45) / 0.3); if (u > 0) { ctx.strokeStyle = C.red; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(W / 2 + widest / 2 + 10, y + 4); ctx.lineTo(W / 2 + widest / 2 + 10 - (widest + 20) * u, y - 4); ctx.stroke(); } }
  ctx.restore();
}

// ---------- events ----------
const EV = {
  dim(t, [_, t0, t1, o]) { const a = win(t, t0, t1, 0.25, 0.2) * o.a; ctx.fillStyle = `rgba(14,12,11,${a})`; ctx.fillRect(0, 0, W, H); },

  hook(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.08, 0.15); if (a <= 0) return;
    const g = ctx.createLinearGradient(0, 120, 0, 1050); g.addColorStop(0, 'rgba(14,12,11,0)'); g.addColorStop(0.3, 'rgba(14,12,11,0.72)'); g.addColorStop(0.6, 'rgba(14,12,11,0.55)'); g.addColorStop(1, 'rgba(14,12,11,0)');
    ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(0, 120, W, 930); ctx.globalAlpha = 1;
    o.lines.forEach((ln, i) => {
      const u = pop(t, t0 + 0.05 + i * 0.22, 0.34); if (u <= 0) return;
      let s = ln;
      if (o.count && i === 0) { const k = clamp01((t - o.count.t0) / (o.count.t1 - o.count.t0)); const v = Math.round(lerp(o.count.frm, o.count.to, easeOutCubic(k))); s = ln.replace(/\d+/, String(v)); }
      const shake = o.shake && i === 1 ? Math.sin((t - t0) * 60) * 8 * Math.max(0, 1 - (t - t0 - 0.3) / 0.4) : 0;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2 + shake, 520 + i * 135); ctx.scale(u, u);
      let sz = i === o.gold ? 112 : 92; setArabic(ctx, { family: F, size: sz, weight: 800 }); const mw = ctx.measureText(s).width; if (mw > 960) sz = Math.floor(sz * 960 / mw);
      text(s, 0, 0, { size: sz, color: i === o.gold ? C.gold : C.white }); ctx.restore();
    });
  },

  stamp(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.12, 0.15); if (a <= 0) return; const u = pop(t, t0, 0.34);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, 470); ctx.scale(u, u);
    setArabic(ctx, { family: F, size: 70, weight: 800 }); const tw0 = ctx.measureText(o.title).width; setArabic(ctx, { family: F, size: 42, weight: 600 }); const tw = Math.max(tw0, ctx.measureText(o.sub).width, 360);
    const w = tw + 230, h = 230;
    shadow(40, 18, 0.4); ctx.fillStyle = 'rgba(250,248,245,0.97)'; rr(-w / 2, -h / 2, w, h, 40); ctx.fill(); noShadow();
    ctx.fillStyle = '#F3E8D8'; ctx.beginPath(); ctx.arc(w / 2 - 95, 0, 62, 0, 7); ctx.fill(); icon(o.icon, w / 2 - 95, 0, 66, C.leather, 2.4);
    text(o.title, w / 2 - 180, -32, { size: 70, color: C.ink, align: 'right', sh: false });
    text(o.sub, w / 2 - 180, 50, { size: 42, weight: 600, color: C.ink2, align: 'right', sh: false });
    const cu = pop(t, t0 + 0.25, 0.3); ctx.save(); ctx.translate(-w / 2 + 10, -h / 2 + 10); ctx.scale(cu, cu);
    ctx.fillStyle = C.ok; ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); ctx.fill(); icon('check', 0, 0, 46, '#fff', 3.4); ctx.restore();
    ctx.restore();
  },

  versus(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.15, 0.15); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    const u1 = pop(t, t0, 0.32); ctx.save(); ctx.translate(W / 2, 520); ctx.scale(u1, u1); pill(o.a, 0, 0, { size: 58, bg: C.white, fg: C.ink }); ctx.restore();
    const u2 = pop(t, o.tb, 0.32);
    if (u2 > 0) { ctx.save(); ctx.translate(W / 2, 700); ctx.scale(u2, u2); pill(o.b, 0, 0, { size: o.b.length > 18 ? 56 : 66, bg: o.good ? C.leather : C.red, fg: '#fff', ico: o.good ? 'check' : 'loop' }); ctx.restore(); }
    ctx.restore();
  },

  price(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.12, 0.2); if (a <= 0) return; const u = pop(t, t0, 0.4);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, 640); ctx.scale(u, u);
    const w = 820, h = 470;
    shadow(50, 22, 0.45); ctx.fillStyle = 'rgba(250,248,245,0.98)'; rr(-w / 2, -h / 2, w, h, 48); ctx.fill(); noShadow();
    // black friday badge
    ctx.save(); ctx.translate(0, -h / 2); setArabic(ctx, { family: F, size: 44, weight: 800 }); const bw = ctx.measureText(o.badge || 'عرض لفترة محدودة').width + 80;
    ctx.fillStyle = '#0E0B0A'; rr(-bw / 2, -40, bw, 80, 40); ctx.fill(); ctx.fillStyle = C.gold; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.badge || 'عرض لفترة محدودة', 0, 3); ctx.restore();
    // big price (counts down 1200 -> 900)
    const PN = P.price || 900, PO = P.old || 1200, k = clamp01((t - t0 - 0.15) / 0.7), v = Math.round(lerp(PO, PN, easeOutCubic(k)));
    setArabic(ctx, { family: F, size: 210, weight: 900 }); ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    const nw = ctx.measureText(String(PN)).width; setArabic(ctx, { family: F, size: 64, weight: 800 }); const jw = ctx.measureText('جنيه').width, gap = 28, tot = nw + gap + jw;
    setArabic(ctx, { family: F, size: 210, weight: 900 }); ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    ctx.fillStyle = C.leather; ctx.fillText(String(v), tot / 2 - nw / 2, -40);
    text('جنيه', -tot / 2 + jw / 2, -2, { size: 64, color: C.ink, sh: false });
    // old price struck
    const os = easeOutCubic((t - t0 - 0.9) / 0.3);
    if (os > 0) { ctx.globalAlpha = a * os; text(`بدل ${PO} جنيه`, 0, 105, { size: 52, weight: 700, color: '#8A817C', sh: false });
 ctx.globalAlpha = a; }
    if (os > 0) { setArabic(ctx, { family: F, size: 52, weight: 700 }); const full = ctx.measureText(`بدل ${PO} جنيه`).width, jn = ctx.measureText(' جنيه').width, nw = ctx.measureText(String(PO)).width;
      const x1 = -full / 2 + jn, x0 = x1 + nw; ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + 6, 110); ctx.lineTo(x0 + 6 - (nw + 12) * os, 100); ctx.stroke(); }
    const bu = pop(t, t0 + 1.2, 0.3);
    if (bu > 0) { ctx.save(); ctx.translate(0, 190); ctx.scale(bu, bu); pill(o.sub, 0, 0, { size: 46, bg: '#E3F4EC', fg: '#1F7A53', ico: o.ico || 'truck' }); ctx.restore(); }
    ctx.restore();
  },

  tags(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.15, 0.2); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    [['200 ج', -190, -0.12, 0], ['300 ج', 190, 0.1, 0.25]].forEach(([s, dx, rot, dl]) => {
      const u = pop(t, t0 + 0.2 + dl, 0.4); if (u <= 0) return;
      const sw = Math.sin((t - t0) * 2.2 + dl * 5) * 0.05;
      ctx.save(); ctx.translate(W / 2 + dx, 620); ctx.rotate(rot + sw); ctx.scale(u, u);
      shadow(30, 14, 0.4); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(-150, -95); ctx.lineTo(100, -95); ctx.lineTo(160, 0); ctx.lineTo(100, 95); ctx.lineTo(-150, 95); ctx.closePath(); ctx.fill(); noShadow();
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(122, 0, 12, 0, 7); ctx.fill();
      text(s, -15, 0, { size: 68, color: C.ink, sh: false });
      const cu = clamp01((t - o.crack - dl * 0.5) / 0.35);
      if (cu > 0) { ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); const pts = [[-120, -80], [-60, -20], [-90, 10], [-10, 50], [-40, 90]]; ctx.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const p = clamp01(cu * 4 - (i - 1)); if (p <= 0) break; ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], p), lerp(pts[i - 1][1], pts[i][1], p)); } ctx.stroke(); }
      ctx.restore();
    });
    const lu = pop(t, t0 + 0.6, 0.3); if (lu > 0) { ctx.save(); ctx.translate(W / 2, 420); ctx.scale(lu, lu); text('بميتين… بتلتمية جنيه', 0, 0, { size: 72 }); ctx.restore(); }
    const cu = pop(t, o.crack, 0.3); if (cu > 0) { ctx.save(); ctx.translate(W / 2, 860); ctx.scale(cu, cu); pill('بعد شهرين: النعل يتشرخ والجلدة تتقشر', 0, 0, { size: 46, bg: C.red, fg: '#fff' }); ctx.restore(); }
    const gu = pop(t, o.again, 0.3); if (gu > 0) { const k = Math.min(4, 2 + Math.floor((t - o.again) / 0.4)); ctx.save(); ctx.translate(W / 2, 1060); ctx.scale(gu, gu); pill('وترجع تشتري تاني… ' + ['', '', 'مرتين', '3 مرات', '4 مرات'][k], 0, 0, { size: 58, bg: C.white, fg: C.ink, ico: 'loop', icoColor: C.red }); ctx.restore(); }
    ctx.restore();
  },

  four(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.15, 0.2); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    const lu = pop(t, t0, 0.3); ctx.save(); ctx.translate(W / 2, 420); ctx.scale(lu, lu); text(o.label, 0, 0, { size: 66 }); ctx.restore();
    const m = easeOutCubic((t - o.merge) / 0.5);
    for (let i = 0; i < 4; i++) {
      const u = pop(t, t0 + 0.3 + i * 0.25, 0.3); if (u <= 0) continue;
      const x = lerp(W / 2 + (1.5 - i) * 210, W / 2, m), sc = lerp(1, 0.6, m) * u;
      ctx.save(); ctx.globalAlpha = a * (1 - m * 0.9); ctx.translate(x, 680); ctx.scale(sc, sc); sandal(0, 0, 170, '#6E6259', '#3B332E');
      const xu = clamp01((t - t0 - 0.6 - i * 0.25) / 0.2); if (xu > 0) { ctx.globalAlpha = a * xu * (1 - m); text(['250', '250', '250', '250'][i] + ' ج', 0, 150, { size: 40, weight: 700, color: '#F2D3B0' }); }
      ctx.restore();
    }
    if (m > 0) { const u = easeOutBack(clamp01((t - o.merge - 0.2) / 0.4)); ctx.save(); ctx.translate(W / 2, 690); ctx.scale(u * 1.3, u * 1.3);
      ctx.fillStyle = 'rgba(227,182,106,0.25)'; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill(); sandal(0, 0, 180, '#B5622B', '#7A4416'); ctx.restore();
      const au = pop(t, o.merge + 0.4, 0.3); if (au > 0) { ctx.save(); ctx.translate(W / 2, 960); ctx.scale(au, au); text(o.after, 0, 0, { size: 76, color: C.gold }); ctx.restore(); } }
    ctx.restore();
  },

  math(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.15, 0.2); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    const rows = [['شبشب عادي', '250 ج', C.white], ['بيبوظ في', '3 شهور', C.white], ['في السنة', '× 4 مرات', C.white], ['يعني', '1000 ج', C.red]];
    rows.forEach(([l, r, col], i) => {
      const u = pop(t, o.t[i], 0.3); if (u <= 0) return; const y = 430 + i * 165;
      ctx.save(); ctx.translate(W / 2, y); ctx.scale(u, u);
      ctx.fillStyle = i === 3 ? 'rgba(229,72,77,0.18)' : 'rgba(255,255,255,0.1)'; rr(-400, -65, 800, 130, 28); ctx.fill();
      text(l, 360, 0, { size: 54, weight: 600, color: '#E7DED4', align: 'right', sh: false });
      text(r, -360, 0, { size: i === 3 ? 84 : 70, color: col, align: 'left', sh: false });
      ctx.restore();
    });
    ctx.restore();
  },

  check(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.15, 0.2); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    const w = 900, x0 = W / 2 - w / 2, top = 330;
    shadow(40, 18, 0.4); ctx.fillStyle = 'rgba(250,248,245,0.96)'; rr(x0, top, w, 200 + o.rows.length * 165, 44); ctx.fill(); noShadow();
    text(o.title || 'الفرق في التفاصيل', W / 2, top + 78, { size: 56, color: C.leather, sh: false });
    o.rows.forEach(([k, v, rt], i) => {
      const y = top + 215 + i * 165, live = t >= rt, u = pop(t, rt, 0.3), cur = t >= rt && (i === o.rows.length - 1 || t < o.rows[i + 1][2]);
      if (cur) { ctx.fillStyle = '#F3E8D8'; rr(x0 + 24, y - 72, w - 48, 144, 26); ctx.fill(); }
      ctx.globalAlpha = a * (live ? 1 : 0.35);
      ctx.fillStyle = live ? C.ok : '#D6D0C8'; ctx.beginPath(); ctx.arc(x0 + w - 85, y, 42, 0, 7); ctx.fill();
      if (live) { ctx.save(); ctx.translate(x0 + w - 85, y); ctx.scale(u, u); icon('check', 0, 0, 48, '#fff', 3.4); ctx.restore(); }
      text(k, x0 + w - 150, y - 26, { size: 58, color: C.ink, align: 'right', sh: false });
      text(v, x0 + w - 150, y + 38, { size: 42, weight: 600, color: C.ink2, align: 'right', sh: false });
      ctx.globalAlpha = a;
    });
    ctx.restore();
  },

  deadline(t, [_, t0, t1, o]) {
    const a = win(t, t0, t1, 0.12, 0.15); if (a <= 0) return; const u = pop(t, t0, 0.34);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, 560); ctx.scale(u, u);
    pill(o.text, 0, 0, { size: 62, bg: '#0E0B0A', fg: C.gold, ico: 'clock', icoColor: C.gold });
    ctx.restore();
  },

  colors(t, [_, t0, t1, o = {}]) {
    const a = win(t, t0, t1, 0.15, 0.15); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    const lu = pop(t, t0, 0.3); ctx.save(); ctx.translate(W / 2, 470); ctx.scale(lu, lu); text(o.title || 'اختار لونك ومقاسك', 0, 0, { size: 80 }); ctx.restore();
    const cols = P.colors || [['أسود', '#151515'], ['بني', '#4A2C20'], ['هافان', '#B5622B'], ['رصاصي', '#6E7175'], ['بيج', '#D9CCB4']], m = (cols.length - 1) / 2;
    cols.forEach(([n, hx], i) => { const u = pop(t, t0 + 0.15 + i * 0.1, 0.3); if (u <= 0) return; const x = W / 2 + (m - i) * 185;
      ctx.save(); ctx.translate(x, 680); ctx.scale(u, u); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 66, 0, 7); ctx.fill(); ctx.fillStyle = hx; ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.fill();
      text(n, 0, 110, { size: 40, weight: 700 }); ctx.restore(); });
    ['41', '42', '43', '44', '45'].forEach((s, i) => { const u = pop(t, t0 + 0.6 + i * 0.08, 0.3); if (u <= 0) return; const x = W / 2 + (2 - i) * 170;
      ctx.save(); ctx.translate(x, 930); ctx.scale(u, u); ctx.fillStyle = 'rgba(250,248,245,0.95)'; rr(-70, -55, 140, 110, 26); ctx.fill(); text(s, 0, 0, { size: 58, color: C.ink, sh: false }); ctx.restore(); });
    ctx.restore();
  },

  end(t, [_, t0, t1]) {
    const a = clamp01((t - t0) / 0.3); if (a <= 0) return;
    ctx.fillStyle = `rgba(14,12,11,${0.62 * a})`; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = a;
    let u = pop(t, t0 + 0.05, 0.35); ctx.save(); ctx.translate(W / 2, 560); ctx.scale(u, u); text(P.endTitle || 'اطلب دلوقتي', 0, 0, { size: 130, color: C.white }); ctx.restore();
    u = pop(t, t0 + 0.2, 0.35); ctx.save(); ctx.translate(W / 2, 735); ctx.scale(u, u);
    setArabic(ctx, { family: F, size: 72, weight: 900 }); text(`${P.price || 900} جنيه بدل ${P.old || 1200}`, 0, 0, { size: 72, color: C.gold }); ctx.restore();
    u = pop(t, t0 + 0.3, 0.35); ctx.save(); ctx.translate(W / 2, 845); ctx.scale(u, u); text(P.shipLine || 'شامل الشحن لحد باب البيت', 0, 0, { size: 48, weight: 600, color: '#EDE6DC' }); ctx.restore();
    (P.endPills || [['cash', 'الدفع عند الاستلام'], ['eye', 'عاين قبل ما تدفع']]).forEach(([ic, s], i) => { const v = pop(t, t0 + 0.45 + i * 0.12, 0.3); if (v <= 0) return;
      ctx.save(); ctx.translate(W / 2 + (i ? -230 : 230), 990); ctx.scale(v, v); pill(s, 0, 0, { size: 38, bg: 'rgba(250,248,245,0.95)', fg: C.ink, ico: ic, icoColor: '#1F7A53' }); ctx.restore(); });
    const bu = pop(t, t0 + 0.7, 0.4); if (bu > 0) { const pulse = 1 + 0.04 * Math.sin((t - t0) * 7);
      ctx.save(); ctx.translate(W / 2, 1180); ctx.scale(bu * pulse, bu * pulse); shadow(40, 16, 0.5); ctx.fillStyle = C.leather; rr(-330, -78, 660, 156, 78); ctx.fill(); noShadow();
      text(P.endBtn || 'اطلب من هنا', 50, 0, { size: 66, sh: false }); const ay = Math.sin((t - t0) * 8) * 10; icon('down', -210, ay, 66, '#fff', 3); ctx.restore(); }
    ctx.restore();
  },
};

export async function init(v) {
  P = await (await fetch(`/plan/v${v}.json`)).json();
  if (P.theme) Object.assign(C, P.theme);
  try { await loadFont(F, '/assets/fonts/Alexandria.ttf', { weight: '100 900' }); }
  catch { for (const sub of ['arabic', 'latin']) await loadFont(F, `/assets/fonts/alexandria-${sub}-wght-normal.woff2`, { weight: '100 900' }); }
  await document.fonts.ready;
  ctx = document.getElementById('c').getContext('2d');
}
export function draw(t, scale) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const order = ['dim', 'tags', 'four', 'math', 'check', 'colors', 'versus', 'stamp', 'deadline', 'price', 'hook', 'end'];
  for (const typ of order) for (const e of P.ev) if (e[0] === typ && t >= e[1] - 0.01 && t <= e[2] + 0.3) { ctx.save(); EV[typ](t, e); ctx.restore(); }
  const endT = (P.ev.find(e => e[0] === 'end') || [0, 1e9])[1];
  if (t < endT) for (const c of P.caps) if (t >= c[0] && t <= c[1] + 0.15) caption(t, c);
}
export const plan = () => P;
