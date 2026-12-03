// shots/02_morning_cafeteria.js — s011–s054: the roast, the freeze reveal, the morning, the bus, the cafeteria.
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, wordTime, seg, circle, rr, poly, glow, alpha, shade, mix, text, FONTS, S, linGrad } from '/engine/core.js';
import { drawFigure, POSES, walkPose, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { auto, P, tk, phoneCard, board, heart, SETFN, OUTFIT } from '../lib/director.js';
import { thoughtCloud, holoTags, toScreen, bubbles } from '../lib/comic.js';
import { cafeteria, kitchen } from '../sets/school.js';

const FACE = (c, e, o = {}) => ({ face: { c, e, ...o } });
const TAB = (x = 0, w = 1000) => ({ type: 'cafTable', x, w });
const ALEX_SIT = (o = {}) => ({ c: 'ALEX', x: -300, f: 1, pose: 'sit', ...o });
const DAN_SIT = (o = {}) => ({ c: 'DANIEL', x: 300, f: -1, pose: 'sit', ...o });
const BRIT_TAGS = [['RICH'], [`6'5"`], ['MUSCULAR']];

// ---------- the roast ----------
auto('s011', { set: 'hallway', ...FACE('ALEX', [[0, 'neutral'], ['girl', 'smirk']], { x: -220, look: [0.3, 0] }), cam: { x: [0, -30] } });
auto('s012', { set: 'hallway', cam: { z: [1.12, 1.16], x: [0, 20] }, cast: [
  { c: 'BRITNEY', x: -330, f: [[0, -1], ['spun', 1]], pose: [[0, 'stand'], ['spun', P.hip]], e: [[0, 'neutral'], ['spun', 'angry']] },
  { c: 'ALEX', x: 330, f: -1, pose: [[0, 'relaxed'], ['nothing', 'shrug']], e: [[0, 'smirk'], ['nothing', 'neutral']], look: [0.2, 0] }],
  fx: [['speed', null, { from: 'spun' }]], cues: true });
auto('s013', { set: 'hallway', cam: { z: [1.1, 1.05] }, cast: [
  { c: 'BRITNEY', x: -380, f: 1, pose: P.hip, e: 'angry' },
  { c: 'ALEX', x: 250, f: -1, pose: [[0, 'wave'], [0.9, 'relaxed']], e: 'smirk', walk: [250, 1200, 0.8, 2.4] }] });
auto('s014', { set: 'hallway', cam: { z: [1.0, 1.04], x: [60, 0] }, cast: [
  { c: 'ALEX', x: 0, f: -1, s: 1.35, walk: [450, -700], e: 'smirk' },
  { c: 'BRITNEY', x: 560, f: -1, s: 1.05, pose: [[0, 'cheer'], [1.2, 'explain'], [2.2, 'cheer']], e: 'angry', nod: true },
  { c: 'FRIENDA', x: 760, f: -1, s: 1.0, pose: 'crossArms', dim: true }], fx: [['rings', 'BRITNEY']] });
// FREEZE: everyone's lists
const crowdCast = [
  { c: 'X', x: -820, s: 1.05, f: 1, pose: 'phone', prop: 'phone', dim: true }, { c: 'FRIENDB', x: -560, s: 1.05, f: -1, pose: 'talk', dim: true },
  { c: 'STU', x: -240, s: 1.08, f: 1, pose: P.hold, dim: true }, { c: 'ALEX', x: 40, s: 1.25, f: 1, pose: 'stand', e: [[0, 'neutral'], [0.6, 'awe']], still: true },
  { c: 'GIRL', x: 330, s: 1.05, f: -1, pose: 'relaxed', dim: true }, { c: 'BRITNEY', x: 590, s: 1.1, f: -1, pose: P.hip, e: 'smirk' }, { c: 'BOY', x: 850, s: 1.05, f: -1, pose: 'crossArms', dim: true }];
const crowdTags = (all) => [
  { on: '#0', items: [['FUNNY', 0.6], ['TALL', 0.8]], size: 34, dy: 40, all }, { on: '#1', items: [['RICH', 0.9], ['NICE CAR', 1.1]], size: 34, dy: 40, tone: 'coral', all },
  { on: '#2', items: [['GAMER', 1.0], ['CUTE', 1.2]], size: 34, dy: 40, tone: 'teal', all }, { on: '#4', items: [['FAMOUS', 1.2], ['ABS', 1.4]], size: 34, dy: 40, tone: 'coral', all },
  { on: '#5', items: BRIT_TAGS.map(([s]) => [s, 0.2]), size: 36, dy: 40, all }, { on: '#6', items: [['MODEL', 1.4], ['COOKS', 1.6]], size: 34, dy: 40, tone: 'coral', all }];
auto('s015', { set: 'hallway', freeze: 0.05, cam: { z: [1.08, 1.0] }, s: 1.05, cast: crowdCast, tags: crowdTags(false) });
auto('s016', { set: 'hallway', freeze: 0, cam: { z: [1.0, 0.92], y: [0, -40] }, s: 1.05, cast: crowdCast, tags: crowdTags(true),
  over: (g, t, info) => { veil(g, '#0a0812', 0.55 * clamp(t / 0.4)); UI.titleCard(g, t, { lines: ['WHAT IF YOU COULD SEE', "EVERYONE'S DATING STANDARDS?"], dur: info.dur + 0.4, y: E.H * 0.5 }); } });
// ---------- the morning ----------
auto('s017', { set: 'bedroom', setOpt: { dawn: 0.3 }, cam: { z: [1.0, 1.03] }, cast: [{ c: 'ALEX', x: -300, y: -150, f: 1, rot: -Math.PI / 2, pose: POSES.lie, e: 'sleepy', still: true, outfit: OUTFIT.ALEX }],
  over: (g, t) => text(g, 'THAT MORNING', V(150, 90), E.H - V(150, 400), { size: 44, color: S().ui.cream, align: 'left', spacing: 8, alpha: clamp(t / 0.3), glow: 14, glowColor: 'rgba(160,180,255,.6)' }) });
const phoneGlow = (g, t, info, { cam, GY }) => { const on = t > tk('phone', info) - 0.2; ((g) => { rr(g, E.W / 2 + 70, GY - 150, 60, 12, 3); g.fillStyle = on ? '#bfefff' : '#222'; g.fill(); if (on) { glow(g, E.W / 2 + 100, GY - 160, 260, '#7fe3d8', 0.5 + 0.2 * Math.sin(t * 10)); FX.rings(g, E.W / 2 + 100, GY - 150, t, { r0: 20, r1: 110, a: 0.5, color: '#bfefff' }); } })(g); };
auto('s018', { set: 'bedroom', setOpt: { dawn: 0.45 }, cam: { z: [1.05, 1.12], x: [0, 40] }, cast: [{ c: 'ALEX', x: -330, y: -72, f: 1, pose: [[0, 'sitBack'], ['phone', 'sit']], e: [[0, 'sleepy'], ['mysterious', 'surprised']], look: [0.8, 0.2] }], under: phoneGlow });
auto('s019', { kind: 'card', draw: (g, t, info) => phoneCard(g, t, info, { set: 'bedroom', setOpt: { dawn: 0.5 }, title: 'NEW ABILITY UNLOCKED', body: [["SEE EVERYONE'S", 'see'], ['DATING STANDARDS', 'dating']] }) });
auto('s020', { set: 'kitchen', cam: { z: [1.0, 1.05] }, props: [{ type: 'kTable', x: -260, w: 560 }], cast: [
  { c: 'ALEX', x: -330, f: 1, pose: [[0, P.hold], ['spam', 'shrug']], prop: 'phone', e: [[0, 'neutral'], ['spam', 'smirk']] },
  { c: 'DAD', x: 600, f: -1, walk: [1100, 520, 0.6, 1.6], e: 'neutral', prop: 'cup' }],
  over: (g, t, info) => { const a = clamp((t - tk('spam', info)) / 0.2); if (a > 0) text(g, 'SPAM?', E.W / 2 - 300, E.H * 0.34, { size: 56, color: S().ui.accent, alpha: a, glow: 16, glowColor: 'rgba(255,90,70,.6)' }); } });
auto('s021', { set: 'kitchen', cam: { z: [1.1, 1.15], x: [30, 60] }, props: [{ type: 'kTable', x: -420, w: 560 }], cast: [
  { c: 'ALEX', x: -480, f: 1, pose: 'sit', e: 'smirk', look: [0.6, -0.5] }, { c: 'DAD', x: 330, f: -1, pose: P.hold, prop: 'cup', e: 'smile' }],
  tags: { on: 'DAD', items: [['GOOD COOK', 'good'], ['PATIENT', 'patient'], ["DOESN'T YELL", 'yell']], tone: 'teal' } });
auto('s022', { set: 'kitchen', cam: { z: [1.08, 1.12], x: [-30, 0] }, cast: [
  { c: 'MOM', x: -250, f: 1, walk: [-1000, -260, 0, 1.3], pose: 'holdFront', e: 'smile' }, { c: 'DAD', x: 330, f: -1, pose: P.hold, prop: 'cup', e: [[0, 'smile'], ['snore', 'nervous']] }],
  world: (g, t, info, { GY }) => { const mx = E.W / 2 + lerp(-1000, -260, clamp(t / 1.3)); rr(g, mx + 20, GY - 255, 110, 12, 4); g.fillStyle = '#d8d0c4'; g.fill(); for (let k = 0; k < 3; k++) { g.fillStyle = '#d8a050'; g.beginPath(); g.ellipse(mx + 75, GY - 262 - k * 8, 34, 8, 0, 0, 7); g.fill(); } },
  tags: { on: 'MOM', items: [['CLEANS UP', 'cleans'], ['LISTENS', 'listens'], ["DOESN'T SNORE", 'snore']], tone: 'teal' }, fx: [['sweat', 'DAD', { from: 'snore' }]] });
auto('s023', { kind: 'card', draw: (g, t, info) => {
  const cam = { z: 1.25, x: 0 }; blurLayer(g, 12, (g) => kitchen(g, t, cam)); veil(g, '#140c10', 0.35);
  const ink = S().ink, hx = E.W * 0.34, hy = E.H * 0.62 + Math.sin(t * 2) * 6;
  g.save(); g.translate(hx, hy); g.rotate(-0.25); rr(g, -60, -220, 120, 400, 40); g.fillStyle = '#26232c'; g.fill(); rr(g, -60, -220, 120, 400, 40); g.strokeStyle = alpha('#fff', 0.1); g.lineWidth = 3; g.stroke();
  circle(g, 0, -150, 26, '#c0392b'); for (let r = 0; r < 4; r++) for (let c = -1; c <= 1; c++) circle(g, c * 32, -70 + r * 44, 13, '#55525e'); const press = ease.out(prog(t, 0.4, 0.5)) * (1 - ease.out(prog(t, 0.6, 0.8)));
  rr(g, -22, 80 - press * 4, 44, 26, 8); g.fillStyle = '#e8e4da'; g.fill(); text(g, '−', 0, 92, { size: 30, color: '#26232c' });
  g.fillStyle = ink; g.beginPath(); g.ellipse(-30, 120, 110, 80, 0.3, 0, 7); g.fill(); g.beginPath(); g.ellipse(20, 60, 34, 70, -0.3, 0, 7); g.fill(); g.restore();
  const vol = Math.round(lerp(80, 10, ease.inOut(prog(t, 0.4, 1.8)))); const bx = E.W * 0.55, by = E.H * 0.4;
  rr(g, bx - 40, by - 90, 640, 180, 24); g.fillStyle = 'rgba(14,20,38,.9)'; g.fill(); text(g, 'VOLUME', bx, by - 40, { size: 30, color: '#cfe0ff', font: FONTS.ui, weight: 900, align: 'left', spacing: 4 });
  for (let i = 0; i < 20; i++) { rr(g, bx + i * 28, by + 10, 18, 50, 4); g.fillStyle = i < vol / 5 ? S().ui.gold : alpha('#ffffff', 0.1); g.fill(); } text(g, vol, bx + 560, by - 40, { size: 44, color: S().ui.gold, font: FONTS.ui, weight: 900, align: 'right' });
} });
auto('s024', { set: 'kitchen', ...FACE('ALEX', [[0, 'smirk'], ['this', 'happy']], { x: -230 }), over: (g, t, info, { cx, cy, r }) => { /* pancake on fork */ seg(g, [[cx + r * 0.9, cy + r * 1.4], [cx + r * 0.7, cy + r * 0.5]], 14, '#c8c8d0'); g.fillStyle = '#d8a050'; g.beginPath(); g.ellipse(cx + r * 0.7, cy + r * 0.42, 70, 22, -0.2, 0, 7); g.fill(); } });
// ---------- the bus ----------
const pizzaSlice = (g, x, y, droop) => { g.save(); g.translate(x, y); g.rotate(-0.3 + droop * 0.9); poly(g, [[0, 0], [90, -20], [80, 20]], '#f2c25a'); poly(g, [[78, -22], [94, -20], [86, 24], [74, 22]], '#c88a3a'); circle(g, 40, -2, 7, '#c0392b'); circle(g, 62, 4, 6, '#c0392b'); g.restore(); };
const bagHand = (g, t, info, { list }) => { const n = list.find(n => n.c.c === 'PIZZA'); if (!n) return; const o = n.o, s = o.s, f = o.facing; const hx = o.x + o.pose.hF[0] * s * f, hy = o.y + o.pose.hF[1] * s; pizzaSlice(g, hx, hy, 0.3 + 0.2 * Math.sin(t * 2)); g.fillStyle = alpha('#e8e8f0', 0.55); rr(g, o.x - 10 * s * f - 50, o.y - 120 * s, 100, 90, 20); g.fill(); };
auto('s025', { set: 'bus', cam: { z: [1.0, 1.06], x: [-30, 30], y: [0, 0] }, props: [{ type: 'busSeat', x: 30 }, { type: 'busSeat', x: -620 }], cast: [
  { c: 'ALEX', x: -500, f: 1, pose: 'sit', e: 'neutral', look: [0.7, 0] }, { c: 'PIZZA', x: 150, f: -1, pose: P.mouth, e: 'neutral' }], world: bagHand });
auto('s026', { set: 'bus', cam: { z: [1.15, 1.2], x: [60, 80] }, props: [{ type: 'busSeat', x: 30 }], cast: [{ c: 'PIZZA', x: 150, f: -1, pose: [[0, P.mouth], [2, P.hold]], e: 'smirk' }], world: bagHand,
  tags: { on: 'PIZZA', items: [['SUPERMODEL', 'supermodel'], ['MILLIONAIRE', 'millionaire'], ['COOKS DAILY', 'cooks']], tone: 'coral', dx: -60 } });
auto('s027', { set: 'bus', ...FACE('ALEX', 'neutral', { x: -200, look: [0, 0] }) });
auto('s028', { set: 'bus', cam: { z: [1.1, 1.14] }, cast: [{ c: 'DRIVER', x: 200, f: 1, pose: 'sit', e: [[0, 'sleepy'], ['shorter', 'neutral'], ['sleep', 'sleepy']] }],
  world: (g, t, info, { GY }) => { const x = E.W / 2 + 330, y = GY - 220; g.strokeStyle = '#2a2a30'; g.lineWidth = 16; g.beginPath(); g.ellipse(x, y, 30, 90, 0, 0, 7); g.stroke(); seg(g, [[x, y + 90], [x - 40, GY]], 14, '#2a2a30'); },
  tags: { on: 'DRIVER', items: [['LETS ME SLEEP', 'lets']], tone: 'teal' }, fx: [['zzz', 'DRIVER', { from: 'sleep' }]] });
auto('s029', { set: 'bus', cam: { z: [1.15, 1.2] }, props: [{ type: 'busSeat', x: -40 }], cast: [{ c: 'ALEX', x: 0, f: 1, pose: [[0, 'sit'], [0.4, P.sitRaise]], e: 'smile', nod: true }] });
// ---------- cafeteria 3D establishing ----------
registerShot('s030', { kind: '3d',
  init(T) {
    const M = mood('interiorWarm'), st = T.stage({ mood: 'interiorWarm', fov: V(40, 58), fog: [14, 50], keyPos: [-6, 9, -6], keyIntensity: 2.6, ambient: 1.6 });
    st.add(T.ground(40, 40, M.floor, T.tiles(shade(M.floor, 0.12), 8, [8, 8])));
    st.add(T.box(40, 7, 0.4, shade(M.wall, 0.05), 0, 3.5, -10)); for (let i = -3; i <= 3; i++) { const w = T.windowPane(3.4, 3.2, { glowColor: M.key, cols: 4, rows: 2, power: 1.3 }); w.position.set(i * 4.6, 3.1, -9.78); st.add(w); const s = T.shaft(3, 7, M.key, 0.05); s.position.set(i * 4.6, 1.8, -7); s.rotation.x = -0.7; st.add(s); }
    st.add(T.box(0.4, 7, 30, shade(M.wall, -0.1), -14, 3.5, 0), T.box(0.4, 7, 30, shade(M.wall, -0.1), 14, 3.5, 0));
    const figs = []; const cols = [['ALEX', 'DANIEL']];
    for (let r = 0; r < 3; r++) for (let c = -2; c <= 2; c++) { const x = c * 4.6, z = -5 + r * 4; st.add(T.box(3.4, 0.08, 1.1, '#3a2a2e', x, 0.76, z)); for (const lx of [-1.4, 1.4]) st.add(T.box(0.08, 0.76, 0.9, '#2a1d22', x + lx, 0.38, z));
      for (const side of [-1, 1]) for (const dx of [-0.8, 0.8]) { if (r === 2 && c === 0) continue; const f = T.figure3D({ top: 'none' }, { rim: M.rim, pose: POSES.sit }); f.position.set(x + dx, 0, z + side * 0.85); f.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2; st.add(f); } }
    const alex = T.figure3D(OUTFIT.ALEX, { rim: M.rim, pose: POSES.sit }); alex.position.set(-0.6, 0, 3.85); alex.rotation.y = Math.PI / 2; st.add(alex);
    const dan = T.figure3D(OUTFIT.DANIEL, { rim: M.rim, pose: POSES.sit }); dan.position.set(0.6, 0, 2.15); dan.rotation.y = -Math.PI / 2; st.add(dan);
    for (let i = -3; i <= 3; i++) { st.add(T.cyl(0.02, 0.02, 2, '#15121c', i * 4.6, 6, 0)); st.add(T.cone(0.6, 0.4, T.basic('#fff0d0'), i * 4.6, 4.9, 0)); }
    return { stage: st };
  },
  draw(s, t, info, T) { T.dolly(s.stage.camera, t, [[0, { pos: [-9, 6.5, 14], look: [0, 1, -2] }], [info.dur, { pos: [-2.6, 2.4, 7.6], look: [0, 1.0, 3] }]]); },
});
// ---------- cafeteria scenes ----------
auto('s031', { set: 'cafeteria', cam: { z: [1.12, 1.16] }, props: [TAB()], cast: [ALEX_SIT({ e: 'happy' }), DAN_SIT({ e: 'confused', look: [-0.4, 0] })] });
auto('s032', { set: 'cafeteria', cam: { z: [1.15, 1.2], x: [-60, -40] }, props: [TAB(-200, 900)], cast: [ALEX_SIT({ x: -260, pose: [[0, 'sit'], ['see', P.sitLean]], e: 'smirk' })],
  fg: [{ c: 'DANIEL', x: 640, y: 480, f: -1, pose: 'sit' }] });
auto('s033', { set: 'cafeteria', cam: { z: [1.12, 1.08] }, props: [TAB()], cast: [ALEX_SIT({ pose: [[0, 'sit'], ['apparently', P.sitPoint]], e: [[0, 'smile'], ['apparently', 'smirk']] }), DAN_SIT({ e: [[0, 'confused'], ['exist', 'surprised']] })] });
auto('s034', { set: 'cafeteria', cam: { z: [1.12, 1.16], x: [40, 70] }, props: [TAB(420, 900)], cast: [{ c: 'CHLOE', x: 300, f: -1, pose: 'sit', e: 'angry' }, { c: 'FRIENDA', x: 600, f: -1, pose: 'sit', dim: true }, { c: 'FRIENDB', x: 820, f: -1, pose: 'sitBack', dim: true }],
  fg: [{ c: 'ALEX', x: -620, y: 470, f: 1, pose: 'point' }], name: ['CHLOE', 'ALWAYS COMPLAINING', '#8a5ad6'] });
auto('s035', { set: 'cafeteria', cam: { z: [1.15, 1.2], x: [30, 50] }, props: [TAB(0, 1100)], cast: [{ c: 'FRIENDA', x: -300, f: 1, pose: 'sit', e: 'worried' }, { c: 'CHLOE', x: 300, f: -1, pose: [[0, 'sit'], ['normal', { ...POSES.sit, eF: [18, -116], hF: [8, -132] }]], e: [[0, 'angry'], ['dress', 'shocked']] }] });
auto('s036', { set: 'cafeteria', cam: { z: [1.2, 1.25], x: [60, 80] }, props: [TAB(150, 900)], cast: [{ c: 'CHLOE', x: 250, f: -1, pose: 'sit', e: 'smirk' }],
  tags: { on: 'CHLOE', items: [['EARNS $500,000', '500'], ['LAMBORGHINI', 'lamborghini'], ['PAYS EVERYTHING', 'pays']], tone: 'coral', dx: -120 } });
auto('s037', { set: 'cafeteria', cam: { z: [1.15, 1.18] }, props: [TAB(0, 1100)], cast: [{ c: 'FRIENDA', x: -300, f: 1, pose: 'sit', e: [[0, 'neutral'], ['broke', 'shocked']] }, { c: 'CHLOE', x: 300, f: [[0, 1], ['turned', -1]], pose: [[0, 'sit'], ['buy', { ...POSES.sit, eF: [24, -120], hF: [50, -120] }]], e: [[0, 'smirk'], ['buy', 'worried']] }] });
auto('s038', { set: 'cafeteria', ...FACE('ALEX', [[0, 'neutral'], ['strategy', 'smirk']], { x: -220, look: [0.4, 0] }) });
const spray = (g, t, info, { heads }) => { const h = heads.DANIEL; if (!h) return; const t0 = tk('choked', info) + 0.1; if (t < t0) return; const p = t - t0; for (let i = 0; i < 26; i++) { const a = -Math.PI * 0.95 + (i / 26) * 0.6, v = 600 + (i * 37) % 300; const x = h[0] - 30 + Math.cos(a) * v * p, y = h[1] + 10 + Math.sin(a) * v * p * 0.5 + 900 * p * p; circle(g, x, y, 5 + (i % 3) * 2, alpha('#bfe6ff', clamp(1 - p / 1.2) * 0.8)); } };
auto('s039', { set: 'cafeteria', cam: { z: [1.15, 1.2], shake: ['choked', 6] }, props: [TAB()], cast: [ALEX_SIT({ e: 'smirk' }), DAN_SIT({ pose: [[0, P.sitLean], ['choked', 'sitBack']], prop: 'cup', e: [[0, 'neutral'], ['choked', 'shocked']] })], over: spray });
auto('s040', { set: 'cafeteria', cam: { z: [1.0, 1.08], x: [-80, 120] }, props: [TAB(320, 1100)], cast: [
  { c: 'GIRL', x: 60, f: 1, pose: 'sit', dim: true, e: 'happy' }, { c: 'MARCUS', x: 330, f: -1, pose: [[0, 'sit'], [0.6, P.sitPoint]], e: 'smirk' }, { c: 'FRIENDA', x: 600, f: -1, pose: 'sit', dim: true, e: 'happy' }, { c: 'FRIENDB', x: 810, f: -1, pose: 'sitBack', dim: true }],
  world: (g, t, info, { list }) => { const n = list.find(n => n.c.c === 'MARCUS'); const [x, y] = [n.o.x + 62 * 1.55 * -1 * -1, n.o.y - 156 * 1.55 - 40]; void x; },
  over: (g, t, info, { heads }) => { const h = heads.MARCUS; if (h) { const bx = h[0] - 120, by = h[1] - 120; g.save(); g.translate(bx, by); g.rotate(t * 8); circle(g, 0, 0, 36, '#e07a2a'); g.strokeStyle = '#1a1210'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 36, 0, 7); g.moveTo(-36, 0); g.lineTo(36, 0); g.moveTo(0, -36); g.lineTo(0, 36); g.stroke(); g.restore(); seg(g, [[bx, by + 40], [bx + 10, by + 90]], 3, alpha('#fff', 0.3)); } },
  name: ['MARCUS', 'BASKETBALL CAPTAIN', '#3fb950'] });
auto('s041', { kind: 'card', draw: (g, t, info) => {
  const cam = { z: 1.2, x: 0 }; blurLayer(g, 14, (g) => cafeteria(g, t, cam)); veil(g, '#0a0812', 0.5);
  const ui = S().ui, x0 = E.W * 0.18, x1 = E.W * 0.82, y = E.H * 0.56, ts = tk('six', info), te = tk('months', info) + 0.3;
  seg(g, [[x0, y], [x1, y]], 6, alpha(ui.cream, 0.3)); text(g, 'WEEK 1', x0, y + 60, { size: 26, color: ui.sub, font: FONTS.ui, weight: 900 }); text(g, 'WEEK 8', x1, y + 60, { size: 26, color: ui.sub, font: FONTS.ui, weight: 900 });
  for (let i = 0; i < 6; i++) { const at = lerp(ts, te, i / 5), k = ease.outBack(prog(t, at, at + 0.3)); if (k <= 0) continue; const x = lerp(x0 + 60, x1 - 60, i / 5); g.save(); g.translate(x, y - 60); g.scale(k, k); heart(g, 0, 0, 34, i === 5 ? ui.accent : '#ff7aa8'); g.restore(); if (i < 5 && t > at + 0.4) { seg(g, [[x - 26, y - 92], [x + 26, y - 28]], 5, alpha('#fff', 0.8)); } }
  const a = clamp((t - ts) / 0.3); text(g, '6 GIRLS', E.W / 2, E.H * 0.3, { size: 96, color: ui.gold, alpha: a, glow: 24, glowColor: alpha(ui.gold, 0.6), spacing: 6 });
  text(g, '2 MONTHS', E.W / 2, E.H * 0.3 + 90, { size: 48, color: ui.cream, alpha: clamp((t - tk('two', info)) / 0.3), spacing: 6 });
} });
auto('s042', { set: 'cafeteria', cam: { z: [1.2, 1.26], x: [60, 90] }, props: [TAB(200, 900)], cast: [{ c: 'MARCUS', x: 230, f: -1, pose: P.sitPoint, e: 'smirk' }, { c: 'FRIENDA', x: 560, f: -1, pose: 'sit', dim: true, e: 'happy' }],
  tags: { on: 'MARCUS', items: [['LOYAL', 'loyal'], ['NO MALE FRIENDS', 'male'], ['NEVER FLIRTS', 'flirts']], dx: -100 } });
auto('s043', { set: 'cafeteria', ...FACE('ALEX', [[0, 'confused'], ['marcus', 'surprised']], { x: -220 }) });
auto('s044', { set: 'cafeteria', cam: { z: [1.12, 1.15] }, props: [TAB()], cast: [ALEX_SIT({ e: [[0, 'neutral'], ['flirting', 'smirk']], pose: [[0, 'sit'], ['flirting', P.sitPoint]] }), DAN_SIT({ pose: [[0, 'sit'], [0.2, { ...POSES.shrug, hip: [0, -72], kF: [44, -74], fF: [46, 0], kB: [40, -72], fB: [38, 0] }], [1.5, 'sit']], e: [[0, 'confused'], ['flirting', 'surprised']] })],
  over: (g, t, info, { heads }) => { const st = tk('flirting', info); if (t < st) return; thoughtCloud(g, t, { x: E.W / 2, y: V(290, 520), w: 460, h: 280, start: st, from: [heads.ALEX[0] + 40, heads.ALEX[1] - 60], color: '#f4efe6' }, (g, x, y) => {
    g.fillStyle = '#e8d8c0'; g.fillRect(x - 230, y + 40, 460, 140); drawFigure(g, { x: x - 90, y: y + 120, s: 0.6, facing: 1, outfit: OUTFIT.MARCUS, pose: P.pat, expr: 'smirk', rim: false, shadow: false }); drawFigure(g, { x: x + 90, y: y + 120, s: 0.6, facing: -1, outfit: OUTFIT.LUNCH, pose: P.heart, expr: 'happy', rim: false, shadow: false }); heart(g, x, y - 70, 16, '#ff7aa8'); }); } });
auto('s045', { set: 'cafeteria', cam: { z: [1.15, 1.2], x: [-40, -20] }, props: [TAB(-150, 900)], cast: [ALEX_SIT({ x: -240, pose: [[0, 'sit'], [0.3, { ...P.sitLean, eF: [24, -150], hF: [30, -178] }]], e: 'smirk' })], fg: [{ c: 'MARCUS', x: 640, y: 470, f: -1, pose: 'sit' }] });
auto('s046', { set: 'cafeteria', ...FACE('MARCUS', [[0, 'confused'], ['obviously', 'angry']], { x: 220 }) });
auto('s047', { set: 'cafeteria', cam: { z: [1.15, 1.2] }, props: [TAB()], cast: [ALEX_SIT({ pose: P.sitRaise, e: 'neutral' }), { c: 'MARCUS', x: 300, f: -1, pose: 'sit', e: [[0, 'neutral'], [1.2, 'confused']] }] });
const fryArc = (g, t, info, { heads }) => { const st = tk('threw', info); if (t < st || !heads.MARCUS || !heads.ALEX) return; const p = clamp((t - st) / 0.7), a = heads.MARCUS, b = heads.ALEX; const x = lerp(a[0], b[0], p), y = lerp(a[1], b[1] - b[2], p) - Math.sin(p * Math.PI) * 220; g.save(); g.translate(x, y); g.rotate(t * 14); rr(g, -26, -6, 52, 12, 4); g.fillStyle = '#f2c25a'; g.fill(); g.restore(); };
auto('s048', { set: 'cafeteria', cam: { z: [1.0, 1.05], shake: ['erupted', 5] }, props: [TAB(0, 1500)], cast: [
  ALEX_SIT({ x: -480, e: [[0, 'smirk'], ['threw+0.6', 'surprised']] }), { c: 'X', x: -170, f: 1, pose: P.sitLaugh, e: 'joy', bounce: true, dim: true }, DAN_SIT({ x: 120, pose: P.sitLaugh, e: 'joy', bounce: true, f: 1 }),
  { c: 'MARCUS', x: 480, f: -1, pose: [[0, 'sit'], ['threw', { ...POSES.sit, eF: [10, -200], hF: [-10, -236] }], ['threw+0.4', P.sitPoint]], e: 'angry' }, { c: 'FRIENDA', x: 760, f: -1, pose: P.sitLaugh, e: 'joy', bounce: true, dim: true }],
  fx: [['laugh', 'DANIEL', { n: 8 }]], over: fryArc });
auto('s049', { set: 'cafeteria', cam: { z: [1.12, 1.16] }, props: [TAB()], cast: [ALEX_SIT({ e: [[0, 'neutral'], ['smelled', 'worried']] }), { c: 'KEVIN', x: 300, f: -1, pose: [[0, 'stand'], [0.5, 'sit']], yk: [[0, 0], [0.5, 0]], e: 'happy' }],
  fx: [['stink', 'KEVIN']], name: ['KEVIN', 'GYM CLOTHES: UNWASHED', '#7a7a3a'] });
const kevinTags = (items) => ({ on: 'KEVIN', items, tone: 'coral', dx: -120 });
auto('s050', { set: 'cafeteria', cam: { z: [1.2, 1.25], x: [60, 70] }, props: [TAB(150, 900)], cast: [{ c: 'KEVIN', x: 230, f: -1, pose: 'sit', e: 'smile' }], fx: [['stink', 'KEVIN']],
  tags: kevinTags([['PERFECT HYGIENE', 'hygiene'], ['PERFECT SKIN', -0.6]]) });
auto('s051', { set: 'cafeteria', cam: { z: [1.12, 1.14] }, props: [TAB(0, 1300)], cast: [ALEX_SIT({ xk: [[0, -300], ['slowly', -300], ['away+0.3', -650]], pose: [[0, 'sit'], ['slowly', P.sitHead]], e: [[0, 'worried'], ['slowly', 'nervous']] }), { c: 'KEVIN', x: 300, f: -1, pose: 'sit', e: 'smile' }],
  fx: [['stink', 'KEVIN']], tags: kevinTags([['PERFECT HYGIENE', 0, {}], ['PERFECT SKIN', 0], ['SMELLS AMAZING', 'smells']].map(([s, a]) => [s, a])) });
auto('s052', { kind: 'card', draw: (g, t, info) => {
  const cam = { z: 1.25, x: 0 }; blurLayer(g, 12, (g) => cafeteria(g, t, cam)); veil(g, '#100c08', 0.35);
  const x = E.W / 2 + 120, y = E.H * 0.6, k = ease.out(prog(t, 0, 0.4));
  g.save(); g.translate(x, y); g.scale(1.6, 1.6);
  rr(g, -150, -180, 300, 330, 60); g.fillStyle = '#5a6a3a'; g.fill(); rr(g, -110, -10, 220, 130, 30); g.fillStyle = '#4a5830'; g.fill(); seg(g, [[-80, -180], [-60, -250], [60, -250], [80, -180]], 14, '#3a4628');
  g.save(); g.rotate(-0.25); for (let i = -4; i < 5; i++) { g.fillStyle = i % 2 ? '#f2c21a' : '#16131c'; g.fillRect(-240 + (i + 4) * 55, -40, 55, 46); } g.restore();
  g.restore();
  for (let s = 0; s < 6; s++) { const ph = (t * 0.6 + s / 6) % 1; g.strokeStyle = alpha('#9ac84a', 0.5 * Math.sin(ph * Math.PI)); g.lineWidth = 6; g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20, xx = x - 220 + s * 90 + Math.sin(u * 8 + t * 4 + s) * 16, yy = y - 380 - u * 260 - ph * 100; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
  const sk = ease.outBack(prog(t, tk('quarantine', info), tk('quarantine', info) + 0.35)); if (sk > 0) { g.save(); g.translate(E.W * 0.75, E.H * 0.34); g.scale(sk, sk); g.rotate(0.08); rr(g, -220, -70, 440, 140, 14); g.fillStyle = '#f2c21a'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#16131c'; g.stroke(); text(g, '⚠ QUARANTINE', 0, -14, { size: 44, color: '#16131c', font: FONTS.title }); text(g, 'ZONE', 0, 36, { size: 36, color: '#16131c', font: FONTS.title, spacing: 10 }); g.restore(); }
  void k;
}, });
auto('s053', { set: 'cafeteria', cam: { z: [1.15, 1.2] }, props: [TAB(0, 1000)], cast: [ALEX_SIT({ x: -220, pose: [[0, 'sit'], ['everything', { ...POSES.sit, eF: [30, -170], hF: [64, -170] }]], e: [[0, 'neutral'], ['everything', 'determined']] }), { c: 'KEVIN', x: 220, f: -1, pose: 'sit', e: 'confused' }], fx: [['stink', 'KEVIN']] });
auto('s054', { kind: 'card', draw: (g, t, info) => {
  const cam = { z: 1.2, x: 0, y: -200 }; blurLayer(g, 10, (g) => SETFN.hallway(g, t, cam)); veil(g, '#120a10', 0.3);
  const x = E.W / 2, y = E.H * 0.46, sh = Math.sin(t * 60) * 8 * clamp(1 - t / 1.6);
  g.save(); g.translate(x + sh, y); rr(g, -40, -260, 80, 120, 10); g.fillStyle = '#3a3a44'; g.fill(); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(0, 0, 160, Math.PI, 0); g.fill(); g.fillStyle = shade('#c0392b', -0.3); g.fillRect(-160, -6, 320, 20); circle(g, 0, 40, 30, '#3a3a44'); g.restore();
  FX.rings(g, x, y, t, { r0: 180, r1: 520, a: 0.5, speed: 2.4, w: 5, color: S().ui.gold });
  text(g, 'RRRRING!', x, E.H * 0.82, { size: 80, color: S().ui.gold, glow: 20, glowColor: 'rgba(255,190,60,.7)', spacing: 8, alpha: clamp(t / 0.2) });
} });
