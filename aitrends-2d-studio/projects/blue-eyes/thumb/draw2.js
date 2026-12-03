// thumb/draw2.js — thumbnail set: Arlo as a bold round-head character in a yellow hoodie. draw(g, variant 1|2|3)
import { E, glow, alpha, circle, rr, rng, blurLayer, veil } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { hall, EYE, eyePair } from '/project/scenes/sets/town.js';
import { roofFire } from '/project/scenes/shots/05_reading_day.js';
import { fireSpear } from '/project/scenes/shots/01_coldopen.js';

const INK = '#0a0a10', Y = '#ffc61a', YD = '#d99a00', YL = '#ffe27a', RIM = '#c9b6ff';
const OUT = 10;

// ---------- character parts ----------
function tube(g, pts, w, col = Y, dark = YD) {
  const path = () => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i]); };
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  path(); g.strokeStyle = INK; g.lineWidth = w + OUT * 2; g.stroke();
  path(); g.strokeStyle = col; g.lineWidth = w; g.stroke();
  g.translate(w * 0.12, w * 0.16); path(); g.strokeStyle = alpha(dark, 0.55); g.lineWidth = w * 0.4; g.stroke();
  g.restore();
}
function glove(g, x, y, r, rot = 0, kind = 'fist') {
  g.save(); g.translate(x, y); g.rotate(rot);
  const fill = () => { g.fillStyle = '#14141c'; g.fill(); g.lineWidth = 6; g.strokeStyle = alpha(RIM, 0.5); g.stroke(); };
  if (kind === 'point') { rr(g, -r * 0.28, -r * 2.3, r * 0.56, r * 1.8, r * 0.28); fill(); }
  if (kind === 'grip') for (let i = 0; i < 4; i++) { rr(g, -r * 0.9 + i * r * 0.46, -r * 1.25, r * 0.42, r * 0.9, r * 0.2); fill(); }
  g.beginPath(); g.arc(0, 0, r, 0, 7); fill();
  if (kind === 'point') { g.beginPath(); g.ellipse(-r * 0.75, -r * 0.2, r * 0.32, r * 0.5, -0.5, 0, 7); fill(); }
  g.restore();
}
// hoodie torso; (x,y) = neck point; s = scale; rot = lean
function torso(g, x, y, s, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const body = () => { g.beginPath(); g.moveTo(-150, 30); g.quadraticCurveTo(-250, 50, -260, 200); g.lineTo(-230, 640); g.lineTo(230, 640); g.lineTo(260, 200); g.quadraticCurveTo(250, 50, 150, 30); g.closePath(); };
  body(); g.fillStyle = Y; g.fill(); g.lineWidth = OUT * 2 / s; g.strokeStyle = INK; g.stroke();
  g.save(); body(); g.clip(); g.fillStyle = alpha(YD, 0.55); g.fillRect(60, 0, 300, 700); g.fillStyle = alpha(YL, 0.6); g.fillRect(-260, 0, 60, 700);
  // pocket
  g.beginPath(); g.moveTo(-130, 420); g.lineTo(130, 420); g.lineTo(170, 560); g.lineTo(-170, 560); g.closePath(); g.strokeStyle = alpha(INK, 0.35); g.lineWidth = 6; g.stroke(); g.restore();
  // hood collar
  g.beginPath(); g.ellipse(0, 40, 175, 70, 0, 0, 7); g.fillStyle = YD; g.fill(); g.lineWidth = OUT * 2 / s; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(0, 30, 120, 40, 0, 0, 7); g.fillStyle = '#3a2a08'; g.fill();
  // drawstrings
  for (const dx of [-45, 45]) { g.strokeStyle = '#f4f4f4'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(dx, 70); g.quadraticCurveTo(dx * 1.2, 160, dx * 0.9, 250); g.stroke(); rr(g, dx * 0.9 - 9, 246, 18, 34, 6); g.fillStyle = '#e8e8e8'; g.fill(); }
  g.restore();
}
// head. eyes: 'cloth' | 'slip' | 'blue' ; mouth: 'smirk' | 'grit' | 'o'
function head(g, x, y, R, o = {}) {
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, R * 1.5, o.rimGlow || '#6a5aff', 0.25); g.restore();
  circle(g, x, y, R + OUT, INK); circle(g, x, y, R, '#0b0b12');
  const hl = g.createRadialGradient(x - R * 0.35, y - R * 0.45, R * 0.1, x, y, R); hl.addColorStop(0, 'rgba(90,80,140,.35)'); hl.addColorStop(0.5, 'rgba(30,26,50,.1)'); hl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = hl; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill();
  g.save(); g.strokeStyle = o.rim || RIM; g.lineWidth = R * 0.05; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, R * 0.97, Math.PI * 1.05, Math.PI * 1.55); g.stroke(); g.restore();
  // eyes
  const eye = (ex, ey, w, blue, look = 0) => { g.save(); g.translate(ex, ey);
    g.beginPath(); g.moveTo(-w, -w * 0.1); g.quadraticCurveTo(0, -w * 0.32, w, -w * 0.1); g.quadraticCurveTo(w * 0.9, w * 0.62, 0, w * 0.62); g.quadraticCurveTo(-w * 0.9, w * 0.62, -w, -w * 0.1); g.closePath(); g.fillStyle = '#fbf7ee'; g.fill();
    if (blue) { g.save(); g.clip(); const ir = g.createRadialGradient(look, w * 0.25, 2, look, w * 0.25, w * 0.5); ir.addColorStop(0, '#ffffff'); ir.addColorStop(0.3, '#9fe0ff'); ir.addColorStop(0.75, '#1f86ff'); ir.addColorStop(1, '#0a3a9a'); g.fillStyle = ir; g.beginPath(); g.arc(look, w * 0.25, w * 0.5, 0, 7); g.fill(); circle(g, look, w * 0.25, w * 0.17, '#02040a'); circle(g, look - w * 0.16, w * 0.08, w * 0.1, '#fff'); g.restore();
      g.globalCompositeOperation = 'lighter'; glow(g, look, w * 0.25, w * 2.2, '#3aa0ff', 0.55); }
    g.restore(); };
  const ew = R * 0.3, ly = y - R * 0.1;
  if (o.eyes === 'blue') { eye(x - R * 0.37, ly, ew, true, o.look || 0); eye(x + R * 0.37, ly, ew, true, o.look || 0); }
  if (o.eyes === 'slip') eye(x + R * 0.37, ly, ew, true, o.look || 0);
  // mouth
  g.save(); g.fillStyle = '#fbf7ee'; g.strokeStyle = '#fbf7ee'; g.lineCap = 'round';
  const my = y + R * 0.45;
  if (o.mouth === 'smirk') { g.lineWidth = R * 0.07; g.beginPath(); g.moveTo(x - R * 0.22, my); g.quadraticCurveTo(x + R * 0.05, my + R * 0.14, x + R * 0.3, my - R * 0.08); g.stroke(); }
  if (o.mouth === 'grit') { rr(g, x - R * 0.28, my - R * 0.08, R * 0.56, R * 0.16, R * 0.06); g.fill(); g.strokeStyle = '#0b0b12'; g.lineWidth = 3; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x - R * 0.28 + i * R * 0.14, my - R * 0.08); g.lineTo(x - R * 0.28 + i * R * 0.14, my + R * 0.08); g.stroke(); } }
  if (o.mouth === 'o') { g.beginPath(); g.ellipse(x, my, R * 0.1, R * 0.13, 0, 0, 7); g.fill(); }
  g.restore();
}
// the linen cloth. (x,y) = band centre, rot, R = head radius. o.burnt (0..1), o.ember, o.tails = [[angle, len]]
function cloth(g, x, y, R, rot, o = {}) {
  const bw = R * 2.45, bh = R * 0.46; g.save(); g.translate(x, y); g.rotate(rot);
  if (o.clipHead) { g.save(); }
  const shape = () => { g.beginPath(); g.moveTo(-bw / 2, -bh / 2); for (let i = 0; i <= 40; i++) g.lineTo(-bw / 2 + bw * i / 40, -bh / 2 + Math.sin(i * 1.7) * 2.5); for (let i = 40; i >= 0; i--) { const rag = o.burnt && i > 20 ? Math.abs(Math.sin(i * 2.3)) * 20 * o.burnt : 0; g.lineTo(-bw / 2 + bw * i / 40, bh / 2 - rag); } g.closePath(); };
  // knot + tails behind
  const kx = o.knotX ?? -bw / 2 + 24;
  (o.tails || [[-0.35, R * 0.9], [0.3, R * 1.05]]).forEach(([a, l]) => { g.save(); g.translate(kx, 0); g.rotate(Math.PI + a); g.beginPath(); g.moveTo(0, -R * 0.08); g.quadraticCurveTo(l * 0.5, -R * 0.2, l, -R * 0.04); g.lineTo(l - 12, R * 0.09); g.quadraticCurveTo(l * 0.5, -R * 0.02, 0, R * 0.08); g.closePath(); g.lineWidth = OUT; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#e8dcc2'; g.fill(); g.restore(); });
  shape(); g.lineWidth = OUT * 1.6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#efe3c8'; g.fill();
  g.save(); shape(); g.clip();
  g.strokeStyle = 'rgba(150,130,96,.4)'; g.lineWidth = 2.2; for (let yy = -bh / 2; yy < bh / 2; yy += 10) { g.beginPath(); g.moveTo(-bw / 2, yy); g.lineTo(bw / 2, yy + 3); g.stroke(); }
  if (o.burnt) for (const [sx, sy, sr, a] of [[bw * 0.3, bh * 0.25, R * 0.45, 0.95], [bw * 0.4, -bh * 0.1, R * 0.28, 0.8], [-bw * 0.05, bh * 0.4, R * 0.22, 0.6], [bw * 0.12, -bh * 0.45, R * 0.2, 0.5]]) { const s = g.createRadialGradient(sx, sy, 3, sx, sy, sr); s.addColorStop(0, `rgba(30,12,4,${a * o.burnt})`); s.addColorStop(0.55, `rgba(90,40,12,${a * 0.6 * o.burnt})`); s.addColorStop(1, 'rgba(120,60,20,0)'); g.fillStyle = s; g.fillRect(-bw / 2, -bh, bw, bh * 2); }
  const tl = g.createLinearGradient(0, -bh / 2, 0, bh / 2); tl.addColorStop(0, 'rgba(255,255,255,.35)'); tl.addColorStop(0.5, 'rgba(255,255,255,0)'); tl.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = tl; g.fillRect(-bw / 2, -bh / 2, bw, bh);
  g.restore();
  if (o.ember) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 21; i <= 40; i++) { const xx = -bw / 2 + bw * i / 40, yy = bh / 2 - Math.abs(Math.sin(i * 2.3)) * 20 * (o.burnt || 0); circle(g, xx, yy, 5, alpha('#ffb050', 0.9)); glow(g, xx, yy, 30, '#ff7a20', 0.45); } g.restore(); }
  // knot
  g.fillStyle = '#e8dcc2'; g.lineWidth = OUT; g.strokeStyle = INK; for (const [dx, dy, rx, ry, a] of [[-26, -28, R * 0.16, R * 0.09, -0.8], [-26, 26, R * 0.15, R * 0.08, 0.9], [0, 0, R * 0.17, R * 0.13, 0.3]]) { g.beginPath(); g.ellipse(kx + dx, dy, rx, ry, a, 0, 7); g.stroke(); g.fill(); }
  g.restore();
}
// ---------- titles (chunky, outlined) ----------
function title(g, lines, x, y, o = {}) {
  let yy = y; for (const [str, size, fill, gl] of lines) {
    g.save(); g.font = `900 ${size}px "Nunito"`; g.textAlign = o.align || 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    if (o.rot) { g.translate(x, yy); g.rotate(o.rot); g.translate(-x, -yy); }
    g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 0; g.shadowOffsetX = 10; g.shadowOffsetY = 14; g.lineWidth = size * 0.2; g.strokeStyle = '#000'; g.strokeText(str, x, yy);
    g.shadowColor = 'transparent'; g.strokeText(str, x, yy);
    if (gl) { g.shadowColor = gl; g.shadowBlur = 40; }
    g.fillStyle = typeof fill === 'function' ? fill(yy, size) : fill; g.fillText(str, x, yy); g.restore();
    yy += size * 0.95; }
}
const grad = (g, a, b, c) => (y, s) => { const gg = g.createLinearGradient(0, y - s * 0.75, 0, y); gg.addColorStop(0, a); gg.addColorStop(0.5, b); gg.addColorStop(1, c); return gg; };
function embers(g, seed, n, avoid) { const r = rng(seed); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = r() * E.W, y = r() * E.H, s = 2 + r() * 7; if (avoid && avoid(x, y)) continue; glow(g, x, y, s * 5, i % 3 ? '#ff8a30' : '#7fc0ff', 0.35); circle(g, x, y, s * 0.6, i % 3 ? '#ffd090' : '#d8eeff'); } g.restore(); }
function vignette(g, a = 0.55) { g.save(); const vg = g.createRadialGradient(E.W / 2, E.H / 2, E.H * 0.4, E.W / 2, E.H / 2, E.W * 0.72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = vg; g.fillRect(0, 0, E.W, E.H); g.restore(); }

// ---------- the three thumbnails ----------
export function draw(g, v = 1) {
  const t = 2;
  if (v === 1) { // the cloth slips: one blue eye. "1 IN A BILLION"
    blurLayer(g, 6, (g) => { hall(g, t, { z: 1.25, x: 380 }, { dark: 0.15 }); roofFire(g, t, 1); roofFire(g, t + 3, 0.7); });
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W * 0.75, E.H * 0.3, 900, '#ff6a1a', 0.4); g.restore(); FX.fog(g, E.H * 0.45, E.H * 0.7, '#2a1208', 0.5);
    const hx = 620, hy = 440, R = 290;
    torso(g, hx + 10, hy + R * 0.9, 1.25, 0.04);
    tube(g, [[hx + 300, hy + 520], [hx + 420, hy + 360], [hx + 300, hy + 230]], 110);
    head(g, hx, hy, R, { eyes: 'slip', mouth: 'grit', look: -6 });
    cloth(g, hx - R * 0.3, hy - R * 0.02, R, 0.5, { burnt: 1, ember: true });
    glove(g, hx + 270, hy + 200, 66, -0.6, 'grip');
    g.save(); g.globalCompositeOperation = 'lighter'; FX.lensStreak(g, hx + R * 0.37, hy - R * 0.02, 1200, '#8fd0ff', 0.5, 4); g.restore();
    embers(g, 41, 70, (x, y) => x > 1100 && y < 820);
    const X = 1470; title(g, [['1 IN A', 150, '#ffffff'], ['BILLION', 185, grad(g, '#fff6c8', '#ffc61a', '#ff7a10'), 'rgba(255,140,30,.6)']], X, 300, { align: 'center', rot: -0.04 });
    g.save(); g.translate(X, 640); g.rotate(-0.04); rr(g, -250, -50, 500, 100, 50); g.fillStyle = '#0a0a12'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#5ab8ff'; g.stroke(); g.font = '900 56px "Nunito"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#bfe4ff'; g.shadowColor = '#3aa0ff'; g.shadowBlur = 20; g.fillText('EYE COLOR', 0, 4); g.restore();
    vignette(g);
  }
  if (v === 2) { // time stopped: fire spear frozen an inch from his face, he's not worried
    blurLayer(g, 5, (g) => { hall(g, t, { z: 1.15, x: -200 }, { dark: 0.35, still: true }); roofFire(g, t, 0.7, { frozen: true, tint: '#8fffc0' }); });
    g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(150,230,190,.55)'; g.fillRect(0, 0, E.W, E.H); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W * 0.65, E.H * 0.4, 800, '#3affa0', 0.18); g.restore();
    const hx = 1240, hy = 430, R = 250;
    torso(g, hx + 30, hy + R * 0.92, 1.1, 0.12);
    tube(g, [[hx - 150, hy + 330], [hx - 270, hy + 520], [hx - 230, hy + 680]], 100);
    tube(g, [[hx + 220, hy + 300], [hx + 440, hy + 120], [hx + 420, hy - 170]], 100);
    glove(g, hx - 228, hy + 690, 60, 0.2, 'fist');
    head(g, hx, hy, R, { mouth: 'smirk' });
    cloth(g, hx + 10, hy - R * 0.14, R, -0.06, { knotX: R * 1.2, tails: [[Math.PI - 0.5, R * 1.0], [Math.PI + 0.1, R * 1.2]] });
    tube(g, [[hx + 300, hy + 260], [hx + 440, hy + 120], [hx + 420, hy - 170]], 100);
    glove(g, hx + 420, hy - 200, 62, 0.1, 'point');
    // the spear, stopped
    const tipX = hx - R - 34, tipY = hy - R * 0.1; fireSpear(g, tipX, tipY, 1250, 0, { frozen: true, w: 130 });
    g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); g.moveTo(tipX, tipY - 120); g.lineTo(tipX, tipY - 160); g.moveTo(hx - R - 6, tipY - 120); g.lineTo(hx - R - 6, tipY - 160); g.moveTo(tipX, tipY - 140); g.lineTo(hx - R - 6, tipY - 140); g.stroke(); g.font = '900 46px "Nunito"'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.shadowColor = '#000'; g.shadowBlur = 12; g.fillText('1 INCH', tipX - 10, tipY - 180); g.restore();
    // frozen glass beads
    const r = rng(9); for (let i = 0; i < 60; i++) { const x = r() * E.W, y = r() * E.H * 0.6, s = 4 + r() * 12; g.fillStyle = 'rgba(190,255,220,.15)'; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.strokeStyle = 'rgba(200,255,225,.7)'; g.lineWidth = 2; g.stroke(); circle(g, x - s * 0.35, y - s * 0.35, s * 0.25, '#fff'); }
    title(g, [['TIME', 210, '#ffffff'], ['STOPPED.', 210, '#ffe014']], 70, 800, {});
    vignette(g, 0.5);
  }
  if (v === 3) { // the reveal: both eyes blue, every eye in the hall on him
    blurLayer(g, 3, (g) => hall(g, t, { z: 1.05, x: 0, y: -60 }, { dark: 1, eyesOn: 1 }));
    g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 1300, 460, 900, '#1f6aff', 0.4); g.restore();
    // giant crowd eyes in the dark, staring
    const r = rng(5); for (let i = 0; i < 16; i++) { const x = r() * E.W, y = r() * E.H * 0.9; if (x > 950 && y < 1000) continue; eyePair(g, x, y, 10 + r() * 14, [EYE.red, EYE.green, EYE.gold, EYE.purple][i % 4], 0.9); }
    const hx = 1330, hy = 450, R = 300;
    torso(g, hx, hy + R * 0.9, 1.3, -0.02);
    tube(g, [[hx - 250, hy + 380], [hx - 400, hy + 430], [hx - 500, hy + 330]], 110);
    // burning cloth held out, falling away
    g.save(); g.translate(hx - 520, hy + 300); g.rotate(1.25); cloth(g, R * 0.95, 0, R * 0.8, 0, { burnt: 1, ember: true, knotX: -R * 0.9, tails: [[0.4, R * 0.6]] }); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 18; i++) { const fx = hx - 560 + (i % 6) * 18, fy = hy + 380 + i * 26; glow(g, fx, fy, 60, '#ff7a20', 0.35); } g.restore();
    glove(g, hx - 505, hy + 315, 66, -1.2, 'grip');
    head(g, hx, hy, R, { eyes: 'blue', mouth: 'o', rimGlow: '#2a7aff', rim: '#9fd0ff' });
    g.save(); g.globalCompositeOperation = 'lighter'; for (const dx of [-0.37, 0.37]) FX.lensStreak(g, hx + dx * R, hy - R * 0.02, 1300, '#6ab8ff', 0.5, 5); g.restore();
    title(g, [['NOBODY', 190, '#ffffff'], ['HAS THIS', 190, '#ffffff'], ['COLOR.', 220, grad(g, '#e8f6ff', '#4ab0ff', '#1a6ad8'), 'rgba(60,150,255,.7)']], 70, 330, {});
    vignette(g, 0.5);
  }
  void veil;
}
