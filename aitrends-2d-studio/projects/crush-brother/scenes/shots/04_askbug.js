// ACT 4 · ASK BUG (s061–s109): talking at two, homework, the app, fame.
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, data, phone, appBar, bugLogo, bugThumb, comment, fmt, commas, Q, K, sitY, tk, OUTFIT, POSES, ink, box, chunky, stamp, hand, mitt, arm, grade, YEL, INK, PAPER, APP, toonFace, heart, chicken } from '../lib/q.js';
import { table, highChair, tv, tub, juiceBox, fridge } from '../sets/sets2.js';
import { armsOf } from './03_baby.js';

const chair = (x, d = 0.99) => ({ type: 'fn', behind: true, d, draw: (g, GY) => highChair(g, E.W / 2 + x, GY) });
const kt = (x, w = 760, d = 1.03, extra) => ({ type: 'fn', d, draw: (g, GY) => { table(g, E.W / 2 + x, GY + 30, w, '#e8d8b0', 150); if (extra) extra(g, GY); } });
const HC_Y = -224;   // toddler seated in the high chair
const tod = (x, o = {}) => ({ c: 'BUG2', x, y: HC_Y, f: 1, pose: 'sit', e: 'neutral', ...o });
const tablet = (g, x, y, t, show = 'shark') => { g.save(); g.translate(x, y); g.rotate(-0.1); ink(g, () => rr(g, -110, -80, 220, 150, 14), '#16161e', 5); g.beginPath(); g.rect(-98, -68, 196, 126); g.clip(); tv(g, 0, -80, 220, 160, t, show); g.restore(); };
const sitWrite = { ...POSES.sit, head: [12, -176], sh: [6, -146], eF: [30, -124], hF: [52, -136], eB: [24, -122], hB: [46, -134] };
const sitHead = { ...POSES.sit, head: [30, -140], sh: [14, -134], eF: [40, -120], hF: [56, -130], eB: [34, -118], hB: [52, -128] };

// s061 — then it gets bigger. AGE 2
st('s061', 'kitchen', {}, [tod(-260, { e: 'flat', look: [1, 0.3] }), { c: 'HAILEY', x: 300, y: sitY('HAILEY', 150), f: -1, pose: Q.sitPhone, e: 'happy', look: [-0.2, 0.6] }],
  { props: [chair(-260), kt(380, 520)], cam: { z: [1.25, 1.3], x: [0, 0], y: [30, 30] }, world: (g, t, info, { GY }) => tablet(g, E.W / 2 + 400, GY - 215, t),
    over: (g, t) => stamp(g, t, 'AGE 2', { at: 0.3, size: 110, color: YEL, x: 220, y: 140, rot: -0.08 }) });
// s062 — a week after you turn two, you look up
st('s062', 'kitchen', {}, [tod(-80, { e: [[0, 'flat'], [2.6, 'determined']], look: [[0, [0.3, 1]], [2.4, [0.3, 1]], [3.2, [1, -0.3]]] })],
  { props: [chair(-80), kt(260, 380)], cam: { z: [1.7, 1.85], x: [0, 0], y: [-40, -40] } });
// s063 — "Can we watch something else? I can't do Baby Shark again."
st('s063', 'kitchen', {}, [tod(-320, { e: 'deadpan', look: [1, 0] }), { c: 'HAILEY', x: 300, y: sitY('HAILEY', 150), f: -1, pose: Q.sitPhone, e: [[0, 'happy'], [1.0, 'shocked']], look: [-1, 0] }],
  { props: [chair(-320), kt(380, 520)], cam: { z: [1.45, 1.5], x: [0, 0], y: [-10, -10] }, world: (g, t, info, { GY }) => tablet(g, E.W / 2 + 400, GY - 215, t) });
// s064 — Mom drops her coffee (slow motion)
st('s064', 'kitchen', {}, [{ c: 'MOM', x: 200, f: -1, pose: [[0, Q.hold], [0.3, 'shrug']], e: 'shocked' }, tod(-380, { e: 'flat', look: [1, 0] })],
  { props: [chair(-380)], cam: { z: [1.4, 1.45], x: [0, 0], y: [20, 20] },
    world: (g, t, info, { GY }) => { const k = clamp((t - 0.3) / 1.2), x = E.W / 2 + 270, y = lerp(GY - 300, GY - 20, ease.in(k)); if (k < 1) { g.save(); g.translate(x, y); g.rotate(k * 2.5); ink(g, () => rr(g, -30, -40, 60, 70, 10), '#ffffff', 5); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(34, -6, 16, -1.5, 1.5); g.stroke(); g.restore(); for (let i = 0; i < 6; i++) circle(g, x + Math.sin(i * 2) * 30, y - 50 - i * 14, 8, '#8a5a2a'); }
      else { const R = rng(3); for (let i = 0; i < 9; i++) { g.save(); g.translate(x + (R() - 0.5) * 220, GY - 10 - R() * 30); g.rotate(R() * 6); poly(g, [[0, 0], [30, 6], [10, 24]], '#ffffff'); g.restore(); } g.fillStyle = alpha('#6a3a1a', 0.8); g.beginPath(); g.ellipse(x, GY, 160, 26, 0, 0, 7); g.fill(); } },
    over: (g, t) => { text(g, 'S L O W   M O', E.W - 260, 80, { size: 34, color: alpha('#fff', 0.7), font: FONTS.ui, weight: 900 }); } });
// s065 — you could tell Hailey everything now
fc('s065', 'kitchen', 'BUG2', [[0, 'thinking'], [1, 'determined']], { x: -100, look: [0.6, -0.2], fx: [['sparkle']] });
// s066 — rehearsing in the bathtub, into a rubber duck
st('s066', 'bathroom', { tub: false }, [{ c: 'BUG2', x: 40, y: -235, f: 1, pose: { ...POSES.sit, eF: [20, -130], hF: [40, -150] }, e: 'determined', look: [1, -0.1] }],
  { props: [{ type: 'fn', d: 1.04, draw: (g, GY) => tub(g, 0, E.W / 2, GY) }], cam: { z: [1.6, 1.65], x: [0, 0], y: [20, 20] },
    world: (g, t, info, { GY }) => { const x = E.W / 2 + 170, y = GY - 300 + Math.sin(t * 2) * 4; ink(g, () => { g.beginPath(); g.ellipse(x, y, 50, 36, 0, 0, 7); }, '#ffd84a', 5); ink(g, () => { g.beginPath(); g.arc(x - 26, y - 44, 28, 0, 7); }, '#ffd84a', 5); poly(g, [[x - 54, y - 46], [x - 80, y - 40], [x - 54, y - 34]], '#ff8a2a'); circle(g, x - 32, y - 50, 5, INK);
      const lines = ['Hailey...', "it's me.", 'NOAH.']; const i = Math.floor(t / 0.7) % 3; text(g, lines[i], E.W / 2 - 60, GY - 640, { size: 54, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); } });
// s067 — every time, she scoops him up and kisses his head
st('s067', 'hroom', { mirror: 'class' }, [{ c: 'BUG2', x: 0, f: 1, walk: [-700, -140, 0, 1.6], e: [[0, 'determined'], [1.8, 'surprised']], look: [1, -0.4] },
  { c: 'HAILEY', x: 160, f: -1, pose: [[0, 'stand'], [1.8, Q.hug]], e: [[0, 'happy'], [1.9, 'love']] }],
  { cam: { z: [1.35, 1.45], x: [-60, 0], y: [30, 30] }, fx: [['hearts', 'HAILEY', { from: 2.0 }]], over: (g, t, info, { heads }) => { if (t > 2.4) { const h = heads.HAILEY; chunky(g, [['"bug!"', 70, '#ff8ab0']], h[0] + 140, h[1] - 120, { alpha: clamp((t - 2.4) / 0.2) }); } } });
// s068 — and you chicken out
fc('s068', 'hroom', 'BUG2', [[0, 'nervous'], [0.6, 'sad']], { setOpt: { mirror: 'class' }, x: -80, look: [0.2, 0.5], over: (g, t, info, { cx, cy, r }) => { const a = ease.outBack(prog(t, 0.6, 1.0)); if (a > 0) { g.save(); g.translate(cx + r * 1.4, cy - r * 0.9); g.scale(a * 1.3, a * 1.3); chicken(g, 0, 0, 1.4); g.restore(); } } });
// s069 — every homework since the day you were born
st('s069', 'kitchen', {}, [tod(-360, { e: 'deadpan', look: [1, 0.3] }), { c: 'HAILEY', x: 220, y: sitY('HAILEY', 150), f: -1, pose: sitWrite, e: 'thinking', look: [-0.3, 0.8], prop: { type: 'pen' } }],
  { props: [chair(-360), kt(140, 600, 1.03, (g, GY) => { for (let k = 0; k < 6; k++) box(g, E.W / 2 + 40 + k * 8, GY - 140 - k * 14, 180, 14, ['#fff', '#f8f0d8', '#fff'][k % 3], 2, 3); })], cam: { z: [1.35, 1.4], x: [0, 0], y: [10, 10] },
    over: (g, t, info) => { const yrs = ['GRADE 6', 'GRADE 7', 'GRADE 8']; const i = Math.min(2, Math.floor(t / (info.dur / 3))); g.save(); g.translate(E.W - 260, 140); g.rotate(0.05); ink(g, () => rr(g, -150, -60, 300, 120, 14), '#fff8ea', 6); text(g, yrs[i], 0, 4, { size: 52, color: INK, font: FONTS.title }); g.restore(); } });
// s070 — stuck on eighth-grade math
st('s070', 'kitchen', {}, [{ c: 'HAILEY', x: 120, y: sitY('HAILEY', 150), f: -1, pose: sitHead, e: 'sad', look: [-0.2, 0.8] }, tod(-380, { e: 'smug', look: [1, 0.4] })],
  { props: [chair(-380), kt(80, 520, 1.03, (g, GY) => { box(g, E.W / 2 - 60, GY - 136, 220, 14, '#fff', 2, 3); })], cam: { z: [1.45, 1.5], x: [0, 0], y: [10, 10] }, fx: [['question', 'HAILEY', { at: 0.3, str: '?!' }]] });
// s071 — algebra, in crayon, from the high chair
ins('s071', 'kitchen', {}, (g, t, info, k) => { g.rotate(0.03); ink(g, () => rr(g, -560, -420, 1120, 840, 8), PAPER, 8); text(g, 'ALGEBRA I · WORKSHEET 12', -500, -350, { size: 40, color: INK, font: FONTS.ui, weight: 900, align: 'left' });
  hand(g, 'Solve: 4x − 7 = 2x + 9', -500, -240, { size: 54, seed: 2 }); hand(g, 'Solve: x² − 5x + 6 = 0', -500, 40, { size: 54, seed: 3 });
  const a = prog(t, 0.2, 2.2); hand(g, '2x = 16  →  x = 8', -420, -120, { size: 76, color: '#e0302a', reveal: a * 2 * 18, seed: 9 }); hand(g, '(x−2)(x−3)  x = 2, 3', -420, 170, { size: 70, color: '#e0302a', reveal: Math.max(0, a * 2 - 1) * 22, seed: 10 });
  const cx = -420 + (a < 0.5 ? a * 2 : (a - 0.5) * 2) * 760, cy = a < 0.5 ? -110 : 180; g.save(); g.translate(cx + 30, cy - 40); g.rotate(-0.6); ink(g, () => rr(g, 0, -14, 200, 28, 8), '#e0302a', 5); poly(g, [[0, -14], [-34, 0], [0, 14]], '#e0302a'); g.restore(); mitt(g, cx + 120, cy - 90, 60); }, { push: 0.1, z: 0.85 });
// s072 — her first A in math. Ever.
ins('s072', 'kitchen', {}, (g, t, info, k) => { g.rotate(-0.03); ink(g, () => rr(g, -480, -560, 960, 1120, 8), PAPER, 8); text(g, 'ALGEBRA I · TEST', -420, -480, { size: 44, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); text(g, 'Hailey M.', 420, -480, { size: 44, color: '#3a3a8a', font: FONTS.ui, weight: 900, align: 'right' });
  for (let i = 0; i < 6; i++) { hand(g, `${i + 1})  x = ${[8, 3, -2, 5, 11, 4][i]}`, -400, -320 + i * 120, { size: 54, seed: i + 2 }); text(g, '✓', 320, -320 + i * 120, { size: 64, color: '#e0302a', font: FONTS.ui }); }
  const a = ease.outBack(prog(t, 0.3, 0.7)); g.save(); g.translate(240, -260); g.scale(a * 1.4, a * 1.4); g.rotate(-0.15); g.strokeStyle = '#e0302a'; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 130, 0, 7); g.stroke(); text(g, 'A', 0, 10, { size: 190, color: '#e0302a', font: FONTS.title }); g.restore(); },
  { push: 0.12, z: 0.8, over: (g, t, info) => { const e = tk('Ever', info) || info.dur * 0.65; stamp(g, t, 'EVER.', { at: e, size: 170, color: YEL, x: E.W * 0.3, y: E.H * 0.78, rot: -0.1 }); } });
// s073 — Mom puts it on the fridge
st('s073', 'kitchen', { fridgeItems: ['A', '', ''] }, [{ c: 'MOM', x: 640, f: 1, pose: 'reach', e: 'joy', look: [1, -0.3] }, tod(220, { e: 'smug', look: [1, -0.2] })],
  { props: [chair(220)], cam: { z: [1.35, 1.4], x: [560, 600], y: [40, 40] }, fx: [['sparkle', 'MOM']] });
// s074 — Hailey's friends bring their questions
const RING = [{ c: 'JADA', x: -560, y: -20, f: 1, pose: 'sit', e: 'awe', look: [1, 0.3] }, { c: 'GIRL', x: -300, y: -20, f: 1, pose: 'sit', e: 'love', look: [1, 0.3] }, { c: 'GIRL2', x: 320, y: -20, f: -1, pose: 'sit', e: 'awe', look: [-1, 0.3] }, { c: 'BRIANNA', x: 580, y: -20, f: -1, pose: 'sit', e: 'love', look: [-1, 0.3] }];
st('s074', 'hroom', { mirror: 'class' }, [...RING, { c: 'HAILEY', x: 0, y: -20, f: 1, pose: 'sit', e: 'smug', d: 0.96, dim: true }, { c: 'BUG2', x: 10, y: -6, f: 1, pose: 'sit', e: 'smug', look: [0, 0] }],
  { cam: { z: [1.25, 1.32], x: [0, 0], y: [50, 50] }, fx: [['shimmer', 'BUG2']] });
// s075 — memory: every boy in eighth grade used to be in your class
st('s075', 'science', { students: [-1320, -990, -660, 660, 990, 1320].map((x, i) => ({ x: E.W / 2 + x, o: [OUTFIT.BOY, OUTFIT.TYLER, OUTFIT.BOY2, OUTFIT.HUNTER, OUTFIT.CALEB, OUTFIT.BOY][i], f: x < 0 ? 1 : -1 })) },
  [{ c: 'NOAH', x: 0, y: -6, f: 1, pose: sitWrite, e: 'smug', look: [-1, 0] }], { grade: 'ink', cam: { z: [1.0, 1.08], x: [0, 0], y: [0, 0] },
  over: (g, t) => { const names = [['MARCUS', 0.1], ['TYLER', 0.2], ['DEVON', 0.3], ['HUNTER', 0.7], ['CALEB', 0.8], ['ELI', 0.9]]; names.forEach(([n, fx], i) => { const a = clamp((t - 0.4 - i * 0.35) / 0.25); if (a > 0) text(g, n, E.W * fx, E.H * 0.42, { size: 40, color: '#ffe8b0', font: FONTS.title, stroke: 8, strokeColor: INK, alpha: a }); }); } });
// s076 — you know all of them
fc('s076', 'hroom', 'BUG2', 'smug', { setOpt: { mirror: 'class' }, x: 120, look: [-0.6, -0.1], tilt: 0.08 });
// s077 — "Is Tyler cute?" "Tyler eats his boogers."
st('s077', 'hroom', { mirror: 'class' }, [{ c: 'JADA', x: -260, y: -20, f: 1, pose: Q.sitLean, e: 'love', look: [1, 0.4] }, { c: 'BUG2', x: 210, y: -6, f: -1, pose: 'sit', e: [[0, 'flat'], [1.6, 'deadpan']], look: [-1, 0] }],
  { cam: { z: [1.75, 1.8], x: [0, 0], y: [80, 80] } });
// s078 — Jada screams into a pillow
st('s078', 'hroom', { mirror: 'class' }, [{ c: 'JADA', x: -160, y: -20, f: 1, pose: Q.sitFaceHands, e: 'shocked', shake: true, prop: { type: 'pillow', color: '#f2a8c8' } }, { c: 'GIRL', x: -500, y: -20, f: 1, pose: Q.sitLaugh, e: 'laugh' }, { c: 'BUG2', x: 260, y: -6, f: -1, pose: 'sit', e: 'smug', look: [-1, 0] }],
  { cam: { z: [1.5, 1.55], x: [0, 0], y: [70, 70] }, fx: [['laugh', 'GIRL', { n: 4 }]], over: (g, t) => stamp(g, t, 'MMMMPH!', { at: 0.15, size: 100, color: '#ff8ab0', x: E.W * 0.32, y: E.H * 0.2, rot: -0.1 }) });
// s079 — Hailey films the whole thing
st('s079', 'hroom', { mirror: 'class' }, [{ c: 'HAILEY', x: -280, f: 1, pose: Q.selfie, e: 'smirk', prop: { type: 'phone', glow: '#ff6a6a' } }, { c: 'BUG2', x: 280, y: -6, f: -1, pose: 'sit', e: 'deadpan', look: [-1, -0.3] }],
  { cam: { z: [1.4, 1.45], x: [0, 0], y: [40, 40] }, over: (g, t) => { if ((t % 1) < 0.6) circle(g, 120, 100, 18, '#ff3a3a'); text(g, 'REC', 200, 102, { size: 40, color: '#fff', font: FONTS.ui, weight: 900 }); } });
// ---- the app ----
const askScreen = (g, t, w, h, o = {}) => { appBar(g, w); bugThumb(g, 30, 200, w - 60, 400, t, { c: 'BUG2', e: o.e || 'deadpan', bg: o.bg || '#f2a8c8' }); text(g, o.title || 'ASK BUG #1: is tyler cute?', 40, 650, { size: 38, color: INK, font: FONTS.title, align: 'left' }); text(g, o.sub || '@hailey.m · just now', 40, 700, { size: 28, color: '#6a6a7a', font: FONTS.ui, weight: 900, align: 'left' }); };
// s080 — she calls it ASK BUG
phone('s080', (g, t, info, k, { w, h }) => { askScreen(g, t, w, h); const a = ease.outBack(prog(t, 0.3, 0.8)); g.save(); g.translate(w / 2, 950); g.scale(a, a); bugLogo(g, -170, 0, 60); chunky(g, [['ASK BUG', 110, APP]], 60, 40); g.restore(); }, { buzz: true });
// s081 — two million views by Friday
phone('s081', (g, t, info, k, { w, h }) => { askScreen(g, t, w, h, { sub: '@hailey.m · Friday' }); const v = 2e6 * ease.in(prog(t, 0.2, 2.6)); text(g, '👁', 80, 830, { size: 70, font: FONTS.ui }); chunky(g, [[commas(v), 96, '#e0302a']], w / 2 + 40, 870); text(g, 'views', w / 2 + 40, 930, { size: 40, color: INK, font: FONTS.ui, weight: 900 }); if (v >= 1.99e6) FX.sparkle(g, w - 80, 820, 40, '#ffd84a', 0.9); });
// s082 — HOW DOES HE KNOW??
phone('s082', (g, t, info, k, { w }) => { appBar(g, w); const C2 = [['@jess.k', 'HOW DOES HE KNOW??'], ['@mia_22', 'a TWO year old???'], ['@realtyler', 'delete this'], ['@kayla', 'HOW DOES HE KNOW'], ['@b.cole', 'he is NOT wrong 💀'], ['@sam', 'who told him 😭'], ['@zoe', 'HOW DOES HE KNOW??'], ['@ava', 'bug for president']];
  C2.forEach(([n, b], i) => { const y = 200 + i * 140 - Math.max(0, t - 1.2) * 160; const a = clamp((t - i * 0.22) / 0.2); if (a > 0 && y < 1200) comment(g, 24, y, w - 48, n, b, a, ['#ff8ab0', '#7ab0e0', '#6a8a4a', '#ffc61a'][i % 4]); }); });
// s083 — Hailey swears she never told you
st('s083', 'hroom', { mirror: 'class' }, [{ c: 'HAILEY', x: 0, f: 1, pose: 'shrug', e: 'nervous', shake: true, look: [0, 0] }], { cam: { z: [1.6, 1.65], x: [0, 0], y: [0, 0] }, fx: [['sweat', 'HAILEY']] });
// s084 — Tyler wears his hood up for a month
st('s084', 'lunch', { crowd: false }, [{ c: 'TYLER', x: 0, f: 1, walk: [-500, 300, 0, 2.8], e: 'nervous', look: [0, 0.4] }, { c: 'GIRL', x: 560, f: -1, pose: 'point', e: 'laugh' }, { c: 'BOY', x: -700, f: 1, pose: Q.laugh, e: 'laugh' }],
  { cam: { z: [1.35, 1.4], x: [-40, 40], y: [40, 40] }, fx: [['laugh', 'GIRL', { n: 3 }]], over: (g, t) => { g.save(); g.translate(E.W - 230, 150); ink(g, () => rr(g, -170, -70, 340, 140, 14), '#fff8ea', 6); text(g, 'DAY 30', 0, 4, { size: 60, color: INK, font: FONTS.title }); g.restore(); } });
// s085 — questions from all over America
data('s085', 'QUESTIONS SENT TO ASK BUG', (g, t, info, k, { pw }) => {
  const S = 1.1; g.save(); g.scale(S, S); ink(g, () => { g.beginPath(); const pts = [[-520, -150], [-430, -230], [-200, -230], [60, -210], [250, -230], [380, -260], [470, -200], [440, -120], [500, -60], [420, 0], [380, 90], [440, 210], [380, 220], [300, 120], [140, 120], [60, 180], [-40, 120], [-160, 110], [-300, 60], [-440, 40], [-520, -40]]; g.moveTo(...pts[0]); for (const p of pts) g.lineTo(...p); g.closePath(); }, '#a8d8a0', 6);
  const R = rng(6); for (let i = 0; i < 46; i++) { const x = -480 + R() * 900, y = -200 + R() * 330, a = ease.outBack(prog(t, 0.2 + i * 0.055, 0.5 + i * 0.055)); if (a <= 0) continue; if (x > 300 && y > 100) continue; g.save(); g.translate(x, y); g.scale(a, a); ink(g, () => { g.beginPath(); g.arc(0, -24, 16, Math.PI * 0.85, Math.PI * 0.15); g.lineTo(0, 0); g.closePath(); }, '#e0302a', 3); text(g, '?', 0, -24, { size: 18, color: '#fff', font: FONTS.title }); g.restore(); }
  g.restore(); const n = Math.round(48000 * ease.in(prog(t, 0.2, 3))); text(g, commas(n) + ' questions', 0, 300, { size: 46, color: INK, font: FONTS.title }); }, { h: 860 });
// s086 — the questions fly in
phone('s086', (g, t, info, k, { w }) => { appBar(g, w, 'INBOX'); const Q2 = ['Should I text him first?', 'Does he like me?', 'Should I go to the dance with him?', 'is he flirting??', 'does he like my friend'];
  Q2.forEach((q, i) => { const a = ease.out(prog(t, i * 0.7, i * 0.7 + 0.3)); if (a <= 0) return; g.save(); g.translate((1 - a) * 500, 0); comment(g, 24, 200 + i * 150, w - 48, ['@lily', '@nat', '@grace', '@em', '@kay'][i], q, a, ['#ff8ab0', '#7ab0e0', '#c84aa0', '#ffc61a', '#5ad08a'][i]); g.restore(); }); },
  { anchors: { GIRL: { at: [E.W * 0.2, E.H * 0.3], side: 1 }, GIRL2: { at: [E.W * 0.8, E.H * 0.4], side: -1 }, GIRL3: { at: [E.W * 0.22, E.H * 0.7], side: 1 } } });
// s087 — no to all of them
fc('s087', 'hroom', 'BUG2', 'deadpan', { setOpt: { mirror: 'class' }, x: 0, look: [0, 0], over: (g, t) => { for (let i = 0; i < 4; i++) stamp(g, t, 'NO', { at: 0.2 + i * 0.6, size: 130, color: '#e0302a', x: [E.W * 0.18, E.W * 0.82, E.W * 0.2, E.W * 0.8][i], y: [E.H * 0.25, E.H * 0.3, E.H * 0.72, E.H * 0.75][i], rot: [-0.2, 0.15, 0.1, -0.12][i] }); } });
// s088 — six million followers; the answer is always no
data('s088', 'ASK BUG · SUMMER', (g, t, info, k) => { const v = 6e6 * ease.out(prog(t, 0.2, 2.4)); bugLogo(g, -420, -60, 80); chunky(g, [[commas(v), 130, APP]], 120, -10); text(g, 'FOLLOWERS', 120, 60, { size: 46, color: INK, font: FONTS.title });
  stamp(g, t, 'ANSWER: NO', { at: tk('always', info) || 3.6, size: 110, color: '#e0302a', x: 0, y: 220, rot: -0.06 }); }, { glow: '#ffc61a' });
// s089 — a comment from Caleb under every video
phone('s089', (g, t, info, k, { w }) => { appBar(g, w); const vids = ['#1 tyler', '#14 crushes', '#27 the dance', '#40 texting', '#55 summer']; vids.forEach((v, i) => { const y = 200 + i * 220 - t * 90; if (y > 1180 || y < 60) return; box(g, 24, y, 180, 180, '#f2a8c8', 16, 4); toonFace(g, 114, y + 110, 60, { outfit: OUTFIT.BUG2, expr: 'deadpan' }); comment(g, 220, y + 30, w - 250, '@caleb_r', 'reminds me of my best friend', 1, '#3aa060'); }); });
// s090 — "this kid reminds me of my best friend"
phone('s090', (g, t, info, k, { w }) => { appBar(g, w, 'COMMENTS'); g.save(); g.translate(w / 2, 520); const z = 1 + 0.25 * ease.inOut(k); g.scale(z, z); ink(g, () => rr(g, -290, -150, 580, 300, 30), '#ffffff', 6); circle(g, -200, -70, 52, '#3aa060'); toonFace(g, -200, -60, 46, { outfit: OUTFIT.CALEB, expr: 'smile' });
  text(g, '@caleb_r', -120, -90, { size: 34, color: '#3aa060', font: FONTS.ui, weight: 900, align: 'left' }); hand(g, 'this kid reminds me', -250, 10, { size: 46, color: INK, seed: 3 }); hand(g, 'of my best friend', -250, 70, { size: 46, color: INK, seed: 4 }); text(g, '♥ 1', 230, 110, { size: 30, color: '#e0302a', font: FONTS.ui, weight: 900 }); g.restore(); });
// ---- the morning show ----
const studioCast = (hE = 'happy', bE = 'smug', o = {}) => [{ c: 'HAILEY', x: -120, y: sitY('HAILEY', 190), f: 1, pose: o.hP || 'sit', e: hE, look: o.hl }, { c: 'BUG2', x: 140, y: sitY('BUG2', 190), f: o.bf ?? 1, pose: o.bP || 'sit', e: bE, look: o.bl }];
const host = (o = {}) => ({ c: 'HOST', x: 760, y: sitY('HOST', 120), f: -1, pose: 'sit', e: 'joy', prop: { type: 'paper' }, ...o });
const hostChair = { type: 'fn', behind: true, d: 1, draw: (g, GY) => { const X = E.W / 2 + 760; ink(g, () => rr(g, X - 120, GY - 300, 240, 200, 40), '#ffc61a', 6); ink(g, () => rr(g, X - 140, GY - 130, 280, 60, 20), '#ffc61a', 6); seg(g, [[X, GY - 70], [X, GY]], 12, INK); } };
// s091 — a morning show in New York
st('s091', 'studio', {}, [...studioCast('happy', 'flat'), host()], { props: [hostChair], cam: { z: [1.05, 1.12], x: [100, 160], y: [40, 40] }, over: (g, t) => stamp(g, t, 'JULY', { at: 0.3, size: 90, color: '#fff', x: 170, y: 120, rot: -0.06 }) });
// s092 — the host asks what you remember
st('s092', 'studio', {}, [...studioCast('happy', 'flat', { bl: [1, 0] }), host({ pose: Q.sitLean, x: 560 })], { props: [], cam: { z: [1.4, 1.45], x: [260, 280], y: [20, 20] } });
// s093 — childhood amnesia
data('s093', 'CHILDHOOD AMNESIA', (g, t, info, k, { pw }) => { const x0 = -pw / 2 + 120, x1 = pw / 2 - 120; seg(g, [[x0, 40], [x1, 40]], 10, INK); for (let a = 0; a <= 10; a++) { const x = lerp(x0, x1, a / 10); seg(g, [[x, 20], [x, 60]], 6, INK); text(g, String(a), x, 100, { size: 36, color: INK, font: FONTS.title }); }
  const p = ease.out(prog(t, 0.4, 1.4)); g.fillStyle = alpha('#3a3a4a', 0.85); g.fillRect(x0, -150, (lerp(x0, x1, 0.3) - x0) * p, 160); text(g, '???', lerp(x0, x1, 0.15), -70, { size: 70, color: '#fff', font: FONTS.title, alpha: p });
  g.fillStyle = alpha('#5ad08a', 0.7); g.fillRect(lerp(x0, x1, 0.3), -150, (x1 - lerp(x0, x1, 0.3)) * ease.out(prog(t, 1.2, 2.4)), 160); text(g, 'memories start', lerp(x0, x1, 0.65), -70, { size: 50, color: INK, font: FONTS.title, alpha: clamp((t - 1.6) / 0.3) });
  text(g, 'Most adults remember almost nothing before about age 3.', 0, 200, { size: 36, color: '#4a4a5a', font: FONTS.ui, weight: 900 }); text(g, 'AGE', x1 + 60, 100, { size: 28, color: INK, font: FONTS.ui, weight: 900 }); }, { h: 700 });
// s094 — she snores like a leaf blower, live
st('s094', 'studio', {}, [...studioCast([[0, 'happy'], [1.4, 'shocked']], 'deadpan', { bl: [0, 0], hl: [1, 0] })], { cam: { z: [1.55, 1.6], x: [20, 20], y: [20, 20] },
  over: (g, t) => { g.save(); g.fillStyle = '#e0302a'; g.fillRect(0, E.H - 150, E.W, 80); g.fillStyle = '#fff'; g.fillRect(0, E.H - 70, E.W, 40); text(g, 'BREAKING: TODDLER SAYS SISTER "SNORES LIKE A LEAF BLOWER"', E.W / 2 - (t * 140 % 400), E.H - 108, { size: 40, color: '#fff', font: FONTS.title }); g.restore(); } });
// s095 — a pillow over her face on live TV
st('s095', 'studio', {}, [...studioCast('shy', 'smug', { hP: Q.sitFaceHands })], { cam: { z: [1.55, 1.6], x: [20, 20], y: [20, 20] },
  world: (g, t, info, { list }) => { const h = list[0]; const x = h.o.x + 30, y = h.o.y - 380; ink(g, () => rr(g, x - 100, y - 70, 200, 140, 40), '#ff8a5a', 6); },
  over: (g, t) => { if ((t % 1) < 0.7) { ink(g, () => rr(g, E.W - 260, 60, 180, 80, 14), '#e02a2a', 4); text(g, 'LIVE', E.W - 170, 102, { size: 50, color: '#fff', font: FONTS.title }); } } });
// s096 — "Bug, do you have a girlfriend?"
st('s096', 'studio', {}, [...studioCast('happy', 'flat', { bl: [1, 0] }), host({ pose: Q.sitLean, x: 520, e: 'smirk' })], { cam: { z: [1.5, 1.55], x: [220, 240], y: [20, 20] } });
// s097 — you point at Hailey
st('s097', 'studio', {}, [...studioCast([[0, 'happy'], [0.6, 'shy']], 'smug', { bP: Q.sitPoint, bf: -1 })], { cam: { z: [1.7, 1.75], x: [20, 20], y: [10, 10] } });
// s098 — the whole studio goes aww
st('s098', 'studio', {}, [...studioCast('shy', 'smug'), host({ pose: Q.sitFaceHands, e: 'love' })], { cam: { z: [1.0, 1.05], x: [100, 120], y: [40, 40] }, fx: [['hearts', 'HOST'], ['hearts', 'HAILEY']],
  over: (g, t) => { for (let i = 0; i < 26; i++) { circle(g, i * 80 + 20, E.H - 40 + Math.sin(t * 3 + i) * 4, 40, '#101018'); } chunky(g, [['AWWWW!', 130, '#ff8ab0']], E.W / 2, E.H * 0.25, { alpha: clamp(t / 0.3) }); for (let i = 0; i < 10; i++) { const ph = (t * 0.5 + i / 10) % 1; heart(g, (i * 197) % E.W, E.H - ph * 600, 26, alpha('#ff6a9a', Math.sin(ph * Math.PI))); } } });
// s099 — Hailey kisses you on the cheek
st('s099', 'studio', {}, [{ c: 'HAILEY', x: -40, y: sitY('HAILEY', 190), f: 1, pose: Q.sitLean, e: 'love' }, { c: 'BUG2', x: 120, y: sitY('BUG2', 190), f: -1, pose: 'sit', e: [[0, 'surprised'], [0.8, 'shy']], look: [1, 0] }],
  { cam: { z: [1.8, 1.85], x: [20, 20], y: [10, 10] }, fx: [['hearts', 'BUG2', { from: 0.5 }]], over: (g, t) => stamp(g, t, 'MWAH', { at: 0.3, size: 90, color: '#ff8ab0', x: E.W * 0.65, y: E.H * 0.2 }) });
// s100 — live, four million viewers
ins('s100', 'studio', {}, (g, t, info, k) => { ink(g, () => rr(g, -620, -380, 1240, 760, 20), '#16161e', 10); g.save(); g.beginPath(); g.rect(-590, -350, 1180, 700); g.clip(); g.fillStyle = '#4a9ae0'; g.fillRect(-590, -350, 1180, 700); g.fillStyle = '#ff8a5a'; g.fillRect(-590, 150, 1180, 200);
  toonFace(g, -150, 30, 150, { outfit: OUTFIT.HAILEY, expr: 'love' }); toonFace(g, 150, 70, 120, { outfit: OUTFIT.BUG2, expr: 'shy' }); g.restore();
  ink(g, () => rr(g, -580, -340, 170, 74, 12), '#e02a2a', 4); text(g, 'LIVE', -495, -301, { size: 48, color: '#fff', font: FONTS.title });
  const v = 4e6 * ease.out(prog(t, 0.2, 2.2)); ink(g, () => rr(g, -100, 260, 680, 90, 14), alpha('#000', 0.7), 0); text(g, '👁 ' + commas(v) + ' VIEWERS', 240, 306, { size: 48, color: '#fff', font: FONTS.title }); }, { push: 0.1, z: 0.8 });
// s101 — the biggest pop star in America
const DM = '#a84ae0';
phone('s101', (g, t, info, k, { w }) => { g.fillStyle = '#1a0a2a'; g.fillRect(0, 0, w, 1200); appBar(g, w, 'MESSAGES', APP); const a = ease.outBack(prog(t, 0.3, 0.8)); g.save(); g.translate(w / 2, 420); g.scale(a, a); glow(g, 0, 0, 320, DM, 0.5);
  ink(g, () => rr(g, -280, -160, 560, 320, 40), DM, 6); circle(g, -170, -40, 70, '#ffd0f0'); toonFace(g, -170, -30, 60, { outfit: { ...OUTFIT.GIRL, hair: 'long', hairColor: '#f2e8f8', lashes: true }, expr: 'smile' });
  text(g, 'STARLA ✔', -70, -70, { size: 46, color: '#fff', font: FONTS.title, align: 'left' }); text(g, 'verified · 92M', -70, -20, { size: 28, color: '#f2d8ff', font: FONTS.ui, weight: 900, align: 'left' }); text(g, 'sent you a question', 0, 90, { size: 36, color: '#fff', font: FONTS.ui, weight: 900 }); g.restore();
  const R = rng(4); for (let i = 0; i < 30; i++) FX.sparkle(g, R() * w, 160 + R() * 600, 10 + R() * 14, '#ffd8ff', 0.4 + 0.5 * Math.sin(t * 5 + i)); }, { buzz: true, set: 'hroom' });
// s102 — should she get back with her ex?
phone('s102', (g, t, info, k, { w }) => { g.fillStyle = '#1a0a2a'; g.fillRect(0, 0, w, 1200); appBar(g, w, 'STARLA ✔', DM); const a = ease.out(prog(t, 0.2, 0.5)); g.save(); g.globalAlpha *= a; ink(g, () => rr(g, 40, 300, w - 140, 220, 40), DM, 5); text(g, 'should I get back', 80, 370, { size: 48, color: '#fff', font: FONTS.title, align: 'left' }); text(g, 'with my ex? 🥺', 80, 440, { size: 48, color: '#fff', font: FONTS.title, align: 'left' }); g.restore();
  if (t > 1.2) { const d = Math.floor(t * 3) % 4; text(g, 'Bug is typing' + '.'.repeat(d), 60, 600, { size: 32, color: '#c8a8e8', font: FONTS.ui, weight: 900, align: 'left' }); } });
// s103 — you say no
fc('s103', 'hroom', 'BUG2', 'flat', { setOpt: { mirror: 'class' }, x: -60, over: (g, t) => stamp(g, t, 'NO.', { at: 0.4, size: 180, color: '#e0302a', x: E.W * 0.72, y: E.H * 0.4, rot: 0.1 }) });
// s104 — she doesn't
phone('s104', (g, t, info, k, { w }) => { appBar(g, w, 'NEWS', '#e0302a'); text(g, 'BREAKING', 40, 240, { size: 36, color: '#e0302a', font: FONTS.title, align: 'left' }); chunky(g, [['POP STAR', 96, INK], ['STAYS', 96, INK], ['SINGLE', 96, '#e0302a']], 40, 380, { align: 'left' }); text(g, '"Bug said no." — Starla', 40, 720, { size: 36, color: '#5a5a6a', font: FONTS.ui, weight: 900, align: 'left' }); });
// s105 — her next song has your name in the chorus
card('s105', (g, t, info, k) => { const cx = E.W * 0.36, cy = E.H * 0.52; g.save(); g.translate(cx, cy); g.rotate(t * 2.5); circle(g, 0, 0, 360, '#101018'); for (let r = 120; r < 350; r += 22) { g.strokeStyle = alpha('#fff', 0.08); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } circle(g, 0, 0, 110, DM); text(g, 'STARLA', 0, -20, { size: 34, color: '#fff', font: FONTS.title }); text(g, '♪', 0, 30, { size: 40, color: '#fff', font: FONTS.ui }); circle(g, 0, 0, 12, '#101018'); g.restore();
  const lines = ['bug said no,', 'no, no ♪']; lines.forEach((l, i) => chunky(g, [[l, 110, i ? '#ffd8ff' : '#fff']], E.W * 0.72, E.H * 0.42 + i * 130, { alpha: clamp((t - 0.4 - i * 0.6) / 0.3), rot: -0.04 })); for (let i = 0; i < 5; i++) { const ph = (t * 0.6 + i / 5) % 1; text(g, '♪', E.W * 0.58 + i * 80, E.H * 0.8 - ph * 300, { size: 60, color: alpha('#ffd8ff', Math.sin(ph * Math.PI)), font: FONTS.ui }); } }, { bg: ['#1a0a2a', '#2a1040', '#3a1458'], glow: DM });
// s106 — BUG JUICE
ins('s106', 'grocery', { juice: true }, (g, t, info, k) => { const a = ease.outBack(prog(t, 0.1, 0.6)); g.scale(a, a); g.rotate(-0.05); juiceBox(g, 0, 380, 4.6, true); stamp(g, t, 'GRAPE!', { at: 0.9, size: 80, color: '#ffd84a', x: 330, y: -280, rot: 0.15 }); }, { push: 0.06, z: 0.95 });
// s107 — in every grocery store in America
st('s107', 'grocery', { juice: true, sign: 'BUG JUICE · NOW IN EVERY STORE' }, [{ c: 'MOM', x: -300, f: 1, walk: [-700, -120, 0, 3], e: 'smug' }, { c: 'GIRL', x: 400, f: -1, pose: 'reach', e: 'joy', prop: { type: 'juice' } }],
  { cam: { z: [1.05, 1.15], x: [-80, 80], y: [20, 20] } });
// s108 — Mom quits her second job
st('s108', 'kitchen', {}, [{ c: 'MOM', x: 0, f: 1, pose: [[0, 'stand'], [0.4, 'throw']], e: [[0, 'happy'], [0.5, 'joy']] }], { cam: { z: [1.55, 1.6], x: [0, 0], y: [0, 0] },
  world: (g, t, info, { GY }) => { const k = clamp((t - 0.5) / 1.2); const x = E.W / 2 + 20 + k * 600, y = GY - 420 - Math.sin(k * Math.PI) * 300 + k * 200; g.save(); g.translate(x, y); g.rotate(k * 7); ink(g, () => rr(g, -90, -40, 180, 80, 10), '#ffffff', 5); g.fillStyle = '#e0302a'; g.fillRect(-86, -36, 172, 26); text(g, "DOT'S DINER", 0, -22, { size: 20, color: '#fff', font: FONTS.title }); text(g, 'MOM', 0, 16, { size: 30, color: INK, font: FONTS.title }); g.restore(); } });
// s109 — college paid for. Twice.
data('s109', 'HAILEY · COLLEGE FUND', (g, t, info, k) => { const jar = (x, fill) => { ink(g, () => rr(g, x - 160, -200, 320, 380, 40), alpha('#d8f0ff', 0.6), 6); box(g, x - 120, -240, 240, 50, '#c8a070', 8, 5); g.save(); g.beginPath(); rr(g, x - 154, -194, 308, 368, 36); g.clip(); g.fillStyle = '#5ad08a'; g.fillRect(x - 160, 180 - 380 * fill, 320, 380 * fill); for (let i = 0; i < 14; i++) text(g, '$', x - 120 + (i % 4) * 80, 150 - Math.floor(i / 4) * 80 - (1 - fill) * 300, { size: 46, color: '#2a8a4a', font: FONTS.title }); g.restore(); text(g, fill >= 1 ? 'FULL' : '', x, 260, { size: 44, color: '#2a8a4a', font: FONTS.title }); };
  jar(-260, ease.out(prog(t, 0.2, 1.3))); jar(260, ease.out(prog(t, 1.2, 2.3))); stamp(g, t, 'TWICE.', { at: tk('Twice', info) || 2.3, size: 120, color: '#e0302a', x: 0, y: 330, rot: -0.06 }); }, { h: 860 });
