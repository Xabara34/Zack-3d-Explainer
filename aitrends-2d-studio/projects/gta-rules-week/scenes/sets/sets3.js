// sets/sets3.js — the wanted-level world: festival plaza (with the sloped access road + loading bay), zebra crossing,
// shopping-centre entrance, Max's room, the night stoop, the CCTV office. Each: fn(g, t, cam, o) -> { GY, CX, M }.
import { E, V, mood, layer, backdrop, rr, seg, circle, ring, poly, linGrad, glow, alpha, shade, mix, text, FONTS, rng, lerp, clamp } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { ink, box, crowdAt, GYf } from './sets.js';
import { crowdList, noahroom, table } from './sets2.js';

const INK = '#0a0a10';
const SKY = { noon: ['#4a9ae0', '#8ac8f8', '#e8f4ff'], day: ['#5aa8e8', '#a8d4f8', '#f2f6ff'], dusk: ['#2a2a6a', '#b85a8a', '#ffb070'], night: ['#0a0e2a', '#1a2050', '#2a3070'] };

// ---------------- props ----------------
// white delivery van, side view facing left (towards the crowd). x,y = centre of the wheel-line. o: { door (0-1 open), wheel (rotation), lights, driver }
export function van(g, x, y, s = 1, rot = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ink(g, () => { g.beginPath(); g.moveTo(-330, -60); g.lineTo(-330, -230); g.quadraticCurveTo(-320, -300, -250, -320); g.lineTo(-150, -330); g.lineTo(-140, -470); g.lineTo(340, -470); g.lineTo(340, -60); g.closePath(); }, '#f2f2f6', 7);
  g.fillStyle = '#bfe4ff'; g.beginPath(); g.moveTo(-300, -220); g.quadraticCurveTo(-292, -284, -240, -298); g.lineTo(-170, -306); g.lineTo(-170, -220); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#e04a3a'; g.fillRect(-140, -250, 480, 40); text(g, 'FRESH DELIVERIES', 100, -340, { size: 44, color: '#2a6ab0', font: FONTS.title });
  seg(g, [[-150, -320], [-150, -70]], 5, '#c8c8d0'); // cab door line
  if (o.door) { g.save(); g.translate(-150, -320); ink(g, () => { g.beginPath(); g.moveTo(0, 0); g.lineTo(-150 * (1 - o.door * 0.7), 10); g.lineTo(-150 * (1 - o.door * 0.7), 250); g.lineTo(0, 250); g.closePath(); }, '#e8e8f0', 5); g.restore(); }
  if (o.driver) { circle(g, -220, -250, 36, INK); }
  box(g, -345, -110, 50, 40, '#c8c8d0', 8, 4); circle(g, -320, -150, 16, o.lights ? '#fff2a0' : '#f2efe0'); if (o.lights) glow(g, -330, -150, 160, '#fff2a0', 0.6);
  for (const wx of [-200, 220]) { circle(g, wx, -40, 66, INK); circle(g, wx, -40, 30, '#8a8a96'); const a = o.wheel || 0; for (let k = 0; k < 3; k++) seg(g, [[wx, -40], [wx + Math.cos(a + k * 2.1) * 26, -40 + Math.sin(a + k * 2.1) * 26]], 5, INK); }
  g.restore();
}
// family car, side view. facing 1 = drives right
export function carSide(g, x, y, s = 1, color = '#3a6ab0', facing = 1, o = {}) {
  g.save(); g.translate(x, y); g.scale(s * facing, s);
  ink(g, () => rr(g, -300, -170, 600, 120, 50), color, 7); ink(g, () => { g.beginPath(); g.moveTo(-170, -170); g.lineTo(-110, -280); g.lineTo(120, -280); g.lineTo(200, -170); g.closePath(); }, color, 7);
  g.fillStyle = '#bfe4ff'; g.beginPath(); g.moveTo(-145, -178); g.lineTo(-98, -262); g.lineTo(0, -262); g.lineTo(0, -178); g.closePath(); g.fill(); g.beginPath(); g.moveTo(16, -178); g.lineTo(16, -262); g.lineTo(112, -262); g.lineTo(176, -178); g.closePath(); g.fill();
  if (o.driver) { circle(g, 70, -220, 34, INK); }
  circle(g, 290, -130, 14, '#fff2a0'); if (o.brake) { circle(g, -292, -130, 16, '#ff3a3a'); glow(g, -300, -130, 120, '#ff3a3a', 0.6); }
  for (const wx of [-180, 180]) { circle(g, wx, -40, 54, INK); circle(g, wx, -40, 24, '#8a8a96'); }
  g.restore();
}
// steel crowd-control barrier: n panels starting at x
export function barrier(g, x, GY, n = 3, w = 300, bent = 0) {
  for (let i = 0; i < n; i++) { const bx = x + i * w; g.save(); if (bent && i === 0) { g.translate(bx + w, GY); g.rotate(-bent); g.translate(-bx - w, -GY); }
    seg(g, [[bx, GY - 200], [bx + w - 10, GY - 200]], 9, '#b8bcc8'); seg(g, [[bx, GY - 60], [bx + w - 10, GY - 60]], 9, '#b8bcc8');
    for (let k = 0; k <= 8; k++) seg(g, [[bx + k * (w - 10) / 8, GY - 200], [bx + k * (w - 10) / 8, GY - 60]], 5, '#9aa0ae');
    seg(g, [[bx + 20, GY - 60], [bx - 10, GY]], 7, '#8a8e9a'); seg(g, [[bx + w - 30, GY - 60], [bx + w, GY]], 7, '#8a8e9a'); g.restore(); }
}
export function post(g, x, GY, s = 1) { ink(g, () => rr(g, x - 40 * s, GY - 190 * s, 80 * s, 190 * s, 14 * s), '#b8b4aa', 5); g.fillStyle = '#e8c84a'; g.fillRect(x - 38 * s, GY - 160 * s, 76 * s, 18 * s); }
export function balloon(g, x, y, c = '#ff4a6a', t = 0) { const sw = Math.sin(t * 2) * 10; seg(g, [[x, y], [x + sw, y - 160]], 2.5, '#f2efe6'); ink(g, () => { g.beginPath(); g.ellipse(x + sw, y - 210, 42, 52, 0, 0, 7); }, c, 4); circle(g, x + sw - 14, y - 228, 9, alpha('#fff', 0.6)); }
export function stall(g, x, GY, label, c = '#e04a3a', t = 0) {
  box(g, x - 200, GY - 300, 400, 300, '#f2efe6', 6, 5); for (let k = 0; k < 5; k++) poly(g, [[x - 220 + k * 88, GY - 380], [x - 132 + k * 88, GY - 380], [x - 176 + k * 88, GY - 320]], k % 2 ? c : '#fff');
  ink(g, () => rr(g, x - 225, GY - 400, 450, 30, 6), c, 5); text(g, label, x, GY - 430, { size: 34, color: '#ffd23a', font: FONTS.title, stroke: 6, strokeColor: INK }); glow(g, x, GY - 200, 260, '#ffd890', 0.2);
  box(g, x - 210, GY - 150, 420, 30, '#c8a070', 6, 5);
}
export function phoneProp(g, x, y, s = 1, rec = true, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); ink(g, () => rr(g, -30, -55, 60, 110, 12), '#16161e', 4); g.fillStyle = '#8ad0ff'; g.fillRect(-24, -46, 48, 90); if (rec && Math.floor(t * 2) % 2 === 0) circle(g, 14, -36, 6, '#ff3a3a'); g.restore(); }

// ---------------- FESTIVAL PLAZA ----------------
// o: { time:'noon'|'dusk', fest (stalls, bunting, lights), crowd, slope (access road), bay (loading bay + camera), barrierX, posts:[x..], sirens, stallX, truck (food truck), crowdE }
export function plaza(g, t, cam, o = {}) {
  const time = o.time || 'dusk', night = time === 'dusk', M = mood(night ? 'dusk' : 'day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, SKY[time] || SKY.dusk); if (night) { FX.stars(g, t, { count: 50 }); FX.sun(g, CX - 900, GY - 420, 90, '#ffe6b0', '#ff9a6a', 5); } else { FX.sun(g, CX + 900, GY - 1000, 70); FX.clouds(g, { y: GY - 1050, h: 260, color: '#fff', a: 0.5, seed: 4 }); } });
  layer(g, cam, 0.3, (g) => { FX.skyline(g, { x: -E.W * 1.5, y: GY - 260, w: E.W * 4, minH: 200, maxH: 640, color: night ? '#3a2a5a' : '#7a9ac8', windowColor: night ? '#ffd59a' : '#e8f0ff', lit: night ? 0.45 : 0.2, seed: 5 }); });
  layer(g, cam, 0.5, (g) => {
    for (let i = -4; i <= 3; i++) { const bx = CX + i * 560 - 200, c = ['#a8584a', '#c8885a', '#8a6a9a', '#5a7a9a'][(i + 8) % 4]; g.fillStyle = shade(c, night ? -0.35 : 0); g.fillRect(bx, GY - 760, 540, 760); for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { const lit = (r * 7 + k * 3 + i) % 3 !== 0; g.fillStyle = night && lit ? '#ffcf7a' : night ? '#2a2038' : '#cfe4f6'; g.fillRect(bx + 50 + k * 120, GY - 700 + r * 150, 70, 90); } g.fillStyle = shade(c, -0.5); g.fillRect(bx, GY - 780, 540, 30); }
    if (o.bay !== false) { const bx = CX + 900; box(g, bx - 40, GY - 820, 900, 820, night ? '#4a4a5a' : '#8a8a9a', 0, 6); box(g, bx + 40, GY - 560, 520, 560, '#6a6a78', 0, 5); for (let k = 0; k < 14; k++) seg(g, [[bx + 40, GY - 560 + k * 40], [bx + 560, GY - 560 + k * 40]], 3, '#5a5a66');
      text(g, 'LOADING BAY', bx + 300, GY - 610, { size: 40, color: '#ffd23a', font: FONTS.title, stroke: 6, strokeColor: INK });
      // the camera above the loading bay
      g.save(); g.translate(bx + 640, GY - 700); seg(g, [[0, 0], [0, -40]], 8, '#2a2a30'); ink(g, () => rr(g, -70, -20, 120, 54, 10), '#e8e8ee', 5); circle(g, -66, 7, 16, INK); circle(g, 40, 0, 6, Math.floor(t * 2) % 2 ? '#ff3a3a' : '#5a1a1a'); g.restore(); }
    if (o.fest !== false && night) { for (let k = 0; k < 4; k++) { const y0 = GY - 900 + k * 30; g.strokeStyle = '#2a2a30'; g.lineWidth = 3; g.beginPath(); for (let x = -E.W; x <= E.W * 2; x += 40) g.lineTo(x, y0 + 70 * Math.sin((x - CX) / 600) ** 2); g.stroke(); for (let x = -E.W, n = 0; x <= E.W * 2; x += 120, n++) { const yy = y0 + 70 * Math.sin((x - CX) / 600) ** 2 + 10; const c = ['#ffd86a', '#ff8ab0', '#8ae0ff', '#a8ff8a'][(n + k) % 4]; circle(g, x, yy, 9, c); glow(g, x, yy, 50, c, 0.4 * (0.7 + 0.3 * Math.sin(t * 3 + n))); } } }
    if (o.fest !== false) for (let i = -3; i <= 1; i++) stall(g, CX + i * 560 - 100, GY - 40, ['LEMONADE', 'TACOS', 'CANDY', 'BURGERS', 'GAMES'][i + 3], ['#e04a3a', '#3a8ae0', '#c84aa0', '#e0a03a', '#3aa060'][i + 3], t);
  });
  if (o.slope !== false) layer(g, cam, 0.72, (g) => { const x0 = CX + 560; g.fillStyle = night ? '#3a3a48' : '#6a6a76'; g.beginPath(); g.moveTo(x0 - 200, GY); g.lineTo(x0 + 2400, GY - 760); g.lineTo(x0 + 2400, GY + 60); g.lineTo(x0 - 200, GY + 60); g.fill(); g.strokeStyle = '#f2efe6'; g.lineWidth = 6; g.setLineDash([60, 50]); g.beginPath(); g.moveTo(x0, GY - 30); g.lineTo(x0 + 2400, GY - 760); g.stroke(); g.setLineDash([]);
    ink(g, () => rr(g, x0 + 260, GY - 420, 220, 70, 8), '#2a6ab0', 4); text(g, 'ACCESS ROAD', x0 + 370, GY - 384, { size: 24, color: '#fff', font: FONTS.ui, weight: 900 }); seg(g, [[x0 + 370, GY - 350], [x0 + 370, GY - 90]], 6, '#8a8e9a'); });
  if (o.truck) layer(g, cam, 0.82, (g) => { const tx = CX + (o.truckX ?? 300); box(g, tx - 340, GY - 520, 680, 440, '#f2c21a', 30, 7); box(g, tx - 260, GY - 440, 380, 200, '#2a2a30', 10, 5); text(g, 'MENU', tx - 70, GY - 400, { size: 34, color: '#ffd23a', font: FONTS.title }); for (let k = 0; k < 3; k++) seg(g, [[tx - 220, GY - 350 + k * 36], [tx + 80, GY - 350 + k * 36]], 6, alpha('#fff', 0.6)); for (const dx of [-220, 220]) circle(g, tx + dx, GY - 70, 60, INK); text(g, 'BURGER BUS', tx, GY - 560, { size: 44, color: '#e04a3a', font: FONTS.title, stroke: 6, strokeColor: INK }); });
  if (o.crowd !== false) crowdAt(g, t, cam, 0.78, M, crowdList(13, -1900 + E.W / 2, 300, GY - 30, { s: 1.6, seed: o.seed || 3, e: o.crowdE || 'smile', look: o.look }).filter(p => Math.abs(p.x - CX - (o.gap ?? 9999)) > 260));
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, night ? ['#8a6a5a', '#4a3a3a'] : ['#d8c8b0', '#a8987a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.strokeStyle = alpha(INK, 0.12); g.lineWidth = 2; for (let y = GY + 30, r = 0; y < GY + 500; y += 30 + r * 8, r++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); }
    if (night) FX.pool(g, CX, GY + 40, 900, 120, '#ffc890', 0.25);
    if (o.barrierX != null) barrier(g, CX + o.barrierX, GY + 40, o.barrierN ?? 3, 300, o.bent || 0);
    (o.posts || []).forEach(px => post(g, CX + px, GY + 60, 1));
  });
  if (o.sirens) { const ph = Math.floor(t * 4) % 2; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha(ph ? '#ff2a3a' : '#2a5aff', 0.16 * o.sirens); g.fillRect(0, 0, E.W, E.H); glow(g, ph ? E.W * 0.15 : E.W * 0.85, E.H * 0.2, 800, ph ? '#ff2a3a' : '#2a5aff', 0.3 * o.sirens); g.restore(); }
  FX.dust(g, t, { count: 30, color: night ? '#ffb070' : '#fff', a: 0.25 });
  return { GY, CX, M };
}

// ---------------- ZEBRA CROSSING (day) ----------------
export function crossing(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, SKY.day); FX.sun(g, CX - 800, GY - 1000, 70); FX.clouds(g, { y: GY - 1100, h: 300, color: '#fff', a: 0.55, seed: 2 }); });
  layer(g, cam, 0.35, (g) => FX.skyline(g, { x: -E.W * 1.5, y: GY - 360, w: E.W * 4, minH: 200, maxH: 600, color: '#8aa8d0', windowColor: '#eef4ff', lit: 0.2, seed: 9 }));
  layer(g, cam, 0.55, (g) => { for (let i = -4; i <= 4; i++) { const bx = CX + i * 600 - 300, c = ['#e8a07a', '#a8c8a0', '#e8d0a0', '#b0a0d8'][(i + 8) % 4]; ink(g, () => rr(g, bx, GY - 820, 590, 820, 0), c, 5); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) box(g, bx + 60 + k * 170, GY - 760 + r * 160, 110, 110, '#cfe4f6', 4, 4);
      box(g, bx + 40, GY - 260, 510, 260, shade(c, -0.25), 4, 5); ink(g, () => rr(g, bx + 20, GY - 300, 550, 50, 6), ['#e04a3a', '#3a8ae0', '#3aa060', '#f2c21a'][(i + 8) % 4], 5); text(g, ['CAFE', 'BOOKS', 'PHONES', 'SHOES'][(i + 8) % 4], bx + 295, GY - 274, { size: 30, color: '#fff', font: FONTS.title }); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#c8c0b0'; g.fillRect(-E.W, GY, E.W * 3, 70); g.fillStyle = '#4a4a56'; g.fillRect(-E.W, GY + 70, E.W * 3, E.H * 2);
    for (let k = -6; k <= 6; k++) { g.fillStyle = '#f2f2f2'; g.save(); g.translate(CX + k * 90, GY + 70); g.transform(1, 0, -0.5, 1, 0, 0); g.fillRect(-30, 0, 60, 500); g.restore(); }
    // traffic light (pedestrian)
    const lx = CX + (o.lightX ?? -560); seg(g, [[lx, GY + 40], [lx, GY - 620]], 14, '#2a2a30'); ink(g, () => rr(g, lx - 70, GY - 760, 140, 240, 18), '#2a2a30', 5);
    const red = (o.light || 'red') === 'red'; circle(g, lx, GY - 700, 40, red ? '#ff3a3a' : '#3a1a1a'); circle(g, lx, GY - 590, 40, red ? '#1a3a1a' : '#3aff6a'); glow(g, lx, red ? GY - 700 : GY - 590, 160, red ? '#ff3a3a' : '#3aff6a', 0.5);
    const fy = red ? GY - 700 : GY - 590; circle(g, lx, fy - 18, 8, '#111'); seg(g, [[lx, fy - 8], [lx, fy + 16]], 7, '#111');
    if (o.skid) { g.strokeStyle = alpha('#16161e', 0.7); g.lineWidth = 16; for (const dy of [150, 250]) { g.beginPath(); g.moveTo(CX + 900, GY + dy); g.lineTo(CX + 900 - 700 * o.skid, GY + dy); g.stroke(); } }
  });
  return { GY, CX, M };
}

// ---------------- SHOPPING CENTRE ENTRANCE ----------------
// o: { doors (0 closed..1 open), alarm (flash), inside }
export function mall(g, t, cam, o = {}) {
  const M = mood('interiorCool'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.15, (g) => backdrop(g, ['#3a4a6a', '#5a6a8a', '#8a9ab8']));
  layer(g, cam, 0.5, (g) => { g.fillStyle = '#d8dce6'; g.fillRect(-E.W, GY - 1000, E.W * 3, 1000); g.fillStyle = '#b8bcc8'; g.fillRect(-E.W, GY - 1000, E.W * 3, 120);
    text(g, 'RIVERSIDE SHOPPING CENTRE', CX, GY - 930, { size: 58, color: '#2a3a6a', font: FONTS.title });
    for (const d of [-1, 1]) { const sx = CX + d * 1050; box(g, sx - 300, GY - 700, 600, 700, '#2a3a5a', 6, 6); g.fillStyle = alpha('#bfe4ff', 0.5); g.fillRect(sx - 280, GY - 600, 560, 580); ink(g, () => rr(g, sx - 300, GY - 790, 600, 80, 8), d < 0 ? '#e04a6a' : '#3aa080', 5); text(g, d < 0 ? 'SNEAKER HUB' : 'GAME ZONE', sx, GY - 748, { size: 40, color: '#fff', font: FONTS.title }); for (let k = 0; k < 3; k++) box(g, sx - 220 + k * 160, GY - 300, 120, 160, ['#ff8a5a', '#ffd23a', '#8ad0ff'][k], 10, 4); }
    // the doors
    const op = clamp(o.doors ?? 0), dw = 260; box(g, CX - 300, GY - 640, 600, 640, '#3a4a5a', 4, 7);
    g.fillStyle = alpha('#fff4d8', 0.85); g.fillRect(CX - 280, GY - 620, 560, 620); glow(g, CX, GY - 300, 500, '#fff0c8', 0.35);
    for (const d of [-1, 1]) { const x = d < 0 ? CX - 280 - op * dw : CX + 20 + op * dw; g.fillStyle = alpha('#9fd0f0', 0.55); g.fillRect(x, GY - 620, dw, 620); g.strokeStyle = '#5a6a7a'; g.lineWidth = 8; g.strokeRect(x, GY - 620, dw, 620); seg(g, [[x + (d < 0 ? dw - 20 : 20), GY - 380], [x + (d < 0 ? dw - 20 : 20), GY - 240]], 8, '#c8ccd4'); }
    // alarm light
    const on = o.alarm && Math.floor(t * 5) % 2 === 0; ink(g, () => { g.beginPath(); g.arc(CX, GY - 680, 44, Math.PI, 0); g.closePath(); }, on ? '#ff3a3a' : '#7a2a2a', 5); if (on) { glow(g, CX, GY - 690, 500, '#ff3a3a', 0.55); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha('#ff2a2a', 0.1); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); g.restore(); }
    for (const d of [-1, 1]) { const px = CX + d * 520; box(g, px - 60, GY - 120, 120, 120, '#c8a070', 10, 5); for (let k = 0; k < 5; k++) circle(g, px + Math.cos(k * 1.3) * 50, GY - 170 - Math.sin(k * 1.7) * 30 - k * 10, 34, '#4a9a5a'); }
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#e8e4dc', '#b8b0a4']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.strokeStyle = alpha(INK, 0.1); g.lineWidth = 2; for (let x = -E.W; x < E.W * 2; x += 160) { g.beginPath(); g.moveTo(x, GY); g.lineTo(CX + (x - CX) * 2.2, GY + 500); g.stroke(); } FX.pool(g, CX, GY + 40, 700, 100, '#fff0c8', 0.3); });
  FX.dust(g, t, { count: 20, color: '#fff', a: 0.2 });
  return { GY, CX, M };
}

// ---------------- MAX'S ROOM (night) ----------------
export function maxroom(g, t, cam, o = {}) { const r = noahroom(g, t, cam, { night: true, bedX: o.bedX ?? 0, doorX: 900, ...o }); return r; }

// ---------------- THE STOOP (night, outside Max's building) ----------------
export function stoop(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, SKY.night); FX.stars(g, t, { count: 110 }); FX.moon(g, CX + 800, GY - 900, 60); });
  layer(g, cam, 0.35, (g) => FX.skyline(g, { x: -E.W * 1.5, y: GY - 300, w: E.W * 4, minH: 260, maxH: 700, color: '#1a1a3a', windowColor: '#ffcf7a', lit: 0.4, seed: 21 }));
  layer(g, cam, 0.6, (g) => { g.fillStyle = '#6a3a2a'; g.fillRect(-E.W, GY - 1100, E.W * 3, 1100); g.strokeStyle = alpha('#2a1410', 0.5); g.lineWidth = 3; for (let y = GY - 1100, r = 0; y < GY; y += 40, r++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); for (let x = -E.W + (r % 2) * 60; x < E.W * 2; x += 120) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 40); g.stroke(); } }
    box(g, CX - 180, GY - 640, 360, 520, '#2a2a3a', 6, 6); g.fillStyle = '#ffcf7a'; g.fillRect(CX - 150, GY - 610, 300, 120); glow(g, CX, GY - 550, 300, '#ffb040', 0.4); text(g, '24', CX, GY - 680, { size: 50, color: '#f2efe6', font: FONTS.title });
    for (const wx of [-800, 600]) { box(g, CX + wx, GY - 900, 260, 300, '#ffcf7a', 4, 6); glow(g, CX + wx + 130, GY - 750, 220, '#ffb040', 0.3); }
    for (let k = 0; k < 4; k++) box(g, CX - 420 + k * 20, GY - 120 + k * 30, 840 - k * 40, 34, '#9a9088', 2, 4); });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#3a3a48'; g.fillRect(-E.W, GY, E.W * 3, E.H * 2); FX.lampPost(g, CX - 900, GY + 10, 600, { light: '#ffd090', a: 0.2 }); FX.pool(g, CX - 860, GY + 30, 500, 80, '#ffd090', 0.3); });
  FX.dust(g, t, { count: 20, color: '#ffd090', a: 0.2 });
  return { GY, CX, M };
}

// ---------------- CCTV OFFICE ----------------
// a tiny plaza scene for the monitors: frame 0 = Max crosses barrier, 1 = van rolling, 2 = Max stopping it
export function monitorScene(g, x, y, w, h, t, frame = 0, o = {}) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#1a2a2a'; g.fillRect(x, y, w, h);
  const gy = y + h * 0.8; g.fillStyle = '#2a3a3a'; g.fillRect(x, gy, w, h * 0.2); g.fillStyle = '#3a4a4a'; g.beginPath(); g.moveTo(x + w * 0.55, gy); g.lineTo(x + w, y + h * 0.35); g.lineTo(x + w, gy); g.fill();
  for (let k = 0; k < 3; k++) seg(g, [[x + w * (0.1 + k * 0.08), gy - h * 0.12], [x + w * (0.16 + k * 0.08), gy - h * 0.12]], 3, '#8a9a9a');
  const vx = frame === 0 ? 0.88 : frame === 1 ? 0.7 : 0.48, vy = frame === 0 ? 0.45 : frame === 1 ? 0.62 : 0.8; g.fillStyle = '#e8f0f0'; g.fillRect(x + w * vx - w * 0.07, y + h * vy - h * 0.16, w * 0.14, h * 0.13);
  const mx = frame === 0 ? 0.3 : frame === 1 ? 0.4 : 0.44; circle(g, x + w * mx, gy - h * 0.15, h * 0.04, '#0a0a10'); g.fillStyle = '#ffc61a'; g.fillRect(x + w * mx - h * 0.03, gy - h * 0.11, h * 0.06, h * 0.08);
  for (let k = 0; k < 5; k++) circle(g, x + w * (0.05 + k * 0.05), gy - h * 0.1, h * 0.03, '#0a0a10');
  g.fillStyle = alpha('#9fffcf', 0.06); for (let yy = y; yy < y + h; yy += 6) g.fillRect(x, yy, w, 2);
  text(g, `CAM 04  ${o.ts || '18:4' + (2 + frame) + ':0' + Math.floor(t * 3) % 10}`, x + 12, y + 22, { size: Math.max(14, h * 0.07), color: '#9fffcf', font: FONTS.ui, weight: 900, align: 'left' });
  g.restore();
}
export function cctv(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.3, (g) => { backdrop(g, ['#0c1018', '#141a24', '#1a2230']); });
  layer(g, cam, 0.55, (g) => { for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const mx = CX - 980 + c * 500, my = GY - 1040 + r * 300; box(g, mx - 10, my - 10, 460, 270, '#2a2a30', 8, 5); monitorScene(g, mx, my, 440, 250, t + r + c, (r + c) % 3, { ts: `18:4${(r * 4 + c) % 10}:${String((Math.floor(t * 7) + r * 13) % 60).padStart(2, '0')}` }); glow(g, mx + 220, my + 125, 300, '#7affc8', 0.08); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = '#1a1e26'; g.fillRect(-E.W, GY, E.W * 3, E.H * 2); box(g, CX - 900, GY - 140, 1800, 60, '#3a3a44', 6, 5); box(g, CX - 200, GY - 170, 400, 34, '#2a2a30', 6, 4); for (let k = 0; k < 3; k++) box(g, CX - 700 + k * 600, GY - 200, 160, 60, '#2a2a30', 6, 4); });
  FX.dust(g, t, { count: 20, color: '#9fffcf', a: 0.15 });
  return { GY, CX, M };
}

export const SETFN3 = { plaza, crossing, mall, maxroom, stoop, cctv };
export const MOODS3 = { plaza: 'dusk', crossing: 'day', mall: 'interiorCool', maxroom: 'night', stoop: 'night', cctv: 'night' };
