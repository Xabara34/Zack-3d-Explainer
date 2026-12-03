// shots/04_secret_grain_midnight.js — s081–s122: Mom is blind, the knocking night, Grain at the door, the midnight square, the knot on the statue.
import { E, V, registerShot, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, S, rng, shake } from '/engine/core.js';
import { drawFigure, POSES, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { auto, P, tk, OUTFIT } from '../lib/director.js';
import { bedroom, home, square, flash, voidSet, grade, weave, statue, fountain, jar, EYE } from '../sets/town.js';
import { hushHud } from './01_coldopen.js';
import { hushIn, hushOut, bead, motes, card, threadStrip, knocks, knot, HUSH } from '../lib/kit.js';
import { dayTitle } from './03_dax_market_juno.js';

const BED = { set: 'bedroom' };
const MOMB = OUTFIT.MOM;
// ---------- Mom in the dark ----------
auto('s081', { ...BED, cam: { z: [1.05, 1.15], x: [-120, -200] }, cast: [{ c: 'MOM', x: -460, f: 1, pose: { ...POSES.reach, eF: [40, -170], hF: [78, -180] }, e: 'neutral' }, { c: 'ARLO', x: 520, f: -1, pose: 'stand', e: 'surprised', d: 1 }],
  over: (g) => veil(g, '#02030a', 0.25) });
auto('s082', { ...BED, cam: { z: [1.4, 1.45], x: [-200, -200] }, cast: [{ c: 'MOM', x: -260, f: 1, pose: 'stand', e: 'worried', look: [1, 0.2] }, { c: 'ARLO', x: 300, f: -1, pose: 'stand', e: 'surprised' }] });
auto('s083', { ...BED, cam: { z: [1.35, 1.5] }, cast: [{ c: 'MOM', x: -110, f: 1, pose: 'stand', e: 'worried', look: [0.6, 0.6] }, { c: 'ARLO', x: 120, f: -1, pose: 'stand', e: 'worried' }],
  over: (g, t, info, { heads }) => { const a = ease.out(prog(t, 0.6, 1.1)); const h = heads.MOM; if (!h) return; g.save(); g.globalAlpha = a; g.setLineDash([8, 8]); g.strokeStyle = alpha('#e8dcc4', 0.6); g.lineWidth = 3; g.beginPath(); g.moveTo(h[0] + 30, h[1]); g.lineTo(h[0] + 30 + 300, h[1] + 120); g.stroke(); g.setLineDash([]); text(g, 'LOOKING PAST HIM', h[0] + 360, h[1] + 160, { size: 30, color: '#e8dcc4', font: FONTS.ui, weight: 900, spacing: 4 }); g.restore(); } });
auto('s084', { ...BED, face: { c: 'MOM', e: 'neutral', x: 240, y: -60, r: V(280, 300), push: 0.04 },
  over: (g, t, info, { cx, cy, r }) => { const hx = cx + Math.sin(t * 5) * r * 0.9, hy = cy - r * 0.1; seg(g, [[hx - 380, E.H + 80], [hx - 30, hy + 60]], 70, S().ink); g.save(); g.translate(hx, hy); g.rotate(-0.4 + Math.sin(t * 5) * 0.2); rr(g, -50, -80, 100, 140, 40); g.fillStyle = S().ink; g.fill(); for (let i = 0; i < 4; i++) { rr(g, -46 + i * 26, -150, 20, 90, 10); g.fill(); } g.restore();
    const a = ease.out(prog(t, 2.6, 3.0)); text(g, "DIDN'T BLINK", cx - r * 1.9, cy - r * 0.9, { size: 40, color: '#e8dcc4', alpha: a, font: FONTS.ui, weight: 900, spacing: 6 }); } });
auto('s085', { ...BED, face: { c: 'ARLO', e: 'worried', x: -240, y: -60, r: V(280, 300), push: 0.06 } });
auto('s086', { ...BED, face: { c: 'MOM', e: 'sad', x: 240, y: -60, r: V(280, 300), push: 0.06 }, fx: [] });

// ---------- FLASH: the knocking night ----------
const FL = { set: 'flash', grade: 'ink' };
const MOMY = { ...MOMB, blind: false };
const KIDB = { ...OUTFIT.ARLO_KID };
auto('s087', { ...FL, setOpt: {}, cam: { z: [1.0, 1.1] }, s: 1.5, cast: [{ c: 'ARLO_KID', x: -80, f: 1, pose: 'stand', e: 'scared', outfit: KIDB, still: true }, { c: 'MOM', x: -260, f: 1, pose: 'reach', e: 'shocked', outfit: MOMY, still: true }, { c: 'X', x: 420, f: -1, pose: 'walk' in POSES ? POSES.walk : 'stand', still: true, dim: true }, { c: 'X', x: 700, f: 1, pose: 'point', still: true, dim: true }],
  world: (g, t, info, { list }) => { const n = list[0]; if (!n) return; const hx = n.o.x + 6, hy = n.o.y - 200 * n.o.s * 0.72; const k = ease.out(prog(t, 0.1, 0.8)); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, hx, hy, 900 * k, '#fff2d0', 0.7); FX.lensStreak(g, hx, hy, E.W * 1.4, '#ffe6b0', 0.6 * k, 6); g.restore(); const r = rng(3); for (let i = 0; i < 60; i++) circle(g, r() * E.W, r() * E.H * 0.7, 2 + r() * 4, alpha('#2a1a10', 0.5)); } });
auto('s088', { ...FL, cam: { z: [1.15, 1.2], x: [0, 120] }, s: 1.6, cast: [{ c: 'MOM', x: -360, f: 1, walk: [-500, 60], e: 'scared', outfit: MOMY }, { c: 'ARLO_KID', x: -200, f: 1, walk: [-360, 200], e: 'scared', outfit: KIDB }, { c: 'X', x: 560, f: -1, pose: 'talk', still: true, dim: true }, { c: 'X', x: 820, f: 1, pose: 'wave', still: true, dim: true }],
  world: (g, t, info, { list }) => { const m = list[0], k = list[1]; if (!m || !k) return; seg(g, [[m.o.x + 40 * m.o.s * 0.5, m.o.y - 130 * m.o.s], [k.o.x - 10, k.o.y - 110 * k.o.s * 0.72]], 12, S().ink); } });
// the knocker: a tall shadow walking door to door
const knocker = (g, x, GY, s = 1.7) => drawFigure(g, { x, y: GY, s, facing: -1, outfit: { ...OUTFIT.STRANGER, glow: null }, pose: POSES.stand, expr: 'neutral', alpha: 0.95, rim: { color: '#ffcf7a', dir: [0.6, -0.6], w: 3 } });
auto('s089', { draw(g, t, info) { const cam = { z: 1.0, x: 0 }; const kx = lerp(E.W * 0.95, E.W * 0.35, t / info.dur), di = Math.round((kx - E.W / 2 - 105) / 240) + 9; const { GY } = flash(g, t, cam, { doors: (t % 0.8) < 0.35 ? di : -9 }); knocker(g, kx + 90, GY); grade(g, 'ink', t, 1); }, bubbles: false });
auto('s090', { draw(g, t, info) { knocks(g, t, [0.25, 0.95, 1.65], { draw: (g, t, last) => { flash(g, t, { z: 1.3, x: 0 }, { doors: last >= 0 ? 10 : -9 }); veil(g, '#000', 0.55); } }); grade(g, 'ink', t, 0.8); }, bubbles: false });
auto('s091', { ...FL, cam: { z: [1.35, 1.45] }, cast: [{ c: 'ARLO_KID', x: 90, f: -1, pose: 'stand', e: 'cry', outfit: { ...KIDB, face: 'cloth' } }, { c: 'MOM', x: 280, f: -1, pose: { ...POSES.kneel, eF: [40, -150], hF: [90, -170], eB: [30, -146], hB: [84, -180] }, e: 'cry', outfit: MOMY }],
  world: (g, t, info, { list }) => { const m = list[1], k = list[0]; if (!m || !k) return; const mh = [m.o.x - 10, m.o.y - 140 * m.o.s * 0.92], kh = [k.o.x, k.o.y - 200 * k.o.s * 0.72]; const p = ease.inOut(prog(t, 0.6, 3.6)); g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 40; i++) { const u = ((t * 0.6 + i / 40) % 1) * p; const x = lerp(mh[0], kh[0], u) + Math.sin(u * 9 + i) * 20, y = lerp(mh[1], kh[1], u) - Math.sin(u * Math.PI) * 60; circle(g, x, y, 4, alpha(EYE.green, 0.8 * (1 - u * 0.4))); }
    glow(g, kh[0], kh[1], 120, EYE.green, 0.5 * p); glow(g, mh[0], mh[1], 90, EYE.green, 0.5 * (1 - p)); g.restore(); },
  over: (g, t, info) => { const a = ease.out(prog(t, 3.0, 3.5)); text(g, 'HER SIGHT → THE LINEN', E.W / 2, E.H * 0.16, { size: 48, color: '#2a1a10', alpha: a, font: FONTS.ui, weight: 900, spacing: 6 }); } });
auto('s092', { ...FL, cam: { z: [1.05, 1.08] }, s: 1.5, cast: [{ c: 'X', x: -600, f: 1, walk: [-700, -300], dim: true }, { c: 'X', x: 400, f: -1, walk: [700, 300], dim: true }, { c: 'X', x: 0, f: 1, pose: 'wave', dim: true }],
  over: (g, t) => { const k = t < 0.3 ? 1 - t / 0.3 : 0; veil(g, '#fff6e0', 0.5 * k, 'lighter'); } });
auto('s093', { ...FL, cam: { z: [1.2, 1.3], x: [0, 60] }, cast: [{ c: 'MOM', x: -160, f: 1, pose: { ...POSES.kneel, eF: [40, -150], hF: [80, -150] }, e: 'sad', outfit: MOMB }, { c: 'ARLO_KID', x: 40, f: -1, pose: 'stand', e: 'sad', outfit: { ...KIDB, face: 'cloth' } }],
  world: (g, t, info, { GY }) => { const a = clamp(1 - t / 2.4); g.save(); g.globalAlpha = a; knocker(g, E.W / 2 + 900 + t * 120, GY, 1.6); g.restore(); },
  over: (g, t) => { const a = ease.out(prog(t, 1.6, 2.2)); text(g, 'SHE NEVER SAW AGAIN', E.W / 2, E.H * 0.16, { size: 50, color: '#2a1a10', alpha: a, font: FONTS.ui, weight: 900, spacing: 6 }); } });

// ---------- the truth ----------
auto('s094', { ...BED, face: { c: 'MOM', e: 'smile', x: 240, y: -60, r: V(280, 300), push: 0.05 },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy - r * 0.2, r * 2, EYE.green, 0.1 + 0.04 * Math.sin(t * 3)); g.restore(); } });
auto('s095', { draw(g, t, info) { const cam = { z: 1.25 + 0.04 * t, x: 0 }; const { GY } = bedroom(g, t, cam, {}); drawFigure(g, { x: E.W / 2 - 80, y: GY + 120, s: 2.6, facing: 1, outfit: MOMB, pose: POSES.talk, expr: 'smile', rim: { color: '#bfffd8', dir: [0.6, -0.6], w: 5 } }); grade(g, 'green', t, 1); weave(g, 0.16);
  const a = ease.out(prog(t, 0.8, 1.3)); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W / 2 - 60, GY - 330, 200 * a, EYE.green, 0.5); g.restore(); text(g, 'HER EYES · MY VIEW', E.W / 2, V(140, 200), { size: V(34, 40), color: alpha('#d8ffe4', 0.8 * a), font: FONTS.ui, weight: 900, spacing: 10 }); }, bubbles: false });
auto('s096', { ...BED, cam: { z: [1.05, 1.1] }, cast: [{ c: 'ARLO', x: 260, y: -70, f: -1, pose: 'sitBack', e: 'sad' }, { c: 'MOM', x: -260, f: 1, pose: 'talk', e: 'smile' }],
  over: (g, t, info) => { const n = Math.min(8, Math.floor(prog(t, 0.2, 3.2) * 8) + 1); for (let i = 0; i < n; i++) { const a = 0.35 + 0.65 * (i === n - 1); text(g, 'WHAT DID YOU SEE TODAY?', E.W / 2 + Math.sin(i * 2.3) * 500, E.H * 0.12 + i * 46, { size: 30, color: '#e8dcc4', alpha: a * ease.out(prog(t, 0.2 + i * 0.37, 0.4 + i * 0.37)), font: FONTS.serif, italic: true }); }
    const b = ease.out(prog(t, 3.2, 3.6)); text(g, '8 YEARS', E.W * 0.85, E.H * 0.2, { size: 60, color: S().ui.gold, alpha: b, spacing: 8 }); } });
auto('s097', { ...BED, face: { c: 'MOM', e: 'neutral', x: -240, y: -60, r: V(280, 300), push: 0.06 },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; for (const dx of [-0.36, 0.36]) glow(g, cx + dx * r, cy - r * 0.18, r * 0.5, EYE.green, 0.35); g.restore(); } });
auto('s098', { ...BED, cam: { z: [1.35, 1.42], shake: ['grabbed', 6] }, cast: [{ c: 'ARLO', x: 120, f: -1, pose: [[0, 'stand'], ['grabbed', P.faceHands]], e: [[0, 'sad'], ['grabbed', 'determined']] }, { c: 'MOM', x: -260, f: 1, pose: 'stand', e: 'worried' }] });
auto('s099', { ...BED, cam: { z: [1.4, 1.48], x: [0, -30] }, cast: [{ c: 'ARLO', x: 120, f: -1, pose: P.faceHands, e: 'sad' }, { c: 'MOM', x: -130, f: 1, pose: { ...POSES.reach, eF: [44, -170], hF: [96, -194], eB: [36, -166], hB: [90, -186] }, e: 'scared' }] });
auto('s100', { ...BED, setOpt: { lamp: 0 }, cam: { z: [1.0, 1.06] }, cast: [{ c: 'ARLO', x: 260, y: -80, f: -1, pose: 'lie', rot: -1.45, e: 'sad' }, { c: 'MOM', x: -820, f: -1, walk: [-400, -900, 0.6, 3.6], e: 'sad' }],
  over: (g, t, info) => { veil(g, '#02030a', 0.25); const a = ease.out(prog(t, 2.0, 2.6)); text(g, '3 MORE DAYS', E.W / 2, E.H * 0.16, { size: 60, color: S().ui.cream, alpha: a, spacing: 12 }); } });

// ---------- DAY FIVE: Grain ----------
const HOME = { set: 'home' };
auto('s101', { draw(g, t, info) { const kt = tk('Just', info) - 0.6; knocks(g, t, [Math.max(0.6, kt)], { draw: (g) => { home(g, t, { z: 1.5, x: 0 }, { doorOpen: 0, doorX: -110 }); veil(g, '#000', 0.35); } });
  const a = ease.out(prog(t, 0, 0.3)) * clamp((1.6 - t) / 0.3); text(g, 'DAY FIVE', E.W / 2, E.H * 0.2, { size: 80, color: S().ui.cream, alpha: a, spacing: 14 }); text(g, 'ONE KNOCK', E.W / 2, E.H * 0.84, { size: 40, color: EYE.gold, alpha: ease.out(prog(t, 2.6, 3.0)), font: FONTS.ui, weight: 900, spacing: 8 }); }, bubbles: false });
auto('s102', { ...HOME, face: { c: 'MOM', e: 'scared', x: 240, y: -60, r: V(280, 300), push: 0.04 }, cam: { shake: [0.15, 18] } });
const DOOR = { set: 'home', setOpt: { doorOpen: 1, doorX: -560 }, cam: { z: [1.15, 1.2], x: [0, -20] } };
auto('s103', { ...DOOR, cast: [{ c: 'GRAIN', x: -420, f: 1, pose: 'stand', e: 'smirk' }, { c: 'MOM', x: 0, f: -1, pose: 'stand', e: 'worried' }], name: ['GRAIN', "THE CROWN'S REGISTRAR · GOLD", EYE.gold],
  fx: [['shimmer', 'GRAIN']] });
auto('s104', { ...DOOR, cam: { z: [1.3, 1.35], x: [0, 0] }, cast: [{ c: 'GRAIN', x: -420, f: 1, pose: 'crossArms', e: 'smirk' }, { c: 'MOM', x: -120, f: -1, pose: { ...POSES.stand, eF: [40, -130], hF: [80, -150], eB: [-40, -130], hB: [-80, -150] }, e: 'determined' }] });
const grainUnder = (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy - r * 0.2, r * 2.2, EYE.gold, 0.12 + 0.08 * Math.max(0, Math.sin(t * 7))); g.restore(); };
auto('s105', { ...HOME, setOpt: { doorOpen: 1, doorX: -560 }, face: { c: 'GRAIN', e: 'smirk', x: -220, y: -60, r: V(280, 300), push: 0.05 }, under: grainUnder });
auto('s106', { draw(g, t, info) { const cam = { z: 1.5 + 0.03 * t, x: 500, y: -140 }; const { GY } = bedroom(g, t, cam, { jar: false, still: true });
  const k = ease.in(prog(t, 0.6, 1.5)); const fx = E.W / 2 - 160, x = lerp(fx - 200, fx, k), y = lerp(E.H * 0.32, E.H * 0.86, k), rot = k * 1.1;
  if (t > 1.5) hushIn(g, t, { at: 1.5, x, y });
  g.save(); g.translate(x, y); g.rotate(rot); jar(g, 0, 0, 1.4, t, { drop: 0 }); g.restore();
  if (t > 1.6) { seg(g, [[x - 160, E.H * 0.92], [x + 160, E.H * 0.92]], 4, alpha(HUSH, 0.7)); text(g, 'A HAIR FROM THE FLOOR', x, E.H * 0.97, { size: 30, color: HUSH, font: FONTS.ui, weight: 900, spacing: 4, alpha: ease.out(prog(t, 1.8, 2.2)) }); }
  if (t > 1.5) grade(g, 'green', t, ease.out(prog(t, 1.5, 1.8))); text(g, 'UPSTAIRS', E.W * 0.12, E.H * 0.12, { size: 34, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 6, align: 'left', alpha: clamp(t / 0.3) }); void GY; }, bubbles: false });
auto('s107', { ...DOOR, cam: { z: [1.25, 1.3], x: [0, 0] }, cast: [{ c: 'GRAIN', x: -420, f: 1, pose: 'stand', e: 'thinking', look: [0.2, -1] }, { c: 'MOM', x: -20, f: -1, pose: 'stand', e: 'scared' }], fx: [['question', 'GRAIN', { from: 0.6 }]] });
auto('s108', { ...HOME, setOpt: { doorOpen: 1 }, face: { c: 'GRAIN', e: [[0, 'neutral'], ['except', 'angry']], x: 220, y: -60, r: V(280, 300), push: 0.07 }, under: grainUnder });
auto('s109', { ...DOOR, cam: { z: [1.3, 1.34], x: [0, 20] }, cast: [{ c: 'GRAIN', x: -420, f: 1, pose: [[0, 'stand'], ['first', 'point']], e: 'smirk' }], fg: [{ c: 'MOM', x: -40, f: -1, s: 3.6, y: 520 }] });

// ---------- DAY SIX: midnight ----------
const MID = { set: 'square', setOpt: { time: 'midnight', fountain: 520 } };
auto('s110', dayTitle(square, { time: 'midnight', fountain: 520 }, 'DAY SIX', 'MIDNIGHT'));
auto('s111', { draw(g, t, info) { square(g, t, { z: 1.4, x: 0 }, { time: 'midnight' }); blurLayer(g, 10, () => {}); veil(g, '#04060e', 0.5); g.save(); g.globalAlpha = 0.55 + 0.15 * Math.sin(t * 3); const z = 1.3 + 0.05 * t; g.translate(E.W / 2, E.H / 2); g.scale(z, z); threadStrip(g, t, { x: 0, y: -40, n: 12, left: 1, from: 1, w: 1100, burnt: 1 }); g.restore(); FX.fog(g, E.H * 0.3, 400, '#cfe0ff', 0.25); text(g, '1 THREAD', E.W / 2, E.H * 0.84, { size: 50, color: '#ff8a6a', font: FONTS.ui, weight: 900, spacing: 8, alpha: ease.out(prog(t, 0.4, 0.8)) }); }, bubbles: false });
auto('s112', { ...MID, cam: { z: [1.15, 1.2], x: [-60, -40] }, cast: [{ c: 'ARLO_BURNT', x: -360, f: 1, pose: 'think', e: 'thinking' }], fx: [['question', 'ARLO_BURNT', { from: 0.4 }]] });
auto('s113', { draw(g, t, info) { square(g, t, { z: 1.6, x: 200 }, { time: 'midnight' }); blurLayer(g, 12, () => {}); veil(g, '#04060e', 0.5); const k = ease.out(prog(t, 0, 0.6)); const cx = E.W / 2, cy = E.H * 0.55;
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, 360, EYE.gold, 0.4 * k); g.restore();
  seg(g, [[-100, cy + 200], [cx - 30 - (1 - k) * 300, cy]], 110, S().ink); seg(g, [[E.W + 100, cy + 260], [cx + 30 + (1 - k) * 300, cy + 10]], 110, '#2a2418'); circle(g, cx - 30 - (1 - k) * 300, cy, 80, S().ink); circle(g, cx + 30 + (1 - k) * 300, cy + 10, 76, '#2a2418');
  g.strokeStyle = alpha(EYE.gold, 0.7); g.lineWidth = 4; g.beginPath(); g.arc(cx + 30 + (1 - k) * 300, cy + 10, 78, Math.PI * 1.1, Math.PI * 1.8); g.stroke(); }, bubbles: false });
// 3D: the whole square stops
registerShot('s114', { kind: '3d',
  init(T) {
    const st = T.stage({ mood: 'night', fov: V(46, 60), fog: [12, 50], keyPos: [4, 9, 6], keyIntensity: 1.2, ambient: 0.9, sky: '#0a1430' });
    st.add(T.ground(60, 60, '#3a3a52', T.tiles('#3a3a50', 14, [10, 10])));
    for (let a = 0; a < 14; a++) { const ang = a / 14 * Math.PI * 2, R = 13; const b = T.building(3.2, 4 + (a % 3), 3, { color: '#2a2a44', win: '#ffb860', lit: 0.4, seed: a + 3 }); b.position.set(Math.cos(ang) * R, 0, Math.sin(ang) * R); b.lookAt(0, 0, 0); st.add(b); }
    st.add(T.cyl(2.2, 2.4, 0.6, '#5a5a66', 0, 0.3, 0, 32)); st.add(T.cyl(0.25, 0.3, 2.2, '#6a6a76', 0, 1.4, 0)); st.add(T.cyl(0.9, 0.7, 0.15, '#6a6a76', 0, 2.5, 0, 24));
    const beadM = T.basic('#bfffe0', { transparent: true, opacity: 0.75 });
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; for (let i = 0; i < 18; i++) { const u = i / 18; st.add(T.sphere(0.06 + 0.04 * Math.random(), beadM, Math.cos(a) * u * 2.0, 2.55 + Math.sin(u * Math.PI) * 1.2 - u * 1.8, Math.sin(a) * u * 2.0)); } }
    const birdM = T.basic('#0a0a14'); for (let i = 0; i < 26; i++) { const b = T.box(0.36, 0.03, 0.12, birdM, (Math.random() - 0.5) * 14, 3 + Math.random() * 4, (Math.random() - 0.5) * 14); b.rotation.set(0, Math.random() * 3, (Math.random() - 0.5) * 0.6); st.add(b); }
    const ringM = T.basic('#8fffc0', { transparent: true, opacity: 0.25, side: T.THREE.DoubleSide }); const dome = T.sphere(1, ringM, 0, 0, 3); st.add(dome);
    const f1 = T.figure3D ? null : null; void f1;
    return { stage: st, dome };
  },
  draw(s, t, info, T) { const R = 0.5 + ease.out(clamp(t / 2.6)) * 14; s.dome.scale.set(R, R, R); s.dome.material.opacity = 0.22 * (1 - clamp(t / 3.4)) + 0.04;
    T.orbit(s.stage.camera, t, { target: [0, 1.6, 0], radius: 9, height: 4.2, from: -0.9, to: -0.2, dur: info.dur }); },
  overlay(g, t) { grade(g, 'green', t, 0.9); hushIn(g, t); motes(g, 12, 50); },
});
auto('s115', { draw(g, t, info) { square(g, 0, { z: 1.2, x: -100, y: -300 }, { time: 'midnight', frozen: true, statue: false }); const r = rng(14); for (let i = 0; i < 24; i++) { const x = r() * E.W, y = E.H * (0.1 + r() * 0.6), s = 18 + r() * 30, rot = (r() - 0.5) * 0.6; g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#e8ecf2'; poly(g, [[-s * 1.6, -s * 0.3], [0, 0], [s * 1.6, -s * 0.5], [s * 0.4, s * 0.25], [-s * 0.4, s * 0.25]], '#dfe4ee'); circle(g, s * 0.5, -s * 0.05, s * 0.22, '#c8ccd8'); g.restore(); }
  grade(g, 'green', t, 1); motes(g, 15, 40); text(g, 'PIGEONS · LIKE PAPER', E.W / 2, E.H * 0.9, { size: 32, color: '#d8ffe4', alpha: ease.out(prog(t, 0.3, 0.7)), font: FONTS.ui, weight: 900, spacing: 8 }); }, bubbles: false });
auto('s116', { draw(g, t, info) { const z = 1.9 + 0.06 * t; const { GY } = square(g, 0, { z: 1.4, x: 300, y: -60 }, { time: 'midnight', statue: false }); g.save(); g.translate(E.W / 2, GY * 0.95); g.scale(z * 0.8, z * 0.8); fountain(g, 0, 160, 0, { frozen: true }); g.restore();
  const r = rng(21); for (let i = 0; i < 50; i++) bead(g, E.W / 2 + (r() - 0.5) * 900, E.H * (0.15 + r() * 0.5), 3 + r() * 9, '#d8fff0'); grade(g, 'green', t, 1); }, bubbles: false });
auto('s117', { draw(g, t, info) { square(g, t, { z: 1.4, x: 0, y: -260 }, { time: 'midnight', statue: false }); blurLayer(g, 8, () => {}); veil(g, '#04060e', 0.4); const z = 3.0 + 0.2 * t / info.dur; g.save(); g.translate(E.W / 2 + 40, E.H * 0.52 + 460 * z); g.scale(z, z); statue(g, 0, 0, 1, { glow: 0.2 });
  g.restore(); // back of the stone head: the knot
  const kx = E.W / 2 + 40 + 56 * z - 20, ky = E.H * 0.52 - 6 * z; const a = ease.out(prog(t, 0.6, 1.4)); knot(g, kx, ky, 0.9, { color: '#9a9aa6' }); g.save(); g.globalAlpha = a; knot(g, kx, ky, 0.9, { line: HUSH }); g.restore();
  const b = ease.out(prog(t, 1.6, 2.2)); text(g, '3 LOOPS + A TUCK', kx + 280, ky - 120, { size: 40, color: HUSH, alpha: b, font: FONTS.ui, weight: 900, spacing: 4 }); grade(g, 'green', t, 1); }, bubbles: false });
auto('s118', { draw(g, t, info) { UI.blueprint(g, {}); const a = ease.out(prog(t, 0, 0.4)); g.save(); g.globalAlpha = a;
  knot(g, E.W * 0.3, E.H * 0.46, 1.6, { line: '#cfe8ff' }); knot(g, E.W * 0.7, E.H * 0.46, 1.6, { line: '#cfe8ff' }); text(g, '=', E.W / 2, E.H * 0.46, { size: 140, color: S().ui.gold });
  text(g, 'THE STATUE', E.W * 0.3, E.H * 0.8, { size: 36, color: '#cfe8ff', font: FONTS.ui, weight: 900, spacing: 6 }); text(g, 'MOM', E.W * 0.7, E.H * 0.8, { size: 36, color: '#cfe8ff', font: FONTS.ui, weight: 900, spacing: 6 }); g.restore(); }, bubbles: false });
// the edge of the hush
const edge = (g, x, t, GY) => { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(x - 120, 0, x + 40, 0); gr.addColorStop(0, 'rgba(140,255,190,0)'); gr.addColorStop(0.8, 'rgba(140,255,190,.35)'); gr.addColorStop(1, 'rgba(140,255,190,0)'); g.fillStyle = gr; g.fillRect(x - 120, -200, 160, GY + 600); for (let i = 0; i < 12; i++) { const y = (i * 97 + t * 60) % (GY + 200); seg(g, [[x - 10, y], [x - 10 + Math.sin(i + t) * 8, y + 60]], 3, alpha('#d8ffe8', 0.5)); } g.restore(); };
const MIDH = { set: 'square', setOpt: { time: 'midnight', frozen: true, fountain: -700 }, grade: 'green' };
auto('s119', { ...MIDH, cam: { z: [1.0, 1.05], x: [-100, 100] }, s: 1.45, cast: [{ c: 'ARLO_BURNT', x: -900, f: 1, walk: [-1000, 560, 0.3, 5.4], e: 'awe', still: true }, { c: 'JUNO', x: -1060, f: 1, walk: [-1160, 400, 0.3, 5.4], e: 'awe', still: true }],
  world: (g, t, info, { GY, list }) => { edge(g, E.W / 2 + 760, t, GY); const a = list[0], b = list[1]; if (a && b) seg(g, [[b.o.x + 40, b.o.y - 120 * b.o.s], [a.o.x - 20, a.o.y - 120 * a.o.s]], 10, S().ink); },
  over: (g, t, info) => { hushHud(g, t, '30 STEPS · 10 SECONDS', 0.4); const a = ease.out(prog(t, 5.2, 5.8)); text(g, 'THE EDGE', E.W / 2 + 760, E.H * 0.2, { size: 46, color: HUSH, alpha: a, font: FONTS.ui, weight: 900, spacing: 8, glow: 16, glowColor: alpha(HUSH, 0.5) }); } });
auto('s120', { ...MIDH, cam: { z: [1.05, 1.1], x: [0, -60] }, s: 1.45, cast: [{ c: 'ARLO_BURNT', x: 360, f: [[0, 1], [1.4, -1]], pose: 'stand', e: [[0, 'awe'], [1.4, 'shocked']], still: true }, { c: 'JUNO', x: 200, f: [[0, 1], [1.5, -1]], pose: 'stand', e: [[0, 'awe'], [1.5, 'scared']], still: true }],
  world: (g, t, info, { GY }) => { const at = 1.1, k = prog(t, at, at + 0.4); const dx = E.W / 2 - 900; g.fillStyle = '#0a0a14'; g.fillRect(dx, GY - 260, 130, 250); g.fillStyle = '#ffcf8a'; g.fillRect(dx, GY - 260, 130 * (1 - k) * 0.3, 250); if (t > at) FX.rings(g, dx + 65, GY - 130, t - at, { r0: 30, r1: 260, a: 0.5, color: '#e8f0ff' }); if (t > at + 0.3) text(g, 'CLICK', dx + 65, GY - 330, { size: 50, color: '#e8f0ff', alpha: clamp(1 - (t - at - 0.3) / 1.6), font: FONTS.title, spacing: 8 }); } });
auto('s121', { ...MIDH, face: { c: 'ARLO_BURNT', e: 'scared', x: 240, y: -60, r: V(280, 300), push: 0.07 } });
auto('s122', { draw(g, t, info) { const { GY } = square(g, 0, { z: 1.7, x: -900, y: -60 }, { time: 'midnight', frozen: true, statue: false }); const r = rng(5); for (let i = 0; i < 6; i++) { const x = E.W / 2 - 300 + i * 120, y = GY + 80 + (i % 2) * 40; g.fillStyle = alpha('#e8f0ff', 0.4 * clamp(t * 2 - i * 0.2)); g.beginPath(); g.ellipse(x, y, 30, 14, 0.2, 0, 7); g.fill(); } void r;
  grade(g, 'green', t, 1); const a = ease.out(prog(t, 0.8, 1.3)); text(g, 'SOMEBODY ELSE MOVED', E.W / 2, E.H * 0.2, { size: 66, color: '#ff8a6a', alpha: a, spacing: 8, glow: 18, glowColor: 'rgba(255,120,90,.5)' }); }, bubbles: false });
void layer; void voidSet; void bigFace; void shade; void shake; void card; void hushOut; void circle; void rr;
