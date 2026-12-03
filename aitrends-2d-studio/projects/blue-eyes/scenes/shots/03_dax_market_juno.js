// shots/03_dax_market_juno.js — s045–s080: Dax in the alley, the thread counter, the market crates, Juno, the carriage, training, the scorch.
import { E, V, registerShot, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, S, rng, shake } from '/engine/core.js';
import { drawFigure, POSES, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { auto, P, tk, OUTFIT } from '../lib/director.js';
import { alley, market, square, voidSet, grade, EYE, eyePair, crate } from '../sets/town.js';
import { hushHud, fireSpear } from './01_coldopen.js';
import { hushIn, hushOut, bead, motes, card, threadCard, threadStrip, carriage, HUSH } from '../lib/kit.js';

// day title over a blurred set
export function dayTitle(setFn, setOpt, str, sub) {
  return { draw(g, t, info) { setFn(g, t, { z: 1.1 + 0.04 * t, x: 0 }, setOpt || {}); blurLayer(g, 8, () => {}); veil(g, '#06040a', 0.45);
    const a = ease.out(prog(t, 0, 0.3)) * clamp((info.dur - t) / 0.25 + 0.15); text(g, str, E.W / 2, E.H * 0.48, { size: V(140, 120), color: S().ui.cream, alpha: a, spacing: 18, glow: 26, glowColor: 'rgba(255,190,120,.5)' });
    if (sub) text(g, sub, E.W / 2, E.H * 0.62, { size: V(40, 40), color: S().ui.gold, alpha: a, font: FONTS.ui, weight: 900, spacing: 8 }); }, bubbles: false };
}
const AL = { set: 'alley' };
const ALS = { set: 'alley', setOpt: { still: true }, grade: 'green' };
// fist with embers / flame
function fireFist(g, x, y, s, t, o = {}) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 120 * s, '#ff6a2a', o.a ?? 0.7); const r = rng(5); for (let i = 0; i < 18; i++) { const ph = o.frozen ? r() : (t * 1.6 + r()) % 1; const fx = x + (r() - 0.5) * 50 * s, fy = y - ph * 120 * s; poly(g, [[fx - 8 * s, fy + 10 * s], [fx, fy - 24 * s * (1 - ph)], [fx + 8 * s, fy + 10 * s]], alpha(i % 2 ? '#ffb040' : '#ff5a2a', 0.8 * (1 - ph * 0.6))); } g.restore(); }

// ---------- DAY TWO: the alley ----------
auto('s045', dayTitle(alley, {}, 'DAY TWO', '5 DAYS TO READING DAY'));
auto('s046', { ...AL, cam: { z: [1.2, 1.25] }, cast: [{ c: 'DAXKID', x: -260, f: 1, pose: [[0, 'talk'], ['big', 'point']], e: 'surprised' }, { c: 'DAX', x: 240, f: -1, pose: [[0, 'crossArms'], ['Dax', 'hip']], e: [[0, 'neutral'], ['Dax', 'smirk']] }],
  name: ['DAX', 'RED EYES · 15', EYE.red] });
auto('s047', { ...AL, face: { c: 'DAX', e: 'angry', x: 200, y: -60, r: V(280, 300), push: 0.06 },
  over: (g, t, info, { cx, cy, r }) => { fireFist(g, cx - r * 1.5, cy + r * 0.65, 1.6, t); seg(g, [[cx - r * 1.5, cy + r * 1.4], [cx - r * 1.5, cy + r * 0.75]], 60, S().ink); circle(g, cx - r * 1.5, cy + r * 0.7, 46, S().ink); } });
auto('s048', { ...AL, cam: { z: [1.0, 1.08], x: [0, -80] }, cast: [{ c: 'ARLO', x: -560, f: 1, pose: [[0, 'stand'], [1.0, 'ready']], e: 'worried' }, { c: 'DAX', x: 400, f: -1, walk: [700, 0, 0, 1.6], pose: 'crossArms', e: 'smirk' }] });
auto('s049', { ...AL, cam: { z: [1.15, 1.2] }, cast: [{ c: 'DAX', x: 300, f: -1, pose: [[0, 'point'], ['Show', 'reach']], e: 'angry' }], fg: [{ c: 'ARLO', x: -620, f: 1, s: 3.6, y: 520 }] });
auto('s050', { ...ALS, cam: { z: [1.3, 1.36] }, cast: [{ c: 'ARLO', x: -140, f: 1, pose: 'stand', e: 'determined', still: true }, { c: 'DAX', x: 210, f: -1, pose: { ...POSES.reach, eF: [40, -180], hF: [104, -196] }, e: 'angry', still: true }],
  over: (g, t, info, { heads }) => { hushIn(g, t); const h = heads.ARLO; if (h) { const a = ease.out(prog(t, 0.7, 1.1)); g.save(); g.globalAlpha = a; g.strokeStyle = alpha(HUSH, 0.9); g.lineWidth = 3; rr(g, h[0] + h[2] * 0.4, h[1] - h[2] * 0.6, 70, h[2] * 1.2, 8); g.stroke(); text(g, 'A HAIR', h[0] + h[2] * 0.4 + 35, h[1] - h[2] * 1.0, { size: 30, color: HUSH, font: FONTS.ui, weight: 900, spacing: 4 }); g.restore(); } motes(g, 8, 40); } });
auto('s051', { ...ALS, cam: { z: [1.15, 1.18] }, cast: [{ c: 'ARLO', x: -140, f: -1, walk: [-140, -560, 0.2, 1.6], pose: 'relaxed', e: 'determined', still: true }, { c: 'DAX', x: 210, f: -1, pose: { ...POSES.reach, eF: [40, -180], hF: [104, -196] }, e: 'angry', still: true }],
  over: (g, t, info) => { hushHud(g, t, '2 STEPS · 2 SECONDS', 0.15); hushOut(g, t, info.dur - 0.35); } });
auto('s052', { ...AL, face: { c: 'ARLO', e: 'determined', x: -240, y: -60, r: V(280, 300), push: 0.07 } });
auto('s053', { draw(g, t, info) { alley(g, t, { z: 1.5, x: 0 }); blurLayer(g, 10, () => {}); veil(g, '#08060a', 0.55); const z = 1.4 + 0.08 * t; g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); threadStrip(g, t, { x: 0, y: -60, n: 12, left: 10, from: 12, snapAt: 0.2, w: 1100 }); g.restore(); }, bubbles: false });
auto('s054', { draw(g, t, info) { threadCard(g, t, info, { left: 11, from: 12, snapAt: -1, label: 'ONE THREAD PER HUSH', big: '−1', color: HUSH }); }, bubbles: false });
auto('s055', { draw(g, t, info) { threadCard(g, t, info, { left: 10, from: 10, snapAt: 0, label: 'THREADS LEFT', sub: '5 DAYS TO GO' }); }, bubbles: false });
auto('s056', { draw(g, t, info) { const z = t > 0.9; threadCard(g, t, info, { left: 0, from: 10, snapAt: 0.1, label: 'THREADS LEFT', big: z ? '0 = ?' : null, color: z ? '#ff8a6a' : HUSH }); }, bubbles: false });

// ---------- DAY THREE: the market ----------
const MK = { set: 'market' };
auto('s057', dayTitle(market, {}, 'DAY THREE', '4 DAYS TO READING DAY'));
auto('s058', { ...MK, cam: { z: [1.15, 1.2] }, cast: [{ c: 'MOM', x: -40, f: 1, pose: [[0, 'holdFront'], [1.4, 'hold']], e: 'smile' }, { c: 'X', x: 330, f: -1, pose: 'reach', outfit: OUTFIT.T_PURPLE, e: 'happy' }, { c: 'ARLO', x: -400, f: 1, pose: 'crossArms', e: 'smirk' }],
  over: (g, t, info, { heads }) => { const h = heads['#1']; if (!h) return; const a = ease.outBack(prog(t, 0.8, 1.2)); g.save(); g.translate(h[0] + 10, h[1] - 140); g.scale(a, a); rr(g, -110, -40, 220, 80, 16); g.fillStyle = 'rgba(14,10,24,.85)'; g.fill(); text(g, '3 COPPER', 0, -6, { size: 32, color: '#c8a060', font: FONTS.ui, weight: 900 }); seg(g, [[-90, -6], [90, -6]], 5, '#ff6a5a'); text(g, '1', 0, 54, { size: 0, color: '#fff' }); g.restore(); const b = ease.outBack(prog(t, 1.4, 1.8)); g.save(); g.translate(h[0] + 10, h[1] - 60); g.scale(b, b); text(g, '1 COPPER', 0, 0, { size: 36, color: EYE.green, font: FONTS.ui, weight: 900, glow: 12, glowColor: alpha(EYE.green, 0.5) }); g.restore(); } });
auto('s059', { ...MK, cam: { z: [1.35, 1.4], x: [-80, -60] }, cast: [{ c: 'MOM', x: -140, f: 1, pose: [[0, 'talk'], ['herself', 'heart']], e: 'smile' }, { c: 'ARLO', x: 320, f: -1, pose: 'relaxed', e: 'smile' }], fx: [['shimmer', 'MOM', { from: 'herself' }]] });
// floating crates
const CR = (t, GY, fall = 0, at = 0) => { const r = rng(12); return Array.from({ length: 6 }, (_, i) => { const x = E.W / 2 + 120 + (i % 3) * 150 - 150, y = GY - 620 - Math.floor(i / 3) * 140 + Math.sin(t * 2 + i) * 8 * (1 - fall); return [x + (r() - 0.5) * 30, y + fall * 500 + (r() - 0.5) * 20, (r() - 0.5) * 0.3 + fall * (r() - 0.5) * 1.2]; }); };
const drawCrates = (g, list, glowA = 0.4) => { g.save(); g.globalCompositeOperation = 'lighter'; list.forEach(([x, y]) => glow(g, x, y, 160, EYE.purple, glowA * 0.4)); g.restore(); list.forEach(([x, y, r]) => crate(g, x, y, 0.9, r)); };
auto('s060', { ...MK, cam: { z: [1.0, 1.05], y: [-60, -20] }, s: 1.6, cast: [{ c: 'MOVER', x: -380, f: 1, pose: 'pointUp', e: 'happy' }, { c: 'KID', x: 260, f: 1, pose: 'phone', e: 'smile', outfit: { ...OUTFIT.KID, head: 'ponytail' } }],
  world: (g, t, info, { GY }) => { const k = t / info.dur; drawCrates(g, CR(t, GY).map(([x, y, r]) => [x - lerp(600, 40, k), y, r])); } });
auto('s061', { ...MK, face: { c: 'MOVER', e: [[0, 'neutral'], [0.4, 'surprised'], ['sneezed', 'cry']], x: -200, y: -60, r: V(280, 300), push: 0.06 }, cam: { shake: ['sneezed', 22] },
  over: (g, t, info, { cx, cy, r }) => { const at = tk('sneezed', info), a = ease.outBack(prog(t, at, at + 0.25)); if (a <= 0) return; g.save(); g.translate(cx + r * 1.5, cy - r * 0.6); g.scale(a, a); g.rotate(-0.12); text(g, 'ACHOO!', 0, 0, { size: 120, color: S().ui.gold, glow: 20, glowColor: 'rgba(255,190,60,.7)' }); g.restore(); } });
auto('s062', { ...MK, cam: { z: [1.05, 1.12], y: [-40, 0], shake: [0.3, 6] }, s: 1.6, cast: [{ c: 'KID', x: 260, f: 1, pose: 'phone', e: 'smile', outfit: { ...OUTFIT.KID, head: 'ponytail' } }, { c: 'ARLO', x: -620, f: 1, pose: [[0, 'stand'], [1.6, 'reach']], e: [[0, 'neutral'], [1.4, 'shocked']] }, { c: 'MOM', x: -900, f: 1, pose: 'handsOnHead', e: 'scared' }],
  world: (g, t, info, { GY }) => { const f = ease.in(prog(t, 0.2, info.dur + 0.6)) * 0.75; drawCrates(g, CR(t, GY, f).map(([x, y, r]) => [x + 100, y, r]), 0.4 * (1 - f)); } });
// hush in the market (frozen crates over the girl)
const MKH = { set: 'market', setOpt: { still: true }, grade: 'green' };
const frozenCrates = (g, GY, dx = 100, f = 0.55) => { drawCrates(g, CR(0, GY, f).map(([x, y, r]) => [x + dx, y, r]), 0); const r = rng(3); for (let i = 0; i < 30; i++) bead(g, E.W / 2 + dx + (r() - 0.5) * 500, GY - 300 + (r() - 0.5) * 400, 4 + r() * 8, '#d8f0ff'); };
auto('s063', { ...MKH, cam: { z: [1.1, 1.13] }, s: 1.6, cast: [{ c: 'KID', x: 260, f: 1, pose: 'phone', e: 'smile', outfit: { ...OUTFIT.KID, head: 'ponytail' }, still: true }, { c: 'ARLO', x: -620, f: 1, pose: 'reach', e: 'determined', still: true }],
  world: (g, t, info, { GY }) => frozenCrates(g, GY), over: (g, t) => { hushIn(g, t, { x: E.W / 2 - 620 }); } });
auto('s064', { ...MKH, cam: { z: [1.1, 1.14] }, s: 1.6, cast: [{ c: 'KID', x: 260, f: 1, pose: 'phone', e: 'smile', outfit: { ...OUTFIT.KID, head: 'ponytail' }, still: true }, { c: 'ARLO', x: -620, f: 1, walk: [-620, 80, 0, 1.8], run: true, e: 'determined', still: true }],
  world: (g, t, info, { GY }) => frozenCrates(g, GY), over: (g, t) => hushHud(g, t, '4 STEPS · 3 SECONDS', 0.15) });
auto('s065', { draw(g, t, info) { // low angle: the crates as a roof
  const cam = { z: 1.25 + 0.04 * t, x: 0, y: 260 }; const { GY } = market(g, 0, cam, { still: true }); g.save(); g.translate(0, 260); frozenCrates(g, GY - 120, 0, 0.6); g.restore();
  drawFigure(g, { x: E.W / 2 + 40, y: E.H * 0.98, s: 2.8, facing: 1, outfit: { ...OUTFIT.KID, head: 'ponytail' }, pose: POSES.phone, expr: 'smile', rim: { color: '#bfffd8', dir: [0.5, -0.6], w: 5 } });
  grade(g, 'green', t, 1); motes(g, 9, 40);
}, bubbles: false });
auto('s066', { ...MKH, cam: { z: [1.15, 1.2], x: [0, -100] }, s: 1.7, cast: [{ c: 'ARLO', x: 60, f: -1, walk: [60, -420, 0.6, 2.4], pose: 'reach', e: 'determined', still: true }, { c: 'KID', x: 220, f: -1, walk: [220, -280, 0.6, 2.4], pose: [[0, 'phone'], [0.5, 'reach']], e: [[0, 'smile'], [0.5, 'surprised']], outfit: { ...OUTFIT.KID, head: 'ponytail' }, still: true }],
  world: (g, t, info, { GY }) => frozenCrates(g, GY, 120),
  over: (g, t, info, { heads }) => { const a = ease.out(prog(t, 0.3, 0.6)); text(g, 'SHE MOVES', E.W / 2 + 200, E.H * 0.2, { size: 44, color: HUSH, alpha: a, font: FONTS.ui, weight: 900, spacing: 8, glow: 16, glowColor: alpha(HUSH, 0.6) }); void heads; } });
auto('s067', { draw(g, t, info) { card(g, t, info, { sky: ['#020604', '#04140c', '#0a2418'], glowC: '#0e5a34', lines: [{ str: 'RULE OF THE HUSH', size: V(44, 44), y: E.H * 0.22, at: 0, font: FONTS.ui, spacing: 10 }, { str: 'HOLD MY HAND', size: V(110, 96), y: E.H * 0.72, at: 0.4, color: HUSH }, { str: '= MOVE IN MY HUSH', size: V(60, 56), y: E.H * 0.85, at: 0.9 }],
  under: (g, t) => { const k = ease.out(prog(t, 0.1, 0.8)); const cx = E.W / 2, cy = E.H * 0.47; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, 260, HUSH, 0.4 * k); g.restore();
    seg(g, [[cx - 520, cy + 40], [cx - 60 * k - 40, cy]], 50, '#e8f0ea'); seg(g, [[cx + 520, cy + 40], [cx + 60 * k + 40, cy]], 50, '#e8f0ea'); circle(g, cx - 40 - 60 * (1 - k) * 4, cy, 44, '#e8f0ea'); circle(g, cx + 40 + 60 * (1 - k) * 4, cy, 44, '#e8f0ea'); } }); }, bubbles: false });
auto('s068', { ...MK, cam: { z: [1.05, 1.08], shake: [0.25, 26] }, s: 1.6, cast: [{ c: 'ARLO', x: -480, f: 1, pose: 'crouch', e: 'shocked' }, { c: 'KID', x: -320, f: -1, pose: 'stand', e: 'scared', outfit: { ...OUTFIT.KID, head: 'ponytail' } }],
  world: (g, t, info, { GY }) => { const f = ease.in(prog(t, 0, 0.25)); const r = rng(6); for (let i = 0; i < 6; i++) { const x = E.W / 2 + 160 + (i % 3) * 160 - 150 + (r() - 0.5) * 60, y = lerp(GY - 500, GY - 60 - Math.floor(i / 3) * 110, f); crate(g, x, y, 0.9, (r() - 0.5) * 0.6 * f); }
    if (t > 0.25) { const k = prog(t, 0.25, 1.4); const r2 = rng(8); for (let i = 0; i < 40; i++) { const a = r2() * Math.PI, d = k * (200 + r2() * 300); circle(g, E.W / 2 + 160 + Math.cos(a) * d, GY - 40 - Math.sin(a) * d * 0.6 + k * k * 120, 4 + r2() * 6, alpha('#c8a070', 1 - k)); } FX.fog(g, GY - 200, 260, '#d8c0a0', 0.35 * (1 - k)); } } });
auto('s069', { ...MK, cam: { z: [1.0, 1.15], x: [0, -260] }, s: 1.45, cast: [{ c: 'ARLO', x: -520, f: 1, pose: 'stand', e: 'nervous' }, { c: 'X', x: -120, f: -1, pose: 'stand', outfit: OUTFIT.BAKER, e: 'surprised' }, { c: 'X', x: 120, f: -1, pose: 'point', outfit: OUTFIT.T_GOLD, e: 'shocked' }, { c: 'X', x: 360, f: -1, pose: 'stand', outfit: OUTFIT.HEALER, e: 'surprised' }, { c: 'X', x: 600, f: -1, pose: P.hip, outfit: OUTFIT.MOVER, e: 'shocked' }, { c: 'X', x: 860, f: -1, pose: 'stand', outfit: OUTFIT.T_RED, e: 'surprised' }],
  fx: [['sweat', 'ARLO']] });
// ---------- Juno ----------
auto('s070', { ...MK, cam: { z: [1.2, 1.28], x: [0, -60] }, cast: [{ c: 'JUNO', x: 100, f: -1, walk: [100, -120, 0.2, 1.8], pose: 'reach', e: 'determined' }, { c: 'ARLO', x: -320, f: 1, walk: [-320, -520, 0.4, 1.8], e: 'surprised' }], name: ['JUNO', 'GOLD EYES · SEES A BREATH AHEAD', EYE.gold] });
auto('s071', { ...MK, face: { c: 'JUNO', e: [[0, 'determined'], ['changed', 'awe']], x: 240, y: -60, r: V(280, 300), push: 0.06 },
  under: (g, t, info, { cx, cy, r }) => { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy - r * 0.2, r * 2.4, EYE.gold, 0.12 + 0.05 * Math.sin(t * 5)); g.restore(); } });
// the next move is blank: three vision panels, the last empty
auto('s072', { draw(g, t, info) { market(g, t, { z: 1.4, x: 0 }); blurLayer(g, 12, () => {}); veil(g, '#0a0806', 0.6);
  const frames = 3; for (let i = 0; i < frames; i++) { const at = i * 0.3, a = ease.outBack(prog(t, at, at + 0.3)); if (a <= 0) continue; const x = E.W / 2 + (i - 1) * V(560, 330), y = E.H * 0.46; g.save(); g.translate(x, y); g.scale(a, a); g.rotate((i - 1) * 0.04);
    rr(g, -230, -160, 460, 320, 12); g.fillStyle = i < 2 ? '#2a2418' : '#f2ead8'; g.fill(); g.strokeStyle = EYE.gold; g.lineWidth = 5; g.stroke();
    if (i < 2) { drawFigure(g, { x: -20 + i * 30, y: 130, s: 0.95, facing: 1, outfit: OUTFIT.ARLO, pose: i ? POSES.run || POSES.reach : POSES.stand, expr: 'neutral', rim: { color: EYE.gold, dir: [0.6, -0.6], w: 3 } }); text(g, i ? 'NEXT' : 'NOW', -180, -120, { size: 28, color: EYE.gold, font: FONTS.ui, weight: 900, align: 'left' }); }
    else { text(g, '?', 0, 0, { size: 140, color: alpha('#8a7a5a', 0.4 + 0.3 * Math.sin(t * 6)) }); text(g, 'BLANK', -180, -120, { size: 28, color: '#8a6a2a', font: FONTS.ui, weight: 900, align: 'left' }); }
    g.restore(); }
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W / 2, E.H * 0.46, E.W * 0.5, EYE.gold, 0.12); g.restore();
}, anchors: { JUNO: { at: [E.W * 0.18, E.H * 0.86], side: 1 } } });
auto('s073', { ...MK, face: { c: 'JUNO', e: 'thinking', x: -240, y: -60, r: V(280, 300), push: 0.06 } });

// ---------- the carriage arrives (3D) ----------
registerShot('s074', { kind: '3d',
  init(T) {
    const st = T.stage({ mood: 'dusk', fov: V(40, 56), fog: [14, 60], keyPos: [-6, 8, 6], keyIntensity: 1.6, ambient: 1.1, sky: '#5a4a78' });
    st.add(T.ground(60, 60, '#5a4a4a', T.tiles('#5a4a52', 14, [10, 10])));
    for (let i = -4; i <= 4; i++) { const b = T.building(3.2, 4 + (i * 7 % 3), 3, { color: '#3a3048', win: '#ffb860', lit: 0.5, seed: i + 9 }); b.position.set(i * 3.6, 0, -14); st.add(b); }
    for (const side of [-1, 1]) for (let j = 0; j < 4; j++) { const b = T.building(3, 4.5, 3, { color: '#342a40', win: '#ffb860', lit: 0.5, seed: j * 3 + side + 20 }); b.position.set(side * 11, 0, -10 + j * 4.5); b.rotation.y = -side * Math.PI / 2; st.add(b); }
    // statue
    st.add(T.box(1.6, 1, 1.6, '#6a6a76', 0, 0.5, -6)); st.add(T.cyl(0.35, 0.6, 2.6, '#7a7a86', 0, 2.3, -6)); st.add(T.sphere(0.4, '#7a7a86', 0, 3.9, -6));
    // carriage
    const car = new T.THREE.Group(); const blk = T.mat('#0e0c14', { roughness: 0.4, metalness: 0.4 });
    car.add(T.box(1.6, 1.3, 2.4, blk, 0, 1.45, 0)); car.add(T.box(1.7, 0.1, 2.5, T.mat('#c8a040', { metalness: 0.8, roughness: 0.3 }), 0, 2.15, 0));
    const winM = T.basic('#ffc860'); car.add(T.box(1.62, 0.4, 0.5, winM, 0, 1.7, 0.4)); car.add(T.box(1.62, 0.4, 0.5, winM, 0, 1.7, -0.5));
    const wheels = []; for (const [x, z] of [[-0.85, 0.8], [0.85, 0.8], [-0.85, -0.8], [0.85, -0.8]]) { const w = T.cyl(0.55, 0.55, 0.12, '#0a080c', x, 0.55, z, 18); w.rotation.z = Math.PI / 2; car.add(w); wheels.push(w); }
    const horse = new T.THREE.Group(); horse.add(T.box(0.6, 0.7, 1.6, '#0a080c', 0, 1.4, 0)); horse.add(T.box(0.3, 0.8, 0.4, '#0a080c', 0, 2.0, 0.8)); horse.add(T.box(0.3, 0.3, 0.6, '#0a080c', 0, 2.3, 1.1)); const legs = []; for (const [x, z] of [[-0.2, 0.6], [0.2, 0.6], [-0.2, -0.6], [0.2, -0.6]]) { const l = T.box(0.12, 1.0, 0.12, '#0a080c', x, 0.55, z); horse.add(l); legs.push(l); }
    horse.position.set(0, 0, 2.4); car.add(horse);
    const lamp = new T.THREE.PointLight('#ffc860', 3, 6); lamp.position.set(0, 1.8, 0); car.add(lamp);
    st.add(car);
    for (const x of [-5, 5]) { st.add(T.cyl(0.06, 0.08, 3.4, '#15121c', x, 1.7, -2)); const l = new T.THREE.PointLight('#ffb860', 2, 8); l.position.set(x, 3.4, -2); st.add(l); st.add(T.sphere(0.18, T.basic('#ffd890'), x, 3.4, -2)); }
    return { stage: st, car, wheels, legs };
  },
  draw(s, t, info, T) {
    const k = t / info.dur; s.car.position.set(lerp(-14, 1.5, Math.min(1, k * 1.1)), 0, -3); s.car.rotation.y = Math.PI / 2;
    s.wheels.forEach(w => { w.rotation.x = -t * 4; }); s.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 9 + i * 1.6) * 0.5; });
    T.dolly(s.stage.camera, t, [[0, { pos: [3, 0.6, 6], look: [-4, 1.4, -3] }], [info.dur, { pos: [1.5, 0.5, 4.2], look: [1, 1.5, -3] }]]);
  },
  overlay(g, t) { FX.dust(g, t, { count: 30, color: '#ffd8b0', a: 0.3 }); },
});
auto('s075', { draw(g, t, info) { square(g, t, { z: 1.5, x: 300 }, { time: 'dawn' }); blurLayer(g, 10, () => {}); veil(g, '#06040a', 0.6);
  const z = 1.6 + 0.08 * t; g.save(); g.translate(E.W / 2 + 160, E.H * 1.05); g.scale(z, z); carriage(g, 0, 0, 1, 0, { still: true, eyes: true, window: '#1a1206' }); g.restore();
  const a = ease.out(prog(t, 0.6, 1.0)); text(g, 'THE REGISTRAR', E.W * 0.26, E.H * 0.3, { size: 54, color: EYE.gold, alpha: a, spacing: 10, glow: 18, glowColor: alpha(EYE.gold, 0.5) }); text(g, 'TWO DAYS EARLY', E.W * 0.26, E.H * 0.38, { size: 32, color: S().ui.cream, alpha: a, font: FONTS.ui, weight: 900, spacing: 6 });
}, bubbles: false });

// ---------- DAY FOUR: training ----------
const ALC = { set: 'alley', setOpt: { chalk: true } };
auto('s076', { ...ALC, cam: { z: [1.12, 1.18] }, cast: [{ c: 'JUNO', x: 320, f: -1, pose: [[0, 'explain'], ['Control', 'point']], e: 'determined' }, { c: 'ARLO', x: -300, f: 1, pose: 'ready', e: 'determined' }],
  over: (g, t) => { const a = ease.out(prog(t, 0.1, 0.5)) * clamp((1.6 - t) / 0.3); text(g, 'DAY FOUR', E.W / 2, E.H * 0.16, { size: 70, color: S().ui.cream, alpha: a, spacing: 14 }); } });
auto('s077', { ...ALC, setOpt: { chalk: true, still: true }, grade: 'green', cam: { z: [1.0, 1.04] }, s: 1.5, cast: [{ c: 'ARLO', x: -900, f: 1, walk: [-900, 900, 0.3, 3.2], e: 'determined', still: true }, { c: 'JUNO', x: -500, f: 1, pose: 'point', e: 'determined', still: true }, { c: 'DAX', x: 1500, f: -1, walk: [1300, 700, 3.4, 4.2], e: 'smirk' }],
  over: (g, t, info) => { hushIn(g, t); hushHud(g, t, '8 STEPS · 6 SECONDS', 0.4); hushOut(g, t, 3.3); } });
auto('s078', { ...ALC, cam: { z: [1.2, 1.28], shake: ['lit', 10] }, cast: [{ c: 'DAX', x: 260, f: -1, pose: [[0, 'point'], ['lit', 'throw']], e: 'angry' }, { c: 'ARLO', x: -360, f: 1, pose: 'ready', e: 'worried' }],
  world: (g, t, info, { list }) => { const n = list[0]; if (!n || t < tk('lit', info) - 0.1) return; const p = n.o.pose, s = n.o.s; fireFist(g, n.o.x + p.hF[0] * -1 * s, n.o.y + p.hF[1] * s, 1.3, t); } });
auto('s079', { set: 'alley', setOpt: { still: true }, grade: 'green', face: { c: 'ARLO_BURNT', e: 'determined', x: 260, y: -60, r: V(280, 300), push: 0.05, outfit: { ...OUTFIT.ARLO, burnt: 0.0 } },
  under: (g, t, info, { cx, cy, r }) => { fireFist(g, cx - r * 1.25, cy - r * 0.15, 2.2, t, { frozen: true, a: 0.8 }); seg(g, [[cx - r * 3, cy + r * 0.2], [cx - r * 1.25, cy - r * 0.1]], 90, S().ink); circle(g, cx - r * 1.25, cy - r * 0.12, 66, S().ink); },
  over: (g, t, info, { cx, cy, r }) => { hushIn(g, t); const at = tk('scorched', info), b = ease.out(prog(t, at - 0.2, at + 0.6)); if (b > 0) { g.save(); g.globalCompositeOperation = 'multiply'; const gr = g.createRadialGradient(cx - r * 0.8, cy - r * 0.28, 5, cx - r * 0.8, cy - r * 0.28, r * 0.5 * b); gr.addColorStop(0, 'rgba(40,16,6,.95)'); gr.addColorStop(1, 'rgba(120,60,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 8; i++) circle(g, cx - r * 0.85 + Math.sin(i * 3) * 30, cy - r * 0.3 - (t * 30 + i * 20) % 120, 3, alpha('#ffb050', 0.7)); g.restore(); }
    text(g, 'A FINGER', cx - r * 1.25, cy - r * 1.0, { size: 36, color: HUSH, alpha: ease.out(prog(t, 0.6, 1)), font: FONTS.ui, weight: 900, spacing: 4 }); } });
auto('s080', { draw(g, t, info) { threadCard(g, t, info, { left: 5, from: 10, snapAt: 0.1, label: 'THREADS LEFT', sub: 'SCORCHED', burnt: 1 }); }, bubbles: false });
void layer; void eyePair; void voidSet; void bigFace; void shade; void shake; void fireSpear; void motes;
