// ACT 1 · THE NOTE (s001–s013): the note in science, waking up as Hailey's baby brother, the title.
import { E, V, layer, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, key } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { auto, P, tk, OUTFIT } from '../lib/director.js';
import { drawToon, toonFace } from '../lib/toon.js';
import { science, nursery, voidSet, grade, desk, changingTable, mobile, ink, box } from '../sets/sets.js';
import { note, chunky, lids, blinkOpen, memories, hand, YEL, INK } from '../lib/kit.js';

// shared poses
export const TP = {
  sitWrite: { ...POSES.sit, head: [12, -176], sh: [6, -146], eF: [30, -124], hF: [52, -136], eB: [24, -122], hB: [46, -134] },
  sitStare: { ...POSES.sit, head: [10, -182], sh: [4, -148], eF: [26, -118], hF: [44, -128], eB: [20, -118], hB: [40, -130] },
  sitChin: { ...POSES.sit, head: [12, -178], sh: [6, -146], eF: [34, -128], hF: [30, -158], eB: [24, -120], hB: [44, -132] },
  held: { head: [8, -206], sh: [3, -172], hip: [0, -100], eF: [22, -146], hF: [36, -136], eB: [14, -146], hB: [28, -138], kF: [40, -100], fF: [52, -66], kB: [34, -98], fB: [46, -64] },
  holdHip: { ...POSES.stand, head: [-2, -208], sh: [-4, -174], eF: [16, -134], hF: [30, -124], eB: [10, -140], hB: [28, -130] },
  holdUp: { ...POSES.stand, eF: [30, -176], hF: [52, -196], eB: [24, -176], hB: [46, -198] },
  bendTable: { ...POSES.stand, head: [20, -196], sh: [12, -166], eF: [34, -142], hF: [56, -146], eB: [28, -140], hB: [50, -144] },
  lieKick: { ...POSES.stand, eF: [20, -150], hF: [34, -170], eB: [-14, -150], hB: [-26, -168] },
};
const SCI = { set: 'science', setOpt: {} };
const NUR = { set: 'nursery', setOpt: {} };
const deskProp = (x, w = 300, d = 1.02) => ({ type: 'fn', d, draw: (g, GY) => { box(g, E.W / 2 + x - w / 2, GY - 150, w, 24, '#c8a060', 5); g.fillStyle = alpha('#fff', 0.25); g.fillRect(E.W / 2 + x - w / 2 + 8, GY - 146, w - 16, 4); seg(g, [[E.W / 2 + x - w / 2 + 30, GY - 126], [E.W / 2 + x - w / 2 + 30, GY]], 10, '#3a3a44'); seg(g, [[E.W / 2 + x + w / 2 - 30, GY - 126], [E.W / 2 + x + w / 2 - 30, GY]], 10, '#3a3a44'); } });
const tableProp = (x = 0) => ({ type: 'fn', behind: true, draw: (g, GY) => changingTable(g, { x: 0 }, E.W / 2 + x, GY, 1) });
const CLASS = [{ x: E.W / 2 - 1320, o: OUTFIT.BOY, f: 1 }, { x: E.W / 2 - 990, o: OUTFIT.GIRL, f: 1 }, { x: E.W / 2 + 660, o: OUTFIT.BOY2, f: 1 }, { x: E.W / 2 + 990, o: OUTFIT.JADA, f: 1 }, { x: E.W / 2 + 1320, o: OUTFIT.GIRL2, f: 1 }];

// s001 — Noah writes the note; Hailey's hair one desk ahead
auto('s001', { ...SCI, setOpt: { students: CLASS }, cam: { z: [1.15, 1.3], x: [-60, -150], y: [10, 20] }, s: 2.3,
  cast: [{ c: 'NOAH', x: -260, y: -6, f: 1, pose: [[0, 'stand'], [0, TP.sitWrite]], e: [[0, 'determined'], [2.2, 'nervous']], look: [0.6, 0.6], prop: { type: 'pen' } },
         { c: 'HAILEY', x: 330, y: -6, f: 1, pose: TP.sitStare, e: 'neutral', look: [1, 0] }],
  props: [deskProp(-180), deskProp(410)],
  world: (g, t, info, { GY }) => { note(g, E.W / 2 - 170, GY - 160, 70, -0.15, { reveal: clamp(t / 2.6), yes: 0, no: 0 }); } });

// s002 — insert: the note writes itself; boxes drawn on "Yes" / "No"
auto('s002', { draw(g, t, info) {
  const cam = { z: 1.5, x: -200 };
  blurLayer(g, 12, (g) => science(g, t, cam, {}), null); veil(g, '#2a1a08', 0.35);
  // desk top
  ink(g, () => { g.beginPath(); g.moveTo(-50, E.H * 0.32); g.lineTo(E.W + 50, E.H * 0.26); g.lineTo(E.W + 50, E.H + 50); g.lineTo(-50, E.H + 50); g.closePath(); }, '#c8a060', 6);
  g.fillStyle = alpha('#8a6030', 0.25); for (let k = 0; k < 9; k++) g.fillRect(0, E.H * 0.36 + k * 70, E.W, 3);
  const z = 1 + 0.06 * t / info.dur; g.save(); g.translate(E.W / 2, E.H * 0.6); g.scale(z, z);
  const yes = tk('Yes', info), no = tk('No', info);
  note(g, 0, 0, 1080, -0.03, { reveal: clamp(t / Math.max(0.5, yes - 0.25)), yes: clamp((t - yes + 0.1) / 0.35), no: clamp((t - no + 0.1) / 0.3) });
  // pencil follows the writing
  const px = t < yes ? lerp(-380, 360, clamp(t / (yes - 0.25))) : t < no ? -320 + 80 : 90, py = t < yes ? -110 : 140;
  g.save(); g.translate(px + 40, py - 20); g.rotate(-0.7); ink(g, () => rr(g, 0, -14, 300, 28, 6), YEL, 5); poly(g, [[0, -14], [-40, 0], [0, 14]], '#f2d8a8'); poly(g, [[-28, -4], [-40, 0], [-28, 4]], '#3a3a4a'); box(g, 290, -14, 36, 28, '#f29aa8', 4, 5); g.restore();
  g.restore(); grade(g, null, t, 1);
} });

// s003 — fold it tiny, zip it into the hoodie pocket
auto('s003', { draw(g, t, info) {
  blurLayer(g, 14, (g) => science(g, t, { z: 1.4, x: -300, y: 60 }, {}), null); veil(g, '#2a1a08', 0.25);
  // the hoodie front, close
  const cx = E.W / 2 + 60, top = E.H * 0.18;
  ink(g, () => { g.beginPath(); g.moveTo(cx - 760, E.H + 40); g.quadraticCurveTo(cx - 740, top + 80, cx - 420, top); g.lineTo(cx + 420, top); g.quadraticCurveTo(cx + 740, top + 80, cx + 760, E.H + 40); g.closePath(); }, YEL, 10);
  g.fillStyle = alpha('#d99a00', 0.5); g.fillRect(cx + 300, top, 500, E.H); g.fillStyle = alpha('#fff', 0.2); g.fillRect(cx - 640, top + 40, 80, E.H);
  // pocket with a zipper
  const py = E.H * 0.62; ink(g, () => { g.beginPath(); g.moveTo(cx - 380, py); g.lineTo(cx + 380, py); g.lineTo(cx + 470, E.H + 40); g.lineTo(cx - 470, E.H + 40); g.closePath(); }, '#f0b410', 8);
  const zipT = tk('zip', info), zp = ease.inOut(prog(t, zipT, zipT + 0.9));
  g.fillStyle = '#3a2a08'; g.fillRect(cx - 340, py + 26, 680 * (1 - zp), 14);
  seg(g, [[cx - 340, py + 33], [cx + 340, py + 33]], 6, alpha('#3a2a08', 0.6));
  const zx = lerp(cx - 340, cx + 340, zp); box(g, zx - 14, py + 18, 28, 32, '#c8c8d0', 4, 4); box(g, zx - 8, py + 46, 16, 40, '#c8c8d0', 4, 4);
  // drawstrings
  for (const dx of [-120, 120]) { seg(g, [[cx + dx, top + 10], [cx + dx * 1.1, top + 280]], 16, '#f4f4f4'); box(g, cx + dx * 1.1 - 14, top + 270, 28, 50, '#e8e8e8', 8, 4); }
  // the note folds (4 folds) then drops into the pocket
  const folds = clamp(t / 1.6) * 4, drop = ease.in(prog(t, zipT - 0.55, zipT + 0.05));
  const w = 520 / Math.pow(1.55, folds), nx = lerp(cx - 40, cx, drop), ny = lerp(E.H * 0.38, py + 40, drop);
  g.save(); if (drop > 0.9) { g.beginPath(); g.rect(0, 0, E.W, py + 26); g.clip(); }
  note(g, nx, ny, w, -0.08 + folds * 0.06, { crease: clamp(folds / 2) });
  g.restore();
  // gloved hands
  const hx = lerp(cx + 260, zx + 40, prog(t, zipT - 0.3, zipT)), hy = t < zipT - 0.3 ? E.H * 0.42 : py + 40;
  ink(g, () => { g.beginPath(); g.arc(hx, hy, 66, 0, 7); }, '#16161e', 8);
  g.strokeStyle = alpha('#c9b6ff', 0.4); g.lineWidth = 4; g.beginPath(); g.arc(hx, hy, 46, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
  // "tomorrow" pat: tiny bounce text
  const pat = tk('tomorrow', info); if (t > pat) chunky(g, [['TOMORROW.', 64, '#fff']], cx - 380, E.H * 0.13, { align: 'center', rot: -0.06, alpha: clamp((t - pat) / 0.2) });
  grade(g, null, t, 1);
} });

// s004 — POV: white, blink open: a felt-star mobile spinning over a changing table
auto('s004', { draw(g, t, info) {
  g.fillStyle = '#a8d0e8'; g.fillRect(0, 0, E.W, E.H);
  g.save(); g.fillStyle = alpha('#fff', 0.4); for (let x = -100; x < E.W + 100; x += 150) for (let y = -100; y < E.H + 100; y += 150) { const xx = x + ((y / 150 | 0) % 2) * 75 + Math.sin(t * 0.3) * 10; circle(g, xx, y, 10, alpha('#fff', 0.5)); } g.restore();
  glow(g, E.W * 0.75, E.H * 0.2, 700, '#fff6d8', 0.5);
  g.save(); g.translate(E.W / 2, E.H * 0.5); g.scale(1.9 + 0.08 * t, 1.9 + 0.08 * t); g.rotate(0.05 * Math.sin(t * 0.7)); mobile(g, 0, -60, t * 1.2, 1); g.restore();
  // enormous blurry hand reaching in at the end
  const reach = prog(t, 2.6, 3.5); if (reach > 0) blurLayer(g, 8, (g) => { ink(g, () => { g.beginPath(); g.arc(E.W * 0.85 - reach * 200, E.H * 0.95 - reach * 200, 230, 0, 7); }, '#16161e', 10); });
  const o = blinkOpen(t, [[0, 0], [0.35, 0.15], [0.55, 0], [0.9, 0.7], [1.1, 0.55], [1.5, 1], [9, 1]]);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha('#ffffff', clamp(1 - t / 0.9) * 0.9); g.fillRect(0, 0, E.W, E.H); g.restore();
  if (t < 1.4) { g.save(); g.filter = `blur(${(1 - t / 1.4) * 14}px)`; g.restore(); }
  lids(g, o); grade(g, null, t, 1);
} });

// s005 — wide on the changing table: baby kicks, hands peel the diaper tab
const babyOnTable = (extra = {}) => ({ c: 'BUG', x: -60, y: -240, f: 1, rot: -Math.PI / 2, pose: TP.lieKick, wiggle: true, e: 'surprised', look: [0, -1], ...extra });
auto('s005', { ...NUR, setOpt: { table: false }, cam: { z: [1.5, 1.65], x: [0, 20], y: [0, 10] }, s: 2.4,
  cast: [{ c: 'HAILEY', x: 90, y: -10, f: -1, pose: TP.bendTable, e: 'determined', look: [-0.3, 0.8], behind: true, prop: { type: 'diaper' } }, babyOnTable({ e: [[0, 'surprised'], ['diaper', 'shocked']] })],
  props: [tableProp(0)], cues: [] });

// s006 — reverse: Hailey looms upside down
auto('s006', { set: 'nursery', setOpt: { table: false, mobile: true }, face: { c: 'HAILEY', e: 'smile', x: 120, y: -10, r: 360, tilt: -0.45, look: [-0.4, 0.6] }, cam: { shake: [0.05, 6] } });

// s007 — "Hold still, little brother."
auto('s007', { ...NUR, setOpt: { table: false }, cam: { z: [1.9, 1.98], x: [40, 50], y: [10, 12] }, s: 2.4,
  cast: [{ c: 'HAILEY', x: 90, y: -10, f: -1, pose: [[0, TP.bendTable], [1.2, P.pat]], e: [[0, 'determined'], [1.3, 'smirk']], look: [-0.3, 0.7], behind: true }, babyOnTable({ e: 'angry' })],
  props: [tableProp(0)] });

// s008 — baby close-up: total concentration
auto('s008', { set: 'nursery', setOpt: { table: false, mobile: true }, face: { c: 'BUG', e: [[0, 'determined'], [1.1, 'thinking']], x: 40, r: 330, look: [0.2, -0.3] } });

// s009 — "GAH!"
auto('s009', { set: 'nursery', setOpt: { table: false }, face: { c: 'BUG', e: [[0, 'determined'], ['GAH', 'shocked']], x: -120, r: 340, push: 0.12 }, cam: { shake: ['GAH', 18] },
  over: (g, t, info, { cx, cy, r }) => { const a = tk('GAH', info); if (t > a) { const k = prog(t, a, a + 0.6); g.save(); g.strokeStyle = alpha('#fff', 0.7 * (1 - k)); g.lineWidth = 6; for (let i = 0; i < 14; i++) { const ang = i / 14 * Math.PI * 2; g.beginPath(); g.moveTo(cx + Math.cos(ang) * r * (1.1 + k * 0.3), cy + Math.sin(ang) * r * (1.1 + k * 0.3)); g.lineTo(cx + Math.cos(ang) * r * (1.3 + k * 0.6), cy + Math.sin(ang) * r * (1.3 + k * 0.6)); g.stroke(); } g.restore(); } } });

// s010 — the arc. Hailey freezes, soaked.
auto('s010', { ...NUR, setOpt: { table: false }, cam: { z: [1.7, 1.74], x: [40, 40], y: [5, 5], shake: [0.5, 5] }, s: 2.4,
  cast: [{ c: 'HAILEY', x: 90, y: -10, f: -1, pose: [[0, TP.bendTable], [0.5, 'shrug']], e: [[0, 'neutral'], [0.45, 'shocked']], behind: true }, babyOnTable({ e: [[0, 'neutral'], [0.6, 'nervous']], wiggle: false })],
  props: [tableProp(0)],
  world: (g, t, info, { GY }) => { const k = prog(t, 0.25, 0.7), fade = clamp(1.6 - t); if (k <= 0 || fade <= 0) return;
    const x0 = E.W / 2 + 10, y0 = GY - 350, x1 = E.W / 2 + 150, y1 = GY - 520; g.save(); g.globalAlpha *= fade; g.strokeStyle = '#ffe04a'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0);
    for (let i = 1; i <= 20 * k; i++) { const u = i / 20; g.lineTo(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 140); } g.stroke();
    const r = rng(4); for (let i = 0; i < 14; i++) circle(g, x1 + (r() - 0.5) * 90, y1 + (r() - 0.3) * 80 + k * 20, 5 + r() * 5, alpha('#ffe04a', 0.8)); g.restore();
    if (t > 0.6) for (let i = 0; i < 3; i++) { const ph = ((t - 0.6) * 1.5 + i / 3) % 1; circle(g, E.W / 2 + 150 + i * 20, GY - 500 + ph * 120, 6, alpha('#9fd8ff', 1 - ph)); } } });

// s011 — memory: yesterday in science, Noah behind Hailey (warm ink)
auto('s011', { ...SCI, setOpt: { students: CLASS }, grade: 'ink', cam: { z: [1.15, 1.22], x: [-40, 0], y: [10, 10] }, s: 2.3,
  cast: [{ c: 'NOAH', x: -280, y: -6, f: 1, pose: TP.sitChin, e: 'love', look: [1, 0.2] }, { c: 'HAILEY', x: 320, y: -6, f: 1, pose: TP.sitWrite, e: 'neutral', look: [0.6, 0.5] }],
  props: [deskProp(-200), deskProp(400)],
  fx: [['hearts', 'NOAH', { from: 0.6 }]] });

// s012 — Hailey bounces the baby on her hip; he remembers everything
auto('s012', { ...NUR, setOpt: { table: true, tableX: 520 }, cam: { z: [1.9, 1.35], x: [-130, -70], y: [-30, -20] }, s: 2.5,
  cast: [{ c: 'HAILEY', x: -120, f: 1, pose: TP.holdHip, e: [[0, 'happy'], [2.6, 'smile']], bounce: true, look: [0.6, -0.2] },
         { c: 'BUG', hold: 'HAILEY', pose: TP.held, e: [[0, 'neutral'], ['remember', 'deadpan']], look: [-0.2, 0.1], dy: 4, f: 1 }],
  over: (g, t, info, { heads }) => { const h = heads.BUG; if (!h) return; const a = clamp((t - tk('remember', info) + 0.2) / 0.6); if (a > 0) memories(g, t, h[0], h[1] - h[2] * 0.3, h[2] * 3.2, a); } });

// s013 — TITLE
auto('s013', { draw(g, t, info) {
  voidSet(g, t, { z: 1 + 0.03 * t }, {});
  const k = ease.outBack(prog(t, 0.05, 0.45)), k2 = ease.outBack(prog(t, 0.3, 0.7));
  g.save(); g.translate(E.W / 2, E.H * 0.42); g.scale(k, k); chunky(g, [['WHAT IF YOU WERE', 104, '#ffffff']], 0, 0); g.restore();
  g.save(); g.translate(E.W / 2, E.H * 0.6); g.scale(k2, k2); chunky(g, [["REBORN AS YOUR CRUSH'S", 104, '#ffe27a'], ['LITTLE BROTHER?', 132, YEL, 'rgba(255,170,30,.6)']], 0, 0); g.restore();
  // tiny hoodie swinging off the title
  const sw = Math.sin(t * 2.2) * 0.12, hx = E.W / 2 + 470, hy = E.H * 0.79;
  if (k2 > 0.5) { g.save(); g.translate(hx, hy); g.rotate(sw); seg(g, [[0, -30], [0, 10]], 4, '#e8e0d0'); ink(g, () => { g.beginPath(); g.moveTo(-40, 10); g.lineTo(40, 10); g.lineTo(70, 40); g.lineTo(52, 56); g.lineTo(40, 46); g.lineTo(40, 110); g.lineTo(-40, 110); g.lineTo(-40, 46); g.lineTo(-52, 56); g.lineTo(-70, 40); g.closePath(); }, YEL, 5); seg(g, [[-10, 20], [-12, 50]], 3, '#fff'); seg(g, [[10, 20], [12, 50]], 3, '#fff'); g.restore(); }
  grade(g, null, t, 1);
} });
