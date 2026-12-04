// ACT 2 · HAILEY'S ROOM (s014–s030)
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, Q, K, baby, sitY, tk, OUTFIT, ink, box, chunky, stamp, hand, classPhoto, mitt, arm, grade, YEL, INK, PAPER, toonFace } from '../lib/q.js';
import { cart } from '../sets/sets2.js';

const NIGHT = { night: true, mirror: 'class' };
const DAY = { mirror: 'class' };
// props
export const crib = (x, d = 1.02) => ({ type: 'fn', d, draw: (g, GY) => { const X = E.W / 2 + x; ink(g, () => rr(g, X - 230, GY - 470, 460, 24, 10), '#f2ece0', 5); ink(g, () => rr(g, X - 230, GY - 120, 460, 24, 10), '#f2ece0', 5); for (let k = 0; k <= 9; k++) seg(g, [[X - 220 + k * 49, GY - 450], [X - 220 + k * 49, GY - 100]], 9, '#f2ece0'); for (const d2 of [-1, 1]) box(g, X + d2 * 230 - 16, GY - 500, 32, 500, '#f2ece0', 8, 5); } });
export const bouncer = (x, d = 1.0) => ({ type: 'fn', behind: true, d, draw: (g, GY) => { const X = E.W / 2 + x; seg(g, [[X - 120, GY], [X + 120, GY]], 10, '#a8a8b0'); seg(g, [[X - 100, GY], [X - 40, GY - 120]], 8, '#a8a8b0'); seg(g, [[X + 100, GY], [X + 60, GY - 120]], 8, '#a8a8b0'); ink(g, () => { g.beginPath(); g.moveTo(X - 80, GY - 230); g.quadraticCurveTo(X - 40, GY - 90, X + 90, GY - 110); g.lineTo(X + 100, GY - 70); g.quadraticCurveTo(X - 70, GY - 40, X - 110, GY - 220); g.closePath(); }, '#8ad0e8', 5); } });
export const plush = (x, y, c = '#c8906a', s = 1, d = 1.0) => ({ type: 'fn', d, draw: (g, GY) => { const X = E.W / 2 + x, Y = GY + y; g.save(); g.translate(X, Y); g.scale(s, s); for (const dx of [-34, 34]) ink(g, () => { g.beginPath(); g.arc(dx, -100, 22, 0, 7); }, c, 4); ink(g, () => { g.beginPath(); g.ellipse(0, -30, 56, 46, 0, 0, 7); }, c, 4); ink(g, () => { g.beginPath(); g.arc(0, -86, 44, 0, 7); }, c, 4); circle(g, -14, -90, 6, INK); circle(g, 14, -90, 6, INK); circle(g, 0, -74, 8, shade(c, -0.4)); g.restore(); } });
const notes = (g, t, x, y) => { for (let k = 0; k < 5; k++) { const ph = (t * 0.45 + k / 5) % 1; text(g, k % 2 ? '♪' : '♫', x + Math.sin(ph * 6 + k) * 60 + k * 14, y - ph * 300, { size: 54, color: alpha('#fff4c8', Math.sin(ph * Math.PI)), font: FONTS.ui }); } };

// s014 — the baby wails in the crib; Hailey stumbles in
st('s014', 'hroom', { ...NIGHT, bedX: -1150 }, [
  { c: 'BUG', x: -260, y: -110, f: 1, pose: 'cheer', e: 'babyCry', shake: true },
  { c: 'HAILEY_PJ', x: 0, f: -1, walk: [900, 260, 0.3, 1.6], pose: [[0, 'stand'], [1.6, Q.faceHands]], e: [[0, 'sleepy'], [1.7, 'worried']] }],
  { props: [crib(-260)], cam: { z: [1.35, 1.42], x: [40, -40], y: [40, 40] }, fx: [['exclaim', 'BUG', { at: 0.2, str: 'WAAH' }]] });
// s015 — mid-cry, then a sly peek
fc('s015', 'hroom', 'BUG', [[0, 'babyCry'], [1.2, 'smirk']], { setOpt: NIGHT, x: -80, look: [[0, [0, 0]], [1.2, [0.8, 0]]] });
// s016 — clock 2:00 → 4:00
ins('s016', 'hroom', NIGHT, (g, t, info, k) => { const h = 2 + 2 * ease.inOut(prog(t, 0.6, 2.4)); ink(g, () => { g.beginPath(); g.arc(0, 0, 330, 0, 7); }, '#f2ece0', 12); ink(g, () => { g.beginPath(); g.arc(0, 0, 290, 0, 7); }, '#fff8ea', 6);
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; text(g, String(i), Math.cos(a) * 230, Math.sin(a) * 230, { size: 54, color: INK, font: FONTS.title }); }
  const ha = h / 12 * Math.PI * 2 - Math.PI / 2, ma = (h % 1) * Math.PI * 2 - Math.PI / 2; seg(g, [[0, 0], [Math.cos(ha) * 150, Math.sin(ha) * 150]], 22, INK); seg(g, [[0, 0], [Math.cos(ma) * 240, Math.sin(ma) * 240]], 12, '#e0302a'); circle(g, 0, 0, 20, INK);
  for (const [dx, a] of [[-300, -0.5], [300, 0.5]]) { ink(g, () => { g.beginPath(); g.arc(dx, -300, 70, 0, 7); }, '#e8c84a', 6); }
  const label = h < 3 ? '2:00 AM' : h < 3.9 ? '3:00 AM' : '4:00 AM'; chunky(g, [[label, 90, YEL]], 0, 470); }, { push: 0.1, over: (g, t) => { if (t > 0.6 && t < 2.4) FX.speedLines(g, t, { count: 40, a: 0.15 }); } });
// s017 — pacing in the dark, singing
st('s017', 'hroom', NIGHT, [
  { c: 'HAILEY_PJ', x: 0, xk: [[0, -380], [3.6, 320], [4.4, 320], [8, -300]], f: [[0, 1], [3.9, -1]], pose: Q.shoulderBaby, e: 'sleepy', bounce: true },
  baby('HAILEY_PJ', { e: 'asleep', dy: -30, dx: -10 })],
  { cam: { z: [1.3, 1.38], y: [40, 40] }, world: (g, t, info, { list }) => { const h = list[0]; notes(g, t, h.o.x + 30, GY0(g) - 560); } });
function GY0() { return E.H * 0.82; }
// s018 — "Shh. It's okay, bug."
st('s018', 'hroom', NIGHT, [{ c: 'HAILEY_PJ', x: -60, f: 1, pose: Q.hipHold, e: 'sleepy', still: false }, baby('HAILEY_PJ', { e: 'love', look: [-0.3, -0.4] })],
  { cam: { z: [1.75, 1.85], x: [-20, -20], y: [-60, -70] }, s: 2.4, fx: [['hearts', 'BUG', { from: 1.2 }]] });
// s019 — daylight: the baby lies in the middle of Hailey's room like a tourist
st('s019', 'hroom', DAY, [{ c: 'BUG', x: 40, y: -40, f: 1, rot: -Math.PI / 2, pose: Q.lieSide, e: 'awe', look: [[0, [-0.8, -0.6]], [1.3, [0.8, -0.6]]], wiggle: true }],
  { cam: { z: [1.6, 1.7], x: [-30, 30], y: [250, 250] }, s: 2.6, fx: [['sparkle', 'BUG', { from: 0.6 }]] });
// s020 — naps on her bed among stuffed animals, smug even asleep
st('s020', 'hroom', { ...DAY, bedX: -60 }, [{ c: 'BUG', x: -120, y: -180, f: 1, rot: -Math.PI / 2, pose: Q.lieSide, e: 'smug' }],
  { props: [plush(-380, -200, '#c8906a', 0.9), plush(220, -200, '#f2a8c8', 0.8), plush(340, -205, '#a8d8f0', 0.7)], cam: { z: [1.5, 1.58], x: [-60, -40], y: [110, 110] }, s: 2.4, fx: [['zzz', 'BUG']] });
// s021 — TOP: glow stars bloom on the ceiling
auto('s021', { draw(g, t, info) {
  g.fillStyle = '#241c3c'; g.fillRect(0, 0, E.W, E.H); g.fillStyle = alpha('#3a2e5a', 0.6); for (let x = 0; x < E.W; x += 90) g.fillRect(x, 0, 30, E.H);
  const R = rng(9); const n = 46; for (let i = 0; i < n; i++) { const x = R() * E.W, y = R() * E.H, s = 14 + R() * 26, a = ease.outBack(prog(t, 0.2 + i * 0.045, 0.6 + i * 0.045)); if (a <= 0) continue;
    g.save(); g.translate(x, y); g.rotate(R() * 2); g.scale(a, a); g.fillStyle = '#d8ffb8'; g.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? s * 0.45 : s; g.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } g.closePath(); g.fill(); g.restore(); glow(g, x, y, s * 3, '#c8ffb0', 0.25 * a); }
  // ceiling fan silhouette + the lamp cord
  ink(g, () => { g.beginPath(); g.arc(E.W / 2, E.H / 2, 90, 0, 7); }, '#2e2648', 6);
  grade(g, null, t, 1); } });
// s022 — she snores like a leaf blower; his hair blows back
st('s022', 'hroom', { ...NIGHT, bedX: 0 }, [
  { c: 'HAILEY_PJ', x: -200, y: -50, f: 1, rot: -Math.PI / 2, pose: Q.lieSide, e: 'asleep', still: true },
  { c: 'BUG', x: 210, y: -186, f: -1, rot: Math.PI / 2, pose: Q.lieSide, e: [[0, 'deadpan'], [1.2, 'shocked']] }],
  { cam: { z: [1.5, 1.6], x: [0, 0], y: [110, 110], shake: [0.3, 4] }, s: 2.3, fx: [['zzz', 'HAILEY_PJ']],
    world: (g, t, info, { GY }) => { for (let k = 0; k < 9; k++) { const ph = (t * 2 + k / 9) % 1, y = GY - 420 + (k - 4) * 18; g.strokeStyle = alpha('#e8f2ff', 0.6 * (1 - ph)); g.lineWidth = 6; g.beginPath(); g.moveTo(E.W / 2 - 40 + ph * 260, y); g.lineTo(E.W / 2 + 40 + ph * 260, y + Math.sin(ph * 9) * 8); g.stroke(); } } });
// s023 — kissing practice on the back of her hand; the baby watches in horror
st('s023', 'hroom', DAY, [
  { c: 'HAILEY', x: 260, f: 1, pose: Q.mouth, e: 'love', look: [1, 0] },
  { c: 'BUG', x: -420, y: -90, f: 1, pose: 'sit', e: [[0, 'deadpan'], [1.2, 'gross']], look: [1, -0.4] }],
  { props: [bouncer(-420)], cam: { z: [1.38, 1.45], x: [-30, 0], y: [50, 50] }, fx: [['hearts', 'HAILEY', { from: 0.4 }], ['sweat', 'BUG', { from: 1.3 }]] });
// s024 — push in on the mirror: the class photo in the corner
ins('s024', 'hroom', DAY, (g, t, info, k) => {
  ink(g, () => { g.beginPath(); g.moveTo(0, 430); g.bezierCurveTo(-680, -40, -360, -560, 0, -260); g.bezierCurveTo(360, -560, 680, -40, 0, 430); g.closePath(); }, '#f6d0e0', 18);
  ink(g, () => { g.beginPath(); g.moveTo(0, 340); g.bezierCurveTo(-540, -40, -290, -440, 0, -180); g.bezierCurveTo(290, -440, 540, -40, 0, 340); g.closePath(); }, '#cfe8f6', 8);
  g.fillStyle = alpha('#fff', 0.5); g.fillRect(-260, -170, 40, 260); g.fillRect(-200, -200, 16, 200);
  classPhoto(g, 300, -250, 300, t, { rot: 0.18 }); }, { push: 0.35, x: -80, y: 60, z: 0.9 });
// s025 — the photo: back row, blinking; a red circle
ins('s025', 'hroom', DAY, (g, t, info, k) => { classPhoto(g, 0, 0, 1500, t, { hi: ease.inOut(prog(t, 0.3, 1.4)) }); }, { push: 0.2, x: -60, y: 60, z: 0.8, over: (g, t) => { if (t > 1.4) FX.sparkle(g, E.W * 0.62, E.H * 0.3, 40, '#fff', 0.6); } });
// s026 — Sunday makeup practice
st('s026', 'hroom', DAY, [
  { c: 'HAILEY', x: 160, f: -1, pose: 'kneel', e: 'determined', look: [-0.6, 0.2] },
  { c: 'BUG_SHADOW', x: -150, y: -6, f: 1, pose: 'sit', e: 'flat', look: [0.6, -0.3] }],
  { cam: { z: [1.75, 1.85], x: [0, 0], y: [-10, -10] }, s: 2.4,
    world: (g, t, info, { list }) => { const h = list[0]; const p = Math.sin(t * 6) * 14; const bx = E.W / 2 - 80 + p, by = E.H * 0.82 - 300 + p * 0.5; seg(g, [[bx + 120, by + 80], [bx, by]], 10, '#c8a070'); circle(g, bx, by, 14, '#2a8af0'); } });
// s027 — grocery store in blue eyeshadow
st('s027', 'grocery', {}, [
  { c: 'MOM', x: 200, f: -1, pose: Q.hold, e: 'neutral', look: [-1, 0] },
  { c: 'BUG_SHADOW', x: -80, y: -330, f: 1, pose: 'sit', e: 'deadpan', look: [0, 0.1] },
  { c: 'BRIANNA', x: -900, f: 1, walk: [-1100, -600, 0, 3], e: 'surprised', look: [1, 0], dim: true }],
  { props: [{ type: 'fn', d: 1, draw: (g, GY) => cart(g, E.W / 2 - 60, GY, 1.25) }], cam: { z: [1.3, 1.36], x: [-80, 40], y: [40, 40] }, fx: [['sparkle', 'BUG_SHADOW']] });
// s028 — Hailey tells you everything
st('s028', 'hroom', { ...DAY, bedX: 0 }, [
  { c: 'HAILEY', x: -170, y: sitY('HAILEY', 205), f: 1, pose: Q.sitCross, e: [[0, 'happy'], [1, 'smug'], [2, 'laugh']], nod: true, look: [1, 0] },
  { c: 'BUG', x: 190, y: sitY('BUG', 215), f: -1, pose: 'sitBack', e: 'deadpan', look: [-1, 0] }],
  { props: [plush(300, -205, '#f2a8c8', 0.7)], cam: { z: [1.5, 1.55], y: [80, 80] }, s: 2.4,
    world: (g, t, info, { GY }) => { for (let k = 0; k < 4; k++) { const ph = (t * 1.2 + k / 4) % 1; text(g, ['blah', 'OMG', 'and then', 'like'][k], E.W / 2 - 40 + ph * 120, GY - 520 - ph * 160, { size: 40, color: alpha('#fff', Math.sin(ph * Math.PI)), font: FONTS.title, stroke: 6, strokeColor: INK }); } } });
// s029 — the math test: D-, a forged signature
ins('s029', 'hroom', DAY, (g, t, info, k) => {
  g.rotate(-0.04); ink(g, () => rr(g, -480, -620, 960, 1240, 8), PAPER, 8); g.strokeStyle = alpha('#7aa0d8', 0.45); g.lineWidth = 3; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(-460, -440 + i * 60); g.lineTo(460, -440 + i * 60); g.stroke(); }
  text(g, 'MATH · UNIT 4 TEST', -420, -540, { size: 46, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); for (let i = 0; i < 6; i++) { hand(g, `${i + 1}) 3x + ${i + 2} = ${i * 3 + 11}`, -400, -380 + i * 120, { size: 44, seed: i }); text(g, i % 3 ? '✗' : '✓', 330, -380 + i * 120, { size: 60, color: '#e0302a', font: FONTS.ui }); }
  const a = ease.outBack(prog(t, 0.3, 0.7)); g.save(); g.translate(260, -420); g.scale(a, a); g.rotate(-0.2); circle(g, 0, 0, 110, alpha('#e0302a', 0)); g.strokeStyle = '#e0302a'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 110, 0, 7); g.stroke(); text(g, 'D-', 0, 6, { size: 120, color: '#e0302a', font: FONTS.title }); g.restore();
  text(g, 'Parent signature:', -420, 480, { size: 36, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); hand(g, 'Mom', -80, 470, { size: 90, color: '#2a3a9a', reveal: prog(t, 1.0, 2.0) * 3.5, seed: 11 });
  if (t > 2.0) { g.strokeStyle = '#2a3a9a'; g.lineWidth = 5; g.beginPath(); g.moveTo(-80, 520); g.quadraticCurveTo(60, 560, 180, 510); g.stroke(); } }, { push: 0.15, rot: 0 });
// s030 — dog food commercial; Hailey sobs. TWICE.
st('s030', 'living', { tvShow: 'dog', tvX: 820, couchX: -260 }, [
  { c: 'HAILEY', x: -260, y: sitY('HAILEY', 190), f: 1, pose: Q.sitFaceHands, e: 'cry', shake: true }],
  { cam: { z: [1.35, 1.4], x: [80, 120], y: [90, 90] }, fx: [['sweat', 'HAILEY']],
    over: (g, t, info) => { const a = tk('Twice', info) || info.dur * 0.6; stamp(g, t, 'TWICE.', { at: a, size: 170, color: YEL, y: E.H * 0.24, rot: -0.08 }); } });
