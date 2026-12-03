// shots/05_reading_day.js — s123–s179: Reading Day, the fire, the last thread, BLUE, Mom's eyes, three knocks, the stranger.
import { E, V, registerShot, getShot, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, ring, rr, poly, glow, alpha, shade, text, FONTS, S, rng, shake } from '/engine/core.js';
import { drawFigure, POSES, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { auto, P, tk, OUTFIT } from '../lib/director.js';
import { hall, square, bedroom, voidSet, grade, weave, statue, jar, EYE, eyePair } from '../sets/town.js';
import { hushHud, fireSpear } from './01_coldopen.js';
import { hushIn, hushOut, bead, motes, card, threadStrip, knocks, knot, HUSH } from '../lib/kit.js';

const BLUE = '#9fd0ff';
// ---------- fire in the roof (screen space). o.frozen: glass shards tinted o.tint ----------
export function roofFire(g, t, amt = 1, o = {}) {
  if (amt <= 0) return; const fr = !!o.frozen, tint = o.tint || HUSH, r = rng(17), tt = fr ? (o.at ?? 1.3) : t;
  g.save(); g.globalCompositeOperation = 'lighter';
  const gr = g.createLinearGradient(0, 0, 0, E.H * 0.6); gr.addColorStop(0, alpha(fr ? tint : '#ff6a20', 0.55 * amt)); gr.addColorStop(1, 'rgba(255,100,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H * 0.6);
  for (let i = 0; i < 70 * amt; i++) { const x = r() * E.W * 1.1 - 40, base = E.H * (0.05 + r() * 0.3), h = (80 + r() * 200) * (0.6 + 0.4 * Math.sin(tt * 7 + i)) * amt, w = 26 + r() * 40;
    const c = fr ? (i % 3 ? tint : '#ffffff') : (i % 3 === 0 ? '#ffe08a' : i % 3 === 1 ? '#ff9a30' : '#ff4a1a');
    if (fr) poly(g, [[x - w * 0.5, base + h * 0.3], [x, base - h], [x + w * 0.5, base + h * 0.3], [x, base + h * 0.5]], alpha(c, 0.45));
    else poly(g, [[x - w * 0.6, base + h * 0.3], [x + Math.sin(tt * 9 + i) * 14, base - h], [x + w * 0.6, base + h * 0.3]], alpha(c, 0.55)); }
  for (let i = 0; i < 60 * amt; i++) { const ph = fr ? r() : (tt * 0.4 + r()) % 1; circle(g, r() * E.W, E.H * (0.6 - ph * 0.6), 2 + r() * 3, alpha(fr ? '#ffffff' : '#ffc070', 0.6 * (1 - ph * 0.5))); }
  g.restore();
  if (!fr) FX.fog(g, -100, E.H * 0.45, '#3a2a2a', 0.45 * amt);
}
// the great beam (screen space): from (x0,y0) to (x1,y1); crack 0..1; o.hold: violet hold
export function beam(g, t, x0, y0, x1, y1, o = {}) {
  const crack = o.crack ?? 0; g.save(); seg(g, [[x0, y0], [x1, y1]], o.w || 70, '#3a2416', 'butt'); seg(g, [[x0, y0 - 18], [x1, y1 - 18]], 8, '#5a3a22', 'butt');
  if (crack > 0) { const mx = lerp(x0, x1, 0.55), my = lerp(y0, y1, 0.55); g.globalCompositeOperation = 'lighter'; seg(g, [[mx - 20, my - 34], [mx + 8, my - 6], [mx - 10, my + 10], [mx + 14, my + 34]], 6 * crack, alpha('#ffb040', 0.9)); glow(g, mx, my, 160 * crack, '#ff7a2a', 0.5); }
  if (o.hold) { g.globalCompositeOperation = 'lighter'; glow(g, (x0 + x1) / 2, (y0 + y1) / 2, 600, EYE.purple, 0.35 * o.hold); for (let i = 0; i < 8; i++) { const u = i / 7; ring(g, lerp(x0, x1, u), lerp(y0, y1, u), 60 + Math.sin(t * 6 + i) * 10, 4, alpha('#d8b8ff', 0.5 * o.hold)); } }
  g.restore();
}
// a seated figure in the back row (mid-ground)
const backRow = (who, outfit, dx = 320, extra = {}) => ({ c: who, x: dx, y: -400, s: 0.85, f: -1, pose: 'sit', e: 'neutral', outfit, ...extra });
const H = { set: 'hall', setOpt: { dark: 0.25 } };
const HS = (opt = {}) => ({ set: 'hall', setOpt: { dark: 0.35, still: true, ...opt } });

// ---------- s123: 3D Reading Hall ----------
registerShot('s123', { kind: '3d',
  init(T) {
    const st = T.stage({ mood: 'night', fov: V(46, 60), fog: [14, 50], keyPos: [0, 10, 6], keyIntensity: 1.6, ambient: 1.3, sky: '#1a1020' });
    st.add(T.ground(40, 40, '#3a2418', T.planks('#4a3020', 16, [8, 8])));
    const cols = [EYE.red, EYE.green, EYE.gold, EYE.purple];
    for (let r = 0; r < 9; r++) { st.add(T.box(26, 0.5, 0.9, '#2a1a12', 0, 0.25 + r * 0.55, -4 - r * 1.2)); for (let i = -14; i <= 14; i++) { const x = i * 0.85 + (r % 2) * 0.4, y = 0.95 + r * 0.55, z = -4 - r * 1.2; st.add(T.sphere(0.2, T.mat('#14101a'), x, y, z)); const c = T.basic(cols[(i + r * 5 + 60) % 4]); st.add(T.sphere(0.035, c, x - 0.07, y + 0.03, z + 0.18)); st.add(T.sphere(0.035, c, x + 0.07, y + 0.03, z + 0.18)); } }
    for (let i = -6; i <= 6; i++) { const b = T.box(0.3, 0.3, 30, '#2a1a10', i * 2.2, 9, -8); b.rotation.z = i * 0.06; st.add(b); }
    st.add(T.box(30, 0.6, 0.6, '#3a2416', 0, 7.2, -12));
    cols.forEach((c, i) => { st.add(T.plane(1.4, 3.4, T.mat(c, { emissive: T.THREE ? new T.THREE.Color(c) : undefined, emissiveIntensity: 0.25 }), -5.4 + i * 3.6, 5.2, -16)); });
    const spot = new T.THREE.SpotLight('#ffe8c8', 6, 20, 0.3, 0.5); spot.position.set(0, 10, 2); spot.target.position.set(0, 0, 0); st.add(spot); st.add(spot.target);
    const arlo = T.figure3D ? T.figure3D(OUTFIT.ARLO, {}) : null; if (arlo) { arlo.position.set(0, 0, 0); arlo.scale.setScalar(1.0); st.add(arlo); }
    return { stage: st };
  },
  draw(s, t, info, T) { T.dolly(s.stage.camera, t, [[0, { pos: [0, 7.5, 9], look: [0, 3, -8] }], [info.dur, { pos: [0, 2.2, 6.5], look: [0, 1.6, -6] }]]); },
  overlay(g, t, info) { FX.dust(g, t, { count: 50, color: '#ffd8b0', a: 0.35 }); const a = clamp(t / 0.3) * clamp((info.dur - t) / 0.4 + 0.2); text(g, 'READING DAY', E.W / 2, E.H * 0.18, { size: V(90, 80), color: S().ui.cream, alpha: a, spacing: 16, glow: 24, glowColor: 'rgba(255,190,120,.5)' }); },
});
auto('s124', { ...H, cam: { z: [1.5, 1.6], x: [220, 240], y: [-260, -260] }, cast: [backRow('MOM', OUTFIT.MOM, 320)],
  over: (g, t, info, { heads }) => { const h = heads.MOM; if (!h) return; const a = ease.out(prog(t, 0.3, 0.7)); g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'lighter'; glow(g, h[0], h[1], 160, EYE.green, 0.35); g.restore(); text(g, 'BACK ROW', h[0], h[1] - h[2] * 3.2, { size: 34, color: '#e8dcc4', alpha: a, font: FONTS.ui, weight: 900, spacing: 6 }); } });
auto('s125', { ...H, setOpt: { dark: 0.35, spot: true }, cam: { z: [1.2, 1.26] }, cast: [{ c: 'VOSS', x: 360, f: -1, pose: [[0, 'stand'], ['Untie', 'point']], e: 'neutral' }, { c: 'ARLO_BURNT', x: -40, f: 1, pose: 'stand', e: 'nervous' }], name: ['MADAM VOSS', 'VIOLET EYES · LIFTING', EYE.purple] });
auto('s126', { ...HS(), face: { c: 'ARLO_BURNT', e: 'determined', x: -240, y: -60, r: V(280, 300), push: 0.05 } });
auto('s127', { ...H, cam: { z: [1.0, 1.05] }, s: 1.3, cast: [{ c: 'ARLO_BURNT', x: 0, f: 1, pose: 'stand', e: 'sad' }, { c: 'DAX', x: -620, f: 1, pose: 'laugh' in P ? P.laugh : 'stand', e: 'joy' }], fx: [['laugh', 'ARLO_BURNT', { n: 10 }]] });
auto('s128', { ...H, cam: { z: [1.3, 1.36] }, cast: [{ c: 'DAX', x: 160, f: -1, pose: [[0, 'hip'], ['help', 'throw']], e: [[0, 'smirk'], ['help', 'angry']] }],
  world: (g, t, info, { list }) => { const n = list[0]; if (!n) return; const p = n.o.pose; const x = n.o.x + p.hF[0] * -1 * n.o.s, y = n.o.y + p.hF[1] * n.o.s; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 160, '#ff6a2a', 0.7); for (let i = 0; i < 14; i++) { const ph = (t * 1.6 + i / 14) % 1; poly(g, [[x - 10 + i * 2, y + 8], [x - 4 + i, y - 40 * (1 - ph)], [x + 6, y + 8]], alpha(i % 2 ? '#ffb040' : '#ff5a2a', 0.8 * (1 - ph))); } g.restore(); } });
// s129 replays the spear in 3D
{ const sp = getShot('s004'); if (sp) registerShot('s129', { ...sp }); }
auto('s130', { ...HS(), grade: 'green', face: { c: 'ARLO_BURNT', e: 'determined', x: 300, y: -70, r: V(270, 300), push: 0.04 },
  under: (g, t, info, { cx, cy, r }) => { fireSpear(g, cx - r * 1.1, cy - r * 0.16, E.W * 0.75, t, { frozen: true, w: r * 0.5 }); },
  over: (g, t, info, { cx, cy, r }) => { hushIn(g, t); text(g, '1 INCH', cx - r * 1.05, cy - r * 0.85, { size: 54, color: '#ffd27a', alpha: ease.out(prog(t, 0.5, 0.8)), font: FONTS.ui, weight: 900, glow: 14, glowColor: 'rgba(255,190,60,.7)' }); motes(g, 4, 40); } });
auto('s131', { ...H, cam: { z: [1.05, 1.0] }, s: 1.3, cast: [{ c: 'ARLO_BURNT', x: 0, f: 1, pose: 'stand', e: 'determined' }, { c: 'DAX', x: -620, f: 1, pose: 'stand', e: 'shocked' }, { c: 'VOSS', x: 600, f: -1, pose: 'stand', e: 'shocked' }],
  world: (g, t, info, { GY }) => { const a = clamp(1 - t / 1.4); g.save(); g.globalAlpha = a; fireSpear(g, E.W / 2 - 60, GY - 290 * 1.3 * 0.9, 500, t, { frozen: false, w: 50 }); g.restore(); } });
auto('s132', { ...H, cam: { z: [1.3, 1.34] }, cast: [{ c: 'VOSS', x: 120, f: -1, walk: [120, 360, 0.2, 1.4], e: 'scared' }, { c: 'ARLO_BURNT', x: -360, f: 1, pose: 'stand', e: 'neutral' }] });
auto('s133', { ...H, cam: { z: [1.2, 1.28], shake: [0.4, 14] }, cast: [{ c: 'DAX', x: -360, f: 1, pose: [[0, 'ready'], [0.4, 'throw']], e: 'angry' }],
  world: (g, t, info, { GY }) => { if (t < 0.4) return; const k = prog(t, 0.4, 1.4); for (let i = 0; i < 3; i++) { const yy = GY - 420 - i * 120 - k * 200; fireSpear(g, E.W / 2 - 200 + k * 1400 + i * 120, yy, 520, t + i, { w: 60, rot: -0.3 - i * 0.15 }); } } });
auto('s134', { ...H, cam: { z: [1.0, 1.0], y: [0, -120] }, s: 1.2, cast: [{ c: 'DAX', x: -500, f: 1, pose: 'throw', e: 'angry' }, { c: 'ARLO_BURNT', x: 200, f: -1, pose: 'handsOnHead', e: 'shocked' }],
  over: (g, t, info) => { const k = prog(t, 0, 1.6); for (let i = 0; i < 4; i++) fireSpear(g, lerp(E.W * 0.3, E.W * (0.4 + i * 0.15), k), lerp(E.H * 0.6, E.H * 0.05, k), 420, t + i, { w: 50, rot: -1.1 + i * 0.25 }); roofFire(g, t, ease.out(prog(t, 1.4, 2.4)) * 0.6); } });
auto('s135', { ...H, setOpt: { dark: 0.15 }, cam: { z: [1.0, 1.08], shake: [0.1, 6] }, s: 1.2, cast: [{ c: 'X', x: -700, f: -1, run: true, walk: [-500, -1100], outfit: OUTFIT.T_GREEN }, { c: 'X', x: 600, f: 1, run: true, walk: [500, 1100], outfit: OUTFIT.T_GOLD }, { c: 'ARLO_BURNT', x: 0, f: 1, pose: 'handsOnHead', e: 'scared' }],
  over: (g, t) => roofFire(g, t, 0.6 + 0.4 * ease.out(prog(t, 0, 1.2))) });
auto('s136', { ...H, setOpt: { dark: 0.2 }, face: { c: 'JUNO', e: [[0, 'scared'], [0.6, 'shocked']], x: 220, y: -60, r: V(280, 300), push: 0.08, look: [-0.6, -0.8] },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, r * 2.4, EYE.gold, 0.15 + 0.1 * Math.sin(t * 9)); glow(g, cx - r * 2, cy - r * 1.5, r * 3, '#ff6a2a', 0.25); g.restore(); },
  over: (g, t, info, { cx, cy, r }) => { const a = ease.outBack(prog(t, 0.5, 0.8)); text(g, 'A BREATH EARLY', cx - r * 2.0, cy - r * 0.9, { size: 42, color: EYE.gold, alpha: a, font: FONTS.ui, weight: 900, spacing: 6, glow: 14, glowColor: alpha(EYE.gold, 0.5) }); } });
auto('s137', { ...H, setOpt: { dark: 0.2 }, cam: { z: [1.45, 1.55], x: [220, 240], y: [-260, -280], shake: ['cracked', 10] }, cast: [backRow('MOM', OUTFIT.MOM, 320)],
  over: (g, t, info, { heads }) => { roofFire(g, t, 0.8); const h = heads.MOM || [E.W / 2, E.H / 2, 20]; const ct = tk('cracked', info); beam(g, t, -100, h[1] - 330, E.W + 100, h[1] - 300, { crack: ease.out(prog(t, ct, ct + 0.4)), w: 80 }); text(g, 'MOM', h[0], h[1] - h[2] * 3.2, { size: 30, color: '#e8dcc4', font: FONTS.ui, weight: 900, spacing: 6 }); } });
// ---------- the hush at full reach ----------
auto('s138', { ...HS(), grade: 'green', cam: { z: [1.05, 1.0] }, s: 1.3, cast: [{ c: 'ARLO_BURNT', x: 0, f: 1, pose: 'cheer', e: 'determined', still: true }],
  over: (g, t, info, { heads }) => { roofFire(g, t, 1, { frozen: true }); const h = heads.ARLO_BURNT || [E.W / 2, E.H / 2]; const R = ease.out(prog(t, 0.1, 1.6)) * E.W * 0.55; g.save(); g.globalCompositeOperation = 'lighter'; ring(g, h[0], h[1] + 100, R, 14, alpha(HUSH, 0.6)); glow(g, h[0], h[1], 400, HUSH, 0.25); g.restore(); hushIn(g, t, { x: h[0], y: h[1] }); } });
auto('s139', { draw(g, t, info) { UI.blueprint(g, {}); const cx = E.W * 0.3, cy = E.H * 0.6, s = V(13, 9); const a = ease.out(prog(t, 0, 0.4));
  g.save(); g.globalAlpha = a; ring(g, cx, cy, 30 * s * ease.out(prog(t, 0.1, 0.8)), 5, HUSH); g.fillStyle = alpha(HUSH, 0.08); g.beginPath(); g.arc(cx, cy, 30 * s * ease.out(prog(t, 0.1, 0.8)), 0, 7); g.fill();
  circle(g, cx, cy, 14, '#cfe8ff'); text(g, 'ARLO', cx, cy + 50, { size: 28, color: '#cfe8ff', font: FONTS.ui, weight: 900 });
  const mx = cx + 50 * s, b = ease.out(prog(t, 0.8, 1.3)); g.globalAlpha = a * b; circle(g, mx, cy, 14, '#ff8a6a'); text(g, 'MOM', mx, cy + 50, { size: 28, color: '#ff8a6a', font: FONTS.ui, weight: 900 });
  UI.dimension(g, t, { x1: cx, y1: cy - 70, x2: cx + 30 * s, y2: cy - 70, str: '30 STEPS', color: HUSH, start: 0.5 }); UI.dimension(g, t, { x1: cx, y1: cy - 150, x2: mx, y2: cy - 150, str: '50 STEPS', color: '#ff8a6a', start: 1.1 });
  g.restore(); const c = ease.outBack(prog(t, 1.8, 2.2)); text(g, 'TOO FAR', E.W * 0.8, E.H * 0.3, { size: 80 * c, color: '#ff8a6a', glow: 20, glowColor: 'rgba(255,120,90,.6)' }); }, bubbles: false });
auto('s140', { ...HS(), grade: 'green', cam: { z: [1.0, 1.06], y: [-60, -120] }, s: 1.2, cast: [{ c: 'ARLO_BURNT', x: -200, f: 1, run: true, walk: [-500, 300, 0, 2.3], e: 'determined', still: true }],
  over: (g, t, info) => { roofFire(g, t, 1, { frozen: true }); const n = t < tk('Nine', info) ? 10 : 9; text(g, String(n), E.W * 0.8, E.H * 0.3, { size: 220, color: HUSH, font: FONTS.ui, weight: 900, glow: 30, glowColor: alpha(HUSH, 0.6) }); text(g, 'SECONDS', E.W * 0.8, E.H * 0.3 + 140, { size: 36, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 8 }); } });
auto('s141', { ...HS(), grade: 'green', face: { c: 'ARLO_BURNT', e: 'sad', x: -240, y: -60, r: V(280, 300), push: 0.08 },
  over: (g, t, info, { cx, cy, r }) => { roofFire(g, t, 0.5, { frozen: true }); const n = clamp(1 - t / info.dur) * 7 + 1; text(g, String(Math.ceil(n)), cx + r * 2.0, cy - r * 0.6, { size: 140, color: HUSH, alpha: 0.8, font: FONTS.ui, weight: 900, glow: 20, glowColor: alpha(HUSH, 0.6) }); } });
auto('s142', { ...H, setOpt: { dark: 0.2 }, cam: { z: [1.15, 1.2], x: [140, 160], y: [-120, -140], shake: [0.3, 14] }, s: 1.1, cast: [backRow('MOM', OUTFIT.MOM, 320), { c: 'VOSS', x: -300, y: -60, f: 1, pose: [[0, 'stand'], ['caught', 'cheer']], e: 'determined' }],
  over: (g, t, info, { heads }) => { roofFire(g, t, 0.9); hushOut(g, t, 0.2, { color: '#ffd8a0' }); const h = heads.MOM || [E.W / 2, E.H / 2]; const ct = tk('caught', info), fall = ease.in(prog(t, 0.6, ct)) * 160; beam(g, t, -100, h[1] - 330 + fall, E.W + 100, h[1] - 300 + fall * 1.4, { crack: 1, w: 80, hold: ease.out(prog(t, ct, ct + 0.4)) }); } });
auto('s143', { ...H, setOpt: { dark: 0.2 }, face: { c: 'VOSS', e: 'angry', x: 220, y: -60, r: V(280, 300), push: 0.05 }, fx: [['sweat', 'VOSS']], cam: { shake: [0, 5] },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, r * 2.4, EYE.purple, 0.25 + 0.1 * Math.sin(t * 20)); g.restore(); } });
auto('s144', { ...H, setOpt: { dark: 0.3 }, cam: { z: [1.35, 1.42], y: [-40, -40] }, cast: [{ c: 'MOM', x: 0, f: -1, pose: [[0, 'stand'], ['Arlo', 'mouth']], e: 'worried' }],
  over: (g, t) => { roofFire(g, t, 0.7); FX.fog(g, E.H * 0.3, E.H * 0.7, '#5a4a4a', 0.5); beam(g, t, -100, E.H * 0.14, E.W + 100, E.H * 0.2, { crack: 1, w: 90, hold: 0.7 }); } });
auto('s145', { ...H, setOpt: { dark: 0.2 }, face: { c: 'ARLO_BURNT', e: [[0, 'scared'], ['Right', 'determined']], x: -240, y: -60, r: V(280, 300), push: 0.06 },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx + r * 2, cy - r * 1.4, r * 3, '#ff6a2a', 0.35); g.restore(); } });
auto('s146', { ...H, setOpt: { dark: 0.2 }, face: { c: 'MOM', e: [[0, 'sad'], ['Take', 'smile']], x: 240, y: -60, r: V(280, 300), push: 0.07 },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx - r * 2, cy - r * 1.4, r * 3, '#ff6a2a', 0.3); g.restore(); FX.fog(g, cy - r, r * 2, '#5a4a4a', 0.3); } });
// one pull
auto('s147', { draw(g, t, info) { hall(g, t, { z: 1.4, x: 0 }, { dark: 0.4 }); blurLayer(g, 10, () => {}); veil(g, '#0a0606', 0.5); const k = ease.in(prog(t, 0.1, 0.8)); const cx = E.W / 2, cy = E.H * 0.5;
  circle(g, cx, cy, V(300, 280), S().ink); g.fillStyle = '#e8dcc4'; rr(g, cx - 310, cy - 100, 620, 130, 30); g.fill(); knot(g, cx + 60, cy - 40, 1.4, { color: '#d8ccb0' });
  seg(g, [[cx + 600, E.H + 80], [cx + 140 + k * 160, cy + 60 + k * 40]], 70, S().ink); circle(g, cx + 140 + k * 160, cy + 60 + k * 40, 56, S().ink);
  if (t > 0.7) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx + 80, cy, 300 * ease.out(prog(t, 0.7, 1.0)), BLUE, 0.6); g.restore(); } }, bubbles: false });
// ---------- BLUE ----------
const HB = (opt = {}) => ({ set: 'hall', setOpt: { dark: 0.3, still: true, ...opt }, grade: 'blue' });
auto('s148', { draw(g, t, info) { const cam = { z: lerp(1.0, 1.08, t / info.dur), x: 0 }; const { GY } = hall(g, 0, cam, { dark: 0.3, still: true }); roofFire(g, t, 1, { frozen: true, tint: BLUE });
  // the cloth falls
  const ck = ease.in(prog(t, 0.2, 2.4)); g.save(); g.translate(E.W / 2 + ck * 60, E.H * 0.42 + ck * 380); g.rotate(ck * 1.4); rr(g, -160, -26, 320, 52, 14); g.fillStyle = '#e8dcc4'; g.fill(); g.restore();
  const R = ease.out(prog(t, 0.6, 3.2)) * E.W; g.save(); g.globalCompositeOperation = 'lighter'; ring(g, E.W / 2, E.H * 0.5, R, 20 * (1 - prog(t, 0.6, 3.2)) + 2, alpha(BLUE, 0.7)); g.restore();
  drawFigure(g, { x: E.W / 2, y: GY, s: 1.3, facing: 1, outfit: OUTFIT.ARLO_BLUE, pose: POSES.stand, expr: 'awe', rim: { color: BLUE, dir: [0, -1], w: 5 } });
  if (t < 0.5) veil(g, BLUE, 0.7 * (1 - t / 0.5), 'lighter'); grade(g, 'blue', t, 1);
  const b = ease.out(prog(t, tk('Blue', info), tk('Blue', info) + 0.5)); text(g, 'BLUE', E.W / 2, E.H * 0.2, { size: V(180, 150), color: BLUE, alpha: b, spacing: 30, glow: 40, glowColor: 'rgba(120,180,255,.8)' }); void GY; }, bubbles: false });
auto('s149', { ...HB(), face: { c: 'ARLO_BLUE', e: 'awe', x: 260, y: -60, r: V(280, 300), push: 0.05 },
  under: (g, t, info, { cx, cy, r }) => { // a shard of still fire acting as a mirror
    const mx = cx - r * 1.9, my = cy - r * 0.1; g.save(); g.translate(mx, my); g.rotate(-0.2); poly(g, [[-120, -260], [140, -200], [110, 240], [-150, 200]], alpha(BLUE, 0.35)); g.beginPath(); g.moveTo(-120, -260); g.lineTo(140, -200); g.lineTo(110, 240); g.lineTo(-150, 200); g.closePath(); g.clip(); g.scale(-1, 1); bigFace(g, 0, 20, 120, { outfit: OUTFIT.ARLO_BLUE, expr: 'awe', rimColor: BLUE }); g.restore(); roofFire(g, t, 0.6, { frozen: true, tint: BLUE }); } });
auto('s150', { draw(g, t, info) { const cam = { z: 1.15 + 0.05 * t, x: lerp(-120, 120, t / info.dur) }; const { GY } = hall(g, 0, cam, { dark: 0.2, still: true }); roofFire(g, t, 0.8, { frozen: true, tint: BLUE });
  [[-600, 'DAX', 'throw'], [-200, 'VOSS', 'stand'], [400, 'JUNO', 'handsOnHead']].forEach(([dx, c, p]) => drawFigure(g, { x: E.W / 2 + dx, y: GY + 60, s: 2.0, facing: dx < 0 ? 1 : -1, outfit: OUTFIT[c], pose: POSES[p], expr: 'shocked', rim: { color: BLUE, dir: [0.6, -0.6], w: 4 } }));
  grade(g, 'blue', t, 0.7); const a = ease.out(prog(t, 0.3, 0.8)); text(g, 'MY OWN EYES', E.W / 2, V(140, 200), { size: V(40, 44), color: '#e8f4ff', alpha: a, font: FONTS.ui, weight: 900, spacing: 12, glow: 16, glowColor: 'rgba(120,180,255,.7)' }); }, bubbles: false });
auto('s151', { ...HB(), cam: { z: [1.05, 1.1] }, s: 1.4, cast: [{ c: 'ARLO_BLUE', x: -200, f: -1, walk: [300, -500, 0.1, 2.6], e: 'determined', still: true }, { c: 'X', x: -100, f: -1, walk: [380, -420, 0.1, 2.6], outfit: OUTFIT.KID, e: 'sleepy', still: true }],
  over: (g, t) => roofFire(g, t, 0.9, { frozen: true, tint: BLUE }) });
const CHAIN = [['ARLO_BLUE', OUTFIT.ARLO_BLUE, 'determined'], ['X', { ...OUTFIT.SEER, glow: null }, 'sleepy'], ['X', OUTFIT.KID, 'sleepy'], ['X', { ...OUTFIT.KID, head: 'cap' }, 'sleepy'], ['DAX', OUTFIT.DAX, 'cry']];
auto('s152', { ...HB(), cam: { z: [1.0, 1.04] }, s: 1.35, cast: CHAIN.map(([c, o, e], i) => ({ c, outfit: o, x: -400 - i * 200, f: -1, walk: [700 - i * 230, -700 - i * 230, 0.1, 5.8], e, still: true, as: c === 'X' ? 'X' + i : undefined })),
  world: (g, t, info, { list }) => { for (let i = 0; i < list.length - 1; i++) { const a = list[i].o, b = list[i + 1].o; seg(g, [[a.x + 30 * a.s * 0.5, a.y - 120 * a.s * (a.outfit?.kid ? 0.72 : 1)], [b.x - 30 * b.s * 0.5, b.y - 120 * b.s * (b.outfit?.kid ? 0.72 : 1)]], 9, S().ink); } },
  over: (g, t, info, { heads }) => { roofFire(g, t, 0.9, { frozen: true, tint: BLUE }); const h = heads.DAX; if (h && t > tk('Dax', info)) text(g, 'EYES SHUT', h[0], h[1] - h[2] * 3, { size: 30, color: '#e8f4ff', font: FONTS.ui, weight: 900, spacing: 6, alpha: ease.out(prog(t, tk('Dax', info), tk('Dax', info) + 0.4)) }); } });
auto('s153', { ...HB(), cam: { z: [1.4, 1.5], x: [200, 240], y: [-200, -260] }, cast: [backRow('MOM', OUTFIT.MOM, 320, { still: true }), { c: 'ARLO_BLUE', x: -200, y: 0, s: 0.95, f: 1, walk: [-300, 200, 0.2, 3.2], yk: [[0, 0], [3.2, -380]], e: 'determined', still: true }],
  over: (g, t) => roofFire(g, t, 0.8, { frozen: true, tint: BLUE }) });
auto('s154', { draw(g, t, info) { hall(g, 0, { z: 1.6, x: 300, y: -300 }, { dark: 0.4, still: true }); blurLayer(g, 12, () => {}); veil(g, '#04060e', 0.5); const cx = E.W / 2, cy = E.H * 0.55, tw = t > 0.5 ? Math.sin((t - 0.5) * 30) * 6 * clamp(1 - (t - 0.5) / 0.4) : 0;
  seg(g, [[-100, cy + 220], [cx - 40, cy]], 110, S().ink); circle(g, cx - 40, cy, 78, S().ink); seg(g, [[E.W + 100, cy + 260], [cx + 40 + tw, cy + 10]], 100, '#3f7a4a'); circle(g, cx + 40 + tw, cy + 10, 70, shade('#3f7a4a', -0.4));
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, 300, BLUE, 0.4); if (t > 0.5) FX.rings(g, cx + 40, cy + 10, t - 0.5, { r0: 60, r1: 260, a: 0.5, color: EYE.green }); g.restore(); grade(g, 'blue', t, 0.8); }, bubbles: false });
// Mom sees again
auto('s155', { ...HB(), face: { c: 'MOM_SEE', e: [[0, 'neutral'], ['green', 'awe'], ['looking', 'happy']], x: 240, y: -60, r: V(280, 300), push: 0.06, outfit: { ...OUTFIT.MOM, blind: true } },
  over: (g, t, info, { cx, cy, r }) => { const op = tk('opened', info); if (t > op) { const a = ease.out(prog(t, op, op + 0.6)); g.save(); g.translate(cx, cy); g.globalCompositeOperation = 'lighter'; for (const dx of [-0.36, 0.36]) glow(g, dx * r, -r * 0.18, r * 0.6 * a, EYE.green, 0.7); g.restore(); bigFace(g, cx, cy, r * (1 + 0.06 * prog(t, 0, info.dur)), { outfit: OUTFIT.MOM_SEE, expr: t > tk('looking', info) ? 'happy' : 'awe', rimColor: BLUE, rimSide: -1, blink: false }); } } });
auto('s156', { ...HB(), face: { c: 'ARLO_BLUE', e: 'smile', x: -240, y: -60, r: V(280, 300), push: 0.05 } });
auto('s157', { ...HB(), cam: { z: [1.5, 1.6], y: [-40, -40] }, cast: [{ c: 'MOM_SEE', x: -110, f: 1, pose: [[0, 'stand'], [0.6, P.pat]], e: 'happy' }, { c: 'ARLO_BLUE', x: 120, f: -1, pose: 'stand', e: 'smile' }], fx: [['sparkle', 'MOM_SEE']], over: (g, t) => roofFire(g, t, 0.4, { frozen: true, tint: BLUE }) });
auto('s158', { ...HB(), face: { c: 'MOM_SEE', e: 'happy', x: 240, y: -60, r: V(280, 300), push: 0.08 } });
auto('s159', { ...H, setOpt: { dark: 0.2 }, cam: { z: [1.1, 1.15], x: [0, 0], y: [-60, -60], shake: ['crashed', 22] }, s: 1.3, cast: [{ c: 'MOM_SEE', x: -600, y: 0, f: -1, walk: [-200, -700, 0.2, 2.2], e: 'happy' }, { c: 'ARLO_BLUE', x: -500, y: 0, f: -1, walk: [-80, -560, 0.2, 2.2], e: 'determined' }],
  over: (g, t, info) => { roofFire(g, t, 0.6); const ct = tk('crashed', info), fall = ease.in(prog(t, ct - 0.6, ct)); const y0 = E.H * 0.18 + fall * E.H * 0.42; beam(g, t, -100, y0, E.W + 100, y0 + 30 + fall * 40, { crack: 1, w: 90 }); hushOut(g, t, 2.3, { color: '#ffd8a0' }); if (t > ct) { const k = prog(t, ct, ct + 1.4); FX.fog(g, E.H * 0.4, E.H * 0.5, '#8a6a50', 0.6 * (1 - k)); } } });
auto('s160', { ...H, setOpt: { dark: 0.15 }, cam: { z: [1.0, 1.04] }, s: 1.3, cast: [{ c: 'X', x: -500, f: 1, pose: 'stand', outfit: OUTFIT.T_RED, e: 'confused' }, { c: 'VOSS', x: -150, f: 1, pose: 'cheer', e: 'confused' }, { c: 'JUNO', x: 300, f: -1, pose: 'stand', e: 'awe' }, { c: 'DAX', x: 650, f: -1, pose: 'sit', e: 'scared' }],
  over: (g, t) => { const a = ease.out(prog(t, 0.6, 1.0)); text(g, '0.0 SECONDS', E.W / 2, E.H * 0.16, { size: 70, color: S().ui.gold, alpha: a, font: FONTS.ui, weight: 900, spacing: 8, glow: 18, glowColor: 'rgba(255,190,60,.5)' }); text(g, 'FOR EVERYONE ELSE', E.W / 2, E.H * 0.24, { size: 32, color: S().ui.cream, alpha: a, font: FONTS.ui, weight: 900, spacing: 6 }); } });
auto('s161', { draw(g, t, info) { bedroom(g, t, { z: 1.8, x: 700, y: -260 }, { jar: false }); g.fillStyle = '#2a1a14'; g.fillRect(-100, E.H * 0.78, E.W + 200, 40); const k = ease.in(prog(t, 0.8, 1.3)); jar(g, E.W / 2 - 60, E.H * 0.78, 2.0, t, { drop: k >= 1 ? 1 : k * 0.95 });
  if (t > 1.3) FX.rings(g, E.W / 2 - 60, E.H * 0.78 - 20, t - 1.3, { r0: 20, r1: 160, a: 0.5, color: '#cfe6ff' }); const a = ease.out(prog(t, 1.6, 2.1)); text(g, 'IT FELL', E.W / 2 + 420, E.H * 0.3, { size: 60, color: '#cfe6ff', alpha: a, spacing: 10 }); }, bubbles: false });
auto('s162', { draw(g, t, info) { const cam = { z: lerp(1.25, 1.4, t / info.dur), x: 0 }; const { GY } = hall(g, t, cam, { dark: 0.6 }); drawFigure(g, { x: E.W / 2, y: GY + 120, s: 2.2, facing: 1, outfit: OUTFIT.ARLO_BLUE, pose: POSES.stand, expr: 'neutral', rim: { color: BLUE, dir: [0, -1], w: 5 } });
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W / 2, GY + 120 - 200 * 2.2, 260, EYE.blue, 0.5 + 0.1 * Math.sin(t * 4)); g.restore(); grade(g, 'blue', t, 0.6); }, bubbles: false });
auto('s163', { ...H, cam: { z: [1.05, 1.1], y: [-80, -120] }, s: 1.2, cast: [{ c: 'VOSS', x: -300, y: 0, f: -1, pose: [[0, 'stand'], ['banners', 'pointUp']], e: 'awe' }],
  over: (g, t, info) => { const a = ease.out(prog(t, 1.4, 2.2)); const x = E.W / 2 + 1050, y = E.H * 0.22; g.save(); g.globalAlpha = a; g.setLineDash([16, 12]); g.strokeStyle = alpha(BLUE, 0.8); g.lineWidth = 4; g.strokeRect(x - 90, y, 180, 400); g.setLineDash([]); text(g, '?', x, y + 200, { size: 120, color: BLUE, glow: 20, glowColor: 'rgba(120,180,255,.6)' }); g.restore(); } });
auto('s164', { draw(g, t, info) { square(g, t, { z: 1.4, x: 0, y: -260 }, { time: 'midnight', statue: false }); blurLayer(g, 6, () => {}); veil(g, '#04060e', 0.35); const z = 2.6 + 0.15 * t; g.save(); g.translate(E.W / 2, E.H * 0.6 + 460 * z); g.scale(z, z); statue(g, 0, 0, 1, { glow: ease.out(prog(t, 0.2, 1.2)) * 1.4 }); g.restore(); grade(g, 'blue', t, 0.5); }, bubbles: false });
auto('s165', { ...H, face: { c: 'GRAIN', e: 'awe', x: 220, y: -60, r: V(280, 300), push: 0.06 },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, r * 2.2, EYE.gold, 0.14); glow(g, cx - r * 2, cy, r * 2, EYE.blue, 0.2); g.restore(); } });
auto('s166', { ...H, cam: { z: [1.25, 1.3], shake: ['snapped', 6] }, cast: [{ c: 'GRAIN', x: 260, f: -1, pose: [[0, 'stand'], ['snapped', 'pointUp'], ['Take', 'point']], e: [[0, 'neutral'], ['snapped', 'angry']] }], fx: [['exclaim', 'GRAIN', { from: 'snapped', str: '✦' }]] });
const GUARD = { top: 'suit', color: '#1a1820', head: 'cap', headColor: '#0c0a10', glow: EYE.gold };
auto('s167', { ...H, cam: { z: [1.0, 1.06] }, s: 1.3, cast: [0, 1, 2, 3].map(i => ({ c: 'X', outfit: GUARD, x: 800 + i * 160, f: -1, run: true, walk: [900 + i * 180, 200 + i * 180, 0, 1.7], yk: [[0, -200 + i * 30], [1.0, 0]], e: 'angry' })).concat([{ c: 'ARLO_BLUE', x: -500, f: 1, pose: 'ready', e: 'scared' }]) });
auto('s168', { ...H, cam: { z: [1.3, 1.36] }, cast: [{ c: 'ARLO_BLUE', x: -300, f: 1, pose: 'stand', e: 'scared' }, { c: 'MOM_SEE', x: 60, f: 1, walk: [-140, 60, 0.1, 0.9], pose: { ...POSES.stand, eF: [40, -150], hF: [110, -160], eB: [-40, -150], hB: [-110, -160] }, e: 'determined' }] });
// three knocks on the great doors
function doors(g, x, y, w, h, open = 0, light = BLUE) { g.fillStyle = '#140c08'; rr(g, x - w / 2 - 30, y - h - 30, w + 60, h + 30, 0); g.fill(); g.save(); g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h * 0.75); g.quadraticCurveTo(x, y - h * 1.08, x + w / 2, y - h * 0.75); g.lineTo(x + w / 2, y); g.closePath(); g.clip();
  g.fillStyle = light; g.fillRect(x - w / 2, y - h, w, h); g.globalCompositeOperation = 'lighter'; glow(g, x, y - h / 2, h, light, 0.6 * open); g.globalCompositeOperation = 'source-over';
  const half = w / 2 * (1 - open); g.fillStyle = '#3a2416'; g.fillRect(x - w / 2, y - h, half, h); g.fillRect(x + w / 2 - half, y - h, half, h); g.strokeStyle = '#1a0e08'; g.lineWidth = 6; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x - w / 2, y - i * h / 4); g.lineTo(x - w / 2 + half, y - i * h / 4); g.moveTo(x + w / 2, y - i * h / 4); g.lineTo(x + w / 2 - half, y - i * h / 4); g.stroke(); } g.restore(); }
auto('s169', { draw(g, t, info) { const k1 = tk('three', info), times = [k1 + 0.25, k1 + 0.6, k1 + 0.95]; let amp = 0; times.forEach(kt => { if (t >= kt) amp = Math.max(amp, 30 * Math.max(0, 1 - (t - kt) / 0.35)); }); const [sx, sy] = shake(t, amp, 14);
  const still = t > tk('still', info); g.save(); g.translate(sx, sy); const { GY } = hall(g, still ? tk('still', info) : t, { z: 1.0, x: 0 }, { dark: 0.3, still }); doors(g, E.W / 2 + 560, GY - 10, 300, 440, 0, '#ffe2b0');
  drawFigure(g, { x: E.W / 2 - 320, y: GY + 40, s: 1.6, facing: 1, outfit: OUTFIT.ARLO_BLUE, pose: POSES.stand, expr: still ? 'shocked' : 'scared', rim: { color: BLUE, dir: [0.6, -0.6], w: 4 } }); drawFigure(g, { x: E.W / 2 - 120, y: GY + 40, s: 1.6, facing: -1, outfit: OUTFIT.MOM_SEE, pose: { ...POSES.stand, eF: [40, -150], hF: [110, -160] }, expr: 'determined', rim: { color: BLUE, dir: [0.6, -0.6], w: 4 } });
  times.forEach((kt, i) => { if (t > kt) text(g, 'KNOCK', E.W / 2 + (i - 1) * 380, E.H * 0.2, { size: 80, color: '#e8dcc4', alpha: clamp(1 - (t - kt) / 1.6), spacing: 8 }); }); g.restore();
  if (still) { grade(g, 'blue', t, ease.out(prog(t, tk('still', info), tk('still', info) + 0.5))); hushIn(g, t, { at: tk('still', info), color: BLUE }); } }, bubbles: false });
auto('s170', { ...HB(), face: { c: 'ARLO_BLUE', e: 'confused', x: -240, y: -60, r: V(280, 300), push: 0.06 }, fx: [['question', 'ARLO_BLUE', { from: 0.4 }]] });
auto('s171', { ...HB(), cam: { z: [1.35, 1.4] }, cast: [{ c: 'ARLO_BLUE', x: -200, f: 1, pose: 'stand', e: 'confused', look: [1, 0] }, { c: 'MOM_SEE', x: 60, f: 1, pose: { ...POSES.stand, eF: [-20, -150], hF: [-110, -160], eB: [40, -150], hB: [110, -160] }, e: 'determined', still: true }],
  world: (g, t, info, { list }) => { const m = list[1]; if (m) { const r = rng(2); for (let i = 0; i < 12; i++) bead(g, m.o.x + (r() - 0.5) * 300, m.o.y - 200 - r() * 300, 3 + r() * 6, BLUE); } } });
const doorShot = (castFn, o = {}) => ({ draw(g, t, info) { const cam = { z: o.z ? lerp(o.z[0], o.z[1], t / info.dur) : 1.0, x: 0 }; const { GY } = hall(g, 0, cam, { dark: 0.4, still: true }); const op = o.open ? o.open(t, info) : 1; doors(g, E.W / 2 + 560, GY - 10, 300, 440, op, '#cfe6ff'); g.save(); g.globalCompositeOperation = 'lighter'; FX.pool(g, E.W / 2 + 400, GY + 60, 600, 90, '#cfe6ff', 0.3 * op); g.restore(); castFn(g, t, info, GY); grade(g, 'blue', t, 0.9); }, bubbles: false });
auto('s172', doorShot((g, t, info, GY) => { drawFigure(g, { x: E.W / 2 - 520, y: GY + 60, s: 1.7, facing: 1, outfit: OUTFIT.ARLO_BLUE, pose: POSES.stand, expr: 'shocked', rim: { color: BLUE, dir: [0.6, -0.6], w: 4 } }); [-800, 500, 760].forEach((dx, i) => drawFigure(g, { x: E.W / 2 + dx, y: GY + 60, s: 1.6, facing: dx < 0 ? 1 : -1, outfit: [OUTFIT.MOM_SEE, OUTFIT.VOSS, GUARD][i], pose: POSES.stand, expr: 'neutral', dim: true })); }, { open: (t) => ease.inOut(prog(t, 0.5, 3.5)) }));
auto('s173', doorShot((g, t, info, GY) => { const k = t / info.dur; drawFigure(g, { x: E.W / 2 + lerp(560, 260, k), y: GY - 10 + k * 60, s: 1.6 + k * 0.3, facing: 1, outfit: { ...OUTFIT.STRANGER, glow: null }, pose: POSES.stand, expr: 'neutral', rim: { color: '#cfe6ff', dir: [0, -1], w: 5 } }); }, { z: [1.1, 1.2] }));
auto('s174', { draw(g, t, info) { hall(g, 0, { z: 1.5, x: 0 }, { dark: 0.4, still: true }); blurLayer(g, 12, () => {}); veil(g, '#04060e', 0.55); const r = V(240, 230), cx = E.W / 2 + 100, cy = E.H * 0.47 + t * 6;
  bigFace(g, cx, cy, r, { outfit: { ...OUTFIT.STRANGER, glow: null }, expr: 'neutral', rimColor: BLUE, rimSide: -1 }); g.fillStyle = '#0a0c14'; g.fillRect(cx - r * 1.1, cy - r * 0.7, r * 2.2, r * 0.6);
  // frayed cloth at the neck + knot
  g.fillStyle = '#d8ccb0'; rr(g, cx - r * 0.9, cy + r * 1.02, r * 1.8, 60, 20); g.fill(); for (let i = 0; i < 14; i++) seg(g, [[cx - r * 0.85 + i * r * 0.13, cy + r * 1.02 + 58], [cx - r * 0.85 + i * r * 0.13 + Math.sin(i) * 6, cy + r * 1.02 + 78 + (i % 3) * 6]], 3, '#c8bca0');
  knot(g, cx + r * 0.3, cy + r * 1.1, 1.0, { color: '#d8ccb0' }); const a = ease.out(prog(t, 1.6, 2.4)); g.save(); g.globalAlpha = a; knot(g, cx + r * 0.3, cy + r * 1.1, 1.0, { line: BLUE }); text(g, '3 LOOPS + A TUCK', cx - r * 1.9, cy + r * 1.1, { size: 40, color: BLUE, font: FONTS.ui, weight: 900, spacing: 4 }); g.restore(); grade(g, 'blue', t, 0.6); }, bubbles: false });
auto('s175', { ...HB(), cam: { z: [1.3, 1.35] }, cast: [{ c: 'STRANGER', x: -60, f: 1, pose: { ...POSES.holdFront }, e: 'sad', outfit: { ...OUTFIT.STRANGER, glow: null }, look: [1, 0] }, { c: 'MOM_SEE', x: 380, f: 1, pose: { ...POSES.stand, eF: [-20, -150], hF: [-110, -160] }, e: 'determined', still: true }],
  world: (g, t, info, { list }) => { const n = list[0]; if (!n) return; const p = n.o.pose, x = n.o.x + p.hF[0] * n.o.s, y = n.o.y + p.hF[1] * n.o.s; g.save(); g.translate(x, y - 10); g.rotate(-0.1); rr(g, -70, -16, 140, 32, 10); g.fillStyle = '#d8ccb0'; g.fill(); g.globalCompositeOperation = 'multiply'; circle(g, 20, 0, 22, 'rgba(60,30,10,.8)'); g.restore(); } });
auto('s176', { ...HB(), cam: { z: [1.3, 1.34] }, cast: [{ c: 'STRANGER', x: 260, f: -1, pose: 'stand', e: 'smile', outfit: { ...OUTFIT.STRANGER, glow: null } }], fg: [{ c: 'ARLO_BLUE', x: -640, f: 1, s: 3.6, y: 520 }], off: { STRANGER: [-380, 560, 1] } });
auto('s177', { ...HB(), face: { c: 'STRANGER', e: 'smile', x: 220, y: -40, r: V(280, 300), push: 0.06 },
  over: (g, t, info, { cx, cy, r }) => { const bt = tk('Blue', info), k = ease.inOut(prog(t, 0.4, bt)); if (k < 1) { g.save(); g.globalAlpha = 1 - k; g.fillStyle = '#0a0c14'; g.fillRect(cx - r * 1.1, cy - r * 0.62 - k * r * 0.4, r * 2.2, r * 0.6); g.restore(); }
    if (t > bt) { g.save(); g.globalCompositeOperation = 'lighter'; for (const dx of [-0.36, 0.36]) glow(g, cx + dx * r, cy - r * 0.18, r * 0.7, EYE.blue, 0.6 * ease.out(prog(t, bt, bt + 0.4))); g.restore(); text(g, 'BLUE', cx - r * 2.0, cy - r * 0.2, { size: 120, color: BLUE, alpha: ease.out(prog(t, bt, bt + 0.4)), spacing: 16, glow: 30, glowColor: 'rgba(120,180,255,.7)' }); } } });
auto('s178', { draw(g, t, info) { voidSet(g, t, { z: 1, x: 0 }, { sky: ['#02040c', '#06102a', '#0c1a40'], glow: '#1a3a8a' }); const k = ease.inOut(t / info.dur), r = V(250, 220);
  bigFace(g, E.W * 0.3 + k * 60, E.H * 0.56, r, { outfit: OUTFIT.ARLO_BLUE, expr: 'awe', rimColor: BLUE, rimSide: 1, look: [1, 0] }); bigFace(g, E.W * 0.7 - k * 60, E.H * 0.56, r * 1.08, { outfit: OUTFIT.STRANGER, expr: 'smile', rimColor: BLUE, rimSide: -1, look: [-1, 0] });
  g.save(); g.globalCompositeOperation = 'lighter'; FX.lensStreak(g, E.W / 2, E.H * 0.5, E.W, BLUE, 0.4, 3); glow(g, E.W / 2, E.H * 0.5, 400, EYE.blue, 0.2); g.restore(); const a = ease.out(prog(t, 1.4, 2.0)); text(g, 'SAME EYES', E.W / 2, E.H * 0.14, { size: 60, color: BLUE, alpha: a, spacing: 14, glow: 20, glowColor: 'rgba(120,180,255,.6)' }); }, bubbles: false });
auto('s179', { draw(g, t, info) { UI.endScreen(g, t, { question: 'PART 2 — WITH MY OWN EYES', cast: [OUTFIT.MOM_SEE, OUTFIT.JUNO, OUTFIT.ARLO_BLUE, OUTFIT.STRANGER, OUTFIT.DAX], moodColors: ['#02040c', '#06102a', '#0c1a40'], rim: BLUE });
  const op = ease.out(prog(t, 1.2, 2.0)); g.save(); g.translate(E.W / 2, E.H * 0.5); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, 260 * op, EYE.blue, 0.4); g.restore(); eyePair(g, E.W / 2, E.H * 0.5, 26 * op + 0.01, EYE.blue, op); }, bubbles: false });
void layer; void card; void threadStrip; void knocks; void weave; void motes;
