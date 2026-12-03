// shots/01_coldopen.js — s001–s014: the hall of eyes, the frozen spear, the title, the town of colours.
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, S, rng, linGrad } from '/engine/core.js';
import { drawFigure, POSES, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { auto, P, tk, OUTFIT } from '../lib/director.js';
import { hall, square, home, voidSet, grade, EYE, eyePair } from '../sets/town.js';

// ---------- shared drawing ----------
// frozen (or flying) fire spear pointing +x, tip at (x, y)
export function fireSpear(g, x, y, len, t, o = {}) {
  const frozen = !!o.frozen, w = o.w || len * 0.11, r = rng(9);
  g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot);
  g.save(); g.globalCompositeOperation = 'lighter';
  glow(g, -len * 0.3, 0, len * 0.7, '#ff7a2a', frozen ? 0.35 : 0.5);
  for (let i = 0; i < 46; i++) {
    const u = r(), px = -u * len, wob = frozen ? 0 : Math.sin(t * 22 + i) * 6, py = (r() - 0.5) * w * (0.4 + u * 1.6) + wob;
    const rad = w * (0.55 - u * 0.3) * (0.6 + r() * 0.6), c = u < 0.25 ? '#fff2c0' : u < 0.6 ? '#ffb040' : '#ff5a2a';
    if (frozen) { g.fillStyle = alpha(c, 0.8); poly(g, [[px, py - rad], [px + rad * 1.4, py], [px, py + rad], [px - rad * 0.8, py]], alpha(c, 0.85)); }
    else { g.fillStyle = alpha(c, 0.6); g.beginPath(); g.ellipse(px, py, rad * 1.6, rad, 0, 0, 7); g.fill(); }
  }
  // the spear head
  poly(g, [[0, 0], [-w * 1.8, -w * 0.55], [-w * 1.8, w * 0.55]], frozen ? alpha('#fff4d0', 0.95) : '#fff4d0');
  g.restore();
  // embers
  for (let i = 0; i < 30; i++) { const u = r(); const px = -u * len * 1.3 - (frozen ? 0 : (t * 300 * r()) % 200), py = (r() - 0.5) * w * 4 - (frozen ? 0 : t * 40 * r()); circle(g, px, py, 2 + r() * 3, alpha('#ffcf7a', 0.7)); }
  g.restore();
}
// HUD stamp for hush stats
export function hushHud(g, t, str, at = 0.2, o = {}) {
  const k = ease.outBack(prog(t, at, at + 0.3)); if (k <= 0) return; const ui = S().ui, c = o.color || '#8fffc0';
  g.save(); g.translate(o.x ?? E.W - V(330, 260), o.y ?? V(230, 300)); g.scale(k, k);
  rr(g, -250, -50, 500, 100, 14); g.fillStyle = 'rgba(6,16,12,.75)'; g.fill(); g.strokeStyle = alpha(c, 0.8); g.lineWidth = 3; g.stroke();
  text(g, str, 0, 2, { size: 42, color: c, font: FONTS.ui, weight: 900, spacing: 3, glow: 14, glowColor: alpha(c, 0.6) }); g.restore(); void ui;
}
// giant eye (almond) with iris colour
function bigEye(g, x, y, w, c, open, flare, t) {
  g.save(); g.translate(x, y);
  g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(0, -w * 0.62 * open, w, 0); g.quadraticCurveTo(0, w * 0.62 * open, -w, 0); g.closePath(); g.save(); g.clip();
  g.fillStyle = '#e8e2d8'; g.fillRect(-w, -w, w * 2, w * 2);
  const ir = w * 0.42; const gr = g.createRadialGradient(0, 0, ir * 0.2, 0, 0, ir); gr.addColorStop(0, shade(c, 0.5)); gr.addColorStop(0.6, c); gr.addColorStop(1, shade(c, -0.5)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, ir, 0, 7); g.fill();
  g.strokeStyle = alpha(shade(c, -0.6), 0.6); g.lineWidth = 2; for (let a = 0; a < 40; a++) { const an = a / 40 * Math.PI * 2 + t * 0.2; g.beginPath(); g.moveTo(Math.cos(an) * ir * 0.35, Math.sin(an) * ir * 0.35); g.lineTo(Math.cos(an) * ir * 0.95, Math.sin(an) * ir * 0.95); g.stroke(); }
  circle(g, 0, 0, ir * 0.36, '#05040a'); circle(g, -ir * 0.3, -ir * 0.3, ir * 0.14, 'rgba(255,255,255,.85)');
  g.restore();
  g.strokeStyle = '#0a0810'; g.lineWidth = w * 0.06; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(0, -w * 0.62 * open, w, 0); g.quadraticCurveTo(0, w * 0.62 * open, -w, 0); g.stroke();
  if (flare > 0) { g.globalCompositeOperation = 'lighter'; glow(g, 0, 0, w * 2.2, c, 0.6 * flare); FX.lensStreak(g, 0, 0, w * 5, c, 0.5 * flare, 4); }
  g.restore();
}

// ---------- s001: the hall of eyes ----------
registerShot('s001', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: lerp(1.25, 1.02, k), x: 0, y: lerp(-80, 0, k) };
  hall(g, t, cam, { dark: 1, eyesOn: ease.out(prog(t, 0.2, 3.4)) });
  // Arlo appears in a thin spotlight at the end
  const a = ease.out(prog(t, 2.6, 4.0)); if (a > 0) { g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'lighter'; FX.lightCone(g, E.W / 2, -40, { angle: Math.PI / 2, spread: 0.1, len: E.H * 0.85, color: '#ffe8c8', a: 0.16 }); g.restore();
    layer(g, cam, 1, (g) => drawFigure(g, { x: E.W / 2, y: E.H * V(0.8, 0.68), s: 1.25, facing: 1, outfit: OUTFIT.ARLO, pose: POSES.stand, expr: 'neutral', alpha: a, rim: { color: '#ffd8a8', dir: [0, -1], w: 4 } })); }
} });
// ---------- s002: irises ignite ----------
registerShot('s002', { draw(g, t, info) {
  voidSet(g, t, { z: 1, x: 0 }, { sky: ['#020205', '#05060c', '#0a0a16'], glow: '#1a1a3a' });
  const cols = [EYE.red, EYE.purple, EYE.gold], n = Math.min(2, Math.floor(t / (info.dur / 3)));
  const c = cols[n], lt = t - n * info.dur / 3, open = ease.out(prog(lt, 0, 0.25)), flare = Math.max(0, 1 - Math.abs(lt - 0.3) / 0.35);
  const z = 1 + lt * 0.12; g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); bigEye(g, 0, 0, V(520, 360), c, open, flare, t); g.restore();
  if (n === 0 && lt > 0.25) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 20; i++) { const a = i / 20 * 7, d = 300 + lt * 500; circle(g, E.W / 2 + Math.cos(a) * d, E.H / 2 + Math.sin(a) * d * 0.5, 4, alpha('#ffb040', clamp(1 - lt))); } g.restore(); }
  if (n === 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = alpha(EYE.purple, 0.3); g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(E.W / 2, E.H / 2, 300 + i * 70, lt * 4 + i, lt * 4 + i + 2); g.stroke(); } g.restore(); }
} });
// ---------- s003: Arlo alone; the world drains to stillness ----------
auto('s003', { set: 'hall', setOpt: { dark: 0.55, spot: true, still: true }, cam: { z: [1.35, 1.42] }, cast: [{ c: 'ARLO', x: 0, f: 1, pose: 'stand', e: 'neutral', still: true }],
  over: (g, t) => { veil(g, '#0a1a14', 0.15 * clamp(t / 1)); } });
// ---------- s004: 3D spear of fire ----------
registerShot('s004', { kind: '3d',
  init(T) {
    const st = T.stage({ mood: 'night', fov: V(42, 58), fog: [6, 30], keyPos: [0, 6, 4], keyIntensity: 1.2, ambient: 0.6, sky: '#05030a' });
    st.add(T.ground(30, 60, '#2a1a12', T.planks('#3a2418', 16, [6, 12])));
    for (let r = 0; r < 6; r++) for (let i = -10; i <= 10; i++) { const e = T.sphere(0.05, T.basic([EYE.red, EYE.green, EYE.gold, EYE.purple][(i + r * 3 + 40) % 4]), i * 1.1 + 0.08, 1.6 + r * 0.7, -10 - r * 2); st.add(e); const e2 = e.clone(); e2.position.x -= 0.16; st.add(e2); }
    const spear = new T.THREE.Group();
    spear.scale.set(1.6, 1.6, 1.6); spear.add(T.cone(0.14, 0.9, T.basic('#ffd890'), 0, 0, 0, 10)); spear.children[0].rotation.x = Math.PI / 2;
    for (let i = 0; i < 110; i++) { const u = i / 110; const m = T.sphere(0.16 * (1 - u * 0.7), T.basic(u < 0.25 ? '#ffe8a0' : u < 0.6 ? '#ffa030' : '#ff4a1a', { transparent: true, opacity: 0.75 - u * 0.5 }), (Math.random() - 0.5) * 0.3 * u * 3, (Math.random() - 0.5) * 0.3 * u * 3, -(0.4 + u * 8)); spear.add(m); }
    st.add(spear);
    const light = new T.THREE.PointLight('#ff8a3a', 6, 12); spear.add(light);
    return { stage: st, spear };
  },
  draw(s, t, info, T) {
    const k = t / info.dur; s.spear.position.set(0.3 * Math.sin(t * 3), 1.5, lerp(-24, -2.0, Math.pow(k, 1.2)));
    s.spear.children.forEach((m, i) => { if (i > 0 && m.position) m.rotation.z = t * 8 + i; });
    const sz = s.spear.position.z; T.dolly(s.stage.camera, t, [[0, { pos: [2.6, 1.2, 1.0], look: [0, 1.5, -12] }], [info.dur, { pos: [1.9, 1.3, 0.2], look: [0, 1.5, -5] }]]); void sz;
  },
  overlay(g, t, info) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W / 2, E.H / 2, E.W * 0.6 * (t / info.dur), '#ff7a2a', 0.25 * (t / info.dur)); g.restore(); },
});
// ---------- s005: FREEZE one inch ----------
auto('s005', { set: 'hall', setOpt: { dark: 0.4, still: true }, grade: 'green', ...{ face: { c: 'ARLO', e: 'neutral', x: 300, y: -70, r: V(270, 300), push: 0.04 } },
  under: (g, t, info, { cx, cy, r }) => { fireSpear(g, cx - r * 1.1, cy - r * 0.16, E.W * 0.75, t, { frozen: true, w: r * 0.5 }); },
  over: (g, t, info, { cx, cy, r }) => { UI.dimension(g, t, { x1: cx - r * 1.1, y1: cy - r * 0.62, x2: cx - r * 1.0, y2: cy - r * 0.62, str: '', start: 0.5 }); const a1 = clamp((t - 0.8) / 0.3); text(g, '1 INCH', cx - r * 1.05, cy - r * 0.85, { size: 54, color: '#ffd27a', alpha: a1, font: FONTS.ui, weight: 900, glow: 14, glowColor: 'rgba(255,190,60,.7)' });
    // frozen dust motes + hud
    const rr2 = rng(4); for (let i = 0; i < 40; i++) circle(g, rr2() * E.W, rr2() * E.H, 2 + rr2() * 3, alpha('#cfffe0', 0.5));
    hushHud(g, t, 'THE WORLD: STOPPED', 0.9); } });
// ---------- s006: god's-eye — the dome of stillness ----------
registerShot('s006', { draw(g, t, info) {
  const k = t / info.dur, z = lerp(1.0, 1.15, ease.inOut(k)); g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.rotate(0.05 * k); g.translate(-E.W / 2, -E.H / 2);
  g.fillStyle = '#1a2014'; g.fillRect(-200, -200, E.W + 400, E.H + 400);
  const r = rng(77);
  // fields + river
  for (let i = 0; i < 40; i++) { g.fillStyle = shade(['#2a3a1e', '#3a4a24', '#4a4a2a'][i % 3], -0.1); g.save(); g.translate(r() * E.W * 1.3 - 100, r() * E.H * 1.3 - 100); g.rotate(r()); g.fillRect(-120, -80, 240 + r() * 200, 160 + r() * 100); g.restore(); }
  g.strokeStyle = '#1e3a5a'; g.lineWidth = 60; g.beginPath(); g.moveTo(-100, E.H * 0.2); g.bezierCurveTo(E.W * 0.3, E.H * 0.4, E.W * 0.5, E.H * 0.05, E.W + 100, E.H * 0.35); g.stroke(); g.strokeStyle = alpha('#9fd0ff', 0.25); g.lineWidth = 6; g.stroke();
  // town roofs
  for (let i = 0; i < 260; i++) { const a = r() * 7, d = Math.pow(r(), 0.7) * 520, x = E.W / 2 + Math.cos(a) * d * 1.5, y = E.H / 2 + Math.sin(a) * d; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ['#7a3a2a', '#8a4a32', '#5a3a2e', '#6a2a22'][i % 4]; g.fillRect(-22, -14, 44, 28); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(-22, 0, 44, 14); g.restore(); }
  circle(g, E.W / 2, E.H / 2, 40, '#8a8a96');
  // birds
  const fr = clamp((t - 0.3) / 1.6); for (let i = 0; i < 14; i++) { const bx = (r() * E.W + t * 160 * (1 - fr)) % E.W, by = r() * E.H; seg(g, [[bx - 12, by - 6], [bx, by], [bx + 12, by - 6]], 3, '#0a0a0a'); }
  g.restore();
  // dome ripple
  const R = ease.out(prog(t, 0.2, 2.4)) * E.W * 0.9; g.save(); g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(E.W / 2, E.H / 2, Math.max(1, R * 0.85), E.W / 2, E.H / 2, Math.max(2, R)); gr.addColorStop(0, 'rgba(120,255,180,0)'); gr.addColorStop(0.9, 'rgba(120,255,180,.35)'); gr.addColorStop(1, 'rgba(120,255,180,0)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();
  g.save(); g.beginPath(); g.arc(E.W / 2, E.H / 2, Math.max(1, R), 0, 7); g.clip(); grade(g, 'green', t, 0.8); g.restore();
  FX.rings(g, E.W / 2, E.H / 2, t, { r0: 20, r1: 200, a: 0.4, color: '#bfffd8' });
} });
// ---------- s007: the cloth ----------
auto('s007', { set: 'hall', setOpt: { dark: 0.5, still: true }, face: { c: 'ARLO', e: 'neutral', x: 0, y: -60, r: V(290, 320), push: 0.08 },
  over: (g, t, info, { cx, cy, r }) => { const rr2 = rng(8); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) circle(g, rr2() * E.W, rr2() * E.H * 0.8, 2 + rr2() * 4, alpha('#ffb050', 0.6)); glow(g, cx - r * 1.4, cy - r * 0.2, r * 1.4, '#ff7a2a', 0.18); g.restore();
    // stirring frayed threads on the cloth edge
    for (let i = 0; i < 7; i++) { const x0 = cx + r * (0.98 + 0.02 * i), y0 = cy - r * 0.32 + i * r * 0.05; seg(g, [[x0, y0], [x0 + 22 + Math.sin(t * 5 + i) * 8, y0 + 10 + Math.cos(t * 4 + i) * 6]], 3, '#d8ccb0'); } } });
// ---------- s008: Mom's hands tie the knot (warm ink memory) ----------
registerShot('s008', { draw(g, t, info) {
  home(g, t, { z: 1.3, x: 0 }); blurLayer(g, 10, () => {}); veil(g, '#2a1808', 0.5);
  const cx = E.W / 2, cy = E.H * 0.52, R = V(300, 280), k = ease.inOut(prog(t, 0, info.dur));
  circle(g, cx, cy, R, S().ink); // back of a small head
  g.fillStyle = '#e8dcc4'; rr(g, cx - R * 1.02, cy - R * 0.32, R * 2.04, R * 0.42, R * 0.12); g.fill();
  // knot forming: three loops then a tuck
  const loops = Math.min(3, Math.floor(k * 4)); for (let i = 0; i < loops; i++) { g.strokeStyle = shade('#e8dcc4', -0.12 - i * 0.05); g.lineWidth = R * 0.08; g.beginPath(); g.ellipse(cx - 10 + i * 18, cy - R * 0.14 + (i - 1) * 12, R * 0.17, R * 0.1, -0.5 + i * 0.5, 0, 7); g.stroke(); }
  if (k > 0.8) { seg(g, [[cx, cy - R * 0.08], [cx - 40, cy + R * 0.4]], R * 0.09, '#d8ccb0'); seg(g, [[cx + 10, cy - R * 0.06], [cx + 40, cy + R * 0.45]], R * 0.09, '#c8bca0'); }
  // two hands (warm rim)
  const hw = (dx, dir) => { const hx = cx + dx + Math.sin(t * 6) * 14 * dir, hy = cy - R * 0.1 + Math.cos(t * 6) * 10; seg(g, [[cx + dx * 4.2, cy - R * 2.2], [hx + dir * 120, hy - 90], [hx, hy]], 34, S().ink); circle(g, hx, hy, 30, S().ink); g.strokeStyle = alpha('#ffc68a', 0.7); g.lineWidth = 4; g.beginPath(); g.arc(hx, hy, 32, Math.PI * 1.1, Math.PI * 1.7); g.stroke(); };
  hw(-140, -1); hw(140, 1);
  glow(g, cx, cy - R, R * 2, '#ffcf8a', 0.15);
  grade(g, 'ink', t, 1);
} });
// ---------- s009: title ----------
registerShot('s009', { draw(g, t, info) {
  voidSet(g, t, { z: 1, x: 0 }, { sky: ['#02030a', '#060a1c', '#0c1430'], glow: '#1a2a6a' });
  UI.titleCard(g, t, { lines: ['WHAT IF YOU GOT EYES', 'THAT ARE 1 IN A BILLION?'], dur: info.dur + 0.5, y: E.H * 0.46 });
  const f = t > 0.9 && t < 1.05 ? 1 : 0; if (f) { veil(g, EYE.blue, 0.25, 'source-over'); }
  // a blue eye opening under the title
  const op = ease.out(prog(t, 1.8, 2.8)); if (op > 0) { g.save(); g.globalAlpha = clamp((info.dur - t) / 0.4); bigEye(g, E.W / 2, E.H * 0.78, V(110, 90), EYE.blue, op, op * (0.6 + 0.4 * Math.sin(t * 6)), t); g.restore(); }
} });
// ---------- ACT 2: the town of colours ----------
const SQ = { set: 'square', setOpt: { time: 'dawn' } };
auto('s010', { ...SQ, cam: { z: [1.0, 1.06], y: [-420, 0] }, s: 1.35, cast: [{ c: 'X', x: -520, f: 1, walk: [-900, -300], dim: true, outfit: OUTFIT.T_RED }, { c: 'X', x: 600, f: -1, walk: [900, 400], dim: true, outfit: OUTFIT.T_PURPLE }],
  over: (g, t, info) => { const a = clamp(t / 0.3) * clamp((info.dur - t) / 0.3 + 0.3); text(g, 'SIX DAYS EARLIER', E.W / 2, E.H * 0.2, { size: V(84, 70), color: S().ui.cream, alpha: a, spacing: 12, glow: 20, glowColor: 'rgba(255,170,90,.6)' }); } });
const oven = (lit0) => (g, t, info, { GY }) => { const x = E.W / 2 + 260, y = GY; g.fillStyle = '#6a3a2a'; g.beginPath(); g.moveTo(x - 220, y); g.lineTo(x - 220, y - 260); g.quadraticCurveTo(x, y - 440, x + 220, y - 260); g.lineTo(x + 220, y); g.fill();
  for (let r2 = 0; r2 < 6; r2++) for (let c = 0; c < 5; c++) { g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.strokeRect(x - 210 + c * 84 + (r2 % 2) * 40, y - 40 - r2 * 44, 84, 44); }
  const on = t > tk(lit0, info); g.fillStyle = '#1a0a06'; g.beginPath(); g.moveTo(x - 110, y - 40); g.lineTo(x - 110, y - 170); g.quadraticCurveTo(x, y - 250, x + 110, y - 170); g.lineTo(x + 110, y - 40); g.fill();
  if (on) { const p = clamp((t - tk(lit0, info)) / 0.3); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y - 120, 420 * (0.6 + 0.4 * p) + Math.sin(t * 20) * 20, '#ff8a3a', 0.6); for (let i = 0; i < 10; i++) { const fx = x - 80 + i * 18, h = 60 + Math.sin(t * 14 + i * 2) * 30; poly(g, [[fx - 14, y - 50], [fx, y - 50 - h], [fx + 14, y - 50]], alpha(i % 2 ? '#ffb040' : '#ff6a2a', 0.85)); } g.restore(); }
  for (let i = 0; i < 4; i++) { g.fillStyle = '#c8904a'; g.beginPath(); g.ellipse(x - 340 + i * 30, y - 150 - (i % 2) * 20, 46, 22, 0, 0, 7); g.fill(); } };
auto('s011', { ...SQ, cam: { z: [1.2, 1.26], x: [-60, -40] }, cast: [{ c: 'BAKER', x: -220, f: 1, pose: [[0, 'stand'], ['lit', 'point']], e: [[0, 'neutral'], ['ovens', 'smirk']] }], under: oven('lit'),
  over: (g, t, info, { heads }) => { const h = heads.BAKER; if (h && t > tk('lit', info) - 0.2 && t < tk('lit', info) + 0.4) { g.save(); g.globalCompositeOperation = 'lighter'; seg(g, [[h[0] + 20, h[1] - 6], [E.W / 2 + 260, E.H * 0.62]], 6, alpha(EYE.red, 0.7)); g.restore(); } } });
auto('s012', { ...SQ, cam: { z: [1.25, 1.3] }, cast: [{ c: 'KID', x: 160, y: 0, f: -1, s: 2.1, pose: 'sit', e: [[0, 'cry'], ['knees', 'happy']] }, { c: 'HEALER', x: -180, f: 1, pose: 'crouch', e: 'smile' }],
  over: (g, t, info, { heads }) => { const x = E.W / 2 + 140, y = E.H * V(0.8, 0.68) - 70, a = ease.out(prog(t, 0.2, 0.9)); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, 140, EYE.green, 0.6 * a); for (let i = 0; i < 12; i++) { const ph = (t * 1.5 + i / 12) % 1; circle(g, x + Math.sin(i * 2) * 50, y - ph * 120, 4, alpha('#bfffd0', Math.sin(ph * Math.PI) * a)); } g.restore(); void heads; } });
auto('s013', { ...SQ, cam: { z: [1.25, 1.3], x: [30, 40] }, cast: [{ c: 'SEER', x: -160, f: 1, pose: [[0, 'stand'], ['saw', 'reach']], e: 'smirk' }],
  world: (g, t, info, { GY }) => { const tx = E.W / 2 + 90, ty0 = GY - 210, st = tk('trouble', info); rr(g, tx - 60, GY - 200, 120, 200, 6); g.fillStyle = '#3a2418'; g.fill();
    const cup = (x, y, rot, a) => { g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.fillStyle = '#f2ece0'; g.beginPath(); g.moveTo(-26, -24); g.lineTo(26, -24); g.lineTo(18, 20); g.lineTo(-18, 20); g.fill(); g.strokeStyle = '#f2ece0'; g.lineWidth = 6; g.beginPath(); g.arc(30, -4, 12, -1.2, 1.2); g.stroke(); g.restore(); };
    const fall = clamp((t - st) / 0.5); if (t < st) cup(tx + 40, ty0, 0, 1);
    else { cup(tx + 40 + fall * 60, ty0 + fall * 160, fall * 1.6, 0.35); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, tx + 100, ty0 + 160, 90, EYE.gold, 0.4 * fall); g.restore(); cup(tx + 34, ty0 + 30, 0.2, 1); }
  } });
const piano = (g, x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#16121a'; g.beginPath(); g.moveTo(-160, 0); g.lineTo(160, 0); g.quadraticCurveTo(200, -120, 40, -150); g.lineTo(-160, -150); g.fill(); g.fillStyle = '#f2ece0'; g.fillRect(-160, -20, 200, 20); g.fillStyle = '#16121a'; for (let i = 0; i < 12; i++) g.fillRect(-150 + i * 16, -20, 6, 12); for (const lx of [-140, 20, 130]) seg(g, [[lx, 0], [lx, 90]], 10, '#16121a'); g.restore(); };
auto('s014', { ...SQ, cam: { z: [1.0, 1.04], x: [-40, 40] }, s: 1.35, cast: [{ c: 'MOVER', x: -620, f: 1, pose: 'pointUp', e: 'smile' }, { c: 'X', x: -200, f: 1, pose: 'stand', dim: true }, { c: 'X', x: 260, f: -1, pose: 'stand', dim: true }, { c: 'X', x: 620, f: -1, pose: 'stand', dim: true }],
  world: (g, t, info, { GY }) => { const x = E.W / 2 + lerp(-500, 500, t / info.dur), y = GY - 520 + Math.sin(t * 2) * 14; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y - 60, 340, EYE.purple, 0.4); g.restore(); piano(g, x, y, 1.3); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 8; i++) { const ph = (t + i / 8) % 1; circle(g, x - 200 + i * 50, y + 110 + ph * 40, 4, alpha('#d8b8ff', 1 - ph)); } g.restore(); } });
void P; void mood; void eyePair; void bigFace; void linGrad; void square;
