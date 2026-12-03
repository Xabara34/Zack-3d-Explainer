// sets/school.js — cafeteria, classroom, kitchen, bedroom, bus, library garden, front yard, void.
// Every set: fn(g, t, cam, o) -> { GY, CX, M }. Characters are drawn by the director on depth 1.
import { E, V, mood, layer, backdrop, rr, seg, circle, ring, poly, linGrad, radGrad, glow, alpha, shade, mix, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { drawFigure, POSES, breathe, walkPose } from '/engine/rig2d.js';

const GYf = () => E.H * V(0.8, 0.68);
const plain = (head = 'none') => ({ top: 'none', head });
function floor(g, cam, M, GY, o = {}) {
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(o.color || M.floor, 0.05), shade(o.color || M.floor, -0.2), shade(M.dark, -0.3)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1.5;
    for (let y = GY + 14, k = 0; y < GY + 600; y += 14 + k * 7, k++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); }
    if (o.tiles !== false) for (let x = -E.W; x < E.W * 2; x += 150) { g.beginPath(); g.moveTo(x, GY); g.lineTo(E.W / 2 + (x - E.W / 2) * 2.6, GY + 600); g.stroke(); }
    (o.pools || []).forEach(([x, w, a]) => FX.pool(g, x, GY + 60, w, 50, o.poolColor || M.key, a ?? 0.18));
  });
}
// background people at a given depth
export function crowdAt(g, t, cam, depth, M, list) {
  layer(g, cam, depth, (g) => list.forEach((p, i) => {
    const walk = p.walk ? walkPose((t + i * 0.37) * Math.PI * 2 * 0.9) : null;
    drawFigure(g, { x: p.x + (p.walk ? p.walk * t * 140 : 0), y: p.y, s: p.s || 0.85, facing: p.f || 1, outfit: p.o || plain(p.h), pose: walk || breathe(POSES[p.pose || 'stand'], t, 1, i * 1.7), expr: p.e || 'neutral', dim: true, rim: { color: M.rim, dir: [-0.6, -0.6], w: 3 }, prop: p.prop, blink: ((t + i) % 3.3) > 3.2 }); }));
}
function lamp(g, x, y, len, M, a = 0.35) { seg(g, [[x, y - 400], [x, y + len]], 3, shade(M.dark, -0.3)); poly(g, [[x - 46, y + len + 34], [x + 46, y + len + 34], [x + 18, y + len], [x - 18, y + len]], shade(M.dark, -0.1)); glow(g, x, y + len + 40, 200, M.practical, a); FX.lightCone(g, x, y + len + 34, { len: 520, spread: 0.7, color: M.practical, a: 0.07 }); }

// ---------------- CAFETERIA ----------------
export function cafeteria(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorWarm'), GY = GYf(), CX = E.W / 2, wall = shade(M.wall, 0.02), top = GY - V(860, 1150);
  layer(g, cam, 0.2, (g) => { backdrop(g, M.sky); FX.sun(g, CX + 520, GY - 560, 60, '#fff3dc', M.key, 5); FX.clouds(g, { y: GY - 900, h: 200, color: '#fff0d8', a: 0.2, seed: 6 });
    const tc = shade(M.grass, -0.45); for (let i = -6; i < 14; i++) FX.tree(g, i * 230 + ((i * 41) % 70), GY - 200, 1.4 + ((i * 13) % 4) * 0.15, tc); g.fillStyle = shade(M.grass, -0.3); g.fillRect(-E.W, GY - 210, E.W * 3, 400); });
  layer(g, cam, 0.55, (g) => {
    g.save(); g.beginPath(); g.rect(-E.W, top - 300, E.W * 3, GY - top + 310);
    for (let i = -3; i <= 3; i++) g.rect(CX + i * 640 - 250, GY - V(760, 960), 500, V(470, 620));
    g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(wall, -0.3), wall, shade(wall, -0.15)]); g.fill('evenodd'); g.restore();
    for (let i = -3; i <= 3; i++) { const wx = CX + i * 640 - 250, wy = GY - V(760, 960), wh = V(470, 620);
      FX.windowFrame(g, { x: wx, y: wy, w: 500, h: wh, cols: 4, rows: 2, frame: shade(wall, -0.5), bar: 8 }, (g) => { g.fillStyle = alpha(M.key, 0.07); g.fillRect(wx, wy, 500, wh); });
      glow(g, wx + 250, wy + wh / 2, 520, M.key, 0.12); FX.godRays(g, wx + 250, wy + 30, { angle: Math.PI * 0.55, spread: 0.4, len: 1000, color: M.key, a: 0.05, t, count: 5 }); }
    g.fillStyle = shade(wall, -0.35); g.fillRect(-E.W, GY - 150, E.W * 3, 150);                       // wainscot
    g.fillStyle = shade(M.dark, -0.2); g.fillRect(-E.W, top - 300, E.W * 3, 300);
    // serving counter, menu board, vending machine (left side)
    const sx = CX - 1250; g.fillStyle = shade(M.wall, -0.4); g.fillRect(sx - 300, GY - 190, 560, 190); g.fillStyle = '#b9b3ad'; g.fillRect(sx - 310, GY - 200, 580, 14);
    for (let k = 0; k < 4; k++) { rr(g, sx - 270 + k * 135, GY - 236, 110, 36, 8); g.fillStyle = ['#d68a3a', '#7fb04a', '#e0c060', '#c0503a'][k]; g.fill(); }
    rr(g, sx - 260, GY - V(560, 700), 480, 200, 10); g.fillStyle = '#1d2a24'; g.fill(); text(g, "TODAY'S LUNCH", sx - 20, GY - V(520, 660), { size: 30, color: '#f2e6c8', font: FONTS.title, spacing: 3 });
    ['PIZZA ....... $3', 'FRIES ....... $2', 'TACOS ....... $3'].forEach((s2, k) => text(g, s2, sx - 20, GY - V(470, 610) + k * 40, { size: 22, color: '#cfe6d0', font: FONTS.ui, weight: 800 }));
    crowdAt(g, t, { x: 0 }, 0, M, [{ x: sx - 40, y: GY - 190 + 120, s: 0.9, f: 1, o: { top: 'tshirt', color: '#e8e4da', head: 'bun' }, pose: 'holdFront' }]);
    const vx = CX + 1180; rr(g, vx, GY - 420, 200, 420, 10); g.fillStyle = '#7a2a30'; g.fill(); g.fillStyle = alpha('#bfe6ff', 0.6); g.fillRect(vx + 18, GY - 400, 120, 260); glow(g, vx + 78, GY - 270, 200, '#bfe6ff', 0.2);
    for (let r2 = 0; r2 < 5; r2++) for (let c = 0; c < 3; c++) { g.fillStyle = ['#e04a3a', '#f2c21a', '#3a8ae0'][(r2 + c) % 3]; g.fillRect(vx + 28 + c * 36, GY - 388 + r2 * 50, 22, 30); }
    // pendant lamps
    for (let i = -4; i <= 4; i++) lamp(g, CX + i * 460 + 230, top, 120, M, 0.3);
    // banner
    rr(g, CX - 260, top + 40, 520, 70, 10); g.fillStyle = '#8a2a3a'; g.fill(); text(g, 'GO HAWKS!', CX, top + 76, { size: 38, color: '#f2c21a', font: FONTS.title, spacing: 6 });
  });
  floor(g, cam, M, GY, { pools: [[CX - 640, 420], [CX, 420], [CX + 640, 420]] });
  // back row of tables with diners
  layer(g, cam, 0.78, (g) => { for (let i = -3; i <= 3; i++) { const tx = CX + i * 620; g.fillStyle = shade(M.dark, 0.05); rr(g, tx - 240, GY - 112, 480, 14, 6); g.fill(); seg(g, [[tx - 200, GY - 100], [tx - 200, GY - 10]], 7, shade(M.dark, 0.1)); seg(g, [[tx + 200, GY - 100], [tx + 200, GY - 10]], 7, shade(M.dark, 0.1)); for (const k of [-1, 1]) { rr(g, tx + k * 120 - 50, GY - 128, 100, 16, 4); g.fillStyle = '#c9b8a4'; g.fill(); } } });
  if (o.crowd !== false) crowdAt(g, t, cam, 0.78, M, [-3, -2, -1, 1, 2, 3].flatMap((i, k) => [{ x: CX + i * 620 - 150, y: GY - 14, s: 0.72, f: 1, pose: 'sit', h: ['none', 'cap', 'ponytail', 'curly', 'bun', 'spiky'][k] }, { x: CX + i * 620 + 160, y: GY - 14, s: 0.72, f: -1, pose: k % 2 ? 'sit' : 'sitBack', h: ['bun', 'none', 'beanie', 'none', 'ponytail', 'cap'][k] }]));
  FX.dust(g, t, { count: 44, color: '#ffe6c4', a: 0.4, seed: 31 });
  return { GY, CX, M };
}
// foreground cafeteria table (characters sit behind it). Returns table-top y.
export function cafTable(g, cam, x, GY, w = 900, M = mood('interiorWarm'), items = true) {
  let top = GY - 120;
  layer(g, cam, 1.02, (g) => {
    rr(g, x - w / 2, top - 16, w, 22, 8); g.fillStyle = shade(M.wall, -0.5); g.fill(); g.fillStyle = alpha(M.key, 0.25); g.fillRect(x - w / 2 + 10, top - 16, w - 20, 3);
    seg(g, [[x - w / 2 + 70, top], [x - w / 2 + 70, GY]], 10, shade(M.dark, -0.1)); seg(g, [[x + w / 2 - 70, top], [x + w / 2 - 70, GY]], 10, shade(M.dark, -0.1));
    if (items) for (const k of [-0.3, 0.3]) { const ix = x + k * w; rr(g, ix - 70, top - 30, 140, 14, 4); g.fillStyle = '#b8b0a4'; g.fill(); rr(g, ix - 30, top - 52, 22, 24, 3); g.fillStyle = '#e0c060'; g.fill(); circle(g, ix + 30, top - 38, 14, '#d68a3a'); rr(g, ix - 70 + 112, top - 60, 18, 32, 3); g.fillStyle = '#7ab0e0'; g.fill(); }
  });
  return top - 16;
}

// ---------------- CLASSROOM ----------------
export function classroom(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorCool'), GY = GYf(), CX = E.W / 2, wall = shade(M.wall, 0.05), top = GY - V(860, 1150), dusk = o.mood === 'dusk';
  layer(g, cam, 0.2, (g) => { backdrop(g, M.sky); if (dusk) FX.sun(g, CX + 700, GY - 380, 70, '#fff0d8', M.key, 5); FX.skyline(g, { x: -E.W, y: GY - 260, w: E.W * 3, minH: 60, maxH: 260, color: shade(M.sky[0], -0.35), windowColor: alpha(M.practical, 0.5), lit: 0.2, seed: 9 }); });
  layer(g, cam, 0.6, (g) => {
    const wins = [CX + 640, CX + 1120, CX - 1500];
    g.save(); g.beginPath(); g.rect(-E.W, top - 300, E.W * 3, GY - top + 310); for (const wx of wins) g.rect(wx - 170, GY - V(780, 980), 340, V(560, 720));
    g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(wall, -0.25), wall, shade(wall, -0.12)]); g.fill('evenodd'); g.restore();
    for (const wx of wins) { const wy = GY - V(780, 980), wh = V(560, 720);
      FX.windowFrame(g, { x: wx - 170, y: wy, w: 340, h: wh, cols: 2, rows: 2, frame: shade(wall, -0.5), bar: 9, blinds: dusk ? 40 : 14 }, () => {});
      glow(g, wx, wy + wh / 2, 420, M.key, dusk ? 0.2 : 0.12);
      if (dusk) for (let k = 0; k < 9; k++) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha(M.key, 0.05); g.beginPath(); g.moveTo(wx - 170, wy + 40 + k * 60); g.lineTo(wx + 170, wy + 40 + k * 60); g.lineTo(wx - 400, GY + 200 + k * 30); g.lineTo(wx - 760, GY + 200 + k * 30); g.fill(); g.restore(); } }
    g.fillStyle = shade(wall, -0.3); g.fillRect(-E.W, GY - 130, E.W * 3, 130); g.fillStyle = shade(M.dark, -0.2); g.fillRect(-E.W, top - 300, E.W * 3, 300);
    // chalkboard
    const bx = CX - 560, by = GY - V(720, 920), bw = 980, bh = 360;
    g.fillStyle = '#5a3a22'; g.fillRect(bx - 18, by - 18, bw + 36, bh + 36); g.fillStyle = '#1f3a2e'; g.fillRect(bx, by, bw, bh); glow(g, bx + bw / 2, by + bh / 2, 520, '#3a6a52', 0.1);
    g.fillStyle = alpha('#ffffff', 0.05); for (let k = 0; k < 6; k++) g.fillRect(bx + 60 + k * 150, by + 30 + (k % 3) * 70, 120, 6);
    const lines = o.board || ['ENGLISH 11', 'Romeo & Juliet: Act 2', 'Essay due FRIDAY'];
    lines.forEach((s2, k) => text(g, s2, bx + 40, by + 70 + k * 80, { size: k ? 40 : 52, color: alpha('#eef2e8', 0.85), font: FONTS.title, align: 'left', weight: 600 }));
    g.fillStyle = '#5a3a22'; g.fillRect(bx, by + bh + 14, bw, 14); g.fillStyle = '#f2f2e8'; g.fillRect(bx + 120, by + bh + 6, 40, 8);
    FX.clock(g, CX + 230, by - 10, 46, 14 * 3600 + 25 * 60 + t * 30, { face: '#efe6d6' });
    // posters + bookshelf + flag
    for (const [px, c] of [[CX - 1000, '#c0503a'], [CX + 320, '#3a7ab0']]) { g.fillStyle = c; g.fillRect(px, GY - V(700, 900), 150, 200); g.fillStyle = alpha('#fff', 0.6); g.fillRect(px + 20, GY - V(680, 880), 110, 20); g.fillRect(px + 20, GY - V(640, 840), 80, 12); }
    const sx2 = CX - 1400; g.fillStyle = '#4a2e1e'; g.fillRect(sx2, GY - 420, 260, 420); const r = rng(7);
    for (let s2 = 0; s2 < 4; s2++) { g.fillStyle = '#2e1c12'; g.fillRect(sx2 + 10, GY - 410 + s2 * 100 + 86, 240, 8); for (let b = 0; b < 9; b++) { g.fillStyle = ['#c0503a', '#3a7ab0', '#e0c060', '#4a8a5a', '#8a5ad6'][Math.floor(r() * 5)]; const bh2 = 60 + r() * 20; g.fillRect(sx2 + 16 + b * 26, GY - 410 + s2 * 100 + 86 - bh2, 22, bh2); } }
    circle(g, sx2 + 200, GY - 470, 40, '#3a7ab0'); seg(g, [[sx2 + 200, GY - 430], [sx2 + 200, GY - 420]], 6, '#c9a24a');
  });
  floor(g, cam, M, GY, { color: shade(M.floor, 0.1), pools: [[CX + 640, 380, 0.14], [CX + 1120, 380, 0.14]] });
  // rows of desks with students (mid)
  if (o.desks !== false) layer(g, cam, 0.82, (g) => {
    for (let i = -4; i <= 4; i++) { const dx = CX + i * 330; rr(g, dx - 90, GY - 108, 180, 14, 4); g.fillStyle = shade(M.wall, -0.35); g.fill(); seg(g, [[dx - 70, GY - 96], [dx - 70, GY - 8]], 6, shade(M.dark, -0.1)); seg(g, [[dx + 70, GY - 96], [dx + 70, GY - 8]], 6, shade(M.dark, -0.1)); }
  });
  if (o.students) crowdAt(g, t, cam, 0.82, M, [-4, -3, -1, 1, 2, 4].map((i, k) => ({ x: CX + i * 330 - 20, y: GY - 10, s: 0.75, f: k % 2 ? -1 : 1, pose: o.studentPose || 'sit', h: ['cap', 'ponytail', 'none', 'curly', 'bun', 'spiky'][k], e: o.studentExpr })));
  FX.dust(g, t, { count: 36, color: dusk ? '#ffe2b8' : '#dfe8ff', a: 0.35, seed: 41 });
  return { GY, CX, M };
}
export function desk(g, cam, x, GY, M, depth = 1.02) { layer(g, cam, depth, (g) => { rr(g, x - 120, GY - 118, 240, 18, 5); g.fillStyle = shade(M.wall, -0.45); g.fill(); seg(g, [[x - 100, GY - 100], [x - 100, GY]], 8, shade(M.dark, -0.2)); seg(g, [[x + 100, GY - 100], [x + 100, GY]], 8, shade(M.dark, -0.2)); g.fillStyle = '#e8e0c8'; g.fillRect(x - 40, GY - 128, 70, 10); }); return GY - 118; }

// ---------------- KITCHEN ----------------
export function kitchen(g, t, cam, o = {}) {
  const M = mood(o.mood || 'golden'), GY = GYf(), CX = E.W / 2, wall = shade(M.wall, 0.12);
  layer(g, cam, 0.2, (g) => { backdrop(g, M.sky); FX.sun(g, CX - 120, GY - 420, 64, '#fff3dc', M.key, 6); FX.hills(g, { y: GY - 300, amp: 60, color: shade(M.grass, -0.45) }); for (let i = -4; i < 8; i++) FX.tree(g, i * 300, GY - 300, 1.1, shade(M.grass, -0.55)); });
  layer(g, cam, 0.6, (g) => {
    const wx = CX - 360, wy = GY - V(760, 960), ww = 520, wh = 360;
    g.save(); g.beginPath(); g.rect(-E.W, -E.H, E.W * 3, E.H * 3); g.rect(wx, wy, ww, wh); g.fillStyle = linGrad(g, 0, 0, 0, GY, [shade(wall, -0.3), wall]); g.fill('evenodd'); g.restore();
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 2, rows: 1, frame: '#f2e6d6', bar: 12 }, () => {}); glow(g, wx + ww / 2, wy + wh / 2, 520, M.key, 0.22);
    FX.godRays(g, wx + ww / 2, wy + 40, { angle: Math.PI * 0.42, spread: 0.45, len: 1200, color: M.key, a: 0.07, t });
    // upper cabinets
    for (let i = -5; i <= 5; i++) { const cx = CX + i * 170; if (cx > wx - 160 && cx < wx + ww + 10) continue; rr(g, cx - 78, GY - V(860, 1060), 156, 260, 6); g.fillStyle = shade('#b88a5a', -0.35); g.fill(); seg(g, [[cx + 50, GY - V(640, 840)], [cx + 50, GY - V(620, 820)]], 5, '#e8d8b8'); }
    // counter + lower cabinets + sink + pans
    g.fillStyle = shade('#b88a5a', -0.45); g.fillRect(-E.W, GY - 330, E.W * 3, 330); g.fillStyle = '#d8cfc0'; g.fillRect(-E.W, GY - 344, E.W * 3, 18);
    for (let i = -8; i <= 8; i++) { g.strokeStyle = shade('#b88a5a', -0.6); g.lineWidth = 3; g.strokeRect(CX + i * 170 - 75, GY - 310, 150, 290); }
    seg(g, [[wx + ww / 2, GY - 344], [wx + ww / 2, GY - 420], [wx + ww / 2 + 50, GY - 420]], 8, '#a8a8b0');
    for (const [px, r2] of [[CX + 360, 44], [CX + 470, 36], [CX + 570, 30]]) { seg(g, [[px, GY - V(860, 1060)], [px, GY - V(760, 960)]], 3, '#6a6a70'); circle(g, px, GY - V(720, 920), r2, '#3a3a44'); }
    // fridge with magnets
    const fx = CX + 980; rr(g, fx - 130, GY - 720, 260, 720, 16); g.fillStyle = '#d8dce0'; g.fill(); g.fillStyle = '#b8bcc4'; g.fillRect(fx - 130, GY - 470, 260, 8); seg(g, [[fx - 100, GY - 640], [fx - 100, GY - 520]], 8, '#9a9ea8');
    for (const [mx, my, c] of [[fx - 20, GY - 640, '#e04a3a'], [fx + 50, GY - 600, '#f2c21a'], [fx + 10, GY - 560, '#3a8ae0']]) { g.fillStyle = '#fff'; g.fillRect(mx - 30, my - 20, 60, 44); circle(g, mx, my - 20, 8, c); }
    // TV on the side counter
    const tx = CX - 1050; FX.screen(g, { x: tx - 170, y: GY - 640, w: 340, h: 200, bg: '#20304a', glowC: '#9fd0ff', a: 0.2 }, (g, x, y, w, h) => { g.fillStyle = '#3a6ab0'; g.fillRect(x, y, w, h); circle(g, x + w * 0.7, y + h * 0.4, 30, '#f2c21a'); g.fillStyle = '#2a8a4a'; g.fillRect(x, y + h * 0.7, w, h * 0.3); });
  });
  floor(g, cam, M, GY, { color: shade('#8a6a4a', -0.4), pools: [[CX - 100, 480, 0.2]] });
  FX.dust(g, t, { count: 40, color: '#fff0d0', a: 0.45, seed: 51 });
  return { GY, CX, M };
}
export function kTable(g, cam, x, GY, M, w = 620) { layer(g, cam, 1.02, (g) => { rr(g, x - w / 2, GY - 140, w, 20, 6); g.fillStyle = '#5a3a26'; g.fill(); seg(g, [[x - w / 2 + 50, GY - 120], [x - w / 2 + 50, GY]], 10, '#3a2418'); seg(g, [[x + w / 2 - 50, GY - 120], [x + w / 2 - 50, GY]], 10, '#3a2418'); circle(g, x - 80, GY - 150, 34, '#f2efe8'); for (let k = 0; k < 3; k++) { g.fillStyle = '#d8a050'; g.beginPath(); g.ellipse(x - 80, GY - 160 - k * 7, 26, 7, 0, 0, 7); g.fill(); } }); return GY - 140; }

// ---------------- BEDROOM ----------------
export function bedroom(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2, dawn = o.dawn ?? 0.6;
  layer(g, cam, 0.2, (g) => { backdrop(g, ['#1a1e44', mix('#3a3a70', '#e8956b', dawn), mix('#3a3570', '#f7cf98', dawn)]); FX.stars(g, t, { count: 80 }); FX.skyline(g, { x: -E.W, y: GY - 330, w: E.W * 3, minH: 60, maxH: 200, color: '#141634', windowColor: alpha(M.practical, 0.6), lit: 0.2 }); });
  layer(g, cam, 0.6, (g) => {
    const wx = CX + 220, wy = GY - V(780, 980), ww = 520, wh = 460;
    g.save(); g.beginPath(); g.rect(-E.W, -E.H, E.W * 3, E.H * 3); g.rect(wx, wy, ww, wh); g.fillStyle = linGrad(g, 0, 0, 0, GY, ['#1b1d3a', '#2a2c50']); g.fill('evenodd'); g.restore();
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 2, rows: 2, frame: '#151630', bar: 10 }, () => {}); glow(g, wx + ww / 2, wy + wh / 2, 500, mix('#a9b8ff', '#ffc68a', dawn), 0.16);
    // curtains
    for (const [cx, d] of [[wx - 60, 1], [wx + ww + 60, -1]]) { g.fillStyle = '#3a2a5a'; g.beginPath(); g.moveTo(cx - 60, wy - 40); g.lineTo(cx + 60, wy - 40); g.quadraticCurveTo(cx + 20 * d, wy + wh / 2, cx + 50, wy + wh + 60); g.lineTo(cx - 50, wy + wh + 60); g.closePath(); g.fill(); }
    // posters
    for (const [px, c, s2] of [[CX - 760, '#e04a3a', 'GAME'], [CX - 520, '#3a8ae0', 'BAND'], [CX + 900, '#f2c21a', 'NBA']]) { g.fillStyle = c; g.fillRect(px, GY - 760, 170, 230); text(g, s2, px + 85, GY - 640, { size: 36, color: alpha('#fff', 0.8), font: FONTS.title }); }
    // desk + lamp
    g.fillStyle = '#2a2240'; g.fillRect(CX - 1180, GY - 300, 380, 24); seg(g, [[CX - 1150, GY - 280], [CX - 1150, GY]], 10, '#1c1830'); seg(g, [[CX - 830, GY - 280], [CX - 830, GY]], 10, '#1c1830');
    seg(g, [[CX - 900, GY - 300], [CX - 940, GY - 420], [CX - 880, GY - 460]], 7, '#3a3450'); glow(g, CX - 870, GY - 450, 220, M.practical, 0.35);
  });
  floor(g, cam, M, GY, { color: '#24203a', tiles: false, poolColor: '#a9b8ff', pools: [[CX + 480, 420, 0.14]] });
  layer(g, cam, 0.92, (g) => { FX.bed(g, { x: CX - 560, y: GY, w: 560, color: '#4a4a8a', frame: '#1e1a34', pillow: '#d8d4ec' });
    g.fillStyle = '#2a2240'; g.fillRect(CX + 40, GY - 140, 120, 140); });
  FX.dust(g, t, { count: 22, color: '#cfd8ff', a: 0.3, seed: 61 });
  return { GY, CX, M };
}

// ---------------- BUS ----------------
export function bus(g, t, cam, o = {}) {
  const M = mood(o.mood || 'day'), GY = GYf(), CX = E.W / 2, wall = '#c8a640', top = GY - V(760, 1000);
  layer(g, cam, 0.15, (g) => { backdrop(g, M.sky); const sh = -(t * 900) % 2400; FX.skyline(g, { x: -E.W + sh, y: GY - 260, w: E.W * 5, minH: 120, maxH: 420, color: shade(M.wall, -0.15), windowColor: '#fff2c8', lit: 0.3, seed: 12 }); for (let i = -6; i < 20; i++) FX.tree(g, ((i * 260 - t * 1500) % 4200) + 2200 - E.W, GY - 200, 1.2, shade(M.grass, -0.3)); });
  layer(g, cam, 0.6, (g) => {
    g.save(); g.beginPath(); g.rect(-E.W, top - 300, E.W * 3, GY - top + 310); for (let i = -4; i <= 4; i++) rr(g, CX + i * 420 - 180, GY - V(640, 860), 360, V(260, 340), 24);
    g.fillStyle = linGrad(g, 0, top, 0, GY, ['#e8d8a8', '#bfae86', '#8a7a5a']); g.fill('evenodd'); g.restore();
    for (let i = -4; i <= 4; i++) { rr(g, CX + i * 420 - 180, GY - V(640, 860), 360, V(260, 340), 24); g.strokeStyle = '#6a6a70'; g.lineWidth = 10; g.stroke(); glow(g, CX + i * 420, GY - V(510, 690), 300, M.key, 0.08); }
    g.fillStyle = '#3a3a44'; g.fillRect(-E.W, top - 300, E.W * 3, 330); g.fillStyle = '#efe8d0'; for (let i = -6; i <= 6; i++) g.fillRect(CX + i * 300 - 100, top + 10, 200, 14);
    g.fillStyle = wall; g.fillRect(-E.W, GY - V(330, 480), E.W * 3, 20);
    for (let i = -4; i <= 4; i++) seg(g, [[CX + i * 420 + 210, top + 30], [CX + i * 420 + 210, GY]], 8, '#c8c8d0');
  });
  floor(g, cam, M, GY, { color: '#4a4a52', tiles: false });
  layer(g, cam, 0.85, (g) => { for (let i = -5; i <= 5; i++) { const sx = CX + i * 420; rr(g, sx - 30, GY - 330, 50, 250, 14); g.fillStyle = '#3a5a8a'; g.fill(); rr(g, sx - 30, GY - 140, 230, 50, 12); g.fill(); seg(g, [[sx + 150, GY - 90], [sx + 150, GY]], 8, '#6a6a70'); } });
  return { GY, CX, M };
}
export function busSeat(g, cam, x, GY, depth = 1.03) { layer(g, cam, depth, (g) => { rr(g, x - 30, GY - 330, 50, 250, 14); g.fillStyle = '#2f4f80'; g.fill(); seg(g, [[x - 10, GY - 330], [x + 2, GY - 90]], 3, alpha('#fff', 0.1)); }); }

// ---------------- LIBRARY GARDEN (exterior, golden → dusk) ----------------
export function library(g, t, cam, o = {}) {
  const M = mood(o.mood || 'golden'), GY = GYf(), CX = E.W / 2, stone = shade(M.wall, 0.1);
  layer(g, cam, 0.12, (g) => { backdrop(g, M.sky); FX.sun(g, CX + 540, GY - 420, 80, '#fff3dc', M.key, 6); FX.clouds(g, { y: GY - 900, h: 260, color: '#ffe6c4', a: 0.2, seed: 2 }); });
  layer(g, cam, 0.4, (g) => { for (let i = -6; i < 12; i++) FX.tree(g, i * 280 + 60, GY - 120, 1.6 + ((i * 17) % 5) * 0.12, shade(M.grass, -0.55)); });
  layer(g, cam, 0.58, (g) => {
    const L = CX - 1500, W2 = 2100, top = GY - V(780, 1000);
    g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(stone, -0.15), shade(stone, -0.35)]); g.fillRect(L, top, W2, GY - top);
    poly(g, [[L - 40, top], [L + W2 + 40, top], [L + W2 / 2, top - 160]], shade(stone, -0.4)); text(g, 'LIBRARY', L + W2 / 2, top + 60, { size: 46, color: alpha(M.practical, 0.85), font: FONTS.title, spacing: 14 });
    for (let i = 0; i < 6; i++) { const ax = L + 140 + i * 330, ay = top + 140, aw = 200, ah = 420;
      FX.windowFrame(g, { x: ax, y: ay, w: aw, h: ah, cols: 2, rows: 3, frame: shade(stone, -0.55), bar: 8, arch: true }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, [M.practical, shade(M.practical, -0.4)]); g.fillRect(x, y, w, h); for (let b = 0; b < 8; b++) { g.fillStyle = alpha(shade(M.dark, 0.1), 0.6); g.fillRect(x + 6 + b * 24, y + h - 60, 18, 50); } });
      glow(g, ax + aw / 2, ay + ah / 2, 260, M.practical, 0.18); }
    for (let i = 0; i < 4; i++) { g.fillStyle = shade(stone, -0.25 - i * 0.05); g.fillRect(L + W2 / 2 - 300 - i * 40, GY - 30 * (4 - i), 600 + i * 80, 30); }
  });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(M.grass, -0.2), shade(M.grass, -0.55)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    g.fillStyle = shade(M.road, 0.15); g.beginPath(); g.moveTo(-E.W, GY + 40); g.lineTo(E.W * 2, GY + 40); g.lineTo(E.W * 2, GY + 140); g.lineTo(-E.W, GY + 140); g.fill();
    FX.pool(g, CX + 300, GY + 60, 700, 80, M.key, 0.18);
    FX.lampPost(g, CX - 760, GY + 40, 360, { light: M.practical, a: 0.12 }); FX.lampPost(g, CX + 1100, GY + 40, 360, { light: M.practical, a: 0.12 });
    for (const bx of [CX - 1200, CX + 700]) { g.fillStyle = shade(M.grass, -0.4); g.beginPath(); g.ellipse(bx, GY + 10, 120, 50, 0, Math.PI, 0); g.fill(); }
  });
  FX.dust(g, t, { count: 40, color: '#ffe2b0', a: 0.45, seed: 71 });
  return { GY, CX, M };
}
export function bench(g, cam, x, GY, depth = 1.0) { layer(g, cam, depth, (g) => { const c = '#3a2418'; for (let k = 0; k < 3; k++) { rr(g, x - 260, GY - 100 - k * 16, 520, 12, 4); g.fillStyle = shade('#8a5a36', -0.25 - k * 0.05); g.fill(); } for (let k = 0; k < 3; k++) { rr(g, x - 260, GY - 200 - k * 22, 520, 14, 4); g.fillStyle = shade('#8a5a36', -0.2); g.fill(); } for (const dx of [-220, 220]) { seg(g, [[x + dx, GY - 90], [x + dx, GY]], 10, c); seg(g, [[x + dx, GY - 220], [x + dx, GY - 100]], 8, c); } }); return GY - 100; }

// ---------------- FRONT YARD (school exterior) ----------------
export function frontyard(g, t, cam, o = {}) {
  const M = mood(o.mood || 'golden'), GY = GYf(), CX = E.W / 2, brick = shade('#8a4a3a', -0.25);
  layer(g, cam, 0.12, (g) => { backdrop(g, M.sky); FX.sun(g, CX - 700, GY - 500, 80, '#fff3dc', M.key, 6); FX.clouds(g, { y: GY - 950, h: 260, color: '#ffe6c4', a: 0.18, seed: 5 }); });
  layer(g, cam, 0.5, (g) => {
    const L = CX - 1700, W2 = 3400, top = GY - V(640, 840);
    g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(brick, 0.05), shade(brick, -0.25)]); g.fillRect(L, top, W2, GY - top);
    g.fillStyle = shade(brick, -0.45); g.fillRect(L, top - 20, W2, 24);
    // clock tower
    g.fillStyle = shade(brick, 0.0); g.fillRect(CX - 170, top - 380, 340, 400); poly(g, [[CX - 200, top - 380], [CX + 200, top - 380], [CX, top - 560]], shade(brick, -0.4));
    FX.clock(g, CX, top - 240, 90, 15 * 3600 + 20 * 60 + t * 20, { face: '#f2ecdc' }); glow(g, CX, top - 240, 200, M.practical, 0.2);
    rr(g, CX - 330, top + 20, 660, 70, 8); g.fillStyle = shade(brick, -0.5); g.fill(); text(g, 'WESTVIEW HIGH SCHOOL', CX, top + 56, { size: 36, color: '#f2e6c8', font: FONTS.title, spacing: 6 });
    for (let i = -7; i <= 7; i++) for (let r2 = 0; r2 < 2; r2++) { if (Math.abs(i) < 2 && r2 === 1) continue; const wx = CX + i * 210 - 70, wy = top + 130 + r2 * 220; FX.windowFrame(g, { x: wx, y: wy, w: 140, h: 170, cols: 2, rows: 2, frame: shade(brick, -0.6), bar: 6 }, (g, x, y, w, h) => { g.fillStyle = (i + r2 * 3) % 4 === 0 ? M.practical : linGrad(g, 0, y, 0, y + h, [mix(M.sky[2], '#ffffff', 0.2), shade(M.sky[1], -0.3)]); g.fillRect(x, y, w, h); }); }
    // doors + steps + railings
    g.fillStyle = shade(brick, -0.6); g.fillRect(CX - 170, GY - 330, 340, 300); for (const d of [-1, 1]) { g.fillStyle = alpha(M.practical, 0.7); g.fillRect(CX + d * 85 - 70, GY - 310, 140, 270); }
    for (let i = 0; i < 4; i++) { g.fillStyle = shade('#a89a8a', -0.2 - i * 0.06); g.fillRect(CX - 360 - i * 50, GY - 28 * (4 - i) + 0, 720 + i * 100, 28); }
    for (const d of [-1, 1]) seg(g, [[CX + d * 380, GY - 120], [CX + d * 520, GY - 10]], 6, '#2a2430');
    // flagpole
    seg(g, [[CX + 900, GY], [CX + 900, top - 300]], 8, '#c8c8d0'); const wv = Math.sin(t * 3) * 10; poly(g, [[CX + 904, top - 290], [CX + 1080, top - 270 + wv], [CX + 904, top - 190]], '#3a6ab0');
  });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(M.road, 0.2), shade(M.road, -0.3)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    g.fillStyle = alpha('#f2e6c8', 0.5); for (let x = -E.W; x < E.W * 2; x += 300) g.fillRect(x, GY + 150, 150, 8);
    for (let i = -4; i < 8; i++) FX.tree(g, i * 700 + 300, GY + 10, 1.4, shade(M.grass, -0.5));
    FX.lampPost(g, CX - 1000, GY + 20, 380, { light: M.practical, a: 0.1 });
    FX.pool(g, CX, GY + 80, 900, 90, M.key, 0.16);
  });
  FX.dust(g, t, { count: 36, color: '#ffe2b0', a: 0.4, seed: 81 });
  return { GY, CX, M };
}
// sports car (side view), for Adrian
export function sportsCar(g, x, y, s = 1, color = '#d8d0c4') {
  g.save(); g.translate(x, y); g.scale(s, s);
  poly(g, [[-260, -30], [-250, -80], [-140, -100], [-60, -150], [90, -150], [170, -100], [260, -86], [270, -30]], color);
  g.fillStyle = alpha('#1a2030', 0.9); g.beginPath(); g.moveTo(-40, -140); g.lineTo(80, -140); g.lineTo(140, -100); g.lineTo(-110, -100); g.closePath(); g.fill();
  g.fillStyle = alpha('#9fd8ff', 0.35); g.fillRect(-30, -136, 60, 10);
  for (const wx of [-160, 170]) { circle(g, wx, -26, 42, '#111'); circle(g, wx, -26, 22, '#c9a24a'); }
  circle(g, 262, -66, 9, '#fff6d8'); glow(g, 262, -66, 90, '#fff6d8', 0.4); g.fillStyle = shade(color, -0.3); g.fillRect(-250, -60, 515, 6);
  g.restore();
}

// ---------------- VOID (titles, data, end) ----------------
export function voidSet(g, t, cam, o = {}) { const M = mood('void'), GY = GYf(), CX = E.W / 2; layer(g, cam, 0.3, (g) => { backdrop(g, o.sky || M.sky); FX.stars(g, t, { count: 90, area: [0, 0, E.W, E.H] }); glow(g, CX, E.H * 0.55, 900, o.glow || '#3a4a8a', 0.35); }); FX.dust(g, t, { count: 30, color: '#cfe0ff', a: 0.3 }); return { GY, CX, M }; }
