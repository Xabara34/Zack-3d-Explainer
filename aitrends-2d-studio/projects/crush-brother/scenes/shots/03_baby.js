// ACT 3 · THE BABY (s031–s060)
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, data, Q, K, baby, sitY, tk, OUTFIT, POSES, ink, box, chunky, stamp, hand, classPhoto, mitt, grade, YEL, INK, PAPER, toonFace, heart, chicken } from '../lib/q.js';
import { table, seatsFront } from '../sets/sets2.js';
import { bouncer, plush } from './02_room.js';

export const armsOf = (base, arms) => ({ ...(typeof base === 'string' ? POSES[base] : base), eF: POSES[arms].eF, hF: POSES[arms].hF, eB: POSES[arms].eB, hB: POSES[arms].hB });
const sitShrug = armsOf('sit', 'shrug'), sitCross = armsOf('sit', 'crossArms'), sitCheer = armsOf('sit', 'cheer'), sitReach = armsOf('sit', 'reach');
const holdOut = { ...POSES.stand, eF: [34, -170], hF: [64, -164], eB: [28, -168], hB: [58, -162] };
const CLASS = [{ x: -1320, o: OUTFIT.BOY, f: 1 }, { x: -990, o: OUTFIT.GIRL, f: 1 }, { x: 660, o: OUTFIT.BOY2, f: -1 }, { x: 990, o: OUTFIT.JADA, f: -1 }, { x: 1320, o: OUTFIT.GIRL2, f: -1 }].map(p => ({ ...p, x: E.W / 2 + p.x }));
const volcano = (x, GY, erupt = 0, t = 0) => (g) => { const X = E.W / 2 + x, Y = GY - 150; ink(g, () => { g.beginPath(); g.moveTo(X - 150, Y); g.lineTo(X - 40, Y - 200); g.lineTo(X + 40, Y - 200); g.lineTo(X + 150, Y); g.closePath(); }, '#9a6a4a', 5); g.fillStyle = '#e04a3a'; g.beginPath(); g.ellipse(X, Y - 200, 40, 12, 0, 0, 7); g.fill();
  if (erupt > 0) { const R = rng(3); for (let i = 0; i < 30; i++) { const a = -Math.PI / 2 + (R() - 0.5) * 1.2, v = 200 + R() * 400, tt = (erupt * 1.6 + R()) % 1; const px = X + Math.cos(a) * v * tt, py = Y - 200 + Math.sin(a) * v * tt + 600 * tt * tt; circle(g, px, py, 14 + R() * 12, ['#e04a3a', '#ff8a2a', '#ffd04a'][i % 3]); } glow(g, X, Y - 220, 260, '#ff8a2a', 0.5 * clamp(erupt * 3)); } };
const kTable = (x, w = 820, extra) => ({ type: 'fn', d: 1.04, draw: (g, GY) => { table(g, E.W / 2 + x, GY + 40, w, '#e8e0d0', 170); if (extra) extra(g, GY); } });

// s031 — the girls from your old class come over
st('s031', 'living', {}, [
  { c: 'HAILEY', x: 520, f: -1, pose: Q.hipHold, e: 'happy' }, baby('HAILEY', { e: 'nervous' }),
  { c: 'GIRL', x: 0, f: 1, walk: [-1300, -60, 0, 1.6], e: 'joy', pose: 'cheer' }, { c: 'JADA', x: 0, f: 1, walk: [-1600, -330, 0.2, 2.0], e: 'joy', pose: 'cheer' },
  { c: 'BRIANNA', x: 0, f: 1, walk: [-1900, -600, 0.4, 2.4], e: 'happy', pose: Q.heart }, { c: 'GIRL2', x: 0, f: 1, walk: [-2200, 200, 0.5, 2.8], e: 'joy', pose: 'cheer' }],
  { cam: { z: [1.15, 1.2], x: [-60, 60], y: [30, 30] }, fx: [['hearts', 'GIRL', { from: 1.6 }], ['sweat', 'BUG', { from: 1.0 }]] });
// s032 — passed around like a puppy
st('s032', 'living', {}, [
  { c: 'GIRL', x: -520, y: sitY('GIRL'), f: 1, pose: sitReach, e: 'joy' }, { c: 'JADA', x: -40, y: sitY('JADA'), f: 1, pose: sitReach, e: 'happy' }, { c: 'GIRL2', x: 420, y: sitY('GIRL2'), f: -1, pose: sitReach, e: 'joy' },
  { c: 'BUG', x: 0, xk: [[0, -400], [0.8, -400], [1.3, 0], [1.9, 0], [2.4, 380]], yk: [[0, -330], [1.05, -420], [1.3, -330], [2.15, -420], [2.4, -330]], pose: Q.held, e: 'deadpan', f: 1, rot: 0.2 }],
  { cam: { z: [1.3, 1.34], y: [40, 40] } });
// s033 — Brianna Cole: "rather eat a worm" … nine kisses
st('s033', 'living', {}, [{ c: 'BRIANNA', x: 120, f: -1, pose: holdOut, e: [[0, 'happy'], ['kisses', 'love']] }, baby('BRIANNA', { e: [[0, 'deadpan'], ['kisses', 'shy']], dy: 10, f: 1 })],
  { name: ['BRIANNA COLE', 'once preferred a worm'], cam: { z: [1.45, 1.5], x: [60, 60], y: [10, 10] },
    over: (g, t, info, { heads }) => {
      const w = tk('worm', info), h = heads.BRIANNA; if (h && t > w - 1.4 && t < tk('kisses', info)) { const a = clamp((t - w + 1.4) / 0.3) * clamp((tk('kisses', info) - t) / 0.3); g.save(); g.globalAlpha *= a; const cx = h[0] - 520, cy = h[1] - 120;
        for (const [dx, dy, r] of [[0, 0, 170], [-120, 40, 110], [130, 40, 110], [60, -70, 120], [-60, -70, 120]]) ink(g, () => { g.beginPath(); g.arc(cx + dx, cy + dy, r, 0, 7); }, '#fffaf0', 6); for (const [dx, dy, r] of [[180, 170, 22], [230, 220, 14]]) ink(g, () => { g.beginPath(); g.arc(cx + dx, cy + dy, r, 0, 7); }, '#fffaf0', 4);
        g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(cx, cy + 10, 190, 0, 7); g.fill();
        toonFace(g, cx - 70, cy + 20, 70, { outfit: OUTFIT.BRIANNA, expr: 'gross', look: [1, 0] }); toonFace(g, cx + 80, cy + 30, 62, { outfit: OUTFIT.NOAH, expr: 'nervous', look: [-1, 0] });
        g.strokeStyle = '#e08aa0'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 12; i++) g.lineTo(cx - 150 + i * 10, cy + 110 + Math.sin(i + t * 6) * 8); g.stroke(); g.restore(); }
      const k0 = tk('kisses', info); if (t > k0 && h) { const n = Math.min(9, 1 + Math.floor((t - k0) / 0.32)); const b = heads.BUG; for (let i = 0; i < n; i++) { const ph = clamp((t - k0 - i * 0.32) / 0.6); if (ph < 1) heart(g, b[0] + Math.sin(i * 2.3) * 60, b[1] - b[2] - ph * 140, 26, alpha('#ff5a8a', 1 - ph)); }
        g.save(); g.translate(E.W - 300, 220); g.rotate(0.06); chunky(g, [[`×${n}`, 150, '#ff6a9a']], 0, 0); chunky(g, [['KISSES', 50, '#fff']], 0, 60); g.restore(); } } });
// s034 — volcano day; Mom hands Hunter the baby
st('s034', 'kitchen', {}, [
  { c: 'HAILEY', x: -720, f: 1, pose: 'point', e: 'happy', look: [1, 0] },
  { c: 'MOM', x: -40, f: 1, pose: holdOut, e: 'happy' }, baby('MOM', { e: [[0, 'deadpan'], [2.5, 'scared']], dy: 0 }),
  { c: 'HUNTER', x: 420, f: -1, pose: [[0, 'stand'], [2, 'reach']], e: [[0, 'smug'], [2, 'surprised']] }],
  { props: [{ type: 'fn', behind: true, d: 0.98, draw: (g, GY) => { table(g, E.W / 2 - 700, GY - 20, 700, '#e8e0d0', 150); volcano(-700, GY - 20)(g); } }], cam: { z: [1.2, 1.28], x: [-40, 20], y: [30, 30] } });
// s035 — Hunter Shaw; the fourth-grade swirlie
fc('s035', 'kitchen', 'HUNTER', [[0, 'smug'], ['flushed', 'smirk']], { x: 260, look: [-0.5, 0],
  over: (g, t, info) => { chunky(g, [['HUNTER SHAW', 84, '#ff6a5a']], 360, E.H - 170, {}); chunky(g, [['flushed your head · 4th grade', 40, '#fff']], 360, E.H - 110); const f = tk('flushed', info); if (t > f - 0.2) { const a = clamp((t - f + 0.2) / 0.3); g.save(); g.globalAlpha *= a; g.translate(420, 380); g.rotate(-0.06);
    ink(g, () => rr(g, -250, -210, 500, 420, 20), '#e8f4f8', 8); ink(g, () => { g.beginPath(); g.ellipse(0, 30, 170, 110, 0, 0, 7); }, '#ffffff', 7); g.fillStyle = '#8ad0f0'; g.beginPath(); g.ellipse(0, 40, 120, 70, 0, 0, 7); g.fill(); for (let k = 0; k < 4; k++) { g.strokeStyle = alpha('#fff', 0.8); g.lineWidth = 6; g.beginPath(); g.arc(0, 40, 20 + k * 22, t * 8 + k, t * 8 + k + 3.5); g.stroke(); } ink(g, () => rr(g, -130, -190, 260, 110, 14), '#ffffff', 6); text(g, '4TH GRADE', 0, 180, { size: 34, color: INK, font: FONTS.title }); g.restore(); } } });
// s036 — held up under the arms, at arm's length
st('s036', 'kitchen', {}, [{ c: 'HUNTER', x: 120, f: -1, pose: holdOut, e: 'nervous' }, baby('HUNTER', { e: 'gross', dy: 30, dx: 40, f: 1, pose: { ...POSES.stand, eF: [16, -186], hF: [24, -214], eB: [-12, -186], hB: [-20, -214] } })],
  { cam: { z: [1.55, 1.6], x: [40, 40], y: [-10, -10] } });
// s037 — SPLORT, and the volcano erupts
st('s037', 'kitchen', {}, [{ c: 'HUNTER', x: 220, f: -1, pose: holdOut, e: [[0, 'nervous'], ['throw', 'gross']] }, baby('HUNTER', { e: [[0, 'gross'], ['throw', 'shocked']], dy: 30, dx: 40, f: 1, pose: { ...POSES.stand, eF: [16, -186], hF: [24, -214], eB: [-12, -186], hB: [-20, -214] } })],
  { props: [{ type: 'fn', d: 1.04, draw: (g, GY) => {} }], cam: { z: [1.4, 1.44], x: [-40, -40], y: [10, 10], shake: ['throw', 14] },
    world: (g, t, info, { GY, list }) => { const th = tk('throw', info); table(g, E.W / 2 - 520, GY + 30, 520, '#e8e0d0', 150); volcano(-520, GY + 30, Math.max(0, t - th), t)(g);
      const b = list.find(n => n.c.c === 'BUG'); if (t > th && b) { const k = clamp((t - th) / 0.25), x0 = b.o.atHip ? b.o.atHip[0] - 20 : E.W / 2, y0 = (b.o.atHip ? b.o.atHip[1] : GY - 400) - 120; g.strokeStyle = '#9ac84a'; g.lineCap = 'round'; g.lineWidth = 34; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 10, y0 + 120 * k, x0 + 40, y0 + 260 * k); g.stroke(); for (let i = 0; i < 6; i++) circle(g, x0 + 30 + Math.sin(i * 3) * 30, y0 + 240 + i * 14, 12, '#b8e06a'); } },
    over: (g, t, info) => { const th = tk('throw', info); if (t > th) stamp(g, t, 'SPLORT!', { at: th, size: 150, color: '#b8e06a', x: E.W * 0.72, y: E.H * 0.25, rot: 0.1 }); } });
// s038 — show & tell
st('s038', 'science', { students: CLASS, board: ['SHOW & TELL ★', 'today: HAILEY', '(bring something cute)'] }, [{ c: 'HAILEY', x: 0, f: 1, walk: [-900, -80, 0, 2.4], pose: Q.hipHold, e: 'happy' }, baby('HAILEY', { e: 'deadpan' })],
  { cam: { z: [1.15, 1.22], x: [-60, -20], y: [20, 20] } });
// s039 — baby POV: rows of faces, your old desk at the back
auto('s039', { draw(g, t, info) {
  const k = t / info.dur, cam = { z: 1.2 + 0.06 * k, x: 0, y: 60 };
  SETFN_science(g, t, cam);
  // looming faces, row
  const R = rng(4); for (let i = 0; i < 7; i++) { const x = E.W * (0.08 + i * 0.14), y = E.H * 0.62 + (i % 2) * 40, o = [OUTFIT.BOY, OUTFIT.GIRL, OUTFIT.JADA, OUTFIT.BOY2, OUTFIT.GIRL2, OUTFIT.BRIANNA, OUTFIT.TYLER][i]; toonFace(g, x, y, 120, { outfit: o, expr: ['awe', 'joy', 'love', 'happy', 'awe', 'joy', 'smile'][i], look: [0, 0.3] }); }
  // the empty desk in the back with a ring
  const dx = E.W * 0.5, dy = E.H * 0.36; box(g, dx - 90, dy, 180, 16, '#c8a060', 4, 4); seg(g, [[dx - 70, dy + 16], [dx - 70, dy + 90]], 6, '#3a3a44'); seg(g, [[dx + 70, dy + 16], [dx + 70, dy + 90]], 6, '#3a3a44');
  const a = ease.inOut(prog(t, 1.0, 2.0)); if (a > 0) { g.strokeStyle = '#ffd04a'; g.lineWidth = 6; g.beginPath(); g.ellipse(dx, dy + 30, 160, 90, 0, -1.6, -1.6 + a * 6.4); g.stroke(); text(g, 'your old desk', dx, dy - 90, { size: 44, color: '#ffd04a', font: FONTS.title, stroke: 8, strokeColor: INK, alpha: a }); }
  // baby-vision vignette (round, soft)
  g.save(); g.fillStyle = 'rgba(10,6,14,.6)'; g.beginPath(); g.rect(0, 0, E.W, E.H); g.ellipse(E.W / 2, E.H / 2, E.W * 0.55, E.H * 0.62, 0, 0, 7); g.fill('evenodd'); g.restore();
  grade(g, null, t, 1); } });
import { science as _sci } from '../sets/sets.js';
function SETFN_science(g, t, cam) { _sci(g, t, cam, { board: ['SHOW & TELL ★', 'today: HAILEY'] }); }
// s040 — Mr. Halvorson's baby voice, ten whole minutes
st('s040', 'science', { board: ['SHOW & TELL ★', 'today: HAILEY'] }, [
  { c: 'HAILEY', x: -260, f: 1, pose: Q.hipHold, e: [[0, 'smile'], [3, 'nervous']] }, baby('HAILEY', { e: 'deadpan', look: [1, 0] }),
  { c: 'TEACHER', x: 230, f: -1, pose: Q.bend, e: 'joy', nod: true, look: [-1, 0.3] }],
  { name: ['MR. HALVORSON', 'detention: humming'], cam: { z: [1.35, 1.42], x: [0, 0], y: [20, 20] },
    world: (g, t, info, { list }) => { const h = list[2]; for (let k = 0; k < 3; k++) { const ph = (t * 0.8 + k / 3) % 1; text(g, ['goo-goo', 'whoozagoodboy', 'ba-ba!'][k], E.W / 2 + 60 + ph * 80, E.H * 0.82 - 560 - ph * 120, { size: 40, color: alpha('#fff4c8', Math.sin(ph * Math.PI)), font: FONTS.title, stroke: 6, strokeColor: INK }); } },
    over: (g, t, info) => { const m = tk('minutes', info) || info.dur * 0.6; if (t > m - 1.2) { const a = clamp((t - m + 1.2) / 0.3); g.save(); g.globalAlpha *= a; FX.clock(g, E.W - 220, 220, 110, (t - m + 1.2) * 600, { face: '#fff8e8' }); chunky(g, [['10 MIN', 56, YEL]], E.W - 220, 400); g.restore(); } } });
// s041 — every girl wants a turn
st('s041', 'science', { desks: false }, [
  { c: 'HAILEY', x: 560, f: -1, pose: Q.hipHold, e: 'smile' }, baby('HAILEY', { e: 'nervous', f: -1 }),
  { c: 'GIRL', x: 220, f: 1, pose: 'reach', e: 'love' }, { c: 'JADA', x: -60, f: 1, pose: 'reach', e: 'joy' }, { c: 'GIRL2', x: -340, f: 1, pose: 'reach', e: 'love' }, { c: 'BRIANNA', x: -620, f: 1, pose: 'reach', e: 'joy' }],
  { cam: { z: [1.2, 1.25], x: [-40, 40], y: [30, 30] }, fx: [['hearts', 'GIRL'], ['hearts', 'BRIANNA']] });
// s042 — Hunter in the back, arms crossed, stained shirt
st('s042', 'science', { desks: false }, [{ c: 'HUNTER', x: 0, y: -6, f: 1, pose: sitCross, e: 'angry', look: [1, 0.1] }],
  { props: [{ type: 'fn', d: 1.02, draw: (g, GY) => { box(g, E.W / 2 - 160, GY - 150, 320, 24, '#c8a060', 5); seg(g, [[E.W / 2 - 130, GY - 126], [E.W / 2 - 130, GY]], 10, '#3a3a44'); seg(g, [[E.W / 2 + 130, GY - 126], [E.W / 2 + 130, GY]], 10, '#3a3a44'); } }],
    cam: { z: [1.7, 1.75], x: [0, 0], y: [80, 80] }, fx: [['stink', 'HUNTER']],
    world: (g, t, info, { list }) => { const n = list[0]; const x = n.o.x + 10, y = n.o.y - 200; g.fillStyle = alpha('#9ac84a', 0.85); g.beginPath(); g.ellipse(x, y, 34, 50, 0.2, 0, 7); g.fill(); circle(g, x - 10, y + 50, 10, alpha('#9ac84a', 0.85)); } });
// sleepover helpers
const sbag = (x, c, d = 1.03) => ({ type: 'fn', d, draw: (g, GY) => { const X = E.W / 2 + x; ink(g, () => rr(g, X - 170, GY - 110, 340, 130, 50), c, 6); seg(g, [[X - 130, GY - 70], [X + 130, GY - 70]], 4, alpha('#fff', 0.5)); } });
const popcorn = (x, d = 1.04) => ({ type: 'fn', d, draw: (g, GY) => { const X = E.W / 2 + x; ink(g, () => { g.beginPath(); g.moveTo(X - 70, GY - 120); g.lineTo(X + 70, GY - 120); g.lineTo(X + 50, GY); g.lineTo(X - 50, GY); g.closePath(); }, '#e04a3a', 5); for (let k = 0; k < 9; k++) circle(g, X - 60 + k * 15, GY - 126 - (k % 3) * 10, 16, '#fff8e0'); } });
const SLEEP = { night: true, mirror: 'class', bedX: -1250 };
const girlsSit = (e = 'happy', look) => [
  { c: 'GIRL', x: -720, y: -40, f: 1, pose: 'sit', e, look }, { c: 'JADA', x: -400, y: -40, f: 1, pose: 'sit', e, look }, { c: 'BRIANNA', x: 400, y: -40, f: -1, pose: 'sit', e, look }, { c: 'GIRL2', x: 720, y: -40, f: -1, pose: 'sit', e, look }];
const bags = [sbag(-720, '#e86a8a'), sbag(-400, '#6ac0e8'), sbag(400, '#a86ae8'), sbag(720, '#e8c04a')];
// s043 — the only boy allowed in
st('s043', 'hroom', SLEEP, [...girlsSit('laugh'), { c: 'HAILEY_PJ', x: 140, y: -40, f: -1, pose: 'sit', e: 'happy' }, { c: 'BUG', x: -100, y: -90, f: 1, pose: 'sit', e: 'smug' }],
  { props: [...bags, sbag(140, '#f2a8c8'), bouncer(-100), popcorn(-250)], cam: { z: [1.15, 1.2], x: [0, 0], y: [40, 40] }, fx: [['laugh', 'GIRL', { n: 4 }]] });
// s044 — the ranking list
ins('s044', 'hroom', SLEEP, (g, t, info, k) => { g.rotate(-0.05); ink(g, () => rr(g, -520, -600, 1040, 1200, 26), '#ffc8dc', 10); ink(g, () => rr(g, -470, -550, 940, 1100, 10), '#fff6fa', 5); for (let i = 0; i < 6; i++) circle(g, -520, -480 + i * 190, 22, '#d0a0b8');
  text(g, '7TH GRADE BOYS ★ RANKED', 0, -470, { size: 56, color: '#d04a7a', font: FONTS.title });
  const rows = [['1. Marcus J.', '♥♥♥'], ['2. Caleb R.', '♥♥'], ['3. Devon', '♥'], ['4. Tyler', '✗'], ['5. Hunter S.', '♥ ?'], ['6. Eli', '✗✗'], ['7. Owen', 'ew']];
  rows.forEach(([n, m], i) => { const a = prog(t, 0.3 + i * 0.75, 0.9 + i * 0.75); if (a <= 0) return; hand(g, n, -400, -340 + i * 130, { size: 64, reveal: a * n.length + 0.5, seed: i + 3, color: '#3a2a4a' }); if (a > 0.9) text(g, m, 330, -340 + i * 130, { size: 60, color: m.includes('♥') ? '#ff4a7a' : '#5a5a6a', font: FONTS.ui, weight: 900 }); }); }, { push: 0.12, z: 0.75, y: 20 });
// s045 — two of them like Caleb, your best friend
ins('s045', 'hroom', SLEEP, (g, t, info, k) => { g.rotate(-0.05); ink(g, () => rr(g, -520, -600, 1040, 1200, 26), '#ffc8dc', 10); ink(g, () => rr(g, -470, -550, 940, 1100, 10), '#fff6fa', 5);
  hand(g, '2. Caleb R.', -400, -100, { size: 110, seed: 4, color: '#3a2a4a' }); text(g, '♥♥', 340, -100, { size: 120, color: '#ff4a7a', font: FONTS.ui });
  const a = ease.outBack(prog(t, 0.3, 0.7)); g.strokeStyle = '#ff4a7a'; g.lineWidth = 10; g.beginPath(); g.ellipse(-20, -100, 480, 120, -0.03, 0, 6.3 * clamp(a)); g.stroke();
  if (a > 0) { g.save(); g.translate(260, 280); g.rotate(0.12); g.scale(a, a); ink(g, () => rr(g, -200, -220, 400, 460, 10), '#ffffff', 8); g.fillStyle = '#9fd0f0'; g.fillRect(-170, -190, 340, 330); toonFace(g, 0, -10, 130, { outfit: OUTFIT.CALEB, expr: 'joy', look: [0, 0] }); hand(g, 'best friend', 0, 190, { size: 46, align: 'center', color: '#2a3a8a' }); g.restore(); } }, { push: 0.08, z: 0.75 });
// s046 — can't wait to tell him
fc('s046', 'hroom', 'BUG', 'joy', { setOpt: SLEEP, x: -60, look: [0.4, -0.3], fx: [['sparkle']] });
// s047 — then you remember
fc('s047', 'hroom', 'BUG', [[0, 'joy'], [0.5, 'sad']], { setOpt: SLEEP, x: -60, look: [0, 0.5], over: (g, t) => { g.fillStyle = `rgba(10,10,40,${0.35 * clamp((t - 0.4) / 0.8)})`; g.fillRect(0, 0, E.W, E.H); } });
// s048 — Hailey: nobody
st('s048', 'hroom', SLEEP, [...girlsSit('awe', [0.6, -0.2]).map((p, i) => ({ ...p, look: [p.x < 0 ? 1 : -1, -0.2] })), { c: 'HAILEY_PJ', x: 60, y: -40, f: 1, pose: [[0, 'sit'], [0.8, sitShrug]], e: [[0, 'neutral'], [0.8, 'flat']] }],
  { props: [...bags, sbag(60, '#f2a8c8')], cam: { z: [1.3, 1.36], x: [0, 0], y: [80, 80] }, fx: [['question', 'JADA', { at: 0.9 }]] });
// s049 — pulls her sleeping bag over her head
st('s049', 'hroom', SLEEP, [{ c: 'HAILEY_PJ', x: 0, y: -40, f: 1, pose: 'sit', e: 'shy' }, { c: 'JADA', x: -520, y: -40, f: 1, pose: 'sit', e: 'surprised', look: [1, 0] }, { c: 'BRIANNA', x: 520, y: -40, f: -1, pose: 'sit', e: 'smirk', look: [-1, 0] }],
  { props: [sbag(-520, '#6ac0e8'), sbag(520, '#a86ae8')], cam: { z: [1.45, 1.5], x: [0, 0], y: [80, 80] }, fx: [['exclaim', 'BRIANNA', { at: 1.4, str: '?!' }]],
    world: (g, t, info, { GY }) => { const k = ease.inOut(prog(t, 0.6, 1.4)), X = E.W / 2, top = lerp(GY - 110, GY - 520, k); ink(g, () => { g.beginPath(); g.moveTo(X - 190, GY + 20); g.lineTo(X - 190, top + 60); g.quadraticCurveTo(X, top - 60, X + 190, top + 60); g.lineTo(X + 190, GY + 20); g.closePath(); }, '#f2a8c8', 6); g.strokeStyle = alpha('#fff', 0.5); g.lineWidth = 4; for (let k2 = 1; k2 < 4; k2++) { g.beginPath(); g.moveTo(X - 180, top + 60 + k2 * (GY - top) / 4); g.lineTo(X + 180, top + 60 + k2 * (GY - top) / 4); g.stroke(); } } });
// s050 — Halloween: a witch and a peanut, door to door
st('s050', 'street', {}, [{ c: 'HAILEY_WITCH', x: 0, f: 1, walk: [-700, 200, 0, 5], pose: Q.hipHold, e: 'happy' }, baby('HAILEY_WITCH', { c: 'BUG_PEANUT', e: 'deadpan', prop: { type: 'bag' } })],
  { cam: { z: [1.4, 1.45], x: [-200, 100], y: [40, 40] } });
function witchHat() {}
// s051 — two candy bars for the peanut
st('s051', 'street', {}, [{ c: 'HAILEY_WITCH', x: -200, f: 1, pose: Q.hipHold, e: 'happy' }, baby('HAILEY_WITCH', { c: 'BUG_PEANUT', e: 'smug', prop: { type: 'bag' } }),
  { c: 'DAD', x: 300, f: -1, pose: 'reach', e: 'joy', outfit: { ...OUTFIT.DAD, color: '#8a4ab0', glasses: false, hair: 'curly', hairColor: '#c8c8c8' } }],
  { cam: { z: [1.5, 1.55], x: [20, 20], y: [10, 10] }, fx: [['hearts', 'DAD']],
    world: (g, t, info, { GY }) => { for (let i = 0; i < 2; i++) { const k = ease.in(prog(t, 0.5 + i * 0.5, 1.1 + i * 0.5)); if (k <= 0 || k >= 1) continue; const x = lerp(E.W / 2 + 250, E.W / 2 - 40, k), y = lerp(GY - 380, GY - 300, k) - Math.sin(k * Math.PI) * 120; g.save(); g.translate(x, y); g.rotate(k * 4); box(g, -40, -14, 80, 28, ['#7a3a1a', '#e04a3a'][i], 6, 4); g.restore(); }
      text(g, '×2', E.W / 2 - 80, GY - 560, { size: 80, color: YEL, font: FONTS.title, stroke: 10, strokeColor: INK, alpha: clamp((t - 1.6) / 0.3) }); } });
// s052 — one porch light is off: yours
st('s052', 'street', { dark: 0 }, [{ c: 'HAILEY_WITCH', x: -720, f: 1, pose: Q.hipHold, e: 'neutral', dim: true }, baby('HAILEY_WITCH', { c: 'BUG_PEANUT', e: 'sad', look: [1, -0.3] })],
  { cam: { z: [1.0, 1.4], x: [-120, 0], y: [-60, -120] }, over: (g, t, info) => { const a = clamp((t - 2.5) / 0.6); if (a > 0) text(g, 'your house', E.W / 2, E.H * 0.2, { size: 56, color: alpha('#ffd890', a), font: FONTS.title, stroke: 8, strokeColor: INK }); } });
// s053 — the movies
st('s053', 'movies', {}, [{ c: 'HAILEY', x: -60, y: sitY('HAILEY', 170), f: 1, pose: Q.sitHold, e: 'happy', look: [0, -0.6], prop: { type: 'bag', hand: 'B' } }, { c: 'BUG', hold: 'HAILEY', pose: 'sit', e: 'flat', f: 1, dy: 10 }],
  { props: [{ type: 'fn', d: 1.02, draw: (g, GY) => seatsFront(g, E.W / 2 - 60, GY + 120, 5) }], cam: { z: [1.15, 1.22], x: [0, 0], y: [20, 20] },
    world: (g, t, info, { GY }) => { ink(g, () => { g.beginPath(); g.moveTo(E.W / 2 + 180, GY - 330); g.lineTo(E.W / 2 + 290, GY - 330); g.lineTo(E.W / 2 + 270, GY - 190); g.lineTo(E.W / 2 + 200, GY - 190); g.closePath(); }, '#e04a3a', 5); for (let k = 0; k < 6; k++) circle(g, E.W / 2 + 190 + k * 18, GY - 340 - (k % 2) * 10, 16, '#fff8e0'); } });
// s054 — you get her lap
st('s054', 'movies', {}, [{ c: 'HAILEY', x: -60, y: sitY('HAILEY', 170), f: 1, pose: Q.sitHold, e: 'smile', look: [0, -0.6] }, { c: 'BUG', hold: 'HAILEY', pose: 'sit', e: 'deadpan', f: 1, dy: 10, look: [0, 0] }],
  { cam: { z: [1.8, 1.85], x: [0, 0], y: [0, 0] } });
// s055 — scary part: a hand slaps over his eyes; she screams
st('s055', 'movies', { scary: true }, [{ c: 'HAILEY', x: -60, y: sitY('HAILEY', 170), f: 1, pose: Q.sitHold, e: 'scared', shake: true, look: [0, -0.8] }, { c: 'BUG', hold: 'HAILEY', pose: 'sit', e: 'flat', f: 1, dy: 10 }],
  { cam: { z: [1.7, 1.75], x: [0, 0], y: [0, 0], shake: [0.2, 8] }, over: (g, t, info, { heads }) => { const b = heads.BUG; if (b && t > 0.25) mitt(g, b[0] + 10, b[1] - b[2] * 0.2, b[2] * 0.5, 0.2); stamp(g, t, 'AAAH!', { at: 0.3, size: 120, color: '#ff4a4a', x: E.W * 0.75, y: E.H * 0.2, rot: 0.1 }); } });
// s056 — three months of HAI-LEY
st('s056', 'living', { tv: false }, [
  { c: 'HAILEY', x: -240, y: -40, f: 1, rot: Math.PI / 2 * 0, pose: Q.kneelHand, e: 'happy', nod: true, look: [1, 0.2] },
  { c: 'BUG', x: 160, y: -6, f: -1, pose: 'sit', e: 'deadpan', look: [-1, 0] }],
  { cam: { z: [1.7, 1.75], x: [-20, -20], y: [80, 80] },
    over: (g, t, info) => { const syl = ['HAI-', 'LEY', 'HAI-', 'LEY']; syl.forEach((s, i) => { const a = clamp((t - 0.3 - i * 0.8) / 0.2) * clamp((0.3 + i * 0.8 + 0.75 - t) / 0.2); if (a > 0) chunky(g, [[s, 110, '#ff8ab0']], E.W * 0.42, E.H * 0.24, { alpha: a, rot: -0.05 }); });
      g.save(); g.translate(E.W - 260, 140); chunky(g, [['DAY 91', 54, '#fff']], 0, 0); g.restore(); } });
// s057 — MAMA! DADA!
st('s057', 'living', { tv: false }, [
  { c: 'MOM', x: -360, f: 1, pose: Q.lean, e: 'joy', look: [1, 0.4] }, { c: 'DAD', x: 360, f: -1, pose: Q.lean, e: 'joy', look: [-1, 0.4] },
  { c: 'BUG', x: 0, y: -6, f: 1, pose: 'sit', e: 'deadpan', look: [[0, [-1, -0.2]], [1.1, [1, -0.2]]] }],
  { cam: { z: [1.45, 1.5], x: [0, 0], y: [40, 40] }, over: (g, t, info) => { chunky(g, [['MAMA!', 100, '#ff8a6a']], E.W * 0.25, E.H * 0.18, { alpha: clamp(t / 0.2), rot: -0.08 }); chunky(g, [['DADA!', 100, '#6ab0ff']], E.W * 0.75, E.H * 0.18, { alpha: clamp((t - 1.0) / 0.2), rot: 0.08 }); } });
// s058 — first word: Hailey
fc('s058', 'living', 'BUG', [[0, 'thinking'], ['Hailey', 'smile']], { setOpt: { tv: false }, x: -120, look: [0.4, -0.2] });
// s059 — she screams, calls Grandma, tells the entire seventh grade
st('s059', 'living', { tv: false }, [{ c: 'HAILEY', x: 200, f: -1, pose: [[0, 'cheer'], [1.6, Q.standPhone]], e: [[0, 'joy'], [1.6, 'happy']], bounce: true, prop: { type: 'phone' } }, { c: 'BUG', x: -300, y: -6, f: 1, pose: 'sit', e: 'smug', look: [1, -0.5] }],
  { cam: { z: [1.3, 1.36], x: [0, 0], y: [40, 40] },
    over: (g, t, info) => { const R = rng(7); for (let i = 0; i < 14; i++) { const at = 1.8 + i * 0.18, a = ease.outBack(prog(t, at, at + 0.3)); if (a <= 0) continue; const x = E.W * (0.15 + R() * 0.7), y = E.H * (0.1 + R() * 0.45); g.save(); g.translate(x, y); g.scale(a, a); ink(g, () => rr(g, -150, -40, 300, 80, 24), '#ffffff', 5); circle(g, -110, 0, 24, ['#ff6a9a', '#6ab0ff', '#ffc61a', '#5ad08a'][i % 4]); text(g, ['OMG!!!', 'SHE SAID IT', 'no way 😭', 'HAILEY!!', 'grandma ☎', '♥♥♥'][i % 6], 20, 2, { size: 30, color: INK, font: FONTS.ui, weight: 900 }); g.restore(); } chunky(g, [['AAAAAH!', 120, '#ff6a9a']], E.W * 0.62, E.H * 0.18, { alpha: clamp(t / 0.2) * clamp((1.6 - t) / 0.3), rot: 0.06 }); } });
// s060 — one word; twelve years saved up
data('s060', 'VOCABULARY REPORT', (g, t, info, k, { pw }) => {
  text(g, 'WORDS SAID', -pw / 2 + 80, -160, { size: 52, color: INK, font: FONTS.title, align: 'left' }); text(g, '1', pw / 2 - 80, -160, { size: 80, color: '#5ad08a', font: FONTS.title, align: 'right' });
  ink(g, () => rr(g, -pw / 2 + 80, -100, 30, 40, 10), '#5ad08a', 4);
  text(g, 'WORDS SAVED UP', -pw / 2 + 80, 40, { size: 52, color: INK, font: FONTS.title, align: 'left' }); text(g, "12 YEARS' WORTH", pw / 2 - 80, 40, { size: 60, color: '#e0302a', font: FONTS.title, align: 'right' });
  const p = ease.out(prog(t, 1.4, 3.6)), bw = (pw - 160) * (0.2 + 1.0 * p); ink(g, () => rr(g, -pw / 2 + 80, 100, Math.min(bw, pw - 160), 60, 20), '#e0302a', 5);
  if (bw > pw - 160) { const over = bw - (pw - 160); ink(g, () => rr(g, pw / 2 - 80, 100, over, 60, 20), '#e0302a', 5); for (let i = 0; i < 8; i++) { const ph = (t * 1.3 + i / 8) % 1; text(g, ['blah', 'actually', 'Caleb', 'the note', 'Hailey', 'Mom'][i % 6], pw / 2 - 60 + ph * 200, 130 - ph * 260 + i * 6, { size: 30, color: alpha('#e0302a', 1 - ph), font: FONTS.title }); } }
}, { bg: ['#14203a', '#1a2a4a', '#24345a'], glow: '#5ad08a' });
