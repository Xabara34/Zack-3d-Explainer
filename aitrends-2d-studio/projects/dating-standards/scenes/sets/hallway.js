// sets/hallway.js — school hallway, golden afternoon. Side-on 2.5D: tall windows + locker banks on the back wall,
// trophy case, notice board, classroom door, ceiling strip lights, polished floor with window reflections.
// hallway(g, t, cam, { mood, people:[...] }) -> { GY, CX, M }. Characters go on layer depth 1.
import { E, V, mood, layer, backdrop, rr, seg, circle, poly, linGrad, radGrad, glow, alpha, shade, mix, text, FONTS, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const hallGround = () => E.H * V(0.8, 0.68);
const BAY = 760;                                   // repeating unit width
// unit k layout (x relative to unit start): [lockers 0-300][window 330-610][pillar 620-760]; every 3rd unit swaps window for trophy case / door
function unitKind(k) { const m = ((k % 4) + 4) % 4; return m === 1 ? 'trophy' : m === 3 ? 'door' : 'window'; }

export function hallway(g, t, cam, o = {}) {
  const M = mood(o.mood || 'interiorWarm'), GY = hallGround(), CX = E.W / 2;
  const wall = shade(M.wall, -0.04), wallDark = shade(M.wall, -0.5), ceilY = GY - V(820, 1100);
  const locker = shade(mix(M.ambient, '#3f6a86', 0.55), -0.12), locker2 = shade(mix(M.ambient, '#3f6a86', 0.4), -0.2);
  const sunCol = M.key, warm = M.practical;
  const x0 = CX - BAY * 4 + (o.offset || 0), units = 9;

  // 1) outside world seen through the windows (far, slow parallax)
  layer(g, cam, 0.25, (g) => {
    backdrop(g, M.sky);
    FX.sun(g, CX - V(300, 100), GY - V(520, 800), 70, '#fff3dc', sunCol, 6);
    FX.clouds(g, { y: GY - V(780, 1200), h: 200, color: '#fff0d8', a: 0.18, seed: 4 });
    // other school wing + trees across the courtyard
    g.fillStyle = shade(M.wall, -0.15); g.fillRect(-E.W, GY - V(420, 600), E.W * 3, 260);
    for (let i = -12; i < 24; i++) { const wx = i * 120, wy = GY - V(390, 570); g.fillStyle = (i * 7) % 5 === 0 ? alpha(warm, 0.85) : shade(M.wall, -0.35); g.fillRect(wx, wy, 70, 60); g.fillRect(wx, wy + 100, 70, 60); }
    g.fillStyle = shade(M.wall, -0.35); g.fillRect(-E.W, GY - V(440, 620), E.W * 3, 24);
    const tc = shade(M.grass, -0.45); for (let i = -6; i < 14; i++) FX.tree(g, i * 260 + ((i * 53) % 90), GY - V(150, 240), 1.3 + ((i * 31) % 5) * 0.12, tc);
    g.fillStyle = shade(M.grass, -0.35); g.fillRect(-E.W, GY - V(160, 250), E.W * 3, 400);
  });

  // 2) back wall with window cut-outs, lockers, trophy case, doors
  layer(g, cam, 0.62, (g) => {
    // wall body, with window holes so the far layer shows through
    g.save(); g.beginPath(); g.rect(x0 - BAY, ceilY - 400, BAY * (units + 2), GY - ceilY + 410);
    for (let k = 0; k < units; k++) if (unitKind(k) === 'window') { const wx = x0 + k * BAY + 330; g.rect(wx + 280, GY - V(700, 900), -280, V(640, 840)); }
    g.fillStyle = linGrad(g, 0, ceilY, 0, GY, [shade(wall, -0.25), wall, shade(wall, -0.12)]); g.fill('evenodd'); g.restore();
    // wainscot band + skirting
    g.fillStyle = shade(wall, -0.3); g.fillRect(x0 - BAY, GY - 120, BAY * (units + 2), 120);
    g.fillStyle = shade(wall, -0.55); g.fillRect(x0 - BAY, GY - 18, BAY * (units + 2), 18);
    // ceiling strip + lights
    g.fillStyle = shade(M.dark, -0.2); g.fillRect(x0 - BAY, ceilY - 400, BAY * (units + 2), 400);
    g.fillStyle = shade(wall, -0.45); g.fillRect(x0 - BAY, ceilY - 6, BAY * (units + 2), 30);
    for (let k = 0; k < units; k++) {
      const ux = x0 + k * BAY, kind = unitKind(k);
      // ceiling lamp
      rr(g, ux + 120, ceilY + 24, 200, 14, 6); g.fillStyle = '#fff6e2'; g.fill(); glow(g, ux + 220, ceilY + 40, 260, warm, 0.28);
      // locker bank (5 tall lockers, two tones, vents, handles, a few stickers)
      const lw = 58, lh = V(380, 470), ly = GY - 18 - lh;
      for (let i = 0; i < 5; i++) {
        const lx = ux + 10 + i * lw; g.fillStyle = (i + k) % 2 ? locker : locker2; g.fillRect(lx, ly, lw - 4, lh);
        g.fillStyle = shade(locker, -0.35); for (let v = 0; v < 4; v++) g.fillRect(lx + 12, ly + 20 + v * 9, lw - 28, 3);
        g.fillStyle = shade(locker, 0.25); g.fillRect(lx + lw - 16, ly + lh * 0.48, 5, 26);
        g.fillStyle = alpha('#ffffff', 0.05); g.fillRect(lx, ly, 4, lh);
        if ((i * 3 + k) % 7 === 0) { g.fillStyle = alpha(warm, 0.8); g.fillRect(lx + 14, ly + lh * 0.25, 22, 16); }
        if ((i * 5 + k) % 9 === 2) { circle(g, lx + 26, ly + lh * 0.7, 9, alpha('#ff8fb0', 0.8)); }
      }
      g.fillStyle = shade(locker, -0.5); g.fillRect(ux + 6, ly - 10, lw * 5 + 2, 10);
      // notice board above lockers on some units
      if (k % 2 === 0) { const nx = ux + 40, ny = ly - V(170, 210); g.fillStyle = shade('#8a5a3a', -0.35); g.fillRect(nx, ny, 210, 130); g.fillStyle = shade('#c9925a', -0.25); g.fillRect(nx + 8, ny + 8, 194, 114);
        const r = rng(k + 3); for (let p = 0; p < 6; p++) { g.fillStyle = ['#f2e6c8', '#ffd2a0', '#cfe6ff', '#ffc2d6'][p % 4]; g.save(); g.translate(nx + 30 + (p % 3) * 62, ny + 36 + Math.floor(p / 3) * 52); g.rotate((r() - 0.5) * 0.2); g.fillRect(-22, -18, 44, 38); g.restore(); circle(g, nx + 30 + (p % 3) * 62, ny + 20 + Math.floor(p / 3) * 52, 3, '#c0392b'); } }
      else { // school banner / clock
        FX.clock(g, ux + 150, ly - V(110, 150), 34, 14.5 * 3600 + t * 60, { face: '#efe6d6' });
      }
      // window / trophy case / door bay
      const wx = ux + 330;
      if (kind === 'window') {
        const wy = GY - V(700, 900), wh = V(640, 840);
        g.strokeStyle = shade(wall, -0.5); g.lineWidth = 14; g.strokeRect(wx - 7, wy - 7, 294, wh + 14);   // frame
        FX.windowFrame(g, { x: wx, y: wy, w: 280, h: wh, cols: 2, rows: 3, frame: shade(wall, -0.55), bar: 9 }, (g) => { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = alpha(sunCol, 0.08); g.fillRect(wx, wy, 280, wh); g.restore(); });
        g.fillStyle = shade(wall, -0.4); g.fillRect(wx - 16, wy + wh, 312, 14);        // sill
        glow(g, wx + 140, wy + wh * 0.45, 520, sunCol, 0.16);
        FX.godRays(g, wx + 140, wy + 40, { angle: Math.PI * 0.62, spread: 0.35, len: V(1100, 1500), color: sunCol, a: 0.06, t, count: 5 });
      } else if (kind === 'trophy') {
        const ty = GY - V(560, 700), th = V(420, 520);
        g.fillStyle = shade(M.dark, -0.1); g.fillRect(wx, ty, 280, th);
        g.fillStyle = linGrad(g, 0, ty, 0, ty + th, [alpha(warm, 0.35), alpha(warm, 0.12)]); g.fillRect(wx + 10, ty + 10, 260, th - 20);
        for (let s = 1; s <= 3; s++) { g.fillStyle = shade(M.wall, -0.4); g.fillRect(wx + 10, ty + s * th / 3.3, 260, 6); }
        for (let s = 0; s < 3; s++) for (let c = 0; c < 3; c++) { const cx = wx + 55 + c * 85, cy = ty + (s + 1) * th / 3.3; poly(g, [[cx - 14, cy], [cx + 14, cy], [cx + 8, cy - 14], [cx - 8, cy - 14]], '#c9a24a'); g.fillStyle = '#e8c46a'; g.beginPath(); g.moveTo(cx - 18, cy - 50); g.quadraticCurveTo(cx, cy - 10, cx + 18, cy - 50); g.closePath(); g.fill(); seg(g, [[cx, cy - 14], [cx, cy - 26]], 4, '#c9a24a'); }
        glow(g, wx + 140, ty + th / 2, 260, warm, 0.25);
        g.fillStyle = alpha('#ffffff', 0.08); g.beginPath(); g.moveTo(wx + 30, ty + 10); g.lineTo(wx + 90, ty + 10); g.lineTo(wx + 40, ty + th - 10); g.lineTo(wx + 10, ty + th - 10); g.fill();
      } else {
        FX.door(g, { x: wx + 60, y: GY - 18, w: 170, h: V(400, 480), color: shade(M.wall, -0.2), open: 0.08, light: warm });
        rr(g, wx + 100, GY - V(370, 440), 90, 110, 6); g.fillStyle = alpha(warm, 0.55); g.fill();
        rr(g, wx + 85, GY - V(450, 530), 120, 34, 6); g.fillStyle = shade(M.dark, -0.2); g.fill();
        text(g, ['ROOM 204', 'ROOM 206', 'ENGLISH'][k % 3], wx + 145, GY - V(433, 513), { size: 18, color: alpha(warm, 0.9), font: FONTS.ui, weight: 900, spacing: 2 });
      }
      // pillar
      g.fillStyle = linGrad(g, ux + 620, 0, ux + 760, 0, [shade(wall, -0.35), shade(wall, -0.1), shade(wall, -0.4)]); g.fillRect(ux + 640, ceilY, 100, GY - ceilY);
    }
  });

  // 3) floor: polished, with window reflections + light pools
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(M.floor, 0.05), shade(M.floor, -0.15), shade(M.dark, -0.3)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2);
    // tile seams receding
    g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1.5; for (let y = GY + 14, k = 0; y < GY + 600; y += 14 + k * 7, k++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); }
    for (let x = -E.W; x < E.W * 2; x += 140) { g.beginPath(); g.moveTo(x, GY); g.lineTo(CX + (x - CX) * 2.6, GY + 600); g.stroke(); }
    const xw = (k) => x0 * (0.62 / 0.9) + (k * BAY + 330) * (0.62 / 0.9);
    for (let k = 0; k < units; k++) if (unitKind(k) === 'window') {
      const wx = x0 + k * BAY + 330 + 140 + (CX - (x0 + k * BAY + 470)) * 0.0;
      g.save(); g.globalCompositeOperation = 'lighter';
      g.fillStyle = linGrad(g, 0, GY, 0, GY + 260, [alpha(sunCol, 0.22), alpha(sunCol, 0)]); g.beginPath(); g.moveTo(wx - 140, GY); g.lineTo(wx + 140, GY); g.lineTo(wx + 260, GY + 260); g.lineTo(wx - 40, GY + 260); g.fill();
      g.restore(); FX.pool(g, wx + 80, GY + 120, 300, 60, sunCol, 0.16);
    } void xw;
  });
  FX.dust(g, t, { count: 46, color: '#ffe6c4', a: 0.42, seed: 21 });
  return { GY, CX, M };
}

// background students (plain ink, no colour), standing/chatting/walking at a given depth
export function extras(g, t, cam, depth, list, M, drawFigure, POSES, breathe, walkPose) {
  layer(g, cam, depth, (g) => {
    for (const p of list) {
      const walk = p.walk ? walkPose((t + p.ph) * Math.PI * 2 * 0.9) : null;
      const x = p.x + (p.walk ? p.walk * t * 160 * p.s : 0);
      drawFigure(g, { x, y: p.y, s: p.s, facing: p.f, outfit: p.outfit || { top: 'none', head: p.head || 'none' }, pose: walk || breathe(POSES[p.pose || 'stand'], t, 1, p.ph * 3), expr: p.expr || 'neutral', dim: true, rim: { color: M.rim, dir: [-0.6, -0.6], w: 3 }, look: p.look });
    }
  });
}
