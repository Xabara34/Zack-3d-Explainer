// ACT 4 · THREE STARS (the run, the reality check, the label, memory, two taps)  (s054–s085)
import { E, V, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, veil, linGrad } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, phone, appBar, tk, Q, POSES, ink, box, chunky, stamp, YEL, INK, toonFace, OUTFIT } from '../lib/q.js';
import { cm, W, blueprint, BP, bpEye, bpCam, bpPerson, tick, cross, pill, star, wanted, count, hud } from '../lib/w.js';
import { NOON } from './01_open.js';

const C2 = (o = {}) => W(2, 'MAX', o);
const C3 = (o = {}) => W(3, 'MAX', o);
const PL = { ...NOON, crowd: true };
const run = (x0, x1, t0 = 0, t1) => ({ walk: [x0, x1, t0, t1], run: true });
// a world-space prop that follows a running x
const follow = (xf, fn, d = 1) => ({ type: 'fn', d, draw: (g, GY, M, t) => fn(g, E.W / 2 + xf(t), GY, t) });
function label(g, x, y, str, rot = -0.06, size = 46) { g.save(); g.translate(x, y); g.rotate(rot); g.font = `900 ${size}px Nunito`; const w = g.measureText(str).width + 60; box(g, -w / 2, -size, w, size * 2, '#fff', 14, 6); g.fillStyle = '#ff4a4a'; g.fillRect(-w / 2 + 6, -size + 6, 14, size * 2 - 12); text(g, str, 6, 4, { size, color: INK, font: FONTS.title }); g.restore(); }
function cloud(g, x, y, w, h, a = 1) { g.save(); g.globalAlpha *= a; ink(g, () => { g.beginPath(); for (let k = 0; k < 7; k++) { const an = k / 7 * Math.PI * 2; g.ellipse(x + Math.cos(an) * w * 0.38, y + Math.sin(an) * h * 0.3, w * 0.28, h * 0.36, 0, 0, 7); } }, '#fff', 6); circle(g, x - w * 0.3, y + h * 0.75, 14, '#fff'); circle(g, x - w * 0.4, y + h * 1.0, 9, '#fff'); g.restore(); }
function bike(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); for (const dx of [-110, 110]) { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(dx, -70, 70, 0, 7); g.stroke(); } g.lineCap = 'round'; seg(g, [[-110, -70], [-20, -70], [40, -170], [-60, -170], [-110, -70]], 12, '#e85a3a'); seg(g, [[-20, -70], [-60, -190]], 12, '#e85a3a'); seg(g, [[110, -70], [60, -210], [20, -220]], 12, INK); g.restore(); }

// s054 — you make your worst decision
fc('s054', 'plaza', 'MAX', 'determined', { setOpt: PL, x: 100, look: [1, 0], push: 0.08, fx: [C2()], over: (g, t) => { const p = (t * 0.7) % 1; FX.sparkle(g, E.W * 0.47 + p * 120, E.H * 0.17, 40, '#fff', Math.sin(p * Math.PI)); } });
// s055 — you try to outrun the label
const x55 = (t) => lerp(-900, 500, clamp(t / 1.9));
st('s055', 'plaza', PL, [{ c: 'MAX', x: 0, f: 1, ...run(-900, 500, 0, 1.9), e: 'grit' }],
  { props: [follow((t) => x55(t) - 520 + Math.sin(t * 6) * 30, (g, x, GY, t) => label(g, x, GY - 420 + Math.sin(t * 9) * 20, 'THE GUY WHO BROKE IN', -0.08 + Math.sin(t * 7) * 0.05), 1)], s: 2.0, cam: cm(1.05, 1.1, -200, 300), fx: [C2(), ['speed']] });
// s056 — you sprint through a crowded plaza
st('s056', 'plaza', { ...PL, crowdE: 'shocked' }, [{ c: 'MAX', x: 0, f: 1, ...run(-500, 400, 0, 1.9), e: 'grit' }], { s: 2.2, cam: cm(1.2, 1.25, -250, 250), fx: [C2(), ['speed']], over: (g, t) => FX.speedLines(g, t, { count: 40, a: 0.3 }) });
// s057 — people jump aside
st('s057', 'plaza', PL, [{ c: 'WOMAN', x: -300, f: 1, pose: [[0, 'stand'], [0.25, 'jump']], e: 'scared', look: [1, 0], yk: [[0, 0], [0.3, -60], [0.9, -10]] }, { c: 'VENDOR', x: 330, f: -1, pose: [[0, 'stand'], [0.3, 'fall']], e: 'shocked', look: [-1, 0], xk: [[0, 330], [0.6, 420]] }, { c: 'MAX', x: 0, f: 1, ...run(-700, 700, 0.1, 1.2), e: 'grit', d: 0.98 }],
  { cam: { ...cm(1.3, 1.34, 0, 0), shake: [0.3, 6] }, fx: [C2()] });
// s058 — a cyclist swerves
st('s058', 'plaza', PL, [{ c: 'CYCLIST', x: 120, f: -1, pose: { ...POSES.stand, eF: [40, -160], hF: [80, -170], eB: [34, -158], hB: [74, -168], kF: [20, -40], fF: [30, 0] }, e: 'scared', look: [-1, 0], xk: [[0, 500], [1.4, -100]] }, { c: 'MAX', x: -200, f: 1, ...run(-300, 200, 0, 1.4), e: 'grit', d: 0.97 }],
  { cam: cm(1.3, 1.34, 0, 0), fx: [C2()], props: [], under: null, over: (g, t) => { if (t > 0.4) text(g, 'WHOA!', E.W * 0.7, E.H * 0.24, { size: 70, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK, alpha: clamp((t - 0.4) / 0.2) }); } });
// s059 — three stars (row turns orange, flashing)
st('s059', 'plaza', PL, [{ c: 'MAX', x: 0, f: 1, pose: 'handsOnHead', e: 'scared', look: [0, -0.6] }], { cam: { ...cm(1.45, 1.52, 0, 0), shake: [0.25, 8] }, fx: [W([[0, 2], ['Three', 3]], 'MAX', { R: 46 })], over: (g, t, info) => hud(g, t, t > tk('Three', info) ? 3 : 2, { popT: t - tk('Three', info) }) });
// s060 — Leo catches up
st('s060', 'plaza', PL, [{ c: 'LEO', x: 0, f: 1, ...run(-800, 300, 0, 1.4), e: 'worried' }], { s: 2.2, cam: cm(1.3, 1.34, -200, 200), fx: [['speed']] });
// s061 — "Max, stop!"
st('s061', 'plaza', PL, [{ c: 'LEO', x: -250, f: 1, pose: 'reach', e: 'scared', look: [1, 0] }, { c: 'MAX', x: 420, f: 1, ...run(300, 900, 0, 1.0), e: 'grit' }], { cam: cm(1.35, 1.4, 0, 60), fx: [C3()] });
// s062 — you keep moving
st('s062', 'plaza', PL, [{ c: 'MAX', x: 0, f: 1, ...run(-100, 1500, 0, 1.4), e: 'grit', s: 1.6 }, { c: 'LEO', x: -650, f: 1, pose: 'sad', e: 'sad', look: [1, 0] }], { s: 2.0, cam: cm(1.0, 1.0, 0, 200), fx: [C3()] });
// s063 — can you outrun a symbol? (side-scroller)
auto('s063', { draw(g, t, info) { const sky = linGrad(g, 0, 0, 0, E.H, ['#5ab0f0', '#9ad4f8']); g.fillStyle = sky; g.fillRect(0, 0, E.W, E.H); const sp = t * 900, GY = E.H * 0.72;
  for (let i = -1; i < 9; i++) { const x = ((i * 320 - sp * 0.4) % 2880 + 2880) % 2880 - 300, h = 200 + ((i * 97) % 5) * 60; box(g, x, GY - h, 260, h, ['#8a6ab0', '#e88a6a', '#6aa88a'][(i + 9) % 3], 6, 5); }
  g.fillStyle = '#4a4a56'; g.fillRect(0, GY, E.W, E.H - GY); for (let i = -1; i < 14; i++) { const x = ((i * 180 - sp) % 2520 + 2520) % 2520 - 180; g.fillStyle = '#ffd23a'; g.fillRect(x, GY + 80, 100, 14); }
  // pixel runner
  const cx = E.W * 0.45, f = Math.floor(t * 12) % 2; g.save(); g.translate(cx, GY); const px = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x * 12, y * 12, w * 12, h * 12); };
  px(-3, -20, 6, 6, '#141418'); px(-4, -14, 8, 8, '#ffc61a'); px(-4, -6, 3, 6, '#2a3a5a'); px(1, -6, 3, 6, '#2a3a5a'); if (f) { px(-6, -2, 3, 2, '#141418'); px(3, -1, 3, 2, '#141418'); } else { px(-4, 0, 3, 2, '#141418'); px(1, 0, 3, 2, '#141418'); } px(4, -13, 4, 2, '#ffc61a'); px(-8, -11, 4, 2, '#ffc61a'); g.restore();
  wanted(g, cx, GY - 330, 30, 3, t, { flash: true });
  text(g, `SPEED x${(1 + t * 1.2).toFixed(1)}`, 150, 110, { size: 44, color: '#fff', font: FONTS.ui, weight: 900, align: 'left', stroke: 6, strokeColor: INK });
  const tn = tk('Not', info); if (t > tn) stamp(g, t, 'NOT REALLY.', { at: tn, size: 130, color: '#ff5a5a', y: E.H * 0.36 }); } });
// s064 — not how real policing works
blueprint('s064', 'REALITY CHECK', (g, t, info) => { const tn = tk('not', info), tu = tk('universal', info);
  wanted(g, 0, -150, 56, 5, t, { slots: true, flash: false });
  text(g, 'WANTED METER', 0, -40, { size: 40, color: BP.line, font: FONTS.title });
  if (t > tn) { const p = ease.out(prog(t, tn, tn + 0.4)); seg(g, [[-380, -260], [-380 + 760 * p, -260 + 240 * p]], 16, BP.red); }
  if (t > tn + 0.4) text(g, 'NOT HOW REAL POLICING WORKS', 0, 80, { size: 54, color: BP.cream, font: FONTS.title, alpha: clamp((t - tn - 0.4) / 0.3) });
  if (t > tu) { const a = clamp((t - tu) / 0.3); text(g, 'NO UNIVERSAL FIVE-STAR SCALE', 0, 190, { size: 44, color: BP.gold, font: FONTS.title, alpha: a }); } });
// s065 — the details and the danger
blueprint('s065', 'WHAT REALLY MATTERS', (g, t, info) => { bpPerson(g, -380, 120, 1.6, BP.line, { cap: true });
  const rows = [['THE DETAILS', 'details'], ['THE DANGER', 'danger']]; rows.forEach(([s, w], i) => { const y = -80 + i * 160, tt = tk(w, info); g.strokeStyle = BP.line; g.lineWidth = 6; g.strokeRect(-130, y - 40, 80, 80); if (t > tt) tick(g, -90, y, 1.1, (t - tt) / 0.3); text(g, s, 0, y + 4, { size: 54, color: t > tt ? BP.cream : alpha(BP.cream, 0.4), font: FONTS.title, align: 'left' }); }); });

// ---------------- the label at home ----------------
const NB = [{ c: 'WOMAN', x: -650, f: 1, pose: 'crossArms', e: 'worried', look: [1, 0] }, { c: 'VENDOR', x: 620, f: -1, pose: 'crossArms', e: 'angry', look: [-1, 0] }, { c: 'FILMER', x: 900, f: -1, pose: Q.standPhone, e: 'flat', look: [-1, 0], prop: { type: 'phone' }, d: 0.96 }];
// s066 — neighbours don't know that
st('s066', 'street', {}, [...NB, { c: 'MAX', x: 0, f: 1, walk: [-300, 150, 0, 1.6], e: 'sad' }], { s: 2.0, cam: cm(0.95, 1.0, 0, 0), fx: [C3()] });
// s067 — they fill in the story themselves
const T67 = [['ROBBER?', -620, 'video'], ['ESCAPED?', 260, 'fill'], ['DANGEROUS?', 700, 'story']];
st('s067', 'street', {}, [...NB, { c: 'MAX', x: 100, f: 1, pose: 'stand', e: 'sad', look: [0, 0.3] }],
  { s: 2.0, cam: cm(0.95, 1.0, 0, 0), fx: [C3()], props: T67.map(([s, x, w], i) => ({ type: 'fn', d: 1, draw: (g, GY, M, t) => { const tt = 0.3 + i * 0.9, a = ease.outBack(clamp((t - tt) / 0.35)); if (a <= 0) return; g.save(); g.translate(E.W / 2 + x, GY - 560 - (i === 1 ? 180 : 0)); g.scale(a, a); cloud(g, 0, 0, 330, 160); text(g, s, 0, 4, { size: 44, color: i === 2 ? '#d83a3a' : INK, font: FONTS.title }); g.restore(); } })) });
// s068 — you start acting like the person everyone thinks you are
st('s068', 'maxroom', {}, [{ c: 'MAX', x: 0, f: 1, pose: 'sit', y: -60, e: 'sad', look: [0, 0.4] }], { cam: cm(1.1, 1.14, 0, 0), fx: [C3({ flash: false })], over: (g) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W / 2, E.H * 0.05, 700, '#ffc040', 0.3); g.restore(); } });
// s069 — half lit, like the person on the clip
fc('s069', 'maxroom', 'MAX', 'flat', { x: 0, look: [0.5, 0.2], push: 0.06, fx: [C3({ flash: false })], over: (g) => { g.save(); g.fillStyle = linGrad(g, 0, 0, E.W, 0, ['rgba(0,0,10,.85)', 'rgba(0,0,10,.75)', 'rgba(0,0,10,0)', 'rgba(0,0,10,0)']); g.fillRect(0, 0, E.W, E.H); g.globalCompositeOperation = 'lighter'; glow(g, E.W * 0.55, E.H * 0.1, 500, '#ff9a2a', 0.25); g.restore(); } });
// s070 — you stop explaining (typed, deleted)
phone('s070', (g, t, info, k, { w, h }) => { g.fillStyle = '#eef0f4'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f6a8a'; g.fillRect(0, 0, w, 170); text(g, 'LEO', w / 2, 112, { size: 52, color: '#fff', font: FONTS.title });
  const bub = (y, str, me) => { g.font = '900 34px Nunito'; const bw = Math.min(w - 120, g.measureText(str).width + 50); const x = me ? w - 40 - bw : 40; rr(g, x, y, bw, 80, 30); g.fillStyle = me ? '#ffc61a' : '#fff'; g.fill(); text(g, str, x + bw / 2, y + 42, { size: 34, color: INK, font: FONTS.ui, weight: 900 }); };
  bub(220, 'you ok??', false); bub(330, 'saw the video', false); bub(440, 'call me', false);
  const msg = "it wasn't what it looked like", n = Math.floor(clamp(t / 1.3) * msg.length), del = Math.floor(clamp((t - 1.8) / 0.6) * msg.length), s = msg.slice(0, Math.max(0, n - del));
  rr(g, 30, h - 200, w - 60, 100, 50); g.fillStyle = '#fff'; g.fill(); text(g, s + (Math.floor(t * 3) % 2 ? '|' : ''), 70, h - 148, { size: 32, color: INK, font: FONTS.ui, weight: 800, align: 'left' });
  if (t > 2.4) text(g, '(not sent)', w / 2, h - 60, { size: 28, color: '#8a8a98', font: FONTS.ui, weight: 900 }); }, { set: 'maxroom', setOpt: {} });
// s071 — every stare feels accusing (windows full of eyes)
const EYES = [[-700, -620], [-560, -620], [-300, -480], [-160, -480], [250, -640], [390, -640], [700, -500], [840, -500], [-900, -360], [1000, -360]];
st('s071', 'street', {}, [{ c: 'MAX', x: 0, f: 1, walk: [-400, 300, 0, 2.1], e: 'nervous', look: [[0, [1, 0]], [0.8, [-1, -0.2]], [1.5, [1, -0.3]]] }],
  { s: 2.0, cam: cm(0.95, 1.0, 0, 50), fx: [C3()], props: [{ type: 'fn', d: 0.98, draw: (g, GY, M, t) => { EYES.forEach(([x, y], i) => { const a = clamp((t - i * 0.12) / 0.2), X = E.W / 2 + x, Y = GY + y; if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(X, Y, 34, 22, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); const mx = E.W / 2 + lerp(-400, 300, clamp(t / 2.1)); circle(g, X + clamp((mx - X) / 600, -1, 1) * 14, Y + 4, 11, INK); g.restore(); }); } }] });
// s072 — mirror: making you dangerous, or making people treat you that way?
ins('s072', 'maxroom', {}, (g, t, info) => { box(g, -330, -440, 660, 820, '#8a6a4a', 40, 10); g.fillStyle = linGrad(g, 0, -400, 0, 380, ['#3a4a6a', '#1a2030']); rr(g, -290, -400, 580, 740, 26); g.fill();
  g.save(); rr(g, -290, -400, 580, 740, 26); g.clip(); const ev = t > tk('dangerous', info); toonFace(g, 0, 20, 200, { outfit: OUTFIT.MAX, expr: ev ? 'smirk' : 'flat', look: [0, 0] }); if (ev) { g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = alpha('#ff2a3a', 0.18); g.fillRect(-300, -400, 600, 800); g.restore(); } wanted(g, 0, -260, 34, 3, t, { flash: true }); g.fillStyle = alpha('#fff', 0.1); poly(g, [[-290, -400], [-120, -400], [-290, -120]], alpha('#fff', 0.12)); g.restore();
  toonFace(g, 560, 360, 210, { outfit: OUTFIT.MAX, expr: 'sad', look: [-1, -0.2] });
  if (t > tk('treat', info)) text(g, 'OR...?', -560, -200, { size: 80, color: '#ffd23a', font: FONTS.title, stroke: 8, strokeColor: INK }); }, { veilA: 0.55, z: 0.9, push: 0.05 });

// ---------------- stress & memory ----------------
// s073 — a camera records everything; people don't
blueprint('s073', 'CAMERA vs EYEWITNESS', (g, t, info) => { const tn = tk('narrow', info);
  bpCam(g, -420, -60, 1.3); g.strokeStyle = alpha(BP.green, 0.8); g.lineWidth = 4; g.strokeRect(-620, 70, 400, 220); text(g, 'EVERY DETAIL', -420, 330, { size: 36, color: BP.green, font: FONTS.title }); for (let k = 0; k < 4; k++) circle(g, -560 + k * 100, 180, 22, alpha(BP.line, 0.7));
  bpEye(g, 380, -60, 1.4); const p = t > tn ? ease.inOut(prog(t, tn, tn + 0.8)) : 0, half = lerp(160, 40, p);
  g.fillStyle = alpha(BP.gold, 0.15); g.beginPath(); g.moveTo(380, -10); g.lineTo(380 - half * 1.6, 300); g.lineTo(380 + half * 1.6, 300); g.closePath(); g.fill();
  text(g, p > 0.5 ? 'ATTENTION NARROWS' : 'A PERSON', 380, 360, { size: 36, color: p > 0.5 ? BP.gold : BP.line, font: FONTS.title });
  if (t > tk('imperfect', info)) text(g, 'MEMORY: IMPERFECT', 380, 430, { size: 32, color: BP.red, font: FONTS.title }); });
// s074 — tunnel vision on the flashing stars
auto('s074', { draw(g, t, info) { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, E.W, E.H); const r = lerp(800, 260, ease.inOut(prog(t, 0, 1.2))); g.save(); g.beginPath(); g.arc(E.W / 2, E.H / 2, r, 0, 7); g.clip(); g.fillStyle = '#c8a888'; g.fillRect(0, 0, E.W, E.H); wanted(g, E.W / 2, E.H / 2 - 40, 70, 3, t, { flash: true }); circle(g, E.W / 2, E.H / 2 + 260, 120, INK); g.restore();
  g.strokeStyle = '#000'; g.lineWidth = 40; g.beginPath(); g.arc(E.W / 2, E.H / 2, r + 20, 0, 7); g.stroke(); text(g, 'TUNNEL VISION', E.W / 2, E.H - 110, { size: 52, color: '#fff', font: FONTS.title, alpha: clamp((t - 0.6) / 0.3) }); } });
// s075 — the memory puzzle
blueprint('s075', 'MEMORY', (g, t, info) => { const sz = 150; let i = 0; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++, i++) { const x = -300 + c * sz - sz / 2 + 75, y = -220 + r * sz; const miss = [1, 6, 7, 10].includes(i); const fall = miss ? ease.in(prog(t, 0.4 + i * 0.05, 1.2 + i * 0.05)) : 0;
  g.save(); g.translate(x, y + fall * 600); g.rotate(fall * (i % 2 ? 1 : -1)); g.globalAlpha = 1 - fall; box(g, -sz / 2 + 4, -sz / 2 + 4, sz - 8, sz - 8, ['#5a8ac8', '#8ac8f0', '#ffd23a', '#e88a6a'][(r + c) % 4], 14, 4); g.restore(); if (miss && fall > 0.3) { g.save(); g.setLineDash([10, 10]); g.strokeStyle = BP.red; g.lineWidth = 4; g.strokeRect(x - sz / 2 + 4, y - sz / 2 + 4, sz - 8, sz - 8); g.restore(); text(g, '?', x, y + 4, { size: 70, color: BP.red, font: FONTS.title }); } } });
// s076 — 2004 meta-analysis
blueprint('s076', 'A 2004 META-ANALYSIS', (g, t, info) => { const ta = tk('twenty-seven', info), tb = tk('thirty-six', info);
  const card2 = (x, n, tt, l1, l2, c) => { if (t < tt - 0.2) return; const a = clamp((t - tt + 0.2) / 0.3); g.save(); g.globalAlpha = a; box(g, x - 300, -240, 600, 440, alpha('#0a1e38', 0.85), 30, 4); text(g, count(t, tt, tt + 0.8, n), x, -90, { size: 170, color: c, font: FONTS.title }); text(g, 'TESTS', x, 30, { size: 44, color: BP.cream, font: FONTS.title }); text(g, l1, x, 100, { size: 34, color: BP.line, font: FONTS.ui, weight: 900 }); text(g, l2, x, 146, { size: 34, color: BP.line, font: FONTS.ui, weight: 900 }); g.restore(); };
  card2(-360, 27, ta, 'EYEWITNESS', 'IDENTIFICATION', BP.gold); card2(360, 36, tb, 'MEMORY FOR', 'EVENT DETAILS', BP.green); });
// s077 — high stress reduced accuracy overall
blueprint('s077', 'ACCURACY', (g, t, info) => { const th = tk('reduced', info); const base = 260, W2 = 220;
  const bar = (x, v, c, s) => { const hgt = 420 * v; box(g, x - W2 / 2, base - hgt, W2, hgt, c, 12, 4); text(g, s, x, base + 60, { size: 40, color: BP.cream, font: FONTS.title }); };
  bar(-240, 0.85 * ease.out(prog(t, 0.1, 0.8)), BP.green, 'LOW STRESS'); bar(240, lerp(0.85, 0.48, ease.inOut(prog(t, th, th + 0.8))) * ease.out(prog(t, 0.1, 0.8)), BP.red, 'HIGH STRESS');
  if (t > th + 0.5) { seg(g, [[380, base - 360], [380, base - 220]], 8, BP.red); poly(g, [[360, base - 230], [400, base - 230], [380, base - 190]], BP.red); } seg(g, [[-460, base], [460, base]], 4, BP.line); });
// s078 — every witness wrong? No.
blueprint('s078', 'EVERY WITNESS WRONG?', (g, t, info) => { for (let i = 0; i < 9; i++) bpPerson(g, -560 + i * 140, 200, 1.0, alpha(BP.line, 0.8)); const tn = tk('No.', info); if (t > tn) stamp(g, t, 'NO.', { at: tn, size: 200, color: BP.green, x: 0, y: -60 }); });
// s079 — confidence is not a perfect recording
blueprint('s079', '', (g, t, info) => { bpPerson(g, -380, 220, 1.8, BP.line, { arm: true }); box(g, -340, -310, 460, 120, '#fff', 40, 5); text(g, "I'M 100% SURE!", -110, -248, { size: 46, color: INK, font: FONTS.title });
  const tc = tk('perfect', info), crack = clamp((t - tc) / 0.3); box(g, 180, -40, 380, 240, '#2a2a34', 20, 5); circle(g, 280, 80, 50, '#5a5a66'); circle(g, 460, 80, 50, '#5a5a66'); text(g, 'MEMORY', 370, -10, { size: 30, color: BP.cream, font: FONTS.ui, weight: 900 });
  if (crack > 0) { g.save(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(330, -40); g.lineTo(350 + 10 * crack, 40); g.lineTo(320, 100 * crack); g.lineTo(380, 200 * crack); g.stroke(); g.restore(); text(g, 'NOT A PERFECT RECORDING', 0, 340, { size: 44, color: BP.gold, font: FONTS.title, alpha: crack }); } });

// ---------------- two taps ----------------
const STOOP_MAX = { c: 'MAX', x: -190, f: 1, pose: 'sit', y: -70, e: 'sad', look: [0, 0.3] };
const tap = (t0) => [[0, 'sit'], [t0, { ...POSES.sit, eF: [26, -150], hF: [8, -170] }], [t0 + 0.18, { ...POSES.sit, eF: [30, -150], hF: [22, -170] }], [t0 + 0.32, { ...POSES.sit, eF: [26, -150], hF: [8, -170] }], [t0 + 0.5, { ...POSES.sit, eF: [30, -150], hF: [22, -170] }]];
// s080 — Leo knows you better
st('s080', 'stoop', {}, [STOOP_MAX, { c: 'LEO', x: 0, f: -1, xk: [[0, 500], [1.4, 200]], pose: [[0, 'stand'], [1.5, 'sit']], yk: [[0, 0], [1.4, 0], [1.8, -70]], e: 'smile', look: [-1, 0] }], { cam: cm(1.2, 1.26, 0, 0), fx: [C3({ flash: false })] });
// s081 — he taps his chest twice
ins('s081', 'stoop', {}, (g, t, info) => { g.fillStyle = '#2f6a8a'; g.fillRect(-900, -600, 1800, 1200); seg(g, [[0, -600], [0, 600]], 10, shade('#2f6a8a', -0.3)); const tt = tk('chest', info), tw = tk('twice', info);
  const hit = (a) => t > a && t < a + 0.12; const hx = 0, hy = hit(tt) || hit(tw) ? 40 : -60; g.save(); g.translate(-120, hy); seg(g, [[60, 40], [700, 520]], 190, INK); seg(g, [[60, 40], [700, 520]], 170, shade('#2f6a8a', 0.15)); ink(g, () => { rr(g, -120, -90, 240, 180, 70); }, '#141418', 10); for (let k = 0; k < 3; k++) seg(g, [[-80 + k * 60, -80], [-80 + k * 60, -40]], 6, '#3a3a48'); g.restore();
  for (const a of [tt, tw]) { const ph = t - a; if (ph > 0 && ph < 1) { g.strokeStyle = alpha('#ffd23a', 1 - ph); g.lineWidth = 10; g.beginPath(); g.arc(-120, 40, 120 + ph * 500, 0, 7); g.stroke(); } }
  if (t > tt) text(g, 'TAP', 420, -200, { size: 110, color: '#ffd23a', font: FONTS.title, stroke: 10, strokeColor: INK }); if (t > tw) text(g, 'TAP', 520, 0, { size: 110, color: '#ffd23a', font: FONTS.title, stroke: 10, strokeColor: INK }); }, { veilA: 0, z: 1, push: 0.05 });
// s082 — memory: two kids on a bus
st('s082', 'flash', { bus: true }, [{ c: 'LEOKID', x: 130, f: -1, pose: tap(0.2), y: -40, e: 'determined', look: [-1, 0] }, { c: 'MAXKID', x: -160, f: 1, pose: 'sit', y: -40, e: 'laugh', look: [1, 0] }], { cam: cm(1.7, 1.76, 0, 0), fx: [['laugh', 'MAXKID', { n: 4 }]] });
// s083 — now he does it again
st('s083', 'stoop', {}, [STOOP_MAX, { c: 'LEO', x: 200, f: -1, pose: tap(0.6), y: -70, e: 'determined', look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [C3({ flash: false })] });
// s084 — LOOK AT ME. BREATHE.
st('s084', 'stoop', {}, [{ ...STOOP_MAX, look: [1, 0], e: 'worried' }, { c: 'LEO', x: 200, f: -1, pose: 'sit', y: -70, e: 'smile', look: [-1, 0] }], { cam: cm(1.45, 1.5, 0, 0), fx: [C3({ flash: false, a: 0.8 })],
  over: (g, t) => { const words = [['LOOK AT ME.', 0.4], ['BREATHE.', 1.6]]; words.forEach(([s, a], i) => { const k = clamp((t - a) / 0.4); if (k > 0) text(g, s, E.W * (i ? 0.8 : 0.2), E.H * 0.32, { size: 70, color: '#ffe6a0', font: FONTS.title, alpha: k * (0.75 + 0.25 * Math.sin(t * 3)), glow: 24, glowColor: 'rgba(255,200,90,.8)' }); }); } });
// s085 — fist bump, the stars dim
st('s085', 'stoop', {}, [{ ...STOOP_MAX, look: [1, 0], e: [[0, 'sad'], [0.8, 'smile']], pose: [[0, 'sit'], [1.0, { ...POSES.sit, eF: [60, -140], hF: [120, -150] }]] }, { c: 'LEO', x: 200, f: -1, pose: [[0, 'sit'], [1.0, { ...POSES.sit, eF: [60, -140], hF: [120, -150] }]], y: -70, e: 'smile', look: [-1, 0] }],
  { cam: cm(1.45, 1.5, 0, 0), fx: [C3({ flash: false, a: (t) => lerp(0.9, 0.35, clamp((t - 0.8) / 1.2)) })], over: (g, t) => { if (t > 1.2 && t < 1.8) { FX.sparkle(g, E.W / 2, E.H * 0.55, 60 * (1 - (t - 1.2) / 0.6), '#fff', 0.9); } } });
