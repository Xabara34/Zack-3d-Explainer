// shots/02_town_hush.js — s015–s044: Arlo, the notice, the statue, the first Hush in the rain, the knot, the first lie.
import { E, V, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, S, rng } from '/engine/core.js';
import { drawFigure, POSES, bigFace, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { auto, P, tk, OUTFIT } from '../lib/director.js';
import { square, street, school, home, bedroom, voidSet, grade, weave, statue, jar, EYE, eyePair } from '../sets/town.js';
import { hushHud } from './01_coldopen.js';
import { hushIn, hushOut, bead, beadArc, motes, card, cart, notice, knot, HUSH } from '../lib/kit.js';

const SQ = { set: 'square', setOpt: { time: 'day' } };
const GYv = () => E.H * V(0.8, 0.68);
const barrel = (g, x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); rr(g, -60, -80, 120, 160, 30); g.fillStyle = '#7a4a2a'; g.fill(); for (const yy of [-50, 0, 50]) { g.fillStyle = '#3a2a1a'; g.fillRect(-62, yy - 5, 124, 10); } g.restore(); };

// s015 — so you learned to look up
auto('s015', { ...SQ, cam: { z: [1.0, 1.05], y: [0, -60] }, s: 1.4, cast: [{ c: 'ARLO', x: -160, f: 1, pose: 'stand', look: [0.3, -1] }, { c: 'X', x: 520, f: -1, pose: 'stand', dim: true, outfit: OUTFIT.T_GOLD, look: [0, -1] }],
  world: (g, t, info, { GY }) => { const x = E.W / 2 + lerp(700, -600, t / info.dur), y = GY - 640 + Math.sin(t * 2) * 10; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 220, EYE.purple, 0.45); g.restore(); barrel(g, x, y, 1.1); barrel(g, x + 140, y + 30, 0.9); } });
// s016 — I'm Arlo
auto('s016', { ...SQ, cam: { z: [1.35, 1.42], x: [-120, -100] }, cast: [{ c: 'ARLO', x: -120, f: 1, pose: [[0, 'stand'], ['Arlo', 'wave'], ['Nobody', 'relaxed']], e: [[0, 'smile'], ['Nobody', 'neutral']] }],
  name: ['ARLO', 'CLOTH SINCE AGE 5', '#e8dcc4'] });
// s017 — not even me (the mirror)
auto('s017', { draw(g, t, info) {
  home(g, t, { z: 1.4, x: -200 }); veil(g, '#120a08', 0.55);
  const cx = E.W / 2 + 80, cy = E.H * 0.5, rw = V(330, 300), rh = V(430, 400);
  g.save(); g.beginPath(); g.ellipse(cx, cy, rw, rh, 0, 0, 7); g.fillStyle = '#2a3040'; g.fill(); g.clip();
  g.fillStyle = linGradV(g, cy - rh, cy + rh); g.fillRect(cx - rw, cy - rh, rw * 2, rh * 2);
  bigFace(g, cx, cy + rh * 0.15, rw * 0.62, { outfit: OUTFIT.ARLO, expr: 'neutral', rimColor: '#ffc68a', rimSide: -1, tilt: 0.02 * Math.sin(t) });
  g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha('#ffffff', 0.08); g.beginPath(); g.moveTo(cx - rw, cy - rh); g.lineTo(cx - rw * 0.2, cy - rh); g.lineTo(cx - rw * 0.9, cy + rh); g.lineTo(cx - rw * 1.6, cy + rh); g.fill();
  g.restore();
  g.strokeStyle = '#6a4a2a'; g.lineWidth = 34; g.beginPath(); g.ellipse(cx, cy, rw + 17, rh + 17, 0, 0, 7); g.stroke(); g.strokeStyle = alpha('#ffcf8a', 0.4); g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy, rw + 33, rh + 33, 0, 0, 7); g.stroke();
  // his hand touching the glass
  const hk = ease.out(prog(t, 0.3, 1.1)); seg(g, [[cx + rw + 260, E.H + 40], [cx + rw * 0.5 + (1 - hk) * 200, cy + rh * 0.5]], 46, S().ink); circle(g, cx + rw * 0.5 + (1 - hk) * 200, cy + rh * 0.5, 36, S().ink);
} });
function linGradV(g, y0, y1) { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, '#3a4058'); gr.addColorStop(1, '#1a1c28'); return gr; }
// s018 — POV: green through the cloth
auto('s018', { draw(g, t, info) {
  const k = t / info.dur; const cam = { z: 1.1 + 0.05 * k, x: lerp(-200, 200, k) }; const { GY } = square(g, t, cam, { time: 'day' });
  [[-700, 'BAKER', 1], [-250, 'HEALER', 1], [300, 'MOVER', -1], [750, 'SEER', -1], [60, 'KID', 1]].forEach(([dx, c, f], i) => drawFigure(g, { x: E.W / 2 + dx - cam.x * 0.9, y: GY + 40, s: 1.9, facing: f, outfit: OUTFIT[c], pose: i % 2 ? POSES.talk : POSES.stand, expr: 'smile', rim: { color: '#ffe0b0', dir: [-0.6, -0.6], w: 4 } }));
  grade(g, 'green', t, 1); weave(g, 0.16);
  // the cloth's edges: soft dark band top and bottom, a fold line
  g.save(); const gr = g.createLinearGradient(0, 0, 0, E.H); gr.addColorStop(0, 'rgba(20,30,20,.85)'); gr.addColorStop(0.18, 'rgba(20,30,20,0)'); gr.addColorStop(0.82, 'rgba(20,30,20,0)'); gr.addColorStop(1, 'rgba(20,30,20,.85)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();
  text(g, 'THROUGH THE CLOTH', E.W / 2, V(140, 200), { size: V(34, 40), color: alpha('#d8ffe4', 0.75 * ease.out(prog(t, 0.4, 1))), font: FONTS.ui, weight: 900, spacing: 10 });
}, bubbles: false });
// s019 — no idea why
auto('s019', { ...SQ, cam: { z: [1.4, 1.45], x: [-60, -60] }, cast: [{ c: 'ARLO', x: -80, f: 1, pose: 'shrug', e: 'confused' }], fx: [['question', 'ARLO', { from: 0.2 }]] });

// ---------- the notice ----------
const VOSSP = { c: 'VOSS', x: 560, f: -1, pose: [[0, 'stand'], [0.4, 'pointUp']], e: 'neutral', s: 1.75 };
auto('s020', { set: 'school', cam: { z: [1.0, 1.06] }, cast: [VOSSP],
  world: (g, t, info, { GY }) => { const k = ease.inOut(prog(t, 0.4, 2.6)); notice(g, E.W / 2 + lerp(380, 60, k), lerp(GY - 150, GY - 600, k), 0.8, t); } });
auto('s021', { draw(g, t, info) { school(g, t, { z: 1.6, x: 0 }); blurLayer(g, 8, () => {}); veil(g, '#0a0610', 0.5); notice(g, E.W / 2, E.H / 2, V(1.7, 1.6) * (1 + 0.04 * t), t, {}); const a = clamp(t / 0.15); g.save(); g.globalAlpha = a * 0.4; g.globalCompositeOperation = 'lighter'; FX.lensStreak(g, E.W / 2, E.H * 0.24, E.W, '#d8b8ff', 0.5, 4); g.restore(); }, bubbles: false });
auto('s022', { set: 'school', setOpt: { gap: 0 }, cam: { z: [1.22, 1.3], x: [0, 40] }, cast: [{ c: 'ARLO', x: -60, y: 40, f: 1, pose: 'sit', e: [[0, 'neutral'], ['registrar', 'worried']] }],
  world: (g, t, info, { GY }) => { notice(g, E.W / 2 + 560, GY - 520, 0.75, t, { foot: 'IN SIX DAYS' }); },
  over: (g, t, info) => { const at = tk('six', info), a = ease.outBack(prog(t, at, at + 0.35)); if (a <= 0) return; g.save(); g.translate(E.W / 2 - 560, E.H * 0.3); g.scale(a, a); rr(g, -150, -110, 300, 220, 20); g.fillStyle = 'rgba(14,10,24,.85)'; g.fill(); g.strokeStyle = alpha(EYE.gold, 0.8); g.lineWidth = 3; g.stroke(); text(g, '6', 0, -18, { size: 120, color: EYE.gold, font: FONTS.ui, weight: 900, glow: 18, glowColor: alpha(EYE.gold, 0.6) }); text(g, 'DAYS', 0, 70, { size: 34, color: S().ui.cream, font: FONTS.ui, weight: 900, spacing: 6 }); g.restore(); } });
// s023 — four colours on the list
auto('s023', { draw(g, t, info) {
  voidSet(g, t, { z: 1, x: 0 }, { sky: ['#06040c', '#0e0a1c', '#1a1430'], glow: '#2a1a4a' });
  const cols = [[EYE.red, 'FIRE'], [EYE.green, 'HEALING'], [EYE.gold, 'AHEAD'], [EYE.purple, 'LIFTING']];
  cols.forEach(([c, lab], i) => { const at = 0.1 + i * 0.22, a = ease.outBack(prog(t, at, at + 0.35)); if (a <= 0) return; const x = E.W / 2 + (i - 1.5) * V(400, 230), y = E.H * 0.48; g.save(); g.translate(x, y); g.scale(a, a); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, 200, c, 0.5); g.restore(); eyePair(g, 0, 0, 30, c, 1); text(g, lab, 0, 130, { size: 40, color: c, font: FONTS.ui, weight: 900, spacing: 4 }); g.restore(); });
  text(g, 'THE LIST', E.W / 2, E.H * 0.2, { size: V(60, 64), color: S().ui.cream, alpha: ease.out(prog(t, 0, 0.3)), spacing: 14 });
}, bubbles: false });
// s024 — anything else leaves town with him
auto('s024', { set: 'square', setOpt: { time: 'dawn', statue: false }, cam: { z: [1.0, 1.04] }, s: 1.3, cast: [{ c: 'X', x: -700, f: 1, pose: 'sad', dim: true, outfit: OUTFIT.HEALER }, { c: 'X', x: -520, f: 1, pose: 'stand', dim: true, outfit: OUTFIT.KID }],
  world: (g, t, info, { GY }) => { const k = t / info.dur; import_carriage(g, E.W / 2 + lerp(-100, 900, ease.in(k)), GY + 10, 0.9, t); } });
function import_carriage(g, x, y, s, t, o) { CARR(g, x, y, s, t, o); }
import { carriage as CARR } from '../lib/kit.js';
// s025 — every colour began with the first one
auto('s025', { set: 'square', setOpt: { time: 'dawn', statue: false }, cam: { z: [1.05, 1.15], y: [0, -40] },
  world: (g, t, info, { GY }) => { const x = E.W / 2, y = GY - 10; const k = ease.out(prog(t, 0.3, 2.2)); g.save(); g.globalCompositeOperation = 'lighter'; [EYE.red, EYE.green, EYE.gold, EYE.purple].forEach((c, i) => { const a = -Math.PI / 2 + (i - 1.5) * 0.5; g.strokeStyle = alpha(c, 0.4 * k); g.lineWidth = 40; g.beginPath(); g.moveTo(x + 90, y - 520); g.lineTo(x + 90 + Math.cos(a) * 1400 * k, y - 520 + Math.sin(a) * 1400 * k); g.stroke(); }); glow(g, x + 90, y - 520, 300, '#ffffff', 0.3 * k); g.restore(); statue(g, x, y, 1.4); } });
// s026 — nobody knows what his was
auto('s026', { set: 'square', setOpt: { time: 'dawn', statue: false }, cam: { z: [1.3, 1.34], x: [80, 60] }, cast: [{ c: 'ARLO', x: -420, f: 1, pose: 'think', look: [1, -1], e: 'thinking' }],
  world: (g, t, info, { GY }) => { statue(g, E.W / 2 + 360, GY - 10, 1.3); const a = ease.outBack(prog(t, 0.3, 0.7)); text(g, '?', E.W / 2 + 360, GY - 900, { size: 130 * a, color: '#e8ecff', glow: 30, glowColor: 'rgba(160,200,255,.7)' }); } });
// s027 — the statue wears a stone cloth like mine
auto('s027', { draw(g, t, info) {
  square(g, t, { z: 1.3, x: 0, y: -200 }, { time: 'dawn', statue: false }); blurLayer(g, 10, () => {}); veil(g, '#120a14', 0.4);
  const k = ease.inOut(t / info.dur); g.save(); g.translate(E.W * 0.36, E.H * 1.45); const s = 2.2 + 0.15 * k; statue(g, 0, 0, s); g.restore();
  bigFace(g, E.W * 0.74, E.H * 0.56, V(230, 220), { outfit: OUTFIT.ARLO, expr: 'awe', rimColor: '#ffc68a', rimSide: -1, look: [-1, -0.3], tilt: -0.04 });
  const a = ease.out(prog(t, 0.8, 1.4)); g.save(); g.globalAlpha = a; g.setLineDash([12, 10]); g.strokeStyle = alpha('#e8dcc4', 0.7); g.lineWidth = 3; g.beginPath(); g.moveTo(E.W * 0.36 + 120, E.H * 1.45 - 466 * 2.3); g.quadraticCurveTo(E.W * 0.55, E.H * 0.2, E.W * 0.68, E.H * 0.48); g.stroke(); g.setLineDash([]); text(g, 'SAME CLOTH', E.W * 0.55, E.H * 0.18, { size: 40, color: '#e8dcc4', font: FONTS.ui, weight: 900, spacing: 6 }); g.restore();
}, bubbles: false });

// ---------- the first Hush: the rain ----------
const RAIN = { set: 'street' };
auto('s028', { ...RAIN, cam: { z: [1.0, 1.12], x: [0, 60], shake: ['wall', 10] }, s: 1.5, cast: [{ c: 'ARLO', x: -60, f: 1, walk: [-700, -40, 0, 'rain'], pose: [[0, 'stand'], ['wall', 'handsOnHead']], e: [[0, 'neutral'], ['wall', 'shocked']] }],
  world: (g, t, info, { GY }) => { const wt = tk('wall', info), k = prog(t, wt - 1.6, wt + 0.4); cart(g, E.W / 2 + lerp(1500, 260, k), GY + 30, 1.0, t, { f: -1 });
    if (t > wt - 0.4) { const p = ease.out(prog(t, wt - 0.4, wt + 0.4)); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 90; i++) { const u = i / 90, a = Math.PI * (0.55 + u * 0.8); const R = 160 + p * 520 * (0.7 + (i % 7) / 14); const x = E.W / 2 + 180 + Math.cos(a) * R, y = GY - 40 - Math.sin(a) * R * 0.9; circle(g, x, y, 6 + (i % 5) * 3, alpha('#bcd0ff', 0.6)); } g.restore(); } } });
// s029 — the water just hung there
const wave = (cx, GY) => (u) => { const a = Math.PI * (0.55 + u * 0.8), R = 560 + Math.sin(u * 13) * 60; return [cx + Math.cos(a) * R, GY - 40 - Math.sin(a) * R * 0.95]; };
auto('s029', { ...RAIN, setOpt: { frozen: true }, grade: 'green', cam: { z: [1.05, 1.12] }, s: 1.5, cast: [{ c: 'ARLO', x: 120, f: 1, pose: 'handsOnHead', e: 'shocked', still: true }],
  world: (g, t, info, { GY }) => { cart(g, E.W / 2 + 900, GY + 30, 1.0, 0, { f: -1, still: true }); beadArc(g, wave(E.W / 2 + 300, GY), 260, 5, 22, 3, '#d8f0ff'); },
  over: (g, t) => { hushIn(g, t); } });
// s030 — insert: a curved wall of green glass beads
auto('s030', { draw(g, t, info) {
  street(g, t, { z: 1.6, x: 200, y: -120 }, { frozen: true }); blurLayer(g, 6, () => {});
  const k = t / info.dur, z = 1 + 0.1 * k; g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  const r = rng(11); for (let i = 0; i < 140; i++) { const u = r(), x = lerp(-100, E.W + 100, u), y = E.H * 0.55 - Math.sin(u * Math.PI) * E.H * 0.38 + (r() - 0.5) * 160; bead(g, x, y, 10 + r() ** 2 * 50, '#d8f0ff'); }
  // his reflection inside the biggest bead
  bead(g, E.W * 0.52, E.H * 0.42, 150, '#d8f0ff'); g.save(); g.beginPath(); g.arc(E.W * 0.52, E.H * 0.42, 140, 0, 7); g.clip(); bigFace(g, E.W * 0.52, E.H * 0.47, 90, { outfit: OUTFIT.ARLO, expr: 'awe', rimColor: '#bfffd8' }); g.restore(); bead(g, E.W * 0.52, E.H * 0.42, 150, '#d8f0ff');
  g.restore(); grade(g, 'green', t, 1);
}, bubbles: false });
// s031 — one step, one second
auto('s031', { ...RAIN, setOpt: { frozen: true }, grade: 'green', cam: { z: [1.15, 1.2] }, s: 1.6, cast: [{ c: 'ARLO', x: 0, f: 1, walk: [0, 200, 0.3, 1.2], pose: [[0, 'stand'], [1.2, 'relaxed']], e: 'awe', still: true }],
  world: (g, t, info, { GY }) => { beadArc(g, wave(E.W / 2 + 120, GY), 220, 5, 20, 3, '#d8f0ff'); seg(g, [[E.W / 2 - 40, GY + 40], [E.W / 2 + 200, GY + 40]], 3, alpha(HUSH, 0.5 * ease.out(prog(t, 0.4, 1.2)))); },
  over: (g, t, info) => { hushHud(g, t, '1 STEP · 1 SECOND', 0.2); hushOut(g, t, info.dur - 0.4); } });
// s032 — not a sound
auto('s032', { set: 'street', setOpt: { frozen: true }, grade: 'green', face: { c: 'ARLO', e: 'awe', x: -260, y: -60, r: V(280, 300), push: 0.06 } });
// s033 — title: the Hush
auto('s033', { draw(g, t, info) { card(g, t, info, { sky: ['#020604', '#04140c', '#0a2418'], glowC: '#0e5a34', lines: [{ str: "I'D CALL IT", size: V(54, 50), y: E.H * 0.38, at: 0 }, { str: 'THE HUSH', size: V(170, 140), y: E.H * 0.54, at: 0.25, color: HUSH, spacing: 24 }] }); motes(g, 6, 40); }, bubbles: false });
// s034 — a little red-eyed boy saw and ran
auto('s034', { ...RAIN, cam: { z: [1.15, 1.2], x: [0, -60] }, s: 1.7, cast: [{ c: 'ARLO', x: -420, f: 1, pose: 'stand', e: 'worried', look: [1, 0] }, { c: 'DAXKID', x: 340, f: -1, pose: 'stand', e: 'shocked', walk: [340, 1300, 1.0, 2.7], run: true }],
  fx: [['exclaim', 'DAXKID', { from: 0.2 }]] });
// s035 — one drop home in a jar
auto('s035', { draw(g, t, info) {
  bedroom(g, t, { z: 1.8, x: 700, y: -260 }, { jar: false, lamp: 1 });
  const k = ease.inOut(prog(t, 0, 1.4)); const x = E.W / 2 - 60, y = E.H * 0.78 + (1 - k) * 220;
  g.fillStyle = '#2a1a14'; g.fillRect(-100, E.H * 0.78, E.W + 200, 40);
  jar(g, x, y, 2.0, t, { drop: 0 });
  // two hands placing it
  seg(g, [[x - 420, E.H + 60], [x - 150, y - 160]], 60, S().ink); seg(g, [[x + 420, E.H + 60], [x + 150, y - 160]], 60, S().ink);
  grade(g, null);
}, bubbles: false });
// s036 — it didn't fall. not until Reading Day
auto('s036', { draw(g, t, info) {
  bedroom(g, t, { z: 1.8, x: 700, y: -260 }, { jar: false });
  g.fillStyle = '#2a1a14'; g.fillRect(-100, E.H * 0.78, E.W + 200, 40); jar(g, E.W / 2 - 60, E.H * 0.78, 2.0, t, { drop: 0 });
  // day ticks crossing
  for (let i = 0; i < 6; i++) { const at = 0.2 + i * 0.35, a = ease.out(prog(t, at, at + 0.2)); text(g, 'DAY ' + (i + 1), E.W / 2 + 380, E.H * 0.2 + i * 90, { size: 46, color: i === 5 ? EYE.gold : alpha(S().ui.cream, 0.8), alpha: a, font: FONTS.ui, weight: 900, spacing: 4 }); }
  const fa = ease.out(prog(t, 2.2, 2.6)); text(g, 'STILL HANGING', E.W / 2 - 60, E.H * 0.18, { size: 44, color: HUSH, alpha: fa, font: FONTS.ui, weight: 900, spacing: 6, glow: 16, glowColor: alpha(HUSH, 0.6) });
}, bubbles: false });

// ---------- the knot ----------
const HOME = { set: 'home' };
auto('s037', { ...HOME, cam: { z: [1.35, 1.42] }, cast: [{ c: 'ARLO', x: 40, y: 30, f: 1, pose: 'sit', e: 'neutral' }, { c: 'MOM', x: -150, f: 1, pose: { ...POSES.reach, eF: [40, -190], hF: [90, -196], eB: [30, -186], hB: [80, -206] }, e: 'smile' }],
  over: (g, t, info, { heads }) => { const h = heads.ARLO; if (!h) return; const n = Math.min(3, Math.floor(prog(t, 0.4, 2.6) * 4)); const a = ease.out(prog(t, 0.3, 0.6)); g.save(); g.globalAlpha = a; text(g, ['', 'LOOP 1', 'LOOP 2', 'LOOP 3'][n] + (t > 2.7 ? '  · TUCK' : ''), h[0] - 330, h[1] - 160, { size: 34, color: '#e8dcc4', font: FONTS.ui, weight: 900, spacing: 4 }); g.restore(); } });
auto('s038', { ...HOME, face: { c: 'MOM', e: 'smile', x: 240, y: -60, r: V(280, 300), push: 0.05 },
  over: (g, t, info, { cx, cy, r }) => { const a = ease.out(prog(t, 0.4, 0.8)); g.save(); g.globalAlpha = a; text(g, 'EYES CLOSED', cx - r * 1.9, cy - r * 0.2, { size: 36, color: '#e8dcc4', font: FONTS.ui, weight: 900, spacing: 6 }); seg(g, [[cx - r * 1.4, cy - r * 0.2], [cx - r * 0.55, cy - r * 0.12]], 3, alpha('#e8dcc4', 0.7)); g.restore(); } });
auto('s039', { ...HOME, cam: { z: [1.4, 1.45], x: [-80, -80] }, cast: [{ c: 'ARLO', x: -160, f: 1, pose: 'sad', e: 'sad' }],
  over: (g, t, info, { heads }) => { const h = heads.ARLO; if (!h) return; const a = ease.outBack(prog(t, 0.3, 0.7)); if (a <= 0) return; const x = h[0] + 340, y = h[1] - 220; g.save(); g.translate(x, y); g.scale(a, a); for (const [dx, dy, r] of [[-90, 0, 90], [0, -40, 110], [100, 0, 90], [0, 50, 100]]) circle(g, dx, dy, r, alpha('#f2ece0', 0.92)); circle(g, -170, 150, 18, alpha('#f2ece0', 0.92)); circle(g, -210, 200, 10, alpha('#f2ece0', 0.92));
    for (const ex of [-45, 45]) { circle(g, ex, 0, 28, '#1a0a0a'); circle(g, ex, 0, 12, '#c83a2a'); } seg(g, [[-60, 60], [-20, 50], [20, 70], [60, 55]], 6, '#1a0a0a'); g.restore(); } });

// ---------- FLASH: the first tying (age five) ----------
const FL = { set: 'flash', grade: 'ink' };
auto('s040', { ...FL, setOpt: {}, cam: { z: [1.3, 1.38] }, cast: [{ c: 'ARLO_KID', x: 80, f: -1, pose: 'stand', e: 'scared', outfit: OUTFIT.ARLO_KID }, { c: 'MOM', x: 300, f: -1, pose: 'kneel', e: 'cry', outfit: { ...OUTFIT.MOM, blind: false } }],
  world: (g, t, info, { list }) => { const n = list[0]; if (!n) return; const hx = n.o.x, hy = n.o.y - 200 * n.o.s * 0.72 - 20; const k = ease.out(prog(t, 0.6, 1.8)); g.fillStyle = '#e8dcc4'; rr(g, hx - 40 - 60 * (1 - k), hy - 10, 80 * k + 1, 20, 6); g.fill(); } });
auto('s041', { ...FL, cam: { z: [1.45, 1.5], x: [-40, -40] }, cast: [{ c: 'ARLO_KID', x: -120, f: 1, pose: 'stand', e: 'sad', outfit: { ...OUTFIT.ARLO_KID, face: 'cloth' } }, { c: 'MOM', x: 140, f: -1, pose: 'kneel', e: 'cry', outfit: { ...OUTFIT.MOM, blind: false } }] });

// ---------- every night since ----------
const BED = { set: 'bedroom' };
auto('s042', { ...BED, cam: { z: [1.05, 1.12] }, cast: [{ c: 'ARLO', x: 260, y: -70, f: 1, pose: 'sitBack', e: 'neutral' }, { c: 'MOM', x: -260, f: 1, pose: 'stand', e: 'smile' }] });
auto('s043', { ...BED, cam: { z: [1.4, 1.45], x: [-120, -120] }, cast: [{ c: 'MOM', x: -160, f: 1, pose: 'talk', e: 'smile' }, { c: 'ARLO', x: 420, y: -70, f: -1, pose: 'sitBack', e: 'neutral', d: 1 }] });
auto('s044', { ...BED, face: { c: 'ARLO', e: [[0, 'neutral'], ['lied', 'nervous'], ['Nothing', 'smile']], x: 260, y: -60, r: V(280, 300), push: 0.06 }, fx: [['sweat', 'ARLO']],
  over: (g, t, info, { cx, cy, r }) => { const at = tk('lied', info), a = ease.out(prog(t, at, at + 0.4)) * clamp((tk('Nothing', info) - t) / 0.3 + 1); if (a <= 0) return; text(g, 'THE FIRST LIE', cx - r * 2.0, cy - r * 0.9, { size: 46, color: '#ff8a6a', alpha: a, font: FONTS.ui, weight: 900, spacing: 6, glow: 16, glowColor: 'rgba(255,120,90,.5)' }); } });
void walkPose; void layer; void circle; void poly; void glow; void shade; void knot; void P;
