// ACT 5 · THE FESTIVAL (four, five stars, the math, the choice, the stop)  +  ACT 6 · THE REVEAL (s086–s131)
import { E, V, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, veil, linGrad } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, tk, Q, POSES, ink, box, chunky, stamp, YEL, INK, toonFace, OUTFIT } from '../lib/q.js';
import { cm, W, blueprint, BP, bpPerson, tick, cross, pill, star, wanted, count, hud, sirenWash } from '../lib/w.js';
import { van, barrier, post, balloon, phoneProp, monitorScene } from '../sets/sets3.js';
import { FEST, SLOPE, vanOn, notes } from './01_open.js';

// festival layout: barrier at the foot of the slope, two concrete posts, Leo by the barrier, the child just past him
const F = (o = {}) => ({ ...FEST, barrierX: 330, barrierN: 3, posts: [-260, 40], ...o });
const LEO_B = { c: 'LEO', x: 170, f: -1, pose: 'talk', e: 'laugh', look: [-1, 0] };
const KID = (o = {}) => ({ c: 'CHILD', x: -60, f: 1, pose: 'stand', e: 'smile', look: [-1, -0.3], ...o });
const kidBalloon = (x, yoff = -150, d = 1) => ({ type: 'fn', d, draw: (g, GY, M, t) => balloon(g, E.W / 2 + x + 26, GY + yoff, '#ff4a6a', t) });
const S3 = (o = {}) => W(3, 'MAX', o), S4 = (o = {}) => W(4, 'MAX', o), S5 = (o = {}) => W(5, 'MAX', { flash: true, ...o });
const U = (t, t0, t1, u0, u1) => lerp(u0, u1, ease.in(clamp((t - t0) / (t1 - t0))));

// ---- van cab interior (ins local coords) ----
function cab(g, t, o = {}) { const sh = o.shake ? Math.sin(t * 40) * 6 : 0; g.save(); g.translate(sh, 0);
  g.fillStyle = '#9ad0f0'; g.fillRect(-1000, -560, 2000, 760); // windscreen view
  g.fillStyle = '#5a4a6a'; g.fillRect(-1000, -120, 2000, 320); for (let i = 0; i < 12; i++) { const x = -900 + i * 160, s = 1 + (o.near || 0) * 0.8; circle(g, x, 0 - 40 * s, 30 * s, INK); g.fillStyle = ['#e04a3a', '#3a8ae0', '#c84aa0', '#e0a03a'][i % 4]; g.fillRect(x - 26 * s, -10 * s, 52 * s, 80 * s); }
  if (o.leo) { const lx = 120, ly = -60; circle(g, lx, ly - 70, 54, INK); g.fillStyle = '#d64a33'; g.beginPath(); g.arc(lx, ly - 84, 56, Math.PI, 0); g.fill(); g.fillStyle = '#2f6a8a'; g.fillRect(lx - 56, ly - 20, 112, 200); const tp = o.leo(t); circle(g, lx - 10 + tp * 10, ly + 30 + tp * 16, 26, INK); }
  ink(g, () => { g.beginPath(); g.moveTo(-1000, -560); g.lineTo(1000, -560); g.lineTo(1000, -470); g.lineTo(-1000, -440); g.closePath(); }, '#2a2a30', 0); // roof
  g.fillStyle = '#2a2a30'; g.fillRect(-1000, 200, 2000, 400); g.fillStyle = '#3a3a44'; g.fillRect(-1000, 180, 2000, 40);
  g.save(); g.translate(-220, 330); g.rotate(o.wheel ? o.wheel(t) : Math.sin(t * 3) * 0.2); g.strokeStyle = '#141418'; g.lineWidth = 40; g.beginPath(); g.arc(0, 0, 240, 0, 7); g.stroke(); seg(g, [[-240, 0], [240, 0]], 30, '#141418'); seg(g, [[0, 0], [0, 240]], 30, '#141418'); g.restore();
  // handbrake
  const hb = o.brake ? o.brake(t) : 0; g.save(); g.translate(520, 470); g.rotate(-0.6 - hb * 0.7); box(g, -20, -260, 40, 260, '#4a4a54', 14, 5); box(g, -36, -300, 72, 80, '#ff4a4a', 20, 5); g.restore();
  if (o.reach) { const p = o.reach(t); seg(g, [[900, 700], [lerp(900, 560, p), lerp(700, 260 - hb * 120, p)]], 70, '#ffc61a'); circle(g, lerp(900, 560, p), lerp(700, 260 - hb * 120, p), 44, '#141418'); }
  if (o.sparks) { const R = rng(Math.floor(t * 30)); for (let i = 0; i < 18; i++) { const a = -Math.PI / 2 + (R() - 0.5) * 2, L = 60 + R() * 160; seg(g, [[-700, 560], [-700 + Math.cos(a) * L, 560 + Math.sin(a) * L]], 5, alpha('#ffd23a', 0.9)); } }
  g.restore(); }

// s086 — then the festival happens
st('s086', 'plaza', F(), [], { s: 2.0, cam: cm(0.9, 0.98, -300, 0), over: (g, t) => notes(g, t) });
// s087 — helping Leo at a street fair
st('s087', 'plaza', F(), [{ c: 'MAX', x: -260, f: 1, walk: [-700, -260, 0, 1.4], prop: { type: 'crate' }, pose: 'holdFront', e: 'smile', look: [1, 0] }, { ...LEO_B, f: -1, e: 'happy', pose: 'wave' }, KID({ x: -40, d: 0.96 })], { props: [kidBalloon(-40)], s: 2.0, cam: cm(1.1, 1.14, -100, -60), fx: [S3({ flash: false })] });
// s088 — an unattended van starts rolling down the access road
st('s088', 'plaza', F(), [], { props: [vanOn((t) => U(t, 0.6, 3.8, 0.62, 0.48), { lights: false })], s: 2.0, cam: cm(0.85, 0.9, 1700, 1500),
  over: (g, t) => { if (t > 0.5 && t < 0.9) stamp(g, t, 'CLUNK', { at: 0.5, size: 70, color: '#fff', x: E.W * 0.7, y: E.H * 0.2 }); if (t > 1.4) pill(g, E.W * 0.5, E.H * 0.15, 'NOBODY INSIDE', { color: '#ff6a6a', size: 40 }); } });
// s089 — top-down: straight toward the crowd
auto('s089', { draw(g, t, info) { g.fillStyle = '#7a7a86'; g.fillRect(0, 0, E.W, E.H); g.fillStyle = '#5a5a66'; g.beginPath(); g.moveTo(E.W, 0); g.lineTo(E.W, 380); g.lineTo(E.W * 0.55, E.H * 0.62); g.lineTo(E.W * 0.48, E.H * 0.48); g.closePath(); g.fill();
  text(g, 'SLOPE', E.W * 0.82, 150, { size: 40, color: '#fff', font: FONTS.title, rot: 0.4 });
  const R = rng(3); for (let i = 0; i < 40; i++) { const x = 120 + R() * E.W * 0.42, y = E.H * 0.42 + R() * E.H * 0.5; circle(g, x, y, 20, ['#e04a3a', '#3a8ae0', '#c84aa0', '#e0a03a', '#3aa060'][i % 5]); circle(g, x, y, 10, INK); }
  for (let k = 0; k < 3; k++) box(g, E.W * 0.44 + k * 40, E.H * 0.6 + k * 60, 30, 70, '#d8d4ca', 4, 4); // barrier
  const p = ease.in(prog(t, 0.1, info.dur)), x = lerp(E.W * 0.92, E.W * 0.6, p), y = lerp(E.H * 0.1, E.H * 0.5, p);
  g.save(); g.setLineDash([24, 18]); g.lineDashOffset = -t * 80; g.strokeStyle = '#ff4a4a'; g.lineWidth = 10; g.beginPath(); g.moveTo(x, y); g.lineTo(E.W * 0.3, E.H * 0.78); g.stroke(); g.restore();
  g.save(); g.translate(x, y); g.rotate(2.45); box(g, -90, -50, 180, 100, '#f4f2ee', 16, 5); box(g, 40, -44, 40, 88, '#7ab8e0', 8, 3); g.restore();
  poly(g, [[E.W * 0.3 - 40, E.H * 0.78 - 30], [E.W * 0.3 + 10, E.H * 0.78 + 40], [E.W * 0.3 + 40, E.H * 0.78 - 30]], '#ff4a4a');
  pill(g, E.W * 0.22, E.H * 0.15, 'THE CROWD', { color: '#ffd23a', size: 40 }); } });
// s090 — Leo near the barrier
st('s090', 'plaza', F(), [{ ...LEO_B }, { c: 'VENDOR', x: -120, f: 1, pose: 'talk', e: 'laugh', look: [1, 0] }], { cam: cm(1.4, 1.45, 120, 140), fx: [['laugh', 'LEO', { n: 3 }]] });
// s091 — a child just beyond him
st('s091', 'plaza', F(), [KID({ x: -20 }), { ...LEO_B, x: 260, d: 0.97 }], { props: [kidBalloon(-20)], cam: cm(1.55, 1.6, 60, 40), fx: [['shimmer', 'CHILD']] });
// s092 — you see everything (time freezes)
fc('s092', 'plaza', 'MAX', 'shocked', { setOpt: F(), x: -100, look: [1, -0.2], push: 0.1, fx: [S3()], over: (g, t) => { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(120,170,255,.45)'; g.fillRect(0, 0, E.W, E.H); g.restore(); const R = rng(9); for (let i = 0; i < 40; i++) circle(g, R() * E.W, R() * E.H, 2 + R() * 4, alpha('#fff', 0.5)); text(g, '▌▌', E.W - 150, 110, { size: 50, color: '#fff', font: FONTS.ui, weight: 900 }); } });
// s093 — the crowd sees you running
st('s093', 'plaza', F({ crowdE: 'shocked', look: [1, 0] }), [{ c: 'MAX', x: 0, f: 1, walk: [-700, 300, 0, 1.7], run: true, e: 'grit' }], { s: 2.0, cam: cm(1.05, 1.1, -200, 100), fx: [S3(), ['speed']] });
// s094 — you vault the barrier
st('s094', 'plaza', F(), [{ c: 'MAX', x: 330, f: 1, xk: [[0, 100], [0.9, 560]], yk: [[0, 0], [0.45, -170], [0.9, 0]], pose: [[0, 'ready'], [0.25, 'jump'], [0.8, 'ready']], e: 'grit', look: [1, 0] }], { cam: cm(1.3, 1.34, 330, 360), fx: [S3(), ['speed']] });
// s095 — four stars (red)
st('s095', 'plaza', F(), [{ c: 'MAX', x: 600, f: 1, pose: 'ready', e: 'determined', look: [1, -0.3] }], { cam: { ...cm(1.5, 1.56, 600, 600), shake: [0.25, 10] }, fx: [W([[0, 3], ['Four', 4]], 'MAX', { R: 44 })], over: (g, t, info) => { sirenWash(g, t, 0.6); hud(g, t, t > tk('Four', info) ? 4 : 3, { popT: t - tk('Four', info) }); } });
// s096 — climb through the driver's door, five stars
st('s096', 'plaza', F({ sirens: 0.4 }), [{ c: 'MAX', x: 0, f: 1, xk: [[0, 700], [2.2, 1000]], yk: [[0, 0], [2.2, -150]], pose: [[0, 'reach'], [1.2, 'jump']], e: 'grit', look: [1, -0.4], d: 0.74, s: 2.0 }],
  { props: [vanOn(0.42, { door: 1 })], cam: cm(0.95, 1.0, 1100, 1200), fx: [W([[0, 4], ['five', 5]], 'MAX', { R: 40, flash: true })], over: (g, t, info) => { sirenWash(g, t); hud(g, t, t > tk('five', info) ? 5 : 4, { popT: t - tk('five', info) }); } });
// s097 — security turns
st('s097', 'plaza', F({ sirens: 0.6 }), [{ c: 'GUARD', x: 0, f: [[0, -1], [0.3, 1]], pose: [[0, 'stand'], [0.4, 'point']], e: 'angry', look: [1, -0.2] }], { cam: cm(1.5, 1.55, 0, 0), fx: [['exclaim', 'GUARD', { at: 0.3 }]] });
// s098 — phones rise
st('s098', 'plaza', F({ sirens: 0.5, crowdE: 'shocked', look: [1, -0.3] }), [], { s: 2.0, cam: cm(1.15, 1.2, -500, -500), over: (g, t) => { const R = rng(11); for (let i = 0; i < 16; i++) { const p = ease.outBack(prog(t, i * 0.04, 0.4 + i * 0.04)); if (p > 0) phoneProp(g, 60 + R() * (E.W - 120), E.H + 80 - p * (260 + R() * 260), 1.4, true, t + i); } } });
// s099 — "He's stealing the truck!"
st('s099', 'plaza', F({ sirens: 0.5, crowdE: 'angry', look: [1, -0.3] }), [{ c: 'YELLER', x: 0, f: 1, pose: 'point', e: 'angry', look: [1, -0.3] }], { cam: cm(1.5, 1.55, 0, 0), fx: [['rings', 'YELLER']] });
// s100 — inside the van: reaching for the handbrake
ins('s100', 'plaza', F(), (g, t) => { cab(g, t, { near: t / 2.8, reach: (t) => 0.4 + 0.3 * Math.sin(t * 3) ** 2, shake: true }); }, { veilA: 0, z: 0.9, push: 0.08, over: (g, t) => hud(g, t, 5) });
// s101 — what people see, not why
blueprint('s101', 'THE RULE HASN\'T CHANGED', (g, t, info) => { const tw = tk('why', info);
  box(g, -680, -220, 600, 420, alpha('#0a1e38', 0.85), 30, 4); text(g, 'WHAT PEOPLE SEE', -380, -160, { size: 42, color: BP.gold, font: FONTS.title }); wanted(g, -380, -20, 46, 5, t, { flash: true }); bpPerson(g, -380, 170, 0.8, BP.line);
  const a = t > tw ? 0.35 + 0.15 * Math.sin(t * 4) : 0.2; g.save(); g.globalAlpha = a; box(g, 80, -220, 600, 420, alpha('#0a1e38', 0.85), 30, 4); text(g, "WHY YOU'RE DOING IT", 380, -160, { size: 42, color: BP.cream, font: FONTS.title }); text(g, '?', 380, 40, { size: 180, color: BP.line, font: FONTS.title }); g.restore();
  if (t > tw) { text(g, 'NOT SHOWN', 380, 260, { size: 46, color: BP.red, font: FONTS.title, alpha: clamp((t - tw) / 0.3) }); } });
// s102 — speedometer to 80 km/h
blueprint('s102', 'THE VAN PICKS UP SPEED', (g, t, info) => { const te = tk('eighty', info), v = 80 * ease.inOut(prog(t, 0.3, Math.max(0.6, te + 0.4))); const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, a = lerp(a0, a1, v / 120);
  g.strokeStyle = BP.line; g.lineWidth = 10; g.beginPath(); g.arc(0, 60, 280, a0, a1); g.stroke(); for (let k = 0; k <= 12; k++) { const aa = lerp(a0, a1, k / 12); seg(g, [[Math.cos(aa) * 250, 60 + Math.sin(aa) * 250], [Math.cos(aa) * 280, 60 + Math.sin(aa) * 280]], k % 2 ? 4 : 8, BP.line); }
  g.strokeStyle = BP.red; g.lineWidth = 14; g.beginPath(); g.arc(0, 60, 280, lerp(a0, a1, 80 / 120), lerp(a0, a1, 1)); g.stroke();
  seg(g, [[0, 60], [Math.cos(a) * 240, 60 + Math.sin(a) * 240]], 12, BP.gold); circle(g, 0, 60, 26, BP.gold); text(g, `${Math.round(v)}`, 0, 200, { size: 110, color: BP.cream, font: FONTS.title }); text(g, 'km/h', 0, 270, { size: 40, color: BP.line, font: FONTS.ui, weight: 900 }); });
// s103 — 22 metres every second
blueprint('s103', 'EVERY SECOND', (g, t, info) => { const tt = tk('twenty-two', info), p = ease.inOut(prog(t, 0.2, 1.4)); const x0 = -700, x1 = 700;
  for (let m = 0; m <= 22; m++) { const x = lerp(x0, x1, m / 22); seg(g, [[x, 120], [x, m % 5 ? 140 : 160]], 4, BP.line); if (m % 5 === 0 || m === 22) text(g, `${m}m`, x, 200, { size: 28, color: BP.line, font: FONTS.ui, weight: 900 }); } seg(g, [[x0, 120], [x1, 120]], 4, BP.line);
  const vx = lerp(x0, x1, (p * 1) % 1.0001); g.save(); g.translate(vx, 70); box(g, -90, -60, 180, 100, '#f4f2ee', 16, 5); circle(g, -50, 40, 20, INK); circle(g, 50, 40, 20, INK); g.restore();
  g.save(); g.translate(0, -180); g.strokeStyle = BP.line; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 80, 0, 7); g.stroke(); const ca = -Math.PI / 2 + p * Math.PI * 2; seg(g, [[0, 0], [Math.cos(ca) * 64, Math.sin(ca) * 64]], 8, BP.gold); g.restore(); text(g, '1 SECOND', 200, -180, { size: 40, color: BP.gold, font: FONTS.title, align: 'left' });
  if (t > tt) text(g, '22+ METRES', 0, 330, { size: 70, color: BP.red, font: FONTS.title, alpha: clamp((t - tt) / 0.3) }); });
// s104 — perceive → react → brake = 1.5 s
blueprint('s104', 'NHTSA: REACTION TIME', (g, t, info) => { const steps = [['PERCEIVE', 'perceive', BP.line], ['REACT', 'react', BP.gold], ['BRAKE', 'brakes.', BP.red]];
  steps.forEach(([s, w, c], i) => { const tt = tk(w, info), a = clamp((t - tt + 0.15) / 0.3), x = -520 + i * 520; if (a <= 0) return; g.save(); g.globalAlpha = a; box(g, x - 200, -120, 400, 160, alpha('#0a1e38', 0.9), 30, 4); g.strokeStyle = c; g.lineWidth = 5; rr(g, x - 200, -120, 400, 160, 30); g.stroke(); text(g, s, x, -36, { size: 52, color: c, font: FONTS.title }); if (i < 2) poly(g, [[x + 220, -60], [x + 300, -40], [x + 220, -20]], BP.line); g.restore(); });
  const th = tk('half', info); if (t > th) { const p = ease.out(prog(t, th, th + 1)); box(g, -720, 120, 1440 * p, 40, alpha(BP.gold, 0.8), 20, 0); text(g, `≈ ${(1.5 * p).toFixed(1)} SECONDS`, 0, 260, { size: 70, color: BP.gold, font: FONTS.title }); } });
// s105 — 33 m before braking even begins
blueprint('s105', 'BEFORE BRAKING EVEN BEGINS', (g, t, info) => { const tt = tk('thirty-three', info), p = ease.inOut(prog(t, 0.2, Math.max(0.5, tt + 0.6)));
  const x0 = -700, w = 1400 * 33 / 67; box(g, x0, -40, w * p, 80, alpha(BP.gold, 0.85), 20, 4); text(g, `${Math.round(33 * p)} m`, x0 + w * p / 2, 2, { size: 52, color: INK, font: FONTS.title }); text(g, 'REACTION DISTANCE', x0, -90, { size: 34, color: BP.gold, font: FONTS.title, align: 'left' });
  g.save(); g.translate(x0 + w * p, -100); box(g, -70, -50, 140, 80, '#f4f2ee', 14, 4); g.restore(); seg(g, [[x0, 80], [700, 80]], 4, alpha(BP.line, 0.5)); text(g, 'NO BRAKES YET', 0, 220, { size: 44, color: BP.red, font: FONTS.title, alpha: 0.6 + 0.4 * Math.sin(t * 5) }); });
// s106 — total stopping distance ≈ 67 m
blueprint('s106', 'FULL STOPPING DISTANCE', (g, t, info) => { const tt = tk('sixty-seven', info), p = ease.inOut(prog(t, 1.0, Math.max(1.5, tt)));
  const x0 = -700, W1 = 1400 * 33 / 67, W2 = 1400 * 34 / 67; box(g, x0, -40, W1, 80, alpha(BP.gold, 0.85), 20, 4); text(g, 'REACT 33 m', x0 + W1 / 2, 2, { size: 40, color: INK, font: FONTS.title });
  box(g, x0 + W1, -40, W2 * p, 80, alpha(BP.red, 0.85), 20, 4); if (p > 0.5) text(g, 'BRAKE ~34 m', x0 + W1 + W2 * p / 2, 2, { size: 40, color: '#fff', font: FONTS.title });
  text(g, '50 MPH EXAMPLE', 0, -140, { size: 40, color: BP.line, font: FONTS.title }); if (t > tt) text(g, 'TOTAL ≈ 67 METRES', 0, 200, { size: 78, color: BP.cream, font: FONTS.title, alpha: clamp((t - tt) / 0.3), glow: 20, glowColor: alpha(BP.red, 0.6) }); });
// s107 — you have seconds (countdown ring)
ins('s107', 'plaza', F(), (g, t, info) => { cab(g, t, { near: 0.6, shake: true }); }, { veilA: 0, z: 0.9, push: 0.05, over: (g, t, info) => { const p = clamp(t / info.dur); g.save(); g.strokeStyle = alpha('#ff3a3a', 0.9); g.lineWidth = 30; g.beginPath(); g.arc(E.W / 2, E.H / 2, lerp(900, 420, p), 0, 7); g.stroke(); g.restore(); text(g, `${(3 - p * 1.4).toFixed(1)}s`, E.W / 2, E.H * 0.18, { size: 90, color: '#ff4a4a', font: FONTS.title, stroke: 8, strokeColor: INK }); hud(g, t, 5); } });
// s108 — through the windscreen: Leo taps his chest twice
ins('s108', 'plaza', F(), (g, t, info) => { const tc = tk('chest', info), tw = tk('twice.', info); cab(g, t, { near: 0.5, leo: (t) => (Math.abs(t - tc) < 0.12 || Math.abs(t - tw) < 0.12 ? 1 : 0) }); for (const a of [tc, tw]) { const ph = t - a; if (ph > 0 && ph < 1) { g.strokeStyle = alpha('#ffd23a', 1 - ph); g.lineWidth = 8; g.beginPath(); g.arc(110, -30, 60 + ph * 300, 0, 7); g.stroke(); } } }, { veilA: 0, z: 0.9, push: 0.1,
  over: (g, t, info) => { const tl = tk('Look', info); if (t > tl) text(g, 'LOOK AT ME.', E.W / 2, E.H * 0.16, { size: 70, color: '#ffe6a0', font: FONTS.title, glow: 24, glowColor: 'rgba(255,200,90,.8)', alpha: clamp((t - tl) / 0.3) }); } });
// s109 — the open door glows RUN
fc('s109', 'plaza', 'MAX', 'nervous', { setOpt: F(), x: 260, look: [[0, [-1, 0]], [1.0, [-1, 0.1]]], fx: [S5({ R: 38 })], over: (g, t) => { const a = 0.5 + 0.5 * Math.sin(t * 6); g.save(); box(g, 40, E.H * 0.2, 380, E.H * 0.7, alpha('#5fd39a', 0.25 + 0.2 * a), 20, 0); g.globalCompositeOperation = 'lighter'; glow(g, 230, E.H * 0.5, 400, '#5fd39a', 0.3 * a); g.restore(); text(g, 'RUN →', 230, E.H * 0.5, { size: 80, color: '#5fd39a', font: FONTS.title, stroke: 8, strokeColor: INK, alpha: 0.6 + 0.4 * a }); } });
// s110 — maybe the stars will follow someone else
st('s110', 'plaza', F({ crowd: false }), [{ c: 'MAX', x: -300, f: 1, pose: 'think', e: 'thinking', look: [1, -0.3] }, { c: 'YELLER', x: 320, f: -1, pose: 'stand', e: 'neutral', look: [-1, 0] }],
  { cam: cm(1.35, 1.4, 0, 0), over: (g, t) => { const p = ease.inOut(prog(t, 0.2, 1.8)); const x = lerp(E.W * 0.38, E.W * 0.62, p), y = E.H * 0.12 - Math.sin(p * Math.PI) * 60; wanted(g, x, y, 32, 5, t, { flash: true }); g.save(); g.setLineDash([12, 12]); g.strokeStyle = alpha('#ffd23a', 0.5); g.lineWidth = 4; g.beginPath(); g.moveTo(E.W * 0.38, E.H * 0.14); g.quadraticCurveTo(E.W / 2, E.H * 0.02, E.W * 0.62, E.H * 0.14); g.stroke(); g.restore(); text(g, 'tempting...', E.W / 2, E.H * 0.88, { size: 50, color: '#ffd23a', font: FONTS.title, alpha: clamp((t - 0.8) / 0.3) }); } });
// s111 — or you can stay and keep the crowd safe
ins('s111', 'plaza', F(), (g, t) => { cab(g, t, { near: 0.7, shake: true }); toonFace(g, -620, -40, 200, { outfit: OUTFIT.MAX, expr: t > 1.2 ? 'determined' : 'worried', look: [1, 0] }); wanted(g, -620, -300, 30, 5, t, { flash: true }); }, { veilA: 0, z: 0.9, push: 0.08 });
// s112 — balance: clearing your name vs everyone out of the way
blueprint('s112', 'WHAT MATTERS MORE?', (g, t, info) => { const tw = tk('everyone', info), tilt = t > tw ? lerp(0, 0.28, ease.outBack(prog(t, tw, tw + 0.8))) : Math.sin(t * 2) * 0.05;
  poly(g, [[-60, 300], [60, 300], [0, 60]], BP.line); g.save(); g.translate(0, 60); g.rotate(tilt); seg(g, [[-480, 0], [480, 0]], 12, BP.line);
  for (const [s, x, c] of [["CLEARING\nYOUR NAME", -480, BP.gold], ["EVERYONE OUT\nOF THE WAY", 480, BP.green]]) { g.save(); g.translate(x, 0); g.rotate(-tilt); seg(g, [[0, 0], [0, 80]], 4, BP.line); box(g, -200, 80, 400, 150, alpha('#0a1e38', 0.9), 24, 4); g.strokeStyle = c; g.lineWidth = 5; rr(g, -200, 80, 400, 150, 24); g.stroke(); s.split('\n').forEach((l, i) => text(g, l, 0, 140 + i * 50, { size: 40, color: c, font: FONTS.title })); if (x < 0) wanted(g, 0, 40, 18, 5, t, {}); else for (let k = 0; k < 5; k++) bpPerson(g, -120 + k * 60, 60, 0.35, BP.green); g.restore(); }
  g.restore(); });
// s113 — pull the brake, shout
ins('s113', 'plaza', F(), (g, t, info) => { const tb = tk('brake', info); cab(g, t, { near: 0.9, shake: true, reach: () => 1, brake: (t) => ease.outBack(clamp((t - tb) / 0.35)), sparks: t > tb }); }, { veilA: 0, z: 0.9, push: 0.06,
  over: (g, t, info) => { const ts = tk('shout', info); if (t > ts) stamp(g, t, 'GET BEHIND THE POSTS!', { at: ts, size: 80, color: '#ffd23a', y: E.H * 0.16 }); hud(g, t, 5); } });
// s114 — Leo guides the child behind a post
st('s114', 'plaza', F({ crowdE: 'scared' }), [{ c: 'LEO', x: 0, f: 1, xk: [[0, 120], [1.6, -200]], pose: [[0, 'reach'], [0.6, 'crouch']], e: 'determined', look: [-1, 0], f: -1 }, KID({ x: -60, xk: [[0, -60], [1.6, -330]], e: 'scared', look: [1, -0.2], f: -1 })], { props: [{ type: 'fn', d: 1, draw: (g, GY, M, t) => balloon(g, E.W / 2 + lerp(-34, -304, clamp(t / 1.6)), GY - 150, '#ff4a6a', t) }], cam: cm(1.3, 1.34, -100, -140) });
// s115 — the van clips the barrier and stops
st('s115', 'plaza', F({ bent: 1, crowdE: 'scared' }), [], { props: [vanOn((t) => Math.max(0.02, 0.2 - t * 0.25), {})], s: 2.0, cam: { ...cm(1.0, 1.04, 400, 400), shake: [0.6, 22] },
  over: (g, t) => { if (t > 0.6) { stamp(g, t, 'CRUNCH', { at: 0.6, size: 120, color: '#fff', x: E.W * 0.6, y: E.H * 0.2 }); const R = rng(4); for (let i = 0; i < 26; i++) { const ph = clamp((t - 0.6) / 1.6); circle(g, E.W * 0.55 + (R() - 0.5) * 900 * ph, E.H * 0.7 - R() * 300 * ph, 30 + R() * 60 * ph, alpha('#d8c8b0', 0.5 * (1 - ph))); } } } });
// s116 — nobody is hurt; the balloon floats free
st('s116', 'plaza', F({ bent: 1, crowdE: 'awe' }), [{ c: 'LEO', x: -200, f: 1, pose: 'stand', e: 'awe', look: [0, -0.6] }, KID({ x: -380, e: 'awe', look: [0, -0.6] })], { props: [{ type: 'fn', d: 1, draw: (g, GY, M, t) => balloon(g, E.W / 2 - 330 + t * 40, GY - 150 - t * 260, '#ff4a6a', t) }], cam: cm(1.2, 1.24, -260, -260) });
// s117 — you climb out, five stars; everybody waits for you to run
st('s117', 'plaza', F({ bent: 1, crowdE: 'angry', look: [1, -0.2] }), [{ c: 'MAX', x: 360, f: -1, walk: [500, 360, 0, 1.0], e: 'sad', look: [-1, 0] }], { props: [vanOn(0.02, { door: 1 })], cam: cm(1.15, 1.2, 300, 300), fx: [S5()] });
// s118 — you don't run; you lower your hands
st('s118', 'plaza', F({ bent: 1, crowdE: 'scared', look: [1, -0.2] }), [{ c: 'MAX', x: 0, f: -1, pose: [[0, 'handsOnHead'], [1.0, { ...POSES.stand, eF: [40, -190], hF: [70, -250], eB: [-40, -190], hB: [-70, -250] }], [2.0, 'stand']], e: 'determined', look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [S5()] });
// s119 — "Look past the stars."
st('s119', 'plaza', F({ bent: 1 }), [{ c: 'MAX', x: -200, f: 1, pose: 'explain', e: 'determined', look: [1, 0] }, { c: 'GUARD', x: 220, f: -1, pose: 'crossArms', e: 'angry', look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [S5({ R: 34 })] });
// s120 — the guard listens
st('s120', 'plaza', F({ bent: 1 }), [{ c: 'MAX', x: -200, f: 1, pose: [[0, 'explain'], [0.8, 'talk'], [1.6, 'explain']], e: 'determined', look: [1, 0], talk: true }, { c: 'GUARD', x: 220, f: -1, pose: 'stand', e: [[0, 'flat'], [1.2, 'thinking']], look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [S5({ R: 34 }), ['rings', 'MAX']] });
// s121 — the van, the slope, the camera above the loading bay
st('s121', 'plaza', F({ bent: 1, crowd: false }), [{ c: 'MAX', x: 0, f: 1, pose: 'pointUp', e: 'determined', look: [1, -0.4] }], { props: [vanOn(0.02, { door: 1 })], s: 2.0, cam: cm(0.85, 0.88, 700, 760), fx: [S5()],
  over: (g, t, info) => { [['THE VAN', 'van,', 0.55, 0.62], ['THE SLOPE', 'slope', 0.78, 0.38], ['THE CAMERA', 'camera', 0.86, 0.12]].forEach(([s, w, x, y]) => { const tt = tk(w, info), a = ease.outBack(clamp((t - tt) / 0.3)); if (a > 0) { g.save(); g.translate(E.W * x, E.H * y); g.scale(a, a); pill(g, 0, 0, s, { color: '#ffd23a', size: 40 }); g.restore(); } }); } });
// s122 — security office
st('s122', 'cctv', {}, [{ c: 'GUARD', x: 0, f: 1, pose: 'sit', y: -40, e: 'thinking', look: [0, -0.5] }, { c: 'MAX', x: -420, f: 1, pose: 'stand', e: 'nervous', look: [1, -0.3], d: 0.97 }], { cam: cm(1.0, 1.05, -100, -100), fx: [S5({ R: 30 })] });
// s123 — the full recording, frame by frame
auto('s123', { draw(g, t, info) { g.fillStyle = '#0a0c10'; g.fillRect(0, 0, E.W, E.H); const fr = t < tk('then', info) ? 0 : t < tk('stopping', info) ? 1 : 2; const x = 260, y = 110, w = E.W - 520, h = (E.W - 520) * 0.5;
  box(g, x - 20, y - 20, w + 40, h + 40, '#2a2a30', 16, 6); monitorScene(g, x, y, w, h, t, fr, { ts: `18:4${2 + fr}:${String(Math.floor(t * 7) % 60).padStart(2, '0')}` });
  const labels = ['MAX CROSSES THE BARRIER', 'THE VAN IS ROLLING', 'MAX STOPS IT']; text(g, labels[fr], E.W / 2, y + h + 90, { size: 54, color: '#9fffcf', font: FONTS.title });
  for (let k = 0; k < 3; k++) { box(g, E.W / 2 - 330 + k * 230, E.H - 120, 200, 40, k <= fr ? '#9fffcf' : '#2a3a3a', 20, 3); }
  text(g, 'FULL RECORDING  ▶', 300, 70, { size: 36, color: '#ff5a5a', font: FONTS.ui, weight: 900, align: 'left' }); } });
// s124 — the five stars flicker
fc('s124', 'plaza', 'MAX', 'neutral', { setOpt: F({ bent: 1 }), x: 0, look: [0, -0.6], fx: [S5({ a: (t) => (Math.floor(t * 14) % 3 ? 1 : 0.3) })] });
// s125 — one disappears
st('s125', 'plaza', F({ bent: 1 }), [{ c: 'MAX', x: 0, f: 1, pose: 'stand', e: 'surprised', look: [0, -0.6] }], { cam: cm(1.6, 1.64, 0, 0), fx: [W([[0, 5], ['disappears.', 4]], 'MAX', { R: 44 })], over: (g, t, info) => { const tt = tk('disappears.', info), ph = t - tt; if (ph > 0 && ph < 0.6) FX.sparkle(g, E.W / 2 + 160, E.H * 0.14, 80 * (1 - ph / 0.6), '#fff', 1); } });
// s126 — then another
st('s126', 'plaza', F({ bent: 1 }), [{ c: 'MAX', x: 0, f: 1, pose: 'stand', e: 'smile', look: [0, -0.6] }], { cam: cm(1.6, 1.64, 0, 0), fx: [W([[0, 4], ['another.', 3]], 'MAX', { R: 44 })], over: (g, t, info) => { const tt = tk('another.', info), ph = t - tt; if (ph > 0 && ph < 0.6) FX.sparkle(g, E.W / 2 + 110, E.H * 0.14, 80 * (1 - ph / 0.6), '#fff', 1); } });
// s127 — not because you escaped, but because the full story is visible
st('s127', 'plaza', F({ bent: 1, crowdE: 'smile' }), [{ c: 'MAX', x: 0, f: 1, pose: 'stand', e: 'smile', look: [0, 0] }, { c: 'GUARD', x: 300, f: -1, pose: 'clap' in POSES ? 'clap' : 'cheer', e: 'smile', look: [-1, 0] }], { s: 2.0, cam: cm(1.0, 1.08, 0, 0), fx: [W([[0, 3], [1.4, 2], [2.6, 1], [3.6, 0]], 'MAX', { flash: false })] });
// s128 — Leo taps his chest twice
st('s128', 'plaza', F({ bent: 1, crowd: false }), [{ c: 'LEO', x: 120, f: -1, pose: [[0, 'stand'], ['taps', { ...POSES.stand, eF: [26, -150], hF: [8, -170] }], ['chest', { ...POSES.stand, eF: [30, -150], hF: [24, -170] }], ['twice.', { ...POSES.stand, eF: [26, -150], hF: [8, -170] }]], e: 'smile', look: [-1, 0] }], { cam: cm(1.55, 1.6, 120, 120), fx: [['rings', 'LEO']] });
// s129 — you tap yours back; no stars
st('s129', 'plaza', F({ bent: 1, crowd: false }), [{ c: 'MAX', x: -170, f: 1, pose: [[0, 'stand'], ['tap', { ...POSES.stand, eF: [26, -150], hF: [8, -170] }], ['yours', { ...POSES.stand, eF: [30, -150], hF: [24, -170] }], ['back.', { ...POSES.stand, eF: [26, -150], hF: [8, -170] }]], e: 'laugh', look: [1, 0] }, { c: 'LEO', x: 190, f: -1, pose: 'stand', e: 'laugh', look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [['sparkle', 'MAX']] });
// s130 — festival back on
st('s130', 'plaza', F({ bent: 1 }), [{ c: 'MAX', x: -100, f: 1, pose: 'relaxed', e: 'smile', look: [1, 0] }, { c: 'LEO', x: 150, f: -1, pose: 'talk', e: 'laugh', look: [-1, 0] }], { props: [vanOn(0.02, {})], s: 2.0, cam: cm(1.0, 1.04, 0, 60), over: (g, t) => notes(g, t) });
// s131 — the kid hands you her balloon
st('s131', 'plaza', F({ bent: 1 }), [KID({ x: 60, f: -1, pose: { ...POSES.stand, eF: [30, -120], hF: [60, -140] }, e: 'joy', look: [-1, -0.4] }), { c: 'MAX', x: -200, f: 1, pose: [[0, 'stand'], [1.0, 'reach']], e: [[0, 'smile'], [1.2, 'laugh']], look: [1, 0.3] }], { props: [{ type: 'fn', d: 1, draw: (g, GY, M, t) => balloon(g, E.W / 2 + lerp(0, -80, clamp((t - 0.8) / 0.8)), GY - 160, '#ff4a6a', t) }], cam: cm(1.45, 1.5, -60, -60) });
