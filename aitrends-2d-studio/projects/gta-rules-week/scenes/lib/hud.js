// lib/hud.js — the game overlay Max sees for seven days: minimap (bottom-left), health bar, money counter (top-right),
// day pill, mission banners, a countdown timer and the "world goes grey" effect. Driven by shots.json params.hud.
import { E, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, text, FONTS, rng, key } from '/engine/core.js';

const INK = '#0a0a10', GOLD = '#ffd23a', GREEN = '#6ad36a', RED = '#ff4a4a';
export const money$ = (v) => (v < 0 ? '-$' : '$') + Math.abs(Math.round(v)).toLocaleString('en-US');

export function chunkyText(g, str, x, y, size, fill, o = {}) {
  g.save(); g.font = `900 ${size}px "Nunito"`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (o.alpha != null) g.globalAlpha *= o.alpha;
  g.lineWidth = size * 0.2; g.strokeStyle = INK; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowOffsetY = size * 0.06; g.strokeText(str, x, y);
  g.shadowColor = 'transparent'; if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 26; } g.fillStyle = fill; g.fillText(str, x, y); g.restore();
}

// yellow mission marker in world space: a light column + bobbing arrow. s = scale
export function marker(g, x, y, t, s = 1, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a;
  const pulse = 0.75 + 0.25 * Math.sin(t * 5);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, x, y - 160 * s, 260 * s, '#ffd23a', 0.35 * pulse);
  const grd = g.createLinearGradient(0, y - 420 * s, 0, y); grd.addColorStop(0, 'rgba(255,210,58,0)'); grd.addColorStop(1, `rgba(255,210,58,${0.55 * pulse})`);
  g.fillStyle = grd; g.beginPath(); g.ellipse(x, y, 70 * s, 20 * s, 0, 0, Math.PI); g.lineTo(x - 70 * s, y - 420 * s); g.lineTo(x + 70 * s, y - 420 * s); g.closePath(); g.fill(); g.restore();
  g.save(); g.strokeStyle = alpha('#ffe680', 0.9); g.lineWidth = 5 * s; g.beginPath(); g.ellipse(x, y, 70 * s, 20 * s, 0, 0, 7); g.stroke(); g.restore();
  const by = y - 480 * s + Math.sin(t * 3) * 18 * s;
  g.save(); g.translate(x, by); g.scale(s, s); g.lineJoin = 'round';
  poly(g, [[-46, -40], [46, -40], [46, 10], [80, 10], [0, 80], [-80, 10], [-46, 10]], GOLD); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); [[-46, -40], [46, -40], [46, 10], [80, 10], [0, 80], [-80, 10], [-46, 10]].forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.stroke(); g.restore();
  g.restore();
}

function minimap(g, t, cx, cy, R, o) {
  const a = o.a ?? 1; if (a <= 0) return; g.save(); g.globalAlpha *= a;
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 20; circle(g, cx, cy, R + 8, INK); g.restore();
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip();
  g.fillStyle = '#1c2a3a'; g.fillRect(cx - R, cy - R, R * 2, R * 2);
  const rot = 0.25 + Math.sin(t * 0.15 + (o.seed || 0)) * 0.15, off = (t * 14) % 90;
  g.translate(cx, cy); g.rotate(rot);
  const r = rng(7 + (o.seed || 0)); for (let i = 0; i < 6; i++) { g.fillStyle = i < 3 ? '#2f5a3a' : '#24466a'; g.beginPath(); g.ellipse((r() - 0.5) * R * 3, (r() - 0.5) * R * 3, 30 + r() * 60, 20 + r() * 40, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = '#6a7a8e'; g.lineWidth = 10; for (let k = -4; k <= 4; k++) { g.beginPath(); g.moveTo(-R * 2, k * 90 + off); g.lineTo(R * 2, k * 90 + off); g.stroke(); g.beginPath(); g.moveTo(k * 110, -R * 2); g.lineTo(k * 110, R * 2); g.stroke(); }
  g.strokeStyle = '#a8b4c4'; g.lineWidth = 16; g.beginPath(); g.moveTo(-R * 2, 30 + off); g.lineTo(R * 2, -40 + off); g.stroke();
  g.restore();
  // marker blip
  if (o.marker) { const ang = -0.8 + Math.sin(t * 0.2) * 0.2, d = R * 0.72, mx = cx + Math.cos(ang) * d, my = cy + Math.sin(ang) * d, pl = (t * 1.4) % 1;
    g.save(); g.strokeStyle = alpha(GOLD, 1 - pl); g.lineWidth = 4; g.beginPath(); g.arc(mx, my, 12 + pl * 26, 0, 7); g.stroke(); g.restore(); circle(g, mx, my, 13, INK); circle(g, mx, my, 9, GOLD); }
  // player arrow
  g.save(); g.translate(cx, cy); poly(g, [[0, -22], [16, 16], [0, 8], [-16, 16]], INK); g.scale(0.72, 0.72); poly(g, [[0, -22], [16, 16], [0, 8], [-16, 16]], '#ffc61a'); g.restore();
  g.save(); g.strokeStyle = '#f4efe6'; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.restore();
  text(g, 'N', cx, cy - R + 4, { size: 26, color: '#fff', font: FONTS.ui, weight: 900, stroke: 5, strokeColor: INK });
  g.restore();
}

function hpBar(g, t, x, y, w, hp, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; const h = 26;
  rr(g, x - 6, y - 6, w + 12, h + 12, 10); g.fillStyle = INK; g.fill(); rr(g, x, y, w, h, 6); g.fillStyle = '#1e3a22'; g.fill();
  const low = hp < 0.3, c = low ? (Math.floor(t * 5) % 2 ? RED : '#a02020') : GREEN;
  if (hp > 0.002) { rr(g, x, y, Math.max(10, w * hp), h, 6); g.fillStyle = c; g.fill(); g.fillStyle = alpha('#fff', 0.3); g.fillRect(x + 4, y + 3, Math.max(0, w * hp - 8), 6); }
  g.restore();
}

const valAt = (spec, t, def) => { if (spec == null) return def; if (!Array.isArray(spec)) return spec; return key(t, spec.map(([k, v]) => [k, v])); };

// main entry: called after every shot when info.shot.params.hud exists
export function drawHud(g, t, info, h) {
  const only = h.only || 'all', has = (k) => only === 'all' || only.split('+').includes(k);
  // grey world
  const grey = valAt(h.grey, t, 0); if (grey > 0) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = `rgba(128,128,128,${clamp(grey)})`; g.fillRect(0, 0, E.W, E.H); g.restore(); g.save(); g.fillStyle = alpha('#000', 0.18 * grey); g.fillRect(0, 0, E.W, E.H); g.restore(); }
  const pop = h.pop != null ? ease.outBack(prog(t, h.pop, h.pop + 0.4)) : 1;
  const dis = (k) => h.dissolve === k ? 1 - ease.inOut(prog(t, 0.4, 1.6)) : (h.dissolve && ['map', 'hp', 'money'].indexOf(h.dissolve) > ['map', 'hp', 'money'].indexOf(k) ? 0 : 1);
  const bits = (x, y, w, hh, k, c) => { if (h.dissolve !== k) return; const p = prog(t, 0.4, 1.8); if (p <= 0 || p >= 1) return; const R = rng(9); for (let i = 0; i < 60; i++) { const px = x + R() * w, py = y + R() * hh, d = p * (80 + R() * 220); g.fillStyle = alpha(c, (1 - p) * 0.9); g.fillRect(px + d * 0.6, py - d, 10, 10); } };
  // minimap + hp
  const big = h.bigMap, R = big ? 230 : 150, cx = big ? 300 : 210, cy = E.H - (big ? 320 : 262);
  if (has('map')) { g.save(); g.translate(cx, cy); g.scale(pop, pop); g.translate(-cx, -cy); if (big) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx, cy, R * 1.6, '#6ab0ff', 0.25); g.restore(); } minimap(g, t, cx, cy, R, { marker: h.marker, a: dis('map'), seed: h.day || 0 }); g.restore(); bits(cx - R, cy - R, R * 2, R * 2, 'map', '#6a7a8e'); }
  if (has('hp')) { const hpv = valAt(h.hp, t, 1), w = R * 2; const p2 = only === 'map+hp' && h.pop != null ? ease.out(prog(t, h.pop, h.pop + 0.4)) : 1; hpBar(g, t, cx - R + (1 - p2) * -400, cy + R + 28, w, clamp(hpv), dis('hp')); bits(cx - R, cy + R + 28, w, 26, 'hp', GREEN); }
  // money
  if (has('money') && h.money != null) { let v = h.money, kick = 0; if (Array.isArray(v)) { const [a0, a1, at] = v; const p = ease.out(prog(t, at, at + 0.9)); kick = t > at && t < at + 0.5 ? Math.sin((t - at) * 40) * 6 * (1 - (t - at) / 0.5) : 0; v = lerp(a0, a1, p); }
    const neg = v < 0, size = h.bigMoney ? 120 : 76, mx = h.bigMoney ? E.W - 120 : E.W - 70, my = h.bigMoney ? 150 : 100;
    chunkyText(g, money$(v), mx + kick, my, size, neg ? RED : GREEN, { align: 'right', alpha: dis('money'), glow: neg ? 'rgba(255,60,60,.6)' : null }); bits(mx - 380, my - 50, 380, 100, 'money', neg ? RED : GREEN); }
  // day pill (top-left)
  if (h.day && h.day <= 7 && (has('day') || only === 'all')) { g.save(); g.font = '900 38px Nunito'; const s = `DAY ${h.day}`, w = g.measureText(s).width + 60; rr(g, 50, 52, w, 70, 35); g.fillStyle = 'rgba(10,12,24,.75)'; g.fill(); g.strokeStyle = GOLD; g.lineWidth = 4; g.stroke(); text(g, s, 50 + w / 2, 89, { size: 38, color: GOLD, font: FONTS.ui, weight: 900 }); g.restore(); }
  // DAY card stamp
  if (h.dayCard) { const k = ease.outBack(prog(t, 0.05, 0.4)), out = clamp((t - 1.5) / 0.3); if (k > 0 && out < 1) { g.save(); g.globalAlpha *= 1 - out; g.translate(E.W / 2, E.H * 0.42); g.rotate(-0.04); g.scale(k, k); chunkyText(g, `DAY ${h.day}`, 0, 0, 190, '#fff', { glow: 'rgba(255,210,60,.7)' }); g.restore(); } }
  // timer
  if (h.timer) { const t0 = typeof h.timer === 'number' ? h.timer : info.shot.start, left = Math.max(0, 30 - Math.floor((info.globalT - t0) * 2.5)); chunkyText(g, `0:${String(left).padStart(2, '0')}`, E.W / 2, 110, 80, left < 10 ? RED : '#fff'); }
  // banner
  if (h.banner) { const [str, sub, at, col] = h.banner, p = ease.out(prog(t, at, at + 0.35)); if (p > 0) { g.save(); g.globalAlpha *= p; g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, E.H * 0.36, E.W, E.H * 0.26); g.restore();
    g.save(); g.translate(E.W / 2 + (1 - p) * -300, E.H * 0.47); chunkyText(g, str, 0, 0, 130, col, { glow: alpha(col, 0.6) }); g.restore();
    if (sub) chunkyText(g, sub, E.W / 2, E.H * 0.57, 70, GREEN, { alpha: clamp((t - at - 0.3) / 0.3) }); } }
}
