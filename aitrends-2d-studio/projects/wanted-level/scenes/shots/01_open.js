// ACT 1 · FIVE STARS (cold open) + the rules (s001–s022)
import { E, V, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, veil } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, tk, Q, POSES, ink, box, chunky, stamp, YEL, INK, toonFace, OUTFIT } from '../lib/q.js';
import { cm, W, blueprint, BP, bpEye, bpBrain, tick, cross, pill, rewind, sirenWash, hud, star, wanted } from '../lib/w.js';
import { van, barrier, post, phoneProp, stall } from '../sets/sets3.js';

// ---- shared plaza pieces ----
export const FEST = { time: 'dusk' };
export const NOON = { time: 'noon', crowd: false };
// the van on the access road; u = 0 bottom of the slope .. 1 top. Drawn at the slope's depth.
export const SLOPE = (u) => { const x = E.W / 2 + 360 + u * 2600, y = (GY) => GY - u * 760; return [x, y]; };
export const vanOn = (uFn, o = {}) => ({ type: 'fn', d: 0.72, draw: (g, GY, M, t) => { const u = typeof uFn === 'function' ? uFn(t) : uFn; const [x, y] = SLOPE(u); van(g, x, y(GY) + 4, o.s ?? 0.8, -0.284 * clamp(u / 0.12), { wheel: -t * 3, door: o.door, lights: o.lights }); } });
export const barrierFg = (x, n = 3, d = 1.03) => ({ type: 'fn', d, draw: (g, GY) => barrier(g, E.W / 2 + x, GY + 20, n, 300) });
export const notes = (g, t, cut = 99) => { for (let k = 0; k < 6; k++) { const ph = (t * 0.5 + k / 6) % 1; const a = Math.sin(ph * Math.PI) * clamp((cut - t) / 0.1); if (a > 0) text(g, k % 2 ? '♪' : '♫', E.W * (0.12 + k * 0.15), E.H * 0.5 - ph * 300, { size: 64, color: alpha('#fff4c8', a), font: FONTS.ui }); } };
export const M5 = (o = {}) => W(5, 'MAX', { flash: true, ...o });

// s001 — Five stars. Above your head. (black, stars slam in, light comes up)
fc('s001', 'plaza', 'MAX', [[0, 'scared'], [1.3, 'shocked']], { setOpt: { ...FEST, crowdE: 'shocked', sirens: 0.5 }, x: 0, look: [0, -0.4], push: 0.08,
  fx: [W([[0, 0], [0.05, 1], [0.22, 2], [0.39, 3], [0.56, 4], [0.73, 5]], 'MAX', { flash: true, R: 58 })],
  under: (g, t) => {}, over: (g, t) => { const a = clamp(1 - (t - 0.9) / 0.6); if (a > 0) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = alpha('#000', 0.85 * a); g.fillRect(0, 0, E.W, E.H); g.restore(); } } });
// s002 — every person in the plaza can see them
st('s002', 'plaza', { ...FEST, crowdE: 'shocked', look: [0, -0.6] }, [{ c: 'MAX', x: 0, f: 1, pose: 'handsOnHead', e: 'scared', look: [0, -0.5] }],
  { s: 2.0, cam: cm(1.0, 1.06, 0, 0), fx: [M5({ R: 34 })], over: (g, t) => { const R = rng(4); for (let i = 0; i < 9; i++) { const p = ease.out(prog(t, 0.4 + i * 0.12, 0.9 + i * 0.12)); if (p > 0) phoneProp(g, R() * E.W, E.H + 60 - p * (220 + R() * 160), 1.3, true, t + i); } } });
// s003 — a siren cuts through the music
st('s003', 'plaza', { ...FEST, sirens: 1, crowdE: 'scared' }, [{ c: 'MAX', x: -100, f: 1, pose: 'stand', e: 'shocked', look: [1, 0] }],
  { s: 2.0, cam: cm(1.05, 1.1, -40, 40), fx: [M5({ R: 34 })], over: (g, t) => { notes(g, t, 0.35); if (t > 0.35) stamp(g, t, 'WEE-OOO', { at: 0.35, size: 80, color: '#ff6a6a', x: E.W * 0.78, y: E.H * 0.2, rot: 0.08 }); } });
// s004 — Leo behind a steel barrier
st('s004', 'plaza', { ...FEST, sirens: 0.5, crowdE: 'scared' }, [{ c: 'LEO', x: 120, f: -1, pose: { ...POSES.stand, eF: [34, -140], hF: [70, -130], eB: [28, -138], hB: [64, -128] }, e: 'scared', look: [-1, 0] }],
  { props: [barrierFg(-350, 3)], cam: cm(1.4, 1.46, 60, 80), fx: [], over: (g, t) => { g.save(); g.translate(260, E.H - 140); pill(g, 0, 0, 'LEO', { color: '#ff6a5a', size: 44 }); g.restore(); } });
// s005 — the van rolling down the hill toward the crowd
st('s005', 'plaza', { ...FEST, sirens: 0.4, crowdE: 'scared' }, [{ c: 'MAX', x: -600, f: 1, pose: 'stand', e: 'shocked', look: [1, -0.3], s: 1.7 }],
  { props: [vanOn((t) => 0.26 - t * 0.03)], cam: cm(0.9, 0.96, 450, 500), fx: [M5()],
    over: (g, t) => { const p = ease.inOut(prog(t, 0.3, 2.4)); g.save(); g.setLineDash([24, 18]); g.lineDashOffset = -t * 60; g.strokeStyle = alpha('#ff5a5a', 0.9); g.lineWidth = 9; g.beginPath(); g.moveTo(E.W * 0.82, E.H * 0.36); g.lineTo(lerp(E.W * 0.82, E.W * 0.3, p), lerp(E.H * 0.36, E.H * 0.72, p)); g.stroke(); g.restore(); if (p > 0.95) { pill(g, E.W * 0.28, E.H * 0.6, 'CROWD', { color: '#ff5a5a', size: 38 }); } } });
// s006 — Security shouts your name
st('s006', 'plaza', { ...FEST, sirens: 0.6, crowdE: 'scared' }, [{ c: 'GUARD', x: 160, f: -1, pose: 'point', e: 'angry', look: [-1, -0.1] }],
  { cam: cm(1.45, 1.5, 100, 120), off: {}, fx: [['rings', 'GUARD']] });
// s007 — you could run
fc('s007', 'plaza', 'MAX', 'nervous', { setOpt: { ...FEST, sirens: 0.4 }, x: 120, look: [[0, [-1, 0]], [0.6, [-1, 0.2]]], fx: [M5({ R: 40 })],
  over: (g, t) => { const p = ease.outBack(prog(t, 0.2, 0.5)); if (p <= 0) return; g.save(); g.translate(E.W * 0.2, E.H * 0.55); g.scale(p, p); poly(g, [[-140, 0], [-40, -90], [-40, -40], [120, -40], [120, 40], [-40, 40], [-40, 90]], alpha('#5fd39a', 0.9)); text(g, 'RUN', 30, 4, { size: 54, color: INK, font: FONTS.title }); g.restore(); } });
// s008 — you could hide (choice wheel)
ins('s008', 'plaza', FEST, (g, t) => { toonFace(g, 0, 40, 230, { outfit: OUTFIT.MAX, expr: 'nervous', look: [Math.sin(t * 6), 0] }); const opts = [['RUN', '#5fd39a'], ['HIDE', '#8ad0ff'], ['???', YEL]];
  opts.forEach(([s, c], i) => { const a = t * 2.2 + i * (Math.PI * 2 / 3), x = Math.cos(a) * 430, y = Math.sin(a) * 260 + 20; pill(g, x, y, s, { color: c, size: 56, a: ease.out(prog(t, i * 0.1, 0.3 + i * 0.1)) }); }); }, { veilA: 0.55, z: 0.95 });
// s009 — but the van keeps coming (tyre close-up)
ins('s009', 'plaza', FEST, (g, t) => { g.fillStyle = '#5a4a44'; g.fillRect(-1200, 300, 2400, 400); for (let i = -10; i < 12; i++) { const x = ((i * 150 - t * 160) % 1800) - 900; ink(g, () => rr(g, x, 300, 140, 60, 10), '#7a6a5a', 3); }
  ink(g, () => rr(g, -700, -560, 1400, 520, 30), '#f2f2f6', 8); g.fillStyle = '#e04a3a'; g.fillRect(-700, -260, 1400, 60);
  const a = -t * 2.4; circle(g, 0, 60, 260, INK); circle(g, 0, 60, 120, '#8a8a96'); for (let k = 0; k < 5; k++) seg(g, [[0, 60], [Math.cos(a + k * 1.26) * 110, 60 + Math.sin(a + k * 1.26) * 110]], 14, INK); circle(g, 0, 60, 26, '#c8c8d0');
  FX.speedLines(g, t, { count: 20, a: 0.08 }); }, { veilA: 0.3, z: 0.85, push: 0.12 });
// s010 — and the stars keep flashing (freeze)
fc('s010', 'plaza', 'MAX', 'shocked', { setOpt: { ...FEST, sirens: 0.6 }, x: -100, look: [0.6, -0.2], push: 0.04, fx: [M5({ R: 46 })],
  over: (g, t) => { veil(g, '#7fb8ff', 0.1); FX.drops(g, t * 0.05, { count: 60, rMin: 2, rMax: 8, seed: 7, color: '#ffe0a0' }); pill(g, E.W - 300, 110, '★★★★★', { color: '#ffd23a', size: 44 }); } });
// s011 — three hours earlier (rewind to noon)
st('s011', 'plaza', { ...NOON, crowd: true }, [{ c: 'MAX', x: 0, f: 1, walk: [200, -100, 0, 1], e: 'neutral' }],
  { cam: cm(1.0, 1.0, 0, -60), over: (g, t) => { rewind(g, t, clamp(1 - t / 0.9)); stamp(g, t, 'THREE HOURS EARLIER', { at: 0.15, size: 80, color: '#fff', y: E.H * 0.2 }); } });
// s012 — choosing lunch
st('s012', 'plaza', { ...NOON, truck: true, truckX: 380 }, [{ c: 'MAX', x: -260, f: 1, pose: 'think', e: 'thinking', look: [1, -0.4] }],
  { cam: cm(1.3, 1.35, 60, 60), over: (g, t, info, { heads }) => { const h = heads.MAX; if (!h) return; const hr = h[2] / 4.1, x = h[0] + 260, y = h[1] - hr * 2.6; for (let k = 0; k < 3; k++) circle(g, h[0] + 70 + k * 40, h[1] - hr * (1.2 + k * 0.35), 8 + k * 5, '#fff');
    ink(g, () => { g.beginPath(); g.ellipse(x, y, 190, 120, 0, 0, 7); }, '#fff', 5); const burger = Math.floor(t * 2.5) % 2 === 0;
    if (burger) { ink(g, () => { g.beginPath(); g.ellipse(x, y - 20, 90, 46, 0, Math.PI, 0); g.closePath(); }, '#d8902a', 4); g.fillStyle = '#5a3a1a'; g.fillRect(x - 92, y - 14, 184, 26); g.fillStyle = '#5ac04a'; g.fillRect(x - 96, y + 10, 192, 10); ink(g, () => rr(g, x - 90, y + 18, 180, 30, 12), '#d8902a', 4); }
    else { ink(g, () => { g.beginPath(); g.arc(x, y + 30, 100, Math.PI, 0); g.closePath(); }, '#f2c86a', 4); for (let k = 0; k < 5; k++) circle(g, x - 60 + k * 30, y - 20 - Math.sin(k) * 10, 14, ['#5ac04a', '#e04a3a', '#fff'][k % 3]); }
    text(g, burger ? 'BURGER?' : 'TACOS?', x, y + 100, { size: 34, color: INK, font: FONTS.title }); } });
// s013 — your name is Max
st('s013', 'plaza', { ...NOON, truck: true, truckX: 600 }, [{ c: 'MAX', x: -180, f: 1, pose: { ...POSES.stand, eF: [24, -150], hF: [40, -176] }, e: 'happy', look: [1, 0] }, { c: 'LEO', x: 160, f: -1, pose: { ...POSES.stand, eF: [36, -140], hF: [70, -150] }, e: 'smirk', look: [-1, 0.3] }],
  { cam: cm(1.35, 1.4, 0, 0), over: (g, t) => { const p = ease.outBack(prog(t, 0.2, 0.5)); if (p > 0) { g.save(); g.translate(260, 200); g.scale(p, p); pill(g, 0, 0, 'MAX', { color: YEL, size: 64 }); g.restore(); } } });
// s014 — and today the world gives you a wanted level (shimmer gathers)
st('s014', 'plaza', { ...NOON, truck: true, truckX: 600 }, [{ c: 'MAX', x: -100, f: 1, pose: { ...POSES.stand, eF: [24, -150], hF: [40, -176] }, e: 'happy', look: [1, 0] }],
  { cam: cm(1.5, 1.6, -40, -40), fx: [['shimmer', 'MAX'], W(0, 'MAX', { slots: true, from: 'level' })] });
// s015 — not on a screen (the HUD stars fly out of a game screen)
ins('s015', 'plaza', NOON, (g, t) => { ink(g, () => rr(g, -620, -380, 1240, 700, 30), '#16161e', 10); g.fillStyle = '#2a3a5a'; g.fillRect(-580, -340, 1160, 620); g.fillStyle = '#4a5a3a'; g.fillRect(-580, 120, 1160, 160); for (let k = 0; k < 5; k++) g.fillRect(-500 + k * 240, -100, 160, 220);
  const fly = ease.in(prog(t, 0.4, 1.2)); for (let i = 0; i < 5; i++) { const x0 = 300 + i * 52, y0 = -290; const x = lerp(x0, -400 + i * 200, fly), y = lerp(y0, -100 + Math.sin(i) * 60, fly), R = lerp(20, 110, fly); g.save(); if (fly === 0) { g.strokeStyle = '#ffd23a'; } star(g, x, y, R, '#ffd23a', { a: 0.5 + 0.5 * fly }); g.restore(); }
  text(g, 'GAME', -460, -290, { size: 36, color: alpha('#fff', 0.5), font: FONTS.title }); }, { veilA: 0.5, z: 0.9 });
// s016 — over your actual head (outlines land; Leo notices)
st('s016', 'plaza', { ...NOON, truck: true, truckX: 600 }, [{ c: 'MAX', x: -180, f: 1, pose: { ...POSES.stand, eF: [24, -150], hF: [40, -176] }, e: 'happy', look: [1, 0] }, { c: 'LEO', x: 170, f: -1, pose: 'stand', e: [[0, 'neutral'], [0.8, 'shocked']], look: [[0, [-1, 0]], [0.8, [-0.5, -0.8]]] }],
  { cam: cm(1.35, 1.4, 0, 0), fx: [W(0, 'MAX', { slots: true })] });
// s017 / s018 — THE SCALE
const SCALE = [['RISK', 'One'], ['SOMEONE MIGHT GET HURT', 'Two'], ['DANGER SPREADS', 'Three'], ['SERIOUS THREAT', 'Four'], ['EVERYONE EXPECTS THE WORST', 'Five']];
const scaleCard = (shown) => (g, t, info) => { SCALE.forEach(([lab, w], i) => { if (i >= shown[1]) { for (let k = 0; k <= i; k++) starPathDim(g, -560 + k * 74, -300 + i * 140); return; }
    const t0 = i < shown[0] ? -1 : (info.wt(w) ?? 0.3 + (i - shown[0]) * 1.2); const y = -300 + i * 140;
    if (t < t0) { for (let k = 0; k <= i; k++) starPathDim(g, -560 + k * 74, y); return; }
    const p = t0 < 0 ? 1 : ease.outBack(prog(t, t0, t0 + 0.35)), a = t0 < 0 ? 1 : clamp((t - t0) / 0.2);
    for (let k = 0; k <= i; k++) star(g, -560 + k * 74, y, 30 * (k === i ? p : 1), i >= 4 ? (Math.floor(t * 4) % 2 ? '#ff3a3a' : '#ffd23a') : i >= 2 ? '#ff9a2a' : '#ffd23a', { glow: false });
    text(g, lab, -140, y + 4, { size: 48, color: i >= 4 ? '#ff6a6a' : BP.cream, font: FONTS.title, align: 'left', alpha: a }); }); };
function starPathDim(g, x, y) { g.strokeStyle = alpha('#bfe4ff', 0.35); g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 13 : 30; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.stroke(); }
blueprint('s017', 'THE WANTED SCALE', (g, t, info) => scaleCard([0, 3])(g, t, { ...info, wt: (w) => tk(w, info) }));
blueprint('s018', 'THE WANTED SCALE', (g, t, info) => scaleCard([3, 5])(g, t, { ...info, wt: (w) => tk(w, info) }), {});
// s019 — the rule: the meter reacts to what people SEE, not what you MEANT
blueprint('s019', 'THE RULE', (g, t, info) => { const ts = tk('see', info), tm = tk('meant', info);
  bpEye(g, -420, -140, 1.3); text(g, 'WHAT PEOPLE SEE', -420, -20, { size: 40, color: BP.cream, font: FONTS.title });
  wanted(g, 380, -40, 46, 3, t, { slots: true, flash: false }); text(g, 'THE METER', 380, 60, { size: 40, color: BP.gold, font: FONTS.title });
  const p = ease.inOut(prog(t, 0.3, 1.2)); g.save(); g.strokeStyle = BP.green; g.lineWidth = 8; g.setLineDash([20, 14]); g.lineDashOffset = -t * 50; g.beginPath(); g.moveTo(-280, -120); g.lineTo(lerp(-280, 220, p), lerp(-120, -60, p)); g.stroke(); g.restore(); tick(g, -30, -100, 1, (t - ts) / 0.3);
  if (t > tm - 0.2) { const a = clamp((t - tm + 0.2) / 0.3); g.save(); g.globalAlpha = a; bpBrain(g, -420, 230, 1.1, alpha(BP.line, 0.6)); text(g, 'WHAT YOU MEANT', -420, 340, { size: 40, color: alpha(BP.cream, 0.6), font: FONTS.title }); g.strokeStyle = alpha(BP.red, 0.8); g.lineWidth = 8; g.setLineDash([20, 14]); g.beginPath(); g.moveTo(-290, 200); g.lineTo(-60, 120); g.stroke(); g.restore(); cross(g, -60, 120, 1, (t - tm) / 0.3); } });
// s020 — it cannot read your mind (scanner)
ins('s020', 'plaza', NOON, (g, t) => { toonFace(g, 0, 60, 280, { outfit: OUTFIT.MAX, expr: 'confused', look: [0, -0.4] }); const y = -280 + ((t * 1.4) % 1) * 640; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha('#5affc8', 0.18); g.fillRect(-420, y - 40, 840, 80); seg(g, [[-420, y], [420, y]], 5, alpha('#5affc8', 0.9)); g.restore();
  pill(g, 0, -420, 'MIND: NO SIGNAL', { color: '#ff6a6a', size: 50, a: clamp((t - 0.4) / 0.2) }); }, { veilA: 0.55, z: 0.9 });
// s021 — it only sees the moment (viewfinder snap)
ins('s021', 'plaza', NOON, (g, t, info) => { const ts = tk('moment', info); toonFace(g, 0, 40, 240, { outfit: OUTFIT.MAX, expr: t > ts ? 'shocked' : 'happy', look: [0.3, 0] });
  g.strokeStyle = '#fff'; g.lineWidth = 10; for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(sx * 420, sy * 260); g.lineTo(sx * 420, sy * 360); g.lineTo(sx * 320, sy * 360); g.stroke(); }
  circle(g, -380, -320, 12, Math.floor(t * 3) % 2 ? '#ff3a3a' : alpha('#ff3a3a', 0.3)); text(g, 'REC', -340, -318, { size: 30, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' });
  if (t > ts) { const a = clamp(1 - (t - ts) / 0.4); g.fillStyle = alpha('#fff', a); g.fillRect(-2000, -2000, 4000, 4000); pill(g, 0, 440, 'THE MOMENT', { color: YEL, size: 52 }); } }, { veilA: 0.7, z: 0.85, over: (g, t, info) => {} });
// s022 — TITLE
card('s022', (g, t) => { const R = rng(3); for (let i = 0; i < 5; i++) { const at = 0.25 + i * 0.12, p = ease.outBack(prog(t, at, at + 0.3)); if (p > 0) star(g, E.W / 2 - 360 + i * 180, E.H * 0.26, 70 * p, i >= 3 ? '#ff4a3a' : '#ffd23a'); }
  const a = ease.out(prog(t, 0, 0.4)); chunky(g, [['WHAT IF YOU HAD A', 96, '#fff']], E.W / 2, E.H * 0.5, { alpha: a }); chunky(g, [['WANTED LEVEL?', 150, YEL]], E.W / 2, E.H * 0.68, { alpha: a }); }, { bg: ['#140a1a', '#2a1030', '#4a1a2a'], glow: '#ff4a3a' });
