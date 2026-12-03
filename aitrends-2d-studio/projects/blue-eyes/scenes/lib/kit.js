// lib/kit.js — shared story devices: the Hush (flash-in, glass beads), the thread counter, knocks, cards, the knot, carts.
import { E, V, ease, prog, clamp, lerp, seg, circle, ring, rr, poly, glow, alpha, shade, text, FONTS, S, rng, veil, shake, linGrad } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { voidSet, EYE, grade } from '../sets/town.js';

export const HUSH = '#8fffc0';
// flash-in at the start of a hush shot + ripple
export function hushIn(g, t, o = {}) {
  const at = o.at ?? 0, c = o.color || HUSH; const k = t - at; if (k < 0) return;
  if (k < 0.35) veil(g, c, 0.55 * (1 - k / 0.35), 'lighter');
  const R = ease.out(prog(k, 0, 0.9)) * E.W * 0.9; if (R > 0 && k < 0.9) { g.save(); g.globalCompositeOperation = 'lighter'; ring(g, o.x ?? E.W / 2, o.y ?? E.H / 2, R, 10 * (1 - k / 0.9), alpha(c, 0.6 * (1 - k / 0.9))); g.restore(); }
}
// release flash (world resumes)
export function hushOut(g, t, at, o = {}) { const k = t - at; if (k < 0 || k > 0.4) return; veil(g, o.color || '#ffffff', 0.35 * (1 - k / 0.4), 'lighter'); }
// hanging glass bead
export function bead(g, x, y, r, c = HUSH) {
  g.fillStyle = alpha(c, 0.16); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); ring(g, x, y, r, Math.max(1, r * 0.12), alpha(c, 0.75)); circle(g, x - r * 0.35, y - r * 0.35, r * 0.25, 'rgba(255,255,255,.9)');
}
// a field of beads along a curve fn(u)->[x,y]
export function beadArc(g, fn, n, rMin, rMax, seed = 3, c = HUSH, spread = 40) { const r = rng(seed); for (let i = 0; i < n; i++) { const u = r(), [x, y] = fn(u); bead(g, x + (r() - 0.5) * spread, y + (r() - 0.5) * spread, rMin + r() ** 2 * (rMax - rMin), c); } }
// frozen dust motes
export function motes(g, seed = 4, n = 50, c = '#cfffe0') { const r = rng(seed); for (let i = 0; i < n; i++) circle(g, r() * E.W, r() * E.H, 1.5 + r() * 3, alpha(c, 0.45)); }

// ---------- the thread counter ----------
// a strip of linen with `n` threads along its frayed edge; `snap` threads break during [at, at+0.8]
export function threadStrip(g, t, o) {
  const { x = E.W / 2, y = E.H / 2, w = 1100, n = 12, left = n, snapAt = 99, from = left, burnt = 0 } = o;
  g.save(); g.translate(x, y);
  rr(g, -w / 2, -70, w, 140, 16); g.fillStyle = '#e8dcc4'; g.fill(); g.strokeStyle = alpha('#9a8a6a', 0.5); g.lineWidth = 2; for (let i = -60; i < 70; i += 12) { g.beginPath(); g.moveTo(-w / 2 + 10, i); g.lineTo(w / 2 - 10, i); g.stroke(); }
  if (burnt) { g.save(); g.globalCompositeOperation = 'source-atop'; const gr = g.createRadialGradient(w * 0.3, 0, 10, w * 0.3, 0, 260); gr.addColorStop(0, 'rgba(30,14,6,.9)'); gr.addColorStop(1, 'rgba(60,30,10,0)'); g.fillStyle = gr; g.fillRect(-w / 2, -80, w, 160); g.restore(); }
  const gap = w / (n + 1);
  for (let i = 0; i < n; i++) {
    const tx = -w / 2 + gap * (i + 1), alive = i < left, breaking = !alive && i < from, k = breaking ? prog(t, snapAt + (i - left) * 0.15, snapAt + (i - left) * 0.15 + 0.6) : alive ? 0 : 1;
    if (k >= 1) { seg(g, [[tx, 70], [tx + 6, 96]], 5, alpha('#b8a888', 0.7)); continue; }
    const dy = k * 160, rot = k * 1.2; g.save(); g.translate(tx, 70 + dy); g.rotate(rot); seg(g, [[0, 0], [0, 110]], 7, alive ? '#f2ead8' : alpha('#f2ead8', 1 - k)); g.restore();
    if (breaking && k > 0 && k < 0.3) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, tx, 80, 60, HUSH, 0.6); g.restore(); }
  }
  g.restore();
}
// a full DATA card: big counter + strip
export function threadCard(g, t, info, o) {
  const { left, from = left, label = 'THREADS LEFT', sub = '', snapAt = 0.3, big = null, color = HUSH, burnt = 0 } = o;
  voidSet(g, t, { z: 1 + 0.03 * t, x: 0 }, { sky: ['#03060a', '#061410', '#0a1e18'], glow: '#0a3a26' });
  const a = ease.out(prog(t, 0, 0.3));
  g.save(); g.globalAlpha = a;
  threadStrip(g, t, { x: E.W / 2, y: E.H * 0.6, n: 12, left, from, snapAt, burnt });
  const k = prog(t, snapAt, snapAt + 0.8), v = Math.round(lerp(from, left, k));
  text(g, big ?? String(v), E.W / 2, E.H * 0.3, { size: V(200, 220), color, font: FONTS.ui, weight: 900, glow: 30, glowColor: alpha(color, 0.6) });
  text(g, label, E.W / 2, E.H * 0.3 + V(140, 150), { size: V(44, 48), color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 8 });
  if (sub) text(g, sub, E.W / 2, E.H * 0.86, { size: V(40, 44), color: alpha(S().ui.cream, 0.8), font: FONTS.ui, weight: 900, spacing: 4, alpha: ease.out(prog(t, 0.6, 1)) });
  g.restore();
}

// ---------- knocks: black + hard shake ----------
export function knocks(g, t, times, o = {}) {
  g.fillStyle = '#020204'; g.fillRect(0, 0, E.W, E.H);
  let amp = 0, last = -1; times.forEach((kt, i) => { if (t >= kt) { amp = Math.max(amp, 40 * Math.max(0, 1 - (t - kt) / 0.35)); last = i; } });
  const [sx, sy] = shake(t, amp, 14);
  g.save(); g.translate(sx, sy);
  if (o.draw) o.draw(g, t, last);
  times.forEach((kt, i) => { if (t < kt) return; const a = clamp(1 - (t - kt) / 1.4); text(g, o.word || 'KNOCK', E.W / 2 + (i - (times.length - 1) / 2) * V(460, 280), E.H / 2, { size: V(110, 90), color: o.color || '#e8dcc4', alpha: a, font: FONTS.title, spacing: 8, glow: 20, glowColor: 'rgba(255,200,140,.4)' }); });
  g.restore();
}

// ---------- typographic card ----------
export function card(g, t, info, o) {
  const { lines = [], sky = ['#04050c', '#0a0e22', '#141a38'], glowC = '#2a3a7a', color = S().ui.cream, accent = S().ui.gold, size = V(96, 84) } = o;
  voidSet(g, t, { z: 1 + 0.03 * t, x: 0 }, { sky, glow: glowC });
  if (o.under) o.under(g, t);
  lines.forEach((ln, i) => { const at = ln.at ?? i * 0.25, a = ease.out(prog(t, at, at + 0.35)) * clamp((info.dur - t) / 0.25 + 0.2); const s = (ln.size ?? (i === lines.length - 1 ? size : size * 0.6)) * (0.94 + 0.06 * ease.outBack(prog(t, at, at + 0.4)));
    text(g, ln.str, E.W / 2, (ln.y ?? E.H / 2) , { size: s, color: ln.color || (i === lines.length - 1 ? accent : color), alpha: a, font: ln.font || FONTS.title, spacing: ln.spacing ?? 6, glow: 24, glowColor: alpha(ln.color || accent, 0.5) }); });
  if (o.over) o.over(g, t);
}

// ---------- the knot (three loops and a tuck) ----------
export function knot(g, x, y, s = 1, o = {}) {
  const c = o.color || '#e8dcc4', ln = o.line; g.save(); g.translate(x, y); g.scale(s, s);
  const st = (fn) => { if (ln) { g.strokeStyle = ln; g.lineWidth = 4; fn(); g.stroke(); } else { g.strokeStyle = c; g.lineWidth = 16; fn(); g.stroke(); g.strokeStyle = shade(c, -0.25); g.lineWidth = 3; fn(); g.stroke(); } };
  const loops = o.loops ?? 3;
  for (let i = 0; i < loops; i++) st(() => { g.beginPath(); g.ellipse(-50 + i * 50, -10 + (i === 1 ? -14 : 0), 46, 30, -0.5 + i * 0.5, 0, 7); });
  if (o.tuck ?? true) { st(() => { g.beginPath(); g.moveTo(-10, 10); g.quadraticCurveTo(-30, 70, -60, 120); }); st(() => { g.beginPath(); g.moveTo(20, 10); g.quadraticCurveTo(40, 80, 30, 130); }); }
  g.restore();
}

// ---------- vehicles ----------
export function cart(g, x, y, s = 1, t = 0, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * (o.f ?? 1), s);
  const wheel = (wx) => { ring(g, wx, -60, 60, 10, '#2a1a12'); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI + (o.still ? 0 : -t * 8); seg(g, [[wx - Math.cos(a) * 56, -60 - Math.sin(a) * 56], [wx + Math.cos(a) * 56, -60 + Math.sin(a) * 56]], 5, '#2a1a12'); } };
  g.fillStyle = '#5a3a24'; g.fillRect(-260, -200, 400, 110); g.fillStyle = '#4a2e1c'; g.fillRect(-270, -210, 420, 18);
  for (let i = 0; i < 4; i++) { g.fillStyle = ['#8a6a3a', '#7a5a2e'][i % 2]; rr(g, -240 + i * 90, -280, 80, 80, 6); g.fill(); }
  wheel(-170); wheel(70);
  // horse
  g.fillStyle = '#2a1c14'; g.beginPath(); g.ellipse(330, -230, 140, 60, 0, 0, 7); g.fill(); seg(g, [[400, -260], [470, -360]], 50, '#2a1c14'); g.beginPath(); g.ellipse(500, -370, 50, 28, 0.5, 0, 7); g.fill();
  const gl = o.still ? 0 : t * 10; for (const [lx, ph] of [[240, 0], [290, 2], [380, 1], [420, 3]]) seg(g, [[lx, -200], [lx + Math.sin(gl + ph) * 30, -100], [lx + Math.sin(gl + ph) * 20, 0]], 16, '#2a1c14');
  seg(g, [[150, -170], [280, -220]], 8, '#3a2a1a');
  g.restore();
}
export function carriage(g, x, y, s = 1, t = 0, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * (o.f ?? 1), s);
  const wheel = (wx, r) => { ring(g, wx, -r, r, 10, '#0c0a10'); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI + (o.still ? 0 : -t * 5); seg(g, [[wx - Math.cos(a) * r, -r - Math.sin(a) * r], [wx + Math.cos(a) * r, -r + Math.sin(a) * r]], 4, '#0c0a10'); } };
  rr(g, -260, -440, 400, 300, 30); g.fillStyle = '#0e0c14'; g.fill(); g.strokeStyle = '#c8a040'; g.lineWidth = 4; g.stroke();
  rr(g, -210, -400, 130, 110, 10); g.fillStyle = o.window || '#3a2a10'; g.fill(); rr(g, -40, -400, 130, 110, 10); g.fill();
  if (o.eyes) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 20, -350, 80, EYE.gold, 0.7); g.restore(); circle(g, 6, -350, 6, EYE.gold); circle(g, 34, -350, 6, EYE.gold); }
  circle(g, -60, -300, 40, '#c8a040'); text(g, '♛', -60, -298, { size: 40, color: '#0e0c14' });
  wheel(-180, 90); wheel(80, 90);
  g.fillStyle = '#0a080c'; g.beginPath(); g.ellipse(360, -250, 150, 62, 0, 0, 7); g.fill(); seg(g, [[430, -280], [500, -390]], 54, '#0a080c'); g.beginPath(); g.ellipse(530, -400, 54, 30, 0.5, 0, 7); g.fill();
  const gl = o.still ? 0 : t * 9; for (const [lx, ph] of [[260, 0], [310, 2], [410, 1], [450, 3]]) seg(g, [[lx, -220], [lx + Math.sin(gl + ph) * 30, -110], [lx + Math.sin(gl + ph) * 20, 0]], 18, '#0a080c');
  seg(g, [[150, -200], [300, -240]], 8, '#0a080c');
  g.restore();
}
// floating notice (paper with a crown seal)
export function notice(g, x, y, s = 1, t = 0, o = {}) {
  g.save(); g.translate(x, y + Math.sin(t * 2) * 8); g.rotate(Math.sin(t * 1.3) * 0.03); g.scale(s, s);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, 320, EYE.purple, 0.35); g.restore();
  rr(g, -180, -240, 360, 480, 8); g.fillStyle = '#efe4c8'; g.fill(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 4; g.stroke();
  text(g, o.title || 'READING DAY', 0, -170, { size: 40, color: '#3a2410', font: FONTS.title, spacing: 3 });
  text(g, o.sub || 'BY ORDER OF THE CROWN', 0, -120, { size: 18, color: '#5a3a20', font: FONTS.ui, weight: 900, spacing: 2 });
  ['RED', 'GREEN', 'GOLD', 'VIOLET'].forEach((c, i) => { circle(g, -120, -50 + i * 50, 13, [EYE.red, EYE.green, EYE.gold, EYE.purple][i]); text(g, c, -90, -50 + i * 50, { size: 24, color: '#3a2410', font: FONTS.ui, weight: 900, align: 'left' }); });
  text(g, o.foot || 'IN SIX DAYS', 0, 180, { size: 28, color: '#8a2a1a', font: FONTS.ui, weight: 900, spacing: 3 });
  circle(g, 120, 140, 34, '#a02a1a'); text(g, '♛', 120, 142, { size: 34, color: '#f2d8a0' });
  g.restore();
}
export { grade };
void linGrad; void poly; void FX;
