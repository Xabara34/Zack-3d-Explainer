// shots/03_class_lunch_inspector.js — s055–s110: Miss Henderson, the match numbers, Maya, Chloe vs Ethan, the inspector.
import { E, V, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, S } from '/engine/core.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { auto, P, tk, phoneCard, board, heart, meter, SETFN, OUTFIT } from '../lib/director.js';
import { thoughtCloud, holoTags } from '../lib/comic.js';

const FACE = (c, e, o = {}) => ({ face: { c, e, ...o } });
const TAB = (x = 0, w = 1000) => ({ type: 'cafTable', x, w });
const CLASS = { set: 'classroom', setOpt: { students: true } };
const blurBG = (g, t, set, opt = {}, z = 1.25) => { blurLayer(g, 14, (g) => SETFN[set](g, t, { z, x: 0 }, opt)); };
const HEN = (o = {}) => ({ c: 'HENDERSON', x: 0, f: -1, pose: 'crossArms', e: 'angry', ...o });
const deskSit = (c, x, o = {}) => ({ c, x, f: 1, pose: 'sit', ...o });

// ---------- English class ----------
auto('s055', { ...CLASS, cam: { z: [0.95, 1.02], x: [-60, 40] }, s: 1.6, cast: [
  HEN({ x: 0, y: -10, pose: [[0, 'crossArms'], [1.2, 'point']] }), deskSit('ALEX', -520, { e: 'nervous', walk: [-1200, -520, 0, 1.0], pose: 'stand' }), deskSit('DANIEL', 520, { f: -1, e: 'worried' })] });
auto('s056', { kind: 'card', draw: (g, t, info) => {
  blurBG(g, t, 'classroom', { students: true }); veil(g, '#0a0812', 0.45);
  const ui = S().ui, x = E.W * 0.3, y = E.H * 0.56, k = ease.out(prog(t, 0, 0.4));
  // polaroid mugshot
  g.save(); g.translate(x, y); g.rotate(-0.05); g.scale(k, k); rr(g, -230, -290, 460, 560, 14); g.fillStyle = '#f2ece0'; g.fill(); g.fillStyle = '#2a3450'; g.fillRect(-200, -260, 400, 400);
  for (let i = 0; i < 6; i++) { seg(g, [[-200, -240 + i * 70], [200, -240 + i * 70]], 2, alpha('#fff', 0.15)); }
  drawFigure(g, { x: 0, y: 240, s: 1.7, facing: 1, outfit: OUTFIT.HENDERSON, pose: POSES.crossArms, expr: 'angry', rim: { color: '#9fc0ff', dir: [-0.6, -0.6], w: 5 }, shadow: false }); g.restore();
  text(g, 'MISS HENDERSON', x, y + 240, { size: 40, color: '#1a1622', font: FONTS.title });
  const rows = [['AGE', '42', 'age'], ['STATUS', 'SINGLE', 'single'], ['MOOD', 'PERMANENTLY FURIOUS', 'furious'], ['RECORD', 'DETENTION FOR BREATHING', 'detention']];
  rows.forEach(([a, b, w], i) => { const at = tk(w, info) - 0.1, p = clamp((t - at) / 0.25); if (p <= 0) return; const yy = E.H * 0.3 + i * 120;
    text(g, a, E.W * 0.52, yy, { size: 30, color: ui.sub, font: FONTS.ui, weight: 900, align: 'left', alpha: p, spacing: 3 }); text(g, b, E.W * 0.52, yy + 48, { size: i === 3 ? 44 : 54, color: i === 2 || i === 3 ? ui.accent : ui.gold, font: FONTS.title, align: 'left', alpha: p, glow: 14, glowColor: alpha(ui.gold, 0.4) }); });
  if (t > tk('furious', info)) FX.rings(g, x, y - 100, t - tk('furious', info), { r0: 80, r1: 380, a: 0.3, color: ui.accent });
} });
auto('s057', { kind: 'card', draw: (g, t, info) => {
  blurBG(g, t, 'classroom'); veil(g, '#0a0812', 0.4);
  const x = E.W / 2, y = E.H / 2 + 30, k = ease.outBack(prog(t, 0.1, 0.5));
  g.save(); g.translate(x, y); g.rotate(0.04); g.scale(k, k); rr(g, -420, -250, 840, 500, 12); g.fillStyle = '#f6d9d6'; g.fill(); g.fillStyle = '#c0392b'; g.fillRect(-420, -250, 840, 90);
  text(g, 'DETENTION SLIP', 0, -205, { size: 50, color: '#fff', font: FONTS.title, spacing: 6 });
  [['STUDENT:', 'DANIEL'], ['OFFENSE:', 'BREATHING TOO LOUDLY']].forEach(([a, b], i) => { text(g, a, -370, -80 + i * 110, { size: 32, color: '#6a3030', font: FONTS.ui, weight: 900, align: 'left' }); text(g, b, -150, -80 + i * 110, { size: i ? 40 : 46, color: '#1a1622', font: FONTS.title, align: 'left' }); seg(g, [[-160, -50 + i * 110], [380, -50 + i * 110]], 2, '#a07070'); });
  const st = tk('breathing', info), sk = ease.outBack(prog(t, st, st + 0.3)); if (sk > 0) { g.save(); g.translate(230, 150); g.rotate(-0.2); g.scale(sk * 1.1, sk * 1.1); g.strokeStyle = '#c0392b'; g.lineWidth = 8; rr(g, -150, -50, 300, 100, 12); g.stroke(); text(g, 'GUILTY', 0, 4, { size: 54, color: '#c0392b', font: FONTS.title, spacing: 6 }); g.restore(); }
  g.restore();
} });
auto('s058', { set: 'classroom', ...FACE('HENDERSON', 'angry', { x: 0, r: V(340, 360), push: 0.15 }), cam: { shake: [0.2, 16] }, fx: [['rings']] });
auto('s059', { ...CLASS, cam: { z: [1.15, 1.25], x: [0, 20] }, cast: [HEN({ x: 120, pose: 'explain', e: 'angry' })],
  fg: [{ c: 'ALEX', x: -660, y: 470, f: 1, pose: 'sit' }],
  tags: { on: 'HENDERSON', items: [['MILLIONAIRE', 'millionaire'], ['UNDER 30', 'under'], ['SIX-PACK', 'pack'], ['NO CHILDREN', 'children'], ['TREATS ME LIKE A QUEEN', 'queen']], tone: 'pink', size: 44, dx: 300, dy: 40 } });
auto('s060', { ...CLASS, cam: { z: [1.15, 1.18] }, props: [{ type: 'desk', x: -300 }, { type: 'desk', x: 300 }], cast: [deskSit('ALEX', -320, { pose: P.coverMouth, e: 'joy', bounce: true }), deskSit('DANIEL', 280, { f: -1, pose: P.sitLean, e: 'confused' })] });
auto('s061', { ...CLASS, cam: { z: [1.22, 1.28], x: [-40, -30] }, props: [{ type: 'desk', x: -240 }, { type: 'desk', x: 300 }], cast: [deskSit('ALEX', -260, { pose: P.sitLean, e: 'smirk', look: [0.6, 0] }), deskSit('DANIEL', 280, { f: -1, pose: P.sitLean, e: [[0, 'neutral'], ['billionaire', 'shocked']] })] });
auto('s062', { set: 'classroom', ...FACE('DANIEL', 'shocked', { x: 200, push: 0.1 }), fx: [['sweat']],
  over: (g, t, info, { cx, cy, r }) => { const a = clamp(t / 0.2); text(g, 'HRRK—', cx - r * 1.7, cy - r * 0.9, { size: 64, color: S().ui.gold, alpha: a, glow: 14, glowColor: 'rgba(255,190,60,.6)', font: FONTS.title }); } });
auto('s063', { ...CLASS, cam: { z: [1.0, 1.05] }, props: [{ type: 'desk', x: -420 }], cast: [deskSit('ALEX', -440, { e: [[0, 'joy'], ['ma', 'nervous']], pose: [[0, P.coverMouth], ['ma', 'sit']] }), HEN({ x: 380, f: -1, pose: [[0, 'crossArms'], [0.3, 'point']], e: 'angry' })] });
auto('s064', { ...CLASS, cam: { z: [1.2, 1.25] }, cast: [HEN({ x: 200, pose: 'point', e: 'angry', look: [-0.6, 0.2] })], fg: [{ c: 'ALEX', x: -640, y: 470, f: 1, pose: 'sit' }] });
auto('s065', { kind: 'card', draw: (g, t, info) => {
  blurBG(g, t, 'classroom'); veil(g, '#0a0812', 0.4);
  const x = E.W / 2, y = E.H * 0.5, r = 320;
  FX.clock(g, x, y, r, 14 * 3600 + 25 * 60 + Math.floor(t * 4) * 0.25, { face: '#efe6d6' });
  const sw = Math.min(12, Math.floor(t * 12 / 2.2)); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha(S().ui.accent, 0.35); g.beginPath(); g.moveTo(x, y); g.arc(x, y, r * 0.9, -Math.PI / 2, -Math.PI / 2 + (sw / 60) * Math.PI * 2); g.fill(); g.restore();
  const a = clamp((t - tk('12', info)) / 0.2); text(g, '12 SECONDS LATE', x, y + r + 90, { size: 70, color: S().ui.gold, alpha: a, glow: 18, glowColor: 'rgba(255,190,60,.6)', spacing: 4 });
} });
auto('s066', { set: 'classroom', ...FACE('ALEX', [[0, 'nervous'], ['future', 'smirk']], { x: -220, look: [0.4, -0.1] }) });
auto('s067', { ...CLASS, setOpt: { students: true, studentPose: 'sitBack', studentExpr: 'joy' }, cam: { z: [1.0, 0.97], shake: [0.1, 8] }, s: 1.5,
  cast: [deskSit('ALEX', -500, { e: 'smirk' }), deskSit('DANIEL', 480, { f: -1, pose: P.sitFaceHands, e: 'worried' }), HEN({ x: 0, pose: 'handsOnHead', e: 'angry' })], fx: [['laugh', 'HENDERSON', { n: 10 }]] });
auto('s068', { set: 'classroom', setOpt: { mood: 'dusk' }, ...FACE('HENDERSON', 'angry', { x: 0, r: V(360, 380), push: 0.2 }), cam: { shake: [0.15, 22] },
  over: (g, t) => { veil(g, '#c0392b', 0.12 * clamp(t / 0.2), 'source-over'); FX.speedLines(g, t, { count: 60, a: 0.25 }); } });
auto('s069', { ...CLASS, cam: { z: [1.15, 1.2] }, props: [{ type: 'desk', x: -300 }, { type: 'desk', x: 300 }], cast: [deskSit('ALEX', -320, { e: 'nervous', look: [0.6, 0] }), deskSit('DANIEL', 280, { f: -1, pose: [[0, P.sitFaceHands], ['why', P.sitPoint]], e: [[0, 'worried'], ['why', 'angry']] })] });
// ---------- lunch: the numbers ----------
const LUNCH = [
  { c: 'MARCUS', x: -720, f: 1, pose: 'sit', e: 'smirk' }, { c: 'CHLOE', x: -380, f: 1, pose: 'sit', e: 'neutral' }, { c: 'KEVIN', x: 30, f: -1, pose: 'sit', e: 'smile' }, { c: 'BRITNEY', x: 420, f: -1, pose: 'sit', e: 'smirk' }, { c: 'FRIENDA', x: 720, f: -1, pose: 'sit', dim: true }];
auto('s070', { set: 'cafeteria', cam: { z: [0.95, 1.0] }, s: 1.35, props: [TAB(-500, 900), TAB(500, 900)], cast: LUNCH,
  meter: LUNCH.slice(0, 4).map((c, i) => ({ on: c.c, pct: [6, 2, 4, 0.01][i], at: 0.8 + i * 0.25, size: 0.7 })) });
auto('s071', { kind: 'card', draw: (g, t, info) => board(g, t, info, { set: 'cafeteria', title: 'MATCH CHANCE', sub: 'SOMEONE WHO MEETS EVERY REQUIREMENT', rows: [
  { label: 'MARCUS', pct: 6, at: 'marcus', color: '#3fb950', scale: 6 }, { label: 'CHLOE', pct: 2, at: 'chloe', color: '#8a5ad6', scale: 6 }, { label: 'KEVIN', pct: 4, at: 'kevin', color: '#7a7a3a', scale: 6 }, { label: 'BRITNEY', pct: 0.01, at: 'brittany', color: '#f29ac0', scale: 6 }] }) });
auto('s072', { set: 'cafeteria', cam: { z: [1.35, 1.45], x: [120, 160] }, props: [TAB(300, 900)], cast: [{ c: 'BRITNEY', x: 330, f: -1, pose: 'sit', e: 'smirk' }],
  fg: [{ c: 'ALEX', x: -540, y: 360, f: 1, pose: [[0, 'stand'], [0.9, 'pointUp']] }], meter: { on: 'BRITNEY', pct: 0.01, at: 0, size: 1.1 },
  over: (g, t, info, { heads }) => { const h = heads.BRITNEY, st = tk('tapped', info) + 0.1; if (h && t > st) FX.rings(g, h[0], h[1] - h[2] - 120, t - st, { r0: 30, r1: 260, a: 0.6, color: S().ui.accent }); } });
auto('s073', { kind: 'card', draw: (g, t, info) => {
  SETFN.void(g, t, { z: 1, x: 0 }); const ui = S().ui; const x = E.W / 2, y = E.H * 0.44;
  text(g, 'CHANCE OF FINDING SOMEONE', x, E.H * 0.2, { size: 40, color: ui.cream, alpha: clamp(t / 0.3), spacing: 4 });
  text(g, 'WHO MEETS ALL REQUIREMENTS', x, E.H * 0.2 + 56, { size: 40, color: ui.cream, alpha: clamp((t - 0.3) / 0.3), spacing: 4 });
  const v = lerp(100, 0.01, ease.inOut(prog(t, 0.6, 3.2))); const c = v > 50 ? '#5fd39a' : v > 5 ? ui.gold : ui.accent;
  text(g, (v < 1 ? v.toFixed(2) : Math.round(v)) + '%', x, y + 80, { size: 220, color: c, glow: 40, glowColor: alpha(c, 0.6), font: FONTS.ui, weight: 900 });
  // 10,000 dots, one lit
  const cols = 100, rows2 = 12, w = E.W * 0.7, x0 = x - w / 2, y0 = E.H * 0.72, a2 = clamp((t - 3.2) / 0.4); if (a2 > 0) { for (let r = 0; r < rows2; r++) for (let c2 = 0; c2 < cols; c2++) { const lit = r === 7 && c2 === 63; g.fillStyle = lit ? ui.gold : alpha('#9fb0d8', 0.25 * a2); g.fillRect(x0 + c2 * (w / cols), y0 + r * 16, 6, 6); } FX.rings(g, x0 + 63 * (w / cols) + 3, y0 + 7 * 16 + 3, t - 3.2, { r0: 6, r1: 60, a: 0.8, color: ui.gold }); text(g, '1 IN 10,000', x, y0 + 230, { size: 40, color: ui.gold, alpha: a2, spacing: 4 }); }
} });
auto('s074', { set: 'cafeteria', cam: { z: [1.12, 1.18] }, props: [TAB(150, 1100)], cast: [{ c: 'FRIENDA', x: -200, f: 1, pose: 'sit', e: 'neutral' }, { c: 'BRITNEY', x: 330, f: -1, pose: [[0, 'sit'], ['only', P.sitRaise], ['lower', 'sit']], e: [[0, 'neutral'], ['only', 'angry']] }],
  tags: { on: 'BRITNEY', items: [['RICH', 'rich', { check: 'rich' }], ['HANDSOME', 'handsome', { check: 'handsome' }], [`6'3"`, 'only', { cross: '3+0.3' }]], dx: -40, size: 44 } });
auto('s075', { set: 'cafeteria', cam: { z: [1.15, 1.2] }, props: [TAB()], cast: [{ c: 'ALEX', x: -300, f: [[0, -1], ['daniel', 1]], pose: [[0, 'sit'], ['she', P.sitPoint]], e: 'smirk' }, { c: 'DANIEL', x: 300, f: -1, pose: 'sit', e: 'confused' }] });
auto('s076', { kind: 'card', draw: (g, t, info) => {
  UI.blueprint(g); const ui = S().ui, gy = E.H * 0.86, bp = UI.bpStroke();
  UI.lineFigure(g, { x: E.W * 0.38, y: gy, s: 2.9, color: bp }); UI.lineFigure(g, { x: E.W * 0.62, y: gy, s: 3.05, color: '#ffd27a' });
  seg(g, [[E.W * 0.25, gy], [E.W * 0.75, gy]], 3, alpha(bp, 0.6));
  const h1 = gy - 232 * 2.9, h2 = gy - 232 * 3.05; seg(g, [[E.W * 0.3, h1], [E.W * 0.7, h1]], 2, alpha(bp, 0.5)); seg(g, [[E.W * 0.55, h2], [E.W * 0.7, h2]], 2, alpha('#ffd27a', 0.6));
  text(g, `6'3"`, E.W * 0.3, h1 - 30, { size: 44, color: bp, font: FONTS.ui, weight: 900 }); text(g, `6'5"`, E.W * 0.7, h2 - 30, { size: 44, color: '#ffd27a', font: FONTS.ui, weight: 900 });
  UI.dimension(g, t, { x1: E.W * 0.74, y1: h1, x2: E.W * 0.74, y2: h2, str: '2 in', start: 0.3 });
  const a = clamp((t - 1.2) / 0.3); text(g, 'REJECTED', E.W * 0.38, E.H * 0.2, { size: 80, color: ui.accent, alpha: a, glow: 20, glowColor: 'rgba(255,80,60,.6)', spacing: 8 });
} });
auto('s077', { set: 'cafeteria', cam: { z: [1.2, 1.25], x: [60, 80] }, props: [TAB(200, 900)], cast: [{ c: 'DANIEL', x: 260, f: -1, pose: [[0, 'sit'], [0.4, P.sitRaise]], e: 'smirk', nod: true }] });
auto('s078', { set: 'cafeteria', ...FACE('ALEX', 'smirk', { x: -220, look: [0.3, 0] }), over: (g, t, info, { cx, cy, r }) => { const st = tk('subscription', info); if (t < st) return; const k = ease.outBack(prog(t, st, st + 0.4)); g.save(); g.translate(cx + r * 2.0, cy + r * 0.3); g.scale(k, k); g.rotate(0.06); rr(g, -220, -80, 440, 160, 18); g.fillStyle = 'rgba(14,20,38,.92)'; g.fill(); g.strokeStyle = S().ui.gold; g.lineWidth = 3; g.stroke(); text(g, 'SINGLE+', 0, -26, { size: 46, color: S().ui.gold, font: FONTS.title }); text(g, 'LIFETIME PLAN ✓', 0, 34, { size: 28, color: S().ui.cream, font: FONTS.ui, weight: 900 }); g.restore(); } });
// ---------- Maya ----------
const MAYA_BENCH = { type: 'bench', x: 300, behind: true };
auto('s079', { set: 'library', cam: { z: [0.92, 1.02], x: [-120, 60] }, s: 1.5, props: [MAYA_BENCH], cast: [{ c: 'MAYA', x: 260, f: -1, y: -40, pose: P.sitRead, prop: 'paper', e: 'smile', still: true }, { c: 'ALEX', x: -500, f: 1, walk: [-1000, -500, 0, 1.4], e: 'neutral' }],
  name: ['MAYA', 'QUIET. READS A LOT.', '#2fa3a0'] });
auto('s080', { set: 'library', cam: { z: [1.2, 1.28], x: [60, 90] }, props: [MAYA_BENCH], cast: [{ c: 'MAYA', x: 280, f: -1, y: -40, pose: P.sitRead, prop: 'paper', e: 'smile' }], fx: [['shimmer', 'MAYA'], ['sparkle', 'MAYA']],
  tags: { on: 'MAYA', items: [['KIND', 'kind'], ['LOYAL', 'loyal'], ['FUNNY', 'funny']], tone: 'teal', dx: -40 }, meter: { on: 'MAYA', x: -420, y: E.H * 0.45, pct: 87, at: 'match', label: 'MATCH CHANCE', size: 1.1 } });
auto('s081', { set: 'library', ...FACE('ALEX', 'surprised', { x: -220, look: [0.5, 0] }) });
auto('s082', { set: 'library', cam: { z: [1.05, 1.1] }, cast: [
  { c: 'MAYA', x: 120, f: 1, pose: [[0, 'stand'], ['helping', P.bend]], e: 'smile' }, { c: 'KID', x: 420, f: -1, pose: [[0, 'sad'], ['books', P.hold]], e: [[0, 'sad'], ['books', 'happy']], s: 1.6 }],
  world: (g, t, info, { GY }) => { const cols = ['#c0503a', '#3a7ab0', '#e0c060', '#4a8a5a']; const pick = tk('pick', info); cols.forEach((c, i) => { const up = clamp((t - pick - i * 0.3) / 0.4); const x = E.W / 2 + 230 + i * 50, y = lerp(GY - 14, GY - 260, up); g.save(); g.translate(x, y); g.rotate((1 - up) * (i - 1.5) * 0.6); rr(g, -34, -12, 68, 24, 4); g.fillStyle = c; g.fill(); g.restore(); }); } });
auto('s083', { set: 'hallway', cam: { z: [1.0, 1.05], x: [-200, 300] }, cast: [
  { c: 'ALEX', x: -300, f: 1, walk: [-700, 700], e: [[0, 'neutral'], ['fun', 'smirk']] },
  { c: 'X', x: 200, f: -1, s: 1.6, dim: true, pose: 'talk' }, { c: 'FRIENDB', x: 500, f: -1, s: 1.6, dim: true, pose: 'phone', prop: 'phone' }], s: 1.75,
  over: (g, t, info) => { const a = clamp((t - 0.6) / 0.4) * clamp((info.dur - t) / 0.4); if (a > 0) { g.save(); g.globalAlpha *= a * 0.6; const x = E.W * 0.12; text(g, 'MAYA  87%', x, E.H * 0.2, { size: 36, color: '#5fd39a', font: FONTS.ui, weight: 900, align: 'left' }); text(g, '← behind him', x, E.H * 0.2 + 46, { size: 26, color: S().ui.sub, font: FONTS.ui, weight: 900, align: 'left' }); g.restore(); } } });
// ---------- Chloe vs Ethan ----------
auto('s084', { set: 'hallway', cam: { z: [1.08, 1.12] }, cast: [{ c: 'ETHAN', x: -280, f: 1, pose: [[0, 'stand'], [0.8, 'holdFront']], e: 'nervous', prop: 'paper' }, { c: 'CHLOE', x: 300, f: -1, pose: 'crossArms', e: 'neutral' }], name: ['ETHAN', 'HOPEFUL', '#3a9ad6'] });
auto('s085', { set: 'hallway', cam: { z: [1.15, 1.2] }, cast: [{ c: 'ETHAN', x: -280, f: 1, pose: 'holdFront', e: [[0, 'happy'], ['sorry', 'sad']], prop: 'paper' }, { c: 'CHLOE', x: 300, f: -1, pose: [[0, 'crossArms'], ['established', 'explain']], e: 'smirk' }] });
auto('s086', { set: 'hallway', ...FACE('ETHAN', [[0, 'surprised'], ['17', 'confused']], { x: -220 }) });
auto('s087', { set: 'hallway', cam: { z: [1.2, 1.25], x: [60, 70] }, cast: [{ c: 'CHLOE', x: 260, f: -1, pose: [[0, 'explain'], ['plan', 'point']], e: 'smirk' }], fg: [{ c: 'ETHAN', x: -620, y: 470, f: 1, pose: 'sad' }],
  tags: { on: 'CHLOE', items: [['5-YEAR PLAN', 'plan'], ['RETIREMENT FUND', 'plan+0.3']], tone: 'coral', size: 40 } });
auto('s088', { set: 'hallway', cam: { z: [1.05, 1.1] }, cast: [{ c: 'ETHAN', x: -560, f: 1, pose: 'sad', e: 'sad', dim: true }, { c: 'ALEX', x: -120, f: 1, walk: [-900, -120, 0, 0.9], pose: [[0, 'stand'], ['chloe', 'point']], e: 'smirk' }, { c: 'CHLOE', x: 380, f: -1, pose: 'crossArms', e: 'angry' }] });
auto('s089', { set: 'hallway', cam: { z: [1.15, 1.2] }, cast: [{ c: 'ALEX', x: -300, f: 1, pose: [[0, 'stand'], ['just', 'shrug']], e: 'smirk' }, { c: 'CHLOE', x: 300, f: -1, pose: [[0, 'crossArms'], ['just', P.hip]], e: [[0, 'angry'], ['just', 'shocked']] }],
  over: (g, t, info, { heads }) => { const h = heads.ALEX; const st = tk('established', info); if (!h || t < st) return; const k = ease.outBack(prog(t, st, st + 0.3)); g.save(); g.translate(h[0] - 20, h[1] - h[2] * 5.2); g.scale(k, k); rr(g, -90, -44, 180, 88, 14); g.fillStyle = '#4a8a5a'; g.fill(); text(g, '$2', 0, 4, { size: 58, color: '#eaffea', font: FONTS.title }); g.restore(); } });
auto('s090', { set: 'hallway', cam: { z: [1.0, 0.97], shake: [0.2, 6] }, s: 1.5, cast: [
  { c: 'BOY', x: -760, f: 1, pose: 'cheer', e: 'joy', bounce: true, dim: true }, { c: 'ALEX', x: -380, f: 1, pose: 'relaxed', e: 'smirk' }, { c: 'ETHAN', x: -120, f: 1, pose: 'cheer', e: 'joy', bounce: true },
  { c: 'CHLOE', x: 300, f: [[0, -1], ['stormed', 1]], walk: [300, 1300, 'stormed', 'off+0.8'], pose: 'crossArms', e: 'angry' }, { c: 'GIRL', x: 760, f: -1, pose: P.laugh, e: 'joy', bounce: true, dim: true }], fx: [['laugh', '#2', { n: 10 }]] });
auto('s091', { set: 'hallway', cam: { z: [1.2, 1.28] }, cast: [{ c: 'ETHAN', x: 230, f: -1, pose: 'relaxed', e: 'smile' }], fx: [['shimmer', 'ETHAN']],
  tags: { on: 'ETHAN', items: [['PRETTY', 'pretty'], ['SUPPORTIVE', 'supportive'], ['LIKES VIDEO GAMES', 'games']], tone: 'teal', dx: -40 } });
auto('s092', { set: 'hallway', cam: { z: [1.15, 1.2] }, cast: [{ c: 'ALEX', x: -220, f: 1, pose: [[0, 'stand'], ['patted', P.pat]], e: 'smirk' }, { c: 'ETHAN', x: 120, f: -1, pose: 'relaxed', e: [[0, 'sad'], ['dodged', 'happy']] }] });
// ---------- the inspector ----------
auto('s093', { kind: 'card', bubbles: false, draw: (g, t, info) => phoneCard(g, t, info, { set: 'hallway', title: 'SCHOOL CHAT  ·  🔥 TRENDING', tone: '#ff7a5a', body: ['"ALEX ROASTS CHLOE" ▶ 3.2K', '"THE $2 QUESTION" ▶ 5.8K', '"BRO DODGED A CRISIS" ▶ 9.1K'],
  extra: (g, t) => { for (let i = 0; i < 6; i++) { const ph = (t * 0.7 + i / 6) % 1; heart(g, E.W / 2 + V(400, 300) + Math.sin(i * 2 + t) * 40, E.H * 0.8 - ph * 500, 20, alpha('#ff5a7a', Math.sin(ph * Math.PI))); } } }) });
auto('s094', { kind: 'card', draw: (g, t, info) => {
  blurBG(g, t, 'hallway'); veil(g, '#0a0812', 0.5); const ui = S().ui, x = E.W / 2, y = E.H * 0.48, k = ease.outBack(prog(t, 0.1, 0.6));
  g.save(); g.translate(x, y); g.scale(k, k); g.rotate(-0.04 + 0.01 * Math.sin(t * 2));
  poly(g, Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 260 : 300; return [Math.cos(a) * r, Math.sin(a) * r]; }), ui.gold);
  circle(g, 0, 0, 230, '#1c2440'); g.strokeStyle = ui.gold; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 210, 0, 7); g.stroke();
  heart(g, 0, -40, 50, ui.accent); seg(g, [[-30, -40], [-8, -18], [36, -70]], 12, '#fff');
  text(g, 'OFFICIAL', 0, 70, { size: 34, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 6 }); text(g, '★ ★ ★', 0, 130, { size: 30, color: ui.gold });
  g.restore();
  const a = clamp((t - 0.6) / 0.4); text(g, 'DATING STANDARDS INSPECTOR', x, E.H * 0.86, { size: V(70, 56), color: ui.gold, alpha: a, glow: 22, glowColor: 'rgba(255,190,60,.6)', spacing: 4 });
} });
const LINE = [{ c: 'BOY', x: 60 }, { c: 'GIRL', x: 300 }, { c: 'STU', x: 520 }, { c: 'FRIENDB', x: 720 }, { c: 'X', x: 900 }];
auto('s095', { set: 'hallway', cam: { z: [0.95, 1.0], x: [100, 60] }, s: 1.45, cast: [{ c: 'ALEX', x: -420, f: 1, pose: P.hip, e: 'smirk' }, ...LINE.map((c, i) => ({ ...c, f: -1, pose: i % 2 ? 'phone' : 'relaxed', prop: i % 2 ? 'phone' : undefined, e: 'happy', dim: i > 1 }))],
  world: (g, t, info, { GY }) => { rr(g, E.W / 2 - 560, GY - 160, 260, 26, 6); g.fillStyle = '#3a2a2e'; g.fill(); } });
auto('s096', { set: 'hallway', cam: { z: [1.2, 1.25] }, cast: [{ c: 'BOY', x: 200, f: -1, pose: 'explain', e: 'sad' }], fg: [{ c: 'ALEX', x: -620, y: 470, f: 1, pose: 'crossArms' }] });
auto('s097', { set: 'hallway', cam: { z: [1.2, 1.28] }, cast: [{ c: 'BOY', x: 230, f: -1, pose: 'relaxed', e: 'smile' }],
  tags: { on: 'BOY', items: [['BLONDE', 'blonde'], ['MODEL BODY', 'model'], ['DOES ALL CHORES', 'chores'], ['NEVER ARGUES', 'argues']], tone: 'coral', dx: -40, size: 46 } });
auto('s098', { kind: 'card', draw: (g, t, info) => {
  blurBG(g, t, 'hallway'); veil(g, '#0a0812', 0.3); const x = E.W / 2, y = E.H * 0.62, ui = S().ui;
  g.save(); g.translate(x, y); g.fillStyle = '#c9c0a8'; g.beginPath(); g.moveTo(-480, 500); g.lineTo(-420, -260); g.quadraticCurveTo(0, -360, 420, -260); g.lineTo(480, 500); g.fill(); g.fillStyle = S().ink; g.beginPath(); g.ellipse(0, -330, 120, 50, 0, 0, Math.PI); g.fill();
  const stains = [[-200, -80, 70, '#c0392b', 'KETCHUP'], [140, 20, 56, '#8a5a2a', 'GRAVY?'], [-40, 200, 62, '#e0b020', 'MUSTARD']];
  stains.forEach(([sx, sy, r, c, lab], i) => { const at = 0.3 + i * 0.6, k = ease.outBack(prog(t, at, at + 0.3)); if (k <= 0) return; g.fillStyle = alpha(c, 0.8); g.beginPath(); for (let a = 0; a < 12; a++) { const rr2 = r * k * (0.8 + 0.3 * Math.sin(a * 3.7 + i)); g.lineTo(sx + Math.cos(a / 12 * 6.28) * rr2, sy + Math.sin(a / 12 * 6.28) * rr2); } g.fill();
    g.strokeStyle = ui.gold; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, r * 1.4, 0, 7); g.stroke(); text(g, lab, sx + r * 1.6, sy - r, { size: 32, color: ui.gold, font: FONTS.ui, weight: 900, align: 'left' }); });
  g.restore(); text(g, '3 STAINS', E.W * 0.82, E.H * 0.2, { size: 64, color: ui.accent, glow: 16, glowColor: 'rgba(255,80,60,.6)', alpha: clamp((t - 2) / 0.3) });
} });
auto('s099', { set: 'hallway', ...FACE('ALEX', [[0, 'neutral'], ['washing', 'smirk']], { x: -220, look: [0.4, 0.1] }) });
auto('s100', { set: 'hallway', cam: { z: [1.2, 1.28] }, cast: [{ c: 'GIRL', x: 230, f: -1, pose: P.hip, e: 'smirk' }],
  tags: { on: 'GIRL', items: [['FAMOUS', 'famous'], ['RICH', 'rich'], ['MUSCULAR', 'muscular'], ['AVAILABLE 24/7', 'available']], tone: 'pink', dx: -40, size: 46 } });
auto('s101', { set: 'hallway', cam: { z: [1.12, 1.16] }, cast: [{ c: 'ALEX', x: -300, f: 1, pose: [[0, 'explain'], ['problem', 'shrug']], e: 'smirk' }, { c: 'GIRL', x: 300, f: -1, pose: [[0, P.hip], ['but', 'explain']], e: [[0, 'neutral'], ['but', 'angry'], ['problem', 'shocked']] }],
  over: (g, t, info, { heads }) => { const st = tk('problem', info); if (t < st || !heads.GIRL) return; FXS_q(g, t - st, heads.GIRL); } });
const FXS_q = (g, t, h) => { const k = ease.outBack(prog(t, 0, 0.3)); g.save(); g.translate(h[0] + 30, h[1] - h[2] * 2.6); g.scale(k, k); text(g, '?!', 0, 0, { size: 90, color: S().ui.gold, glow: 20, glowColor: 'rgba(255,190,60,.8)' }); g.restore(); };
auto('s102', { set: 'hallway', cam: { z: [1.1, 1.15] }, cast: [{ c: 'DANIEL', x: 120, f: -1, pose: [[0, P.laugh], ['checked', 'stand']], e: [[0, 'joy'], ['checked', 'nervous']], bounce: true }, { c: 'ALEX', x: -300, f: 1, pose: [[0, 'relaxed'], ['checked', 'pointUp']], e: 'smirk' }], fx: [['laugh', 'DANIEL', { n: 5 }]] });
auto('s103', { set: 'hallway', cam: { z: [1.25, 1.3] }, cast: [{ c: 'DANIEL', x: 230, f: -1, pose: 'relaxed', e: 'nervous' }],
  tags: { on: 'DANIEL', items: [['CUTE', 'cute'], ['FUNNY', 'funny'], ['LIKES GAMING', 'gaming']], tone: 'teal', dx: -40 } });
auto('s104', { set: 'hallway', cam: { z: [1.15, 1.2] }, cast: [{ c: 'ALEX', x: -300, f: 1, pose: 'crossArms', e: 'surprised' }, { c: 'DANIEL', x: 300, f: -1, pose: [[0, 'relaxed'], ['grinned', P.hip]], e: [[0, 'nervous'], ['grinned', 'smirk']] }],
  tags: { on: 'DANIEL', items: [['CUTE', 0], ['FUNNY', 0], ['LIKES GAMING', 0]], tone: 'teal', all: true, size: 40 } });
auto('s105', { set: 'hallway', cam: { z: [1.2, 1.3] }, cast: [{ c: 'ALEX', x: -360, f: 1, pose: [[0, 'stand'], ['never', 'facepalm']], e: [[0, 'smile'], ['never', 'nervous']] }, { c: 'DANIEL', x: 260, f: -1, pose: 'relaxed', e: [[0, 'smirk'], ['never', 'nervous']] }],
  tags: { on: 'DANIEL', items: [['CUTE', 0], ['FUNNY', 0], ['LIKES GAMING', 0], ['BUYS ME FOOD', 'buys', { tone: 'red' }]], tone: 'teal', size: 40 } });
// ---------- Britney strikes back ----------
const BSQUAD = (o = {}) => [{ c: 'FRIENDA', x: 640, f: -1, pose: 'crossArms', e: 'angry', ...o }, { c: 'FRIENDB', x: 860, f: -1, pose: 'crossArms', e: 'angry', ...o }];
auto('s106', { set: 'hallway', cam: { z: [1.0, 1.05], x: [100, 0] }, s: 1.55, cast: [{ c: 'ALEX', x: -420, f: 1, pose: 'relaxed', e: 'smirk' }, { c: 'BRITNEY', x: 200, f: -1, walk: [1100, 200, 0, 'friends'], pose: P.hip, e: 'angry' }, ...BSQUAD({ walk: [1400, 640, 0, 'friends+0.3'] }).map((c, i) => ({ ...c, walk: [1500 + i * 200, c.x, 0, 2.4] }))] });
auto('s107', { set: 'hallway', cam: { z: [1.12, 1.18], shake: ['shoved', 5] }, cast: [{ c: 'ALEX', x: -320, f: 1, pose: 'relaxed', e: [[0, 'smirk'], ['shoved', 'surprised']] }, { c: 'BRITNEY', x: 220, f: -1, pose: [[0, P.hip], ['shoved', 'reach']], prop: 'phone', e: 'angry' }, ...BSQUAD({ dim: true })] });
auto('s108', { set: 'hallway', cam: { z: [1.2, 1.25], x: [-60, -40] }, cast: [{ c: 'ALEX', x: -240, f: 1, pose: 'shrug', e: 'neutral' }], fg: [{ c: 'BRITNEY', x: 640, y: 470, f: -1, pose: P.hip }] });
auto('s109', { set: 'hallway', ...FACE('BRITNEY', 'angry', { x: 220, push: 0.12 }) });
auto('s110', { set: 'hallway', cam: { z: [1.12, 1.16] }, cast: [{ c: 'ALEX', x: -380, f: 1, pose: [[0, 'explain'], ['roller', 'pointUp']], e: 'smirk' }, { c: 'BRITNEY', x: 300, f: -1, pose: P.hip, e: [[0, 'angry'], ['roller', 'shocked']] }],
  over: (g, t, info) => { const st = tk('roller', info); if (t < st) return; thoughtCloud(g, t, { x: E.W / 2 - 60, y: V(260, 520), w: 480, h: 300, start: st, from: [E.W / 2 - 360, E.H * 0.42], color: '#f4efe6' }, (g, x, y) => {
    // the height sign
    g.fillStyle = '#c0392b'; g.fillRect(x - 160, y - 110, 18, 260); g.fillStyle = '#f2c21a'; rr(g, x - 210, y - 120, 150, 70, 10); g.fill(); text(g, "6'5\"", x - 135, y - 84, { size: 36, color: '#16131c', font: FONTS.title });
    seg(g, [[x - 150, y - 50], [x - 60, y - 50]], 5, '#16131c'); drawFigure(g, { x: x - 30, y: y + 140, s: 0.82, facing: -1, outfit: { top: 'suit', color: '#2a2a3a', head: 'none' }, pose: POSES.sad, expr: 'sad', rim: false, shadow: false });
    text(g, 'TOO SHORT', x + 120, y - 40, { size: 30, color: '#c0392b', font: FONTS.title }); text(g, '$$$', x + 120, y + 10, { size: 36, color: '#3fb950', font: FONTS.title }); }); } });
void meter; void holoTags; void glow; void shade; void mood; void layer; void circle;
