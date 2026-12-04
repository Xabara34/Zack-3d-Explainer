// lib/w.js — helpers for the wanted-level shots: framing, the star FX, the van, blueprint cards, choice wheels.
import { E, V, blurLayer, veil, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, linGrad } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, card, YEL, INK, ink, box, chunky, stamp, toonFace, OUTFIT, grade, SETFN } from './q.js';
import { star, starPath, wanted } from './wanted.js';
export { star, starPath, wanted };

// camera that keeps adult heads (and the stars above them) in frame
export const cm = (z0, z1 = z0 + 0.04, x0 = 0, x1 = x0, extra = 0) => ({ z: [z0, z1], x: [x0, x1], y: [-(z0 - 1) * 240 - 30 - extra, -(z1 - 1) * 240 - 30 - extra] });
// star FX on a cast member: n = number or [[timeKey, n], ...]
export const W = (n, who = 'MAX', o = {}) => ['stars', who, { n, ...o }];
// blueprint card (navy grid, light-blue lines, gold highlights)
export const BP = { bg: '#0e2a4a', grid: '#2a5a8a', line: '#bfe4ff', gold: '#ffd23a', red: '#ff5a5a', green: '#5fd39a', cream: '#f4efe6' };
export function blueprint(id, title, fn, o = {}) {
  auto(id, { draw(g, t, info) {
    const k = t / info.dur; g.fillStyle = linGrad(g, 0, 0, 0, E.H, ['#0a1e38', BP.bg, '#0a1e38']); g.fillRect(0, 0, E.W, E.H);
    g.save(); const off = (t * 12) % 60; g.strokeStyle = alpha(BP.grid, 0.45); g.lineWidth = 1.5; for (let x = -60 + off; x < E.W; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, E.H); g.stroke(); } for (let y = -60 + off; y < E.H; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(E.W, y); g.stroke(); } g.restore();
    glow(g, E.W / 2, E.H / 2, 900, '#3a8ad8', 0.15);
    if (title) { const a = ease.out(prog(t, 0, 0.3)); text(g, title, E.W / 2, 110, { size: 58, color: BP.cream, font: FONTS.title, alpha: a, spacing: 3, glow: 14, glowColor: alpha('#8ad0ff', 0.5) }); seg(g, [[E.W / 2 - 300 * a, 160], [E.W / 2 + 300 * a, 160]], 3, alpha(BP.gold, 0.8)); }
    g.save(); const z = 1 + 0.04 * ease.inOut(k); g.translate(E.W / 2, E.H / 2 + 40); g.scale(z, z); fn(g, t, info, k); g.restore();
    FX.dust(g, t, { count: 20, color: '#bfe4ff', a: 0.2 }); grade(g, null, t, 1);
  }, anchors: o.anchors });
}
// line-art icons for blueprint
export function bpEye(g, x, y, s = 1, c = BP.line) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.moveTo(-90, 0); g.quadraticCurveTo(0, -80, 90, 0); g.quadraticCurveTo(0, 80, -90, 0); g.stroke(); g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke(); circle(g, 0, 0, 12, c); g.restore(); }
export function bpBrain(g, x, y, s = 1, c = BP.line) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 90, 70, 0, 0, 7); g.stroke(); for (const [a, b] of [[[-50, -50], [-30, 30]], [[0, -68], [10, 60]], [[50, -50], [40, 30]]]) { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(a[0] + 30, (a[1] + b[1]) / 2, ...b); g.stroke(); } g.restore(); }
export function bpCam(g, x, y, s = 1, c = BP.line) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.lineWidth = 6; g.strokeRect(-100, -60, 150, 120); g.beginPath(); g.moveTo(50, -20); g.lineTo(110, -50); g.lineTo(110, 50); g.lineTo(50, 20); g.stroke(); circle(g, -60, -80, 18, 'transparent'); g.beginPath(); g.arc(-60, -85, 22, 0, 7); g.arc(0, -85, 22, 0, 7); g.stroke(); g.restore(); }
export function bpPerson(g, x, y, s = 1, c = BP.line, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(0, -150, 34, 0, 7); g.stroke(); seg(g, [[0, -116], [0, -40]], 7, c); seg(g, [[0, -40], [-30, 30]], 7, c); seg(g, [[0, -40], [30, 30]], 7, c); seg(g, [[0, -100], [-40, -50]], 7, c); seg(g, [[0, -100], [o.arm ? 50 : 40, o.arm ? -140 : -50]], 7, c); if (o.cap) { g.beginPath(); g.moveTo(-36, -170); g.lineTo(46, -172); g.stroke(); } g.restore(); }
// tick / cross marks
export function tick(g, x, y, s, p = 1, c = BP.green) { const k = ease.outBack(clamp(p)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k * s, k * s); circle(g, 0, 0, 40, c); seg(g, [[-18, 0], [-4, 16], [20, -16]], 10, '#fff'); g.restore(); }
export function cross(g, x, y, s, p = 1, c = BP.red) { const k = ease.outBack(clamp(p)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k * s, k * s); circle(g, 0, 0, 40, c); seg(g, [[-16, -16], [16, 16]], 10, '#fff'); seg(g, [[16, -16], [-16, 16]], 10, '#fff'); g.restore(); }
// counter number that ticks up between t0 and t1
export const count = (t, t0, t1, v, dec = 0) => (v * ease.out(prog(t, t0, t1))).toFixed(dec);
// a glowing label pill
export function pill(g, x, y, str, o = {}) { const { size = 40, color = YEL, bg = 'rgba(10,12,24,.85)', a = 1 } = o; g.save(); g.globalAlpha *= a; g.font = `900 ${size}px Nunito`; const w = g.measureText(str).width + size * 1.2; rr(g, x - w / 2, y - size * 0.85, w, size * 1.7, size * 0.85); g.fillStyle = bg; g.fill(); g.strokeStyle = color; g.lineWidth = 4; g.stroke(); text(g, str, x, y + 2, { size, color, font: FONTS.ui, weight: 900 }); g.restore(); }
// VHS/rewind lines overlay
export function rewind(g, t, a = 1) { g.save(); g.globalAlpha = a; const R = rng(Math.floor(t * 20)); for (let i = 0; i < 14; i++) { const y = R() * E.H, h = 4 + R() * 20; g.fillStyle = alpha(i % 2 ? '#ffffff' : '#8ad0ff', 0.12 + R() * 0.15); g.fillRect(0, y, E.W, h); } g.fillStyle = alpha('#000', 0.15); g.fillRect(0, 0, E.W, E.H); text(g, '◀◀ REWIND', 150, 100, { size: 46, color: '#fff', font: FONTS.ui, weight: 900, align: 'left' }); g.restore(); }
// red/blue siren wash (screen space)
export function sirenWash(g, t, amt = 1) { const ph = Math.floor(t * 4) % 2; g.save(); g.globalCompositeOperation = 'lighter'; glow(g, ph ? E.W * 0.1 : E.W * 0.9, E.H * 0.15, 900, ph ? '#ff2a3a' : '#2a5aff', 0.35 * amt); g.restore(); }
// letterbox-free arcade HUD meter in the top-right corner
export function hud(g, t, n, o = {}) { const x = o.x ?? E.W - 300, y = o.y ?? 90; g.save(); rr(g, x - 250, y - 50, 500, 100, 20); g.fillStyle = 'rgba(10,12,24,.6)'; g.fill(); wanted(g, x, y, 32, n, t, { slots: true, popT: o.popT != null && o.popT >= 0 ? o.popT : null, flash: n >= 3 }); g.restore(); }
