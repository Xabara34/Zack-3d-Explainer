// sets/sets.js — every set: fn(g, t, cam, o) -> { GY, CX, M }. The director draws the cast on depth 1.
// A generic interior builder (room) does walls, windows, wainscot, floor and light; each set adds its own furniture.
import { E, V, mood, layer, backdrop, rr, seg, circle, ring, poly, linGrad, radGrad, glow, alpha, shade, mix, text, FONTS, rng, lerp } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { POSES, breathe, walkPose } from '/engine/rig2d.js';
import { drawToon } from '../lib/toon.js';

export const GYf = () => E.H * V(0.82, 0.7);
const INK = '#0a0a10';
// outlined flat shape (toon furniture): fn draws the path
export function ink(g, fn, fill, w = 5) { fn(); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = w; g.stroke(); g.fillStyle = fill; g.fill(); }
export function box(g, x, y, w, h, fill, r = 8, lw = 5) { ink(g, () => rr(g, x, y, w, h, r), fill, lw); }

// background people (toons) at a given depth
export function crowdAt(g, t, cam, depth, M, list) {
  layer(g, cam, depth, (g) => list.forEach((p, i) => {
    const walk = p.walk ? walkPose((t + i * 0.37) * Math.PI * 2 * 0.9) : null;
    drawToon(g, { x: p.x + (p.walk ? p.walk * t * 140 : 0), y: p.y, s: p.s || 1.2, facing: p.f || 1, outfit: p.o, pose: walk || breathe(POSES[p.pose || 'stand'], t, 1, i * 1.7), expr: p.e || 'neutral', dim: p.dim ?? true, rim: { color: M.rim, dir: [-0.6, -0.6], w: 3 }, prop: p.prop, blink: ((t + i) % 3.3) > 3.2, look: p.look });
  }));
}

function sky(g, kind, M) {
  const SK = { day: ['#7fb8f0', '#a8d4f8', '#e8f4ff'], dusk: ['#3a3a7a', '#e08a6a', '#ffcf8a'], night: ['#0a0e2a', '#1a2050', '#2a3070'], golden: ['#f0a860', '#ffd090', '#fff0c8'] };
  backdrop(g, SK[kind] || M.sky);
  if (kind === 'night') FX.stars(g, 0, { count: 90 });
}
// generic room
export function room(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorWarm'), GY = GYf(), CX = E.W / 2, wall = o.wall || shade(M.wall, 0.08), top = GY - V(900, 1200);
  const wins = o.windows || [];
  layer(g, cam, 0.2, (g) => { sky(g, o.sky || 'day', M); if (o.sky !== 'night') FX.clouds(g, { y: GY - 900, h: 200, color: '#ffffff', a: 0.25, seed: 4 }); FX.skyline(g, { x: -E.W, y: GY - 240, w: E.W * 3, minH: 40, maxH: 200, color: o.sky === 'night' ? '#141a3a' : shade(M.grass || '#5a8a5a', -0.35), windowColor: alpha('#ffd890', 0.5), lit: o.sky === 'night' ? 0.4 : 0.05, seed: 9 }); });
  layer(g, cam, 0.6, (g) => {
    g.save(); g.beginPath(); g.rect(-E.W, top - 400, E.W * 3, GY - top + 410); for (const w of wins) rr(g, CX + w.x - w.w / 2, GY - w.y - w.h, w.w, w.h, 6);
    g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(wall, -0.25), wall, shade(wall, -0.1)]); g.fill('evenodd'); g.restore();
    if (o.pattern) o.pattern(g, top, GY, CX, wall);
    for (const w of wins) { const x = CX + w.x - w.w / 2, y = GY - w.y - w.h;
      FX.windowFrame(g, { x, y, w: w.w, h: w.h, cols: w.cols || 2, rows: w.rows || 2, frame: o.frame || '#f2ece0', bar: 12, blinds: w.blinds }, () => {});
      g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(x - 6, y - 6, w.w + 12, w.h + 12);
      glow(g, x + w.w / 2, y + w.h / 2, w.w * 1.1, o.light || M.key, o.sky === 'night' ? 0.12 : 0.22);
      if (w.curtain) for (const [cx, d] of [[x - 50, 1], [x + w.w + 50, -1]]) ink(g, () => { g.beginPath(); g.moveTo(cx - 60, y - 50); g.lineTo(cx + 60, y - 50); g.quadraticCurveTo(cx + 25 * d, y + w.h / 2, cx + 55, y + w.h + 70); g.lineTo(cx - 55, y + w.h + 70); g.closePath(); }, w.curtain, 4);
      if (o.sky !== 'night') FX.godRays(g, x + w.w / 2, y + 40, { angle: Math.PI * (w.x > 0 ? 0.62 : 0.38), spread: 0.4, len: 1100, color: M.key, a: 0.06, t, count: 5 });
    }
    if (o.wainscot !== false) { g.fillStyle = shade(o.wain || wall, -0.22); g.fillRect(-E.W, GY - (o.wainH || 150), E.W * 3, o.wainH || 150); g.fillStyle = shade(o.wain || wall, 0.1); g.fillRect(-E.W, GY - (o.wainH || 150) - 10, E.W * 3, 12); }
    g.fillStyle = shade(wall, -0.45); g.fillRect(-E.W, top - 400, E.W * 3, 400);
    if (o.back) o.back(g, GY, M, CX, t);
  });
  layer(g, cam, 0.9, (g) => {
    const fc = o.floor || '#8a6a4a';
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(fc, 0.05), shade(fc, -0.25), shade(fc, -0.5)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 1.5;
    if (o.boards !== false) for (let y = GY + 16, k = 0; y < GY + 600; y += 16 + k * 8, k++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); }
    if (o.rug) { g.save(); g.translate(CX + (o.rug.x || 0), GY + 70); g.scale(1, 0.18); ink(g, () => { g.beginPath(); g.arc(0, 0, o.rug.r || 520, 0, 7); }, o.rug.c || '#c86a8a', 10); g.strokeStyle = alpha('#fff', 0.35); g.lineWidth = 18; g.beginPath(); g.arc(0, 0, (o.rug.r || 520) * 0.8, 0, 7); g.stroke(); g.restore(); }
    for (const w of wins) FX.pool(g, CX + w.x + (w.x > 0 ? -200 : 200), GY + 70, w.w * 0.9, 60, o.light || M.key, o.sky === 'night' ? 0.08 : 0.16);
    if (o.front) o.front(g, GY, M, CX, t);
  });
  FX.dust(g, t, { count: 34, color: o.sky === 'night' ? '#cfd8ff' : '#fff0d0', a: 0.35, seed: o.seed || 31 });
  return { GY, CX, M };
}

// ---------------- SCIENCE CLASS ----------------
export function science(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: o.mood || 'golden', wall: '#d8c8a0', wain: '#8a6a4a', floor: '#6a6a72', boards: false, sky: 'golden', light: '#ffc880',
    windows: [{ x: 760, y: 360, w: 360, h: 470, blinds: 26 }, { x: 1240, y: 360, w: 360, h: 470, blinds: 26 }],
    back: (g, GY, M, CX) => {
      const bx = CX - 620, by = GY - V(760, 960), bw = 1000, bh = 380;
      box(g, bx - 18, by - 18, bw + 36, bh + 36, '#6a4a2a', 6); g.fillStyle = '#1f4a3a'; g.fillRect(bx, by, bw, bh);
      g.fillStyle = alpha('#fff', 0.05); for (let k = 0; k < 6; k++) g.fillRect(bx + 60 + k * 150, by + 30 + (k % 3) * 80, 120, 6);
      (o.board || ['SCIENCE · 6th grade', 'H₂O  +  CO₂', 'The water cycle  ☁ → 💧']).forEach((s2, k) => text(g, s2, bx + 40, by + 70 + k * 84, { size: k ? 44 : 56, color: alpha('#eef2e8', 0.88), font: FONTS.title, align: 'left', weight: 600 }));
      // periodic table poster + skeleton + beakers shelf
      const px = CX - 1300; box(g, px, GY - 820, 360, 240, '#f2ead8', 4); for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) { if (j < 3 && i > 1 && i < 12) continue; g.fillStyle = ['#e8a0a0', '#a0c8e8', '#a8e0a8', '#f0d890'][(i + j) % 4]; g.fillRect(px + 16 + i * 18.5, GY - 800 + j * 30, 16, 26); }
      FX.clock(g, CX + 320, by - 30, 50, 14 * 3600 + 50 * 60 + t * 20, { face: '#f4ecdc' });
      g.fillStyle = '#5a3a22'; g.fillRect(CX + 520, GY - 260, 600, 18);
      for (let k = 0; k < 5; k++) { const x = CX + 560 + k * 110; ink(g, () => { g.beginPath(); g.moveTo(x - 20, GY - 340); g.lineTo(x + 20, GY - 340); g.lineTo(x + 34, GY - 262); g.lineTo(x - 34, GY - 262); g.closePath(); }, alpha(['#7fe0c0', '#f0a0d0', '#a0c8ff', '#ffd080', '#c0f080'][k], 0.85), 3); }
    } });
  // desks: rows (mid) with classmates
  const { GY, CX, M } = r;
  if (o.desks !== false) layer(g, cam, 0.8, (g) => { for (let i = -4; i <= 4; i++) { const dx = CX + i * 330; box(g, dx - 100, GY - 112, 200, 18, '#c8a060', 4, 4); seg(g, [[dx - 80, GY - 96], [dx - 80, GY - 8]], 7, '#3a3a44'); seg(g, [[dx + 80, GY - 96], [dx + 80, GY - 8]], 7, '#3a3a44'); } });
  if (o.students) crowdAt(g, t, cam, 0.8, M, o.students.map((p, k) => ({ y: GY - 10, s: 1.25, pose: 'sit', ...p })));
  return r;
}
// a foreground school desk (characters sit behind it)
export function desk(g, cam, x, GY, depth = 1.02, w = 300) { layer(g, cam, depth, (g) => { box(g, x - w / 2, GY - 150, w, 24, '#c8a060', 5); g.fillStyle = alpha('#fff', 0.25); g.fillRect(x - w / 2 + 8, GY - 146, w - 16, 4); seg(g, [[x - w / 2 + 30, GY - 126], [x - w / 2 + 30, GY]], 10, '#3a3a44'); seg(g, [[x + w / 2 - 30, GY - 126], [x + w / 2 - 30, GY]], 10, '#3a3a44'); }); return GY - 150; }

// ---------------- NURSERY ----------------
export function nursery(g, t, cam, o = {}) {
  const r = room(g, t, cam, { mood: 'interiorWarm', wall: '#a8d0e8', wain: '#f2ece0', wainH: 200, floor: '#c8a070', sky: o.sky || 'day', light: '#fff0c8', rug: { c: '#f2c8d8', r: 600, x: -200 },
    windows: [{ x: 700, y: 400, w: 420, h: 420, curtain: '#f2d8a0' }],
    pattern: (g, top, GY, CX) => { g.fillStyle = alpha('#fff', 0.35); for (let x = -E.W; x < E.W * 2; x += 140) for (let y = top; y < GY - 200; y += 140) { const xx = x + ((y / 140) % 2) * 70; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? 7 : 16; g.lineTo(xx + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.fill(); } },
    back: (g, GY, M, CX) => {
      // crib (left, behind)
      const cx = CX - 1050; box(g, cx - 260, GY - 330, 520, 30, '#f2ece0', 6); box(g, cx - 260, GY - 120, 520, 26, '#f2ece0', 6);
      for (let k = 0; k <= 12; k++) seg(g, [[cx - 250 + k * 41.6, GY - 300], [cx - 250 + k * 41.6, GY - 120]], 8, '#f2ece0');
      seg(g, [[cx - 260, GY - 330], [cx - 260, GY]], 14, '#e0d8c8'); seg(g, [[cx + 260, GY - 330], [cx + 260, GY]], 14, '#e0d8c8');
      // shelf with toys + name letters
      box(g, CX + 160, GY - 640, 380, 18, '#f2ece0', 4); ['B', 'U', 'G'].forEach((c, k) => { box(g, CX + 190 + k * 110, GY - 730, 84, 84, ['#ff9a8a', '#ffd06a', '#8ad0a0'][k], 10, 4); text(g, c, CX + 232 + k * 110, GY - 686, { size: 56, color: '#fff', font: FONTS.title }); });
      // frame with a duck
      box(g, CX - 520, GY - 760, 220, 170, '#fff8e8', 4); circle(g, CX - 410, GY - 670, 40, '#ffd84a'); circle(g, CX - 380, GY - 705, 26, '#ffd84a'); poly(g, [[CX - 360, GY - 705], [CX - 335, GY - 700], [CX - 360, GY - 695]], '#ff8a2a');
    },
    front: (g, GY, M, CX) => {} });
  const { GY, CX, M } = r;
  if (o.table !== false) changingTable(g, cam, CX + (o.tableX ?? 0), GY, o.tableD ?? 0.98);
  if (o.mobile) layer(g, cam, 0.95, (g) => mobile(g, CX + (o.tableX ?? 0) + 40, GY - V(900, 1000), t, 1));
  return r;
}
export function changingTable(g, cam, x, GY, depth = 0.98) {
  layer(g, cam, depth, (g) => {
    box(g, x - 330, GY - 240, 660, 240, '#f2ece0', 10); for (let k = 0; k < 2; k++) { box(g, x - 300 + k * 310, GY - 205, 290, 80, '#e8dfcc', 8, 4); circle(g, x - 155 + k * 310, GY - 165, 10, '#c8a070'); }
    box(g, x - 300, GY - 110, 600, 80, '#e8dfcc', 8, 4);
    box(g, x - 350, GY - 270, 700, 46, '#8ac8e8', 22); g.fillStyle = alpha('#fff', 0.4); g.fillRect(x - 330, GY - 262, 660, 8);    // pad
    // wipes + powder
    box(g, x + 220, GY - 320, 90, 52, '#fff', 8, 4); text(g, 'wipes', x + 265, GY - 292, { size: 20, color: '#5a8ad8', font: FONTS.ui, weight: 900 });
  });
  return GY - 270;   // pad top
}
export function mobile(g, x, y, t, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); seg(g, [[0, -300], [0, 0]], 4, '#e8e0d0');
  const rot = t * 0.6; ink(g, () => { g.beginPath(); g.ellipse(0, 0, 180, 18, 0, 0, 7); }, '#f2c8a0', 4);
  for (let k = 0; k < 5; k++) { const a = rot + k * Math.PI * 2 / 5, px = Math.cos(a) * 170, d = Math.sin(a); seg(g, [[px, 0], [px, 110 + k * 12]], 2, '#e8e0d0');
    g.save(); g.translate(px, 140 + k * 12); g.scale(0.75 + 0.25 * d, 1); ink(g, () => { g.beginPath(); for (let i = 0; i < 10; i++) { const aa = -Math.PI / 2 + i * Math.PI / 5, r2 = i % 2 ? 16 : 36; g.lineTo(Math.cos(aa) * r2, Math.sin(aa) * r2); } g.closePath(); }, ['#ffd84a', '#ff9ab8', '#8ad0f0', '#a8e08a', '#c8a0f0'][k], 4); g.restore(); }
  g.restore();
}

// ---------------- VOID (titles, data, phones) ----------------
export function voidSet(g, t, cam, o = {}) { const M = mood('void'), GY = GYf(), CX = E.W / 2; layer(g, cam, 0.3, (g) => { backdrop(g, o.sky || ['#1a1206', '#2a1c08', '#3a2608']); FX.stars(g, t, { count: 70, area: [0, 0, E.W, E.H], color: '#ffe8b0' }); glow(g, CX, E.H * 0.55, 900, o.glow || '#ffb020', 0.3); }); FX.dust(g, t, { count: 30, color: '#ffe0a0', a: 0.3 }); return { GY, CX, M }; }

// ---------------- grade ----------------
export function grade(g, kind, t = 0, amt = 1) {
  if (kind && amt > 0) {
    g.save();
    if (kind === 'ink') { g.globalCompositeOperation = 'multiply'; g.fillStyle = alpha('#f0cc90', 0.6 * amt); g.fillRect(0, 0, E.W, E.H); g.globalCompositeOperation = 'source-over'; const r = rng(3); g.fillStyle = alpha('#3a2410', 0.07 * amt); for (let i = 0; i < 500; i++) g.fillRect(r() * E.W, r() * E.H, 2 + r() * 3, 1 + r() * 2); g.strokeStyle = alpha('#3a2410', 0.5); g.lineWidth = 26; g.strokeRect(0, 0, E.W, E.H); }
    if (kind === 'cold') { g.globalCompositeOperation = 'multiply'; g.fillStyle = alpha('#a8c0e8', 0.45 * amt); g.fillRect(0, 0, E.W, E.H); }
    if (kind === 'warm') { g.globalCompositeOperation = 'soft-light'; g.fillStyle = alpha('#ffb060', 0.35 * amt); g.fillRect(0, 0, E.W, E.H); }
    if (kind === 'white') { g.fillStyle = alpha('#ffffff', amt); g.fillRect(0, 0, E.W, E.H); }
    g.restore();
  }
  g.save(); const gr = g.createRadialGradient(E.W / 2, E.H / 2, E.H * 0.38, E.W / 2, E.H / 2, E.W * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.4)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();
}

export const SETFN = { science, nursery, void: voidSet };
export const MOODS = { science: 'golden', nursery: 'interiorWarm', void: 'void' };
