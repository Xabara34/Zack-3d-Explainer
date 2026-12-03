// sets/town.js — the old town: Reading Hall, town square, home, void + colour grades.
// Every set: fn(g, t, cam, o) -> { GY, CX, M }.
import { E, V, mood, layer, backdrop, rr, seg, circle, poly, linGrad, glow, alpha, shade, mix, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { drawFigure, POSES } from '/engine/rig2d.js';

export const GYf = () => E.H * V(0.8, 0.68);
export const EYE = { red: '#ff5a3a', green: '#5fe08a', gold: '#ffc83a', purple: '#b07aff', blue: '#4aa8ff' };
const EYES = [EYE.red, EYE.green, EYE.gold, EYE.purple];

// glowing eye pair (used for crowds in the dark)
export function eyePair(g, x, y, r, c, a = 1) {
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y, r * 7, c, 0.25 * a); g.restore();
  circle(g, x - r * 1.6, y, r, alpha(c, a)); circle(g, x + r * 1.6, y, r, alpha(c, a));
  circle(g, x - r * 1.6, y, r * 0.4, alpha('#ffffff', a)); circle(g, x + r * 1.6, y, r * 0.4, alpha('#ffffff', a));
}

// ---------- READING HALL ----------
// o.dark (0..1): lights out, only eyes. o.fire (0..1): roof burning. o.eyesOn (0..1): how many eye rows are lit.
export function hall(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2, dark = o.dark ?? 0.3, wood = '#4a3020';
  layer(g, cam, 0.35, (g) => {
    backdrop(g, ['#0a0710', '#140c16', '#1c1218']);
    // timber roof: rafters converging
    const top = GY - V(980, 1300);
    for (let i = -9; i <= 9; i++) { const x = CX + i * 220; seg(g, [[x, top - 200], [CX + i * 120, GY - 520]], 26, shade(wood, -0.45)); }
    for (let k = 0; k < 4; k++) { const y = top + k * 150; g.fillStyle = shade(wood, -0.5 + k * 0.05); g.fillRect(-E.W, y, E.W * 3, 22); }
    // great beam
    g.fillStyle = shade(wood, -0.3); g.fillRect(-E.W, top + 600, E.W * 3, 46); g.fillStyle = alpha('#ffb070', 0.08); g.fillRect(-E.W, top + 600, E.W * 3, 8);
    // banners
    EYES.forEach((c, i) => { const x = CX - 780 + i * 520, y = top + 40; g.fillStyle = shade(c, -0.45); g.beginPath(); g.moveTo(x - 90, y); g.lineTo(x + 90, y); g.lineTo(x + 90, y + 420); g.lineTo(x, y + 480); g.lineTo(x - 90, y + 420); g.fill();
      circle(g, x, y + 200, 46, shade(c, -0.1)); circle(g, x, y + 200, 18, '#f4efe6'); glow(g, x, y + 200, 160, c, 0.12 * (1 - dark * 0.7)); });
    // tall windows (moonlight)
    for (const wx of [CX - 1500, CX + 1500]) { FX.windowFrame(g, { x: wx - 120, y: GY - 900, w: 240, h: 600, cols: 2, rows: 4, frame: shade(wood, -0.55), bar: 8, arch: true }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#2a3a6a', '#141c3a']); g.fillRect(x, y, w, h); }); }
  });
  // tiered benches full of people (mid)
  layer(g, cam, 0.62, (g) => {
    const r = rng(31);
    for (let row = 0; row < 7; row++) {
      const y = GY - 520 + row * 66, n = 26 + row * 2, w = E.W * (1.5 + row * 0.12);
      g.fillStyle = shade(wood, -0.55 + row * 0.03); g.fillRect(CX - w / 2, y + 34, w, 18);
      for (let i = 0; i < n; i++) {
        const x = CX - w / 2 + (i + 0.5) * w / n + (r() - 0.5) * 14, hr = 13 + row * 1.6;
        circle(g, x, y, hr, shade(M.dark, -0.2 - row * 0.02)); g.fillStyle = shade(M.dark, -0.25); g.fillRect(x - hr * 1.1, y + hr * 0.7, hr * 2.2, 30);
        const lit = (o.eyesOn ?? 1) * 7 > row + r() * 0.9, c = EYES[Math.floor(r() * 4)];
        const blink = ((t * 0.35 + r() * 9) % 4) > 3.88;
        if (lit && !blink) eyePair(g, x + hr * 0.12, y - hr * 0.1, hr * 0.17, c, 0.95);
      }
    }
  });
  // stage floor
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(wood, -0.25), shade(wood, -0.6)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; for (let x = -E.W; x < E.W * 2; x += 120) { g.beginPath(); g.moveTo(x, GY); g.lineTo(CX + (x - CX) * 2.4, GY + 600); g.stroke(); }
    FX.pool(g, CX, GY + 40, 520, 70, '#ffd8a0', 0.22 * (1 - dark * 0.6));
  });
  // darkness + spotlight
  if (dark > 0) { g.save(); g.fillStyle = alpha('#05030a', dark * 0.6); g.fillRect(0, 0, E.W, E.H); g.restore(); }
  if (o.spot) { g.save(); g.globalCompositeOperation = 'lighter'; FX.lightCone(g, CX + (o.spotX || 0), -50, { angle: Math.PI / 2, spread: 0.16, len: GY + 80, color: '#ffe8c8', a: 0.14 }); g.restore(); }
  FX.dust(g, t, { count: 40, color: '#ffd8b0', a: 0.3, seed: 12, speed: o.still ? 0 : 1 });
  return { GY, CX, M };
}

// ---------- TOWN SQUARE ----------
// o.time: 'dawn' | 'day' | 'midnight'
function house(g, x, y, w, h, roof, wall, win, seed, o = {}) {
  g.fillStyle = wall; g.fillRect(x, y - h, w, h);
  g.fillStyle = shade(wall, -0.25); for (let k = 0; k < 3; k++) g.fillRect(x + k * w / 3, y - h, 4, h); // timber
  g.fillStyle = shade(wall, -0.3); g.fillRect(x, y - h * 0.55, w, 5);
  poly(g, [[x - 20, y - h], [x + w + 20, y - h], [x + w / 2, y - h - h * 0.5]], roof);
  const r = rng(seed); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const wx = x + 24 + i * (w / 2), wy = y - h + 30 + j * h * 0.45; const lit = r() < (o.lit ?? 0.5);
    g.fillStyle = lit ? win : shade(wall, -0.5); g.fillRect(wx, wy, w / 2 - 48, h * 0.25); if (lit) glow(g, wx + w / 4 - 24, wy + h * 0.12, 90, win, 0.12); g.fillStyle = shade(wall, -0.55); g.fillRect(wx + (w / 4 - 26), wy, 4, h * 0.25); }
  if (o.chimney) { g.fillStyle = shade(roof, -0.2); g.fillRect(x + w * 0.7, y - h - h * 0.45, 30, 70); }
}
export function statue(g, x, y, s = 1, o = {}) {
  const st = o.color || '#7a7a86', d = shade(st, -0.35);
  g.save(); g.translate(x, y); g.scale(s, s);
  rr(g, -110, -120, 220, 120, 8); g.fillStyle = shade(st, -0.25); g.fill(); rr(g, -130, -20, 260, 20, 4); g.fillStyle = d; g.fill();
  text(g, 'THE FIRST ONE', 0, -60, { size: 22, color: alpha('#e8e4da', 0.7), font: FONTS.title, spacing: 4 });
  // robed figure
  g.fillStyle = st; g.beginPath(); g.moveTo(-70, -120); g.lineTo(-40, -420); g.lineTo(40, -420); g.lineTo(70, -120); g.fill();
  g.fillStyle = d; g.beginPath(); g.moveTo(-10, -120); g.lineTo(0, -400); g.lineTo(14, -120); g.fill();
  seg(g, [[30, -380], [90, -470], [96, -540]], 22, st); // raised hand
  circle(g, 0, -460, 52, st); g.fillStyle = d; g.beginPath(); g.arc(0, -460, 56, Math.PI * 1.05, Math.PI * 1.95); g.lineTo(0, -470); g.fill(); // hood
  rr(g, -54, -478, 108, 24, 8); g.fillStyle = shade(st, 0.18); g.fill(); // stone cloth
  if (o.glow) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, -466, 120, EYE.blue, o.glow * 0.5); g.restore(); }
  g.restore();
}
export function fountain(g, x, y, t, o = {}) {
  g.fillStyle = '#5a5a66'; g.beginPath(); g.ellipse(x, y - 30, 240, 46, 0, 0, 7); g.fill(); g.fillStyle = '#3a4a6a'; g.beginPath(); g.ellipse(x, y - 40, 214, 34, 0, 0, 7); g.fill();
  g.fillStyle = '#6a6a76'; g.fillRect(x - 220, y - 40, 440, 40); seg(g, [[x, y - 40], [x, y - 200]], 26, '#6a6a76'); g.fillStyle = '#6a6a76'; g.beginPath(); g.ellipse(x, y - 200, 80, 18, 0, 0, 7); g.fill();
  const frozen = o.frozen, col = frozen ? alpha(o.freezeColor || '#8fffc0', 0.75) : alpha('#bfe0ff', 0.55);
  for (let k = -3; k <= 3; k++) { if (!k) continue; g.strokeStyle = col; g.lineWidth = frozen ? 7 : 5; g.beginPath(); const ph = frozen ? 0 : (t * 3 + k) % 1;
    g.moveTo(x + k * 6, y - 210); g.quadraticCurveTo(x + k * 40, y - 320, x + k * 70, y - 46); g.stroke();
    if (!frozen) circle(g, x + k * 70 * ph, y - 210 - Math.sin(ph * Math.PI) * 100, 5, alpha('#cfe6ff', 0.8)); }
}
export function square(g, t, cam, o = {}) {
  const tm = o.time || 'dawn', M = mood(tm === 'midnight' ? 'night' : tm === 'day' ? 'day' : 'golden'), GY = GYf(), CX = E.W / 2;
  const sky = tm === 'midnight' ? ['#060a1c', '#101a3a', '#1e2a54'] : tm === 'day' ? ['#7ab0e0', '#a8cdea', '#e8e0c8'] : ['#2a2a52', '#c86a52', '#ffcf8a'];
  layer(g, cam, 0.1, (g) => { backdrop(g, sky); if (tm === 'midnight') { FX.stars(g, t, { count: 120 }); FX.moon(g, CX + 600, GY - 820, 50); } else FX.sun(g, CX - 520, GY - 380, 70, '#fff3dc', M.key, 6); FX.clouds(g, { y: GY - 900, h: 220, color: tm === 'midnight' ? '#8090c0' : '#ffe6c4', a: 0.15, seed: 7 }); });
  layer(g, cam, 0.3, (g) => { FX.hills(g, { y: GY - 260, amp: 60, color: shade(sky[1], -0.45), seed: 3 }); for (let i = -8; i < 10; i++) { const h = 200 + ((i * 73) % 5) * 40; g.fillStyle = shade(sky[1], -0.55); g.fillRect(CX + i * 170, GY - 200 - h, 150, h); poly(g, [[CX + i * 170 - 10, GY - 200 - h], [CX + i * 170 + 160, GY - 200 - h], [CX + i * 170 + 75, GY - 260 - h]], shade(sky[1], -0.62)); } });
  const wallC = tm === 'midnight' ? '#2a2a44' : '#8a6a52', roofC = tm === 'midnight' ? '#1c1a2e' : '#6a3a2e', winC = tm === 'midnight' ? '#ffb860' : '#ffd890';
  layer(g, cam, 0.55, (g) => {
    const xs = [-1700, -1300, -900, -500, 420, 820, 1220, 1620]; xs.forEach((dx, i) => house(g, CX + dx, GY - 40, 360, 380 + (i % 3) * 70, shade(roofC, (i % 2) * 0.08), shade(wallC, (i % 3) * 0.06 - 0.05), winC, 40 + i, { lit: tm === 'midnight' ? 0.35 : 0.5, chimney: i % 2 }));
    // shop signs + awnings
    [[-900, EYE.red, 'BAKERY'], [820, EYE.green, 'HEALER'], [-1300, EYE.purple, 'MOVERS'], [1220, EYE.gold, 'CLOCKS']].forEach(([dx, c, s2]) => { const x = CX + dx; for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#f2ece0' : shade(c, -0.3); g.fillRect(x + k * 60, GY - 210, 60, 46); } g.fillStyle = '#2a1a12'; g.fillRect(x + 90, GY - 300, 180, 50); text(g, s2, x + 180, GY - 275, { size: 26, color: '#f2e6c8', font: FONTS.title, spacing: 3 }); });
    if (tm !== 'day') for (const dx of [-1100, -300, 300, 1100]) FX.lampPost(g, CX + dx, GY + 10, 360, { light: '#ffb860', a: tm === 'midnight' ? 0.22 : 0.1 });
  });
  layer(g, cam, 0.8, (g) => { if (o.statue !== false) statue(g, CX + (o.statueX ?? 0), GY - 10, 1, { glow: o.statueGlow }); if (o.fountain) fountain(g, CX + o.fountain, GY, t, { frozen: o.frozen }); });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(wallC, -0.1), shade(wallC, -0.5)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    const r = rng(5); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2;
    for (let row = 0; row < 14; row++) { const y = GY + 8 + row * row * 3 + row * 10, w = 60 + row * 14; for (let x = -E.W + (row % 2) * w / 2; x < E.W * 2; x += w) { g.beginPath(); g.ellipse(x, y, w * 0.45, 4 + row * 1.4, 0, 0, 7); g.stroke(); } }
    if (tm !== 'midnight') FX.pool(g, CX - 300, GY + 60, 800, 80, M.key, 0.16);
  });
  FX.dust(g, t, { count: 36, color: tm === 'midnight' ? '#cfe0ff' : '#ffe2b0', a: 0.35, seed: 61, speed: o.frozen ? 0 : 1 });
  return { GY, CX, M };
}

// ---------- HOME (kitchen / front room) ----------
export function home(g, t, cam, o = {}) {
  const M = mood(o.night ? 'night' : 'interiorWarm'), GY = GYf(), CX = E.W / 2, wall = o.night ? '#22243a' : '#5a3e30';
  layer(g, cam, 0.5, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, [shade(wall, -0.3), wall]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 2 + GY);
    for (let x = -E.W; x < E.W * 2; x += 300) { g.fillStyle = shade(wall, -0.35); g.fillRect(x, 0, 18, GY); }
    FX.windowFrame(g, { x: CX + 300, y: GY - 760, w: 360, h: 420, cols: 2, rows: 2, frame: '#2a1a12', bar: 10 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, o.night ? ['#0b1028', '#1d2550'] : ['#ffd8a0', '#ff9a5a']); g.fillRect(x, y, w, h); });
    glow(g, CX + 480, GY - 550, 500, o.night ? '#8090ff' : '#ffcf8a', 0.2);
    // shelf with herbs + jars
    g.fillStyle = '#3a2418'; g.fillRect(CX - 900, GY - 560, 520, 18); for (let i = 0; i < 6; i++) { rr(g, CX - 880 + i * 82, GY - 640, 50, 80, 10); g.fillStyle = alpha(['#7ab07a', '#c8a050', '#a07ab0'][i % 3], 0.75); g.fill(); }
    for (let i = 0; i < 7; i++) { seg(g, [[CX - 860 + i * 70, GY - 760], [CX - 860 + i * 70, GY - 680]], 3, '#2a1a12'); g.fillStyle = '#5a8a4a'; g.beginPath(); g.ellipse(CX - 860 + i * 70, GY - 670, 18, 26, 0, 0, 7); g.fill(); }
    // door
    if (o.door !== false) FX.door(g, { x: CX - 1250, y: GY, w: 220, h: 480, color: '#4a2e20', open: o.doorOpen || 0, light: '#ffe2b0' });
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 400, ['#3a2418', '#1a0e08']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.strokeStyle = 'rgba(0,0,0,.3)'; for (let y = GY + 16, k = 0; y < GY + 500; y += 16 + k * 6, k++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); } });
  FX.dust(g, t, { count: 30, color: '#ffe2b8', a: 0.3, seed: 21 });
  return { GY, CX, M };
}

export function voidSet(g, t, cam, o = {}) { const GY = GYf(), CX = E.W / 2, M = mood('void'); layer(g, cam, 0.3, (g) => { backdrop(g, o.sky || ['#04050c', '#0a0e22', '#141a38']); FX.stars(g, t, { count: 120, area: [0, 0, E.W, E.H] }); glow(g, CX, E.H * 0.55, 900, o.glow || '#2a3a7a', 0.3); }); FX.dust(g, t, { count: 24, color: '#cfe0ff', a: 0.3 }); return { GY, CX, M }; }

// ---------- colour grades ----------
// green: the world through Mom's sight (linen weave + green). blue: his own eyes. ink: storybook flashback.
export function grade(g, kind, t = 0, amt = 1) {
  if (!kind || amt <= 0) return;
  g.save();
  if (kind === 'green') {
    g.globalCompositeOperation = 'multiply'; g.fillStyle = alpha('#9fe8b0', 0.55 * amt); g.fillRect(0, 0, E.W, E.H);
    g.globalCompositeOperation = 'screen'; g.fillStyle = alpha('#0e3a22', 0.35 * amt); g.fillRect(0, 0, E.W, E.H);
    g.globalCompositeOperation = 'source-over';
  } else if (kind === 'blue') {
    g.globalCompositeOperation = 'multiply'; g.fillStyle = alpha('#9cc4ff', 0.5 * amt); g.fillRect(0, 0, E.W, E.H);
    g.globalCompositeOperation = 'screen'; g.fillStyle = alpha('#0a1a40', 0.3 * amt); g.fillRect(0, 0, E.W, E.H);
  } else if (kind === 'ink') {
    g.globalCompositeOperation = 'multiply'; g.fillStyle = alpha('#e8c890', 0.6 * amt); g.fillRect(0, 0, E.W, E.H);
    g.globalCompositeOperation = 'source-over'; const r = rng(3); g.fillStyle = alpha('#3a2410', 0.06 * amt); for (let i = 0; i < 400; i++) g.fillRect(r() * E.W, r() * E.H, 2 + r() * 3, 1 + r() * 2);
  }
  g.restore();
  // vignette
  g.save(); const gr = g.createRadialGradient(E.W / 2, E.H / 2, E.H * 0.35, E.W / 2, E.H / 2, E.W * 0.75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${0.45 * amt})`); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();
}
// linen weave overlay for POV shots
export function weave(g, a = 0.18) { g.save(); g.strokeStyle = alpha('#e8dcc4', a); g.lineWidth = 1.5; for (let x = 0; x < E.W; x += 7) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, E.H); g.stroke(); } g.strokeStyle = alpha('#c8bca4', a * 0.8); for (let y = 0; y < E.H; y += 7) { g.beginPath(); g.moveTo(0, y); g.lineTo(E.W, y); g.stroke(); } g.restore(); }
void drawFigure; void POSES; void mix;
