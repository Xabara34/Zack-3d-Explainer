// ACT 7–8 · THE HANDSHAKE, THE TRUTH, THE YARD SALE (s179–s250)
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, data, age, phone, appBar, bugLogo, bugThumb, comment, commas, Q, K, sitY, tk, OUTFIT, POSES, ink, box, chunky, stamp, hand, note, mitt, arm, grade, YEL, INK, PAPER, APP, toonFace, heart, classPhoto, slurp } from '../lib/q.js';
import { table, headstone, juiceBox, fridge, cart } from '../sets/sets2.js';
import { armsOf } from './03_baby.js';

const H = 'HAILEY_HS', CA = 'CALEB_HS', K4 = 'BUG4';
const couchSit = (c, x, o = {}) => ({ c, x, y: sitY(c, 190), f: x < 0 ? 1 : -1, pose: 'sit', ...o });
const PARTY5 = { tv: false, party: 'HAPPY 5TH BIRTHDAY BUG!' };
const cakeProp = (x, lit = true) => ({ type: 'fn', d: 1.03, draw: (g, GY) => { const X = E.W / 2 + x; table(g, X, GY + 40, 560, '#f2efe6', 170); ink(g, () => rr(g, X - 130, GY - 250, 260, 120, 14), '#ffd0e0', 5); ink(g, () => rr(g, X - 90, GY - 330, 180, 90, 12), '#fff8f0', 5); for (let k = 0; k < 5; k++) { seg(g, [[X - 60 + k * 30, GY - 330], [X - 60 + k * 30, GY - 370]], 6, ['#6ab0ff', '#ff8ab0', '#ffd84a', '#5ad08a', '#c84aa0'][k]); if (lit) { circle(g, X - 60 + k * 30, GY - 380, 7, '#ffb040'); glow(g, X - 60 + k * 30, GY - 380, 40, '#ffb040', 0.5); } } } });
const hsPose = { ...POSES.stand, eF: [34, -130], hF: [66, -126] };
const hsElbow = { ...POSES.stand, eF: [50, -150], hF: [20, -190] };
const hsWiggle = { ...POSES.stand, eF: [30, -170], hF: [56, -206], eB: [-24, -170], hB: [-50, -206] };
const hsSneeze = { ...POSES.stand, head: [14, -200], eF: [24, -160], hF: [28, -192] };
const hsSnap = { ...POSES.stand, eF: [40, -160], hF: [72, -180] };
export const HS = [hsPose, hsElbow, hsSnap, hsWiggle, hsSneeze, hsPose];

// s179 — you scream until he leaves
st('s179', 'living', { tv: false }, [{ c: K4, x: -100, f: 1, pose: 'cheer', e: 'babyCry', shake: true }, { c: CA, x: 0, f: -1, walk: [300, 1000, 1.2, 3.6], e: 'nervous', pose: 'stand' }],
  { cam: { z: [1.35, 1.4], x: [0, 60], y: [20, 20], shake: [0.2, 6] }, over: (g, t) => stamp(g, t, 'AAAAAAAAA!', { at: 0.2, size: 110, color: '#ff4a4a', x: E.W * 0.35, y: E.H * 0.2, rot: -0.08 }) });
// s180 — a worm in his sneaker
ins('s180', 'porch', { doorOpen: 1 }, (g, t, info, k) => { ink(g, () => { g.beginPath(); g.moveTo(-460, 160); g.quadraticCurveTo(-480, -60, -300, -80); g.lineTo(-60, -120); g.quadraticCurveTo(100, -160, 160, -40); g.lineTo(460, 40); g.quadraticCurveTo(520, 160, 420, 200); g.lineTo(-420, 220); g.closePath(); }, '#f4f2ee', 8); ink(g, () => rr(g, -480, 160, 960, 70, 30), '#3aa060', 6); ink(g, () => { g.beginPath(); g.ellipse(-120, -110, 160, 50, -0.1, 0, 7); }, '#2a2a30', 5);
  const d = ease.in(prog(t, 0.2, 1.0)); g.save(); g.translate(-120, lerp(-600, -110, d)); g.strokeStyle = '#e08aa0'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 12; i++) g.lineTo(-90 + i * 15, Math.sin(i * 0.8 + t * 8) * 18 + i * 8); g.stroke(); circle(g, -90, 0, 6, INK); g.restore(); if (d < 1) mitt(g, -100, lerp(-700, -210, d), 70); }, { push: 0.08, z: 0.9 });
// s181 — licking every slice
ins('s181', 'kitchen', {}, (g, t, info, k) => { ink(g, () => rr(g, -560, -360, 1120, 720, 8), '#c8a070', 8); ink(g, () => { g.beginPath(); g.arc(0, 0, 320, 0, 7); }, '#f2c04a', 7); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; seg(g, [[0, 0], [Math.cos(a) * 320, Math.sin(a) * 320]], 4, '#c8902a'); } const R = rng(2); for (let i = 0; i < 16; i++) circle(g, (R() - 0.5) * 460, (R() - 0.5) * 460, 26, '#c8302a');
  const n = Math.min(8, Math.floor(t / 0.28)); for (let i = 0; i < n; i++) { const a = i * Math.PI / 4 + Math.PI / 8; g.save(); g.translate(Math.cos(a) * 200, Math.sin(a) * 200); g.fillStyle = alpha('#bfe4ff', 0.75); g.beginPath(); g.ellipse(0, 0, 50, 26, a, 0, 7); g.fill(); g.restore(); }
  text(g, "CALEB'S", 0, -400, { size: 50, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); toonFace(g, 440, 200, 150, { outfit: OUTFIT.BUG4, expr: 'smug', look: [-1, 0.3] }); }, { push: 0.06, z: 0.85 });
// s182 — tattling to Mom about the garage
st('s182', 'kitchen', {}, [{ c: 'MOM', x: 240, f: -1, pose: Q.hip, e: [[0, 'neutral'], [1.6, 'shocked']], look: [-1, 0.5] }, { c: K4, x: -160, f: 1, pose: 'pointUp', e: 'smug', look: [1, -0.6] }],
  { cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, over: (g, t) => { if (t > 0.8) chunky(g, [['"they were KISSING"', 58, '#fff'], ['"in the GARAGE"', 58, '#ff8ab0']], E.W * 0.3, E.H * 0.2, { alpha: clamp((t - 0.8) / 0.2) }); } });
// s183 — Caleb just laughs; the kid hanging off his arm
st('s183', 'living', { tv: false }, [{ c: CA, x: 60, f: -1, pose: { ...POSES.stand, eF: [40, -120], hF: [90, -110] }, e: 'laugh' }, { c: K4, x: -170, y: -40, f: 1, pose: { ...POSES.stand, eF: [20, -190], hF: [40, -230], eB: [10, -190], hB: [30, -230] }, e: 'grit', wiggle: true }],
  { cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, fx: [['laugh', CA, { n: 4 }]] });
// s184 — that makes it worse
fc('s184', 'living', K4, 'angry', { x: -40, look: [0.5, 0], over: (g, t) => { for (let i = 0; i < 4; i++) { const ph = (t * 1.6 + i / 4) % 1; g.fillStyle = alpha('#fff', 0.6 * (1 - ph)); g.beginPath(); g.ellipse(E.W / 2 + (i % 2 ? 200 : -200), E.H * 0.25 - ph * 120, 40 + ph * 30, 28 + ph * 20, 0, 0, 7); g.fill(); } } });
// s185 — fifth birthday; you walk up and hold out your hand
st('s185', 'living', PARTY5, [{ c: 'MOM', x: -820, f: 1, pose: 'clap' in Q ? Q.clap : 'cheer', e: 'joy', d: 0.96 }, { c: H, x: -560, f: 1, pose: Q.clap, e: 'joy', d: 0.96 }, { c: 'DAD', x: 820, f: -1, pose: Q.clap, e: 'joy', d: 0.96 },
  { c: CA, x: 360, f: -1, pose: [[0, Q.clap], [4.6, 'stand']], e: [[0, 'joy'], [4.6, 'surprised']], prop: { type: 'plate', hand: 'B' } }, { c: K4, x: 0, f: 1, walk: [-260, 120, 2.6, 4.4], pose: [[0, 'stand'], [4.4, Q.handOut]], e: [[0, 'flat'], [3, 'determined']] }],
  { props: [cakeProp(-200)], cam: { z: [1.15, 1.3], x: [0, 80], y: [20, 20] }, over: (g, t) => { for (let k = 0; k < 4; k++) { const ph = (t * 0.5 + k / 4) % 1; text(g, '♪', E.W * (0.2 + k * 0.2), E.H * 0.5 - ph * 300, { size: 64, color: alpha('#fff4c8', Math.sin(ph * Math.PI)), font: FONTS.ui }); } stamp(g, t, 'AGE 5', { at: 0.3, size: 90, color: YEL, x: 200, y: 120, rot: -0.08 }); } });
// s186 — the handshake, all fourteen moves
const shakeCast = (eC, eK, o = {}) => [{ c: CA, x: 150, f: -1, pose: HS.map((p, i) => [i * 0.62, p]), e: eC, prop: o.plate ? { type: 'plate', hand: 'B' } : null }, { c: K4, x: -130, f: 1, pose: HS.map((p, i) => [i * 0.62, p]), e: eK }];
st('s186', 'living', PARTY5, shakeCast([[0, 'surprised'], [1.6, 'shocked']], 'determined', { plate: true }),
  { cam: { z: [1.55, 1.65], x: [0, 0], y: [10, 10] }, over: (g, t) => { const n = Math.min(14, 1 + Math.floor(t / 0.28)); g.save(); g.translate(E.W - 230, 150); ink(g, () => rr(g, -170, -70, 340, 140, 16), '#fff8ea', 6); text(g, `MOVE ${n}/14`, 0, 4, { size: 52, color: INK, font: FONTS.title }); g.restore(); } });
// s187 — diagram: 14 moves, 3 highlighted
data('s187', 'THE HANDSHAKE · 14 MOVES', (g, t, info, k, { pw }) => {
  const moves = ['SHAKE', 'PULL', 'SNAP', 'ELBOW', 'BUMP', 'SLIDE', 'WIGGLE FINGERS', 'THUMB WAR', 'FAKE SNEEZE', 'BLESS YOU', 'POINT', 'SPIN', 'FIST', 'BOOM'];
  const hi = { 'ELBOW': tk('elbow', info) || 0.6, 'WIGGLE FINGERS': tk('wiggle', info) || 1.4, 'FAKE SNEEZE': tk('sneeze', info) || 2.2 };
  moves.forEach((m, i) => { const col = i % 2, row = Math.floor(i / 2), x = -pw / 2 + 90 + col * (pw / 2), y = -230 + row * 72; const on = hi[m] != null && t > hi[m]; const pulse = on ? 1 + 0.08 * Math.sin((t - hi[m]) * 12) * clamp(1 - (t - hi[m])) : 1;
    g.save(); g.translate(x + 200, y); g.scale(pulse, pulse); ink(g, () => rr(g, -200, -28, 600, 56, 18), on ? YEL : '#f2ece0', on ? 5 : 3); text(g, `${i + 1}. ${m}`, -180, 2, { size: 34, color: INK, font: FONTS.title, align: 'left' }); g.restore(); }); }, { h: 860, w: 1500 });
// s188 — Caleb drops his plate
st('s188', 'living', PARTY5, [{ c: CA, x: 120, f: -1, pose: 'shrug', e: 'shocked' }, { c: K4, x: -200, f: 1, pose: 'stand', e: 'flat', look: [1, -0.6] }],
  { cam: { z: [1.5, 1.55], x: [0, 0], y: [20, 20], shake: [0.9, 10] },
    world: (g, t, info, { GY }) => { const k = clamp((t - 0.2) / 0.6), x = E.W / 2 + 200, y = lerp(GY - 300, GY - 10, ease.in(k)); if (k < 1) { g.save(); g.translate(x, y); g.rotate(k * 3); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 70, 18, 0, 0, 7); }, '#f2efe8', 5); ink(g, () => rr(g, -30, -40, 60, 34, 10), '#ffd0e0', 4); g.restore(); } else { const R = rng(6); for (let i = 0; i < 8; i++) { g.save(); g.translate(x + (R() - 0.5) * 260, GY - 6); g.rotate(R() * 6); poly(g, [[0, 0], [34, 8], [10, 26]], '#f2efe8'); g.restore(); } g.fillStyle = '#ffd0e0'; g.beginPath(); g.ellipse(x, GY, 70, 14, 0, 0, 7); g.fill(); } },
    over: (g, t) => stamp(g, t, 'CRASH', { at: 0.8, size: 100, color: '#fff', x: E.W * 0.7, y: E.H * 0.8, rot: 0.1 }) });
// s189 — "Who showed you that?" "You know who."
st('s189', 'living', PARTY5, [{ c: CA, x: 170, f: -1, pose: Q.bend, e: 'scared', look: [-1, 0.5] }, { c: K4, x: -170, f: 1, pose: 'stand', e: 'deadpan', look: [1, -0.6] }], { cam: { z: [1.7, 1.75], x: [0, 0], y: [20, 20] } });
// s190 — Caleb leaves before the cake
st('s190', 'porch', { doorOpen: 1 }, [{ c: CA, x: 0, f: 1, walk: [-100, 900, 0.3, 4.2], e: 'scared', outfit: { ...OUTFIT.CALEB_HS, hat: 'none', hair: 'short', hairColor: '#3a2416' }, look: [0, 0.4] }],
  { cam: { z: [1.2, 1.25], x: [0, 100], y: [20, 20] }, world: (g, t, info, { list }) => { const n = list[0]; const x = n.o.x, y = n.o.y - 470; g.save(); g.translate(x, y); g.rotate(0.4); poly(g, [[-40, 20], [40, 20], [0, -80]], '#ff8ab0'); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); circle(g, 0, -80, 10, '#ffd84a'); g.restore(); } });
// s191 — CALL ENDED
phone('s191', (g, t, info, k, { w }) => { g.fillStyle = '#1a1a2a'; g.fillRect(0, 0, w, 1200); toonFace(g, w / 2, 360, 140, { outfit: OUTFIT.CALEB_HS, expr: 'sad' }); text(g, 'CALEB', w / 2, 580, { size: 64, color: '#fff', font: FONTS.title }); const ended = t > 2.6; text(g, ended ? 'CALL ENDED' : '0:' + String(Math.floor(t * 9)).padStart(2, '0'), w / 2, 650, { size: 40, color: ended ? '#ff6a6a' : '#a8a8b8', font: FONTS.ui, weight: 900 });
  circle(g, w / 2, 980, 70, '#e0302a'); seg(g, [[w / 2 - 34, 980], [w / 2 + 34, 980]], 14, '#fff'); }, { set: 'hroom', setOpt: { mirror: 'strip' } });
// s192 — a week of crying; tissues pile up
st('s192', 'hroom', { mirror: 'strip', bedX: 0 }, [{ c: H, x: -40, y: sitY(H, 205), f: 1, pose: Q.sitFaceHands, e: 'cry' }],
  { cam: { z: [1.3, 1.35], x: [0, 0], y: [30, 30] }, world: (g, t, info, { GY }) => { const n = Math.floor(t * 10); const R = rng(3); for (let i = 0; i < Math.min(60, n); i++) { const x = E.W / 2 + (R() - 0.5) * 900, y = GY - 10 - R() * 60; ink(g, () => { g.beginPath(); g.arc(x, y, 22, 0, 7); }, '#ffffff', 3); } },
    over: (g, t, info) => { const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']; const i = Math.min(6, Math.floor(t / (info.dur / 7))); g.save(); g.translate(E.W - 200, 150); ink(g, () => rr(g, -110, -90, 220, 180, 14), '#fff8ea', 6); g.fillStyle = '#e0302a'; g.fillRect(-106, -86, 212, 50); text(g, 'DAY', 0, -60, { size: 30, color: '#fff', font: FONTS.title }); text(g, days[i], 0, 30, { size: 64, color: INK, font: FONTS.title }); g.restore(); } });
// s193 — you do (in the doorway)
fc('s193', 'hroom', K4, 'sad', { setOpt: { mirror: 'strip', night: true }, x: 260, look: [-0.8, 0] });
// s194 — you climb into her bed
st('s194', 'hroom', { night: true, mirror: 'strip', bedX: 0 }, [{ c: H, x: -150, y: 0, f: 1, rot: -Math.PI / 2, pose: Q.lieSide, e: 'sad' }, { c: K4, x: 0, f: 1, walk: [600, 260, 0, 2.2], pose: [[0, 'stand'], [2.3, 'sit']], yk: [[0, -6], [2.2, -6], [2.6, -110]], e: 'determined', look: [-1, 0.3] }],
  { cam: { z: [1.45, 1.5], x: [60, 60], y: [80, 80] } });
// s195 — "Hailey, it's me. It's Noah."
fc('s195', 'hroom', K4, [[0, 'nervous'], [1.2, 'determined']], { setOpt: { night: true, mirror: 'strip' }, x: -120, look: [0.6, 0], as: 'NOAH' });
// s196 — she sits up and looks at you for a long time
st('s196', 'hroom', { night: true, mirror: 'strip', bedX: 0 }, [{ c: H, x: -180, y: sitY(H, 205), f: 1, pose: 'sit', e: [[0, 'surprised'], [1.5, 'confused']], look: [1, 0.3] }, { c: K4, x: 200, y: sitY(K4, 205), f: -1, pose: 'sit', e: 'nervous', look: [-1, -0.2] }],
  { cam: { z: [1.55, 1.75], x: [0, 0], y: [80, 80] } });
// s197 — "Don't. That's not funny."
fc('s197', 'hroom', H, 'angry', { setOpt: { night: true, mirror: 'strip' }, x: 160, look: [-0.7, 0.2] });
// s198 — she cries harder; he sits there
st('s198', 'hroom', { night: true, mirror: 'strip', bedX: 0 }, [{ c: H, x: -180, y: sitY(H, 205), f: 1, pose: Q.sitFaceHands, e: 'cry', shake: true }, { c: K4, x: 220, y: sitY(K4, 205), f: -1, pose: 'sit', e: 'sad', look: [-1, 0.2] }],
  { cam: { z: [1.45, 1.5], x: [0, 0], y: [80, 80] } });
// s199 — in the morning she tells Mom
st('s199', 'kitchen', {}, [{ c: H, x: -220, f: 1, pose: 'explain', e: 'worried' }, { c: 'MOM', x: 220, f: -1, pose: Q.hold, e: 'worried', prop: { type: 'cup' } }, { c: K4, x: 640, y: -224, f: -1, pose: 'sit', e: 'flat', look: [-1, 0] }],
  { props: [{ type: 'fn', behind: true, d: 0.99, draw: (g, GY) => { const X = E.W / 2 + 640; seg(g, [[X - 60, GY], [X - 30, GY - 260]], 10, '#f2ece0'); seg(g, [[X + 60, GY], [X + 30, GY - 260]], 10, '#f2ece0'); ink(g, () => rr(g, X - 70, GY - 280, 140, 26, 8), '#f2ece0', 5); } }], cam: { z: [1.3, 1.35], x: [60, 60], y: [20, 20] } });
// s200 — the doctor
st('s200', 'doctor', { tableX: -300 }, [{ c: K4, x: -300, y: sitY(K4, 300), f: 1, pose: 'sit', e: 'flat', look: [1, 0] }, { c: 'DOCTOR', x: 220, f: -1, pose: { ...POSES.stand, eF: [20, -150], hF: [36, -160] }, e: 'smile', prop: { type: 'paper' } }, { c: 'MOM', x: 620, f: -1, pose: 'crossArms', e: 'worried' }],
  { cam: { z: [1.2, 1.25], x: [0, 20], y: [20, 20] } });
// s201 — data: it usually fades by six or seven
data('s201', 'CHILDREN WHO REPORT "PAST LIVES"', (g, t, info, k, { pw }) => { const x0 = -pw / 2 + 120, x1 = pw / 2 - 120; seg(g, [[x0, 120], [x1, 120]], 8, INK); for (let a = 2; a <= 9; a++) { const x = lerp(x0, x1, (a - 2) / 7); seg(g, [[x, 104], [x, 136]], 5, INK); text(g, 'AGE ' + a, x, 170, { size: 30, color: INK, font: FONTS.title }); }
  g.strokeStyle = '#e0302a'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); const p = ease.inOut(prog(t, 0.2, 2)); for (let i = 0; i <= 50 * p; i++) { const u = i / 50; const x = lerp(x0, x1, u), y = 100 - 300 * (u < 0.2 ? u / 0.2 : u < 0.55 ? 1 : Math.max(0, 1 - (u - 0.55) / 0.25)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  if (t > 1.6) { g.fillStyle = alpha('#ffc61a', 0.35); g.fillRect(lerp(x0, x1, 4 / 7), -220, lerp(x0, x1, 5 / 7) - lerp(x0, x1, 4 / 7), 340); text(g, 'usually fades by 6–7', lerp(x0, x1, 4.5 / 7), -250, { size: 40, color: INK, font: FONTS.title }); } }, { h: 760 });
// s202 — "So he'll grow out of it."
st('s202', 'doctor', { tableX: -300 }, [{ c: K4, x: -300, y: sitY(K4, 300), f: 1, pose: 'sit', e: 'deadpan', look: [1, 0] }, { c: 'DOCTOR', x: 120, f: 1, pose: 'explain', e: 'smile', look: [1, 0] }, { c: 'MOM', x: 520, f: -1, pose: Q.heart, e: 'happy' }],
  { cam: { z: [1.35, 1.4], x: [80, 80], y: [20, 20] } });
// s203 — AGE 6
age('s203', 'AGE 6', 'you grow out of it.', { color: '#c8d8f0', bg: ['#141a2a', '#1a2234', '#222c44'], glow: '#6a8ac8' });
// s204 — you never say Noah again
fc('s204', 'noahroom', K4, 'flat', { setOpt: { night: false }, x: 0, look: [0, 0.2], over: (g, t, info, { cx, cy, r }) => { const a = clamp((t - 0.6) / 0.4); g.save(); g.globalAlpha *= a; ink(g, () => rr(g, cx - r * 0.5, cy + r * 0.32, r, r * 0.16, 10), '#e8e0d0', 4); g.restore(); } });
// s205 — Hailey's door, closed; you walk past
st('s205', 'noahroom', { night: false, bedX: -1400, doorX: 300 }, [{ c: K4, x: 0, f: 1, walk: [-700, 800, 0, 2.3], e: 'flat', look: [-0.3, 0.2] }], { cam: { z: [1.2, 1.25], x: [0, 60], y: [20, 20] },
  world: (g, t, info, { GY }) => { g.save(); g.translate(E.W / 2 + 300, GY - 440); ink(g, () => rr(g, -70, -40, 140, 80, 10), '#f2a8c8', 4); text(g, 'HAILEY', 0, 4, { size: 30, color: INK, font: FONTS.title }); g.restore(); } });
// s206 — she tries to kiss your head; you duck
st('s206', 'living', { tv: false }, [{ c: H, x: 120, f: -1, pose: Q.bend, e: [[0, 'love'], [1.2, 'sad']] }, { c: K4, x: -100, f: 1, pose: [[0, 'stand'], [0.9, 'crouch']], e: 'flat', look: [-1, 0] }],
  { cam: { z: [1.55, 1.6], x: [0, 0], y: [20, 20] } });
// s207 — first grade: recess tag
st('s207', 'playground', { benchX: -700 }, [], { cam: { z: [1.05, 1.1], x: [-60, 60], y: [20, 20] }, over: (g, t) => stamp(g, t, '1ST GRADE', { at: 0.3, size: 80, color: '#fff', x: 230, y: 120, rot: -0.06 }) });
// s208 — on the bench with a book
st('s208', 'playground', { kids: true, benchX: 0 }, [{ c: K4, x: 0, y: sitY(K4, 125), f: 1, pose: { ...POSES.sit, eF: [24, -114], hF: [40, -124], eB: [18, -114], hB: [34, -126] }, e: 'flat', look: [0.6, 0.8], prop: { type: 'paper', color: '#3a6ab0' } }],
  { cam: { z: [1.55, 1.6], x: [0, 0], y: [60, 60] } });
// s209 — too old for tag, too little for anything else
fc('s209', 'playground', K4, 'sad', { setOpt: { benchX: 0 }, x: 160, look: [-0.8, -0.1], over: (g, t) => { chunky(g, [['TOO OLD', 70, '#fff']], E.W * 0.22, E.H * 0.3, { alpha: clamp((t - 0.5) / 0.3), rot: -0.06 }); chunky(g, [['TOO LITTLE', 70, '#ffc61a']], E.W * 0.22, E.H * 0.75, { alpha: clamp((t - 2) / 0.3), rot: 0.05 }); } });
// s210 — one last Ask Bug?
st('s210', 'hroom', { mirror: null, boxes: true }, [{ c: H, x: -140, f: 1, pose: Q.selfie, e: 'smile', prop: { type: 'phone' }, look: [1, 0.3] }, { c: K4, x: 260, y: -6, f: -1, pose: 'crossArms', e: 'flat', look: [-0.5, 0] }],
  { cam: { z: [1.35, 1.4], x: [-100, -60], y: [20, 20] }, over: (g, t) => { if (t > 1.2) chunky(g, [['"one last Ask Bug?"', 60, APP]], E.W * 0.36, E.H * 0.18, { alpha: clamp((t - 1.2) / 0.2) }); } });
// s211 — you say no
fc('s211', 'hroom', K4, 'flat', { setOpt: { mirror: null, boxes: true }, x: 60, look: [-0.4, 0], over: (g, t) => stamp(g, t, 'no.', { at: 0.3, size: 140, color: '#c8d8f0', x: E.W * 0.75, y: E.H * 0.35 }) });
// s212 — the long hug by the car
st('s212', 'porch', { car: true, doorOpen: 0 }, [{ c: H, x: 360, f: -1, pose: { ...POSES.kneel, eF: [36, -120], hF: [54, -112], eB: [30, -118], hB: [48, -110] }, e: 'cry' }, { c: K4, x: 220, f: 1, pose: Q.armsDown, e: 'flat', look: [0, 0] }],
  { cam: { z: [1.25, 1.35], x: [400, 400], y: [20, 20] } });
// s213 — his arms stay at his sides
st('s213', 'porch', { car: true, doorOpen: 0 }, [{ c: H, x: 360, f: -1, pose: { ...POSES.kneel, eF: [36, -120], hF: [54, -112], eB: [30, -118], hB: [48, -110] }, e: 'cry' }, { c: K4, x: 220, f: 1, pose: Q.armsDown, e: 'sad', look: [0.2, 0.4] }],
  { cam: { z: [1.9, 1.95], x: [360, 360], y: [60, 60] } });
// s214 — road map to Columbus, a line of tears
data('s214', 'HOME → COLUMBUS, OHIO', (g, t, info, k, { pw }) => { g.fillStyle = '#d8ecd0'; g.fillRect(-pw / 2 + 20, -240, pw - 40, 480); g.strokeStyle = '#c8b8a0'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-pw / 2 + 20, -200 + i * 60); g.lineTo(pw / 2 - 20, -220 + i * 64); g.stroke(); }
  const a = [-500, 120], b = [480, -120]; circle(g, a[0], a[1], 22, '#3a6ab0'); text(g, 'HOME', a[0], a[1] + 60, { size: 40, color: INK, font: FONTS.title }); circle(g, b[0], b[1], 22, '#e0302a'); text(g, 'COLUMBUS', b[0], b[1] - 60, { size: 40, color: INK, font: FONTS.title });
  const p = ease.inOut(prog(t, 0.2, 3)); for (let i = 0; i < 24 * p; i++) { const u = i / 24, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 80; g.fillStyle = '#6ab0ff'; g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 14, y, x, y + 10); g.quadraticCurveTo(x - 14, y, x, y - 18); g.fill(); }
  const u = p, cx = lerp(a[0], b[0], u), cy = lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 80; box(g, cx - 40, cy - 30, 80, 44, '#5a8ad8', 14, 4); }, { h: 720 });
// s215 — Bug Juice gone; CLEARANCE
st('s215', 'grocery', { empty: true, sign: 'AISLE 7 · JUICE & SNACKS' }, [{ c: K4, x: 0, f: 1, pose: 'stand', e: 'flat', look: [0, -0.6], outfit: OUTFIT.BUG10 }], { cam: { z: [1.15, 1.2], x: [-40, 40], y: [20, 20] }, over: (g, t) => stamp(g, t, 'AGE 7', { at: 0.3, size: 80, color: '#fff', x: 200, y: 120, rot: -0.06 }) });
// s216 — unanswered questions: 99+
phone('s216', (g, t, info, k, { w }) => { appBar(g, w, 'ASK BUG'); text(g, 'last post: 2 years ago', w / 2, 220, { size: 30, color: '#8a8a96', font: FONTS.ui, weight: 900 }); const Q2 = ['should I tell him?', 'does he like me', 'is it too late', 'bug please answer', 'hello??', 'should I text first', 'BUG where are you']; Q2.forEach((q, i) => { const y = 270 + i * 130; comment(g, 24, y, w - 48, '@unanswered', q, clamp((t - i * 0.15) / 0.2) * 0.85, '#c8c8d0'); });
  const a = ease.outBack(prog(t, 1.4, 1.8)); g.save(); g.translate(w - 110, 210); g.scale(a, a); circle(g, 0, 0, 70, '#e0302a'); text(g, '99+', 0, 4, { size: 50, color: '#fff', font: FONTS.title }); g.restore(); }, { set: 'noahroom', setOpt: { night: false } });
// ---- the yard sale ----
const K8 = 'BUG10';
// s217 — yard sale at your old house
st('s217', 'oldhouse', { sale: true }, [{ c: K8, x: -1300, f: 1, walk: [-1500, -900, 0, 4], e: 'surprised', look: [1, -0.3] }], { cam: { z: [1.0, 1.08], x: [-300, -200], y: [20, 20] }, over: (g, t) => stamp(g, t, 'AGE 8', { at: 0.3, size: 80, color: '#fff', x: 200, y: 120, rot: -0.06 }) });
// s218 — first mom in a lawn chair; your stuff; the hoodie for a dollar
const lawnChair = { type: 'fn', behind: true, d: 1, draw: (g, GY) => { const X = E.W / 2 - 700; seg(g, [[X - 100, GY], [X + 80, GY - 160]], 8, '#c8c8d0'); seg(g, [[X + 100, GY], [X - 80, GY - 160]], 8, '#c8c8d0'); ink(g, () => rr(g, X - 110, GY - 180, 220, 40, 8), '#4ac0b0', 5); ink(g, () => rr(g, X - 100, GY - 400, 40, 230, 8), '#4ac0b0', 5); } };
st('s218', 'oldhouse', { sale: true }, [{ c: 'FIRSTMOM', x: -700, y: sitY('FIRSTMOM', 170), f: 1, pose: 'sit', e: 'smile', look: [1, 0] }, { c: K8, x: 560, f: -1, pose: 'stand', e: [[0, 'flat'], [5.5, 'shocked']], look: [[0, [-1, 0.3]], [5.5, [-1, 0.6]]] }],
  { props: [lawnChair], cam: { z: [1.05, 1.4], x: [-200, 0], y: [20, 50] }, over: (g, t, info) => { const lab = [['LEGOS', tk('Legos', info)], ['BIKE', tk('bike', info)], ['HOODIE · $1', tk('hoodie', info)]]; lab.forEach(([s2, a], i) => { if (a && t > a) text(g, s2, E.W * (0.2 + i * 0.28), 110, { size: 54, color: i === 2 ? YEL : '#fff', font: FONTS.title, stroke: 10, strokeColor: INK, alpha: clamp((t - a) / 0.3) }); }); } });
// s219 — you buy it (a crumpled dollar)
ins('s219', 'oldhouse', { sale: true }, (g, t, info, k) => { const d = ease.out(prog(t, 0, 0.6)); arm(g, -1100, 300, lerp(-500, -120, d), 60, '#4a4a5a', 110); mitt(g, lerp(-500, -120, d), 60, 80); g.save(); g.translate(lerp(-440, -60, d), 10); g.rotate(-0.2); ink(g, () => { g.beginPath(); g.moveTo(-90, -40); g.lineTo(80, -50); g.lineTo(96, 40); g.lineTo(-80, 50); g.closePath(); }, '#9ad08a', 5); text(g, '$1', 0, 0, { size: 50, color: '#2a6a3a', font: FONTS.title }); g.restore(); arm(g, 1100, 300, 260, 80, '#7a5ab0', 110); mitt(g, 260, 80, 84); }, { push: 0.06, z: 1 });
// s220 — in the pocket, folded tiny: the note
ins('s220', 'oldhouse', { sale: true }, (g, t, info, k) => { ink(g, () => rr(g, -800, -500, 1600, 1100, 80), YEL, 10); ink(g, () => { g.beginPath(); g.moveTo(-420, -60); g.lineTo(420, -60); g.lineTo(500, 600); g.lineTo(-500, 600); g.closePath(); }, '#f0b410', 8);
  const zp = ease.inOut(prog(t, 0.2, 1.2)); g.fillStyle = '#3a2a08'; g.fillRect(-380 + 760 * zp * 0, -40, 760 * zp, 14); const out = ease.out(prog(t, 1.3, 2.6)); note(g, 0, lerp(100, -200, out), lerp(140, 300, out), -0.1, { crease: 1, worn: true, reveal: 0, yes: 0, no: 0 }); if (t > 1.2) mitt(g, 60, lerp(140, -140, out), 80); }, { push: 0.1, z: 0.9 });
// s221 — both boxes still empty
ins('s221', 'oldhouse', { sale: true }, (g, t) => { note(g, 0, 0, 1100, -0.03, { worn: true, crease: 1 }); const a = clamp((t - 0.6) / 0.3); g.save(); g.globalAlpha *= a; g.strokeStyle = '#ffc61a'; g.lineWidth = 8; for (const x of [-305, 113]) { g.beginPath(); g.arc(x, 150, 70, 0, 7); g.stroke(); } g.restore(); }, { push: 0.06, z: 0.9 });
// s222 — "That was my son's."
st('s222', 'oldhouse', { sale: true, hoodie: false }, [{ c: 'FIRSTMOM', x: -200, f: 1, pose: Q.heart, e: 'tearful', look: [1, 0.4] }, { c: 'BUG8', x: 180, f: -1, pose: 'stand', e: 'sad', look: [-1, -0.3] }], { cam: { z: [1.6, 1.65], x: [0, 0], y: [20, 20] } });
// s223 — a lemonade for free
st('s223', 'oldhouse', { sale: true, hoodie: false }, [{ c: 'FIRSTMOM', x: -200, f: 1, pose: Q.handOut, e: 'smile', prop: { type: 'lemonade' } }, { c: 'BUG8', x: 180, f: -1, pose: [[0, 'stand'], [1.2, 'reach']], e: 'smile', look: [-1, -0.2] }], { cam: { z: [1.5, 1.55], x: [0, 0], y: [20, 20] } });
// s224 — walking home in your own hoodie (it comes to your knees)
st('s224', 'oldhouse', { sale: true, hoodie: false }, [{ c: 'BUG8', x: 0, f: 1, walk: [-200, 900, 0, 4.5], e: 'smile', outfit: { ...OUTFIT.BUG8, headScale: 0.92, w: 1.25 }, prop: { type: 'lemonade' } }], { cam: { z: [1.25, 1.3], x: [0, 300], y: [20, 20] } });
// ---- nine, ten, eleven ----
// s225 — nine, on a bike, at the cemetery gate in March
export const bike = (x, d = 1) => ({ type: 'fn', d, draw: (g, GY) => { const X = E.W / 2 + x; g.strokeStyle = INK; g.lineWidth = 8; for (const dx of [-110, 110]) { g.beginPath(); g.arc(X + dx, GY - 70, 70, 0, 7); g.stroke(); } seg(g, [[X - 110, GY - 70], [X - 10, GY - 170], [X + 110, GY - 70]], 9, '#e04a3a'); seg(g, [[X - 10, GY - 170], [X + 90, GY - 180]], 9, '#e04a3a'); seg(g, [[X + 90, GY - 180], [X + 110, GY - 230]], 8, INK); } });
st('s225', 'cemetery', { gate: true, stone: false }, [{ c: 'BUG8', x: -160, f: 1, pose: 'stand', e: 'determined', look: [1, -0.2] }], { props: [bike(-400, 1.02)], cam: { z: [1.2, 1.25], x: [-100, -60], y: [20, 20] }, over: (g, t) => stamp(g, t, 'AGE 9', { at: 0.3, size: 80, color: '#fff', x: 200, y: 120, rot: -0.06 }) });
// s226 — a fresh Slurpee by your name, still cold
ins('s226', 'cemetery', { stone: false }, (g, t) => { headstone(g, 120, 520, 3.2, 'NOAH', ''); g.fillStyle = '#5a7a4a'; g.fillRect(-1200, 470, 2400, 300); slurp(g, -260, 470, 1.6, t * 0.6); for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; g.strokeStyle = alpha('#e8f6ff', 0.6 * Math.sin(ph * Math.PI)); g.lineWidth = 5; g.beginPath(); g.moveTo(-300 + i * 40, 100 - ph * 140); g.quadraticCurveTo(-280 + i * 40, 60 - ph * 140, -300 + i * 40, 20 - ph * 140); g.stroke(); } chunky(g, [['STILL COLD', 70, '#bfe4ff']], -260, -120); }, { push: 0.08, z: 0.9, y: -40 });
// s227 — Caleb's car pulling out of the gate
st('s227', 'cemetery', { gate: true, stone: false }, [{ c: 'BUG8', x: -500, f: 1, pose: 'stand', e: 'surprised', look: [1, 0], d: 1.02 }], { cam: { z: [1.1, 1.15], x: [0, 0], y: [20, 20] },
  world: (g, t, info, { GY }) => { const x = E.W / 2 + 200 + t * 220; g.save(); g.translate(x, GY - 30); box(g, -240, -170, 480, 140, '#3aa060', 40, 6); box(g, -150, -260, 300, 110, '#3aa060', 30, 6); g.fillStyle = '#bfe4ff'; g.fillRect(-130, -246, 260, 80); for (const dx of [-150, 150]) circle(g, dx, -30, 44, INK); g.restore(); } });
// s228 — Thanksgiving: Hailey and Caleb, back together
st('s228', 'kitchen', { night: true }, [{ c: 'DAD', x: -760, y: sitY('DAD', 150), f: 1, pose: 'sit', e: 'happy' }, { c: H, x: -300, y: sitY(H, 150), f: 1, pose: 'sit', e: 'joy', look: [1, 0] }, { c: CA, x: 20, y: sitY(CA, 150), f: -1, pose: 'sit', e: 'smile', look: [-1, 0] }, { c: 'MOM', x: 380, y: sitY('MOM', 150), f: -1, pose: 'sit', e: 'joy' }, { c: 'BUG10', x: 760, y: sitY('BUG10', 150), f: -1, pose: 'sit', e: 'flat', look: [-1, 0] }],
  { props: [{ type: 'fn', d: 1.03, draw: (g, GY) => { table(g, E.W / 2, GY + 40, 1700, '#e8d8b0', 160); ink(g, () => { g.beginPath(); g.ellipse(E.W / 2, GY - 150, 120, 70, 0, Math.PI, 0); g.closePath(); }, '#c8802a', 5); } }], cam: { z: [1.05, 1.1], x: [0, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'AGE 10', { at: 0.3, size: 80, color: '#fff', x: 210, y: 120, rot: -0.06 }) });
// s229 — Caleb outside your closed door with two controllers
export const hallDoor = { type: 'fn', d: 1.0, behind: true, draw: (g, GY) => { const X = E.W / 2 + 160; box(g, X - 140, GY - 600, 280, 600, '#c89a6a', 6); circle(g, X - 100, GY - 300, 14, '#f2c21a'); ink(g, () => rr(g, X - 70, GY - 520, 140, 70, 10), '#f2f2f2', 4); text(g, 'KEEP OUT', X, GY - 485, { size: 24, color: '#e0302a', font: FONTS.title }); } };
st('s229', 'living', { tv: false, couch: false, night: true }, [{ c: CA, x: -200, f: 1, pose: { ...POSES.stand, eF: [24, -140], hF: [44, -150], eB: [18, -140], hB: [38, -150] }, e: 'smile', look: [1, 0], prop: { type: 'controller' } }],
  { props: [hallDoor], cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'KNOCK KNOCK', { at: 0.6, size: 70, color: '#fff', x: E.W * 0.68, y: E.H * 0.25, rot: 0.08 }) });
// s230 — "Rematch?"
st('s230', 'living', { tv: false, couch: false, night: true }, [{ c: CA, x: -200, f: 1, pose: { ...POSES.stand, eF: [24, -140], hF: [44, -150], eB: [18, -140], hB: [38, -150] }, e: 'happy', look: [1, 0], prop: { type: 'controller' } }],
  { props: [hallDoor], cam: { z: [1.6, 1.65], x: [-60, -60], y: [20, 20] } });
// s231 — inside, you stare at the door
st('s231', 'noahroom', { night: true, bedX: -700, doorX: 500 }, [{ c: 'BUG10', x: -100, y: sitY('BUG10', 205), f: 1, pose: 'sit', e: 'sad', look: [1, 0] }], { cam: { z: [1.35, 1.4], x: [100, 120], y: [20, 20] },
  world: (g, t, info, { GY }) => { glow(g, E.W / 2 + 500, GY - 10, 200, '#ffe8b8', 0.4); } });
// s232 — Hailey calls from Ohio; Mom shrieks
st('s232', 'kitchen', {}, [{ c: 'MOM', x: -60, f: 1, pose: [[0, Q.standPhone], [1.0, 'cheer']], e: [[0, 'happy'], [1.0, 'joy']], prop: { type: 'phone' }, bounce: true }, { c: 'BUG10', x: 420, f: -1, pose: 'stand', e: 'surprised', look: [-1, -0.3] }],
  { cam: { z: [1.35, 1.4], x: [0, 0], y: [20, 20] }, over: (g, t) => { stamp(g, t, 'AGE 11', { at: 0.2, size: 80, color: '#fff', x: 210, y: 120, rot: -0.06 }); if (t > 1.0) stamp(g, t, 'EEEEE!', { at: 1.0, size: 110, color: '#ff8ab0', x: E.W * 0.6, y: E.H * 0.2 }); text(g, '📞 HAILEY · OHIO', E.W * 0.75, E.H * 0.9, { size: 40, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); } });
// s233 — a ring
phone('s233', (g, t, info, k, { w }) => { appBar(g, w, 'HAILEY 💍', '#f2a8c8'); ink(g, () => rr(g, 40, 220, w - 80, 620, 30), '#fff', 5); g.fillStyle = '#c8e8f8'; g.fillRect(60, 240, w - 120, 580); mitt(g, w / 2, 620, 150); g.strokeStyle = '#f2c21a'; g.lineWidth = 16; g.beginPath(); g.ellipse(w / 2 + 40, 520, 50, 26, 0.2, 0, 7); g.stroke(); const a = 0.6 + 0.4 * Math.sin(t * 6); poly(g, [[w / 2 + 40, 470], [w / 2 + 70, 440], [w / 2 + 40, 400], [w / 2 + 10, 440]], alpha('#bfefff', a)); FX.sparkle(g, w / 2 + 60, 420, 40, '#fff', a); text(g, 'HE ASKED!!! 💍', w / 2, 920, { size: 54, color: INK, font: FONTS.title }); });
// s234 — Caleb kneels to the eleven-year-old's height
st('s234', 'living', { tv: false }, [{ c: CA, x: 180, f: -1, pose: 'kneel', e: 'smile', look: [-1, 0] }, { c: 'BUG10', x: -160, f: 1, pose: 'stand', e: 'flat', look: [1, 0.1] }], { cam: { z: [1.55, 1.6], x: [0, 0], y: [40, 40] } });
// s235 — "My best friend would have done it."
fc('s235', 'living', CA, 'tearful', { setOpt: { tv: false }, x: 180, look: [-0.7, 0.1] });
// s236 — you nod
fc('s236', 'living', 'BUG10', [[0, 'sad'], [0.5, 'smile']], { setOpt: { tv: false }, x: -160, look: [0.7, 0], over: (g, t, info, { cx, cy, r }) => {} });
// ---- the wedding (opening) ----
export const N = 'NOAH_SUIT';
// s237 — June: the church
st('s237', 'church', { crowd: true, petals: false }, [], { cam: { z: [1.0, 1.08], x: [0, 0], y: [-80, -40] }, over: (g, t) => stamp(g, t, 'JUNE', { at: 0.2, size: 90, color: '#fff', x: 180, y: 120, rot: -0.06 }) });
// s238 — twelve again, in a little suit
st('s238', 'backroom', {}, [{ c: N, x: 0, f: 1, pose: 'stand', e: 'determined', look: [0, 0] }], { cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'AGE 12', { at: 0.2, size: 90, color: YEL, x: 210, y: 120, rot: -0.06 }) });
// s239 — the note still in the hoodie pocket (now in the suit)
ins('s239', 'backroom', {}, (g, t, info, k) => { ink(g, () => rr(g, -800, -560, 1600, 1200, 40), '#1f2a48', 10); seg(g, [[-200, -560], [0, 100], [200, -560]], 10, '#16203a'); ink(g, () => rr(g, -520, 100, 420, 40, 8), '#16203a', 5); const p = ease.out(prog(t, 0.6, 1.6)); note(g, -310, lerp(100, -80, p), 200, -0.15, { crease: 1, worn: true, reveal: 0, yes: 0, no: 0 }); ink(g, () => rr(g, -540, 120, 460, 300, 10), '#1f2a48', 6); g.fillStyle = YEL; g.fillRect(-540, 380, 460, 30); text(g, 'still there.', 300, 200, { size: 60, color: '#fff', font: FONTS.title, alpha: clamp((t - 1.6) / 0.3) }); }, { push: 0.08, z: 0.85 });
// s240 — two hundred people pack the church
st('s240', 'church', { crowd: true, view: 'aisle' }, [], { cam: { z: [1.0, 1.05], x: [-40, 40], y: [0, 0] }, over: (g, t) => { const v = Math.round(200 * ease.out(prog(t, 0.2, 1.6))); g.save(); g.translate(E.W - 220, 140); ink(g, () => rr(g, -170, -60, 340, 120, 14), '#fff8ea', 6); text(g, v + ' GUESTS', 0, 4, { size: 48, color: INK, font: FONTS.title }); g.restore(); } });
// s241 — Mom sobbing in the front pew
export const pew = (x, w = 900, d = 1.03) => ({ type: 'fn', d, draw: (g, GY) => { const X = E.W / 2 + x; ink(g, () => rr(g, X - w / 2, GY - 230, w, 80, 12), '#8a5a3a', 6); ink(g, () => rr(g, X - w / 2, GY - 130, w, 40, 10), '#7a4a2a', 6); } });
st('s241', 'church', { pews: false }, [{ c: 'MOM', x: -120, y: sitY('MOM', 150), f: 1, pose: Q.sitFaceHands, e: 'cry', prop: { type: 'tissue' } }, { c: 'DAD', x: 220, y: sitY('DAD', 150), f: -1, pose: 'sit', e: 'smile', look: [-1, 0] }], { props: [pew(0)], cam: { z: [1.5, 1.55], x: [0, 0], y: [40, 40] } });
// s242 — first mom in the third row
st('s242', 'church', { pews: false }, [{ c: 'FIRSTMOM', x: 0, y: sitY('FIRSTMOM', 150), f: 1, pose: 'sit', e: 'smile', look: [1, -0.1] }, { c: 'GIRL', x: -460, y: sitY('GIRL', 150), f: 1, pose: 'sit', e: 'smile', outfit: { ...OUTFIT.GIRL, age: 'adult' }, dim: true }, { c: 'BOY', x: 460, y: sitY('BOY', 150), f: -1, pose: 'sit', e: 'smile', outfit: { ...OUTFIT.BOY, age: 'adult' }, dim: true }],
  { props: [pew(0, 1300)], cam: { z: [1.45, 1.5], x: [0, 0], y: [40, 40] }, over: (g, t) => { g.save(); g.translate(E.W * 0.75, 130); ink(g, () => rr(g, -180, -50, 360, 100, 14), '#fff8ea', 5); text(g, 'ROW 3', 0, 4, { size: 48, color: INK, font: FONTS.title }); g.restore(); } });
// s243 — in the back room, Caleb ties your tie
const tieT = { ...POSES.kneel, eF: [40, -150], hF: [70, -170], eB: [34, -146], hB: [64, -166] };
st('s243', 'backroom', {}, [{ c: 'CALEB_SUIT', x: 160, f: -1, pose: tieT, e: 'nervous', look: [-1, -0.3] }, { c: N, x: -120, f: 1, pose: 'stand', e: 'flat', look: [1, 0.1] }], { cam: { z: [1.55, 1.6], x: [0, 0], y: [30, 30] } });
// s244 — four tries; his hands are shaking
ins('s244', 'backroom', {}, (g, t, info, k) => { ink(g, () => rr(g, -700, -560, 1400, 1200, 40), '#1f2a48', 10); ink(g, () => { g.beginPath(); g.moveTo(-200, -560); g.lineTo(0, -200); g.lineTo(200, -560); g.closePath(); }, '#f2f2f6', 6);
  const tr = Math.min(4, 1 + Math.floor(t / 0.8)), sh = Math.sin(t * 40) * 8; ink(g, () => { g.beginPath(); g.moveTo(-40 + sh, -240); g.lineTo(40 + sh, -240); g.lineTo(60, 300); g.lineTo(0, 380); g.lineTo(-60, 300); g.closePath(); }, '#3a8ad8', 6); mitt(g, -160 + sh, -260, 90); mitt(g, 170 - sh, -230, 90);
  g.save(); g.translate(440, -330); ink(g, () => rr(g, -140, -70, 280, 140, 16), '#fff8ea', 6); text(g, `TRY ${tr}`, 0, 4, { size: 64, color: INK, font: FONTS.title }); g.restore(); }, { push: 0.06, z: 0.85 });
// s245 — "Got the rings?"
st('s245', 'backroom', {}, [{ c: 'CALEB_SUIT', x: 160, f: -1, pose: 'kneel', e: 'nervous', look: [-1, -0.4] }, { c: N, x: -120, f: 1, pose: 'stand', e: 'smile', look: [1, 0.2] }], { cam: { z: [1.65, 1.7], x: [0, 0], y: [30, 30] } });
// s246 — one pocket: rings
export const suitPocket = (fn) => (g, t, info, k) => { ink(g, () => rr(g, -800, -560, 1600, 1200, 40), '#1f2a48', 10); ink(g, () => rr(g, -300, -40, 600, 400, 10), '#1f2a48', 6); g.fillStyle = '#16203a'; g.fillRect(-300, -40, 600, 30); fn(g, t); };
ins('s246', 'backroom', {}, suitPocket((g, t) => { const p = Math.abs(Math.sin(t * 6)) * 20; mitt(g, 0, 60 - p, 140); ink(g, () => rr(g, -60, -160 + p * 0.2, 120, 90, 14), '#3a1a4a', 5); circle(g, 0, -170, 22, '#f2c21a'); FX.sparkle(g, 20, -190, 30, '#fff', 0.8); text(g, 'RINGS ✓', 0, -280, { size: 64, color: '#fff', font: FONTS.title }); }), { push: 0.06, z: 0.9 });
// s247 — the other pocket: the note
ins('s247', 'backroom', {}, suitPocket((g, t) => { note(g, 0, -100, 220, -0.2, { crease: 1, worn: true, reveal: 0, yes: 0, no: 0 }); mitt(g, 120, 120, 130); text(g, 'THE NOTE', 0, -280, { size: 64, color: YEL, font: FONTS.title }); }), { push: 0.06, z: 0.9 });
// s248 — at the front, next to Caleb
st('s248', 'church', { crowd: true, crowdE: 'smile' }, [{ c: 'PASTOR', x: 0, f: 1, pose: { ...POSES.stand, eF: [16, -140], hF: [30, -150], eB: [10, -140], hB: [24, -150] }, e: 'smile', d: 0.97, prop: { type: 'paper', color: '#3a2a20' } }, { c: 'CALEB_SUIT', x: 300, f: 1, pose: 'stand', e: 'nervous', look: [-1, 0] }, { c: N, x: 520, f: 1, pose: 'stand', e: 'flat', look: [-1, 0] }],
  { cam: { z: [1.2, 1.25], x: [120, 140], y: [20, 20] } });
// s249 — the doors open; Hailey walks down the aisle
st('s249', 'church', { crowd: true, view: 'aisle', crowdE: 'awe', look: [0, -0.2] }, [{ c: 'HAILEY_BRIDE', x: 0, f: 1, walk: [-100, 0, 0, 3.6], e: 'smile', look: [0, 0], prop: { type: 'flowers' } }, { c: 'DAD', x: -230, f: 1, walk: [-330, -230, 0, 3.6], e: 'tearful', pose: 'stand' }],
  { cam: { z: [1.0, 1.25], x: [-40, -60], y: [20, 20] }, over: (g, t) => { const a = clamp(1 - t / 1.2); g.fillStyle = alpha('#fff8e0', 0.7 * a); g.fillRect(0, 0, E.W, E.H); } });
// s250 — match cut: Hailey at twelve, in science, turning around
st('s250', 'science', {}, [{ c: 'HAILEY', x: 0, y: -6, f: [[0, 1], [1.2, -1]], pose: { ...POSES.sit, head: [4, -180] }, e: [[0, 'neutral'], [1.3, 'smile']], look: [[0, [1, 0]], [1.3, [-1, 0.1]]] }],
  { grade: 'ink', props: [{ type: 'fn', d: 1.02, draw: (g, GY) => { box(g, E.W / 2 - 150, GY - 150, 300, 24, '#c8a060', 5); } }], cam: { z: [1.7, 1.75], x: [0, 0], y: [60, 60] } });
