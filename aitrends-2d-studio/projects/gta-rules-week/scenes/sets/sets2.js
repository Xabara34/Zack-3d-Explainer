// sets/sets2.js — the rest of the world: Hailey's room, Bug's room, living room, kitchens, grocery, bathroom, Halloween street,
// movies, TV studio, cafeteria, football field, cemetery, porch, county fair, car, old house, doctor, playground, church, back room,
// reception, memory paper. Each: fn(g, t, cam, o) -> { GY, CX, M }.
import { E, V, mood, layer, backdrop, rr, seg, circle, ring, poly, linGrad, glow, alpha, shade, mix, text, FONTS, rng, lerp, clamp } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { room, ink, box, crowdAt, GYf, changingTable } from './sets.js';
import * as C from '../cast.js';

const INK = '#0a0a10';
const CROWD_O = [C.BOY, C.GIRL, C.BOY2, C.JADA, C.GIRL2, C.BRIANNA, C.TYLER, C.DAD, C.MOM, C.FIRSTMOM, C.KIDX];
export const crowdList = (n, x0, dx, y, o = {}) => Array.from({ length: n }, (_, i) => ({ x: x0 + i * dx, y, s: o.s || 1.4, f: o.f ?? (i % 2 ? -1 : 1), o: CROWD_O[(i * 7 + (o.seed || 0)) % CROWD_O.length], pose: o.pose || 'stand', e: o.e || 'neutral', dim: o.dim ?? true, look: o.look }));

// ---- furniture helpers ----
export function bedDraw(g, x, GY, w = 620, c = '#c86aa0', pillow = '#f6eef2', head = 'L') {
  const hx = head === 'L' ? x - w / 2 : x + w / 2 - 40;
  box(g, hx, GY - 330, 40, 330, '#f2ece0', 8);
  box(g, x - w / 2, GY - 150, w, 110, '#f2ece0', 8);
  ink(g, () => rr(g, x - w / 2 + 10, GY - 210, w - 20, 80, 30), c, 5);
  ink(g, () => rr(g, head === 'L' ? x - w / 2 + 50 : x + w / 2 - 210, GY - 240, 160, 60, 26), pillow, 5);
  g.fillStyle = alpha('#fff', 0.25); for (let k = 0; k < 6; k++) circle(g, x - w / 2 + 140 + k * 80, GY - 170, 8, alpha('#fff', 0.35));
  return GY - 200;
}
export function couch(g, x, GY, w = 900, c = '#5a7ab0') {
  ink(g, () => rr(g, x - w / 2, GY - 330, w, 170, 40), shade(c, -0.12), 6);
  ink(g, () => rr(g, x - w / 2 - 50, GY - 230, 110, 200, 40), c, 6); ink(g, () => rr(g, x + w / 2 - 60, GY - 230, 110, 200, 40), c, 6);
  ink(g, () => rr(g, x - w / 2 + 40, GY - 190, w - 80, 120, 26), c, 6);
  for (let k = 1; k < 3; k++) seg(g, [[x - w / 2 + 40 + k * (w - 80) / 3, GY - 186], [x - w / 2 + 40 + k * (w - 80) / 3, GY - 120]], 3, alpha(INK, 0.4));
  seg(g, [[x - w / 2 + 10, GY - 30], [x - w / 2 + 10, GY]], 10, INK); seg(g, [[x + w / 2 - 10, GY - 30], [x + w / 2 - 10, GY]], 10, INK);
  return GY - 190;
}
export function tv(g, x, y, w, h, t, content = 'cartoon') {
  box(g, x - w / 2 - 14, y - 14, w + 28, h + 28, '#16161e', 10, 6);
  g.save(); g.beginPath(); g.rect(x - w / 2, y, w, h); g.clip();
  if (content === 'cartoon') { g.fillStyle = '#4ab0e8'; g.fillRect(x - w / 2, y, w, h); circle(g, x + w * 0.2, y + h * 0.35, h * 0.18, '#ffd84a'); g.fillStyle = '#4ac06a'; g.fillRect(x - w / 2, y + h * 0.72, w, h); circle(g, x - w * 0.15 + Math.sin(t * 3) * 30, y + h * 0.6, h * 0.14, '#ff8ab0'); }
  else if (content === 'dog') { g.fillStyle = '#f2d8a0'; g.fillRect(x - w / 2, y, w, h); circle(g, x, y + h * 0.55, h * 0.3, '#c8904a'); circle(g, x - h * 0.1, y + h * 0.5, h * 0.05, INK); circle(g, x + h * 0.1, y + h * 0.5, h * 0.05, INK); for (const d of [-1, 1]) ink(g, () => { g.beginPath(); g.ellipse(x + d * h * 0.3, y + h * 0.45, h * 0.1, h * 0.2, d * 0.4, 0, 7); }, '#8a5a2a', 3); }
  else if (content === 'kart') { g.fillStyle = '#7ac0f0'; g.fillRect(x - w / 2, y, w, h); g.fillStyle = '#5a5a66'; poly(g, [[x - w * 0.1, y + h * 0.5], [x + w * 0.1, y + h * 0.5], [x + w * 0.5, y + h], [x - w * 0.5, y + h]], '#5a5a66'); g.fillStyle = '#4ac06a'; g.fillRect(x - w / 2, y + h * 0.48, w, 6);
    for (const [dx, c] of [[-0.18, '#3ac04a'], [0.16, '#e04a3a']]) { const kx = x + dx * w + Math.sin(t * 2 + dx * 9) * 20, ky = y + h * 0.78; box(g, kx - 40, ky - 18, 80, 30, c, 10, 4); circle(g, kx, ky - 30, 18, c === '#3ac04a' ? '#6ae06a' : '#f2c21a'); } }
  else if (content === 'scary') { g.fillStyle = '#2a0a0a'; g.fillRect(x - w / 2, y, w, h); circle(g, x, y + h * 0.45, h * 0.25, '#e0e0e0'); circle(g, x - h * 0.08, y + h * 0.42, h * 0.05, '#e02020'); circle(g, x + h * 0.08, y + h * 0.42, h * 0.05, '#e02020'); }
  else if (content === 'shark') { g.fillStyle = '#4ad0f0'; g.fillRect(x - w / 2, y, w, h); ink(g, () => { g.beginPath(); g.ellipse(x, y + h * 0.55, w * 0.25, h * 0.18, 0, 0, 7); }, '#f2c21a', 4); poly(g, [[x - 10, y + h * 0.4], [x + 20, y + h * 0.2], [x + 30, y + h * 0.42]], '#f2c21a'); }
  g.restore(); glow(g, x, y + h / 2, w, '#9fd8ff', 0.18);
}
export function table(g, x, GY, w = 700, top = '#a8744a', h = 150) { ink(g, () => rr(g, x - w / 2, GY - h, w, 26, 8), top, 6); seg(g, [[x - w / 2 + 50, GY - h + 20], [x - w / 2 + 50, GY]], 12, shade(top, -0.4)); seg(g, [[x + w / 2 - 50, GY - h + 20], [x + w / 2 - 50, GY]], 12, shade(top, -0.4)); return GY - h; }
export function highChair(g, x, GY) { seg(g, [[x - 60, GY], [x - 30, GY - 260]], 10, '#f2ece0'); seg(g, [[x + 60, GY], [x + 30, GY - 260]], 10, '#f2ece0'); ink(g, () => rr(g, x - 70, GY - 280, 140, 26, 8), '#f2ece0', 5); ink(g, () => rr(g, x + 10, GY - 330, 130, 20, 8), '#8ad0e8', 5); }
export function fridge(g, x, GY, items = []) {
  box(g, x - 140, GY - 760, 280, 760, '#e8ecf0', 18, 6); g.fillStyle = '#c8ccd4'; g.fillRect(x - 140, GY - 500, 280, 8); seg(g, [[x - 110, GY - 700], [x - 110, GY - 560]], 10, '#a8acb4'); seg(g, [[x - 110, GY - 460], [x - 110, GY - 300]], 10, '#a8acb4');
  items.forEach((it, k) => { const ix = x - 40 + (k % 2) * 90, iy = GY - 680 + Math.floor(k / 2) * 150;
    if (it === 'A') { box(g, ix - 40, iy - 50, 80, 100, '#fff', 3, 4); text(g, 'A', ix, iy - 10, { size: 56, color: '#e0302a', font: FONTS.title }); }
    else if (it === 'wedding') { box(g, ix - 70, iy - 50, 140, 100, '#fff', 3, 4); g.fillStyle = '#b8d8f0'; g.fillRect(ix - 62, iy - 42, 124, 84); for (const [dx, c] of [[-32, '#ffffff'], [0, '#ffc61a'], [32, '#5a5a66']]) { circle(g, ix + dx, iy - 10, 13, '#101018'); g.fillStyle = c; g.fillRect(ix + dx - 11, iy + 4, 22, 34); } }
    else { box(g, ix - 34, iy - 26, 68, 52, '#fff', 3, 4); circle(g, ix, iy, 14, ['#e04a3a', '#3a8ae0', '#f2c21a'][k % 3]); }
    circle(g, ix, iy - 48, 7, ['#e04a3a', '#3a8ae0', '#f2c21a'][k % 3]); });
}
export function headstone(g, x, GY, s = 1, name = 'NOAH', sub = '') {
  g.save(); g.translate(x, GY); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.moveTo(-110, 0); g.lineTo(-110, -200); g.arc(0, -200, 110, Math.PI, 0); g.lineTo(110, 0); g.closePath(); }, '#9a9aa6', 6);
  g.fillStyle = alpha('#fff', 0.15); g.fillRect(-100, -280, 30, 270);
  if (name) { text(g, name, 0, -200, { size: 52, color: '#3a3a46', font: FONTS.title }); if (sub) text(g, sub, 0, -140, { size: 22, color: '#4a4a56', font: FONTS.ui, weight: 900 }); }
  g.restore();
}
export function slurpee(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => { g.beginPath(); g.moveTo(-30, -110); g.lineTo(30, -110); g.lineTo(22, 0); g.lineTo(-22, 0); g.closePath(); }, '#f6f6f6', 5); g.fillStyle = '#e04a3a'; g.fillRect(-27, -80, 52, 18); g.fillStyle = '#2a8af0'; g.beginPath(); g.ellipse(0, -112, 34, 18, 0, Math.PI, 0); g.fill(); seg(g, [[6, -124], [20, -170]], 6, '#e04a3a'); g.restore(); }
export function juiceBox(g, x, y, s = 1, face = true) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => rr(g, -50, -150, 100, 150, 6), '#8a3ad0', 5); g.fillStyle = '#b07aff'; g.fillRect(-46, -146, 30, 142); if (face) { circle(g, 0, -86, 30, '#101018'); circle(g, -10, -90, 8, '#fff'); circle(g, 10, -90, 8, '#fff'); seg(g, [[-8, -72], [8, -72]], 3, '#fff'); } text(g, 'BUG', 0, -30, { size: 28, color: '#ffc61a', font: FONTS.title }); seg(g, [[30, -150], [44, -190]], 5, '#f2f2f2'); g.restore(); }
function stringLights(g, x0, x1, y, sag, t, n = 24, seed = 1) { g.strokeStyle = '#2a2a30'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; const x = lerp(x0, x1, u), yy = y + Math.sin(u * Math.PI) * sag; i ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x0, x1, u), yy = y + Math.sin(u * Math.PI) * sag + 10, c = ['#ffd86a', '#ff8ab0', '#8ae0ff', '#a8f08a'][(i + seed) % 4]; circle(g, x, yy, 7, c); glow(g, x, yy, 40, c, 0.3 + 0.1 * Math.sin(t * 3 + i)); } }

// ---------------- HAILEY'S ROOM ----------------
export function hroom(g, t, cam, o = {}) {
  const night = o.night, r = room(g, t, cam, { mood: night ? 'night' : 'interiorWarm', wall: night ? '#6a5a8a' : '#e8b8cc', wain: night ? '#5a4a7a' : '#f2e6ea', floor: '#b8906a', sky: night ? 'night' : 'day', light: night ? '#b8c8ff' : '#fff0d8', rug: { c: '#b89ae8', r: 560, x: 100 },
    windows: [{ x: -260, y: 420, w: 380, h: 380, curtain: '#f2a8c8' }],
    pattern: (g, top, GY) => { g.fillStyle = alpha('#fff', 0.18); for (let x = -E.W; x < E.W * 2; x += 90) g.fillRect(x, top, 30, GY - top); },
    back: (g, GY, M, CX) => {
      // fairy lights + posters
      stringLights(g, CX - 1500, CX + 1500, GY - 900, 60, t, 30, 2);
      box(g, CX + 560, GY - 820, 200, 260, '#7ac0e8', 4); text(g, '★', CX + 660, GY - 700, { size: 120, color: '#fff' });
      box(g, CX - 760, GY - 800, 180, 230, '#f2c21a', 4); circle(g, CX - 670, GY - 700, 50, '#ff6a8a');
      // heart mirror with photo
      const mx = CX + 260, my = GY - 620; ink(g, () => { g.beginPath(); g.moveTo(mx, my + 170); g.bezierCurveTo(mx - 260, my - 20, mx - 140, my - 210, mx, my - 90); g.bezierCurveTo(mx + 140, my - 210, mx + 260, my - 20, mx, my + 170); g.closePath(); }, '#f6d0e0', 8);
      ink(g, () => { g.beginPath(); g.moveTo(mx, my + 130); g.bezierCurveTo(mx - 200, my - 10, mx - 110, my - 160, mx, my - 60); g.bezierCurveTo(mx + 110, my - 160, mx + 200, my - 10, mx, my + 130); g.closePath(); }, '#cfe8f6', 4);
      g.fillStyle = alpha('#fff', 0.5); g.fillRect(mx - 70, my - 80, 18, 100);
      const ph = o.mirror ?? 'class'; if (ph) { g.save(); g.translate(mx + 120, my - 90); g.rotate(0.15); box(g, -50, -36, 100, 72, '#fff', 2, 4);
        if (ph === 'class') { g.fillStyle = '#7ab0e0'; g.fillRect(-44, -30, 88, 60); for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) circle(g, -34 + i * 17, -10 + j * 22, 7, '#101018'); circle(g, 34, -10, 7, '#ffc61a'); }
        else if (ph === 'hunter') { g.fillStyle = '#f2a8c8'; g.fillRect(-44, -30, 88, 60); circle(g, -14, 0, 15, '#101018'); circle(g, 16, 0, 15, '#101018'); poly(g, [[6, -16], [16, -30], [26, -16]], '#f2c84a'); }
        else if (ph === 'strip') { g.fillStyle = '#fff'; g.fillRect(-20, -60, 40, 150); for (let k = 0; k < 4; k++) { g.fillStyle = '#f2e0a0'; g.fillRect(-16, -56 + k * 37, 32, 33); circle(g, -6, -40 + k * 37, 7, '#101018'); circle(g, 7, -40 + k * 37, 7, '#101018'); } }
        g.restore(); }
      // dresser under the mirror
      box(g, mx - 220, GY - 320, 440, 320, '#f2ece0', 8); for (let k = 0; k < 3; k++) { box(g, mx - 190, GY - 290 + k * 96, 380, 80, '#e8dfcc', 6, 4); circle(g, mx, GY - 250 + k * 96, 9, '#c8a070'); }
      if (o.boxes) for (let k = 0; k < 3; k++) box(g, CX - 1000 + k * 170, GY - 160 - (k === 1 ? 120 : 0), 160, 130, '#c8a070', 4);
    } });
  const { GY, CX, M } = r;
  if (night && o.stars !== false) layer(g, cam, 0.5, (g) => { const R = rng(3); for (let i = 0; i < 40; i++) { const x = R() * E.W * 2 - E.W / 2, y = R() * (GY - V(950, 1250)) - 300; g.fillStyle = alpha('#c8ffb0', 0.7); g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? 5 : 12; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.fill(); glow(g, x, y, 30, '#c8ffb0', 0.2); } });
  if (o.bed !== false) layer(g, cam, 0.96, (g) => bedDraw(g, CX + (o.bedX ?? -620), GY, 720, night ? '#8a6ac8' : '#c86aa0'));
  if (night) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(70,70,150,.35)'; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  return r;
}
// ---------------- BUG'S ROOM ----------------
export function noahroom(g, t, cam, o = {}) {
  const night = o.night ?? true, r = room(g, t, cam, { mood: night ? 'night' : 'interiorWarm', wall: night ? '#4a6a6a' : '#8ac8a8', wain: night ? '#3a5050' : '#e8f2e0', floor: '#9a7a5a', sky: night ? 'night' : 'day', light: night ? '#b8c8ff' : '#fff0d8',
    windows: [{ x: 420, y: 430, w: 360, h: 380, curtain: '#3a8ad8' }],
    back: (g, GY, M, CX) => {
      for (const [px, c] of [[-760, '#e04a3a'], [-420, '#f2c21a']]) { box(g, CX + px, GY - 820, 200, 250, c, 4); ink(g, () => { g.beginPath(); g.ellipse(CX + px + 100, GY - 680, 60, 40, 0, 0, 7); }, '#5ac06a', 4); circle(g, CX + px + 150, GY - 720, 26, '#5ac06a'); }
      // door (right)
      const dx = CX + (o.doorX ?? 980); box(g, dx - 130, GY - 560, 260, 560, '#c89a6a', 6); circle(g, dx - 90, GY - 280, 14, '#f2c21a');
      if (o.doorOpen) { g.fillStyle = '#ffe8b8'; g.fillRect(dx - 124, GY - 554, 248 * o.doorOpen, 554); }
    } });
  const { GY, CX } = r;
  layer(g, cam, 0.96, (g) => bedDraw(g, CX + (o.bedX ?? -560), GY, 600, '#3a8ad8', '#e8f2ff'));
  if (night) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(70,80,150,.35)'; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  return r;
}
// ---------------- LIVING ROOM ----------------
export function living(g, t, cam, o = {}) {
  const night = o.night, r = room(g, t, cam, { mood: night ? 'night' : 'interiorWarm', wall: night ? '#7a6a5a' : '#e8d2a8', wain: '#b89870', floor: '#8a5a3a', sky: night ? 'night' : 'day', light: night ? '#ffd8a0' : '#fff0d0', rug: { c: '#c86a4a', r: 700 },
    windows: [{ x: -760, y: 420, w: 420, h: 400, curtain: '#a84a3a' }],
    back: (g, GY, M, CX) => {
      // stairs + front door (left), lamp, family photos
      const dx = CX - 1250; box(g, dx - 130, GY - 580, 260, 580, '#8a4a2a', 6); for (let k = 0; k < 2; k++) box(g, dx - 100, GY - 540 + k * 260, 200, 220, '#9a5a3a', 6, 4); circle(g, dx + 90, GY - 290, 14, '#f2c21a');
      for (let k = 0; k < 3; k++) { box(g, CX - 300 + k * 230, GY - 800 + (k % 2) * 40, 170, 130, '#fff', 4, 5); g.fillStyle = ['#f2d0a0', '#a8d0f0', '#c8e8a8'][k]; g.fillRect(CX - 290 + k * 230, GY - 790 + (k % 2) * 40, 150, 110); circle(g, CX - 215 + k * 230, GY - 740 + (k % 2) * 40, 22, '#101018'); }
      seg(g, [[CX + 760, GY], [CX + 760, GY - 520]], 8, '#3a3a40'); ink(g, () => { g.beginPath(); g.moveTo(CX + 700, GY - 520); g.lineTo(CX + 820, GY - 520); g.lineTo(CX + 790, GY - 620); g.lineTo(CX + 730, GY - 620); g.closePath(); }, '#f2e0b0', 5); if (night) glow(g, CX + 760, GY - 560, 300, '#ffd890', 0.4);
      if (o.party) { stringLights(g, CX - 1200, CX + 1200, GY - 880, 80, t, 26); text(g, o.party, CX, GY - 960, { size: 70, color: '#ff6a8a', font: FONTS.title }); for (let k = 0; k < 8; k++) { const bx = CX - 1100 + k * 300, by = GY - 860 + Math.sin(t * 1.5 + k) * 10; seg(g, [[bx, by], [bx + 10, by + 150]], 2, '#888'); ink(g, () => { g.beginPath(); g.ellipse(bx, by, 40, 50, 0, 0, 7); }, ['#ff6a8a', '#ffd84a', '#6ac8ff', '#8ae06a'][k % 4], 4); } }
    } });
  const { GY, CX } = r;
  if (o.tv !== false) layer(g, cam, 0.9, (g) => { const tx = CX + (o.tvX ?? 1050); box(g, tx - 260, GY - 200, 520, 200, '#5a3a2a', 6); tv(g, tx, GY - 560, 480, 280, t, o.tvShow || 'cartoon'); });
  if (o.couch !== false) layer(g, cam, 0.95, (g) => couch(g, CX + (o.couchX ?? -40), GY, o.couchW || 1000, '#5a7ab0'));
  if (night) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(80,70,140,.3)'; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  return r;
}
// ---------------- KITCHEN ----------------
export function kitchen(g, t, cam, o = {}) {
  const old = o.old, r = room(g, t, cam, { mood: 'golden', wall: old ? '#b8d0e8' : '#f2e2b8', wain: old ? '#f2f2f2' : '#e8d8b0', floor: old ? '#8a8a96' : '#c89a6a', sky: o.night ? 'night' : 'golden', light: '#ffe0a8', boards: !old,
    windows: [{ x: -200, y: 520, w: 520, h: 330, cols: 2, rows: 1, curtain: old ? '#e8f0f8' : '#f2c860' }],
    pattern: old ? (g, top, GY) => { g.strokeStyle = alpha('#fff', 0.3); g.lineWidth = 2; for (let x = -E.W; x < E.W * 2; x += 60) { g.beginPath(); g.moveTo(x, GY - 480); g.lineTo(x, GY - 340); g.stroke(); } for (let y = GY - 480; y < GY - 340; y += 60) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); } } : null,
    wainH: 340,
    back: (g, GY, M, CX) => {
      const cab = old ? '#e8e8f0' : '#a86a3a';
      for (let i = -6; i <= 6; i++) { const cx = CX + i * 180; if (cx > CX - 500 && cx < CX + 100) continue; box(g, cx - 82, GY - V(900, 1100), 164, 250, cab, 6, 4); circle(g, cx + 50, GY - V(680, 880), 7, '#e8d8b8'); }
      box(g, -E.W, GY - 360, E.W * 3, 26, old ? '#d8d0c8' : '#f2ece0', 0, 5);
      for (let i = -8; i <= 8; i++) box(g, CX + i * 180 - 80, GY - 330, 160, 300, cab, 4, 4);
      seg(g, [[CX - 200, GY - 360], [CX - 200, GY - 440], [CX - 150, GY - 440]], 9, '#a8a8b0');
      FX.clock(g, CX + 300, GY - V(860, 1060), 50, 9 * 3600 + t * 20, { face: '#fff8e8' });
      if (o.fridge !== false) fridge(g, CX + 960, GY, o.fridgeItems || ['', '', '']);
    } });
  return r;
}
// ---------------- GROCERY ----------------
export function grocery(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: 'day', wall: '#e8eef2', wain: '#c8d8e0', floor: '#d8d8d0', boards: false, sky: 'day', light: '#ffffff', windows: [],
    back: (g, GY, M, CX) => {
      for (let i = -8; i <= 8; i++) { const lx = CX + i * 320; box(g, lx - 120, GY - V(1000, 1200), 240, 20, '#ffffff', 6, 3); glow(g, lx, GY - V(980, 1180), 200, '#ffffff', 0.25); }
      text(g, o.sign || 'AISLE 7 · JUICE & SNACKS', CX, GY - V(860, 1060), { size: 46, color: '#3a6ab0', font: FONTS.title });
      const R = rng(o.seed || 5); for (let sh = 0; sh < 5; sh++) { const y = GY - 140 - sh * 140; box(g, -E.W, y, E.W * 3, 16, '#b8c0c8', 0, 3);
        for (let x = -E.W + 20; x < E.W * 2; x += 70) { if (o.empty && R() < 0.85) continue; if (o.juice) { juiceBox(g, x + 30, y, 0.42, sh % 2 === 0); continue; } const c = ['#e04a3a', '#f2c21a', '#3a8ae0', '#4ac06a', '#e08a3a', '#c84aa0'][Math.floor(R() * 6)]; box(g, x, y - 90 - R() * 20, 56, 90, c, 4, 3); g.fillStyle = alpha('#fff', 0.6); g.fillRect(x + 8, y - 60, 40, 12); } }
      if (o.empty) { box(g, CX - 200, GY - 560, 400, 90, '#e04a3a', 8, 5); text(g, 'CLEARANCE', CX, GY - 515, { size: 54, color: '#fff', font: FONTS.title }); }
    } });
  return r;
}
export function cart(g, x, GY, s = 1) { g.save(); g.translate(x, GY); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(-150, -280, 300, 160); for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(-150 + k * 50, -280); g.lineTo(-150 + k * 50, -120); g.stroke(); } seg(g, [[150, -280], [200, -330]], 8, INK); seg(g, [[-150, -120], [-130, -40], [140, -40]], 7, INK); for (const dx of [-120, 120]) circle(g, dx, -20, 20, INK); g.restore(); }
// ---------------- BATHROOM ----------------
export function bathroom(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: 'interiorWarm', wall: '#bfe0e8', wain: '#f2f8fa', wainH: 420, floor: '#e8e0d8', boards: false, sky: 'day', windows: [{ x: 600, y: 600, w: 260, h: 220 }],
    pattern: (g, top, GY) => { g.strokeStyle = alpha('#fff', 0.5); g.lineWidth = 2; for (let x = -E.W; x < E.W * 2; x += 70) { g.beginPath(); g.moveTo(x, GY - 420); g.lineTo(x, GY); g.stroke(); } for (let y = GY - 420; y < GY; y += 70) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); } } });
  const { GY, CX } = r;
  if (o.tub !== false) layer(g, cam, 1.04, (g) => tub(g, t, CX, GY));
  return r;
}
export function tub(g, t, CX, GY) { { ink(g, () => rr(g, CX - 520, GY - 300, 1040, 300, 60), '#ffffff', 7); g.fillStyle = alpha('#8ad0f0', 0.5); g.fillRect(CX - 490, GY - 290, 980, 30);
    const R = rng(4); for (let i = 0; i < 38; i++) { const x = CX - 480 + R() * 960, y = GY - 300 - R() * 50 + Math.sin(t * 2 + i) * 4; ink(g, () => { g.beginPath(); g.arc(x, y, 22 + R() * 26, 0, 7); }, '#f8fcff', 3); }
    seg(g, [[CX + 520, GY - 300], [CX + 520, GY - 420], [CX + 460, GY - 420]], 10, '#a8a8b0'); }
}
// ---------------- HALLOWEEN STREET ----------------
export function street(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, ['#0a0820', '#2a1a4a', '#5a2a5a']); FX.stars(g, t, { count: 100 }); FX.moon(g, CX + 700, GY - 820, 70, '#fff2c8'); });
  layer(g, cam, 0.5, (g) => {
    for (let i = -4; i <= 4; i++) { const hx = CX + i * 620, dark = o.dark != null && i === o.dark, c = ['#5a4a6a', '#4a5a6a', '#6a4a4a', '#4a5a4a'][(i + 8) % 4];
      ink(g, () => { g.beginPath(); g.moveTo(hx - 260, GY - 60); g.lineTo(hx - 260, GY - 420); g.lineTo(hx, GY - 620); g.lineTo(hx + 260, GY - 420); g.lineTo(hx + 260, GY - 60); g.closePath(); }, c, 6);
      for (const wx of [-170, 110]) { box(g, hx + wx, GY - 380, 70, 80, dark ? '#1a1a2a' : '#ffd070', 3, 4); if (!dark) glow(g, hx + wx + 35, GY - 340, 120, '#ffb040', 0.3); }
      box(g, hx - 50, GY - 230, 100, 170, dark ? '#2a2030' : '#7a3a2a', 4, 5);
      if (!dark) { circle(g, hx + 80, GY - 250, 12, '#ffe8a0'); glow(g, hx + 80, GY - 250, 160, '#ffd070', 0.5); ink(g, () => { g.beginPath(); g.ellipse(hx - 130, GY - 80, 34, 28, 0, 0, 7); }, '#ff8a1a', 4); poly(g, [[hx - 142, GY - 88], [hx - 134, GY - 98], [hx - 126, GY - 88]], '#ffe04a'); glow(g, hx - 130, GY - 80, 60, '#ff9a2a', 0.4); }
      else { circle(g, hx + 80, GY - 250, 12, '#3a3a40'); } }
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#3a3a4a', '#1a1a24']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.fillStyle = '#5a5a6a'; g.fillRect(-E.W, GY, E.W * 3, 30); for (let x = -E.W; x < E.W * 2; x += 600) FX.lampPost(g, x, GY + 10, 380, { light: '#ffd090', a: 0.15 }); });
  FX.dust(g, t, { count: 30, color: '#ffb070', a: 0.25 });
  return { GY, CX, M };
}
// ---------------- MOVIES ----------------
export function movies(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2, scary = o.scary && Math.sin(t * 13) > 0;
  layer(g, cam, 0.3, (g) => { backdrop(g, ['#0a0612', '#140a1a', '#1a0e20']); const sx = CX, sy = GY - V(1100, 1300); box(g, sx - 1100, sy, 2200, 560, scary ? '#e83a2a' : '#8ab8e8', 4, 6); glow(g, sx, sy + 280, 1500, scary ? '#ff3a2a' : '#8ab8ff', scary ? 0.45 : 0.25);
    if (!scary) { circle(g, sx - 300, sy + 280, 90, '#f2d27a'); g.fillStyle = '#4a7a4a'; g.fillRect(sx - 1100, sy + 440, 2200, 120); } else { circle(g, sx, sy + 280, 150, '#f0f0f0'); circle(g, sx - 50, sy + 260, 25, '#e02020'); circle(g, sx + 50, sy + 260, 25, '#e02020'); } });
  layer(g, cam, 0.7, (g) => { for (let row = 0; row < 3; row++) for (let i = -10; i <= 10; i++) { const x = CX + i * 170 + row * 40, y = GY - 420 + row * 70; ink(g, () => rr(g, x - 70, y - 120, 140, 160, 30), '#7a1a2a', 4); circle(g, x, y - 140, 42, '#101018'); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#1a0a14'; g.fillRect(-E.W, GY, E.W * 3, E.H * 2); });
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = scary ? 'rgba(255,120,110,.5)' : 'rgba(120,140,220,.45)'; g.fillRect(0, 0, E.W, E.H); g.restore();
  return { GY, CX, M };
}
export function seatsFront(g, x, GY, n = 3) { for (let i = 0; i < n; i++) { const sx = x + (i - (n - 1) / 2) * 340; ink(g, () => rr(g, sx - 150, GY - 300, 300, 300, 50), '#8a2030', 6); ink(g, () => rr(g, sx - 170, GY - 180, 40, 180, 16), '#5a1020', 5); } }
// ---------------- TV STUDIO ----------------
export function studio(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2, pod = o.podcast;
  layer(g, cam, 0.25, (g) => { if (pod) { backdrop(g, ['#1a1a2a', '#2a2a3a', '#3a3a4a']); for (let x = -E.W; x < E.W * 2; x += 120) for (let y = -200; y < E.H; y += 120) { g.fillStyle = '#2a2a3a'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 60, y + 60); g.lineTo(x, y + 120); g.lineTo(x - 60, y + 60); g.fill(); } text(g, 'SHAW TALKS 🎙', CX, GY - 820, { size: 90, color: '#ff4a6a', font: FONTS.title, glow: 30, glowColor: '#ff4a6a' }); return; }
    backdrop(g, ['#4a9ae0', '#8ac8f8', '#f2e0c0']); FX.skyline(g, { x: -E.W, y: GY - 300, w: E.W * 3, minH: 200, maxH: 700, color: '#5a7aa8', windowColor: '#f2e8a0', lit: 0.3, seed: 3 }); });
  layer(g, cam, 0.6, (g) => { if (pod) return; for (const d of [-1, 1]) box(g, CX + d * 1100 - 150, GY - 1100, 300, 1100, '#f2f2f6', 4, 6); box(g, CX - 700, GY - 1050, 1400, 120, '#ff5a7a', 10, 6); text(g, o.sign || 'GOOD MORNING USA ☀', CX, GY - 988, { size: 72, color: '#fff', font: FONTS.title });
    ink(g, () => rr(g, CX + 820, GY - 900, 120, 70, 12), '#e02a2a', 4); text(g, 'LIVE', CX + 880, GY - 864, { size: 40, color: '#fff', font: FONTS.title }); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 400, pod ? ['#2a2a36', '#14141c'] : ['#f2e8d8', '#c8b8a0']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    if (pod) { box(g, CX - 700, GY - 200, 1400, 40, '#3a2a2a', 6); for (const d of [-1, 1]) { seg(g, [[CX + d * 300, GY - 200], [CX + d * 260, GY - 380]], 6, '#2a2a30'); ink(g, () => rr(g, CX + d * 260 - 22, GY - 430, 44, 70, 20), '#4a4a56', 4); } }
    else couch(g, CX + (o.couchX ?? 0), GY, 1100, '#ff8a5a'); });
  for (const d of [-1, 1]) glow(g, CX + d * 900, -50, 900, pod ? '#ff6a8a' : '#fff6e0', 0.25);
  return { GY, CX, M };
}
// ---------------- CAFETERIA (high school) ----------------
export function lunch(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: 'day', wall: '#d8e0e8', wain: '#5a7ab0', floor: '#c8c0b0', boards: false, sky: 'day', windows: [{ x: -900, y: 420, w: 500, h: 420, rows: 2, cols: 3 }, { x: 900, y: 420, w: 500, h: 420, rows: 2, cols: 3 }],
    back: (g, GY, M, CX) => { box(g, CX - 320, GY - 960, 640, 100, '#2a4a8a', 10, 5); text(g, 'GO WESTVIEW!', CX, GY - 910, { size: 58, color: '#ffc61a', font: FONTS.title }); for (let i = -3; i <= 3; i++) { if (!i) continue; table(g, CX + i * 560, GY - 40, 440, '#c8c8d0', 110); } } });
  if (o.crowd !== false) crowdAt(g, t, cam, 0.82, r.M, crowdList(10, E.W / 2 - 1500, 330, r.GY - 40, { pose: 'sit', s: 1.6, seed: 2 }));
  return r;
}
// ---------------- FOOTBALL FIELD ----------------
export function field(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, ['#05061a', '#10153a', '#1a2050']); FX.stars(g, t, { count: 60 }); for (const d of [-1, 1]) { seg(g, [[CX + d * 1200, GY - 300], [CX + d * 1200, GY - 1300]], 14, '#2a2a36'); box(g, CX + d * 1200 - 160, GY - 1400, 320, 120, '#e8e8f0', 6); glow(g, CX + d * 1200, GY - 1340, 1100, '#f2f6ff', 0.4); } });
  layer(g, cam, 0.4, (g) => { // stands with crowd
    for (let row = 0; row < 9; row++) { const y = GY - 760 + row * 60; g.fillStyle = shade('#3a3a5a', row * 0.03); g.fillRect(-E.W, y, E.W * 3, 60);
      const R = rng(row + 3); for (let x = -E.W; x < E.W * 2; x += 46) { const bob = o.cheer ? Math.abs(Math.sin(t * 6 + x * 0.05)) * 10 : 0; circle(g, x + R() * 20, y + 8 - bob, 18, '#101018'); g.fillStyle = ['#c8302a', '#f2efe6', '#ffc61a', '#3a6ab0'][Math.floor(R() * 4)]; g.fillRect(x + R() * 20 - 16, y + 24 - bob, 32, 34); } }
    if (o.sign) { box(g, CX - 400, GY - 860, 800, 110, '#ffc61a', 10, 6); text(g, o.sign, CX, GY - 805, { size: 70, color: '#101018', font: FONTS.title }); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY - 200, 0, GY + 500, ['#3a8a3a', '#2a6a2a', '#1a4a1a']); g.fillRect(-E.W, GY - 200, E.W * 3, E.H * 2); g.fillStyle = alpha('#fff', 0.75); for (let x = -E.W; x < E.W * 2; x += 300) g.fillRect(x, GY - 200, 8, 600); text(g, '50', CX, GY + 40, { size: 90, color: alpha('#fff', 0.8), font: FONTS.title }); });
  return { GY, CX, M };
}
// ---------------- CEMETERY ----------------
export function cemetery(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2, sunny = o.sunny;
  layer(g, cam, 0.15, (g) => { backdrop(g, sunny ? ['#8ac0f0', '#c8e4f8', '#f2f0e0'] : ['#8a94a8', '#b8c0cc', '#d8dce0']); FX.clouds(g, { y: GY - 900, h: 260, color: '#ffffff', a: 0.35, seed: 2 }); FX.hills(g, { y: GY - 260, amp: 60, color: '#7a9a7a' }); });
  layer(g, cam, 0.45, (g) => { for (let i = -6; i < 10; i++) FX.tree(g, CX + i * 420 + ((i * 37) % 90), GY - 180, 2.0, '#4a6a5a'); for (let i = -8; i <= 8; i++) headstone(g, CX + i * 300 + 90, GY - 140, 0.5, ''); });
  layer(g, cam, 0.7, (g) => { g.fillStyle = '#6a7a5a'; g.fillRect(-E.W, GY - 60, E.W * 3, 60); for (let i = -6; i <= 6; i++) if (i) headstone(g, CX + i * 460 + 120, GY - 20, 0.75, ''); if (o.gate) { for (const d of [-1, 1]) { box(g, CX + d * 700 - 40, GY - 640, 80, 640, '#5a5a66', 4); } g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(CX, GY - 560, 700, Math.PI * 1.25, Math.PI * 1.75); g.stroke(); for (let x = -660; x <= 660; x += 60) seg(g, [[CX + x, GY - 500], [CX + x, GY]], 5, INK); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#7a9a5a', '#5a7a4a', '#3a5a3a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); const R = rng(8); g.strokeStyle = '#4a6a3a'; g.lineWidth = 3; for (let i = 0; i < 160; i++) { const x = R() * E.W * 2 - E.W / 2, y = GY + R() * 300; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y - 14); g.stroke(); }
    if (o.stone !== false) headstone(g, CX + (o.stoneX ?? 0), GY + 20, 1.4, 'NOAH', 'BELOVED SON & FRIEND'); });
  if (!sunny) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(170,180,210,.35)'; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  return { GY, CX, M };
}
// ---------------- HOUSE EXTERIOR / PORCH / OLD HOUSE ----------------
function houseFront(g, cam, GY, CX, o, t) {
  layer(g, cam, 0.55, (g) => {
    const c = o.color || '#e8c8a0'; ink(g, () => { g.beginPath(); g.moveTo(CX - 1300, GY); g.lineTo(CX - 1300, GY - 700); g.lineTo(CX, GY - 1150); g.lineTo(CX + 1300, GY - 700); g.lineTo(CX + 1300, GY); g.closePath(); }, c, 8);
    g.strokeStyle = alpha(INK, 0.12); g.lineWidth = 2; for (let y = GY - 680; y < GY; y += 40) { g.beginPath(); g.moveTo(CX - 1290, y); g.lineTo(CX + 1290, y); g.stroke(); }
    for (const wx of [-900, 600]) { box(g, CX + wx, GY - 620, 300, 260, o.night ? '#ffd070' : '#a8d0f0', 4, 6); seg(g, [[CX + wx + 150, GY - 620], [CX + wx + 150, GY - 360]], 6, '#f2f2f2'); if (o.night) glow(g, CX + wx + 150, GY - 490, 260, '#ffb040', 0.35); }
    if (o.upWin) { box(g, CX - 160, GY - 920, 320, 200, o.night ? '#ffe0a0' : '#a8d0f0', 4, 6); if (o.night) glow(g, CX, GY - 820, 200, '#ffb040', 0.4); }
    // door + porch roof + light
    const open = o.doorOpen || 0; box(g, CX - 140, GY - 520, 280, 520, '#2a1a12', 4, 6); g.fillStyle = o.color2 || '#3a6ab0'; g.fillRect(CX - 134 + 268 * open, GY - 514, 268 * (1 - open), 514); if (open) { g.fillStyle = '#ffe8c0'; g.fillRect(CX - 134, GY - 514, 268 * open, 514); }
    circle(g, CX + 90 - 230 * open, GY - 260, 13, '#f2c21a');
    ink(g, () => { g.beginPath(); g.moveTo(CX - 500, GY - 560); g.lineTo(CX + 500, GY - 560); g.lineTo(CX + 440, GY - 640); g.lineTo(CX - 440, GY - 640); g.closePath(); }, shade(c, -0.3), 6);
    for (const d of [-1, 1]) box(g, CX + d * 460 - 18, GY - 560, 36, 560, '#f2f2f2', 4, 5);
    circle(g, CX + 210, GY - 450, 16, o.night ? '#fff0b0' : '#e8e0c0'); if (o.night) glow(g, CX + 210, GY - 450, 420, '#ffd890', 0.55);
    for (let k = 0; k < 3; k++) box(g, CX - 520 + k * 20, GY - 40 * (3 - k), 1040 - k * 40, 40, '#b8a898', 2, 4);
  });
}
export function porch(g, t, cam, o = {}) {
  const night = o.night, M = mood(night ? 'night' : 'day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, night ? ['#0a0e2a', '#1a2050', '#2a3070'] : ['#7fb8f0', '#a8d4f8', '#e8f4ff']); if (night) FX.stars(g, t, { count: 90 }); else FX.clouds(g, { y: GY - 1000, h: 200, a: 0.4, color: '#fff' }); });
  houseFront(g, cam, GY, CX, { ...o, night }, t);
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, night ? ['#3a4a5a', '#1a2030'] : ['#8ab06a', '#5a8a4a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.fillStyle = night ? '#5a5a66' : '#c8b8a0'; g.beginPath(); g.moveTo(CX - 200, GY); g.lineTo(CX + 200, GY); g.lineTo(CX + 500, GY + 400); g.lineTo(CX - 500, GY + 400); g.fill();
    if (o.car) { box(g, CX + 700, GY - 260, 700, 200, '#5a8ad8', 50, 6); box(g, CX + 820, GY - 380, 440, 140, '#5a8ad8', 40, 6); g.fillStyle = '#bfe4ff'; g.fillRect(CX + 850, GY - 360, 380, 90); for (const dx of [820, 1280]) circle(g, CX + dx, GY - 60, 60, INK); box(g, CX + 760, GY - 380, 200, 80, '#c8a070', 4, 4); } });
  if (night) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(80,90,170,.35)'; g.fillRect(0, 0, E.W, E.H); g.restore(); }
  return { GY, CX, M };
}
export function oldhouse(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, ['#6fb0f0', '#a8d4f8', '#f2f6e8']); FX.sun(g, CX - 800, GY - 900, 70, '#fff8e0', '#ffe8a8', 5); FX.clouds(g, { y: GY - 1000, h: 200, a: 0.4, color: '#fff' }); });
  houseFront(g, { ...cam, x: (cam.x || 0) - 300 }, GY, CX + 300, { color: '#c8dce8', color2: '#c84a3a' }, t);
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#7ab85a', '#4a8a3a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    for (let i = -3; i < 6; i++) FX.tree(g, CX - 1700 + i * 1000, GY + 20, 2.2, '#3a6a3a');
    if (o.sale) { box(g, CX - 1100, GY - 760, 360, 160, '#fff', 6, 6); text(g, 'YARD SALE', CX - 920, GY - 680, { size: 56, color: '#e0302a', font: FONTS.title }); seg(g, [[CX - 920, GY - 600], [CX - 920, GY]], 10, '#8a6a4a');
      table(g, CX - 200, GY + 40, 640, '#e8e0d0', 160); const ty = GY - 120; for (let k = 0; k < 5; k++) box(g, CX - 480 + k * 60, ty - 40, 50, 40, ['#e04a3a', '#3a8ae0', '#f2c21a', '#4ac06a', '#e04a3a'][k], 3, 3);
      if (o.hoodie !== false) { ink(g, () => { g.beginPath(); g.moveTo(CX - 120, ty); g.lineTo(CX + 120, ty); g.lineTo(CX + 150, ty - 120); g.lineTo(CX + 60, ty - 150); g.lineTo(CX - 60, ty - 150); g.lineTo(CX - 150, ty - 120); g.closePath(); }, '#ffc61a', 5); box(g, CX + 70, ty - 60, 60, 36, '#fff', 3, 3); text(g, '$1', CX + 100, ty - 42, { size: 26, color: '#e0302a', font: FONTS.title }); }
      // the bike
      g.strokeStyle = INK; g.lineWidth = 8; for (const dx of [460, 700]) { g.beginPath(); g.arc(CX + dx, GY - 70, 70, 0, 7); g.stroke(); } seg(g, [[CX + 460, GY - 70], [CX + 560, GY - 170], [CX + 700, GY - 70]], 8, '#e04a3a'); seg(g, [[CX + 560, GY - 170], [CX + 660, GY - 180]], 8, '#e04a3a'); }
    if (o.mower) { box(g, CX + (o.mowerX || 200) - 100, GY + 40, 200, 90, '#e04a3a', 20, 5); seg(g, [[CX + (o.mowerX || 200) - 80, GY + 40], [CX + (o.mowerX || 200) - 220, GY - 120]], 8, INK); } });
  return { GY, CX, M };
}
// ---------------- COUNTY FAIR ----------------
export function fair(g, t, cam, o = {}) {
  const M = mood('dusk'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, ['#2a2a6a', '#c86a8a', '#ffb070']); FX.stars(g, t, { count: 40 });
    const wx = CX + 600, wy = GY - 900, R = 520; g.strokeStyle = '#f2e8d8'; g.lineWidth = 8; g.beginPath(); g.arc(wx, wy, R, 0, 7); g.stroke(); for (let k = 0; k < 16; k++) { const a = t * 0.2 + k * Math.PI / 8; seg(g, [[wx, wy], [wx + Math.cos(a) * R, wy + Math.sin(a) * R]], 3, '#f2e8d8'); const cx2 = wx + Math.cos(a) * R, cy2 = wy + Math.sin(a) * R; box(g, cx2 - 30, cy2, 60, 50, ['#e04a3a', '#ffc61a', '#3a8ae0', '#4ac06a'][k % 4], 10, 4); glow(g, cx2, cy2, 60, '#ffd080', 0.3); }
    seg(g, [[wx, wy], [wx - 300, GY]], 12, '#c8c0b0'); seg(g, [[wx, wy], [wx + 300, GY]], 12, '#c8c0b0'); });
  layer(g, cam, 0.5, (g) => { for (let i = -4; i <= 4; i++) { const bx = CX + i * 560; ink(g, () => rr(g, bx - 220, GY - 440, 440, 440, 6), '#f2efe6', 5); for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#e04a3a' : '#f2efe6'; poly(g, [[bx - 240 + k * 80, GY - 440], [bx - 160 + k * 80, GY - 440], [bx - 200 + k * 80, GY - 360]], k % 2 ? '#e04a3a' : '#fff'); }
      text(g, ['RING TOSS', 'CORN DOGS', 'PRIZES', 'LEMONADE', 'RING TOSS', 'FUNNEL CAKE', 'DARTS', 'PRIZES', 'SNO-CONES'][i + 4], bx, GY - 470, { size: 34, color: '#ffc61a', font: FONTS.title }); glow(g, bx, GY - 300, 300, '#ffd080', 0.25);
      if (i === 0 || i === -4) for (let k = 0; k < 3; k++) { const px = bx - 120 + k * 120; ink(g, () => { g.beginPath(); g.ellipse(px, GY - 220, 34, 70, 0.3, 0, 7); }, '#ffe04a', 4); } }
    stringLights(g, CX - 2400, CX + 2400, GY - 560, 80, t, 60); });
  if (o.crowd !== false) crowdAt(g, t, cam, 0.75, M, crowdList(12, E.W / 2 - 1700, 310, GY - 30, { s: 1.6, seed: 4 }));
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#a8885a', '#6a5a3a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); });
  return { GY, CX, M };
}
// ---------------- CAR (interior side view) ----------------
export function car(g, t, cam, o = {}) {
  const M = mood('golden'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, ['#8ac0f0', '#c8e4f8', '#fff0d8']); const sh = (t * 1400) % 600; for (let i = -6; i < 12; i++) FX.tree(g, CX + i * 600 - sh, GY - 260, 2.4, '#4a8a4a'); for (let i = -6; i < 14; i++) { g.fillStyle = '#d8d8d0'; g.fillRect(CX + i * 300 - (t * 2400) % 300, GY - 300, 150, 10); } });
  layer(g, cam, 0.6, (g) => { g.save(); g.beginPath(); g.rect(-E.W, -E.H, E.W * 3, E.H * 3); rr(g, CX - 1100, GY - 860, 1000, 420, 60); rr(g, CX + 20, GY - 860, 900, 420, 60); g.fillStyle = '#3a4a6a'; g.fill('evenodd'); g.restore(); for (const [x, w] of [[CX - 1100, 1000], [CX + 20, 900]]) { g.strokeStyle = INK; g.lineWidth = 8; rr(g, x, GY - 860, w, 420, 60); g.stroke(); } g.fillStyle = '#2a3048'; g.fillRect(-E.W, GY - 440, E.W * 3, 800); });
  layer(g, cam, 0.95, (g) => { for (const [x, w] of [[CX - 950, 380], [CX - 100, 380], [CX + 700, 380]]) { ink(g, () => rr(g, x - w / 2, GY - 560, 140, 520, 40), '#5a5a6a', 6); ink(g, () => rr(g, x - w / 2, GY - 180, w, 140, 30), '#5a5a6a', 6); } if (o.wheel !== false) { g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.ellipse(CX + 420, GY - 400, 40, 120, 0.2, 0, 7); g.stroke(); } });
  return { GY, CX, M };
}
export function carSeat(g, x, GY) { ink(g, () => rr(g, x - 120, GY - 420, 240, 380, 60), '#e04a3a', 6); ink(g, () => rr(g, x - 140, GY - 200, 280, 70, 30), '#c83a2a', 6); seg(g, [[x - 60, GY - 380], [x - 20, GY - 220]], 10, '#2a2a30'); seg(g, [[x + 60, GY - 380], [x + 20, GY - 220]], 10, '#2a2a30'); }
// ---------------- DOCTOR ----------------
export function doctor(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: 'day', wall: '#d8eef0', wain: '#8ac8c8', floor: '#d8d8e0', boards: false, sky: 'day', windows: [{ x: 700, y: 420, w: 360, h: 360, blinds: 30 }],
    back: (g, GY, M, CX) => { box(g, CX - 900, GY - 860, 240, 340, '#fff', 4); ['E', 'F P', 'T O Z', 'L P E D'].forEach((s, k) => text(g, s, CX - 780, GY - 800 + k * 70, { size: 54 - k * 10, color: INK, font: FONTS.ui, weight: 900 }));
      box(g, CX - 400, GY - 820, 300, 200, '#f6f2e6', 4); ink(g, () => { g.beginPath(); g.moveTo(CX - 250, GY - 800); g.lineTo(CX - 250, GY - 640); g.stroke(); }, '#000', 3); text(g, '❤', CX - 250, GY - 720, { size: 90, color: '#e04a6a' }); } });
  layer(g, cam, 0.96, (g) => { const x = E.W / 2 + (o.tableX ?? -320); box(g, x - 300, r.GY - 260, 600, 260, '#8ac0c8', 10); box(g, x - 320, r.GY - 300, 640, 50, '#e8f4f4', 20); g.fillStyle = '#fff'; g.fillRect(x - 300, r.GY - 296, 600, 16); });
  return r;
}
// ---------------- PLAYGROUND ----------------
export function playground(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => { backdrop(g, ['#6fb0f0', '#a8d4f8', '#f2f6e8']); FX.clouds(g, { y: GY - 1000, h: 200, a: 0.45, color: '#fff' }); });
  layer(g, cam, 0.4, (g) => { g.fillStyle = '#b86a4a'; g.fillRect(-E.W, GY - 700, E.W * 3, 700); for (let i = -6; i <= 6; i++) box(g, CX + i * 380 - 110, GY - 600, 220, 200, '#a8d0f0', 4, 6); });
  layer(g, cam, 0.6, (g) => { const px = CX + 500; for (const d of [-1, 1]) seg(g, [[px + d * 300, GY], [px + d * 300, GY - 500]], 16, '#3a8ad8'); box(g, px - 330, GY - 520, 660, 40, '#e04a3a', 10, 6); ink(g, () => { g.beginPath(); g.moveTo(px + 300, GY - 300); g.quadraticCurveTo(px + 600, GY - 260, px + 700, GY); g.lineTo(px + 620, GY); g.quadraticCurveTo(px + 560, GY - 210, px + 300, GY - 230); g.closePath(); }, '#ffc61a', 6); });
  if (o.kids !== false) crowdAt(g, t, cam, 0.7, M, Array.from({ length: 7 }, (_, i) => ({ x: CX - 1400 + i * 420 + Math.sin(t * 2 + i) * 160, y: GY - 10, s: 1.7, f: i % 2 ? -1 : 1, o: { ...C.KIDX, color: ['#e04a3a', '#3a8ae0', '#4ac06a', '#f2c21a', '#c84aa0'][i % 5], hair: ['short', 'pony', 'curly', 'bob'][i % 4], hairColor: '#2a1a12' }, walk: true, dim: false, e: 'happy' })));
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#d8b88a', '#a8885a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); if (o.bench !== false) { const bx = CX + (o.benchX ?? -500); box(g, bx - 280, GY - 120, 560, 26, '#a86a3a', 6); box(g, bx - 280, GY - 260, 560, 26, '#a86a3a', 6); for (const d of [-1, 1]) seg(g, [[bx + d * 240, GY - 260], [bx + d * 240, GY]], 12, INK); } });
  return { GY, CX, M };
}
// ---------------- CHURCH ----------------
export function church(g, t, cam, o = {}) {
  const M = mood('golden'), GY = GYf(), CX = E.W / 2, hush = o.hush || 0;
  layer(g, cam, 0.2, (g) => { backdrop(g, ['#f2e8d8', '#e8d8c0', '#d8c8a8']);
    for (let i = -3; i <= 3; i++) { const wx = CX + i * 560; g.save(); g.beginPath(); g.moveTo(wx - 120, GY - 380); g.lineTo(wx - 120, GY - 900); g.arc(wx, GY - 900, 120, Math.PI, 0); g.lineTo(wx + 120, GY - 380); g.closePath(); g.clip(); const R = rng(i + 9); for (let k = 0; k < 30; k++) { g.fillStyle = ['#e04a6a', '#4a8ae0', '#f2c21a', '#4ac08a', '#a86ae0'][Math.floor(R() * 5)]; g.fillRect(wx - 120 + (k % 5) * 48, GY - 1020 + Math.floor(k / 5) * 110, 46, 108); } g.restore();
      g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(wx - 120, GY - 380); g.lineTo(wx - 120, GY - 900); g.arc(wx, GY - 900, 120, Math.PI, 0); g.lineTo(wx + 120, GY - 380); g.stroke(); glow(g, wx, GY - 700, 400, '#ffe8c0', 0.3); FX.godRays(g, wx, GY - 800, { angle: Math.PI * 0.55, spread: 0.3, len: 1200, color: '#fff0c8', a: 0.07, t, count: 4 }); } });
  layer(g, cam, 0.55, (g) => { if (o.view === 'aisle') return; box(g, CX - 400, GY - 220, 800, 220, '#f2efe6', 6); ink(g, () => { g.beginPath(); g.moveTo(CX - 600, GY - 220); g.lineTo(CX - 500, GY - 900); g.quadraticCurveTo(CX, GY - 1100, CX + 500, GY - 900); g.lineTo(CX + 600, GY - 220); g.closePath(); g.moveTo(CX - 480, GY - 260); g.lineTo(CX + 480, GY - 260); g.lineTo(CX + 400, GY - 860); g.quadraticCurveTo(CX, GY - 1020, CX - 400, GY - 860); g.closePath(); }, alpha('#e8d8b8', 0.6), 6);
    for (const d of [-1, 1]) { const fx = CX + d * 520; ink(g, () => rr(g, fx - 60, GY - 200, 120, 200, 10), '#f2efe6', 5); for (let k = 0; k < 9; k++) circle(g, fx + Math.cos(k) * 60, GY - 230 - Math.sin(k * 2.1) * 40 - k * 6, 28, ['#fff', '#f8c8d8', '#fff8e0'][k % 3]); } });
  if (o.pews !== false) layer(g, cam, 0.8, (g) => { for (let row = 0; row < 2; row++) for (const d of [-1, 1]) { const x = CX + d * (o.view === 'aisle' ? 500 : 900), y = GY - 20 + row * 60; ink(g, () => rr(g, x - 380, y - 200, 760, 70, 10), '#8a5a3a', 6); ink(g, () => rr(g, x - 380, y - 120, 760, 40, 10), '#7a4a2a', 6); } });
  if (o.crowd) crowdAt(g, t, cam, 0.78, M, crowdList(10, CX - 1600, 330, GY - 120, { s: 1.5, seed: 6, e: o.crowdE || 'smile', look: o.look, f: o.crowdF }).filter((p, i) => Math.abs(p.x - CX) > 300));
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#c8a888', '#8a6a4a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.fillStyle = '#c83a4a'; g.beginPath(); g.moveTo(CX - 220, GY); g.lineTo(CX + 220, GY); g.lineTo(CX + 700, GY + 600); g.lineTo(CX - 700, GY + 600); g.fill(); if (o.petals) { const R = rng(3); for (let i = 0; i < 40; i++) { const x = R() * E.W * 2 - E.W / 2, y = ((R() * 900 + t * 120) % 1100) - 100; g.save(); g.translate(x, y + GY - 900); g.rotate(t * 2 + i); g.fillStyle = ['#ff9ab8', '#fff', '#ffd0e0'][i % 3]; g.beginPath(); g.ellipse(0, 0, 10, 6, 0, 0, 7); g.fill(); g.restore(); } } });
  FX.dust(g, t, { count: 40, color: '#fff0c8', a: hush ? 0.6 : 0.4, seed: 7 });
  return { GY, CX, M };
}
export function backroom(g, t, cam, o = {}) { return room(g, t, cam, { mood: 'golden', wall: '#e8dcc8', wain: '#a88a6a', floor: '#8a6a4a', sky: 'golden', windows: [{ x: 600, y: 420, w: 320, h: 400, curtain: '#f2efe6' }],
  back: (g, GY, M, CX) => { ink(g, () => { g.beginPath(); g.ellipse(CX - 500, GY - 640, 150, 220, 0, 0, 7); }, '#cfe8f6', 8); g.fillStyle = alpha('#fff', 0.5); g.fillRect(CX - 560, GY - 760, 18, 160); box(g, CX - 700, GY - 380, 400, 380, '#f2ece0', 8); seg(g, [[CX + 150, GY - 760], [CX + 350, GY - 760]], 6, '#8a6a4a'); for (let k = 0; k < 3; k++) ink(g, () => { g.beginPath(); g.moveTo(CX + 180 + k * 60, GY - 760); g.lineTo(CX + 150 + k * 60, GY - 520); g.lineTo(CX + 230 + k * 60, GY - 520); g.closePath(); }, ['#3a3a4a', '#5a5a66', '#f2f2f2'][k], 4); } }); }
// ---------------- RECEPTION ----------------
export function reception(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.2, (g) => { backdrop(g, ['#1a1430', '#2a1e44', '#3a2a50']); for (let k = 0; k < 6; k++) stringLights(g, CX - 2000, CX + 2000, GY - 1100 + k * 40, 120 + k * 10, t, 50, k); });
  layer(g, cam, 0.5, (g) => { box(g, -E.W, GY - 700, E.W * 3, 700, '#4a3a5a', 0, 4); for (let i = -6; i <= 6; i++) { g.fillStyle = alpha('#ffd8a0', 0.2); g.fillRect(CX + i * 300, GY - 700, 6, 700); }
    if (o.band !== false) { box(g, CX + 700, GY - 300, 800, 300, '#2a2030', 6); for (let k = 0; k < 3; k++) circle(g, CX + 820 + k * 240, GY - 420, 40, '#101018'); ink(g, () => { g.beginPath(); g.ellipse(CX + 1060, GY - 340, 90, 60, 0, 0, 7); }, '#c8a070', 4); }
    if (o.cake !== false) { const cx = CX - 900; box(g, cx - 200, GY - 200, 400, 200, '#f2efe6', 6); for (let k = 0; k < 3; k++) box(g, cx - 120 + k * 30, GY - 300 - k * 90, 240 - k * 60, 100, '#fff8f0', 10, 5); circle(g, cx, GY - 590, 20, '#ff9ab8'); } });
  layer(g, cam, 0.75, (g) => { for (let i = -3; i <= 3; i++) { if (Math.abs(i) < 1) continue; const tx = CX + i * 600; ink(g, () => { g.beginPath(); g.ellipse(tx, GY - 150, 220, 40, 0, 0, 7); }, '#f2efe6', 5); g.fillStyle = '#f2efe6'; g.fillRect(tx - 210, GY - 150, 420, 150); circle(g, tx, GY - 200, 20, '#ffd0e0'); glow(g, tx, GY - 200, 100, '#ffd890', 0.4); } });
  if (o.crowd !== false) crowdAt(g, t, cam, 0.7, M, crowdList(9, CX - 1600, 400, GY - 60, { s: 1.5, seed: 9, e: 'smile', look: [0.2, 0] }).map((p, i) => ({ ...p, prop: i % 3 === 0 ? { type: 'glass', color: '#f2e6a0' } : null })));
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#5a4a3a', '#3a2a20']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.save(); g.translate(CX, GY + 140); g.scale(1, 0.2); const R = rng(2); for (let i = 0; i < 40; i++) { glow(g, (R() - 0.5) * 1600, (R() - 0.5) * 800, 80, ['#ffd86a', '#ff8ab0', '#8ae0ff'][i % 3], 0.35); } g.restore();
    if (o.memorial) { const mx = CX + (o.memX ?? 0); table(g, mx, GY + 80, 820, '#f2efe6', 200); for (let k = 0; k < 3; k++) { const px = mx - 260 + k * 260, py = GY - 200; box(g, px - 80, py - 110, 160, 120, '#c8a070', 4, 5); g.fillStyle = ['#e8d8b8', '#d8c8a0', '#7ab0e0'][k]; g.fillRect(px - 70, py - 100, 140, 100); if (k === 0) circle(g, px, py - 55, 30, '#101018'); if (k === 1) { ink(g, () => { g.beginPath(); g.ellipse(px, py - 45, 40, 28, 0, 0, 7); }, '#c89050', 3); } if (k === 2) for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) circle(g, px - 52 + i * 26, py - 70 + j * 32, 9, i === 4 && j === 0 ? '#ffc61a' : '#101018'); } for (let k = 0; k < 4; k++) { const cx2 = mx - 330 + k * 220; box(g, cx2 - 10, GY - 140, 20, 50, '#fff8e0', 4, 3); circle(g, cx2, GY - 150, 8 + Math.sin(t * 8 + k) * 2, '#ffb040'); glow(g, cx2, GY - 150, 70, '#ffb040', 0.5); } } });
  return { GY, CX, M };
}
// ---------------- MEMORY PAPER ----------------
export function flash(g, t, cam, o = {}) {
  const M = mood('golden'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.3, (g) => { backdrop(g, ['#f2dcae', '#e8c890', '#d8b078']); const R = rng(5); g.fillStyle = alpha('#8a5a2a', 0.08); for (let i = 0; i < 200; i++) g.fillRect(R() * E.W * 2 - E.W / 2, R() * E.H, 80 + R() * 200, 3);
    if (o.bus) { box(g, CX - 1200, GY - 700, 2400, 560, '#f2c21a', 60, 7); for (let k = 0; k < 7; k++) box(g, CX - 1100 + k * 320, GY - 620, 260, 200, '#bfe4ff', 16, 5); for (const dx of [-800, 800]) circle(g, CX + dx, GY - 130, 110, INK); }
    if (o.bleachers) for (let k = 0; k < 6; k++) box(g, CX - 1400, GY - 140 - k * 110, 2800, 40, '#a8a8b0', 4, 5);
    if (o.fair) { g.strokeStyle = '#8a5a2a'; g.lineWidth = 8; g.beginPath(); g.arc(CX + 700, GY - 800, 400, 0, 7); g.stroke(); for (let k = 0; k < 6; k++) box(g, CX - 1200 + k * 200, GY - 600, 40, 600, '#a8a8b0', 4, 4); for (let k = 0; k < 5; k++) box(g, CX - 1250, GY - 140 - k * 110, 1200, 34, '#a8a8b0', 4, 4); }
    if (o.couch) couch(g, CX, GY, 1000, '#a86a4a');
    if (o.toystore) { box(g, CX - 800, GY - 900, 1600, 760, '#bfe4ff', 10, 8); text(g, 'TOY WORLD', CX, GY - 960, { size: 80, color: '#e0302a', font: FONTS.title }); for (let k = 0; k < 4; k++) { box(g, CX - 700 + k * 360, GY - 560, 300, 70, '#ff8a1a', 14, 5); } } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = alpha('#a87a4a', 0.5); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); });
  return { GY, CX, M };
}
export const SETFN2 = { hroom, noahroom, living, kitchen, oldkitchen: (g, t, cam, o = {}) => kitchen(g, t, cam, { ...o, old: true }), grocery, bathroom, street, movies, studio, lunch, field, cemetery, porch, oldhouse, fair, car, doctor, playground, church, backroom, reception, flash };
export const MOODS2 = { hroom: 'interiorWarm', noahroom: 'night', living: 'interiorWarm', kitchen: 'golden', oldkitchen: 'golden', grocery: 'day', bathroom: 'interiorWarm', street: 'night', movies: 'night', studio: 'day', lunch: 'day', field: 'night', cemetery: 'day', porch: 'night', oldhouse: 'day', fair: 'dusk', car: 'golden', doctor: 'day', playground: 'day', church: 'golden', backroom: 'golden', reception: 'night', flash: 'golden' };
