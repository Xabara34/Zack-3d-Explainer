// ACT 9–10 · THE WEDDING, THE RECEPTION, AFTER (s251–s338)
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, data, phone, appBar, Q, sitY, OUTFIT, POSES, ink, box, chunky, stamp, hand, note, mitt, arm, grade, YEL, INK, PAPER, toonFace, heart, classPhoto, slurp } from '../lib/q.js';
import { table, headstone, tv } from '../sets/sets2.js';
import { HS, bike, hallDoor, pew, suitPocket, N } from './06_handshake.js';

const HB = 'HAILEY_BRIDE', CS = 'CALEB_SUIT', PA = 'PASTOR', CA = 'CALEB_HS', HH = 'HAILEY_HS', NO = 'NOAH';
const pastorPose = { ...POSES.stand, eF: [16, -140], hF: [30, -150], eB: [10, -140], hB: [24, -150] };
// the altar: pastor centre-back, Hailey left, Caleb right, Noah best-man far right
const altar = (o = {}) => [
  { c: PA, x: 0, f: 1, pose: pastorPose, e: 'smile', d: 0.96, prop: { type: 'paper', color: '#3a2a20' }, ...(o.PA || {}) },
  { c: HB, x: -280, f: 1, pose: 'stand', e: 'smile', look: [1, 0], ...(o.HB || {}) },
  { c: CS, x: 230, f: -1, pose: 'stand', e: 'smile', look: [-1, 0], ...(o.CS || {}) },
  { c: N, x: 560, f: -1, pose: 'stand', e: 'flat', look: [-1, 0], ...(o.N || {}) },
];
const CH = (o = {}) => ({ crowd: true, crowdE: 'smile', ...o });
const camA = { z: [1.15, 1.2], x: [100, 110], y: [20, 20] };
const pocketHand = (g, t) => { mitt(g, 0, 40, 150); };

// s251 — she looks at Caleb
st('s251', 'church', CH(), altar({ HB: { e: 'love' }, CS: { e: 'tearful' } }), { cam: { z: [1.45, 1.5], x: [-80, -80], y: [-180, -180] } });
// s252 — then at you; the wink
fc('s252', 'church', HB, [[0, 'smile'], [1.2, 'smirk']], { setOpt: CH(), x: -160, look: [[0, [0.2, 0]], [0.9, [1, 0]]],
  over: (g, t) => { if (t > 1.3) { const a = clamp((t - 1.3) / 0.2) * clamp((2.2 - t) / 0.2); FX.sparkle(g, E.W * 0.62, E.H * 0.36, 60, '#fff', a); } } });
// s253 — Caleb's vows; the paper shakes
st('s253', 'church', CH(), altar({ CS: { pose: { ...POSES.stand, eF: [24, -150], hF: [40, -168], eB: [18, -150], hB: [34, -166] }, e: 'tearful', prop: { type: 'paper' }, shake: true }, HB: { e: 'tearful' } }),
  { cam: { z: [1.55, 1.6], x: [60, 60], y: [-170, -170] }, over: (g, t) => { g.save(); g.globalAlpha = clamp(t / 0.4); chunky(g, [['"It started at a grave', 46, '#fff'], ['with a Slurpee..."', 46, '#bfe4ff']], E.W * 0.28, E.H * 0.16); g.restore(); } });
// s254 — wide: half the church crying
st('s254', 'church', CH({ crowdE: 'cry' }), altar({ CS: { e: 'tearful' } }), { cam: { z: [1.0, 1.05], x: [0, 0], y: [-120, -120] },
  over: (g, t) => { const R = rng(4); for (let i = 0; i < 12; i++) { const x = R() * E.W, y = E.H * 0.55 + R() * E.H * 0.3; if (t > R() * 1.5) ink(g, () => { g.beginPath(); g.arc(x, y - (t * 20) % 40, 16, 0, 7); }, '#ffffff', 3); } } });
// s255 — the pastor looks out
st('s255', 'church', CH(), [{ c: PA, x: 0, f: 1, pose: pastorPose, e: 'neutral', look: [0, 0.2], prop: { type: 'paper', color: '#3a2a20' } }], { cam: { z: [1.6, 1.65], x: [0, 0], y: [-160, -160] } });
// s256 — "speak now or forever hold your peace"
st('s256', 'church', CH({ crowdE: 'neutral' }), altar({ PA: { e: 'neutral', look: [0, 0.1], d: 1 }, HB: { look: [1, 0.1] }, CS: { look: [-1, 0.1] } }), { cam: { z: [1.35, 1.4], x: [0, 0], y: [-160, -160] } });
// s257 — data: the line is 400+ years old
data('s257', 'SPEAK NOW OR FOREVER HOLD YOUR PEACE', (g, t, info, k, { pw }) => {
  g.save(); g.translate(-380, 20); g.rotate(-0.05); ink(g, () => rr(g, -220, -260, 440, 520, 20), '#6a2a2a', 8); ink(g, () => rr(g, -190, -230, 380, 460, 12), '#8a3a3a', 4); text(g, 'BOOK OF', 0, -100, { size: 44, color: '#f2c21a', font: FONTS.title }); text(g, 'COMMON', 0, -40, { size: 44, color: '#f2c21a', font: FONTS.title }); text(g, 'PRAYER', 0, 20, { size: 44, color: '#f2c21a', font: FONTS.title }); poly(g, [[0, 80], [24, 130], [0, 180], [-24, 130]], '#f2c21a'); g.restore();
  const p = ease.out(prog(t, 0.4, 2.2)); const x0 = -40, x1 = pw / 2 - 120; seg(g, [[x0, 60], [lerp(x0, x1, p), 60]], 12, INK);
  ink(g, () => { g.beginPath(); g.arc(x0, 60, 26, 0, 7); }, '#e0302a', 5); text(g, '1549', x0, -10, { size: 64, color: INK, font: FONTS.title });
  if (p > 0.98) { ink(g, () => { g.beginPath(); g.arc(x1, 60, 26, 0, 7); }, YEL, 5); text(g, 'TODAY', x1, -10, { size: 56, color: INK, font: FONTS.title }); }
  const yrs = Math.round(477 * p); text(g, `${yrs} YEARS`, (x0 + x1) / 2, 170, { size: 84, color: '#e0302a', font: FONTS.title });
}, { w: 1500, h: 820 });
// s258 — silence; dust in the light
st('s258', 'church', CH({ crowdE: 'neutral', hush: 1 }), altar({ PA: { e: 'neutral' }, HB: { e: 'neutral' }, CS: { e: 'nervous' } }), { cam: { z: [1.05, 1.08], x: [0, 0], y: [-100, -100] },
  over: (g, t) => { g.fillStyle = alpha('#000', 0.15); g.fillRect(0, 0, E.W, E.H); text(g, '. . .', E.W / 2, E.H * 0.12, { size: 80, color: alpha('#fff', 0.7), font: FONTS.title }); } });
// s259 — a phone buzzing on a pew; nobody moves
ins('s259', 'church', CH(), (g, t) => { ink(g, () => rr(g, -900, 60, 1800, 160, 20), '#8a5a3a', 8); ink(g, () => rr(g, -900, 200, 1800, 70, 14), '#7a4a2a', 6);
  const b = Math.sin(t * 70) * 8 * (Math.floor(t * 1.5) % 2 ? 1 : 0); g.save(); g.translate(b, 0); g.rotate(-0.12); ink(g, () => rr(g, -130, -40, 260, 130, 20), '#16161e', 6); g.fillStyle = '#9fd8ff'; g.fillRect(-110, -26, 220, 102); text(g, 'MOM CALLING', 0, 26, { size: 26, color: INK, font: FONTS.ui, weight: 900 }); g.restore();
  if (b) for (const d of [-1, 1]) { g.strokeStyle = alpha('#fff', 0.7); g.lineWidth = 5; g.beginPath(); g.arc(d * 190, 20, 30, d > 0 ? -0.8 : Math.PI - 0.8, d > 0 ? 0.8 : Math.PI + 0.8); g.stroke(); }
  text(g, 'BZZZ', 0, -200, { size: 80, color: alpha('#fff', b ? 1 : 0.3), font: FONTS.title }); }, { push: 0.06, z: 0.9, y: 60 });
// s260 — you step forward
st('s260', 'church', CH({ crowdE: 'neutral' }), altar({ N: { walk: [600, 470, 0.1, 0.7], e: 'determined', look: [-1, 0] } }), { cam: { z: [1.5, 1.6], x: [300, 330], y: [-170, -170] } });
// s261 — two hundred people gasp
st('s261', 'church', CH({ crowdE: 'shocked', view: 'aisle' }), [], { cam: { z: [1.0, 1.08], x: [0, 0], y: [0, 0], shake: [0.2, 6] }, over: (g, t) => stamp(g, t, 'GASP!', { at: 0.15, size: 140, color: '#fff', x: E.W / 2, y: E.H * 0.25, rot: -0.04 }) });
// s262 — Mom grabs Dad's arm
st('s262', 'church', { pews: false }, [{ c: 'MOM', x: -100, y: sitY('MOM', 150), f: 1, pose: { ...POSES.sit, eF: [40, -140], hF: [80, -130], eB: [34, -136], hB: [74, -128] }, e: 'shocked' }, { c: 'DAD', x: 200, y: sitY('DAD', 150), f: -1, pose: 'sit', e: 'shocked', look: [-1, -0.1] }], { props: [pew(0, 1300)], cam: { z: [1.5, 1.55], x: [0, 0], y: [40, 40] } });
// s263 — first mom grips the pew in front of her
st('s263', 'church', { pews: false }, [{ c: 'FIRSTMOM', x: 0, y: sitY('FIRSTMOM', 150), f: 1, pose: { ...POSES.sit, eF: [44, -110], hF: [90, -96], eB: [38, -108], hB: [84, -94] }, e: 'scared', look: [1, -0.2] }], { props: [pew(0, 1300), pew(60, 1400, 1.08)], cam: { z: [1.6, 1.65], x: [0, 0], y: [40, 40] } });
// s264 / s265 — Hailey's smile gone; Caleb doesn't move
fc('s264', 'church', HB, [[0, 'smile'], [0.4, 'worried']], { setOpt: CH(), x: -140, look: [1, 0] });
fc('s265', 'church', CS, 'shocked', { setOpt: CH(), x: 140, look: [1, 0] });
// s266 — your hand in your pocket, on the note
ins('s266', 'church', CH(), suitPocket((g, t) => { note(g, 0, -60, 240, -0.2, { crease: 1, worn: true, reveal: 0, yes: 0, no: 0 }); const p = ease.out(prog(t, 0.2, 1.2)); mitt(g, 40, lerp(300, 60, p), 150); }), { push: 0.08, z: 0.9 });
// s267 — you could say it. right here.
fc('s267', 'church', N, [[0, 'nervous'], [1.6, 'determined']], { setOpt: CH(), x: 120, look: [-1, 0], over: (g, t) => { const a = 0.35 + 0.15 * Math.sin(t * 7); glow(g, E.W / 2, E.H / 2, 700, '#ff4a4a', a * 0.5); } });
// s268 — you hold your hand out to Caleb
st('s268', 'church', CH({ crowdE: 'neutral' }), altar({ N: { x: 470, pose: [[0, 'stand'], [1.6, Q.handOut]], e: 'determined' }, CS: { e: 'shocked' }, HB: { e: 'worried' } }), { cam: { z: [1.55, 1.65], x: [260, 280], y: [-170, -170] } });
// s269 — he looks at it for a long time
fc('s269', 'church', CS, [[0, 'shocked'], [1.6, 'tearful']], { setOpt: CH(), x: 140, look: [-0.5, 0.5], push: 0.12 });
// s270 — then he takes it
ins('s270', 'church', CH(), (g, t) => { const p = ease.inOut(prog(t, 0.1, 1.2)); arm(g, -1100, 300, lerp(-600, -90, p), 20, '#1f2a48', 130); arm(g, 1100, 260, lerp(600, 90, p), 0, '#5a5a66', 150); mitt(g, lerp(-600, -60, p), 20, 90); mitt(g, lerp(600, 60, p), 0, 110); if (p > 0.98) glow(g, 0, 10, 300, '#fff4c0', 0.5); }, { push: 0.06, z: 0.9 });
// s271 / s272 — the handshake, all 14 moves, in front of 200 people
const hsCast = (eC = 'tearful', eN = 'determined', o = {}) => altar({ CS: { x: 150, pose: HS.map((p, i) => [i * 0.55, p]), e: eC, look: [-1, 0] }, N: { x: 430, pose: HS.map((p, i) => [i * 0.55, p]), e: eN, look: [-1, 0], f: -1 }, HB: { e: o.hb || 'confused' } }).map(c => c.c === N ? { ...c, f: -1 } : c.c === CS ? { ...c, f: 1 } : c);
const moveCount = (n0, max = 14) => (g, t) => { const n = Math.min(max, n0 + Math.floor(t / 0.3)); g.save(); g.translate(E.W - 230, 150); ink(g, () => rr(g, -170, -70, 340, 140, 16), '#fff8ea', 6); text(g, `MOVE ${n}/${max}`, 0, 4, { size: 52, color: INK, font: FONTS.title }); g.restore(); };
st('s271', 'church', CH({ crowdE: 'confused' }), hsCast(), { cam: { z: [1.6, 1.65], x: [260, 260], y: [-170, -170] }, over: moveCount(1) });
st('s272', 'church', CH({ crowdE: 'awe', view: 'aisle' }), hsCast('tearful', 'determined'), { cam: { z: [1.0, 1.06], x: [180, 180], y: [-100, -100] }, over: moveCount(4) });
// s273–s275 — elbow, wiggle, fake sneeze
const moveShot = (id, pose, label, e = 'determined') => st(id, 'church', CH(), altar({ CS: { x: 150, f: 1, pose, e: 'laugh' }, N: { x: 430, f: -1, pose, e } }), { cam: { z: [1.85, 1.9], x: [290, 290], y: [-150, -150] }, over: (g, t) => stamp(g, t, label, { at: 0.05, size: 110, color: YEL, x: E.W * 0.3, y: E.H * 0.2, rot: -0.06 }) });
moveShot('s273', HS[1], 'THE ELBOW');
moveShot('s274', HS[3], 'WIGGLE FINGERS');
moveShot('s275', HS[4], 'ACHOO!', 'smirk');
// s276 — the whole church cracks up
st('s276', 'church', CH({ crowdE: 'laugh' }), altar({ PA: { e: 'laugh' }, HB: { e: 'laugh' }, CS: { e: 'tearful', x: 150, f: 1 }, N: { x: 430, e: 'smile' } }), { cam: { z: [1.0, 1.05], x: [100, 100], y: [-100, -100] },
  fx: [['laugh', PA, { n: 4 }], ['laugh', HB, { n: 4 }]], over: (g, t) => { const R = rng(9); for (let i = 0; i < 10; i++) { const ph = (t * 0.8 + R()) % 1; text(g, i % 2 ? 'HA!' : 'HAHA', R() * E.W, E.H * 0.7 - ph * 300, { size: 50, color: alpha('#fff', Math.sin(ph * Math.PI)), font: FONTS.title }); } } });
// s277 — the laughter blurs; two faces stay sharp
ins('s277', 'church', CH({ crowdE: 'laugh' }), (g, t) => { toonFace(g, -380, 0, 260, { outfit: OUTFIT.CALEB_SUIT, expr: 'cry', look: [1, 0] }); toonFace(g, 420, 40, 230, { outfit: OUTFIT.FIRSTMOM, expr: 'tearful', look: [-1, 0] }); }, { blur: 24, veilA: 0.5, push: 0.05, z: 0.9 });
// s278 — Caleb crying; the pastor hands him a tissue
st('s278', 'church', CH({ crowdE: 'smile' }), [{ c: PA, x: -60, f: 1, pose: Q.handOut, e: 'smile', look: [1, 0], prop: { type: 'tissue' } }, { c: CS, x: 230, f: -1, pose: Q.sitFaceHands ? { ...POSES.stand, eF: [30, -170], hF: [24, -200], eB: [24, -170], hB: [18, -200] } : 'stand', e: 'cry' }], { cam: { z: [1.6, 1.65], x: [80, 80], y: [-170, -170] }, fx: [['sweat', CS]] });
// s279 — third row: first mom, both hands over her mouth
st('s279', 'church', { pews: false }, [{ c: 'FIRSTMOM', x: 0, y: sitY('FIRSTMOM', 150), f: 1, pose: { ...POSES.sit, eF: [24, -150], hF: [12, -176], eB: [18, -148], hB: [6, -172] }, e: 'tearful', look: [1, -0.2] }, { c: 'GIRL', x: -460, y: sitY('GIRL', 150), f: 1, pose: 'sit', e: 'laugh', outfit: { ...OUTFIT.GIRL, age: 'adult' }, dim: true }, { c: 'BOY', x: 460, y: sitY('BOY', 150), f: -1, pose: 'sit', e: 'laugh', outfit: { ...OUTFIT.BOY, age: 'adult' }, dim: true }],
  { props: [pew(0, 1300)], cam: { z: [1.5, 1.6], x: [0, 0], y: [40, 40] }, over: (g) => { g.save(); g.translate(E.W * 0.78, 130); ink(g, () => rr(g, -180, -50, 360, 100, 14), '#fff8ea', 5); text(g, 'ROW 3', 0, 4, { size: 48, color: INK, font: FONTS.title }); g.restore(); } });
// s280 — flash: two boys in her kitchen, the handshake a thousand times
st('s280', 'oldkitchen', {}, [{ c: 'CALEB', x: 170, f: -1, pose: HS.map((p, i) => [i * 0.45, p]), e: 'laugh' }, { c: NO, x: -170, f: 1, pose: HS.map((p, i) => [i * 0.45, p]), e: 'laugh' }, { c: 'FIRSTMOM', x: 700, f: -1, pose: 'stand', e: 'smile', look: [-1, 0], d: 0.97 }],
  { grade: 'ink', cam: { z: [1.35, 1.4], x: [80, 80], y: [30, 30] }, over: (g, t) => { const n = Math.min(1000, Math.round(1000 * ease.in(prog(t, 0.3, 3.8)))); text(g, `x${n}`, E.W - 200, 140, { size: 80, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); } });
// s281 — you give Caleb the rings
ins('s281', 'church', CH(), (g, t) => { const p = ease.inOut(prog(t, 0.1, 1.0)); arm(g, 1100, 300, lerp(500, 120, p), 40, '#1f2a48', 120); mitt(g, lerp(500, 100, p), 40, 90); arm(g, -1100, 260, -200, 60, '#5a5a66', 150); mitt(g, -170, 70, 110); ink(g, () => rr(g, lerp(450, 60, p) - 60, -60, 120, 90, 16), '#3a1a4a', 5); circle(g, lerp(450, 60, p), -66, 24, '#f2c21a'); FX.sparkle(g, lerp(450, 60, p) + 20, -90, 30, '#fff', 0.8); }, { push: 0.06, z: 0.9 });
// s282 — you step back; you hold your peace
st('s282', 'church', CH(), altar({ N: { walk: [470, 640, 0.3, 1.6], e: [[0, 'flat'], [2, 'smallSmile' in {} ? 'smile' : 'smile']] }, CS: { e: 'tearful' } }), { cam: { z: [1.25, 1.3], x: [120, 140], y: [-80, -80] },
  over: (g, t) => { if (t > 2) { g.save(); g.globalAlpha = clamp((t - 2) / 0.4); chunky(g, [['(you hold your peace)', 54, '#fff']], E.W / 2, E.H * 0.14); g.restore(); } } });
// s283 — they get married
st('s283', 'church', CH({ crowdE: 'joy' }), altar({ PA: { pose: 'cheer', e: 'joy' }, HB: { x: -160, e: 'joy' }, CS: { x: 140, e: 'joy' } }), { cam: { z: [1.35, 1.4], x: [0, 0], y: [-170, -170] }, over: (g, t) => stamp(g, t, 'I DO', { at: 0.1, size: 120, color: '#fff', x: E.W / 2, y: E.H * 0.18 }) });
// s284 — the kiss; petals; 200 people cheer
st('s284', 'church', CH({ crowdE: 'joy', petals: true }), altar({ PA: { pose: 'cheer', e: 'joy' }, HB: { x: -70, pose: Q.hug, e: 'love' }, CS: { x: 70, pose: Q.hug, e: 'love' }, N: { pose: Q.clap, e: 'smile' } }),
  { cam: { z: [1.3, 1.4], x: [40, 40], y: [-170, -170] }, fx: [['hearts', HB]], over: (g, t) => { const R = rng(11); for (let i = 0; i < 40; i++) { const x = (R() * E.W + t * 40 * (R() - 0.3)) % E.W, y = (R() * E.H + t * 160 * (0.6 + R())) % E.H; g.save(); g.translate(x, y); g.rotate(t * 2 + i); g.fillStyle = ['#ffb0c8', '#ffffff', '#ff8ab0'][i % 3]; g.beginPath(); g.ellipse(0, 0, 14, 8, 0, 0, 7); g.fill(); g.restore(); } } });
// s285 — you clap too
fc('s285', 'church', N, 'smile', { setOpt: CH({ crowdE: 'joy', petals: true }), x: 100, look: [-0.6, -0.1] });

// ---------------- RECEPTION ----------------
const RX = (o = {}) => ({ ...o });
// s286 — the memorial table by the door
st('s286', 'reception', { memorial: true, crowd: false }, [], { cam: { z: [1.25, 1.35], x: [0, 0], y: [-60, -60] }, over: (g, t) => { g.save(); g.globalAlpha = clamp(t / 0.5); chunky(g, [['IN LOVING MEMORY', 60, '#fff4c8']], E.W / 2, E.H * 0.14); g.restore(); } });
// s287 — Grandpa. Hailey's old dog.
ins('s287', 'reception', { memorial: true }, (g, t) => {
  const fr = (x, rot, fn) => { g.save(); g.translate(x, 0); g.rotate(rot); ink(g, () => rr(g, -230, -280, 460, 520, 14), '#c8a070', 8); g.fillStyle = '#e8d8b8'; g.fillRect(-200, -250, 400, 460); fn(); g.restore(); };
  fr(-300, -0.05, () => { toonFace(g, 0, -20, 150, { outfit: { age: 'adult', top: 'cardigan', color: '#7a8aa0', color2: '#f2efe6', hair: 'short', hairColor: '#e8e8ec', glasses: '#8a8a90' }, expr: 'smile' }); text(g, 'GRANDPA', 0, 170, { size: 40, color: INK, font: FONTS.title }); });
  if (t > 1.0) fr(300, 0.06, () => { ink(g, () => { g.beginPath(); g.ellipse(0, 0, 130, 110, 0, 0, 7); }, '#c8904a', 6); for (const d of [-1, 1]) ink(g, () => { g.beginPath(); g.ellipse(d * 110, -40, 36, 70, d * 0.3, 0, 7); }, '#8a5a2a', 5); circle(g, -40, -20, 14, INK); circle(g, 40, -20, 14, INK); circle(g, 0, 30, 20, INK); text(g, 'BISCUIT', 0, 170, { size: 40, color: INK, font: FONTS.title }); });
}, { push: 0.06, z: 0.9 });
// s288 — and the sixth-grade class picture, you blinking in the back row
ins('s288', 'reception', { memorial: true }, (g, t) => { ink(g, () => rr(g, -560, -420, 1120, 820, 20), '#c8a070', 10); classPhoto(g, 0, 0, 1000, t, { hi: ease.out(prog(t, 1.2, 2.6)) }); }, { push: 0.1, z: 0.9 });
// s289 / s290 — Caleb's toast
st('s289', 'reception', {}, [{ c: CS, x: 0, f: 1, pose: { ...POSES.stand, eF: [24, -150], hF: [36, -170] }, e: 'tearful', prop: { type: 'glass', color: '#f2e6a0' } }, { c: HB, x: -300, f: 1, pose: 'stand', e: 'smile', look: [1, -0.1], d: 0.97 }], { cam: { z: [1.5, 1.55], x: [0, 0], y: [-170, -170] } });
st('s290', 'reception', {}, [{ c: CS, x: 0, f: 1, pose: [[0, { ...POSES.stand, eF: [24, -150], hF: [36, -170] }], [1.2, Q.toast]], e: 'tearful', prop: { type: 'glass', color: '#f2e6a0' }, look: [0, -0.3] }], { cam: { z: [1.65, 1.7], x: [0, 0], y: [-160, -160] },
  over: (g, t) => { if (t > 1.4) { g.save(); g.globalAlpha = clamp((t - 1.4) / 0.4); chunky(g, [['"to my best friend,', 48, '#fff'], ['who should have been here."', 48, '#fff4c8']], E.W * 0.3, E.H * 0.16); g.restore(); } } });
// s291 — two hundred people drink to Noah
st('s291', 'reception', {}, [{ c: CS, x: 0, f: 1, pose: Q.toast, e: 'tearful', prop: { type: 'glass', color: '#f2e6a0' } }], { cam: { z: [1.0, 1.05], x: [0, 0], y: [-100, -100] }, over: (g, t) => stamp(g, t, 'TO NOAH', { at: 0.3, size: 120, color: YEL, x: E.W / 2, y: E.H * 0.2 }) });
// s292 — you raise your apple juice
st('s292', 'reception', { crowd: false }, [{ c: N, x: 0, f: 1, pose: [[0, 'stand'], [0.8, Q.toast]], e: [[0, 'flat'], [1.4, 'smallSmile' in {} ? 'smile' : 'smile']], prop: { type: 'juice', color: '#f2c21a' } }], { cam: { z: [1.7, 1.75], x: [0, 0], y: [-160, -160] },
  over: (g, t) => { if (t > 1) text(g, 'APPLE JUICE', E.W * 0.68, E.H * 0.3, { size: 44, color: alpha('#fff4c8', clamp(t - 1)), font: FONTS.title, rot: 0.1 }); } });
// s293–s295 — first mom by the cake; fixes your tie; holds on too long
const tieFix = { ...POSES.stand, head: [12, -204], eF: [40, -160], hF: [66, -180], eB: [34, -156], hB: [60, -176] };
st('s293', 'reception', { crowd: false }, [{ c: 'FIRSTMOM', x: 240, f: -1, walk: [700, 240, 0, 1.8], pose: 'stand', e: 'tearful', look: [-1, 0.3] }, { c: N, x: -60, f: 1, pose: 'stand', e: 'surprised', look: [1, -0.3] }], { cam: { z: [1.45, 1.5], x: [-200, -180], y: [-170, -170] } });
st('s294', 'reception', { crowd: false }, [{ c: 'FIRSTMOM', x: 160, f: -1, pose: tieFix, e: 'smile', look: [-1, 0.6] }, { c: N, x: -60, f: 1, pose: 'stand', e: 'flat', look: [1, -0.5] }], { cam: { z: [1.75, 1.8], x: [-100, -100], y: [-150, -150] },
  over: (g, t) => stamp(g, t, 'PICTURE DAY', { at: 1.5, size: 60, color: '#fff', x: 230, y: 120, rot: -0.06 }) });
fc('s295', 'reception', 'FIRSTMOM', [[0, 'smile'], [1.5, 'sad']], { setOpt: { crowd: false }, x: 140, look: [-0.6, 0.6], push: 0.1 });
// s296–s298 — the dances: Caleb, Dad, you
const dance = (id, partner, px, pe, o = {}) => st(id, 'reception', {}, [{ c: HB, x: -80, f: 1, pose: Q.hug, e: 'love', bob: true }, { c: partner, x: px, f: -1, pose: Q.hug, e: pe, bob: true }], { cam: { z: [1.5, 1.55], x: [0, 30], y: [-170, -170] }, ...o });
dance('s296', CS, 80, 'love', { over: (g, t) => stamp(g, t, '1ST DANCE', { at: 0.1, size: 70, color: '#fff', x: 220, y: 120, rot: -0.06 }) });
dance('s297', 'DAD', 80, 'tearful', { over: (g, t) => stamp(g, t, '2ND DANCE', { at: 0.1, size: 70, color: '#fff', x: 220, y: 120, rot: -0.06 }) });
dance('s298', N, 60, 'shy', { over: (g, t) => stamp(g, t, '3RD DANCE', { at: 0.1, size: 70, color: YEL, x: 220, y: 120, rot: -0.06 }) });
// s299 — halfway through the song, you hand her the note
st('s299', 'reception', {}, [{ c: HB, x: -100, f: 1, pose: [[0, Q.hug], [1.4, Q.handOut]], e: [[0, 'smile'], [1.4, 'confused']], look: [1, 0.3] }, { c: N, x: 120, f: -1, pose: [[0, Q.hug], [0.8, Q.handOut]], e: 'determined', prop: { type: 'note' } }], { cam: { z: [1.7, 1.75], x: [0, 0], y: [-160, -160] } });
// s300 — she unfolds it
ins('s300', 'reception', {}, (g, t) => { const u = ease.out(prog(t, 0.2, 1.4)); g.save(); g.scale(lerp(0.3, 1, u), lerp(0.5, 1, u)); note(g, 0, 0, 1100, -0.03, { crease: 1, worn: true, reveal: clamp((t - 1.2) / 1.6), yes: clamp((t - 3.0) / 0.5), no: clamp((t - 3.8) / 0.5) }); g.restore(); mitt(g, -560, 300, 110); mitt(g, 560, 300, 110); }, { push: 0.05, z: 0.85 });
// s301 — she stops dancing
fc('s301', 'reception', HB, 'shocked', { x: -120, look: [0.2, 0.6] });
// s302 — she knows that handwriting
ins('s302', 'reception', {}, (g, t) => { note(g, 0, 0, 1300, -0.03, { crease: 1, worn: true }); const a = 0.35 + 0.25 * Math.sin(t * 5); glow(g, -60, -90, 560, '#ffd86a', a); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.6; hand(g, 'Hailey, do you like me?', -650 + 1300 * 0.14, -468 + 936 * 0.28, { size: 58 * 1300 / 620, seed: 4, color: '#ffd86a' }); g.restore(); }, { push: 0.14, z: 0.8 });
// s303 — flash: in science, a hundred papers passed up from the desk behind
st('s303', 'science', {}, [{ c: 'HAILEY', x: 120, y: -6, f: -1, pose: { ...POSES.sit, eB: [-30, -130], hB: [-70, -140] }, e: 'smile', look: [-1, 0.2] }, { c: NO, x: -220, y: -6, f: 1, pose: { ...POSES.sit, eF: [40, -140], hF: [90, -150] }, e: 'shy', look: [1, 0], prop: { type: 'note' } }],
  { grade: 'ink', props: [{ type: 'fn', d: 1.02, draw: (g, GY) => { box(g, E.W / 2 - 400, GY - 150, 300, 24, '#c8a060', 5); box(g, E.W / 2 + 0, GY - 150, 300, 24, '#c8a060', 5); } }], cam: { z: [1.55, 1.6], x: [0, 0], y: [60, 60] },
    over: (g, t) => { const n = Math.min(100, Math.round(100 * ease.in(prog(t, 0.2, 3.8)))); text(g, `PAPER #${n}`, E.W - 220, 140, { size: 60, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); } });
// s304 — "Where did you get this?" "His mom's yard sale."
st('s304', 'reception', {}, [{ c: HB, x: -170, f: 1, pose: { ...POSES.stand, eF: [24, -140], hF: [40, -150] }, e: 'tearful', look: [1, 0.3], prop: { type: 'note' } }, { c: N, x: 150, f: -1, pose: 'stand', e: 'flat', look: [-1, -0.3], as: 'BUG' }], { cam: { z: [1.75, 1.8], x: [0, 0], y: [-160, -160] } });
// s305 — she looks at you for a long time, middle of the dance floor
st('s305', 'reception', {}, [{ c: HB, x: -170, f: 1, pose: { ...POSES.stand, eF: [24, -140], hF: [40, -150] }, e: 'tearful', look: [1, 0.35], prop: { type: 'note' } }, { c: N, x: 150, f: -1, pose: 'stand', e: 'nervous', look: [-1, -0.3] }], { cam: { z: [1.2, 1.55], x: [0, 0], y: [-90, -60] } });
// s306 — the band keeps playing
st('s306', 'reception', { crowd: false }, [], { cam: { z: [1.3, 1.35], x: [700, 720], y: [-180, -180] }, over: (g, t) => { for (let k = 0; k < 5; k++) { const ph = (t * 0.6 + k / 5) % 1; text(g, k % 2 ? '♪' : '♫', E.W * (0.2 + k * 0.16), E.H * 0.55 - ph * 320, { size: 70, color: alpha('#fff4c8', Math.sin(ph * Math.PI)), font: FONTS.ui }); } } });
// s307 — Caleb watching from the cake table; he doesn't come over
st('s307', 'reception', { crowd: false }, [{ c: CS, x: -620, f: 1, pose: 'stand', e: 'smile', look: [1, 0], prop: { type: 'plate', hand: 'B' } }], { cam: { z: [1.45, 1.5], x: [-760, -760], y: [-170, -170] } });
// s308 — she walks to the guest book table, picks up the pen
const gbTable = { type: 'fn', d: 1.03, draw: (g, GY) => { const X = E.W / 2 + 220; const top = table(g, X, GY + 40, 560, '#f2efe6', 170); ink(g, () => rr(g, X - 140, top - 20, 280, 40, 6), '#fff', 4); text(g, 'GUEST BOOK', X, top + 80, { size: 30, color: INK, font: FONTS.title }); } };
st('s308', 'reception', { crowd: false }, [{ c: HB, x: 0, f: 1, walk: [-700, 0, 0, 2.6], pose: [[0, 'stand'], [2.8, Q.bend || 'stand']], e: 'determined', look: [1, 0.6], prop: { type: 'pen' } }], { props: [gbTable], cam: { z: [1.35, 1.45], x: [-60, 60], y: [-170, -170] } });
// s309 — yes
ins('s309', 'reception', {}, (g, t) => { note(g, 0, 0, 1200, -0.02, { crease: 1, worn: true, check: 'yes', checkP: ease.out(prog(t, 0.1, 0.7)) }); }, { push: 0.1, z: 0.85, over: (g, t) => stamp(g, t, 'YES', { at: 0.6, size: 120, color: YEL, x: E.W * 0.82, y: E.H * 0.2, rot: 0.08 }) });
// s310 — folded back up, into your hand
ins('s310', 'reception', {}, (g, t) => { const p = ease.inOut(prog(t, 0.2, 1.6)); mitt(g, 0, 160, 150); arm(g, -1100, -200, lerp(-500, -60, p), lerp(-100, 60, p), '#f2efe6', 110); g.save(); g.translate(lerp(-460, 0, p), lerp(-140, 90, p)); g.rotate(-0.2); ink(g, () => rr(g, -60, -44, 120, 88, 6), '#efe4c8', 5); seg(g, [[-60, 0], [60, 0]], 3, '#a89878'); g.restore(); mitt(g, lerp(-460, -40, p), lerp(-100, 70, p), 90); }, { push: 0.06, z: 0.9 });
// s311 — "Take it to him for me?"
st('s311', 'reception', {}, [{ c: HB, x: -150, f: 1, pose: { ...POSES.stand, head: [14, -200], eF: [34, -130], hF: [60, -120] }, e: 'tearful', look: [1, 0.4] }, { c: N, x: 140, f: -1, pose: { ...POSES.stand, eF: [16, -130], hF: [30, -120] }, e: 'flat', look: [-1, -0.4], prop: { type: 'note' } }], { cam: { z: [1.75, 1.8], x: [0, 0], y: [-160, -160] } });
// s312 — you nod
fc('s312', 'reception', N, [[0, 'flat'], [0.5, 'smile']], { x: 120, look: [-0.6, -0.3], tilt: 0.12 });
// s313 — she kisses the top of your head, like when you were a baby
st('s313', 'reception', {}, [{ c: HB, x: -80, f: 1, pose: { ...POSES.stand, head: [30, -196], eF: [40, -150], hF: [70, -170], eB: [34, -150], hB: [66, -168] }, e: 'love', look: [1, 0.6] }, { c: N, x: 100, f: -1, pose: 'stand', e: 'smile', look: [-1, -0.2] }], { cam: { z: [1.7, 1.75], x: [0, 0], y: [-150, -150] }, fx: [['hearts', N]] });
// s314 — this time, you don't duck
fc('s314', 'reception', N, 'smile', { x: 60, look: [0, -0.2], over: (g, t) => { if (t > 0.6) stamp(g, t, 'NO DUCK', { at: 0.6, size: 70, color: YEL, x: E.W * 0.78, y: E.H * 0.18, rot: 0.08 }); } });
// s315 — then she goes back to Caleb
st('s315', 'reception', {}, [{ c: HB, x: 400, f: 1, walk: [-100, 420, 0.2, 2.4], e: 'smile' }, { c: CS, x: 620, f: -1, pose: Q.handOut, e: 'love', look: [-1, 0] }, { c: N, x: -320, f: 1, pose: 'stand', e: 'smile', look: [1, 0], prop: { type: 'note' } }], { cam: { z: [1.25, 1.3], x: [100, 140], y: [-80, -80] } });

// ---------------- AFTER ----------------
// s316 — Sunday: you ride your bike to the cemetery
st('s316', 'cemetery', { sunny: true, stone: false }, [{ c: NO, x: 0, f: 1, walk: [-900, -100, 0, 2.2], e: 'smile' }], { props: [bike(-260, 1.0)], cam: { z: [1.2, 1.25], x: [-100, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'SUNDAY', { at: 0.2, size: 80, color: '#fff', x: 200, y: 120, rot: -0.06 }) });
// s317 — the note by your name, under a blue raspberry Slurpee
ins('s317', 'cemetery', { sunny: true, stone: false }, (g, t) => { headstone(g, 160, 520, 3.2, 'NOAH', ''); g.fillStyle = '#5a7a4a'; g.fillRect(-1200, 470, 2400, 300); const p = ease.out(prog(t, 0.3, 1.6)); note(g, -300, 440, 300, -0.15, { crease: 1, worn: true, check: 'yes' }); slurp(g, -300, lerp(200, 470, p), 1.3, 0); if (p > 0.95) { g.strokeStyle = alpha('#fff', 0.5); g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-600 + k * 30, 200 + Math.sin(t * 3 + k) * 20); g.lineTo(-480 + k * 30, 220 + Math.sin(t * 3 + k) * 20); g.stroke(); } } }, { push: 0.08, z: 0.9, y: -40 });
// s318 — the box says yes
ins('s318', 'cemetery', { sunny: true }, (g, t) => { note(g, 0, 0, 1500, -0.04, { crease: 1, worn: true, check: 'yes' }); glow(g, -300, 160, 300, '#ffd86a', 0.3); }, { push: 0.12, z: 0.75 });
// s319 — a postcard from Hawaii
card('s319', (g, t) => { const p = ease.outBack(prog(t, 0.1, 0.7)); g.save(); g.translate(E.W / 2, E.H / 2); g.scale(p, p); g.rotate(-0.05); ink(g, () => rr(g, -560, -360, 1120, 720, 20), '#fff', 10); g.fillStyle = linGrad2(g); g.fillRect(-530, -330, 1060, 660); circle(g, 260, -150, 90, '#ffd86a'); g.fillStyle = '#f2d8a0'; g.fillRect(-530, 160, 1060, 170); for (let k = 0; k < 3; k++) { seg(g, [[-360 + k * 180, 170], [-320 + k * 180, -100]], 16, '#8a5a2a'); for (let j = 0; j < 5; j++) { const a = -2.6 + j * 0.5; seg(g, [[-320 + k * 180, -100], [-320 + k * 180 + Math.cos(a) * 120, -100 + Math.sin(a) * 60 + 40]], 14, '#3a9a5a'); } }
  text(g, 'HAWAII', 0, 60, { size: 180, color: '#fff', font: FONTS.title, stroke: 16, strokeColor: '#e0306a' }); text(g, 'greetings from', 0, -120, { size: 60, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK }); g.restore(); }, { bg: ['#2a8ad8', '#4ab0e8', '#8ad8f0'], glow: '#fff4c0' });
function linGrad2(g) { const gr = g.createLinearGradient(0, -330, 0, 330); gr.addColorStop(0, '#ff8a5a'); gr.addColorStop(0.5, '#ffc86a'); gr.addColorStop(0.75, '#3ab0d8'); gr.addColorStop(1, '#2a8ad8'); return gr; }
// s320 — five dollars taped to the back
ins('s320', 'kitchen', {}, (g, t) => { ink(g, () => rr(g, -600, -380, 1200, 760, 20), '#fbf7ee', 10); seg(g, [[0, -340], [0, 340]], 4, '#c8c0b0'); for (let k = 0; k < 4; k++) seg(g, [[80, -100 + k * 80], [520, -100 + k * 80]], 3, '#c8c0b0'); box(g, 400, -330, 140, 160, '#e8e0d0', 4, 4); text(g, 'NOAH', 300, -150, { size: 50, color: '#3a3a4a', font: FONTS.title });
  const p = ease.out(prog(t, 0.4, 1.2)); g.save(); g.translate(-300, lerp(-600, 0, p)); g.rotate(-0.08); ink(g, () => rr(g, -240, -110, 480, 220, 10), '#a8d8a0', 6); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 70, 80, 0, 0, 7); }, '#c8e8c0', 4); text(g, '5', -180, -60, { size: 60, color: '#2a6a3a', font: FONTS.title }); text(g, '5', 180, 70, { size: 60, color: '#2a6a3a', font: FONTS.title }); text(g, '$', 0, 10, { size: 90, color: '#2a6a3a', font: FONTS.title });
  if (p > 0.95) for (const d of [-1, 1]) { g.fillStyle = alpha('#f2f0d8', 0.8); g.save(); g.translate(d * 230, -100); g.rotate(d * 0.5); g.fillRect(-70, -24, 140, 48); g.restore(); } g.restore();
  if (t > 2.4) text(g, '(that\'s it.)', 280, 260, { size: 50, color: alpha('#3a3a4a', clamp(t - 2.4)), font: FONTS.title }); }, { push: 0.06, z: 0.85 });
// s321 — back home, Caleb knocks with two controllers
st('s321', 'living', { tv: false, couch: false }, [{ c: CA, x: -200, f: 1, pose: { ...POSES.stand, eF: [24, -140], hF: [44, -150], eB: [18, -140], hB: [38, -150] }, e: 'happy', look: [1, 0], prop: { type: 'controller' } }],
  { props: [hallDoor], cam: { z: [1.45, 1.5], x: [0, 0], y: [20, 20] }, over: (g, t) => stamp(g, t, 'KNOCK KNOCK', { at: 0.5, size: 70, color: '#fff', x: E.W * 0.68, y: E.H * 0.25, rot: 0.08 }) });
// s322 — this time you open it
st('s322', 'noahroom', { night: false, doorOpen: 1, doorX: 300, bedX: -700 }, [{ c: NO, x: 120, f: 1, pose: 'stand', e: 'smile', look: [1, 0] }], { cam: { z: [1.4, 1.45], x: [100, 100], y: [20, 20] }, over: (g, t) => stamp(g, t, 'CLICK', { at: 0.1, size: 70, color: YEL, x: E.W * 0.75, y: E.H * 0.25, rot: 0.08 }) });
// s323 — he's still terrible at drifting
st('s323', 'living', { tvShow: 'kart' }, [{ c: CA, x: -180, y: sitY(CA, 190), f: 1, pose: Q.sitHold, e: [[0, 'grit'], [1.2, 'shocked']], prop: { type: 'controller' }, look: [0.3, -0.3] }, { c: NO, x: 180, y: sitY(NO, 190), f: -1, pose: Q.sitHold, e: [[0, 'smirk'], [1.3, 'laugh']], prop: { type: 'controller' }, look: [-0.3, -0.3] }],
  { cam: { z: [1.4, 1.45], x: [0, 0], y: [40, 40] }, over: (g, t) => stamp(g, t, 'SPUN OUT', { at: 1.2, size: 80, color: '#ff4a4a', x: E.W * 0.5, y: E.H * 0.16, rot: -0.06 }) });
// s324 — the wedding picture on the fridge
ins('s324', 'kitchen', {}, (g, t) => { ink(g, () => rr(g, -700, -560, 1400, 1200, 40), '#e8ecf0', 10); seg(g, [[-620, -500], [-620, 300]], 18, '#a8acb4');
  const p = ease.out(prog(t, 0.2, 1.0)); g.save(); g.translate(60, lerp(-700, -40, p)); g.rotate(-0.04); ink(g, () => rr(g, -420, -300, 840, 600, 10), '#fff', 8); g.fillStyle = '#b8d8f0'; g.fillRect(-390, -270, 780, 470); g.fillStyle = '#c8a888'; g.fillRect(-390, 120, 780, 80);
  toonFace(g, -230, -40, 110, { outfit: OUTFIT.HAILEY_BRIDE, expr: 'joy' }); toonFace(g, 230, -50, 115, { outfit: OUTFIT.CALEB_SUIT, expr: 'joy' }); toonFace(g, 0, 10, 95, { outfit: OUTFIT.NOAH_SUIT, expr: 'smile' });
  circle(g, 0, -290, 26, '#e04a3a'); g.restore(); mitt(g, -520, 380, 130); mitt(g, 600, 220, 90);
  if (t > 2.4) { g.save(); g.globalAlpha = clamp((t - 2.4) / 0.4); chunky(g, [['you · in the middle', 70, '#e0302a']], 60, 420); g.restore(); } }, { push: 0.06, z: 0.82 });
// s325 — nobody had to make you
fc('s325', 'kitchen', NO, 'smile', { x: -80, look: [0.6, -0.3], push: 0.14 });
// s326 — Saturdays: mowing your first mom's lawn
st('s326', 'oldhouse', { mower: true, mowerX: 0 }, [{ c: NO, x: -200, f: 1, walk: [-500, 100, 0, 3.2], pose: { ...POSES.stand, eF: [40, -120], hF: [80, -110], eB: [34, -118], hB: [74, -108] }, e: 'happy' }], { cam: { z: [1.2, 1.25], x: [0, 60], y: [20, 20] }, over: (g, t) => stamp(g, t, 'SATURDAYS', { at: 0.2, size: 80, color: '#fff', x: 230, y: 120, rot: -0.06 }) });
// s327 — she pays you in lemonade
st('s327', 'oldhouse', {}, [{ c: 'FIRSTMOM', x: 180, f: -1, pose: Q.handOut, e: 'smile', prop: { type: 'lemonade' }, look: [-1, 0.3] }, { c: NO, x: -150, f: 1, pose: 'stand', e: 'happy', look: [1, -0.3] }], { cam: { z: [1.55, 1.6], x: [0, 0], y: [30, 30] } });
// s328 — Hunter Shaw has a podcast now
st('s328', 'studio', { podcast: true }, [{ c: 'HUNTER_HS', x: -280, y: sitY('HUNTER_HS', 150), f: 1, pose: Q.sitPhone, e: 'smug', prop: { type: 'phone' }, look: [1, -0.2] }], { cam: { z: [1.35, 1.4], x: [0, 0], y: [30, 30] },
  over: (g, t) => { if (t > 2.4) { g.save(); g.translate(E.W * 0.68, E.H * 0.3); ink(g, () => rr(g, -320, -110, 640, 220, 30), '#fff', 6); text(g, 'Ask Bug on the pod?', 0, -30, { size: 46, color: INK, font: FONTS.title }); text(g, 'just once? 🙏', 0, 40, { size: 46, color: '#ff4a6a', font: FONTS.title }); g.restore(); } } });
// s329 — you say no
fc('s329', 'noahroom', NO, 'deadpan', { setOpt: { night: false }, x: 60, look: [0, 0], over: (g, t) => stamp(g, t, 'NO.', { at: 0.3, size: 160, color: '#ff4a4a', x: E.W * 0.78, y: E.H * 0.3, rot: 0.08 }) });
// s330 — Hailey calls every Sunday from her new apartment
phone('s330', (g, t, info, k, { w, h }) => { g.fillStyle = '#f2e0c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8e0f0'; g.fillRect(380, 120, 220, 260); seg(g, [[490, 120], [490, 380]], 6, '#fff'); ink(g, () => rr(g, 40, 760, 200, 300, 20), '#6a9a5a', 4); toonFace(g, w / 2, 560, 230, { outfit: OUTFIT.HAILEY_HS, expr: 'happy', talk: (Math.sin(t * 14) + 1) / 2 }); ink(g, () => rr(g, w - 230, h - 360, 190, 260, 24), '#2a2a36', 5); toonFace(g, w - 135, h - 230, 70, { outfit: OUTFIT.NOAH, expr: 'smile' }); g.fillStyle = alpha('#000', 0.4); g.fillRect(0, 0, w, 90); text(g, 'HAILEY · 0:' + String(Math.floor(t * 7) % 60).padStart(2, '0'), w / 2, 50, { size: 34, color: '#fff', font: FONTS.ui, weight: 900 }); }, { set: 'noahroom', setOpt: { night: true }, over: (g, t) => stamp(g, t, 'EVERY SUNDAY', { at: 0.2, size: 70, color: '#fff', x: 260, y: 120, rot: -0.06 }) });
// s331 — now you're the one who tells her everything
st('s331', 'noahroom', { night: true, bedX: 0 }, [{ c: NO, x: 0, y: sitY(NO, 205), f: 1, pose: Q.sitPhone, e: 'happy', talk: true, prop: { type: 'phone' } }], { cam: { z: [1.45, 1.5], x: [0, 0], y: [40, 40] },
  over: (g, t) => { const items = ['math test ✓', 'Caleb drift fail', 'new hoodie', 'lemonade'], n = Math.min(items.length, Math.floor(t / 0.55) + 1); for (let i = 0; i < n; i++) { g.save(); g.translate(E.W * 0.76, 200 + i * 110); ink(g, () => rr(g, -220, -40, 440, 80, 30), '#fff', 4); text(g, items[i], 0, 4, { size: 34, color: INK, font: FONTS.title }); g.restore(); } } });
// s332 — almost everything
fc('s332', 'noahroom', NO, 'smirk', { setOpt: { night: true }, x: -60, look: [0.5, 0] });
// s333 — seventh grade (again): a new kid in science
st('s333', 'science', {}, [{ c: NO, x: -180, y: -6, f: 1, pose: 'sit', e: 'neutral', look: [1, 0] }, { c: 'KIDX', x: 200, y: -6, f: -1, walk: [700, 200, 0, 1.6], pose: [[0, 'stand'], [1.7, 'sit']], e: 'nervous', look: [-1, 0], outfit: { ...OUTFIT.KIDX, age: 'teen' } }],
  { props: [{ type: 'fn', d: 1.02, draw: (g, GY) => { box(g, E.W / 2 - 380, GY - 150, 760, 24, '#c8a060', 5); } }], cam: { z: [1.35, 1.4], x: [0, 0], y: [50, 50] }, over: (g, t) => stamp(g, t, '7TH GRADE (AGAIN)', { at: 0.2, size: 60, color: YEL, x: 400, y: 120, rot: -0.06 }) });
// s334 — you teach him to drift
ins('s334', 'science', {}, (g, t) => { ink(g, () => rr(g, -620, -330, 1240, 660, 120), '#e04a3a', 10); ink(g, () => rr(g, -360, -240, 720, 460, 20), '#1a1a22', 6); g.save(); g.beginPath(); g.rect(-340, -220, 680, 420); g.clip(); g.fillStyle = '#5ac0f0'; g.fillRect(-340, -220, 680, 420); g.fillStyle = '#5a5a66'; g.beginPath(); g.ellipse(0, 160, 520, 200, 0, Math.PI, 0); g.fill(); g.save(); g.translate(Math.sin(t * 2) * 120, 60); g.rotate(0.5 + Math.sin(t * 2) * 0.3); box(g, -70, -40, 140, 80, '#e0302a', 20, 5); circle(g, -50, 40, 18, INK); circle(g, 50, 40, 18, INK); circle(g, 0, -40, 26, '#101018'); g.restore(); for (let k = 0; k < 6; k++) { const ph = (t * 3 + k / 6) % 1; g.fillStyle = alpha(k % 2 ? '#ffd86a' : '#ff8a1a', 1 - ph); circle(g, Math.sin(t * 2) * 120 - 90 - ph * 80, 110 + Math.sin(k) * 20, 10 + ph * 10, alpha(k % 2 ? '#ffd86a' : '#ff8a1a', 1 - ph)); } g.restore(); for (const d of [-1, 1]) { circle(g, d * 490, -40, 60, '#2a2a36'); } circle(g, 470, 120, 30, '#f2c21a'); circle(g, 540, 60, 30, '#3a8ae0'); mitt(g, -540, 200, 120); mitt(g, 540, 200, 120); stamp(g, t, 'DRIFT!', { at: 0.5, size: 80, color: YEL, x: 0, y: -300, rot: -0.06 }); }, { push: 0.06, z: 0.85 });
// s335 — "how'd you get so good at seventh grade?" "practice."
st('s335', 'science', {}, [{ c: NO, x: -180, y: -6, f: 1, pose: 'sit', e: 'smirk', look: [1, 0] }, { c: 'KIDX', x: 200, y: -6, f: -1, pose: 'sit', e: 'confused', look: [-1, 0], outfit: { ...OUTFIT.KIDX, age: 'teen' } }],
  { props: [{ type: 'fn', d: 1.02, draw: (g, GY) => { box(g, E.W / 2 - 380, GY - 150, 760, 24, '#c8a060', 5); } }], cam: { z: [1.6, 1.65], x: [0, 0], y: [60, 60] }, fx: [['question', 'KIDX']],
  over: (g, t) => { if (t > 2.6) chunky(g, [["\"I've had practice.\"", 56, '#fff4c8']], E.W / 2, E.H * 0.14, { alpha: clamp((t - 2.6) / 0.3) }); } });
// s336 — a new handshake. only six moves.
st('s336', 'science', {}, [{ c: NO, x: -150, f: 1, pose: HS.map((p, i) => [i * 0.6, p]), e: 'laugh' }, { c: 'KIDX', x: 150, f: -1, pose: HS.map((p, i) => [i * 0.6, p]), e: 'laugh', outfit: { ...OUTFIT.KIDX, age: 'teen' } }], { cam: { z: [1.55, 1.6], x: [0, 0], y: [40, 40] }, over: moveCount(1, 6) });
// s337 — and the mustard hoodie fits now
st('s337', 'noahroom', { night: false, bedX: -700 }, [{ c: NO, x: 0, f: 1, pose: [[0, { ...POSES.stand, eF: [20, -150], hF: [10, -190], eB: [16, -150], hB: [6, -186] }], [1.4, 'cheer']], e: [[0, 'neutral'], [1.4, 'joy']] }], { cam: { z: [1.5, 1.55], x: [0, 0], y: [30, 30] }, over: (g, t) => stamp(g, t, 'FITS.', { at: 1.5, size: 110, color: YEL, x: E.W * 0.72, y: E.H * 0.25, rot: 0.08 }) });
// s338 — end card
card('s338', (g, t) => { const a = ease.out(prog(t, 0.1, 0.8)); g.save(); g.globalAlpha = a; toonFace(g, E.W / 2, E.H * 0.62, 230, { outfit: OUTFIT.NOAH, expr: 'smirk', look: [0, -0.2] }); g.restore();
  chunky(g, [['WOULD YOU WANT TO BE REBORN', 78, '#fff'], ["AS YOUR CRUSH'S LITTLE BROTHER?", 78, YEL]], E.W / 2, E.H * 0.17, { alpha: a }); }, { bg: ['#2a1c08', '#3a2608', '#5a3a10'], glow: '#ffc040' });
