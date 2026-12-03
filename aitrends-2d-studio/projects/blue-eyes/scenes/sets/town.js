// sets/town.js — the old town: Reading Hall, town square, home, void + colour grades.
// Every set: fn(g, t, cam, o) -> { GY, CX, M }.
import { E, V, mood, layer, backdrop, rr, seg, circle, poly, linGrad, glow, alpha, shade, mix, text, FONTS, rng, ring, lerp } from '/engine/core.js';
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
    if (o.door !== false) FX.door(g, { x: CX + (o.doorX ?? -1250), y: GY, w: 220, h: 480, color: '#4a2e20', open: o.doorOpen || 0, light: '#ffe2b0' });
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


// ---------- shared bits ----------
export function cobbles(g, GY, base, seed = 5, wet = 0) {
  g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(base, -0.1), shade(base, -0.55)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 2;
  for (let row = 0; row < 14; row++) { const y = GY + 8 + row * row * 3 + row * 10, w = 60 + row * 14; for (let x = -E.W + (row % 2) * w / 2; x < E.W * 2; x += w) { g.beginPath(); g.ellipse(x, y, w * 0.45, 4 + row * 1.4, 0, 0, 7); g.stroke(); } }
  if (wet) { const r = rng(seed); g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 16; i++) { const x = r() * E.W * 1.6 - E.W * 0.3, y = GY + 30 + r() * 300; g.fillStyle = alpha('#6a7ab8', 0.12 * wet); g.beginPath(); g.ellipse(x, y, 90 + r() * 160, 10 + r() * 12, 0, 0, 7); g.fill(); } g.restore(); }
}
// raindrop in a jar. o.drop: 0 = hanging mid-jar, 1 = fallen. o.glow tint
export function jar(g, x, y, s = 1, t = 0, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const c = o.tint || '#8fffc0', d = o.drop ?? 0;
  rr(g, -60, -180, 120, 180, 22); g.fillStyle = alpha('#cfe6ff', 0.12); g.fill(); g.strokeStyle = alpha('#e8f2ff', 0.55); g.lineWidth = 4; g.stroke();
  rr(g, -46, -206, 92, 30, 8); g.fillStyle = '#6a4a2e'; g.fill();
  seg(g, [[-40, -150], [-40, -40]], 5, alpha('#ffffff', 0.35));
  const dy = lerp(-100, -16, d), sq = d >= 1 ? 1 : 0;
  if (!sq) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, 0, dy, 70, c, 0.5 + 0.1 * Math.sin(t * 4)); g.restore();
    g.fillStyle = alpha('#dff6ff', 0.9); g.beginPath(); g.moveTo(0, dy - 22); g.quadraticCurveTo(16, dy, 0, dy + 14); g.quadraticCurveTo(-16, dy, 0, dy - 22); g.fill(); circle(g, -4, dy - 2, 4, '#ffffff'); }
  else { g.fillStyle = alpha('#9fd0ff', 0.6); g.beginPath(); g.ellipse(0, -10, 44, 8, 0, 0, 7); g.fill(); }
  g.restore();
}
function laundry(g, x0, x1, y, t, seed, still) { const r = rng(seed); g.strokeStyle = '#2a2a30'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + 60, x1, y); g.stroke();
  for (let i = 0; i < 7; i++) { const u = (i + 0.5) / 7, x = lerp(x0, x1, u), yy = y + Math.sin(u * Math.PI) * 60 * 0.5 + 4, w = 60 + r() * 50, h = 70 + r() * 70, sw = still ? 0 : Math.sin(t * 2 + i) * 6;
    g.fillStyle = ['#c8b8a0', '#8a5a4a', '#5a6a8a', '#d8d0c0', '#7a8a5a'][i % 5]; g.beginPath(); g.moveTo(x - w / 2, yy); g.lineTo(x + w / 2, yy); g.lineTo(x + w / 2 + sw, yy + h); g.lineTo(x - w / 2 + sw, yy + h); g.fill(); } }

// ---------- RAINY STREET (evening) ----------
// o.frozen: rain hangs. o.lamps
export function street(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2, fr = o.frozen;
  layer(g, cam, 0.15, (g) => { backdrop(g, ['#0a0c1a', '#1a1c34', '#2c2a48']); FX.clouds(g, { y: GY - 950, h: 300, color: '#5a5a80', a: 0.25, seed: 4 }); });
  layer(g, cam, 0.35, (g) => { for (let i = -10; i < 12; i++) { const h = 260 + ((i * 53) % 4) * 60; g.fillStyle = '#14162a'; g.fillRect(CX + i * 190, GY - 120 - h, 170, h); poly(g, [[CX + i * 190 - 12, GY - 120 - h], [CX + i * 190 + 182, GY - 120 - h], [CX + i * 190 + 85, GY - 190 - h]], '#101224'); if (i % 3 === 0) { g.fillStyle = alpha('#ffb860', 0.5); g.fillRect(CX + i * 190 + 40, GY - 60 - h, 30, 40); } } FX.fog(g, GY - 300, 300, '#3a3a60', 0.4); });
  layer(g, cam, 0.6, (g) => {
    const xs = [-1800, -1380, -960, -540, 380, 800, 1220, 1640]; xs.forEach((dx, i) => house(g, CX + dx, GY - 30, 380, 420 + (i % 3) * 60, '#1e1a2c', shade('#3a3450', (i % 3) * 0.05), '#ffb860', 70 + i, { lit: 0.55, chimney: i % 2 }));
    for (const dx of [-760, -150, 460, 1060]) FX.door(g, { x: CX + dx, y: GY - 30, w: 110, h: 200, color: '#2a1e2a', open: 0 });
    for (const dx of [-1150, -350, 250, 1150]) FX.lampPost(g, CX + dx, GY + 10, 380, { light: '#ffb860', a: 0.3 });
  });
  layer(g, cam, 0.9, (g) => { cobbles(g, GY, '#3a3a52', 9, 1); g.save(); g.globalCompositeOperation = 'lighter'; for (const dx of [-1150, -350, 250, 1150]) { g.fillStyle = linGrad(g, 0, GY, 0, GY + 400, [alpha('#ffb860', 0.35), alpha('#ffb860', 0)]); g.fillRect(CX + dx - 30, GY, 60, 400); } g.restore(); });
  if (o.rain !== false) { if (fr) { FX.drops(g, 0, { count: 90, rMin: 2, rMax: 8, seed: 33, color: '#bfffd8', drift: 0 }); } else FX.rain(g, t, { count: 320, a: 0.35, color: '#aab8e8' }); }
  return { GY, CX, M };
}

// ---------- CLASSROOM ----------
export function school(g, t, cam, o = {}) {
  const M = mood('interiorWarm'), GY = GYf(), CX = E.W / 2, wall = '#4a3a34';
  layer(g, cam, 0.45, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, [shade(wall, -0.35), wall]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 2 + GY);
    g.fillStyle = shade(wall, -0.3); g.fillRect(-E.W, GY - 260, E.W * 3, 14);
    for (const wx of [CX - 1500, CX + 1150]) { FX.windowFrame(g, { x: wx, y: GY - 900, w: 300, h: 560, cols: 2, rows: 3, frame: '#2a1a12', bar: 10, arch: true }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#ffe0b0', '#ffb070']); g.fillRect(x, y, w, h); }); g.save(); g.globalCompositeOperation = 'lighter'; FX.lightCone(g, wx + 150, GY - 620, { angle: Math.PI * 0.62, spread: 0.25, len: 900, color: '#ffd8a0', a: 0.08 }); g.restore(); }
    // chalkboard
    const bx = CX - 620, by = GY - 860; rr(g, bx - 24, by - 24, 1240 + 48, 520 + 48, 10); g.fillStyle = '#5a3a22'; g.fill(); g.fillStyle = linGrad(g, 0, by, 0, by + 520, ['#1e3a2e', '#16301f']); g.fillRect(bx, by, 1240, 520);
    g.fillStyle = alpha('#ffffff', 0.05); for (let i = 0; i < 6; i++) g.fillRect(bx + 60 + i * 200, by + 30, 140, 460);
    (o.board || ['RED  — FIRE', 'GREEN — HEALING', 'GOLD — A BREATH AHEAD', 'VIOLET — LIFTING']).forEach((ln, i) => text(g, ln, bx + 90, by + 90 + i * 96, { size: 48, color: alpha('#f2ece0', 0.85), font: FONTS.title, align: 'left' }));
    EYES.forEach((c, i) => circle(g, bx + 50, by + 90 + i * 96, 14, alpha(c, 0.9)));
  });
  layer(g, cam, 0.75, (g) => { // desk rows with kids' heads
    const r = rng(14); for (let row = 0; row < 2; row++) { const y = GY - 160 + row * 90, n = 7 + row; for (let i = 0; i < n; i++) { const x = CX - 1100 + (i + 0.5) * 2200 / n + (row % 2) * 60; if (o.gap && Math.abs(x - CX - o.gap) < 140) continue; const hr = 26 + row * 4; circle(g, x, y - hr, hr, shade(M.dark, -0.2)); g.fillStyle = shade(M.dark, -0.25); g.fillRect(x - hr * 1.2, y - 4, hr * 2.4, 60);
      if (o.eyes !== false) eyePair(g, x + 4, y - hr * 1.05, hr * 0.15, EYES[Math.floor(r() * 4)], 0.95); g.fillStyle = '#5a3a24'; g.fillRect(x - 90, y + 20, 180, 18); } }
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 400, ['#4a3020', '#1e120a']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); FX.floorLines(g, GY, GY + 500); });
  FX.dust(g, t, { count: 40, color: '#ffe2b8', a: 0.35, seed: 23 });
  return { GY, CX, M };
}

// ---------- ALLEY behind the school ----------
// o.chalk: draw the chalk training line. o.still
export function alley(g, t, cam, o = {}) {
  const M = mood('dusk'), GY = GYf(), CX = E.W / 2, still = o.still;
  layer(g, cam, 0.2, (g) => { backdrop(g, ['#3a3a4a', '#6a6a78', '#8a8890']); FX.clouds(g, { y: GY - 1000, h: 260, color: '#c8c8d0', a: 0.2, seed: 9 }); });
  layer(g, cam, 0.45, (g) => { // far end of the alley
    g.fillStyle = '#3a3440'; g.fillRect(CX - 260, GY - 700, 520, 700); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { g.fillStyle = j === 1 && i === 1 ? alpha('#ffc880', 0.6) : '#26222c'; g.fillRect(CX - 200 + i * 150, GY - 640 + j * 140, 90, 80); }
    laundry(g, CX - 500, CX + 500, GY - 620, t, 3, still); laundry(g, CX - 560, CX + 560, GY - 420, t + 1, 6, still);
  });
  layer(g, cam, 0.7, (g) => { // brick walls both sides
    for (const side of [-1, 1]) { const x0 = side < 0 ? -E.W : CX + 330, w = side < 0 ? CX - 330 + E.W : E.W * 2;
      g.fillStyle = side < 0 ? '#5a3a32' : '#4e342e'; g.fillRect(x0, -E.H, w, GY + E.H); g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 3;
      for (let y = GY; y > -200; y -= 44) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); for (let x = x0 + ((y / 44) % 2 ? 0 : 50); x < x0 + w; x += 100) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 44); g.stroke(); } }
      const px = side < 0 ? CX - 360 : CX + 340; seg(g, [[px, -100], [px, GY]], 18, '#2a2a30'); }
    FX.door(g, { x: CX - 980, y: GY, w: 200, h: 380, color: '#3a2a22' }); text(g, 'SCHOOL', CX - 880, GY - 420, { size: 30, color: alpha('#e8dcc4', 0.6), spacing: 6 });
    // bins + crates
    for (const [dx, s2] of [[-620, 1], [700, 1.1], [860, 0.9]]) { const x = CX + dx; rr(g, x - 70 * s2, GY - 180 * s2, 140 * s2, 180 * s2, 10); g.fillStyle = '#3a4a42'; g.fill(); rr(g, x - 80 * s2, GY - 196 * s2, 160 * s2, 24 * s2, 8); g.fillStyle = '#2e3c36'; g.fill(); }
    g.fillStyle = '#6a4a2e'; g.fillRect(CX + 980, GY - 150, 170, 150); g.strokeStyle = '#3a2a18'; g.lineWidth = 6; g.strokeRect(CX + 980, GY - 150, 170, 150);
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, ['#4a4650', '#1e1c22']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); FX.floorLines(g, GY, GY + 500, 'rgba(0,0,0,.2)');
    g.fillStyle = alpha('#9aa8c8', 0.18); g.beginPath(); g.ellipse(CX + 300, GY + 120, 260, 24, 0, 0, 7); g.fill();
    if (o.chalk) { g.strokeStyle = alpha('#f2ece0', 0.8); g.lineWidth = 7; g.setLineDash([30, 14]); g.beginPath(); g.moveTo(CX - 900, GY + 90); g.lineTo(CX + 900, GY + 90); g.stroke(); g.setLineDash([]); for (let i = 0; i <= 8; i++) { const x = CX - 900 + i * 225; seg(g, [[x, GY + 70], [x, GY + 110]], 6, alpha('#f2ece0', 0.8)); text(g, String(i), x, GY + 140, { size: 26, color: alpha('#f2ece0', 0.75) }); } }
  });
  if (!still) { const r = rng(4); for (let i = 0; i < 6; i++) { const x = CX + (r() - 0.5) * 700, ph = (t * 0.8 + r()) % 1; circle(g, x, GY - 700 + ph * 700, 4, alpha('#cfe0ff', 0.6)); } }
  FX.dust(g, t, { count: 24, color: '#e0e0f0', a: 0.25, seed: 41, speed: still ? 0 : 1 });
  return { GY, CX, M };
}

// ---------- MARKET ----------
export function stall(g, x, y, c, label, o = {}) {
  for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#f2ece0' : c; g.beginPath(); g.moveTo(x - 240 + k * 60, y - 360); g.lineTo(x - 180 + k * 60, y - 360); g.lineTo(x - 176 + k * 60, y - 300); g.quadraticCurveTo(x - 206 + k * 60, y - 280, x - 236 + k * 60, y - 300); g.fill(); }
  seg(g, [[x - 230, y - 360], [x - 230, y]], 10, '#3a2a1e'); seg(g, [[x + 230, y - 360], [x + 230, y]], 10, '#3a2a1e');
  g.fillStyle = '#6a4a2e'; g.fillRect(x - 250, y - 130, 500, 130); g.fillStyle = '#7a5636'; g.fillRect(x - 260, y - 140, 520, 18);
  const r = rng(label.length * 7); for (let i = 0; i < 14; i++) circle(g, x - 200 + (i % 7) * 66 + (i > 6 ? 30 : 0), y - 160 - (i > 6 ? 40 : 0), 26, o.goods ? o.goods[i % o.goods.length] : ['#d84a3a', '#e8a03a', '#8ac04a'][Math.floor(r() * 3)]);
  if (label) { g.fillStyle = '#2a1a12'; g.fillRect(x - 110, y - 430, 220, 54); text(g, label, x, y - 403, { size: 28, color: '#f2e6c8', font: FONTS.title, spacing: 3 }); }
}
export function market(g, t, cam, o = {}) {
  const M = mood('day'), GY = GYf(), CX = E.W / 2;
  layer(g, cam, 0.1, (g) => { backdrop(g, ['#6aa0d8', '#a0c8e8', '#f0e4c8']); FX.sun(g, CX + 700, GY - 820, 60, '#fff6e0', '#ffe0a0', 5); FX.clouds(g, { y: GY - 900, h: 200, color: '#ffffff', a: 0.3, seed: 2 }); });
  layer(g, cam, 0.35, (g) => { for (let i = -8; i < 10; i++) { const h = 240 + ((i * 41) % 5) * 50; g.fillStyle = shade('#c8a888', -0.15 - (i % 2) * 0.05); g.fillRect(CX + i * 210, GY - 180 - h, 200, h); poly(g, [[CX + i * 210 - 14, GY - 180 - h], [CX + i * 210 + 214, GY - 180 - h], [CX + i * 210 + 100, GY - 250 - h]], '#8a4a36'); for (let w = 0; w < 2; w++) { g.fillStyle = '#5a4a5a'; g.fillRect(CX + i * 210 + 40 + w * 80, GY - 120 - h, 40, 60); } }
    for (let k = -3; k <= 3; k++) { g.strokeStyle = '#3a2a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(CX + k * 600 - 300, GY - 620); g.quadraticCurveTo(CX + k * 600, GY - 560, CX + k * 600 + 300, GY - 620); g.stroke(); for (let f = 0; f < 10; f++) { const fx = CX + k * 600 - 280 + f * 58; poly(g, [[fx, GY - 612 + Math.sin(f / 10 * Math.PI) * 50], [fx + 30, GY - 612 + Math.sin(f / 10 * Math.PI) * 50], [fx + 15, GY - 580 + Math.sin(f / 10 * Math.PI) * 50]], EYES[(f + k + 8) % 4]); } } });
  layer(g, cam, 0.62, (g) => { stall(g, CX - 1250, GY - 20, '#b0402e', 'FRUIT'); stall(g, CX + 1250, GY - 20, '#6a4a9a', 'CLOTH', { goods: ['#b07aff', '#ffc83a', '#5fe08a'] }); FX.crowd(g, t, { x: -200, y: GY - 120, w: E.W + 400, rows: 3, rowH: 24, size: 2.2, color: '#5a4a5a', seed: 8 }); });
  layer(g, cam, 0.8, (g) => { if (o.momStall !== false) stall(g, CX + (o.stallX ?? 0), GY - 4, '#3f7a4a', 'HEALER', { goods: ['#7ab07a', '#c8a050', '#a07ab0', '#5a8a4a'] }); });
  layer(g, cam, 0.9, (g) => { cobbles(g, GY, '#9a7a5a', 3); FX.pool(g, CX, GY + 80, 1000, 90, '#ffe8b0', 0.18); });
  FX.dust(g, t, { count: 30, color: '#fff2d0', a: 0.3, seed: 17, speed: o.still ? 0 : 1 });
  return { GY, CX, M };
}
// a wooden crate
export function crate(g, x, y, s = 1, rot = 0, col = '#8a6038') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = col; g.fillRect(-70, -70, 140, 140); g.strokeStyle = shade(col, -0.45); g.lineWidth = 8; g.strokeRect(-70, -70, 140, 140); seg(g, [[-66, -66], [66, 66]], 10, shade(col, -0.3)); for (const yy of [-24, 24]) { g.fillStyle = shade(col, -0.2); g.fillRect(-66, yy - 4, 132, 8); } g.restore(); }

// ---------- BEDROOM (night) ----------
// o.drop: raindrop jar drop state (0 hang .. 1 fallen). o.lamp (0..1)
export function bedroom(g, t, cam, o = {}) {
  const M = mood('night'), GY = GYf(), CX = E.W / 2, wall = '#1e2236';
  layer(g, cam, 0.5, (g) => {
    g.fillStyle = linGrad(g, 0, 0, 0, GY, [shade(wall, -0.4), wall]); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 2 + GY);
    for (let x = -E.W; x < E.W * 2; x += 46) { g.fillStyle = alpha('#ffffff', 0.02); g.fillRect(x, 0, 2, GY); }
    FX.windowFrame(g, { x: CX + 380, y: GY - 820, w: 380, h: 460, cols: 2, rows: 2, frame: '#14121e', bar: 12, arch: true }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, ['#0a1030', '#1e2a5a']); g.fillRect(x, y, w, h); circle(g, x + w * 0.7, y + h * 0.3, 34, '#e8ecff'); FX.stars(g, 0, { count: 16, area: [x, y, w, h] }); });
    g.save(); g.globalCompositeOperation = 'lighter'; FX.lightCone(g, CX + 570, GY - 600, { angle: Math.PI * 0.68, spread: 0.22, len: 900, color: '#9fb0ff', a: 0.1 }); g.restore();
    // shelf + jar
    g.fillStyle = '#2a1a14'; g.fillRect(CX - 760, GY - 430, 560, 20); for (let i = 0; i < 4; i++) { rr(g, CX - 730 + i * 60, GY - 540, 40, 110, 4); g.fillStyle = ['#6a3a3a', '#3a4a6a', '#5a5a3a', '#4a3a5a'][i]; g.fill(); }
    if (o.jar !== false) jar(g, CX - 380, GY - 430, 0.8, t, { drop: o.drop ?? 0 });
    // bed
    FX.bed(g, { x: CX + 120, y: GY, w: 700, color: '#3a4a7a', frame: '#1a1424', pillow: '#c8cce0' });
  });
  layer(g, cam, 0.9, (g) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 400, ['#2a2030', '#0c0a12']); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); FX.floorLines(g, GY, GY + 500, 'rgba(0,0,0,.3)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha('#9fb0ff', 0.08); g.beginPath(); g.moveTo(CX + 200, GY); g.lineTo(CX + 700, GY); g.lineTo(CX + 500, GY + 300); g.lineTo(CX - 100, GY + 300); g.fill(); g.restore(); });
  if (o.lamp) glow(g, CX - 480, GY - 300, 600, '#ffb060', 0.25 * o.lamp);
  FX.dust(g, t, { count: 22, color: '#cfd8ff', a: 0.25, seed: 29, speed: o.still ? 0 : 1 });
  return { GY, CX, M };
}

// ---------- FLASH: storybook ink ----------
// paper + ink silhouettes of the frozen night town. o.doors: highlight knocking at door index (float)
export function flash(g, t, cam, o = {}) {
  const M = mood('golden'), GY = GYf(), CX = E.W / 2, ink = '#2a1a10';
  layer(g, cam, 0.2, (g) => { backdrop(g, ['#e8d4a8', '#dcc290', '#c8a870']); const r = rng(2); g.fillStyle = alpha('#8a6a3a', 0.08); for (let i = 0; i < 300; i++) g.fillRect(r() * E.W * 1.4 - 100, r() * E.H * 1.4 - 100, 3 + r() * 20, 1 + r() * 3); circle(g, CX + 560, GY - 760, 80, alpha(ink, 0.12)); ring(g, CX + 560, GY - 760, 80, 4, alpha(ink, 0.6)); });
  layer(g, cam, 0.5, (g) => { for (let i = -9; i < 10; i++) { const x = CX + i * 240, h = 300 + ((i * 37) % 4) * 60; g.fillStyle = alpha(ink, 0.82); g.fillRect(x, GY - h, 210, h); poly(g, [[x - 16, GY - h], [x + 226, GY - h], [x + 105, GY - h - 110]], alpha(ink, 0.82));
    g.fillStyle = '#e8d4a8'; g.fillRect(x + 40, GY - h + 50, 40, 50); g.fillRect(x + 130, GY - h + 50, 40, 50);
    const di = i + 9, lit = o.doors != null && Math.abs(di - o.doors) < 0.5; g.fillStyle = lit ? '#ffcf7a' : '#c8a870'; g.fillRect(x + 70, GY - 150, 70, 150); if (lit) glow(g, x + 105, GY - 75, 200, '#ff9a3a', 0.5); } });
  layer(g, cam, 0.9, (g) => { g.fillStyle = alpha(ink, 0.9); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); g.strokeStyle = alpha('#c8a870', 0.25); g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(-E.W, GY + 20 + i * 30); g.lineTo(E.W * 2, GY + 20 + i * 30); g.stroke(); } });
  return { GY, CX, M };
}
void drawFigure; void POSES; void mix;
