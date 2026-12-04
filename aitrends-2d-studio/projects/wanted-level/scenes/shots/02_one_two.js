// ACT 2 · ONE STAR (the crossing)  +  ACT 3 · TWO STARS (the shopping centre)  (s023–s053)
import { E, V, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, veil } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, phone, appBar, comment, tk, Q, POSES, ink, box, chunky, stamp, YEL, INK, toonFace, OUTFIT } from '../lib/q.js';
import { cm, W, blueprint, BP, tick, cross, pill, star, wanted, count } from '../lib/w.js';
import { carSide, phoneProp } from '../sets/sets3.js';

const C1 = (o = {}) => W(1, 'MAX', o);
const car = (x, o = {}) => ({ type: 'fn', d: 1.02, draw: (g, GY, M, t) => carSide(g, E.W / 2 + (typeof x === 'function' ? x(t) : x), GY + 90, 1.5, '#3a6ab0', -1, o) });
const ROAD = 60;   // y offset of a figure standing in the road

// s023 — at first, it's hilarious
st('s023', 'crossing', { light: 'red' }, [{ c: 'MAX', x: -200, f: 1, walk: [-700, -200, 0, 2.2], e: 'laugh' }, { c: 'LEO', x: -460, f: 1, walk: [-960, -460, 0, 2.2], e: 'laugh' }], { s: 2.0, cam: cm(1.0, 1.05, -100, -60) });
// s024 — you cross before the light changes
st('s024', 'crossing', { light: 'red' }, [{ c: 'MAX', x: 0, f: 1, walk: [-200, 120, 0.1, 1.8], e: 'happy', yk: [[0, 0], [0.9, 0], [1.4, ROAD]] }, { c: 'LEO', x: -420, f: 1, pose: 'stand', e: 'neutral', look: [1, 0] }],
  { cam: cm(1.2, 1.25, -200, -160), over: (g, t) => { if (Math.floor(t * 3) % 2 === 0) pill(g, E.W * 0.2, E.H * 0.22, "DON'T WALK", { color: '#ff5a5a', size: 40 }); } });
// s025 — a driver brakes hard
st('s025', 'crossing', { light: 'red', skid: 1 }, [{ c: 'MAX', x: 120, y: ROAD, f: 1, pose: 'handsOnHead', e: 'shocked', look: [1, 0] }],
  { props: [car((t) => lerp(900, 560, ease.out(prog(t, 0, 0.5))), { driver: true, brake: true })], cam: { ...cm(1.1, 1.12, 160, 160), shake: [0.4, 14] }, over: (g, t) => stamp(g, t, 'SCREEECH', { at: 0.1, size: 90, color: '#fff', x: E.W * 0.7, y: E.H * 0.22, rot: 0.08 }) });
// s026 — one gold star pops above you
st('s026', 'crossing', { light: 'red' }, [{ c: 'MAX', x: -60, y: ROAD, f: 1, pose: 'stand', e: 'confused', look: [1, 0] }], { props: [car(640, { driver: true })], cam: cm(1.35, 1.4, 0, 0), fx: [C1({ pop: 0.5 })] });
// s027 — "What?"
fc('s027', 'crossing', 'MAX', 'confused', { setOpt: { light: 'red' }, x: -140, look: [0.3, -0.5], fx: [C1()] });
// s028 — POV: you look up
ins('s028', 'crossing', { light: 'red' }, (g, t) => { g.fillStyle = '#8ac8f8'; g.fillRect(-1400, -900, 2800, 1800); for (const [x, w] of [[-1100, 400], [800, 500]]) { g.fillStyle = '#c8a888'; g.beginPath(); g.moveTo(x, 900); g.lineTo(x + w * 0.2, -900); g.lineTo(x + w, -900); g.lineTo(x + w * 0.8, 900); g.fill(); } g.fillStyle = alpha('#fff', 0.6); for (const [cx, cy, w] of [[-500, -560, 260], [420, -420, 200], [-80, -700, 180]]) { g.beginPath(); g.ellipse(cx, cy, w, 50, 0, 0, 7); g.fill(); }
  star(g, Math.sin(t * 2) * 20, -40 + Math.sin(t * 3) * 14, 150, '#ffd23a'); FX.sparkle(g, 120, -160, 50, '#fff', 0.8); toonFace(g, 0, 700, 260, { outfit: OUTFIT.MAX, expr: 'shocked', look: [0, -1] }); }, { blur: 0, veilA: 0, z: 0.9, push: 0.1 });
// s029 — the driver points
st('s029', 'crossing', { light: 'red' }, [{ c: 'DRIVER', x: 200, y: ROAD - 40, f: -1, pose: 'pointUp', e: 'shocked', look: [-1, -0.6] }], { props: [car(380, {})], cam: cm(1.4, 1.45, 160, 180) });
// s030 — a woman gasps
st('s030', 'crossing', { light: 'red' }, [{ c: 'WOMAN', x: 60, f: -1, pose: P_mouth(), e: 'shocked', look: [-1, -0.4] }], { cam: cm(1.5, 1.55, 60, 60), fx: [['exclaim', 'WOMAN', { at: 0.1 }]] });
function P_mouth() { return { ...POSES.stand, eF: [24, -160], hF: [20, -196], eB: [20, -158], hB: [14, -192] }; }
// s031 — Leo stares
fc('s031', 'crossing', 'LEO', 'flat', { setOpt: { light: 'red' }, x: 140, look: [-0.3, -0.6] });
// s032 — "Mate... you've got a star."
st('s032', 'crossing', { light: 'green' }, [{ c: 'MAX', x: -170, f: 1, pose: 'stand', e: 'confused', look: [1, 0] }, { c: 'LEO', x: 190, f: -1, pose: 'pointUp', e: 'shocked', look: [-1, -0.5] }], { cam: cm(1.45, 1.5, 0, 0), fx: [C1()] });
// s033 — "Look past the stars."
st('s033', 'crossing', { light: 'green' }, [{ c: 'MAX', x: -170, f: 1, pose: 'cheer', e: 'joy', look: [1, 0] }, { c: 'LEO', x: 190, f: -1, pose: 'crossArms', e: 'flat', look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [C1(), ['sparkle', 'MAX']] });
// s034 — "It's just a glitch." (the star glitches)
st('s034', 'crossing', { light: 'green' }, [{ c: 'MAX', x: -170, f: 1, pose: 'shrug', e: 'smirk', look: [1, 0] }, { c: 'LEO', x: 190, f: -1, pose: 'crossArms', e: 'flat', look: [-1, -0.3] }], { cam: cm(1.5, 1.55, -40, -40), fx: [C1({ dx: 0 })],
  over: (g, t) => { if (t > 0.55 && t < 0.75) { const R = rng(Math.floor(t * 40)); for (let i = 0; i < 8; i++) { g.fillStyle = alpha(i % 2 ? '#ff00aa' : '#00ffee', 0.35); g.fillRect(R() * E.W, R() * E.H * 0.5, 200 + R() * 400, 6 + R() * 18); } } } });
// s035 — you wave it away
st('s035', 'crossing', { light: 'green' }, [{ c: 'MAX', x: -60, f: 1, pose: [[0, 'stand'], [0.15, { ...POSES.stand, eF: [20, -200], hF: [40, -250] }], [0.45, { ...POSES.stand, eF: [-20, -200], hF: [-40, -250] }], [0.75, { ...POSES.stand, eF: [20, -200], hF: [40, -250] }]], e: 'grit', look: [0, -0.7] }],
  { cam: cm(1.55, 1.6, -60, -60), fx: [C1({ dx: 0, seed: 1 })], over: (g, t) => FX.speedLines(g, t, { count: 12, a: 0.1 }) });
// s036 — it stays (smug star)
ins('s036', 'crossing', { light: 'green' }, (g, t) => { const y = Math.sin(t * 5) * 20; star(g, 0, y, 230, '#ffd23a'); circle(g, -60, y - 10, 18, INK); circle(g, 60, y - 10, 18, INK); g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-50, y + 50); g.quadraticCurveTo(10, y + 80, 60, y + 40); g.stroke(); }, { veilA: 0.4, z: 0.95 });
// s037 — you step back... still there
st('s037', 'crossing', { light: 'green' }, [{ c: 'MAX', x: 0, f: 1, xk: [[0, 120], [0.8, -60], [1.6, -240]], pose: [[0, 'stand'], [0.4, { ...POSES.stand, head: [-10, -206] }]], e: [[0, 'smirk'], [1.2, 'deadpan']], look: [[0, [0, -0.7]], [1.4, [1, -0.2]]] }], { cam: cm(1.35, 1.4, -60, -100), fx: [C1()] });
// s038 — top-down: around the block
auto('s038', { draw(g, t, info) { g.fillStyle = '#4a4a56'; g.fillRect(0, 0, E.W, E.H); const cx = E.W / 2, cy = E.H / 2 + 30;
  for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) { const bx = cx + i * 520 - 200, by = cy + j * 400 - 150; box(g, bx, by, 400, 300, ['#e8a07a', '#a8c8a0', '#e8d0a0', '#b0a0d8'][(i + j + 4) % 4], 12, 6); for (let k = 0; k < 3; k++) box(g, bx + 30 + k * 125, by + 30, 90, 90, alpha('#fff', 0.4), 6, 3); }
  const pts = [[-280, -230], [280, -230], [280, 230], [-280, 230], [-280, -230]], p = ease.inOut(prog(t, 0.1, info.dur - 0.1)) * 4; let pos = pts[0];
  g.save(); g.setLineDash([22, 16]); g.strokeStyle = YEL; g.lineWidth = 8; g.beginPath(); g.moveTo(cx + pts[0][0], cy + pts[0][1]); for (let k = 1; k <= 4; k++) { const f = clamp(p - (k - 1)); if (f <= 0) break; const a = pts[k - 1], b = pts[k]; pos = [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; g.lineTo(cx + pos[0], cy + pos[1]); } g.stroke(); g.restore();
  circle(g, cx + pos[0], cy + pos[1], 30, INK); circle(g, cx + pos[0], cy + pos[1], 22, '#ffc61a'); star(g, cx + pos[0], cy + pos[1] - 70, 34, '#ffd23a');
  pill(g, E.W - 320, 110, `LAP ${Math.min(1, Math.floor(p / 4 + 0.001))} / 1`, { color: YEL, size: 40 }); } });
// s039 — still there
fc('s039', 'crossing', 'MAX', [[0, 'flat'], [0.4, 'deadpan']], { setOpt: { light: 'green' }, x: 60, look: [0, -0.6], fx: [C1()], over: (g, t) => { for (let k = 0; k < 3; k++) { const ph = (t * 1.4 + k / 3) % 1; g.fillStyle = alpha('#9fd8ff', 0.8 * (1 - ph)); g.beginPath(); g.ellipse(E.W * 0.38 - ph * 40, E.H * 0.45 + ph * 80, 10, 16, 0, 0, 7); g.fill(); } } });

// ---------------- THE SHOPPING CENTRE ----------------
const C2 = (o = {}) => W(2, 'MAX', o);
// s040 — Then you try to prove it's harmless
st('s040', 'mall', { doors: 1 }, [{ c: 'MAX', x: 0, f: 1, walk: [-700, -150, 0, 2.4], e: 'determined' }], { s: 2.0, cam: cm(1.0, 1.05, 0, -40), fx: [C1()] });
// s041 — squeeze through a closing door
st('s041', 'mall', { doors: 0.25 }, [{ c: 'MAX', x: 0, f: 1, xk: [[0, -240], [1.6, -60], [2.6, 120]], pose: { ...POSES.stand, head: [8, -200], eF: [10, -150], hF: [20, -110], eB: [-6, -150], hB: [-10, -110] }, e: 'grit', look: [1, 0] }],
  { cam: cm(1.3, 1.35, 0, 0), fx: [C1()] });
// s042 — the alarm chirps
ins('s042', 'mall', { doors: 0, alarm: true }, (g, t) => { const on = Math.floor(t * 5) % 2 === 0; ink(g, () => { g.beginPath(); g.arc(0, 60, 260, Math.PI, 0); g.closePath(); }, on ? '#ff3a3a' : '#7a2a2a', 10); box(g, -320, 60, 640, 80, '#4a4a56', 10, 8); if (on) { glow(g, 0, -40, 900, '#ff3a3a', 0.6); for (let k = 0; k < 8; k++) { const a = -Math.PI + k * Math.PI / 7; seg(g, [[Math.cos(a) * 300, 60 + Math.sin(a) * 300], [Math.cos(a) * 420, 60 + Math.sin(a) * 420]], 14, '#ffd0d0'); } }
  text(g, 'BEEP BEEP', 0, 300, { size: 90, color: '#fff', font: FONTS.title, stroke: 10, strokeColor: INK }); }, { veilA: 0.5, z: 0.9 });
// s043 — two stars
st('s043', 'mall', { doors: 0, alarm: true }, [{ c: 'MAX', x: 0, f: 1, pose: 'stand', e: 'shocked', look: [0, -0.6] }], { cam: cm(1.5, 1.55, 0, 0), fx: [C2({ pop: 0.05 })] });
// s044 — a guard approaches
st('s044', 'mall', { doors: 0, alarm: true }, [{ c: 'MAX', x: -260, f: 1, pose: 'stand', e: 'nervous', look: [1, 0] }, { c: 'GUARD', x: 260, f: -1, walk: [700, 280, 0, 1.2], pose: { ...POSES.stand, eF: [20, -160], hF: [20, -196] }, e: 'angry', look: [-1, 0] }],
  { cam: cm(1.3, 1.35, 0, 0), fx: [C2()] });
// s045 — What now? Explain? Apologise?
fc('s045', 'mall', 'MAX', 'nervous', { setOpt: { doors: 0, alarm: true }, x: 0, look: [[0, [-0.6, 0]], [1.4, [0.6, 0]]], fx: [C2()],
  over: (g, t, info) => { const te = tk('Explain', info), ta = tk('Apologise', info); if (t > te) pill(g, E.W * 0.18, E.H * 0.5, 'EXPLAIN?', { color: '#8ad0ff', size: 54, a: clamp((t - te) / 0.2) }); if (t > ta) pill(g, E.W * 0.82, E.H * 0.5, 'APOLOGISE?', { color: '#ffd23a', size: 54, a: clamp((t - ta) / 0.2) }); } });
// s046 — you try both
st('s046', 'mall', { doors: 0, alarm: true }, [{ c: 'MAX', x: -200, f: 1, pose: [[0, 'explain'], [0.4, 'shrug'], [0.8, 'explain']], e: 'nervous', talk: true, look: [1, 0] }, { c: 'GUARD', x: 220, f: -1, pose: 'crossArms', e: 'flat', look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [C2(), ['rings', 'MAX']] });
// s047 — over the guard's shoulder: alarm + you
st('s047', 'mall', { doors: 0, alarm: true }, [{ c: 'MAX', x: 120, f: 1, pose: 'explain', e: 'nervous', look: [1, 0], s: 2.0 }],
  { cam: cm(1.2, 1.25, 0, 0), fx: [C2()], fg: [{ c: 'GUARD', x: 620, y: 500, s: 4.2, f: -1, blur: 12 }] });
// s048 — you leave; the stars follow
st('s048', 'mall', { doors: 1 }, [{ c: 'MAX', x: 0, f: -1, walk: [100, -700, 0, 2.4], e: 'sad' }], { s: 2.0, cam: cm(1.0, 1.04, 0, -60), fx: [C2()] });
// s049 — plus / minus
blueprint('s049', 'THE METER: PLUS & MINUS', (g, t, info) => { const tp = tk('Plus', info), tm = tk('Minus', info);
  if (t > tp) { const a = clamp((t - tp) / 0.3); g.save(); g.globalAlpha = a; circle(g, -560, -140, 60, BP.green); text(g, '+', -560, -136, { size: 90, color: '#fff', font: FONTS.title }); text(g, 'EVERYONE CAN SEE THE METER', -460, -136, { size: 52, color: BP.cream, font: FONTS.title, align: 'left' }); g.restore(); wanted(g, 520, -260, 26, 2, t, {}); }
  if (t > tm) { const a = clamp((t - tm) / 0.3); g.save(); g.globalAlpha = a; circle(g, -560, 120, 60, BP.red); text(g, '−', -560, 116, { size: 90, color: '#fff', font: FONTS.title }); text(g, 'NOBODY KNOWS WHAT CAUSED IT', -460, 124, { size: 52, color: BP.cream, font: FONTS.title, align: 'left' }); text(g, '?', 520, 0, { size: 140, color: BP.red, font: FONTS.title, alpha: 0.6 + 0.4 * Math.sin(t * 5) }); g.restore(); } });
// s050 — someone films you
st('s050', 'mall', { doors: 0 }, [{ c: 'FILMER', x: 220, f: -1, pose: Q.standPhone, e: 'smirk', prop: { type: 'phone' }, look: [-1, 0] }, { c: 'MAX', x: -320, f: 1, pose: 'stand', e: 'nervous', look: [1, 0], d: 0.97 }],
  { cam: cm(1.35, 1.4, 60, 60), fx: [C2()], over: (g, t) => { if (Math.floor(t * 2) % 2 === 0) { circle(g, E.W - 230, 120, 16, '#ff3a3a'); } text(g, 'REC', E.W - 200, 122, { size: 40, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' }); } });
// s051 — the clip starts after the alarm (scrubber)
phone('s051', (g, t, info, k, { w, h }) => { g.fillStyle = '#101018'; g.fillRect(0, 0, w, h); g.fillStyle = '#d8dce6'; g.fillRect(30, 220, w - 60, 420); g.fillStyle = '#9fd0f0'; g.fillRect(w / 2 - 120, 300, 240, 340); circle(g, w / 2, 460, 46, INK); g.fillStyle = '#ffc61a'; g.fillRect(w / 2 - 40, 506, 80, 120); wanted(g, w / 2, 380, 20, 2, t, {});
  const on = Math.floor(t * 5) % 2 === 0; circle(g, w / 2, 250, 22, on ? '#ff3a3a' : '#7a2a2a');
  // scrubber
  const y = 760; g.fillStyle = '#3a3a48'; rr(g, 40, y, w - 80, 20, 10); g.fill(); g.fillStyle = alpha('#ff5a5a', 0.35); rr(g, 40, y, (w - 80) * 0.45, 20, 10); g.fill(); text(g, 'MISSING', 40 + (w - 80) * 0.22, y + 60, { size: 34, color: '#ff6a6a', font: FONTS.ui, weight: 900 });
  const p = 0.45 + 0.55 * ((t * 0.35) % 1); g.fillStyle = '#ff3a3a'; rr(g, 40 + (w - 80) * 0.45, y, (w - 80) * (p - 0.45), 20, 10); g.fill(); circle(g, 40 + (w - 80) * p, y + 10, 22, '#fff');
  text(g, 'CLIP STARTS HERE ▲', 40 + (w - 80) * 0.45, y + 110, { size: 30, color: '#fff', font: FONTS.ui, weight: 900 }); }, { set: 'mall', setOpt: {} });
// s052 — online, you're the guy who broke in
phone('s052', (g, t, info, k, { w, h }) => { g.fillStyle = '#f4f2ee'; g.fillRect(0, 0, w, h); appBar(g, w, 'CLIPZ', '#ff4a6a'); g.fillStyle = '#d8dce6'; g.fillRect(30, 200, w - 60, 340); circle(g, w / 2, 340, 50, INK); g.fillStyle = '#ffc61a'; g.fillRect(w / 2 - 44, 390, 88, 140); wanted(g, w / 2, 260, 22, 2, t, {});
  text(g, 'GUY BREAKS INTO MALL', 40, 590, { size: 42, color: INK, font: FONTS.title, align: 'left' }); const v = Math.round(40000 * ease.out(prog(t, 0.2, 2.4))); text(g, `${v.toLocaleString('en-US')} views`, 40, 640, { size: 30, color: '#6a6a78', font: FONTS.ui, weight: 900, align: 'left' });
  [['@ella_k', 'caught him 😳', '#c84aa0'], ['@realdan', 'TWO STARS lol', '#3a8ae0'], ['@mia.v', 'who even is this', '#3aa060']].forEach(([n, b, c], i) => comment(g, 30, 690 + i * 140, w - 60, n, b, clamp((t - 0.6 - i * 0.5) / 0.3), c)); }, { set: 'mall', setOpt: {}, buzz: true });
// s053 — who saw the beginning? who saw the whole thing?
blueprint('s053', 'WHO SAW WHAT?', (g, t, info) => { const tw = tk('whole', info); const y = 0, x0 = -640, x1 = 640, xa = -150, xc = 60;
  g.fillStyle = alpha(BP.line, 0.15); rr(g, x0, y - 40, x1 - x0, 80, 20); g.fill(); g.fillStyle = alpha(BP.red, 0.6); rr(g, xc, y - 40, x1 - xc, 80, 20); g.fill();
  seg(g, [[xa, y - 80], [xa, y + 80]], 6, BP.gold); text(g, 'ALARM', xa, y - 110, { size: 36, color: BP.gold, font: FONTS.title });
  text(g, 'THE BEGINNING', (x0 + xa) / 2, y + 4, { size: 36, color: BP.cream, font: FONTS.title }); text(g, 'THE CLIP', (xc + x1) / 2, y + 4, { size: 40, color: '#fff', font: FONTS.title });
  text(g, `${count(t, 0.3, 1.2, 0)} people`, (x0 + xa) / 2, y + 110, { size: 40, color: BP.line, font: FONTS.ui, weight: 900 }); text(g, `${Number(count(t, 0.3, 1.6, 40000)).toLocaleString('en-US')} people`, (xc + x1) / 2, y + 110, { size: 40, color: BP.red, font: FONTS.ui, weight: 900 });
  if (t > tw) { const p = ease.out(prog(t, tw, tw + 0.5)); g.strokeStyle = BP.gold; g.lineWidth = 6; g.setLineDash([16, 12]); g.strokeRect(x0 - 20, y - 70, (x1 - x0 + 40) * p, 140); g.setLineDash([]); if (p > 0.9) text(g, 'THE WHOLE THING: NOBODY', 0, y + 230, { size: 52, color: BP.gold, font: FONTS.title }); } });
