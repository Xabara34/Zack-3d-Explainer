// sets/sets4.js — the GTA-rules week: parking-garage roof (night), Max's bedroom (day/night), schoolyard, Mrs. Okafor's
// building (outside) and stairwell, skate park, hospital room, waiting room, construction site with crane.
// Each: fn(g, t, cam, o) -> { GY, CX, M }.
import { E, V, mood, layer, backdrop, rr, seg, circle, poly, linGrad, glow, alpha, shade, text, FONTS, rng, lerp, clamp } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { ink, box, GYf, room } from './sets.js';
import { noahroom } from './sets2.js';
import { marker } from '../lib/hud.js';

const INK = '#0a0a10';
const SKY = { day: ['#5aa8e8', '#a8d4f8', '#f2f6ff'], dusk: ['#2a2a6a', '#b85a8a', '#ffb070'], night: ['#060a1e', '#111a40', '#22285a'] };

// ---------------- ROOF (night parking garage, the gap, the next roof) ----------------
// o: { edgeX (our parapet x offset), marker (bool / alpha), doorOpen (0..1), price (bool) }
export function roof(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2, ex = CX + (o.edgeX ?? 560);
  layer(g, cam, 0.08, (g) => { backdrop(g, SKY.night); FX.stars(g, t, { count: 160 }); FX.moon(g, CX - 700, GY - 1050, 54); });
  layer(g, cam, 0.25, (g) => FX.skyline(g, { x: -E.W * 1.5, y: GY + 120, w: E.W * 4, minH: 300, maxH: 900, color: '#141838', windowColor: '#ffcf7a', lit: 0.5, seed: 31 }));
  layer(g, cam, 0.4, (g) => { FX.skyline(g, { x: -E.W * 1.5, y: GY + 300, w: E.W * 4, minH: 200, maxH: 700, color: '#1c2048', windowColor: '#ffd890', lit: 0.45, seed: 33 }); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, CX, GY + 200, 1400, '#ff9a5a', 0.12); g.restore(); });
  // the next roof (lower, across the gap)
  layer(g, cam, 0.8, (g) => { const nx = ex + 380; box(g, nx, GY + 60, 1800, 1400, '#2a2c44', 0, 6); g.fillStyle = '#3a3c58'; g.fillRect(nx, GY + 60, 1800, 40);
    for (let r = 0; r < 6; r++) for (let k = 0; k < 6; k++) { const lit = (r * 5 + k * 3) % 4 === 0; g.fillStyle = lit ? '#ffcf7a' : '#1a1c30'; g.fillRect(nx + 80 + k * 250, GY + 180 + r * 180, 120, 100); }
    box(g, nx + 900, GY - 60, 220, 120, '#3a3c58', 6, 5); seg(g, [[nx + 1300, GY + 60], [nx + 1300, GY - 260]], 6, '#2a2a30'); circle(g, nx + 1300, GY - 270, 10, Math.floor(t * 2) % 2 ? '#ff3a3a' : '#5a1a1a');
    const ma = typeof o.marker === 'function' ? o.marker(t) : o.marker === false ? 0 : (typeof o.marker === 'number' ? o.marker : 1); if (ma > 0) marker(g, nx + 420, GY + 70, t, 0.8, ma); });
  // our roof: concrete deck, painted lines, stairwell hut (left), parapet at the edge
  layer(g, cam, 0.92, (g) => {
    const dx = CX + (o.doorX ?? -820);
    box(g, dx - 260, GY - 520, 520, 520, '#4a4c62', 4, 6); g.fillStyle = '#3a3c50'; g.fillRect(dx - 260, GY - 540, 520, 30);
    const op = clamp(typeof o.doorOpen === 'function' ? o.doorOpen(t) : (o.doorOpen ?? 0)); box(g, dx - 90, GY - 330, 180, 330, '#5a6a8a', 4, 5); if (op > 0) { g.fillStyle = '#ffe0a0'; g.fillRect(dx - 86, GY - 326, 172 * op, 326); g.save(); g.globalCompositeOperation = 'lighter'; FX.pool(g, dx + 200 * op, GY + 60, 500 * op, 90, '#ffd090', 0.4 * op); glow(g, dx, GY - 160, 300, '#ffc070', 0.35 * op); g.restore(); }
    text(g, 'P5', dx, GY - 430, { size: 54, color: '#ffd23a', font: FONTS.title, stroke: 6, strokeColor: INK });
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#5a5c70', '#34364a']); g.beginPath(); g.moveTo(-E.W, GY); g.lineTo(ex, GY); g.lineTo(ex, E.H * 2); g.lineTo(-E.W, E.H * 2); g.fill();
    g.strokeStyle = alpha('#f2efe6', 0.6); g.lineWidth = 6; for (let k = -6; k < 4; k++) { const x = CX + k * 300; if (x > ex - 40) continue; g.beginPath(); g.moveTo(x, GY + 20); g.lineTo(x - 120, GY + 400); g.stroke(); }
    box(g, ex - 40, GY - 90, 60, E.H, '#6a6c80', 4, 5); g.fillStyle = '#7a7c92'; g.fillRect(ex - 40, GY - 90, 60, 16);
    FX.lampPost(g, CX - 200, GY + 10, 560, { light: '#ffd090', a: 0.18 }); FX.pool(g, CX - 160, GY + 40, 500, 80, '#ffd090', 0.25);
  });
  FX.dust(g, t, { count: 24, color: '#cfd8ff', a: 0.25 });
  return { GY, CX, M, ex };
}

// ---------------- BEDROOM ----------------
export function bedroom(g, t, cam, o = {}) { return noahroom(g, t, cam, { night: o.night ?? false, bedX: o.bedX ?? -300, doorX: 900, ...o }); }

// ---------------- SCHOOLYARD (day) ----------------
// o: { wallX, benchX, wallH }
export function school(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, SKY.day); FX.sun(g, CX + 900, GY - 1000, 70); FX.clouds(g, { y: GY - 1050, h: 260, color: '#fff', a: 0.5, seed: 6 }); });
  layer(g, cam, 0.4, (g) => { g.fillStyle = '#b8584a'; g.fillRect(-E.W, GY - 820, E.W * 3, 820); g.strokeStyle = alpha('#6a2a20', 0.35); g.lineWidth = 3;
    for (let y = GY - 820, r = 0; y < GY; y += 36, r++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); }
    for (let i = -6; i <= 6; i++) box(g, CX + i * 360 - 110, GY - 700, 220, 220, '#bfe0f6', 4, 6);
    box(g, CX - 420, GY - 900, 840, 120, '#2a4a8a', 10, 6); text(g, 'RIVERSIDE SCHOOL', CX, GY - 838, { size: 60, color: '#fff', font: FONTS.title });
    box(g, CX - 150, GY - 360, 300, 360, '#3a5a8a', 6, 6); for (let i = -6; i <= 6; i++) FX.tree(g, CX + i * 700 + 300, GY, 1.5, '#3a7a4a'); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#6aa85a', '#3a7a3a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    g.fillStyle = '#c8c0b0'; g.fillRect(-E.W, GY, E.W * 3, 26);
    if (o.wallX !== null) { const wx = CX + (o.wallX ?? 360), wh = o.wallH ?? 230; box(g, wx - 260, GY - wh, 520, wh, '#c86a50', 4, 6); g.strokeStyle = alpha('#6a2a20', 0.45); g.lineWidth = 3; for (let y = GY - wh + 36, r = 0; y < GY; y += 36, r++) { g.beginPath(); g.moveTo(wx - 258, y); g.lineTo(wx + 258, y); g.stroke(); for (let x = wx - 258 + (r % 2) * 40; x < wx + 258; x += 80) { g.beginPath(); g.moveTo(x, y - 36); g.lineTo(x, y); g.stroke(); } } box(g, wx - 280, GY - wh - 20, 560, 26, '#a85a44', 4, 5); }
    if (o.benchX != null) { const bx = CX + o.benchX; box(g, bx - 280, GY - 120, 560, 26, '#a86a3a', 6); box(g, bx - 280, GY - 260, 560, 26, '#a86a3a', 6); for (const d of [-1, 1]) seg(g, [[bx + d * 240, GY - 260], [bx + d * 240, GY]], 12, INK); } });
  FX.dust(g, t, { count: 18, color: '#fff', a: 0.2 });
  return { GY, CX, M };
}

// ---------------- MRS. OKAFOR'S BUILDING (outside, day) ----------------
// o: { marker, doorX, time ('day'|'golden') }
export function okafor(g, t, cam, o = {}) {
  const gold = o.time === 'golden', M = mood(gold ? 'golden' : 'day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, gold ? ['#6b5a8e', '#e89a6a', '#f9d49c'] : SKY.day); FX.clouds(g, { y: GY - 1100, h: 260, color: '#fff', a: 0.45, seed: 12 }); });
  layer(g, cam, 0.35, (g) => FX.skyline(g, { x: -E.W * 1.5, y: GY - 400, w: E.W * 4, minH: 200, maxH: 600, color: gold ? '#8a6a8a' : '#8aa8d0', windowColor: '#eef4ff', lit: 0.2, seed: 14 }));
  layer(g, cam, 0.6, (g) => { g.fillStyle = '#9a5a40'; g.fillRect(-E.W, GY - 1100, E.W * 3, 1100); g.strokeStyle = alpha('#4a2414', 0.4); g.lineWidth = 3; for (let y = GY - 1100; y < GY; y += 40) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); }
    for (let i = -5; i <= 5; i++) for (let r = 0; r < 3; r++) { if (i === 0 && r === 2) continue; box(g, CX + i * 330 - 90, GY - 1020 + r * 280, 180, 200, '#cfe4f6', 4, 5); g.fillStyle = '#e07a5a'; g.fillRect(CX + i * 330 - 100, GY - 830 + r * 280, 200, 16); }
    const dx = CX + (o.doorX ?? 0); box(g, dx - 160, GY - 470, 320, 470, '#2f7a4a', 8, 6); box(g, dx - 120, GY - 430, 240, 120, '#bfe4ff', 6, 4); circle(g, dx + 110, GY - 230, 14, '#f2c21a'); text(g, '14', dx, GY - 510, { size: 46, color: '#fff', font: FONTS.title, stroke: 6, strokeColor: INK });
    for (let k = 0; k < 3; k++) box(g, dx - 260 + k * 20, GY - 90 + k * 30, 520 - k * 40, 34, '#b8b0a4', 2, 4);
    for (const px of [-600, 600]) { box(g, dx + px - 70, GY - 140, 140, 140, '#c8a070', 10, 5); for (let k = 0; k < 4; k++) circle(g, dx + px + Math.cos(k * 1.6) * 50, GY - 190 - k * 12, 36, ['#e04a6a', '#f2c21a', '#4a9a5a', '#ff8ab0'][k]); }
    if (o.marker) marker(g, dx, GY - 10, t, 0.9, typeof o.marker === 'number' ? o.marker : 1); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#c8c0b0'; g.fillRect(-E.W, GY, E.W * 3, 90); g.fillStyle = '#4a4a56'; g.fillRect(-E.W, GY + 90, E.W * 3, E.H * 2); });
  FX.dust(g, t, { count: 16, color: '#fff', a: 0.2 });
  return { GY, CX, M };
}

// ---------------- STAIRWELL ----------------
// o: { floor (number on the wall), door (top-right door) }
export function stairs(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: 'interiorWarm', wall: '#d8c8a8', wain: '#8a6a4a', floor: '#7a6a5a', boards: false, sky: 'day', windows: [{ x: -700, y: 520, w: 260, h: 320 }],
    back: (g, GY, M, CX) => { const sx = CX - 1200; g.fillStyle = '#a89878'; g.beginPath(); g.moveTo(sx, GY); for (let k = 0; k < 12; k++) { g.lineTo(sx + k * 200, GY - k * 80); g.lineTo(sx + (k + 1) * 200, GY - k * 80); } g.lineTo(sx + 2400, GY); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
      g.strokeStyle = '#5a3a2a'; g.lineWidth = 12; g.beginPath(); g.moveTo(sx, GY - 260); g.lineTo(sx + 2400, GY - 260 - 960); g.stroke(); for (let k = 0; k < 12; k++) seg(g, [[sx + k * 200 + 100, GY - k * 80 - 40], [sx + k * 200 + 100, GY - 260 - k * 80 - 40]], 5, '#5a3a2a');
      const fl = o.floor ?? 3; box(g, CX + 500, GY - 820, 140, 140, '#2a4a8a', 10, 5); text(g, String(fl), CX + 570, GY - 750, { size: 90, color: '#fff', font: FONTS.title });
      if (o.door !== false) { box(g, CX + 760, GY - 560, 280, 560, '#2f7a4a', 6, 6); circle(g, CX + 800, GY - 280, 14, '#f2c21a'); text(g, '3B', CX + 900, GY - 600, { size: 40, color: INK, font: FONTS.title }); }
      glow(g, CX, GY - 900, 500, '#fff0c8', 0.25); } });
  return r;
}

// ---------------- SKATE PARK (day) ----------------
// o: { railX, grey }
export function skate(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, SKY.day); FX.sun(g, CX - 800, GY - 1000, 70); FX.clouds(g, { y: GY - 1100, h: 260, color: '#fff', a: 0.5, seed: 22 }); });
  layer(g, cam, 0.35, (g) => FX.skyline(g, { x: -E.W * 1.5, y: GY - 300, w: E.W * 4, minH: 200, maxH: 640, color: '#8aa8d0', windowColor: '#eef4ff', lit: 0.2, seed: 23 }));
  layer(g, cam, 0.6, (g) => { for (let i = -6; i <= 6; i++) FX.tree(g, CX + i * 520, GY - 60, 1.6, '#3a7a4a'); g.strokeStyle = '#8a8e9a'; g.lineWidth = 4; for (let x = -E.W; x < E.W * 2; x += 30) seg(g, [[x, GY - 60], [x, GY - 300]], 3, '#8a8e9a'); seg(g, [[-E.W, GY - 300], [E.W * 2, GY - 300]], 6, '#6a6e7a');
    const gx = CX + 200; box(g, gx - 500, GY - 260, 1000, 220, '#5a6a8a', 6, 5); const R = rng(4); for (let k = 0; k < 6; k++) text(g, ['SK8', 'GO!', 'WOW', '★', 'RIP', 'YO'][k], gx - 420 + k * 170, GY - 150 + (R() - 0.5) * 40, { size: 60 + R() * 30, color: ['#ff4a8a', '#ffd23a', '#4ad0ff', '#7aff6a', '#ff8a3a', '#c87aff'][k], font: FONTS.title, stroke: 6, strokeColor: INK }); });
  layer(g, cam, 0.85, (g) => { const qx = CX - 820; g.fillStyle = '#b8b4ac'; g.beginPath(); g.moveTo(qx - 600, GY - 620); g.lineTo(qx - 400, GY - 620); g.quadraticCurveTo(qx - 380, GY, qx + 300, GY); g.lineTo(qx - 600, GY); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); seg(g, [[qx - 600, GY - 630], [qx - 380, GY - 630]], 12, '#6a6e7a');
    g.fillStyle = '#a8a49c'; g.fillRect(qx - 600, GY - 620, 200, 620); text(g, 'HIGH RAMP', qx - 500, GY - 680, { size: 34, color: '#ffd23a', font: FONTS.title, stroke: 6, strokeColor: INK }); });
  layer(g, cam, 0.92, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#c8c4bc', '#8a8680']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.strokeStyle = alpha(INK, 0.15); g.lineWidth = 2; for (let x = -E.W; x < E.W * 2; x += 240) { g.beginPath(); g.moveTo(x, GY); g.lineTo(CX + (x - CX) * 2, GY + 500); g.stroke(); }
    const rx = CX + (o.railX ?? 300); seg(g, [[rx - 260, GY - 120], [rx + 260, GY - 120]], 14, '#c8ccd4'); for (const d of [-1, 1]) seg(g, [[rx + d * 220, GY - 120], [rx + d * 220, GY + 20]], 10, '#6a6e7a'); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(rx - 260, GY - 128); g.lineTo(rx + 260, GY - 128); g.stroke(); });
  FX.dust(g, t, { count: 18, color: '#fff', a: 0.2 });
  return { GY, CX, M };
}
export function board(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ink(g, () => rr(g, -110, -12, 220, 24, 12), '#e04a3a', 5); circle(g, -70, 18, 14, INK); circle(g, 70, 18, 14, INK); g.restore(); }

// ---------------- HOSPITAL ROOM ----------------
// o: { bedX, beat (monitor) }
export function hospital(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: 'interiorCool', wall: '#cfe6e6', wain: '#7ab8b8', floor: '#c8ccd4', boards: false, sky: 'day', windows: [{ x: 650, y: 440, w: 380, h: 360, blinds: 30 }],
    back: (g, GY, M, CX) => { const mx = CX + (o.bedX ?? -260) - 520; seg(g, [[mx, GY], [mx, GY - 640]], 10, '#8a8e9a'); box(g, mx - 140, GY - 820, 280, 200, '#1a2430', 12, 6);
      g.save(); g.strokeStyle = '#5fe39a'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, x = mx - 120 + u * 240, ph = (u * 2 + t * 1.2) % 1; const y = GY - 720 - (ph > 0.45 && ph < 0.5 ? 60 : ph > 0.5 && ph < 0.55 ? -30 : 0) * (o.flat ? 0 : 1); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
      g.fillStyle = alpha('#8ad0d0', 0.6); g.fillRect(CX + 200, GY - 900, 30, 900); for (let k = 0; k < 6; k++) { ink(g, () => rr(g, CX + 200 + k * 60, GY - 900, 60, 860, 20), alpha('#a8dcd8', 0.85), 3); }
      box(g, CX - 900, GY - 780, 220, 160, '#fff', 6, 4); text(g, '+', CX - 790, GY - 700, { size: 120, color: '#e04a3a', font: FONTS.title }); } });
  layer(g, cam, 0.97, (g) => { const bx = E.W / 2 + (o.bedX ?? -260); box(g, bx - 380, r.GY - 230, 760, 80, '#e8eef4', 14, 6); box(g, bx - 380, r.GY - 300, 200, 90, '#ffffff', 30, 5); box(g, bx - 400, r.GY - 420, 40, 420, '#9aa4b0', 8, 5); box(g, bx + 360, r.GY - 330, 40, 330, '#9aa4b0', 8, 5); seg(g, [[bx - 360, r.GY - 300], [bx + 360, r.GY - 300]], 6, '#9aa4b0'); for (const d of [-300, 300]) circle(g, bx + d, r.GY - 20, 22, INK); seg(g, [[bx - 340, r.GY - 150], [bx + 340, r.GY - 150]], 10, '#9aa4b0'); });
  return r;
}

// ---------------- HOSPITAL WAITING ROOM ----------------
export function waiting(g, t, cam, o = {}) {
  const flick = (Math.floor(t * 7) % 9 === 0) ? 0.6 : 1;
  const r = room(g, t, cam, { mood: 'interiorCool', wall: '#c8d8e0', wain: '#6a8aa0', floor: '#b8bcc8', boards: false, sky: 'night', windows: [],
    back: (g, GY, M, CX) => { box(g, CX - 300, GY - 900, 600, 100, '#2a4a8a', 10, 5); text(g, 'WAITING ROOM', CX, GY - 848, { size: 50, color: '#fff', font: FONTS.title });
      FX.clock(g, CX + 600, GY - 760, 80, o.clockT ?? t, { speed: o.clockSpeed ?? 1 }); g.save(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(CX + 600, GY - 760, 80, 0, 7); g.stroke(); g.restore();
      box(g, CX - 1000, GY - 620, 240, 620, '#c83a3a', 10, 6); for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) box(g, CX - 970 + j * 70, GY - 580 + k * 90, 56, 70, ['#ffd23a', '#4ad0ff', '#7aff6a'][(k + j) % 3], 6, 3);
      g.save(); g.globalCompositeOperation = 'lighter'; box(g, CX - 400, GY - 1010, 800, 30, '#f2f8ff', 10, 4); glow(g, CX, GY - 900, 900, '#dfeeff', 0.25 * flick); g.restore(); } });
  layer(g, cam, 0.95, (g) => { for (let k = -3; k <= 3; k++) { const cx = E.W / 2 + k * 260 + 120; box(g, cx - 100, r.GY - 200, 200, 30, '#3a8ad8', 10, 5); box(g, cx - 90, r.GY - 380, 180, 190, '#3a8ad8', 30, 5); seg(g, [[cx - 80, r.GY - 170], [cx - 80, r.GY]], 8, '#5a5e6a'); seg(g, [[cx + 80, r.GY - 170], [cx + 80, r.GY]], 8, '#5a5e6a'); } });
  return r;
}

// ---------------- CONSTRUCTION SITE (dusk) + CRANE ----------------
// o: { towerX, marker, sway }
export function crane(g, t, cam, o = {}) {
  const M = mood('dusk'), GY = GYf(), CX = E.W / 2, tx = CX + (o.towerX ?? 300);
  layer(g, cam, 0.1, (g) => { backdrop(g, ['#2a2a6a', '#8a4a7a', '#e88a6a', '#ffc890']); FX.stars(g, t, { count: 40 }); });
  layer(g, cam, 0.3, (g) => FX.skyline(g, { x: -E.W * 1.5, y: GY - 200, w: E.W * 4, minH: 200, maxH: 700, color: '#3a2a5a', windowColor: '#ffd59a', lit: 0.4, seed: 41 }));
  layer(g, cam, 0.7, (g) => { const sway = (o.sway ?? 0) * Math.sin(t * 2.2) * 0.02, top = GY - 1600; g.save(); g.translate(tx, GY); g.rotate(sway); g.translate(-tx, -GY);
    g.strokeStyle = '#f2c21a'; g.lineWidth = 10; for (const d of [-60, 60]) seg(g, [[tx + d, GY], [tx + d, top]], 14, '#f2c21a'); for (let y = GY; y > top; y -= 100) { seg(g, [[tx - 60, y], [tx + 60, y - 100]], 6, '#d8a810'); seg(g, [[tx - 60, y], [tx + 60, y]], 6, '#d8a810'); }
    g.strokeStyle = INK; g.lineWidth = 3; for (const d of [-60, 60]) { g.beginPath(); g.moveTo(tx + d, GY); g.lineTo(tx + d, top); g.stroke(); }
    box(g, tx - 1500, top - 60, 2400, 70, '#f2c21a', 4, 5); for (let x = tx - 1500; x < tx + 900; x += 100) seg(g, [[x, top - 60], [x + 50, top + 10]], 4, '#d8a810');
    box(g, tx - 90, top - 160, 180, 110, '#e0e4ea', 8, 5); seg(g, [[tx - 900, top + 10], [tx - 900, top + 500]], 3, '#2a2a30'); box(g, tx - 960, top + 500, 120, 40, '#2a2a30', 4, 3);
    if (o.marker) marker(g, tx - 600, top - 60, t, 0.7, typeof o.marker === 'number' ? o.marker : 1); g.restore(); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#8a6a4a', '#5a4030']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    for (let x = -E.W; x < E.W * 2; x += 300) { box(g, x, GY - 260, 280, 200, alpha('#c8ccd4', 0.6), 2, 3); } seg(g, [[-E.W, GY - 260], [E.W * 2, GY - 260]], 5, '#8a8e9a');
    for (const [x, c] of [[-700, '#ff8a3a'], [-500, '#ff8a3a'], [900, '#ff8a3a']]) poly(g, [[CX + x, GY - 110], [CX + x + 40, GY], [CX + x - 40, GY]], c);
    FX.lampPost(g, CX - 950, GY + 10, 520, { light: '#ffd090', a: 0.2 }); });
  if (o.wind) FX.speedLines(g, t, { count: 30, a: 0.12 * o.wind });
  FX.dust(g, t, { count: 22, color: '#ffc890', a: 0.25 });
  return { GY, CX, M, tx };
}

export const SETFN4 = { roof, bedroom, school, okafor, stairs, skate, hospital, waiting, crane };
export const MOODS4 = { roof: 'night', bedroom: 'interiorWarm', school: 'day', okafor: 'day', stairs: 'interiorWarm', skate: 'day', hospital: 'interiorCool', waiting: 'interiorCool', crane: 'dusk' };
