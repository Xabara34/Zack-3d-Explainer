// thumb/draw.js — YouTube thumbnail: Arlo's burnt cloth slipping off one glowing blue eye, the Reading Hall on fire, time frozen.
import { E, V, veil, glow, alpha, circle, rr, poly, seg, shade, rng, blurLayer } from '/engine/core.js';
import { bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { hall, EYE } from '/project/scenes/sets/town.js';
import { OUTFIT } from '/project/scenes/lib/director.js';
import { roofFire } from '/project/scenes/shots/05_reading_day.js';

export function draw(g) {
  const t = 2.0;
  // background: the burning hall, pushed back
  blurLayer(g, 6, (g) => { hall(g, t, { z: 1.25, x: 380, y: 0 }, { dark: 0.15 }); roofFire(g, t, 1); roofFire(g, t + 3, 0.7); });
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W * 0.75, E.H * 0.3, 900, '#ff6a1a', 0.45); glow(g, E.W * 0.1, E.H * 0.9, 700, '#ff4a10', 0.35); g.restore();
  FX.fog(g, E.H * 0.4, E.H * 0.7, '#2a1208', 0.5);
  // dark wedge behind the face for contrast
  g.save(); const gr = g.createRadialGradient(620, 640, 100, 620, 640, 760); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, E.W, E.H); g.restore();

  const cx = 640, cy = 610, r = 370;
  // blue glow behind the uncovered eye
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, cx + r * 0.36, cy - r * 0.18, 520, EYE.blue, 0.55); g.restore();
  bigFace(g, cx, cy, r, { outfit: { ...OUTFIT.ARLO_BLUE, scarf: '#b0562e' }, expr: 'determined', rimColor: '#ffb060', rimSide: -1, tilt: -0.06, blink: false });
  // the uncovered eye: big glowing iris
  const ex = cx + r * 0.34, ey = cy - r * 0.2;
  g.save(); g.fillStyle = '#05070e'; g.beginPath(); g.ellipse(ex, ey, r * 0.2, r * 0.15, -0.06, 0, 7); g.fill();
  const ir = g.createRadialGradient(ex, ey, 2, ex, ey, r * 0.13); ir.addColorStop(0, '#ffffff'); ir.addColorStop(0.35, '#9fe0ff'); ir.addColorStop(0.75, '#2a8cff'); ir.addColorStop(1, '#0a3a9a'); g.fillStyle = ir; g.beginPath(); g.arc(ex, ey, r * 0.13, 0, 7); g.fill();
  circle(g, ex, ey, r * 0.045, '#02040a'); circle(g, ex - r * 0.045, ey - r * 0.045, r * 0.03, '#ffffff'); g.restore();
  // eye flare
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, ex, ey, 230, '#8fd0ff', 0.5); FX.lensStreak(g, ex, ey, 1100, '#8fd0ff', 0.45, 4); FX.sparkle(g, ex - r * 0.05, ey - r * 0.05, 30, '#ffffff', 0.9); g.restore();

  // the burnt cloth, slipped down over the left eye
  g.save(); g.translate(cx - r * 0.32, cy - r * 0.06); g.rotate(0.5);
  const bw = r * 2.5, bh = r * 0.42;
  g.beginPath(); g.moveTo(-bw / 2, -bh / 2); for (let i = 0; i <= 40; i++) { const x = -bw / 2 + bw * i / 40; g.lineTo(x, -bh / 2 + Math.sin(i * 1.7) * 3); } for (let i = 40; i >= 0; i--) { const x = -bw / 2 + bw * i / 40, rag = i > 22 ? Math.abs(Math.sin(i * 2.3)) * 22 : 0; g.lineTo(x, bh / 2 - rag); } g.closePath();
  g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 30; g.shadowOffsetY = 12; g.fillStyle = '#ece0c6'; g.fill(); g.restore();
  g.save(); g.clip();
  g.strokeStyle = 'rgba(150,130,96,.45)'; g.lineWidth = 2.2; for (let y = -bh / 2; y < bh / 2; y += 11) { g.beginPath(); g.moveTo(-bw / 2, y); g.lineTo(bw / 2, y + 4); g.stroke(); }
  for (let x = -bw / 2; x < bw / 2; x += 13) { g.strokeStyle = 'rgba(150,130,96,.18)'; g.beginPath(); g.moveTo(x, -bh / 2); g.lineTo(x, bh / 2); g.stroke(); }
  // scorch marks
  for (const [sx, sy, sr, a] of [[bw * 0.3, bh * 0.25, 160, 0.95], [bw * 0.42, -bh * 0.1, 90, 0.8], [-bw * 0.05, bh * 0.4, 70, 0.6], [bw * 0.15, -bh * 0.45, 60, 0.5]]) { const s = g.createRadialGradient(sx, sy, 4, sx, sy, sr); s.addColorStop(0, `rgba(30,12,4,${a})`); s.addColorStop(0.55, `rgba(90,40,12,${a * 0.6})`); s.addColorStop(1, 'rgba(120,60,20,0)'); g.fillStyle = s; g.fillRect(-bw / 2, -bh, bw, bh * 2); }
  // top light from the fire
  const tl = g.createLinearGradient(0, -bh / 2, 0, bh / 2); tl.addColorStop(0, 'rgba(255,190,110,.35)'); tl.addColorStop(0.5, 'rgba(255,190,110,0)'); tl.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = tl; g.fillRect(-bw / 2, -bh / 2, bw, bh);
  g.restore();
  // glowing ember edge on the burnt end
  g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 23; i <= 40; i++) { const x = -bw / 2 + bw * i / 40, y = bh / 2 - Math.abs(Math.sin(i * 2.3)) * 22; circle(g, x, y, 5, alpha('#ffa040', 0.8)); glow(g, x, y, 26, '#ff7a20', 0.4); } g.restore();
  // knot + flying tails on the left
  const kx = -bw / 2 + 40; g.fillStyle = '#e4d6ba'; g.beginPath(); g.ellipse(kx, 0, 54, 40, 0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(kx - 30, -36, 46, 26, -0.8, 0, 7); g.fill(); g.beginPath(); g.ellipse(kx - 34, 32, 44, 24, 0.9, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,100,70,.6)'; g.lineWidth = 3; g.beginPath(); g.ellipse(kx, 0, 54, 40, 0.4, 0, 7); g.stroke();
  for (const [a, l] of [[-0.5, 260], [0.25, 300]]) { g.save(); g.translate(kx - 30, 0); g.rotate(Math.PI + a); g.beginPath(); g.moveTo(0, -22); g.quadraticCurveTo(l * 0.5, -50, l, -10); g.lineTo(l - 10, 22); g.quadraticCurveTo(l * 0.5, -6, 0, 22); g.closePath(); g.fillStyle = '#e4d6ba'; g.fill(); g.restore(); }
  g.restore();

  // frozen embers + glass beads: time stopped
  const rr2 = rng(41); g.save(); for (let i = 0; i < 70; i++) { const x = rr2() * E.W, y = rr2() * E.H, s = 2 + rr2() * 7; if (x > 1050 && y < 760) continue; g.globalCompositeOperation = 'lighter'; glow(g, x, y, s * 5, i % 3 ? '#ff8a30' : '#7fc0ff', 0.35); circle(g, x, y, s * 0.6, i % 3 ? '#ffd090' : '#d8eeff'); } g.restore();

  // ---- title ----
  const X = 1460;
  const line = (str, y, size, fill, o = {}) => { g.save(); g.font = `700 ${size}px "Fredoka"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    if (o.rot) { g.translate(X, y); g.rotate(o.rot); g.translate(-X, -y); }
    g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 30; g.shadowOffsetY = 14; g.lineWidth = size * 0.16; g.strokeStyle = '#0a0606'; g.strokeText(str, X, y); g.shadowColor = 'transparent';
    if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 50; } g.fillStyle = fill(y, size); g.fillText(str, X, y); g.shadowBlur = 0;
    g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.35)'; g.strokeText(str, X, y - 3); g.restore(); };
  const gold = (y, s) => { const gg = g.createLinearGradient(0, y - s / 2, 0, y + s / 2); gg.addColorStop(0, '#fff4c8'); gg.addColorStop(0.45, '#ffc23a'); gg.addColorStop(1, '#ff6a14'); return gg; };
  const blue = (y, s) => { const gg = g.createLinearGradient(0, y - s / 2, 0, y + s / 2); gg.addColorStop(0, '#e8f6ff'); gg.addColorStop(0.5, '#5ab8ff'); gg.addColorStop(1, '#1a6ad8'); return gg; };
  const cream = () => '#fff6e4';
  // "1" in glowing blue with "IN A" beside it
  g.save(); g.font = '700 330px "Fredoka"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 30; g.lineWidth = 52; g.strokeStyle = '#0a0606'; g.strokeText('1', X - 170, 250); g.shadowColor = '#3aa0ff'; g.shadowBlur = 70; g.fillStyle = blue(250, 330); g.fillText('1', X - 170, 250); g.restore();
  g.save(); g.font = '700 150px "Fredoka"'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = '#0a0606'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 24; for (const [s, y] of [['IN', 205], ['A', 340]]) { g.strokeText(s, X - 60, y); } g.shadowBlur = 0; g.fillStyle = cream(); for (const [s, y] of [['IN', 205], ['A', 340]]) g.fillText(s, X - 60, y); g.restore();
  line('BILLION', 545, 210, gold, { glow: 'rgba(255,120,30,.8)', rot: -0.03 });
  // small hook badge
  g.save(); g.translate(X, 735); g.rotate(-0.03); rr(g, -270, -46, 540, 92, 46); g.fillStyle = '#0a0a12'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#5ab8ff'; g.stroke();
  g.font = '900 52px "Nunito"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#bfe4ff'; g.shadowColor = '#3aa0ff'; g.shadowBlur = 20; g.fillText('TIME STOPS', 0, 3); g.restore();

  // final grade: warm/cool split + vignette
  g.save(); g.globalCompositeOperation = 'overlay'; const sp = g.createLinearGradient(0, 0, E.W, 0); sp.addColorStop(0, 'rgba(255,120,40,.25)'); sp.addColorStop(1, 'rgba(255,90,20,.15)'); g.fillStyle = sp; g.fillRect(0, 0, E.W, E.H); g.restore();
  g.save(); const vg = g.createRadialGradient(E.W / 2, E.H / 2, E.H * 0.4, E.W / 2, E.H / 2, E.W * 0.72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = vg; g.fillRect(0, 0, E.W, E.H); g.restore();
  void V; void veil; void poly; void seg; void shade;
}
