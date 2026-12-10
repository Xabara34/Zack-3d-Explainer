// lib/gta.js — shared drawings for "One Week by GTA Rules": rule cards, phone message screens, the hospital bill,
// hearts, save icon, empty bar outline, comparison rows. All in local coords (centre = 0,0 unless noted).
import { E, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import { ink, box, chunky, stamp, YEL, INK, PAPER, heart } from './q.js';
import { BP } from './w.js';
import { chunkyText, money$, marker } from './hud.js';
export { chunkyText, money$, marker, heart };

export const GOLD = '#ffd23a', GREEN = '#6ad36a', RED = '#ff4a4a', GREY = '#8a8a96';

// ---- phone screens (draw inside phone(): w=660 h=1180) ----
export function msgHeader(g, w, name = 'UNKNOWN', sub = 'No number') {
  g.fillStyle = '#16161e'; g.fillRect(0, 0, w, 190);
  text(g, '23:00', 50, 44, { size: 24, color: '#aab', font: FONTS.ui, weight: 900, align: 'left' });
  circle(g, 90, 125, 42, '#3a3a4a'); text(g, '?', 90, 127, { size: 50, color: '#fff', font: FONTS.title });
  text(g, name, 150, 112, { size: 40, color: '#fff', font: FONTS.title, align: 'left' });
  text(g, sub, 150, 152, { size: 24, color: '#8a8a9a', font: FONTS.ui, weight: 800, align: 'left' });
}
export function msgScreen(g, w, h) { g.fillStyle = '#0e0e16'; g.fillRect(0, 0, w, h); }
// a grey incoming bubble at y; returns bottom y
export function bubble(g, x, y, bw, lines, p = 1, o = {}) {
  const k = ease.outBack(clamp(p)); if (k <= 0) return y; const size = o.size || 38, lh = size * 1.25, bh = lines.length * lh + 40;
  g.save(); g.translate(x, y); g.scale(k, k); rr(g, 0, 0, bw, bh, 30); g.fillStyle = o.bg || '#2a2a38'; g.fill();
  lines.forEach((l, i) => text(g, l, 32, 20 + lh * (i + 0.5), { size, color: o.color || '#f4efe6', font: FONTS.title, align: 'left' }));
  g.restore(); return y + bh + 24;
}
export function typing(g, x, y, t) { rr(g, x, y, 150, 70, 35); g.fillStyle = '#2a2a38'; g.fill(); for (let i = 0; i < 3; i++) circle(g, x + 42 + i * 33, y + 35 - Math.max(0, Math.sin(t * 8 - i)) * 8, 9, '#8a8a9a'); }
// long grey fine-print line (several thin rows)
export function finePrint(g, x, y, w, rows = 3, a = 1, c = '#6a6a78') { g.save(); g.globalAlpha *= a; for (let i = 0; i < rows; i++) { const ww = i === rows - 1 ? w * 0.6 : w; rr(g, x, y + i * 22, ww, 10, 5); g.fillStyle = c; g.fill(); } g.restore(); }
// the rules list on the phone; off = scroll offset
export function rulesList(g, w, y0, t, o = {}) {
  const R = [['1', 'HURT? REST. HEALTH COMES BACK.'], ['2', 'HEALTH 0 = HOSPITAL.'], ['3', 'MARKERS = MONEY.'], ['4', 'SAVE WHEN YOU SLEEP.']];
  R.forEach(([n, s], i) => { const y = y0 + i * 130; circle(g, 80, y, 36, YEL); text(g, n, 80, y + 2, { size: 40, color: INK, font: FONTS.title }); text(g, s, 135, y, { size: 30, color: '#f4efe6', font: FONTS.ui, weight: 900, align: 'left' }); });
  const fy = y0 + 4 * 130 - 20; circle(g, 80, fy + 20, 36, '#3a3a48'); text(g, '5', 80, fy + 22, { size: 40, color: '#8a8a9a', font: FONTS.title });
  finePrint(g, 135, fy, w - 180, 4, 1, o.hi ? '#a8a8b8' : '#5a5a68');
  return fy;
}

// ---- rule card (flat card body; call inside card()) ----
export function ruleCard(g, t, n, title, sub, icon, o = {}) {
  const a = ease.out(prog(t, 0, 0.35)), cx = E.W / 2, cy = E.H / 2; g.save(); g.globalAlpha *= a; g.translate(cx, cy + (1 - a) * 60);
  ink(g, () => rr(g, -760, -420, 1520, 840, 44), '#fff8ea', 8);
  g.fillStyle = o.head || YEL; rr(g, -756, -416, 1512, 130, 40); g.fill(); g.fillRect(-756, -330, 1512, 44); seg(g, [[-760, -286], [760, -286]], 6, INK);
  circle(g, -640, -351, 50, INK); text(g, n, -640, -348, { size: 66, color: o.head || YEL, font: FONTS.title });
  text(g, title, -560, -351, { size: 58, color: INK, font: FONTS.title, align: 'left' });
  if (sub) text(g, sub, 0, 340, { size: 40, color: '#5a4a3a', font: FONTS.ui, weight: 900 });
  g.save(); g.translate(0, 20); icon(g, t); g.restore(); g.restore();
}

// ---- the hospital bill (paper) ----
export function bill(g, t, o = {}) {
  const rows = o.rows || [['AMBULANCE', 1200], ['X-RAY', 440], ['TREATMENT', 1000]], at = o.at || [0.2, 0.7, 1.2];
  g.save(); g.rotate(o.rot ?? -0.03); ink(g, () => rr(g, -380, -460, 760, 920, 10), '#fbf8f0', 7);
  g.fillStyle = '#e8f0f8'; g.fillRect(-376, -456, 752, 120); text(g, 'CITY HOSPITAL', 0, -410, { size: 50, color: '#2a4a7a', font: FONTS.title }); text(g, 'PATIENT: MAX', 0, -362, { size: 26, color: '#5a6a7a', font: FONTS.ui, weight: 900 });
  rows.forEach(([s, v], i) => { const p = prog(t, at[i], at[i] + 0.25); if (p <= 0) return; const y = -260 + i * 110; g.globalAlpha = p; text(g, s, -320, y, { size: 44, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); text(g, money$(v), 320, y, { size: 44, color: INK, font: FONTS.ui, weight: 900, align: 'right' }); g.globalAlpha = 1; for (let x = -320; x < 320; x += 24) seg(g, [[x, y + 40], [x + 10, y + 40]], 3, '#ccc'); });
  if (o.total != null) { const p = prog(t, o.total, o.total + 0.2); if (p > 0) { seg(g, [[-330, 120], [330, 120]], 6, INK); g.globalAlpha = p; text(g, 'TOTAL', -320, 200, { size: 56, color: INK, font: FONTS.title, align: 'left' }); text(g, '$2,640', 320, 200, { size: 64, color: '#d0302a', font: FONTS.title, align: 'right' }); g.globalAlpha = 1; } }
  if (o.stampAt != null) { const k = ease.outBack(prog(t, o.stampAt, o.stampAt + 0.3)); if (k > 0) { g.save(); g.translate(60, 340); g.rotate(-0.2); g.scale(k * 1, k * 1); g.strokeStyle = '#d0302a'; g.lineWidth = 10; rr(g, -220, -60, 440, 120, 16); g.stroke(); text(g, o.stampStr || 'REAL', 0, 4, { size: 80, color: '#d0302a', font: FONTS.title }); g.restore(); } }
  g.restore();
}

// ---- icons ----
export function saveIcon(g, x, y, s = 1, c = '#5a8ae0', crack = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.moveTo(-80, -80); g.lineTo(50, -80); g.lineTo(80, -50); g.lineTo(80, 80); g.lineTo(-80, 80); g.closePath(); }, c, 7);
  box(g, -50, -80, 90, 55, '#e8eef8', 2, 5); g.fillStyle = INK; g.fillRect(10, -72, 18, 40); box(g, -55, 15, 110, 65, '#f4efe6', 4, 5);
  if (crack > 0) { g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); const p = clamp(crack); const pts = [[-10, -90], [10, -40], [-15, 0], [20, 40], [0, 90]]; const n = Math.max(1, Math.floor(p * pts.length)); g.moveTo(...pts[0]); for (let i = 1; i < n; i++) g.lineTo(...pts[i]); g.stroke(); }
  g.restore();
}
export function hpSlot(g, x, y, w, t, o = {}) { g.save(); g.setLineDash([12, 10]); g.lineDashOffset = -t * 20; g.strokeStyle = alpha(o.c || '#ffffff', o.a ?? 0.8); g.lineWidth = 4; rr(g, x - w / 2, y, w, 22, 8); g.stroke(); g.restore(); }
export function miniHp(g, x, y, w, v = 1, c = GREEN) { rr(g, x - w / 2 - 4, y - 4, w + 8, 30, 8); g.fillStyle = INK; g.fill(); rr(g, x - w / 2, y, w * v, 22, 6); g.fillStyle = c; g.fill(); }
export function bigHeart(g, x, y, s, c = '#ff4a6a', o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 8 / s * s; g.beginPath(); g.moveTo(0, 36); g.bezierCurveTo(-64, -8, -24, -52, 0, -16); g.bezierCurveTo(24, -52, 64, -8, 0, 36); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = alpha('#fff', 0.45); g.beginPath(); g.ellipse(-22, -14, 8, 5, -0.6, 0, 7); g.fill(); g.restore(); }
// coin
export function coin(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.scale(s * Math.abs(Math.cos(rot)) + 0.1, s); ink(g, () => { g.beginPath(); g.arc(0, 0, 40, 0, 7); }, GOLD, 6); text(g, '$', 0, 3, { size: 46, color: '#a07010', font: FONTS.title }); g.restore(); }
// blueprint helpers
export function bpText(g, s, x, y, size = 44, c = BP.cream, o = {}) { text(g, s, x, y, { size, color: c, font: o.font || FONTS.title, align: o.align || 'center', alpha: o.a ?? 1 }); }
export function bpBox(g, x, y, w, h, c = BP.line, lw = 5) { g.save(); g.strokeStyle = c; g.lineWidth = lw; rr(g, x, y, w, h, 14); g.stroke(); g.restore(); }
export function bar(g, x, y, w, h, p, c, label, val, o = {}) { g.save(); g.strokeStyle = BP.line; g.lineWidth = 4; rr(g, x, y, w, h, h / 2); g.stroke(); if (p > 0.01) { rr(g, x + 6, y + 6, (w - 12) * clamp(p), h - 12, (h - 12) / 2); g.fillStyle = c; g.fill(); } if (label) bpText(g, label, x - 30, y + h / 2, 40, BP.cream, { align: 'right' }); if (val) bpText(g, val, x + w + 30, y + h / 2, 40, c, { align: 'left' }); g.restore(); }
export function runner(g, x, y, s = 1, ph = 0, c = BP.line) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.arc(10, -170, 30, 0, 7); g.stroke(); const a = Math.sin(ph) * 0.8; g.beginPath(); g.moveTo(0, -135); g.lineTo(-10, -60); g.moveTo(-10, -60); g.lineTo(-10 + Math.sin(a) * 60, 0); g.moveTo(-10, -60); g.lineTo(-10 - Math.sin(a) * 60, -5); g.moveTo(0, -120); g.lineTo(Math.sin(-a) * 50, -80); g.moveTo(0, -120); g.lineTo(Math.sin(a) * 50, -80); g.stroke(); g.restore(); }
export function ambulance(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => rr(g, -170, -150, 250, 150, 14), '#f4f4f8', 6); ink(g, () => rr(g, 80, -100, 100, 100, 14), '#f4f4f8', 6); box(g, 100, -88, 60, 40, '#8ac8f0', 6, 4); g.fillStyle = '#e03a3a'; g.fillRect(-170, -60, 350, 20); g.fillRect(-70, -130, 20, 60); g.fillRect(-90, -110, 60, 20); circle(g, -110, 0, 32, INK); circle(g, 120, 0, 32, INK); circle(g, -110, 0, 14, '#888'); circle(g, 120, 0, 14, '#888'); circle(g, -40, -160, 16, Math.floor(t * 6) % 2 ? '#ff3a3a' : '#3a6aff'); g.restore(); }
export function grocery(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.moveTo(-40, -70); g.lineTo(40, -70); g.lineTo(48, 0); g.lineTo(-48, 0); g.closePath(); }, '#d8b888', 5); circle(g, -15, -78, 14, '#5ab04a'); circle(g, 14, -82, 12, '#e04a3a'); seg(g, [[-8, -96], [-2, -120]], 5, '#5ab04a'); g.restore(); }

// a name tag near the top-centre (keeps the bottom-left free for the minimap)
export const tagTop = (str, sub, c = YEL) => (g, t) => { const k = ease.outBack(prog(t, 0.15, 0.5)); if (k <= 0) return; g.save(); g.translate(E.W / 2, 200); g.scale(k, k); g.font = '900 60px Fredoka'; const w = Math.max(g.measureText(str).width, 260) + 90; rr(g, -w / 2, -56, w, 112, 24); g.fillStyle = 'rgba(10,12,24,.82)'; g.fill(); g.strokeStyle = c; g.lineWidth = 5; g.stroke(); text(g, str, 0, -10, { size: 56, color: c, font: FONTS.title }); if (sub) text(g, sub, 0, 36, { size: 28, color: '#f4efe6', font: FONTS.ui, weight: 900 }); g.restore(); };
