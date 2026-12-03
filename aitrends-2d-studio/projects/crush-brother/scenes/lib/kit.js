// lib/kit.js — shared story props: the note, chunky titles, blink lids, cards, phone UI, memory icons.
import { E, V, clamp, lerp, prog, ease, alpha, shade, mix, rr, seg, circle, poly, glow, text, FONTS, rng, linGrad } from '/engine/core.js';
import { ink, box } from '../sets/sets.js';
export const INK = '#0a0a10', YEL = '#ffc61a', PAPER = '#f8f4e8';

// handwriting: Fredoka with a little jitter; reveal = number of characters shown (fractional ok)
export function hand(g, str, x, y, o = {}) {
  const { size = 60, color = '#3a3a4a', reveal = 1e9, seed = 3, align = 'left' } = o; const r = rng(seed);
  g.save(); g.font = `600 ${size}px "Fredoka"`; g.textBaseline = 'middle'; g.fillStyle = color;
  let w = 0; for (const ch of str) w += g.measureText(ch).width * 0.96; let cx = align === 'center' ? x - w / 2 : x;
  [...str].forEach((ch, i) => { const jy = (r() - 0.5) * size * 0.08, rot = (r() - 0.5) * 0.12, cw = g.measureText(ch).width * 0.96;
    if (i < Math.floor(reveal)) { g.save(); g.translate(cx + cw / 2, y + jy); g.rotate(rot); g.textAlign = 'center'; g.fillText(ch, 0, 0); g.restore(); } cx += cw; });
  g.restore(); return w;
}
// the note: lined notebook scrap. o = { reveal (0..1 of the question), yes (0..1 box drawn), no, check: 'yes'|null (0..1 tick), crease (fold lines), worn }
export function note(g, x, y, w, rot = 0, o = {}) {
  const h = w * 0.72; g.save(); g.translate(x, y); g.rotate(rot);
  g.save(); g.globalAlpha *= 0.35; g.fillStyle = '#000'; g.fillRect(-w / 2 + 14, -h / 2 + 18, w, h); g.restore();
  // torn top edge
  ink(g, () => { g.beginPath(); g.moveTo(-w / 2, -h / 2 + 8); for (let i = 0; i <= 24; i++) g.lineTo(-w / 2 + w * i / 24, -h / 2 + (i % 2 ? 0 : 10)); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.closePath(); }, o.worn ? '#efe4c8' : PAPER, 5);
  g.save(); g.strokeStyle = alpha('#7aa0d8', 0.55); g.lineWidth = 2; for (let k = 1; k < 7; k++) { const yy = -h / 2 + k * h / 7; g.beginPath(); g.moveTo(-w / 2 + 4, yy); g.lineTo(w / 2 - 4, yy); g.stroke(); }
  g.strokeStyle = alpha('#e07a7a', 0.6); g.beginPath(); g.moveTo(-w / 2 + w * 0.1, -h / 2 + 12); g.lineTo(-w / 2 + w * 0.1, h / 2); g.stroke(); g.restore();
  if (o.crease) { g.strokeStyle = alpha('#a89878', 0.5 * o.crease); g.lineWidth = 2; for (const [a, b] of [[[0, -h / 2], [0, h / 2]], [[-w / 2, 0], [w / 2, 0]], [[-w / 4, -h / 2], [-w / 4, h / 2]], [[w / 4, -h / 2], [w / 4, h / 2]]]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
  const q = 'Hailey, do you like me?', s = w / 620;
  hand(g, q, -w / 2 + w * 0.14, -h / 2 + h * 0.28, { size: 58 * s, reveal: (o.reveal ?? 1) * q.length + 0.5, seed: 4 });
  const bx = (k) => -w / 2 + w * (0.2 + k * 0.38), by = h * 0.16, bs = 46 * s;
  [['yes', 'Yes'], ['no', 'No']].forEach(([key, lab], k) => { const p = o[key] ?? 1; if (p <= 0) return;
    g.save(); g.strokeStyle = '#3a3a4a'; g.lineWidth = 4 * s; g.lineCap = 'round'; const L = p * 4; const pts = [[bx(k), by], [bx(k) + bs, by], [bx(k) + bs, by + bs], [bx(k), by + bs], [bx(k), by]];
    g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i <= 4; i++) { const f = clamp(L - (i - 1)); if (f <= 0) break; g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); } g.stroke(); g.restore();
    if (p > 0.6) hand(g, lab, bx(k) + bs * 1.5, by + bs / 2, { size: 54 * s, seed: 7 + k }); });
  if (o.check) { const p = clamp(o.checkP ?? 1), k = o.check === 'yes' ? 0 : 1; g.save(); g.strokeStyle = '#1a2a8a'; g.lineWidth = 7 * s; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const a = [bx(k) + bs * 0.15, by + bs * 0.5], b = [bx(k) + bs * 0.45, by + bs * 0.85], c = [bx(k) + bs * 1.1, by - bs * 0.2];
    g.moveTo(...a); if (p < 0.4) g.lineTo(lerp(a[0], b[0], p / 0.4), lerp(a[1], b[1], p / 0.4)); else { g.lineTo(...b); g.lineTo(lerp(b[0], c[0], (p - 0.4) / 0.6), lerp(b[1], c[1], (p - 0.4) / 0.6)); } g.stroke(); g.restore(); }
  g.restore();
}
// chunky outlined title text (thumbnail style). lines = [[str, size, fill, glow]]
export function chunky(g, lines, x, y, o = {}) {
  let yy = y; for (const [str, size, fill, gl] of lines) {
    g.save(); g.font = `900 ${size}px "Nunito"`; g.textAlign = o.align || 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; if (o.alpha != null) g.globalAlpha *= o.alpha;
    if (o.rot) { g.translate(x, yy); g.rotate(o.rot); g.translate(-x, -yy); }
    g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowOffsetX = size * 0.05; g.shadowOffsetY = size * 0.07; g.lineWidth = size * 0.2; g.strokeStyle = '#000'; g.strokeText(str, x, yy);
    g.shadowColor = 'transparent'; g.strokeText(str, x, yy); if (gl) { g.shadowColor = gl; g.shadowBlur = 30; }
    g.fillStyle = fill; g.fillText(str, x, yy); g.restore(); yy += size * 1.0; }
}
// eyelids for POV blinks: open = 0 (closed) .. 1 (open)
export function lids(g, open) { const h = E.H / 2 * (1 - clamp(open)); if (h <= 0) return; g.save(); g.fillStyle = '#050308'; g.beginPath(); g.moveTo(0, 0); g.lineTo(E.W, 0); g.lineTo(E.W, h * 0.9); g.quadraticCurveTo(E.W / 2, h * 1.25, 0, h * 0.9); g.closePath(); g.fill(); g.beginPath(); g.moveTo(0, E.H); g.lineTo(E.W, E.H); g.lineTo(E.W, E.H - h * 0.9); g.quadraticCurveTo(E.W / 2, E.H - h * 1.25, 0, E.H - h * 0.9); g.closePath(); g.fill(); g.restore(); }
export const blinkOpen = (t, keys) => { // keys: [[t, open], ...] linear
  if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], ease.inOut((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]))); return keys[keys.length - 1][1]; };
// little memory icons orbiting a point (the note, class photo, controller, slurpee, hoodie)
export function memories(g, t, x, y, R, a = 1) {
  const items = ['note', 'photo', 'pad', 'cup', 'hood']; items.forEach((it, k) => {
    const ang = t * 0.5 + k * Math.PI * 2 / items.length, px = x + Math.cos(ang) * R, py = y + Math.sin(ang) * R * 0.45 - 20, sc = 0.8 + 0.2 * Math.sin(ang);
    g.save(); g.globalAlpha *= a * (0.55 + 0.45 * Math.sin(ang)); g.translate(px, py); g.scale(sc, sc);
    glow(g, 0, 0, 70, '#ffe08a', 0.35);
    if (it === 'note') box(g, -30, -22, 60, 44, PAPER, 4, 4);
    if (it === 'photo') { box(g, -34, -26, 68, 52, '#fff', 4, 4); g.fillStyle = '#7ab0e0'; g.fillRect(-26, -18, 52, 36); for (let i = 0; i < 4; i++) circle(g, -18 + i * 12, -2, 5, '#101018'); }
    if (it === 'pad') { box(g, -34, -16, 68, 32, '#2a2a36', 14, 4); circle(g, 14, -2, 5, '#e04a3a'); circle(g, -14, -2, 5, '#4ad0ff'); }
    if (it === 'cup') { box(g, -18, -26, 36, 50, '#fff', 6, 4); g.fillStyle = '#2a8af0'; g.fillRect(-14, -24, 28, 12); }
    if (it === 'hood') box(g, -30, -26, 60, 52, YEL, 16, 4);
    g.restore(); });
}
// card with big centred words (age cards, TWICE, etc.)
export function stamp(g, t, str, o = {}) { const { at = 0.1, size = 150, color = '#fff', x = E.W / 2, y = E.H / 2, rot = -0.05, sub } = o; const k = ease.outBack(prog(t, at, at + 0.3)); if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); chunky(g, [[str, size, color]], 0, size * 0.35); if (sub) chunky(g, [[sub, size * 0.35, '#ffe27a']], 0, size * 0.95); g.restore(); }
