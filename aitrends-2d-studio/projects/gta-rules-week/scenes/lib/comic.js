// lib/comic.js — speech bubbles (synced to word timings), shout bubbles, thought clouds,
// "standards" hologram tags, match meters and name tags. All drawn in SCREEN space (after the camera).
import { E, V, S, clamp, lerp, prog, ease, alpha, shade, mix, rr, seg, circle, poly, glow, text, measure, FONTS, linGrad } from '/engine/core.js';

// ---- camera helpers: where does a world point (at parallax depth) land on screen? ----
export function toScreen(cam, depth, x, y) {
  const z = 1 + ((cam.z ?? 1) - 1) * depth;
  return [E.W / 2 + (x - E.W / 2 - (cam.x || 0) * depth) * z, E.H / 2 + (y - E.H / 2 - (cam.y || 0) * depth) * z, z];
}

const INK = () => S().ink;
const PAPER = () => S().feature;

function wrap(g, str, size, maxW, font = FONTS.ui, weight = 900) {
  const words = str.split(/\s+/), lines = []; let cur = '';
  for (const w of words) { const test = cur ? cur + ' ' + w : w; if (measure(g, test, size, font, weight) > maxW && cur) { lines.push(cur); cur = w; } else cur = test; }
  if (cur) lines.push(cur); return lines;
}
// how many of the bubble's words have been spoken by globalT (uses real word timings)
function spokenWords(b, globalT, nWords) {
  const ws = E.words.filter(w => w.start >= b.at - 0.06 && w.start <= b.to + 0.02);
  if (!ws.length) return nWords;
  const k = ws.filter(w => w.start <= globalT + 0.04).length;
  return Math.min(nWords, Math.max(1, Math.round((k / ws.length) * nWords)));
}

// Draw one speech bubble. anchor = [x, y] screen point near the speaker's mouth/head; side = -1 (box left of head) | 1 (box right).
export function speechBubble(g, globalT, b, o = {}) {
  const { anchor = [E.W / 2, E.H / 2], side = 1, maxW = V(640, 760), size = V(50, 56), dim = 0, lift = V(80, 110), fadeOut = 99 } = o;
  const age = globalT - b.at + 0.12; if (age < 0) return null;
  const shout = /[A-Z]/.test(b.text) && b.text === b.text.toUpperCase();
  const sz = shout ? size * 1.25 : size;
  const lines = wrap(g, b.text, sz, maxW, shout ? FONTS.title : FONTS.ui, shout ? 700 : 900);
  const lineH = sz * 1.18, tw = Math.max(...lines.map(l => measure(g, l, sz, shout ? FONTS.title : FONTS.ui, shout ? 700 : 900)));
  const padX = sz * 0.8, padY = sz * 0.55, bw = tw + padX * 2, bh = lines.length * lineH + padY * 2;
  const bar = V(70, 40);
  let cx = anchor[0] + side * (bw / 2 - V(30, 20) + V(40, 20)), cy = anchor[1] - lift - bh / 2;
  cx = clamp(cx, bw / 2 + 50, E.W - bw / 2 - 50); cy = clamp(cy, bar + bh / 2 + 24, E.H - bar - bh / 2 - 24);
  const pop = ease.outBack(prog(age, 0, 0.28)), a = clamp(age / 0.12) * (1 - dim * 0.35) * clamp(fadeOut / 0.25);
  if (a <= 0) return null;
  g.save(); g.globalAlpha *= a;
  // tail target: just above the anchor
  const tx = anchor[0], ty = anchor[1] - V(18, 24);
  g.translate(tx, ty); g.scale(0.5 + 0.5 * pop, 0.5 + 0.5 * pop); g.translate(-tx, -ty);
  const fill = PAPER(), ink = INK();
  const bx = cx - bw / 2, by = cy - bh / 2;
  // drop shadow
  g.save(); g.globalAlpha *= 0.35; g.translate(8, 10); shape(); g.fillStyle = '#000'; g.fill(); g.restore();
  function shape() {
    g.beginPath();
    if (shout) { // jagged starburst
      const n = 22, rx = bw / 2 + sz * 0.5, ry = bh / 2 + sz * 0.45;
      for (let i = 0; i <= n * 2; i++) { const ang = (i / (n * 2)) * Math.PI * 2, k = i % 2 ? 1 : 0.82 + 0.06 * Math.sin(i * 7.3); const x = cx + Math.cos(ang) * rx * k, y = cy + Math.sin(ang) * ry * k; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath();
    } else rr(g, bx, by, bw, bh, Math.min(bh / 2, sz * 1.1));
    // tail (only if the anchor is outside the box)
    const baseX = clamp(tx, bx + bw * 0.2, bx + bw * 0.8), below = ty > cy;
    const by0 = below ? by + bh - 2 : by + 2;
    if (Math.abs(ty - cy) > bh / 2) { g.moveTo(baseX - sz * 0.45, by0); g.quadraticCurveTo(lerp(baseX, tx, 0.6), lerp(by0, ty, 0.35), tx, ty); g.quadraticCurveTo(lerp(baseX, tx, 0.3), lerp(by0, ty, 0.6), baseX + sz * 0.45, by0); g.closePath(); }
  }
  shape(); g.fillStyle = shout ? mix(fill, '#ffe27a', 0.25) : fill; g.fill('nonzero'); g.lineWidth = 4.5; g.strokeStyle = ink; g.lineJoin = 'round'; g.stroke();
  // repaint body over the tail seam
  g.save(); g.beginPath(); if (shout) { shape(); } else rr(g, bx + 3, by + 3, bw - 6, bh - 6, Math.min(bh / 2, sz * 1.1) - 3); g.fillStyle = shout ? mix(fill, '#ffe27a', 0.25) : fill; if (!shout) g.fill(); g.restore();
  // speaker label
  if (b.who && o.label !== false) {
    const ls = sz * 0.5, lw = measure(g, b.who, ls, FONTS.ui, 900) + ls * 1.4;
    rr(g, bx + sz * 0.5, by - ls * 0.9, lw, ls * 1.6, ls * 0.8); g.fillStyle = o.color || ink; g.fill();
    text(g, b.who, bx + sz * 0.5 + lw / 2, by - ls * 0.08, { size: ls, color: '#fff', font: FONTS.ui, weight: 900, spacing: 1.5 });
  }
  // typed words
  const all = b.text.split(/\s+/), n = spokenWords(b, globalT, all.length);
  let shown = 0;
  lines.forEach((ln, i) => {
    const ws = ln.split(/\s+/); const vis = ws.slice(0, Math.max(0, n - shown)).join(' '); shown += ws.length;
    if (!vis) return;
    text(g, vis, bx + padX, by + padY + lineH * (i + 0.5), { size: sz, color: ink, font: shout ? FONTS.title : FONTS.ui, weight: shout ? 700 : 900, align: 'left', spacing: shout ? 1.5 : 0 });
  });
  g.restore();
  return { x: bx, y: by, w: bw, h: bh };
}

// All bubbles of a shot. anchors: { WHO: { at:[x,y], side } } in screen space. Later lines by the same speaker replace earlier ones.
export const SPEAKER_COLORS = { BUG: '#c98a00', NOAH: '#c98a00', HAILEY: '#c8508a', CALEB: '#2f9a5a', HUNTER: '#c8402c', FIRSTMOM: '#7a4ac6', HOST: '#2f7ad0', PASTOR: '#4a4a5a', DOCTOR: '#2f8a8a', JADA: '#b0608a', GIRL: '#e0608a', GIRL2: '#8a60e0', GIRL3: '#3aa0c0', MOM: '#e07a5a' };
export function bubbles(g, info, anchors, o = {}) {
  const list = info.bubbles || [], T = info.globalT, end = info.shot.end;
  list.forEach((b, i) => {
    if (T < b.at - 0.12) return;
    const later = list.slice(i + 1).find(c => c.who === b.who && T >= c.at - 0.12); if (later) return;
    const an = anchors[b.who] || anchors._ || { at: [E.W / 2, E.H * 0.5], side: 1 };
    const newer = list.slice(i + 1).some(c => T >= c.at - 0.12);
    speechBubble(g, T, b, { anchor: an.at, side: an.side ?? 1, dim: newer ? 1 : 0, color: SPEAKER_COLORS[b.who], fadeOut: end - T, ...o, ...(an.o || {}) });
  });
}

// thought cloud (for imagined things); content(g, cx, cy, w, h) draws inside
export function thoughtCloud(g, t, o, content) {
  const { x, y, w = 420, h = 260, from = null, start = 0, color = PAPER() } = o;
  const p = ease.outBack(prog(t, start, start + 0.35)); if (p <= 0) return;
  g.save(); g.translate(x, y); g.scale(p, p); g.translate(-x, -y);
  const puffs = 12; g.fillStyle = color;
  g.save(); g.globalAlpha *= 0.3; g.translate(6, 8); cloud('#000'); g.restore();
  function cloud(c) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < puffs; i++) { const a = (i / puffs) * Math.PI * 2; const r = Math.min(w, h) * (0.22 + 0.04 * Math.sin(i * 2.7)); g.moveTo(x + Math.cos(a) * w * 0.42 + r, y + Math.sin(a) * h * 0.4); g.arc(x + Math.cos(a) * w * 0.42, y + Math.sin(a) * h * 0.4, r, 0, Math.PI * 2); } g.fill(); g.beginPath(); g.ellipse(x, y, w * 0.46, h * 0.44, 0, 0, Math.PI * 2); g.fill(); }
  cloud(color);
  if (from) { const [fx, fy] = from; for (let k = 0; k < 3; k++) { const u = (k + 1) / 4; circle(g, lerp(fx, x - w * 0.2, u), lerp(fy, y + h * 0.42, u), 8 + k * 7, color); } }
  g.save(); g.beginPath(); g.ellipse(x, y, w * 0.44, h * 0.4, 0, 0, Math.PI * 2); g.clip(); content?.(g, x, y, w, h); g.restore();
  g.restore();
}

// ---- "standards" hologram tags ----
// items: [{ str, at (global seconds) , tone: 'gold'|'coral'|'teal' }]. Stack grows upward from (x, y).
export function holoTags(g, globalT, o) {
  const { x, y, items, size = V(50, 54), head = null, align = 'center', gap = V(14, 16), out = 99, scale = 1 } = o;
  const ui = S().ui;
  const tones = { gold: ui.gold, coral: ui.accent, teal: '#7fe3d8', pink: '#ff8fc8', red: '#ff4a4a' };
  let yy = y; const visible = items.filter(it => globalT >= it.at - 0.05);
  if (!visible.length) return;
  const fadeA = clamp(out / 0.3);
  // leader line from the head to the stack
  const stackH = visible.length * (size * scale * 1.55 + gap);
  if (head) { g.save(); g.globalAlpha *= 0.55 * fadeA; g.setLineDash([3, 9]); seg(g, [head, [x, y + stackH - gap]], 2.5, tones[items[0].tone || 'gold']); g.setLineDash([]); circle(g, head[0], head[1], 5, tones[items[0].tone || 'gold']); g.restore(); }
  items.forEach((it, i) => {
    const age = globalT - it.at; if (age < -0.05) return;
    const c = tones[it.tone || 'gold'], pop = ease.outBack(prog(age, 0, 0.35)), a = clamp((age + 0.05) / 0.15) * fadeA * (it.alpha ?? 1);
    const sz = size * scale, str = it.str.toUpperCase(), tw = measure(g, str, sz, FONTS.title, 700) + sz * 1.6, th = sz * 1.55;
    const bob = Math.sin(globalT * 1.6 + i * 1.3) * 4;
    const cx = align === 'left' ? x + tw / 2 : align === 'right' ? x - tw / 2 : x, cy = yy + th / 2 + bob + (1 - pop) * 26;
    g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop);
    glow(g, 0, 0, tw * 0.75, c, 0.22 + 0.5 * clamp(1 - age / 0.4));
    rr(g, -tw / 2, -th / 2, tw, th, th / 2); g.fillStyle = linGrad(g, 0, -th / 2, 0, th / 2, [alpha(shade(c, -0.55), 0.78), alpha(shade(c, -0.8), 0.85)]); g.fill();
    g.save(); g.shadowColor = c; g.shadowBlur = 18; g.lineWidth = 3; g.strokeStyle = alpha(c, 0.95); g.stroke(); g.restore();
    // scan shimmer
    g.save(); rr(g, -tw / 2, -th / 2, tw, th, th / 2); g.clip(); const sx = -tw + ((globalT * 0.6 + i * 0.37) % 1.4) * tw * 1.6;
    g.fillStyle = linGrad(g, sx - 60, 0, sx + 60, 0, [alpha('#ffffff', 0), alpha('#ffffff', 0.22), alpha('#ffffff', 0)]); g.fillRect(-tw, -th, tw * 2, th * 2);
    for (let k = -th / 2; k < th / 2; k += 5) { g.fillStyle = alpha(c, 0.06); g.fillRect(-tw / 2, k, tw, 1.5); } g.restore();
    // icon + label
    const ix = -tw / 2 + sz * 0.62; g.save(); g.translate(ix, 0); g.rotate(Math.PI / 4); g.fillStyle = c; g.fillRect(-sz * 0.13, -sz * 0.13, sz * 0.26, sz * 0.26); g.restore();
    text(g, str, sz * 0.25, 2, { size: sz, color: mix(c, '#ffffff', 0.55), font: FONTS.title, weight: 700, glow: 14, glowColor: alpha(c, 0.9), spacing: 2 });
    if (it.check) { const k = ease.outBack(prog(globalT, it.check, it.check + 0.3)); if (k > 0) { g.save(); g.translate(tw / 2 + sz * 0.2, -th * 0.1); g.scale(k, k); circle(g, 0, 0, sz * 0.55, '#5fd39a'); seg(g, [[-sz * 0.25, 0], [-sz * 0.05, sz * 0.2], [sz * 0.28, -sz * 0.22]], sz * 0.12, '#fff'); g.restore(); } }
    if (it.cross) { const k = ease.out(prog(globalT, it.cross, it.cross + 0.25)); if (k > 0) seg(g, [[-tw / 2 + 10, 0], [-tw / 2 + 10 + (tw - 20) * k, 0]], 5, ui.accent); }
    g.restore();
    yy += (th + gap) * (0.4 + 0.6 * pop);
  });
}
// sparkle shimmer rising above a head (the moment the ability triggers)
export function shimmer(g, t, x, y, o = {}) {
  const { color = S().ui.gold, n = 18, h = 160, seed = 1 } = o;
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const ph = (t * 0.7 + i / n) % 1, xx = x + Math.sin(i * 12.9 + seed) * 60 * (1 - ph * 0.5), yy = y - ph * h, s = 3 + 5 * Math.sin(ph * Math.PI);
    circle(g, xx, yy, s, alpha(color, 0.65 * Math.sin(ph * Math.PI))); }
  glow(g, x, y - h * 0.35, h * 0.9, color, 0.25 + 0.1 * Math.sin(t * 5));
  g.restore();
}
// name tag that slides in: "BRITNEY"
export function nameTag(g, t, o) {
  const { x, y, str, color = S().ui.gold, start = 0, dur = 99, sub = null } = o;
  const p = ease.out(prog(t, start, start + 0.4)) * clamp((dur - t) / 0.3); if (p <= 0) return;
  const sz = V(64, 66), w = measure(g, str, sz, FONTS.title, 700) + sz * 1.2;
  g.save(); g.globalAlpha *= p; g.translate(x - (1 - p) * 60, y);
  g.fillStyle = color; g.fillRect(0, -sz * 0.75, 8, sz * 1.5 + (sub ? sz * 0.7 : 0));
  text(g, str, 26, 0, { size: sz, color: S().ui.cream, align: 'left', spacing: 4, glow: 16, glowColor: alpha(color, 0.6) });
  if (sub) text(g, sub, 28, sz * 0.85, { size: sz * 0.45, color: alpha(S().ui.cream, 0.75), font: FONTS.ui, weight: 900, align: 'left', spacing: 2 });
  g.restore(); void w;
}
// simple car silhouettes for gags/inserts
export function hatchback(g, x, y, s = 1, color = '#c9c2b8', o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  poly(g, [[-150, -20], [-150, -70], [-120, -80], [-70, -130], [40, -130], [100, -80], [150, -70], [155, -20]], color);
  g.fillStyle = alpha('#9fd8ff', 0.8); g.beginPath(); g.moveTo(-60, -120); g.lineTo(-5, -120); g.lineTo(-5, -82); g.lineTo(-100, -82); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(5, -120); g.lineTo(36, -120); g.lineTo(84, -82); g.lineTo(5, -82); g.closePath(); g.fill();
  for (const wx of [-90, 95]) { circle(g, wx, -18, 30, '#16131c'); circle(g, wx, -18, 13, '#8a8490'); }
  circle(g, 146, -58, 8, '#ffe8a0'); g.fillStyle = shade(color, -0.25); g.fillRect(-150, -48, 305, 6);
  if (o.sign) { const k = o.sign; g.save(); g.translate(-10, -136); g.scale(k, k); rr(g, -50, -36, 100, 36, 8); g.fillStyle = '#111'; g.fill(); text(g, o.signText || 'UBER', 0, -17, { size: 24, color: '#fff', font: FONTS.ui, weight: 900, spacing: 2 }); g.restore(); }
  g.restore();
}
