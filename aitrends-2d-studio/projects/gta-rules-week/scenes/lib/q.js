// lib/q.js — compact shot constructors for the remaining 300+ shots.
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, linGrad } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { auto, P, tk, OUTFIT, SETFN, heart } from './director.js';
import { drawToon, toonFace } from './toon.js';
import { grade, ink, box } from '../sets/sets.js';
import { chunky, stamp, note, hand, YEL, INK, PAPER } from './kit.js';
export { auto, P, tk, OUTFIT, SETFN, heart, drawToon, toonFace, grade, ink, box, chunky, stamp, note, hand, YEL, INK, PAPER, POSES };

const AGE = { adult: [1, 1], teen: [0.86, 0.95], kid: [0.66, 0.8], toddler: [0.54, 0.6], baby: [0.5, 0.46] };
// y offset that puts a sitting figure's hip on a seat `seat` px above the floor
export function sitY(c, seat = 190, s = 2.3) { const a = AGE[(OUTFIT[c] || {}).age || 'adult'] || AGE.adult; return -(seat - 72 * a[0] * a[1] * s); }
// extra poses
export const Q = {
  ...P,
  sitHold: { ...POSES.sit, eF: [22, -120], hF: [40, -112], eB: [16, -118], hB: [34, -110] },
  sitPhone: { ...POSES.sit, head: [10, -178], eF: [24, -128], hF: [36, -150], eB: [18, -126], hB: [30, -146] },
  sitCross: { ...POSES.sit, kF: [44, -60], fF: [-20, -40], kB: [-40, -60], fB: [20, -40] },
  standPhone: { ...POSES.stand, head: [8, -204], eF: [20, -140], hF: [30, -166], eB: [14, -138], hB: [24, -162] },
  selfie: { ...POSES.stand, eF: [40, -176], hF: [72, -200] },
  hug: { ...POSES.stand, head: [16, -204], eF: [40, -160], hF: [60, -150], eB: [34, -158], hB: [54, -148] },
  kneelHand: { ...POSES.kneel, eF: [36, -110], hF: [64, -116] },
  handOut: { ...POSES.stand, eF: [34, -130], hF: [66, -126] },
  armsDown: { ...POSES.stand, eF: [6, -138], hF: [6, -100], eB: [-4, -138], hB: [-4, -100] },
  toast: { ...POSES.stand, eF: [24, -172], hF: [30, -214] },
  clap: { ...POSES.stand, eF: [26, -136], hF: [40, -150], eB: [20, -136], hB: [38, -148] },
  shoulder: { ...POSES.stand, eF: [16, -196], hF: [6, -214], eB: [-12, -196], hB: [-4, -214] },
  hipHold: { ...POSES.stand, head: [-2, -208], sh: [-4, -174], eF: [16, -134], hF: [30, -124], eB: [10, -140], hB: [28, -130] },
  held: { head: [8, -206], sh: [3, -172], hip: [0, -100], eF: [22, -146], hF: [36, -136], eB: [14, -146], hB: [28, -138], kF: [40, -100], fF: [52, -66], kB: [34, -98], fB: [46, -64] },
  shoulderBaby: { ...POSES.stand, eF: [24, -150], hF: [20, -176], eB: [16, -150], hB: [10, -170] },
  lieSide: { ...POSES.stand, eF: [20, -150], hF: [34, -170], eB: [-14, -150], hB: [-26, -168] },
  write: { ...POSES.sit, head: [12, -176], sh: [6, -146], eF: [30, -124], hF: [52, -136], eB: [24, -122], hB: [46, -134] },
  sitChin: { ...POSES.sit, head: [12, -178], sh: [6, -146], eF: [34, -128], hF: [30, -158], eB: [24, -120], hB: [44, -132] },
};
// a cast member facing the centre by default
export const K = (c, x, o = {}) => ({ c, x, y: -6, f: x <= 0 ? 1 : -1, ...o });
export const baby = (holder, o = {}) => ({ c: 'BUG', hold: holder, pose: Q.held, f: 1, look: [0.2, 0], ...o });

// ---- staged shot ----
export function st(id, set, setOpt, cast, o = {}) { auto(id, { set, setOpt: setOpt || {}, cast, s: o.s ?? 2.4, cam: o.cam ?? { z: [1.3, 1.36], y: [40, 42] }, ...o }); }
// ---- face close-up ----
export function fc(id, set, c, e, o = {}) { const { setOpt, x, y, r, look, tilt, push, outfit, as, ...rest } = o; auto(id, { set, setOpt: setOpt || {}, face: { c, e, x, y, r, look, tilt, push, outfit, as }, ...rest }); }
// ---- insert: blurred set behind, an object drawn at the centre (local coords, slowly pushing in) ----
export function ins(id, set, setOpt, fn, o = {}) {
  auto(id, { draw(g, t, info) {
    const k = t / info.dur; blurLayer(g, o.blur ?? 14, (g) => (SETFN[set] || SETFN.void)(g, t, { z: 1.3, x: o.bgx ?? -100 + 60 * k, y: o.bgy ?? 40 }, setOpt || {}), null);
    veil(g, o.veil || '#1a0e14', o.veilA ?? 0.35);
    const z = (o.z ?? 1) * (1 + (o.push ?? 0.06) * ease.inOut(k)); g.save(); g.translate(E.W / 2 + (o.x || 0), E.H / 2 + (o.y || 0)); g.scale(z, z); if (o.rot) g.rotate(o.rot);
    fn(g, t, info, k); g.restore();
    if (o.over) o.over(g, t, info, k);
    grade(g, o.grade, t, 1);
  }, anchors: o.anchors });
}
// ---- flat card (data/title) on a coloured ground ----
export function card(id, fn, o = {}) {
  auto(id, { draw(g, t, info) {
    const k = t / info.dur, bg = o.bg || ['#1a1230', '#2a1a44', '#3a2058'];
    g.fillStyle = linGrad(g, 0, 0, 0, E.H, bg); g.fillRect(0, 0, E.W, E.H);
    const R = rng(o.seed || 3); for (let i = 0; i < 40; i++) { const x = R() * E.W, y = (R() * E.H + t * 20 * (0.5 + R())) % E.H; circle(g, x, y, 2 + R() * 4, alpha('#fff', 0.15 + 0.15 * Math.sin(t * 2 + i))); }
    glow(g, E.W / 2, E.H / 2, 900, o.glow || '#ffb040', 0.18);
    g.save(); const z = 1 + 0.04 * k; g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2); fn(g, t, info, k); g.restore();
    grade(g, null, t, 1);
  }, anchors: o.anchors });
}
// data card: a header, then the body fn draws in a panel (local coords centred)
export function data(id, title, fn, o = {}) {
  card(id, (g, t, info, k) => {
    const a = ease.out(prog(t, 0, 0.35)), pw = o.w || 1440, ph = o.h || 760; g.save(); g.globalAlpha *= a; g.translate(E.W / 2, E.H / 2 + (1 - a) * 60);
    ink(g, () => rr(g, -pw / 2, -ph / 2, pw, ph, 40), o.panel || '#fff8ea', 8); g.fillStyle = o.head || YEL; rr(g, -pw / 2 + 4, -ph / 2 + 4, pw - 8, 120, 36); g.fill(); g.fillRect(-pw / 2 + 4, -ph / 2 + 80, pw - 8, 44); seg(g, [[-pw / 2, -ph / 2 + 124], [pw / 2, -ph / 2 + 124]], 6, INK);
    text(g, title, 0, -ph / 2 + 64, { size: Math.min(64, (pw - 80) / (title.length * 0.6)), color: INK, font: FONTS.title });
    g.translate(0, 60); fn(g, t, info, k, { pw, ph: ph - 124 }); g.restore();
  }, o);
}
// age / title card
export function age(id, big, sub, o = {}) { card(id, (g, t) => { stamp(g, t, big, { size: o.size || 220, color: o.color || YEL, y: E.H * 0.45, sub }); }, { bg: o.bg || ['#2a1c08', '#3a2608', '#5a3a10'], glow: '#ffc040', ...o }); }

// ---- phone (the Ask Bug app and friends) ----
export const APP = '#ffc61a';
export function phone(id, fn, o = {}) {
  auto(id, { draw(g, t, info) {
    const k = t / info.dur; blurLayer(g, 16, (g) => (SETFN[o.set || 'hroom'] || SETFN.void)(g, t, { z: 1.25, x: -40 + 40 * k }, o.setOpt || {}), null); veil(g, '#0a0812', 0.45);
    const pw = 660, ph = 1180, buzz = o.buzz && t < 0.5 ? Math.sin(t * 80) * 6 * (1 - t / 0.5) : 0, rise = (1 - ease.out(prog(t, 0, 0.35))) * 160;
    const z = (o.z || 0.86) * (1 + 0.05 * ease.inOut(k)); g.save(); g.translate(E.W / 2 + (o.x || 0) + buzz, E.H * 0.56 + rise); g.scale(z, z); g.rotate(o.rot ?? -0.03);
    // hand behind
    ink(g, () => rr(g, -pw / 2 - 60, ph * 0.12, pw + 120, ph, 140), '#101018', 8);
    ink(g, () => rr(g, -pw / 2 - 16, -ph / 2 - 16, pw + 32, ph + 32, 70), '#16161e', 8);
    g.save(); rr(g, -pw / 2, -ph / 2, pw, ph, 56); g.clip(); g.fillStyle = o.screen || '#fff8ec'; g.fillRect(-pw / 2, -ph / 2, pw, ph); g.translate(-pw / 2, -ph / 2);
    fn(g, t, info, k, { w: pw, h: ph }); g.restore();
    box(g, -70, -ph / 2 + 10, 140, 30, '#16161e', 15, 0);
    // thumb
    ink(g, () => { g.beginPath(); g.ellipse(pw / 2 + 10, ph * 0.18, 70, 130, -0.5, 0, 7); }, '#101018', 8);
    g.restore(); if (o.over) o.over(g, t, info, k); grade(g, null, t, 1);
  }, anchors: o.anchors });
}
// app header bar
export function appBar(g, w, title = 'ASK BUG', color = APP) { g.fillStyle = color; g.fillRect(0, 0, w, 170); text(g, '9:41', 60, 50, { size: 26, color: INK, font: FONTS.ui, weight: 900, align: 'left' }); bugLogo(g, 90, 115, 34); text(g, title, 150, 116, { size: 52, color: INK, font: FONTS.title, align: 'left' }); seg(g, [[0, 170], [w, 170]], 5, INK); }
export function bugLogo(g, x, y, r) { ink(g, () => { g.beginPath(); g.arc(x, y, r, 0, 7); }, '#e0302a', 4); seg(g, [[x, y - r], [x, y + r]], 4, INK); for (const [dx, dy] of [[-0.4, -0.3], [0.45, 0.1], [-0.35, 0.45]]) circle(g, x + dx * r, y + dy * r, r * 0.18, INK); circle(g, x, y - r * 1.05, r * 0.45, INK); }
// the toddler's face as a video thumbnail
export function bugThumb(g, x, y, w, h, t, o = {}) { g.save(); g.beginPath(); rr(g, x, y, w, h, 20); g.clip(); g.fillStyle = o.bg || '#f2a8c8'; g.fillRect(x, y, w, h); glow(g, x + w / 2, y + h / 2, w * 0.6, '#fff', 0.3);
  toonFace(g, x + w / 2, y + h * 0.62, h * 0.38, { outfit: OUTFIT[o.c || 'BUG2'], expr: o.e || 'deadpan', look: [0, 0], blink: (t % 3) > 2.9 }); g.restore(); g.strokeStyle = INK; g.lineWidth = 5; rr(g, x, y, w, h, 20); g.stroke();
  if (o.play !== false) { circle(g, x + w / 2, y + h / 2, 44, alpha('#000', 0.45)); poly(g, [[x + w / 2 - 14, y + h / 2 - 22], [x + w / 2 + 24, y + h / 2], [x + w / 2 - 14, y + h / 2 + 22]], '#fff'); } }
// comment row
export function comment(g, x, y, w, name, body, a = 1, c = '#7ab0e0') { g.save(); g.globalAlpha *= a; ink(g, () => rr(g, x, y, w, 120, 22), '#ffffff', 4); circle(g, x + 56, y + 60, 32, c); circle(g, x + 56, y + 54, 14, INK);
  text(g, name, x + 104, y + 38, { size: 26, color: '#5a5a6a', font: FONTS.ui, weight: 900, align: 'left' }); text(g, body, x + 104, y + 80, { size: Math.min(34, (w - 130) / Math.max(8, body.length * 0.55)), color: INK, font: FONTS.ui, weight: 900, align: 'left' }); g.restore(); }
export const fmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(Math.round(n));
export const commas = (n) => Math.round(n).toLocaleString('en-US');
// big counter text with bounce
export function counter(g, str, x, y, size = 120, color = INK) { chunky(g, [[str, size, color]], x, y); }
// little chicken icon
export function chicken(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.ellipse(0, 0, 50, 42, 0, 0, 7); }, '#ffffff', 5); ink(g, () => { g.beginPath(); g.arc(30, -40, 26, 0, 7); }, '#ffffff', 5); poly(g, [[52, -40], [72, -34], [52, -28]], '#ffb020'); circle(g, 36, -46, 4, INK); ink(g, () => { g.beginPath(); g.ellipse(24, -68, 8, 12, 0, 0, 7); }, '#e0302a', 3); g.restore(); }
// class photo (the sixth-grade picture). hi = highlight Noah: 0..1 circle
export function classPhoto(g, x, y, w, t, o = {}) { const h = w * 0.7; g.save(); g.translate(x, y); g.rotate(o.rot || 0); ink(g, () => rr(g, -w / 2, -h / 2, w, h, 6), '#ffffff', 6); g.fillStyle = '#8ab8e0'; g.fillRect(-w / 2 + w * 0.05, -h / 2 + w * 0.05, w * 0.9, h - w * 0.16); g.fillStyle = '#c8a070'; g.fillRect(-w / 2 + w * 0.05, h / 2 - w * 0.11 - h * 0.18, w * 0.9, h * 0.18);
  text(g, 'MRS. ALVAREZ · 6TH GRADE', 0, h / 2 - w * 0.055, { size: w * 0.04, color: INK, font: FONTS.ui, weight: 900 });
  const cols = 7, rowsY = [-0.22, 0.02, 0.24]; rowsY.forEach((ry, j) => { for (let i = 0; i < cols; i++) { const px = -w * 0.38 + i * w * 0.76 / (cols - 1), py = ry * h, r = w * 0.04, noah = j === 0 && i === 5;
    const c = noah ? YEL : ['#e04a3a', '#3a8ae0', '#4ac06a', '#c84aa0', '#ff8a6a', '#8a6ad8', '#3ac0b0'][(i * 3 + j) % 7]; ink(g, () => rr(g, px - r * 1.3, py + r * 0.7, r * 2.6, r * 2.2, r * 0.8), c, 2); circle(g, px, py, r, '#101018');
    if (noah) { seg(g, [[px - r * 0.45, py - r * 0.05], [px - r * 0.12, py - r * 0.05]], 3, '#fbf7ee'); seg(g, [[px + r * 0.12, py - r * 0.05], [px + r * 0.45, py - r * 0.05]], 3, '#fbf7ee'); }
    else { circle(g, px - r * 0.3, py - r * 0.1, r * 0.2, '#fbf7ee'); circle(g, px + r * 0.3, py - r * 0.1, r * 0.2, '#fbf7ee'); }
    if (noah && o.hi) { g.save(); g.strokeStyle = '#e0302a'; g.lineWidth = w * 0.012; g.lineCap = 'round'; g.beginPath(); g.ellipse(px, py + r * 0.6, r * 2.2, r * 2.6, -0.2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2.1 * o.hi); g.stroke(); g.restore(); }
    if (j === 1 && i === 2) { g.fillStyle = '#8a3a22'; g.beginPath(); g.ellipse(px, py + r * 0.4, r * 1.25, r * 1.6, 0, 0, 7); g.fill(); circle(g, px, py, r, '#101018'); circle(g, px + r * 0.7, py - r * 0.8, r * 0.35, '#ff6aa8'); circle(g, px - r * 0.3, py - r * 0.1, r * 0.2, '#fbf7ee'); circle(g, px + r * 0.3, py - r * 0.1, r * 0.2, '#fbf7ee'); }
  } }); g.restore(); }
// slurpee + headstone close
export function slurp(g, x, y, s = 1, drip = 0) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.moveTo(-60, -220); g.lineTo(60, -220); g.lineTo(44, 0); g.lineTo(-44, 0); g.closePath(); }, '#f6f6f6', 6); g.fillStyle = '#e04a3a'; g.fillRect(-54, -160, 104, 36); text(g, 'SLURP', 0, -142, { size: 26, color: '#fff', font: FONTS.title }); g.fillStyle = '#2a8af0'; g.beginPath(); g.ellipse(0, -222, 68, 36, 0, Math.PI, 0); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); seg(g, [[12, -248], [40, -340]], 10, '#e04a3a');
  if (drip) for (let i = 0; i < 5; i++) { const ph = (drip + i / 5) % 1; g.fillStyle = alpha('#bfe4ff', 0.8 * (1 - ph)); g.beginPath(); g.ellipse(-40 + i * 20, -150 + ph * 140, 5, 8, 0, 0, 7); g.fill(); } g.restore(); }
// hand (round black mitten) at x,y
export function mitt(g, x, y, r = 70, rot = 0) { ink(g, () => { g.beginPath(); g.ellipse(x, y, r, r * 0.9, rot, 0, 7); }, '#101018', 7); g.strokeStyle = alpha('#c9b6ff', 0.35); g.lineWidth = 4; g.beginPath(); g.arc(x, y, r * 0.7, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); }
// arm (sleeve) from off-screen to a hand
export function arm(g, x0, y0, x1, y1, col, w = 90) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w + 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
export const ink2 = ink;
