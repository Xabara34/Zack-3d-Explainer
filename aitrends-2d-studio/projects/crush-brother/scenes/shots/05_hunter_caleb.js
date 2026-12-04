// ACT 5–6 · HUNTER and CALEB (s110–s178)
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, data, phone, appBar, bugLogo, bugThumb, comment, fmt, commas, Q, K, sitY, tk, OUTFIT, POSES, ink, box, chunky, stamp, hand, mitt, arm, grade, YEL, INK, PAPER, APP, toonFace, heart, chicken, classPhoto, slurp } from '../lib/q.js';
import { table, seatsFront, headstone, juiceBox, carSeat, tv } from '../sets/sets2.js';
import { armsOf } from './03_baby.js';
import { plush } from './02_room.js';

const H = 'HAILEY_HS', HU = 'HUNTER_HS', CA = 'CALEB_HS';
const tod = (holder, o = {}) => ({ c: 'BUG2', hold: holder, pose: Q.held, f: 1, look: [0.3, 0], ...o });
const sitShrug = armsOf('sit', 'shrug');
const couchSit = (c, x, o = {}) => ({ c, x, y: sitY(c, 190), f: x < 0 ? 1 : -1, pose: 'sit', ...o });
const MIR = (ph) => ({ mirror: ph });
const kart = { ...POSES.sit, eF: [24, -120], hF: [46, -118], eB: [18, -118], hB: [40, -116] };
const shoulders = (who, o = {}) => ({ c: 'BUG2', hold: who, hand: 'F', pose: { ...POSES.sit, kF: [30, -60], fF: [40, -10], kB: [-30, -60], fB: [-40, -10] }, f: 1, dy: -150, dx: -40, ...o });

// s110 — the seniors save Hailey a seat
st('s110', 'lunch', {}, [{ c: H, x: 0, f: 1, walk: [-700, -60, 0, 3], e: [[0, 'nervous'], [3, 'joy']], prop: { type: 'plate' } },
  { c: 'BOY', x: 380, y: sitY('BOY', 120, 2.4) + 40, f: -1, pose: Q.sitRaise, e: 'joy', outfit: { ...OUTFIT.BOY, age: 'adult' } }, { c: 'GIRL', x: 640, y: sitY('GIRL', 120, 2.4) + 40, f: -1, pose: 'sit', e: 'happy', outfit: { ...OUTFIT.GIRL, age: 'adult' } }],
  { props: [{ type: 'fn', d: 1.03, draw: (g, GY) => table(g, E.W / 2 + 520, GY + 40, 640, '#c8c8d0', 150) }], cam: { z: [1.25, 1.3], x: [-60, 40], y: [30, 30] },
    over: (g, t, info) => { const f = tk('freshman', info) || 4.5; if (t > f - 0.2) { g.save(); g.translate(E.W * 0.28, E.H * 0.25); g.rotate(-0.12); g.scale(ease.outBack(prog(t, f - 0.2, f + 0.2)), ease.outBack(prog(t, f - 0.2, f + 0.2))); ink(g, () => rr(g, -210, -60, 420, 120, 60), '#5ad08a', 6); text(g, 'FRESHMAN', 0, 4, { size: 64, color: '#fff', font: FONTS.title }); g.restore(); } } });
// s111 — homecoming: 3,000 people chant BUG
st('s111', 'field', { cheer: true, sign: 'BUG! BUG! BUG!' }, [{ c: H, x: 0, f: 1, walk: [-500, 60, 0, 3.5], pose: Q.hipHold, e: 'joy' }, tod(H, { e: 'smug', pose: armsOf(Q.held, 'cheer') })],
  { cam: { z: [1.0, 1.2], x: [-60, 0], y: [-20, 40] }, over: (g, t) => { for (let i = 0; i < 3; i++) { const a = clamp((t - 2 - i * 0.9) / 0.2) * clamp((2.8 + i * 0.9 - t) / 0.2); if (a > 0) chunky(g, [['BUG!', 150, YEL]], [E.W * 0.25, E.W * 0.75, E.W * 0.5][i], [E.H * 0.25, E.H * 0.3, E.H * 0.18][i], { alpha: a, rot: [-0.1, 0.1, 0][i] }); } } });
// s112 — but every face is turned to Hailey
st('s112', 'field', { cheer: false }, [{ c: H, x: 0, f: 1, pose: Q.hipHold, e: 'happy', look: [0, -0.4] }, tod(H, { e: 'flat', look: [-0.4, -0.5] })],
  { cam: { z: [1.55, 1.6], x: [0, 0], y: [-10, -10] }, fx: [['shimmer', H]], over: (g, t) => { for (let i = 0; i < 18; i++) { const x = (i * 113) % E.W, y = 80 + (i % 3) * 60; g.fillStyle = alpha('#ff6a9a', 0.7 * clamp((t - 0.3 - i * 0.05) / 0.3)); heart(g, x, y, 14, alpha('#ff6a9a', 0.6 * clamp((t - 0.3 - i * 0.05) / 0.3))); } } });
// s113 — one of them is Hunter Shaw
st('s113', 'field', { cheer: false }, [{ c: HU, x: 0, f: -1, pose: 'crossArms', e: 'smirk', look: [-1, 0] }, { c: 'BOY', x: -480, f: 1, pose: 'cheer', e: 'joy', dim: true }, { c: 'GIRL2', x: 480, f: -1, pose: 'cheer', e: 'joy', dim: true }],
  { cam: { z: [1.5, 1.6], x: [0, 0], y: [-30, -30] }, name: ['HUNTER SHAW', 'taller now'] });
// s114 — by the fence, Hunter asks
const fence = { type: 'fn', behind: true, d: 0.97, draw: (g, GY) => { for (let x = -E.W; x < E.W * 2; x += 60) seg(g, [[x, GY - 420], [x, GY]], 4, '#8a8a96'); for (let y = GY - 420; y < GY; y += 60) { g.strokeStyle = '#8a8a96'; g.lineWidth = 3; g.beginPath(); for (let x = -E.W; x < E.W * 2; x += 60) { g.moveTo(x, y); g.lineTo(x + 60, y + 60); g.moveTo(x + 60, y); g.lineTo(x, y + 60); } g.stroke(); } seg(g, [[-E.W, GY - 420], [E.W * 2, GY - 420]], 10, '#6a6a76'); } };
st('s114', 'field', {}, [{ c: HU, x: 300, f: -1, pose: Q.handOut, e: 'smirk', look: [-1, 0] }, { c: H, x: -220, f: 1, pose: Q.hipHold, e: 'surprised', look: [1, 0] }, tod(H, { e: 'flat', look: [1, 0] })],
  { props: [fence], cam: { z: [1.45, 1.5], x: [20, 20], y: [-10, -10] } });
// s115 — YES before he's done
fc('s115', 'field', H, [[0, 'surprised'], [0.3, 'joy']], { x: -120, look: [1, 0], over: (g, t) => stamp(g, t, 'YES!', { at: 0.35, size: 190, color: '#5ad08a', x: E.W * 0.72, y: E.H * 0.35, rot: 0.08 }) });
// s116 — on her hip, hearing everything
fc('s116', 'field', 'BUG2', 'deadpan', { x: 80, look: [-0.8, -0.2] });
// s117 — data: time spent outside school
data('s117', 'TIME OUTSIDE SCHOOL · WHO KIDS SPEND IT WITH', (g, t, info, k, { pw }) => {
  const rows = [['SIBLINGS', 1.0, '#ff8ab0', 0.4], ['PARENTS', 0.72, '#6ab0ff', tk('parents', info) || 3], ['FRIENDS', 0.5, '#5ad08a', tk('friends', info) || 5], ['TEACHERS', 0.3, '#ffc61a', tk('teachers', info) || 6.5]];
  rows.forEach(([l, v, c, at], i) => { const y = -170 + i * 120, p = ease.out(prog(t, at, at + 0.9)); if (t < at) return; text(g, l, -pw / 2 + 80, y, { size: 46, color: INK, font: FONTS.title, align: 'left' }); ink(g, () => rr(g, -pw / 2 + 440, y - 34, Math.max(20, (pw - 560) * v * p), 68, 20), c, 5); if (i === 0) { toonFace(g, -pw / 2 + 440 + (pw - 560) * p - 40, y, 30, { outfit: OUTFIT.BUG2, expr: 'smug' }); } }); }, { h: 760, w: 1500 });
// s118 — so you're there for all of it
st('s118', 'living', {}, [couchSit(H, -200, { e: 'happy', look: [1, 0] }), couchSit(HU, 180, { e: 'smirk', look: [-1, 0] }), { c: 'BUG2', x: -560, y: -300, f: 1, pose: 'sit', e: 'deadpan', look: [1, 0] }],
  { cam: { z: [1.3, 1.35], x: [-60, -60], y: [20, 20] }, fx: [['question', 'HUNTER_HS', { at: 1.2, str: '...' }]] });
// s119 — the dance pictures; you're in every single one
const flashes = (g, t) => { for (let i = 0; i < 4; i++) { const ph = t - i * 1.3 - 0.4; if (ph > 0 && ph < 0.25) { g.fillStyle = alpha('#fff', 0.7 * (1 - ph / 0.25)); g.fillRect(0, 0, E.W, E.H); } } };
st('s119', 'living', { tv: false }, [{ c: 'HAILEY_GOWN', x: -320, f: 1, pose: Q.hip, e: 'happy' }, { c: 'HUNTER_TUX', x: 320, f: -1, pose: 'stand', e: 'smirk' }, { c: 'BUG2', x: 0, f: 1, pose: 'crossArms', e: 'deadpan', look: [0, 0] }],
  { cam: { z: [1.3, 1.35], x: [0, 20], y: [20, 20] }, setOpt: { tv: false, couchX: 1400 }, over: (g, t) => flashes(g, t) });
// s120 — his arm over your head
st('s120', 'living', { tv: false, couchX: 1400 }, [{ c: 'HAILEY_GOWN', x: -220, f: 1, pose: 'stand', e: 'smile' }, { c: 'HUNTER_TUX', x: 220, f: -1, pose: { ...POSES.stand, eF: [40, -210], hF: [110, -220] }, e: 'smirk' }, { c: 'BUG2', x: 0, f: 1, pose: 'crossArms', e: 'angry', look: [0.6, -1] }],
  { cam: { z: [1.55, 1.6], x: [0, 0], y: [-10, -10] }, over: (g, t) => flashes(g, t - 1) });
// s121 — the movies, again
const SEATS = { type: 'fn', d: 1.02, draw: (g, GY) => seatsFront(g, E.W / 2, GY + 120, 5) };
st('s121', 'movies', {}, [{ c: H, x: -330, y: sitY(H, 170), f: 1, pose: 'sit', e: 'happy', look: [1, -0.5] }, { c: HU, x: 0, y: sitY(HU, 170), f: -1, pose: 'sit', e: 'smirk', look: [-1, 0] }, { c: 'BUG4', x: 330, y: sitY('BUG4', 170), f: -1, pose: 'sit', e: 'deadpan', look: [-1, 0], outfit: OUTFIT.BUG2 }],
  { props: [SEATS], cam: { z: [1.2, 1.25], x: [0, 0], y: [20, 20] } });
// s122 — the seat next to Hunter
st('s122', 'movies', {}, [{ c: HU, x: -160, y: sitY(HU, 170), f: 1, pose: 'sit', e: 'nervous', look: [1, 0] }, { c: 'BUG2', x: 160, y: sitY('BUG2', 170), f: -1, pose: 'sit', e: 'angry', look: [-1, 0] }],
  { props: [SEATS], cam: { z: [1.75, 1.8], x: [0, 0], y: [20, 20] }, fx: [['sweat', HU]] });
// s123 — Hunter on your couch every night
st('s123', 'living', { night: true, tvShow: 'kart' }, [couchSit(HU, -120, { pose: 'sitBack', e: 'smug', look: [1, 0] }), couchSit(H, 200, { e: 'happy', look: [1, 0] }), { c: 'BUG2', x: 620, y: -6, f: -1, pose: 'sit', e: 'deadpan', look: [-1, -0.3] }],
  { cam: { z: [1.2, 1.25], x: [80, 120], y: [20, 20] } });
// s124 — "little dude"
st('s124', 'living', { night: true }, [{ c: HU, x: -180, f: 1, pose: [[0, 'stand'], [1.0, Q.pat]], e: 'smirk', look: [1, 0.6] }, { c: 'BUG2', x: 120, y: -6, f: -1, pose: 'stand', e: [[0, 'flat'], [1.4, 'angry']], look: [-1, -0.6], shake: true }],
  { cam: { z: [1.6, 1.65], x: [0, 0], y: [30, 30] }, over: (g, t, info, { heads }) => { const f = tk('flushed', info); if (t > f - 0.2 && t < f + 1.4) { const a = clamp((t - f + 0.2) / 0.2) * clamp((f + 1.4 - t) / 0.2); g.save(); g.globalAlpha *= a; ink(g, () => rr(g, 70, 70, 360, 260, 20), '#e8f4f8', 7); for (let k = 0; k < 4; k++) { g.strokeStyle = '#6ab0e0'; g.lineWidth = 6; g.beginPath(); g.arc(250, 210, 20 + k * 22, t * 8 + k, t * 8 + k + 3.5); g.stroke(); } text(g, 'THAT HAND', 250, 110, { size: 34, color: '#e0302a', font: FONTS.title }); g.restore(); } } });
// s125 — the class picture comes off the mirror
const mirrorIns = (fn) => (g, t, info, k) => { ink(g, () => { g.beginPath(); g.moveTo(0, 430); g.bezierCurveTo(-680, -40, -360, -560, 0, -260); g.bezierCurveTo(360, -560, 680, -40, 0, 430); g.closePath(); }, '#f6d0e0', 18); ink(g, () => { g.beginPath(); g.moveTo(0, 340); g.bezierCurveTo(-540, -40, -290, -440, 0, -180); g.bezierCurveTo(290, -440, 540, -40, 0, 340); g.closePath(); }, '#cfe8f6', 8); g.fillStyle = alpha('#fff', 0.5); g.fillRect(-260, -170, 40, 260); fn(g, t, info, k); };
ins('s125', 'hroom', MIR(null), mirrorIns((g, t) => { const k = ease.in(prog(t, 0.6, 2.0)); classPhoto(g, 300 + k * 200, -250 + k * 700, 300, t, { rot: 0.18 + k * 1.2 }); if (t > 0.4) mitt(g, 300 + k * 200 + 80, -300 + k * 700, 60); }), { z: 0.9, x: -80, y: 60 });
// s126 — a picture of her and Hunter goes up
ins('s126', 'hroom', MIR(null), mirrorIns((g, t) => { const a = ease.outBack(prog(t, 0.3, 0.8)); g.save(); g.translate(300, -250); g.rotate(-0.12); g.scale(a, a); ink(g, () => rr(g, -160, -120, 320, 240, 4), '#fff', 6); g.fillStyle = '#f2a8c8'; g.fillRect(-145, -105, 290, 190); toonFace(g, -60, 0, 64, { outfit: OUTFIT.HAILEY_HS, expr: 'joy' }); toonFace(g, 60, 0, 64, { outfit: OUTFIT.HUNTER_HS, expr: 'smirk' }); for (let i = 0; i < 4; i++) heart(g, -120 + i * 80, -90, 12, '#ff4a7a'); g.restore(); }), { z: 0.9, x: -80, y: 60 });
// s127 — Hunter posts every date; @AskBug tagged
phone('s127', (g, t, info, k, { w }) => { appBar(g, w, '@huntershaw', '#c8302a'); const dates = ['🍿 movie night', '🍝 date night', '🎳 bowling', '❄ ice skating', '🍦 sundaes']; dates.forEach((d, i) => { const y = 200 + i * 260 - t * 120; if (y > 1200 || y < -200) return; ink(g, () => rr(g, 24, y, w - 48, 230, 20), '#fff', 4); g.fillStyle = ['#f2a8c8', '#a8d8f0', '#f2d8a0', '#c8e8f8', '#e8c8f0'][i]; g.fillRect(40, y + 16, 200, 198); toonFace(g, 110, y + 120, 44, { outfit: OUTFIT.HAILEY_HS, expr: 'happy' }); toonFace(g, 180, y + 120, 44, { outfit: OUTFIT.HUNTER_HS, expr: 'smirk' }); text(g, d, 260, y + 70, { size: 34, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); ink(g, () => rr(g, 260, y + 120, 200, 50, 25), APP, 3); text(g, '@AskBug', 360, y + 146, { size: 28, color: INK, font: FONTS.title }); }); });
// s128 — the phone in your face
st('s128', 'living', { night: true }, [{ c: HU, x: 220, f: -1, pose: { ...POSES.stand, eF: [30, -160], hF: [80, -170] }, e: 'smug', prop: { type: 'phone', glow: '#ff6a6a' } }, { c: 'BUG2', x: -140, y: sitY('BUG2', 190), f: 1, pose: 'sit', e: 'flat', look: [1, -0.2] }],
  { cam: { z: [1.5, 1.7], x: [0, 20], y: [20, 20] }, over: (g, t, info) => { if ((t % 1) < 0.6) circle(g, 120, 100, 18, '#ff3a3a'); text(g, 'REC', 200, 102, { size: 40, color: '#fff', font: FONTS.ui, weight: 900 }); const a = tk('best', info) || 4; if (t > a) chunky(g, [['"best boyfriend EVER?"', 60, '#fff']], E.W * 0.62, E.H * 0.18, { alpha: clamp((t - a) / 0.3) }); } });
// s129 — "No." He deletes it.
fc('s129', 'living', 'BUG2', 'flat', { setOpt: { night: true }, x: -260, look: [0.6, 0], over: (g, t, info) => { const d = tk('deletes', info) || 1.4; if (t > d - 0.3) { const a = ease.outBack(prog(t, d - 0.3, d)); g.save(); g.translate(E.W * 0.72, E.H * 0.5); g.scale(a, a); ink(g, () => rr(g, -260, -150, 520, 300, 30), '#ffffff', 6); text(g, 'DELETE VIDEO?', 0, -60, { size: 50, color: INK, font: FONTS.title }); ink(g, () => rr(g, -200, 20, 180, 80, 20), '#e0302a', 4); text(g, 'DELETE', -110, 62, { size: 34, color: '#fff', font: FONTS.title }); ink(g, () => rr(g, 20, 20, 180, 80, 20), '#e8e8f0', 4); text(g, 'cancel', 110, 62, { size: 34, color: INK, font: FONTS.ui, weight: 900 }); if (t > d + 0.4) mitt(g, -110, 70, 50); g.restore(); } } });
// s130 — 50,000 followers, confetti
phone('s130', (g, t, info, k, { w }) => { appBar(g, w, '@huntershaw', '#c8302a'); toonFace(g, w / 2, 420, 140, { outfit: OUTFIT.HUNTER_HS, expr: 'joy' }); const v = 5e4 * ease.out(prog(t, 0.2, 2.2)); chunky(g, [[commas(v), 120, '#c8302a']], w / 2, 760); text(g, 'FOLLOWERS', w / 2, 820, { size: 40, color: INK, font: FONTS.title });
  const R = rng(5); for (let i = 0; i < 40; i++) { const x = R() * w, y = ((R() * 1200 + t * 300 * (0.5 + R())) % 1200); g.save(); g.translate(x, y); g.rotate(t * 3 + i); g.fillStyle = ['#ff6a9a', '#ffc61a', '#6ab0ff', '#5ad08a'][i % 4]; g.fillRect(-10, -5, 20, 10); g.restore(); } });
// s131 — he breaks up with her by text
phone('s131', (g, t, info, k, { w }) => { appBar(g, w, 'hunter 🏈', '#e8e8f0'); ink(g, () => rr(g, 40, 260, 460, 90, 40), '#e8e8f0', 4); text(g, 'happy feb 14!! ♥', 70, 306, { size: 34, color: INK, font: FONTS.ui, weight: 900, align: 'left' });
  const a = ease.out(prog(t, 0.4, 0.7)); g.save(); g.globalAlpha *= a; ink(g, () => rr(g, 40, 400, 520, 150, 40), '#e8e8f0', 4); text(g, 'hey. we should', 70, 452, { size: 40, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); text(g, 'break up', 70, 506, { size: 40, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); g.restore(); if (t > 1.4) text(g, 'Read 11:52 PM', w - 40, 590, { size: 26, color: '#8a8a96', font: FONTS.ui, weight: 900, align: 'right' }); });
// s132 — crying into her pillow
st('s132', 'hroom', { night: true, mirror: 'hunter', bedX: 0 }, [{ c: H, x: -60, y: 0, f: 1, rot: -Math.PI / 2, pose: Q.lieSide, e: 'cry', shake: true }], { cam: { z: [1.5, 1.55], x: [0, 0], y: [110, 110] }, fx: [['sweat', H]] });
// s133 — and you climb into her bed
st('s133', 'hroom', { night: true, mirror: 'hunter', bedX: 0 }, [{ c: H, x: -120, y: 0, f: 1, rot: -Math.PI / 2, pose: Q.lieSide, e: 'cry' }, { c: 'BUG2', x: 260, y: -200, f: -1, pose: [[0, 'kneel'], [1.4, 'sit']], e: 'worried', look: [-1, 0.3] }],
  { cam: { z: [1.5, 1.55], x: [0, 0], y: [110, 110] } });
// s134 — "Why can't boys be like you, Bug?"
fc('s134', 'hroom', H, 'tearful', { setOpt: { night: true, mirror: 'hunter' }, x: -180, look: [0.6, 0.3], over: (g, t, info, { cx, cy, r }) => { toonFace(g, cx + r * 1.15, cy + r * 0.45, r * 0.55, { outfit: OUTFIT.BUG2, expr: 'love', look: [-0.8, -0.2] }); } });
// ---- the cemetery ----
const GRAVE = { stone: false };
const stoneProp = (x, s = 1.4, d = 1) => ({ type: 'fn', behind: true, d, draw: (g, GY) => headstone(g, E.W / 2 + x, GY + 10, s, 'NOAH', 'BELOVED SON & FRIEND') });
// s135 — March, flowers to your grave
st('s135', 'cemetery', { ...GRAVE, gate: true }, [{ c: H, x: 0, f: 1, walk: [-900, -100, 0, 5.5], e: 'sad', prop: { type: 'flowers' } }, { c: 'BUG2', x: 0, f: 1, walk: [-1080, -280, 0, 5.5], e: 'worried', look: [1, -0.3] }],
  { cam: { z: [1.05, 1.15], x: [-200, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'MARCH 14', { at: 0.4, size: 80, color: '#fff', x: 220, y: 110, rot: -0.05 }) });
// s136 — Caleb's already there
st('s136', 'cemetery', GRAVE, [{ c: CA, x: -260, y: -6, f: 1, pose: 'sit', e: 'sad', look: [1, 0] }], { props: [stoneProp(200)], cam: { z: [1.35, 1.4], x: [0, 0], y: [10, 10] }, name: ['CALEB', 'your best friend'] });
// s137 — a blue raspberry Slurpee by the stone
ins('s137', 'cemetery', GRAVE, (g, t, info, k) => { headstone(g, 120, 520, 3.2, 'NOAH', ''); const d = ease.out(prog(t, 0.2, 1.2)); slurp(g, -260, 470 - (1 - d) * 200, 1.6, t * 0.4); if (d < 1) mitt(g, -200, 100 - (1 - d) * 200, 90); g.fillStyle = '#5a7a4a'; g.fillRect(-1200, 470, 2400, 300); }, { push: 0.08, z: 0.9, y: -40 });
// s138 — "Still owe you five bucks, Noah."
st('s138', 'cemetery', GRAVE, [{ c: CA, x: -220, y: -6, f: 1, pose: 'sit', e: 'sad', look: [1, -0.2] }], { props: [stoneProp(200, 1.4)], cam: { z: [1.8, 1.85], x: [0, 0], y: [40, 40] },
  world: (g, t, info, { GY }) => slurp(g, E.W / 2 + 30, GY, 0.55, t * 0.3) });
// s139 — his half of the handshake, with nobody
const shake6 = ['elbow', 'snap', 'wiggle', 'sneeze', 'bump', 'point'];
st('s139', 'cemetery', GRAVE, [{ c: CA, x: -160, f: 1, pose: [[0, Q.handOut], [0.8, { ...POSES.stand, eF: [40, -150], hF: [30, -190] }], [1.6, { ...POSES.stand, eF: [36, -140], hF: [70, -150] }], [2.4, Q.coverMouth || Q.mouth], [3.2, Q.handOut]], e: 'sad', look: [1, 0] }],
  { props: [stoneProp(300, 1.3)], cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, world: (g, t, info, { GY }) => { const i = Math.min(4, Math.floor(t / 0.8)); text(g, ['shake', 'elbow', 'wiggle', 'fake sneeze', '...'][i], E.W / 2 + 160, GY - 600, { size: 42, color: alpha('#fff', 0.85), font: FONTS.title, stroke: 6, strokeColor: INK }); } });
// s140 — Hailey sits beside him; stories about you
st('s140', 'cemetery', GRAVE, [{ c: CA, x: -200, y: -6, f: 1, pose: 'sit', e: 'smile', look: [1, 0], nod: true }, { c: H, x: 120, y: -6, f: -1, pose: 'sit', e: 'smile', look: [-1, 0] }, { c: 'BUG2', x: 620, f: -1, pose: 'stand', e: 'sad', look: [-1, 0.2] }],
  { props: [stoneProp(-560, 1.2, 0.98)], cam: { z: [1.25, 1.3], x: [0, 20], y: [20, 20] } });
// s141 — memory: the field trip bus; stuck in the bleachers
st('s141', 'flash', { bus: true }, [{ c: 'NOAH', x: -200, f: 1, pose: Q.faceHands, e: 'gross', outfit: { ...OUTFIT.NOAH, age: 'kid' } }, { c: 'CALEB', x: 200, f: -1, pose: Q.laugh, e: 'laugh', outfit: { ...OUTFIT.CALEB, age: 'kid' } }],
  { grade: 'ink', cam: { z: [1.3, 1.35], x: [0, 0], y: [20, 20] }, fx: [['stink', 'NOAH']] });
// s142 — the memory corrects itself: county fair, not the gym
auto('s142', { set: 'flash', setOpt: { fair: true }, grade: 'ink', s: 2.4, cam: { z: [1.3, 1.35], x: [0, 0], y: [20, 20] },
  cast: [{ c: 'NOAH', x: -180, y: -330, f: 1, pose: 'handsOnHead', e: 'scared', outfit: { ...OUTFIT.NOAH, age: 'kid' } }],
  over: (g, t, info) => { const a = ease.outBack(prog(t, 1.4, 1.8)); g.save(); g.translate(E.W * 0.72, E.H * 0.25); g.scale(a, a); ink(g, () => rr(g, -250, -60, 500, 120, 14), '#fff8ea', 6); text(g, 'SCHOOL GYM', 0, 6, { size: 56, color: INK, font: FONTS.title }); seg(g, [[-230, -50], [230, 50]], 14, '#e0302a'); seg(g, [[-230, 50], [230, -50]], 14, '#e0302a'); g.restore(); stamp(g, t, 'COUNTY FAIR', { at: 2.4, size: 90, color: YEL, x: E.W * 0.72, y: E.H * 0.45, rot: 0.06 }); } });
// s143 — you can't say anything
fc('s143', 'cemetery', 'BUG2', 'grit', { x: 60, look: [-0.6, 0.2], over: (g, t, info, { cx, cy, r }) => { g.strokeStyle = INK; g.lineWidth = 10; } });
// s144 — Hailey laughs so hard she snorts
st('s144', 'cemetery', GRAVE, [{ c: H, x: 120, y: -6, f: -1, pose: Q.sitLaugh, e: 'laugh' }, { c: CA, x: -200, y: -6, f: 1, pose: Q.sitLaugh, e: 'laugh' }], { cam: { z: [1.5, 1.55], x: [0, 0], y: [40, 40] }, fx: [['laugh', H, { n: 5 }]], over: (g, t) => stamp(g, t, 'SNORT!', { at: 1.2, size: 100, color: '#ff8ab0', x: E.W * 0.7, y: E.H * 0.2, rot: 0.1 }) });
// s145 — she takes Caleb's hand
ins('s145', 'cemetery', GRAVE, (g, t, info, k) => { g.fillStyle = '#6a8a4a'; g.fillRect(-1200, -100, 2400, 900); const R = rng(2); g.strokeStyle = '#4a6a3a'; g.lineWidth = 6; for (let i = 0; i < 120; i++) { const x = (R() - 0.5) * 2200, y = -80 + R() * 700; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y - 30); g.stroke(); }
  const k2 = ease.inOut(prog(t, 0.2, 1.6)); arm(g, -1000, 340, lerp(-500, -90, k2), 140, '#c86aa0', 120); mitt(g, lerp(-500, -90, k2), 140, 90); arm(g, 1000, 300, 110, 160, '#3aa060', 130); mitt(g, 110, 160, 95); if (k2 >= 1) for (let i = 0; i < 3; i++) heart(g, -40 + i * 60, -40 - ((t * 60 + i * 30) % 120), 18, alpha('#ff6a9a', 0.8)); }, { push: 0.06, z: 1 });
// s146 — sitting on your own name, holding a juice box
st('s146', 'cemetery', { gate: false, stone: false }, [{ c: H, x: -520, y: -6, f: 1, pose: 'sit', e: 'smile', look: [1, 0], d: 0.95 }, { c: CA, x: -260, y: -6, f: 1, pose: 'sit', e: 'smile', look: [-1, 0], d: 0.95 },
  { c: 'BUG2', x: 380, y: -330, f: -1, pose: 'sit', e: 'deadpan', look: [0, 0], prop: { type: 'juice' } }],
  { props: [stoneProp(380, 1.55)], cam: { z: [1.15, 1.2], x: [0, 0], y: [20, 20] } });
// ---- the doorbell ----
// s147 — a week later, the doorbell
st('s147', 'living', { tv: false }, [{ c: 'BUG2', x: 0, f: -1, walk: [300, -900, 1.2, 4.3], e: 'flat' }],
  { cam: { z: [1.2, 1.25], x: [-300, -500], y: [20, 20] }, over: (g, t) => { stamp(g, t, 'DING DONG', { at: 0.2, size: 80, color: YEL, x: E.W * 0.25, y: E.H * 0.2, rot: -0.1 }); if (t > 1) chunky(g, [['"BUG! GET THE DOOR!"', 54, '#fff']], E.W * 0.7, E.H * 0.16, { alpha: clamp((t - 1) / 0.2) }); } });
// porch shots (door view)
const PORCH = { doorOpen: 1 };
// s148 — it's Caleb holding flowers
st('s148', 'porch', PORCH, [{ c: CA, x: 60, f: -1, pose: Q.hold, e: 'smile', prop: { type: 'flowers' }, look: [-0.5, 0.6] }, { c: 'BUG2', x: -260, f: 1, pose: 'stand', e: 'flat', look: [1, -0.6], d: 1.05 }],
  { cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] } });
// s149 — "Hey, Bug, is your sister home?"
st('s149', 'porch', PORCH, [{ c: CA, x: 60, f: -1, pose: Q.bend, e: 'joy', prop: { type: 'flowers', hand: 'B' }, look: [-0.5, 0.6] }, { c: 'BUG2', x: -260, f: 1, pose: 'stand', e: 'deadpan', look: [1, -0.6], d: 1.05 }],
  { cam: { z: [1.55, 1.6], x: [0, 0], y: [20, 20] } });
// s150 — SLAM
auto('s150', { set: 'porch', setOpt: { doorOpen: 0 }, s: 2.4, cam: { z: [1.5, 1.5], x: [0, 0], y: [20, 20], shake: [0.25, 22] }, cast: [], over: (g, t) => stamp(g, t, 'SLAM!', { at: 0.2, size: 200, color: '#e0302a', x: E.W / 2, y: E.H * 0.3, rot: -0.06 }) });
// s151 — Hailey opens it again
st('s151', 'porch', PORCH, [{ c: CA, x: 160, f: -1, pose: Q.hold, e: 'smile', prop: { type: 'flowers' } }, { c: H, x: -160, f: 1, pose: { ...POSES.stand, eF: [-20, -140], hF: [-60, -120] }, e: 'shy' }],
  { cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, fx: [['hearts', H, { from: 0.6 }]] });
// s152 — Caleb at dinner, in the chair next to Hailey
st('s152', 'kitchen', { night: true }, [{ c: 'DAD', x: -760, y: sitY('DAD', 150), f: 1, pose: 'sit', e: 'smile' }, { c: H, x: -260, y: sitY(H, 150), f: 1, pose: 'sit', e: 'happy', look: [1, 0] }, { c: CA, x: 60, y: sitY(CA, 150), f: -1, pose: Q.sitLaugh, e: 'laugh' }, { c: 'MOM', x: 420, y: sitY('MOM', 150), f: -1, pose: 'sit', e: 'happy' }, { c: 'BUG2', x: 760, y: -224, f: -1, pose: 'sit', e: 'flat', look: [-1, 0] }],
  { props: [{ type: 'fn', d: 1.03, draw: (g, GY) => { table(g, E.W / 2 - 100, GY + 40, 1500, '#e8d8b0', 160); for (let k = 0; k < 5; k++) { g.fillStyle = '#f2efe8'; g.beginPath(); g.ellipse(E.W / 2 - 700 + k * 340, GY - 126, 60, 12, 0, 0, 7); g.fill(); } } }, { type: 'fn', behind: true, d: 1, draw: (g, GY) => { const X = E.W / 2 + 760; seg(g, [[X - 60, GY], [X - 30, GY - 260]], 10, '#f2ece0'); seg(g, [[X + 60, GY], [X + 30, GY - 260]], 10, '#f2ece0'); ink(g, () => rr(g, X - 70, GY - 280, 140, 26, 8), '#f2ece0', 5); } }],
    cam: { z: [1.05, 1.1], x: [0, 0], y: [20, 20] } });
// s153 — on the couch, playing kart
st('s153', 'living', { tvShow: 'kart', tvX: 760, couchX: -300 }, [couchSit(H, -500, { pose: kart, e: 'determined', look: [1, -0.3], prop: { type: 'controller' } }), couchSit(CA, -120, { pose: kart, e: 'joy', look: [1, -0.3], prop: { type: 'controller', color: '#3aa060' } }), { c: 'BUG2', x: 200, y: -6, f: -1, pose: 'sit', e: 'flat', look: [-1, -0.2] }],
  { cam: { z: [1.25, 1.3], x: [100, 140], y: [20, 20] } });
// s154 — as Yoshi (a green dinosaur racer)
ins('s154', 'living', {}, (g, t, info, k) => { ink(g, () => rr(g, -640, -380, 1280, 760, 20), '#16161e', 10); g.save(); g.beginPath(); g.rect(-610, -350, 1220, 700); g.clip(); tv(g, 0, -350, 1220, 700, t * 1.5, 'kart'); g.restore(); g.save(); g.translate(-60, 160); ink(g, () => rr(g, -120, -40, 240, 80, 30), '#3ac04a', 6); ink(g, () => { g.beginPath(); g.ellipse(0, -110, 80, 70, 0, 0, 7); }, '#5ae06a', 6); circle(g, 30, -130, 16, '#fff'); circle(g, 34, -128, 8, INK); text(g, 'P1 · CALEB', 0, 120, { size: 40, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); g.restore(); }, { push: 0.05, z: 0.85 });
// s155 — memory: you were always the green dino
st('s155', 'flash', { couch: true }, [couchSit('NOAH', -150, { pose: kart, e: 'joy', look: [1, -0.4], prop: { type: 'controller', color: '#3ac04a' } }), couchSit('CALEB', 220, { pose: kart, e: 'determined', look: [-1, -0.4], prop: { type: 'controller' } })],
  { grade: 'ink', cam: { z: [1.35, 1.4], x: [0, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'ALWAYS.', { at: 0.6, size: 90, color: '#ffe8b0', x: E.W * 0.75, y: E.H * 0.2 }) });
// s156 — he teaches you how to drift
st('s156', 'living', { tvShow: 'kart', tvX: 760, couchX: -300 }, [couchSit(CA, -360, { pose: Q.sitPoint, e: 'joy', look: [1, 0.5] }), { c: 'BUG2', x: 0, y: sitY('BUG2', 190), f: -1, pose: kart, e: 'deadpan', look: [-1, 0], prop: { type: 'controller' } }],
  { cam: { z: [1.55, 1.6], x: [-120, -120], y: [20, 20] }, world: (g, t, info, { GY }) => { text(g, 'hold R + turn!', E.W / 2 - 300, GY - 640, { size: 42, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); } });
// s157 — memory: you taught him how to drift
st('s157', 'flash', { couch: true }, [couchSit('NOAH', -220, { pose: Q.sitPoint, e: 'smug', look: [1, 0.3] }), couchSit('CALEB', 200, { pose: kart, e: 'surprised', look: [-1, 0], prop: { type: 'controller' } })],
  { grade: 'ink', cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, world: (g, t, info, { GY }) => { text(g, 'hold R + turn!', E.W / 2 - 300, GY - 640, { size: 42, color: '#ffe8b0', font: FONTS.title, stroke: 8, strokeColor: INK }); } });
// ---- the county fair ----
const banana = (g, x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.4); ink(g, () => { g.beginPath(); g.moveTo(-40, 200); g.quadraticCurveTo(-140, 0, -20, -200); g.quadraticCurveTo(10, -220, 20, -190); g.quadraticCurveTo(-60, 0, 60, 190); g.closePath(); }, '#ffe04a', 7); circle(g, -40, -60, 10, INK); circle(g, -10, -70, 10, INK); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(-26, -36, 18, 0.3, 2.6); g.stroke(); g.restore(); };
// s158 — Caleb wins a giant stuffed banana
st('s158', 'fair', { crowd: false }, [{ c: CA, x: -60, f: 1, pose: [[0, 'throw'], [1.4, 'cheer']], e: [[0, 'determined'], [1.4, 'joy']] }, { c: H, x: 330, f: -1, pose: [[0, 'stand'], [1.5, 'cheer']], e: [[0, 'happy'], [1.5, 'joy']] }, { c: 'BUG2', x: 620, f: -1, pose: 'crossArms', e: 'flat' }],
  { cam: { z: [1.25, 1.3], x: [0, 20], y: [20, 20] }, world: (g, t, info, { GY }) => { if (t > 2.2) banana(g, E.W / 2 + 120, GY - 400, ease.outBack(prog(t, 2.2, 2.7)) * 1.2); const k = clamp((t - 0.2) / 0.8); if (k < 1) { g.strokeStyle = '#ff6a9a'; g.lineWidth = 8; g.beginPath(); g.ellipse(E.W / 2 - 100 - k * 400, GY - 600 + k * 300 - Math.sin(k * 3) * 200, 30, 12, 0, 0, 7); g.stroke(); } } });
// s159 — on Caleb's shoulders all night
st('s159', 'fair', {}, [{ c: CA, x: 0, f: 1, pose: Q.shoulder, e: 'happy' }, shoulders(CA, { e: 'awe', look: [0.6, -0.3] }), { c: H, x: 330, f: -1, pose: 'stand', e: 'happy', look: [-1, -0.5] }],
  { cam: { z: [1.2, 1.25], x: [0, 40], y: [-60, -60] } });
// s160 — TOP: their hands linking
auto('s160', { draw(g, t, info) { g.fillStyle = '#a8885a'; g.fillRect(0, 0, E.W, E.H); const R = rng(4); for (let i = 0; i < 300; i++) { g.fillStyle = alpha('#6a5a3a', 0.3); g.fillRect(R() * E.W, R() * E.H, 6, 6); }
  for (const [x, y, c, a] of [[E.W * 0.38, E.H * 0.45, OUTFIT.HAILEY_HS, 0.2], [E.W * 0.62, E.H * 0.47, OUTFIT.CALEB_HS, -0.2]]) { g.save(); g.translate(x, y); g.rotate(a); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 200, 110, 0, 0, 7); }, c.color, 7); circle(g, 0, 0, 90, '#101018'); if (c.hat) { ink(g, () => { g.beginPath(); g.arc(0, 0, 90, 0, 7); }, c.hatColor, 6); } else { g.fillStyle = '#8a3a22'; g.beginPath(); g.ellipse(-20, 0, 110, 95, 0, 0, 7); g.fill(); } g.restore(); }
  const k = ease.inOut(prog(t, 0.3, 1.8)); arm(g, E.W * 0.42, E.H * 0.6, lerp(E.W * 0.42, E.W * 0.49, k), lerp(E.H * 0.75, E.H * 0.72, k), '#c86aa0', 60); mitt(g, lerp(E.W * 0.42, E.W * 0.49, k), lerp(E.H * 0.75, E.H * 0.72, k), 46); arm(g, E.W * 0.58, E.H * 0.62, E.W * 0.52, E.H * 0.72, '#3aa060', 60); mitt(g, E.W * 0.52, E.H * 0.72, 48);
  // the kid's head, from above, on Caleb's shoulders
  circle(g, E.W * 0.64, E.H * 0.3, 70, '#101018'); seg(g, [[E.W * 0.64, E.H * 0.3 - 70], [E.W * 0.66, E.H * 0.3 - 110]], 10, '#101018');
  FX.dust(g, t, { count: 20, color: '#ffd080', a: 0.3 }); grade(g, null, t, 1); } });
// s161 — the photo-booth strip on the mirror
ins('s161', 'hroom', MIR(null), (g, t, info, k) => { mirrorIns(() => {})(g, t, info, k); g.save(); g.translate(260, -150); g.rotate(0.1); ink(g, () => rr(g, -90, -320, 180, 680, 4), '#fff', 6); for (let i = 0; i < 4; i++) { const y = -300 + i * 165; g.fillStyle = ['#f2e0a0', '#f2c8d8', '#c8e8f8', '#e8d0f8'][i]; g.fillRect(-74, y, 148, 150);
  if (i < 3) { toonFace(g, -30, y + 80, 34, { outfit: OUTFIT.HAILEY_HS, expr: ['joy', 'laugh', 'love'][i] }); toonFace(g, 32, y + 84, 34, { outfit: OUTFIT.CALEB_HS, expr: ['joy', 'laugh', 'smile'][i] }); } else { toonFace(g, 0, y + 120, 34, { outfit: OUTFIT.CALEB_HS, expr: 'joy' }); toonFace(g, 4, y + 50, 26, { outfit: OUTFIT.BUG2, expr: 'flat', look: [1, 0] }); } } g.restore(); }, { z: 0.9, x: -200, y: 60, push: 0.12 });
// s162 — the last frame: you, looking the other way
ins('s162', 'hroom', MIR(null), (g, t, info, k) => { ink(g, () => rr(g, -420, -380, 840, 760, 8), '#fff', 10); g.fillStyle = '#e8d0f8'; g.fillRect(-380, -340, 760, 680); toonFace(g, -40, 180, 170, { outfit: OUTFIT.CALEB_HS, expr: 'joy' }); toonFace(g, 60, -150, 130, { outfit: OUTFIT.BUG2, expr: 'sad', look: [1, 0.2] }); toonFace(g, -280, 120, 120, { outfit: OUTFIT.HAILEY_HS, expr: 'laugh' }); }, { z: 0.85, push: 0.12 });
// s163 — Caleb drives Hailey to school every morning
st('s163', 'car', {}, [{ c: CA, x: 330, y: sitY(CA, 200), f: 1, pose: kart, e: 'happy' }, { c: H, x: -120, y: sitY(H, 200), f: 1, pose: 'sit', e: 'joy', look: [1, 0] }], { cam: { z: [1.25, 1.3], x: [0, 0], y: [30, 30] } });
// s164 — in the back, in your car seat
st('s164', 'car', { wheel: false }, [{ c: 'BUG2', x: -40, y: sitY('BUG2', 230), f: 1, pose: sitCrossArms(), e: 'angry' }], { props: [{ type: 'fn', behind: true, d: 1, draw: (g, GY) => carSeat(g, E.W / 2 - 40, GY) }], cam: { z: [1.6, 1.65], x: [-60, -60], y: [60, 60] },
  over: (g, t) => { g.save(); g.translate(E.W - 300, 140); ink(g, () => rr(g, -200, -50, 400, 100, 14), '#fff8ea', 6); text(g, '→ PRESCHOOL', 0, 4, { size: 44, color: INK, font: FONTS.title }); g.restore(); } });
function sitCrossArms() { return armsOf('sit', 'crossArms'); }
// s165 — fourth birthday: a Nerf blaster
st('s165', 'living', { tv: false, party: 'HAPPY 4TH BIRTHDAY BUG!' }, [{ c: CA, x: 220, f: -1, pose: Q.handOut, e: 'joy', prop: { type: 'blaster' } }, { c: 'BUG4', x: -220, f: 1, pose: 'stand', e: [[0, 'flat'], [1.6, 'surprised']], look: [1, -0.4] }],
  { cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'AGE 4', { at: 0.3, size: 90, color: YEL, x: 200, y: 120, rot: -0.08 }) });
// s166 — memory: the toy-store window at eleven
st('s166', 'flash', { toystore: true }, [{ c: 'NOAH', x: 0, f: 1, pose: { ...POSES.stand, eF: [20, -200], hF: [30, -240], eB: [10, -200], hB: [20, -240] }, e: 'love', look: [0, -0.6] }],
  { grade: 'ink', cam: { z: [1.35, 1.4], x: [0, 0], y: [20, 20] }, fx: [['hearts', 'NOAH']] });
// ---- the old house ----
// s167 — May: your old house
st('s167', 'oldhouse', {}, [{ c: CA, x: 0, f: 1, walk: [-1300, -300, 0, 5], e: 'smile' }, { c: H, x: 0, f: 1, walk: [-1550, -550, 0, 5], e: 'nervous' }, { c: 'BUG4', x: 0, f: 1, walk: [-1750, -750, 0, 5], e: 'awe', look: [1, -0.6] }],
  { cam: { z: [1.0, 1.1], x: [-200, -60], y: [20, 20] }, over: (g, t) => stamp(g, t, 'MAY', { at: 0.3, size: 90, color: '#fff', x: 170, y: 120, rot: -0.06 }) });
// s168 — your old kitchen: same table, same clock
st('s168', 'oldkitchen', {}, [], { props: [{ type: 'fn', d: 1.02, draw: (g, GY) => table(g, E.W / 2, GY + 40, 900, '#e8e8f0', 170) }], cam: { z: [1.15, 1.25], x: [0, 0], y: [-60, -40] } });
// s169 — first mom, the popsicle, her lap
st('s169', 'oldkitchen', {}, [{ c: 'FIRSTMOM', x: -160, y: sitY('FIRSTMOM', 150), f: 1, pose: Q.sitHold, e: 'smile', look: [0.4, 0.6] }, { c: 'BUG4', hold: 'FIRSTMOM', pose: 'sit', f: 1, dy: 6, e: 'love', prop: { type: 'popsicle' } }, { c: H, x: 520, y: sitY(H, 150), f: -1, pose: 'sit', e: 'smile' }],
  { props: [{ type: 'fn', d: 1.04, draw: (g, GY) => table(g, E.W / 2 + 300, GY + 60, 700, '#e8e8f0', 170) }], cam: { z: [1.4, 1.45], x: [0, 0], y: [30, 30] }, name: ['YOUR FIRST MOM', ''] });
// s170 — she smells exactly the same
fc('s170', 'oldkitchen', 'BUG4', [[0, 'love'], [0.5, 'asleep']], { x: 40, look: [0, 0.2], over: (g, t) => { const a = clamp((t - 0.6) / 0.6); for (let i = 0; i < 5; i++) { const ph = (t * 0.4 + i / 5) % 1; g.strokeStyle = alpha('#ffe8f0', 0.5 * a * Math.sin(ph * Math.PI)); g.lineWidth = 6; g.beginPath(); for (let j = 0; j <= 20; j++) g.lineTo(E.W * 0.2 + j * 40, E.H * (0.8 - ph * 0.6) + Math.sin(j * 0.6 + t * 2 + i) * 20); g.stroke(); } } });
// s171 — "Noah would have liked you, Hailey."
st('s171', 'oldkitchen', {}, [{ c: 'FIRSTMOM', x: -260, y: sitY('FIRSTMOM', 150), f: 1, pose: Q.sitHold, e: 'smile', look: [1, 0] }, { c: 'BUG4', hold: 'FIRSTMOM', pose: 'sit', f: 1, dy: 6, e: 'shocked', prop: { type: 'popsicle' } }, { c: H, x: 330, y: sitY(H, 150), f: -1, pose: 'sit', e: 'surprised', look: [-1, 0] }],
  { props: [{ type: 'fn', d: 1.04, draw: (g, GY) => table(g, E.W / 2 + 120, GY + 60, 700, '#e8e8f0', 170) }], cam: { z: [1.5, 1.55], x: [0, 0], y: [30, 30] } });
// s172 — Hailey looks down. Silence.
fc('s172', 'oldkitchen', H, [[0, 'sad'], [2, 'shy']], { x: 140, look: [-0.2, 0.9], over: (g, t) => { FX.clock(g, 210, 200, 70, 9 * 3600 + t * 60, { face: '#fff8e8' }); } });
// s173 — the porch kiss, under the light
st('s173', 'porch', { night: true, doorOpen: 0, upWin: true }, [{ c: H, x: -110, f: 1, pose: Q.hug, e: 'love' }, { c: CA, x: 110, f: -1, pose: Q.hug, e: 'love' }], { cam: { z: [1.2, 1.35], x: [60, 60], y: [-60, -30] }, fx: [['hearts', H, { from: 1.4 }]],
  over: (g, t) => { const a = clamp((t - 0.5) / 0.5); const x = E.W * 0.5 + 6, y = E.H * 0.12; g.save(); g.globalAlpha *= a; toonFace(g, x, y + 40, 36, { outfit: OUTFIT.BUG_PJ, expr: 'angry', look: [0, 1] }); g.restore(); } });
// s174 — watching from your window in dinosaur pajamas
st('s174', 'noahroom', { night: true, bedX: -700 }, [{ c: 'BUG_PJ', x: 520, f: 1, pose: { ...POSES.stand, head: [14, -204], eF: [24, -170], hF: [40, -200] }, e: 'angry', look: [1, 0.6] }], { cam: { z: [1.55, 1.6], x: [240, 260], y: [40, 40] },
  world: (g, t, info, { GY }) => { glow(g, E.W / 2 + 620, GY - 620, 240, '#ffd890', 0.25); } });
// s175 — Hailey tucks you in and leans close
st('s175', 'noahroom', { night: true, bedX: 0 }, [{ c: 'BUG_PJ', x: -100, y: -113, f: 1, rot: -Math.PI / 2, pose: Q.lieSide, e: 'flat', look: [1, -0.6] }, { c: H, x: 330, f: -1, pose: Q.bend, e: 'smile', look: [-1, 0.6] }],
  { cam: { z: [1.45, 1.5], x: [60, 60], y: [80, 80] } });
// s176 — "Can you keep a secret?" "I love him."
fc('s176', 'noahroom', H, [[0, 'smile'], ['love', 'love']], { setOpt: { night: true }, x: 180, look: [-0.6, 0.4], tilt: -0.1, fx: [['hearts']] });
// s177 — nobody's getting Hailey. Not even your best friend.
fc('s177', 'noahroom', 'BUG_PJ', [[0, 'flat'], [1.4, 'angry']], { setOpt: { night: true }, x: -40, look: [0.3, 0], over: (g, t) => { g.fillStyle = `rgba(20,0,10,${0.25 * clamp((t - 1) / 1.5)})`; g.fillRect(0, 0, E.W, E.H); } });
// s178 — AGE 4. FIGHTS DIRTY.
import { age } from '../lib/q.js';
age('s178', 'AGE 4', 'FIGHTS DIRTY.', { color: '#ff6a5a', bg: ['#2a0808', '#3a0c0c', '#5a1414'], glow: '#ff4a2a' });
