// shots/04_reflection_vanessa_henderson.js — s111–s160: Alex's own list, Vanessa, the shifting rules, the debate, Henderson's photo, Maya.
import { E, V, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, text, FONTS, S } from '/engine/core.js';
import { drawFigure, POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { auto, P, tk, phoneCard, board, heart, SETFN, OUTFIT } from '../lib/director.js';

const FACE = (c, e, o = {}) => ({ face: { c, e, ...o } });
const CLASS = { set: 'classroom', setOpt: { students: true } };
const blurBG = (g, t, set, opt = {}, z = 1.25) => blurLayer(g, 14, (g) => SETFN[set](g, t, { z, x: 0 }, opt));
const SQUAD = (o = {}) => [{ c: 'FRIENDA', x: 640, f: -1, pose: 'crossArms', e: 'angry', dim: true, ...o }, { c: 'FRIENDB', x: 860, f: -1, pose: 'crossArms', e: 'angry', dim: true, ...o }];
const BRIT_TAGS_ALL = { on: 'BRITNEY', items: [['RICH', 0], [`6'5"`, 0], ['MUSCULAR', 0]], all: true, size: 40 };

// ---------- the turn ----------
auto('s111', { set: 'hallway', cam: { z: [1.0, 0.98], shake: [0.2, 5] }, s: 1.5, cast: [
  { c: 'BOY', x: -800, f: 1, pose: P.laugh, e: 'joy', bounce: true, dim: true }, { c: 'ALEX', x: -380, f: 1, pose: 'relaxed', e: 'smirk' }, { c: 'BRITNEY', x: 200, f: -1, pose: [[0, P.hip], ['brittany', 'crossArms']], e: 'angry' },
  ...SQUAD(), { c: 'GIRL', x: -600, f: 1, pose: P.laugh, e: 'joy', bounce: true, dim: true }], fx: [['laugh', '#0', { n: 8 }]] });
auto('s112', { set: 'hallway', cam: { z: [1.12, 1.18] }, cast: [{ c: 'ALEX', x: -320, f: 1, pose: [[0, 'relaxed'], ['great', 'explain']], e: 'smirk' }, { c: 'BRITNEY', x: 300, f: -1, pose: 'crossArms', e: [[0, 'smirk'], ['great', 'angry']] }], tags: BRIT_TAGS_ALL });
auto('s113', { set: 'hallway', cam: { z: [1.25, 1.3] }, cast: SQUAD({ dim: false, x: 0, pose: P.mouth, e: 'shocked' }).map((c, i) => ({ ...c, x: -200 + i * 400, f: i ? -1 : 1 })), fx: [['exclaim', '#0', {}], ['exclaim', '#1', {}]] });
auto('s114', { set: 'hallway', ...FACE('BRITNEY', [[0, 'angry'], ['show', 'smirk']], { x: 220, push: 0.14, look: [-0.4, 0] }) });
auto('s115', { set: 'hallway', ...FACE('ALEX', 'smirk', { x: -220, look: [0.4, 0] }) });
auto('s116', { set: 'hallway', freeze: 0.25, cam: { z: [1.15, 1.3] }, cast: [{ c: 'ALEX', x: 0, f: 1, pose: 'stand', e: [[0, 'smirk'], [0.4, 'surprised']], still: true }],
  over: (g, t) => { const a = clamp((t - 0.3) / 0.3); veil(g, '#000', 0.25 * a); FX.rings(g, E.W / 2, E.H * 0.42, t, { r0: 60, r1: 420, a: 0.35 * a, color: '#bfe6ff' }); } });
// reflection in the hallway window (ghost Alex, mirrored)
const REFL = { c: 'ALEX', as: 'REFL', x: 360, y: -60, f: -1, s: 1.75, pose: 'stand', e: [[0, 'neutral'], [2, 'worried']], alpha: 0.32, d: 0.8 };
const windowGlass = (g, t, info, { GY }) => { const x = E.W / 2 + 360, y = GY - 620; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(160,200,255,.07)'; g.fillRect(x - 300, y, 600, 560); g.restore(); g.strokeStyle = 'rgba(30,24,30,.9)'; g.lineWidth = 16; g.strokeRect(x - 300, y, 600, 560); seg(g, [[x, y], [x, y + 560]], 8, 'rgba(30,24,30,.9)'); for (let k = 0; k < 3; k++) seg(g, [[x - 260 + k * 120, y + 40], [x - 200 + k * 120, y + 140]], 4, 'rgba(255,255,255,.12)'); };
auto('s117', { set: 'hallway', cam: { z: [1.08, 1.15], x: [-60, 40] }, under: windowGlass, cast: [REFL, { c: 'ALEX', x: -200, f: [[0, -1], ['looked', 1]], pose: 'stand', e: 'worried', walk: [-500, -200, 0, 'looked'] }] });
auto('s118', { set: 'hallway', cam: { z: [1.25, 1.35], x: [120, 160] }, under: windowGlass, cast: [{ ...REFL, alpha: 0.42 }, { c: 'ALEX', x: -120, f: 1, pose: 'stand', e: 'worried' }],
  fx: [['shimmer', 'REFL']], tags: { on: 'REFL', items: [['PRETTY', 'pretty'], ['POPULAR', 'popular'], ['IMPRESSES MY FRIENDS', 'impresses']], tone: 'pink', size: 46, dx: -20 } });
auto('s119', { set: 'hallway', ...FACE('ALEX', 'shocked', { x: -220, push: 0.12, look: [0.2, 0] }), off: { DANIEL: [560, E.H * 0.3, -1] } });
auto('s120', { set: 'hallway', setOpt: { mood: 'interiorCool' }, cam: { z: [1.05, 1.15], x: [0, -40] }, cast: [{ c: 'DANIEL', x: 360, f: -1, pose: 'relaxed', e: 'worried', dim: true }, { c: 'ALEX', x: -120, f: 1, pose: 'sad', e: 'sad', still: true }],
  over: (g, t, info) => { const ghosts = [['CHLOE', -680], ['KEVIN', -430], ['MARCUS', 640]]; ghosts.forEach(([c, dx], i) => { const a = 0.22 * clamp((t - i * 0.6) / 0.6); drawFigure(g, { x: E.W / 2 + dx, y: E.H * 0.82, s: 1.4, facing: dx < 0 ? 1 : -1, outfit: OUTFIT[c], pose: POSES.point, expr: 'angry', alpha: a, rim: false, shadow: false }); }); veil(g, '#0a1020', 0.2); } });
auto('s121', { set: 'hallway', cam: { z: [1.15, 1.22] }, cast: [{ c: 'ALEX', x: -300, f: 1, pose: 'sad', e: 'sad' }, { c: 'BRITNEY', x: 300, f: -1, pose: P.hip, e: 'smirk' }, ...SQUAD({ pose: P.hip, e: 'smirk' })] });
auto('s122', { set: 'hallway', cam: { z: [0.95, 0.9], y: [0, -20] }, s: 1.4, cast: [{ c: 'ALEX', x: 0, f: 1, pose: 'sad', e: 'sad', still: true }, { c: 'BRITNEY', x: 700, f: 1, walk: [500, 1400], e: 'smirk' }, ...SQUAD({ dim: false }).map((c, i) => ({ ...c, f: 1, walk: [700 + i * 200, 1700 + i * 200] }))],
  over: (g) => { veil(g, '#0a0812', 0.25); } });
// ---------- after school: Vanessa ----------
const YARD = { set: 'frontyard' };
auto('s123', { ...YARD, cam: { z: [0.9, 1.0], x: [-200, 0] }, s: 1.4, cast: [{ c: 'ALEX', x: -300, f: 1, walk: [-1100, -200, 0, 2.4], pose: 'stand', e: 'determined' }, { c: 'X', x: 500, f: -1, dim: true, pose: 'talk' }, { c: 'FRIENDB', x: 760, f: -1, dim: true, pose: 'phone', prop: 'phone' }] });
auto('s124', { ...YARD, cam: { z: [1.05, 1.15], x: [80, 100] }, cast: [{ c: 'VANESSA', x: 260, f: -1, pose: P.hip, e: 'smirk' }, { c: 'FRIENDA', x: 600, f: -1, dim: true, pose: 'phone', prop: 'phone' }], fg: [{ c: 'ALEX', x: -640, y: 470, f: 1, pose: 'relaxed' }],
  name: ['VANESSA', 'MOST POPULAR GIRL', '#c23a5a'], tags: { on: 'VANESSA', items: [['TALL', 'tall'], ['CONFIDENT', 'confident'], ['POPULAR', 'popular']], dx: -40 } });
auto('s125', { kind: 'card', draw: (g, t, info) => board(g, t, info, { set: 'frontyard', title: "ALEX VS VANESSA'S LIST", sub: 'SELF-ASSESSMENT', rows: [
  { label: 'TALL', at: 0.3, mark: 'no', color: '#c23a5a' }, { label: 'CONFIDENT', at: 'confident', mark: 'yes', color: '#c23a5a' }, { label: 'POPULAR', at: 'popular', mark: 'yes', color: '#c23a5a' }],
  after: (g, t, info, { cx, cy, cw, ch }) => { const st = tk('two', info), k = ease.outBack(prog(t, st, st + 0.35)); if (k <= 0) return; g.save(); g.translate(cx + cw - 220, cy + ch + 10); g.rotate(-0.1); g.scale(k, k); rr(g, -200, -60, 400, 120, 14); g.fillStyle = S().ui.gold; g.fill(); text(g, '2 OUT OF 3', 0, 0, { size: 50, color: '#16131c', font: FONTS.title }); g.restore(); } }) });
auto('s126', { ...YARD, cam: { z: [1.2, 1.25] }, cast: [{ c: 'VANESSA', x: 220, f: -1, pose: P.hip, e: 'neutral' }], fg: [{ c: 'ALEX', x: -620, y: 470, f: 1, pose: 'wave' }] });
auto('s127', { ...YARD, cam: { z: [1.12, 1.18] }, cast: [{ c: 'ALEX', x: -300, f: 1, pose: 'relaxed', e: [[0, 'happy'], ['athletes', 'shocked']] }, { c: 'VANESSA', x: 300, f: -1, pose: [[0, P.hip], ['only', 'explain']], e: 'smile' }] });
auto('s128', { ...YARD, cam: { z: [1.2, 1.28], x: [60, 70] }, cast: [{ c: 'VANESSA', x: 260, f: -1, pose: P.hip, e: 'smile' }], fg: [{ c: 'ALEX', x: -640, y: 470, f: 1, pose: 'pointUp' }],
  tags: { on: 'VANESSA', items: [['TALL', 0], ['CONFIDENT', 0], ['POPULAR', 0], ['ATHLETIC', 'athletic', { tone: 'red' }]], dx: -40, size: 46 }, fx: [['exclaim', 'VANESSA', { at: 1.2 }]], off: { ALEX: [-420, E.H * 0.3, 1] } });
auto('s129', { ...YARD, cam: { z: [1.15, 1.2] }, cast: [{ c: 'ALEX', x: -300, f: 1, pose: [[0, 'pointUp'], ['nothing', 'shrug']], e: 'nervous' }, { c: 'VANESSA', x: 300, f: -1, pose: 'crossArms', e: 'confused' }] });
auto('s130', { ...YARD, cam: { z: [1.05, 1.1] }, cast: [{ c: 'ALEX', x: -760, f: 1, pose: 'crossArms', e: 'neutral', dim: true }, { c: 'DANIEL', x: -150, f: 1, pose: [[0, 'wave'], ['reject', 'sad']], e: [[0, 'happy'], ['reject', 'sad']] }, { c: 'REDGIRL', x: 250, f: -1, pose: [[0, 'stand'], ['reject', 'crossArms']], e: 'neutral', outfit: { top: 'none', head: 'ponytail', color: '#c0392b' } }],
  tags: { on: 'REDGIRL', items: [['TALL', 'tall']], size: 46 },
  over: (g, t, info) => { const a = clamp(t / 0.3) * clamp((info.dur - t) / 0.3); text(g, '5 MINUTES LATER', V(150, 90), V(110, 150), { size: 34, color: S().ui.cream, align: 'left', alpha: a, spacing: 6 }); } });
const GUITAR = (o = {}) => ({ c: 'GUITAR', x: 330, f: -1, s: 1.5, pose: 'holdFront', e: 'smile', ...o });
const guitarProp = (g, t, info, { list }) => { const n = list.find(n => n.c.c === 'GUITAR'); if (!n) return; const o = n.o, s = o.s, f = o.facing; g.save(); g.translate(o.x + 10 * s * f, o.y - 110 * s); g.scale(f, 1); g.rotate(-0.6); g.fillStyle = '#a0522d'; g.beginPath(); g.ellipse(0, 30 * s, 26 * s, 34 * s, 0, 0, 7); g.fill(); g.fillStyle = '#16131c'; circle(g, 0, 26 * s, 8 * s, '#16131c'); g.fillStyle = '#5a3420'; g.fillRect(-4 * s, -80 * s, 8 * s, 90 * s); g.restore(); };
auto('s131', { ...YARD, cam: { z: [1.1, 1.15] }, cast: [{ c: 'REDGIRL', x: -150, f: 1, pose: P.heart, e: 'happy', outfit: { top: 'none', head: 'ponytail', color: '#c0392b' } }, GUITAR()], world: guitarProp, fx: [['hearts', 'REDGIRL']] });
auto('s132', { ...YARD, cam: { z: [1.2, 1.26] }, cast: [{ c: 'REDGIRL', x: 120, f: 1, pose: P.heart, e: 'happy', outfit: { top: 'none', head: 'ponytail', color: '#c0392b' } }, GUITAR({ x: 520 })], world: guitarProp,
  tags: { on: 'REDGIRL', items: [['TALL', 0, { gone: 'disappeared' }], ['MUSICIAN', 'musician', { tone: 'teal' }]], size: 48 } });
auto('s133', { ...YARD, ...FACE('ALEX', [[0, 'confused'], ['rules', 'surprised']], { x: -220, look: [0.5, 0] }) });
auto('s134', { kind: 'card', draw: (g, t, info) => phoneCard(g, t, info, { set: 'frontyard', title: 'SYSTEM MESSAGE', tone: '#ffd27a', body: [['STANDARDS ARE', 'standards'], ['PREFERENCES,', 'preferences'], ['NOT GUARANTEES.', 'guarantees']] }) });
auto('s135', { ...YARD, setOpt: { mood: 'dusk' }, cam: { z: [1.0, 0.92], y: [0, -30] }, s: 1.3, cast: [{ c: 'ALEX', x: 0, f: 1, pose: 'think', e: 'thinking', still: true }] });
// ---------- the debate ----------
const HEN = (o = {}) => ({ c: 'HENDERSON', x: 0, f: -1, pose: 'crossArms', e: 'angry', ...o });
const deskSit = (c, x, o = {}) => ({ c, x, f: 1, pose: 'sit', ...o });
const HEN_TAGS = { on: 'HENDERSON', items: [['MILLIONAIRE', 0], ['UNDER 30', 0], ['SIX-PACK', 0], ['NO CHILDREN', 0], ['TREATS ME LIKE A QUEEN', 0]], all: true, tone: 'pink', size: 38, dx: 260, dy: 30 };
auto('s136', { ...CLASS, setOpt: { students: true, board: ['CLASS DEBATE', 'What matters most', 'in a partner?'] }, cam: { z: [0.95, 1.02] }, s: 1.55, cast: [HEN({ x: 0, pose: 'explain', e: 'neutral' }), deskSit('ALEX', -520, { e: 'neutral' }), deskSit('DANIEL', 520, { f: -1, e: 'nervous' })] });
auto('s137', { ...CLASS, setOpt: { students: true, board: ['CLASS DEBATE', 'What matters most', 'in a partner?'] }, cam: { z: [1.15, 1.2] }, cast: [HEN({ x: 120, pose: 'pointUp', e: 'neutral' })] });
auto('s138', { ...CLASS, cam: { z: [1.05, 1.1] }, props: [{ type: 'desk', x: -300 }, { type: 'desk', x: 300 }], cast: [deskSit('DANIEL', -320, { pose: P.sitRaise, e: 'smile' }), { c: 'STU', as: 'STUDENT', x: 280, f: -1, pose: [[0, 'sit'], ['respect', P.sitRaise]], e: 'smile' }],
  world: (g, t, info, { GY }) => { const a = clamp((t - tk('respect', info)) / 0.3); if (a > 0) text(g, 'TRUST ✓   RESPECT ✓', E.W / 2, GY - 820, { size: 40, color: '#eef2e8', alpha: a, font: FONTS.title }); } });
auto('s139', { ...CLASS, cam: { z: [1.2, 1.25] }, cast: [HEN({ x: 200, pose: [[0, 'explain'], ['alex', 'point']], e: [[0, 'smile'], ['alex', 'neutral']], look: [-0.5, 0.1] })], fg: [{ c: 'ALEX', x: -620, y: 470, f: 1, pose: 'sit' }] });
auto('s140', { ...CLASS, cam: { z: [1.2, 1.28] }, cast: [HEN({ x: 120, pose: 'crossArms', e: 'neutral' })], tags: { ...HEN_TAGS, size: 44 }, fg: [{ c: 'ALEX', x: -640, y: 470, f: 1, pose: 'sit' }] });
auto('s141', { set: 'classroom', ...FACE('ALEX', [[0, 'neutral'], ['millionaire', 'smirk'], ['breathing', 'nervous']], { x: -220, look: [0.4, -0.1] }) });
auto('s142', { ...CLASS, setOpt: { students: true, studentExpr: 'shocked' }, cam: { z: [1.0, 1.06] }, props: [{ type: 'desk', x: -420 }, { type: 'desk', x: 420 }], cast: [deskSit('ALEX', -440, { e: 'nervous' }), deskSit('DANIEL', 400, { f: -1, pose: P.sitLean, e: 'shocked' }), HEN({ x: 0, pose: 'crossArms', e: 'angry', still: true })],
  over: (g, t) => { veil(g, '#000', 0.15); const a = clamp((t - 0.2) / 0.3) * clamp((1.6 - t) / 0.3); text(g, '. . .', E.W / 2, E.H * 0.2, { size: 80, color: S().ui.cream, alpha: a }); } });
auto('s143', { set: 'classroom', setOpt: { mood: 'dusk' }, ...FACE('HENDERSON', 'angry', { x: 0, r: V(360, 380), push: 0.2 }), cam: { shake: [0.1, 22] }, over: (g, t) => { veil(g, '#c0392b', 0.12 * clamp(t / 0.2), 'source-over'); FX.speedLines(g, t, { count: 60, a: 0.25 }); } });
auto('s144', { ...CLASS, cam: { z: [1.1, 1.2] }, props: [{ type: 'desk', x: -420 }], cast: [deskSit('ALEX', -440, { pose: [[0, 'sit'], [0.6, 'stand']], e: [[0, 'sad'], ['strange', 'surprised']] }), HEN({ x: 280, pose: 'point', e: 'angry' })],
  tags: { ...HEN_TAGS, items: HEN_TAGS.items.map(([s], i) => [s, 0, { alpha: 1 }]), dx: -60, size: 36 },
  over: (g, t, info, { heads }) => { const st = tk('flickered', info), h = heads.HENDERSON; if (t > st && h) { const fl = Math.sin((t - st) * 50) > 0; if (fl) { veil(g, '#bfe6ff', 0.06, 'source-over'); FX.rings(g, h[0], h[1] - 200, t - st, { r0: 40, r1: 260, a: 0.4, color: '#bfe6ff' }); } } } });
const TRUE_TAGS = (t0, items = [['HONEST', 'honest'], ['PATIENT', 'patient'], ['STAYS', 'stays']]) => ({ on: 'HENDERSON', items: items.map(([s, w]) => [s, w, { tone: 'teal' }]), size: 52, dx: -40 });
auto('s145', { ...CLASS, cam: { z: [1.22, 1.3], x: [60, 80] }, cast: [HEN({ x: 200, pose: 'stand', e: [[0, 'angry'], ['honest', 'sad']] })], tags: TRUE_TAGS(), fx: [['shimmer', 'HENDERSON'], ['sparkle', 'HENDERSON']], fg: [{ c: 'ALEX', x: -620, y: 470, f: 1, pose: 'stand' }],
  over: (g, t, info) => { const st = tk('second', info); if (t < st + 0.2) veil(g, '#bfe6ff', 0.1 * Math.max(0, Math.sin(t * 40)), 'source-over'); } });
auto('s146', { ...CLASS, cam: { z: [1.2, 1.18] }, cast: [HEN({ x: 200, pose: 'crossArms', e: 'angry' })], tags: { ...HEN_TAGS, all: false, items: HEN_TAGS.items.map(([s], i) => [s, 0.3 + i * 0.12]), dx: -60, size: 40 }, fg: [{ c: 'ALEX', x: -620, y: 470, f: 1, pose: 'stand' }] });
// ---------- after class ----------
const DUSK = { set: 'classroom', setOpt: { mood: 'dusk', students: false } };
auto('s147', { ...DUSK, cam: { z: [0.95, 1.08], x: [-120, 0] }, s: 1.55, props: [{ type: 'desk', x: 260 }], cast: [{ c: 'HENDERSON', x: 300, f: -1, pose: P.sitRead, prop: 'paper', e: 'sad', y: 0 }, { c: 'ALEX', x: -700, f: 1, walk: [-1200, -560, 0, 2], e: 'neutral' }] });
auto('s148', { kind: 'card', draw: (g, t) => {
  blurBG(g, t, 'classroom', { mood: 'dusk' }); veil(g, '#1a0e08', 0.35);
  const x = E.W / 2, y = E.H / 2, k = ease.out(prog(t, 0, 0.5)); g.save(); g.translate(x, y + (1 - k) * 60); g.rotate(-0.06 + 0.02 * t);
  rr(g, -360, -280, 720, 560, 10); g.fillStyle = '#efe2c6'; g.fill(); g.fillStyle = '#c9a06a'; g.fillRect(-320, -240, 640, 400);
  FX.sun(g, 160, -140, 40, '#fff3dc', '#f0b060', 2); g.fillStyle = '#a07040'; g.fillRect(-320, 60, 640, 100);
  drawFigure(g, { x: -80, y: 150, s: 1.2, facing: 1, outfit: { ...OUTFIT.HENDERSON, face: undefined }, pose: P.heart, expr: 'happy', rim: false, shadow: false });
  drawFigure(g, { x: 90, y: 150, s: 1.32, facing: -1, outfit: { top: 'suit', color: '#4a4a5a', head: 'none' }, pose: P.pat, expr: 'happy', rim: false, shadow: false });
  g.fillStyle = 'rgba(120,80,30,.25)'; g.fillRect(-320, -240, 640, 400); seg(g, [[-60, -240], [80, 160]], 3, 'rgba(255,255,255,.35)');
  text(g, '1998', 230, 220, { size: 30, color: '#6a4a2a', font: FONTS.title }); g.restore();
} });
auto('s149', { ...DUSK, cam: { z: [1.12, 1.18] }, props: [{ type: 'desk', x: 300 }], cast: [{ c: 'ALEX', x: -300, f: 1, pose: 'relaxed', e: 'neutral' }, { c: 'HENDERSON', x: 320, f: -1, pose: [[0, P.sitRead], ['ex', 'sit']], prop: 'paper', e: 'sad' }] });
auto('s150', { ...DUSK, ...FACE('HENDERSON', 'sad', { x: 220, push: 0.08, look: [-0.2, 0.3] }), over: (g, t, info, { cx, cy, r }) => { const st = tk('left', info); if (t > st) { const p = (t - st) % 1.4; g.fillStyle = alpha('#bfe6ff', 0.8 * (1 - p / 1.4)); g.beginPath(); g.ellipse(cx - r * 0.28, cy + r * 0.05 + p * 120, 9, 14, 0, 0, 7); g.fill(); } } });
auto('s151', { ...DUSK, cam: { z: [1.15, 1.2], x: [-40, -30] }, props: [{ type: 'desk', x: 330 }], cast: [{ c: 'ALEX', x: -260, f: 1, pose: [[0, 'stand'], ['perfect', 'explain']], e: 'worried' }], fg: [{ c: 'HENDERSON', x: 640, y: 470, f: -1, pose: 'sit' }] });
auto('s152', { ...DUSK, cam: { z: [1.2, 1.24] }, props: [{ type: 'desk', x: 200 }], cast: [{ c: 'HENDERSON', x: 220, f: [[0, -1], [0.4, 1]], pose: 'sit', e: 'sad', look: [0.6, 0.2] }] });
auto('s153', { ...DUSK, cam: { z: [1.0, 0.95], y: [0, -30] }, s: 1.5, props: [{ type: 'desk', x: 300 }], cast: [{ c: 'ALEX', x: -300, f: 1, pose: 'stand', e: 'sad', still: true }, { c: 'HENDERSON', x: 320, f: 1, pose: 'sit', e: 'sad', still: true }],
  over: (g, t) => { const r = 200 + 40 * Math.sin(t * 1.4); glow(g, E.W / 2 + 320, E.H * 0.5, r * 2, '#ffd8a0', 0.15); } });
auto('s154', { ...DUSK, cam: { z: [1.2, 1.3], x: [60, 80] }, props: [{ type: 'desk', x: 200 }], cast: [{ c: 'HENDERSON', x: 220, f: -1, pose: 'sit', e: [[0, 'sad'], ['honest', 'smile']] }], fx: [['shimmer', 'HENDERSON'], ['sparkle', 'HENDERSON']],
  tags: [{ ...HEN_TAGS, items: HEN_TAGS.items.map(([s]) => [s, 0, { gone: 'vanished' }]), dx: -380, size: 36 }, { ...TRUE_TAGS(), dx: 300 }] });
auto('s155', { ...DUSK, cam: { z: [1.25, 1.3] }, props: [{ type: 'desk', x: 200 }], cast: [{ c: 'HENDERSON', x: 220, f: -1, pose: 'sit', e: 'smile' }], tags: { ...TRUE_TAGS(), items: [['HONEST', 0], ['PATIENT', 0], ['STAYS', 0]].map(([s]) => [s, 0, { tone: 'teal' }]), all: true, dx: 300, size: 42 },
  meter: { on: 'HENDERSON', x: -380, y: E.H * 0.42, pct: 71, from: 0, at: 'match', size: 1.3 } });
auto('s156', { ...DUSK, cam: { z: [1.12, 1.18] }, props: [{ type: 'desk', x: 320 }], cast: [{ c: 'ALEX', x: -300, f: 1, pose: 'stand', e: [[0, 'sad'], ['now', 'nervous']], nod: true }, { c: 'HENDERSON', x: 330, f: -1, pose: [[0, 'sit'], ['now', P.sitPoint]], e: [[0, 'smile'], ['now', 'smirk']] }] });
auto('s157', { ...DUSK, cam: { z: [1.0, 0.95] }, s: 1.5, cast: [{ c: 'ALEX', x: 0, f: 1, walk: [-200, 1200, 0, 2.4], run: true, e: 'nervous' }],
  over: (g, t) => { const a = clamp(t / 0.3); text(g, 'DETENTION', E.W * 0.22, E.H * 0.25, { size: 50, color: S().ui.accent, alpha: a * 0.7, font: FONTS.title, glow: 14, glowColor: 'rgba(255,80,60,.5)' }); } });
// ---------- Maya, for real ----------
const NOTEBOOKS = (g, t, info, { GY }) => { const cols = ['#3a7ab0', '#c0503a', '#e0c060', '#4a8a5a', '#8a5ad6']; cols.forEach((c, i) => { const up = clamp((t - 1.5 - i * 0.6) / 0.4); const x = E.W / 2 + 180 + i * 60, y = lerp(GY - 12, GY - 230, up); g.save(); g.translate(x, y); g.rotate((1 - up) * (i - 2) * 0.5); rr(g, -36, -14, 72, 28, 4); g.fillStyle = c; g.fill(); g.restore(); }); };
auto('s158', { set: 'library', cam: { z: [0.95, 1.05], x: [-140, 40] }, s: 1.55, cast: [{ c: 'MAYA', x: 160, f: 1, pose: P.bend, e: 'smile' }, { c: 'KID', x: 520, f: -1, pose: P.hold, e: 'happy', s: 1.6 }, { c: 'ALEX', x: -560, f: 1, walk: [-1200, -560, 0, 2.6], e: 'neutral' }], world: NOTEBOOKS });
auto('s159', { set: 'library', cam: { z: [1.2, 1.25] }, cast: [{ c: 'MAYA', x: 220, f: -1, pose: P.hold, e: 'neutral' }], fg: [{ c: 'ALEX', x: -620, y: 470, f: 1, pose: 'wave' }] });
auto('s160', { set: 'library', cam: { z: [1.12, 1.18] }, cast: [{ c: 'ALEX', x: -300, f: 1, pose: [[0, 'relaxed'], ['unfortunately', 'shrug']], e: [[0, 'happy'], ['unfortunately', 'nervous']] }, { c: 'MAYA', x: 300, f: -1, pose: P.hold, e: [[0, 'neutral'], ['roasting', 'smirk']] }] });
void heart; void poly; void layer;
