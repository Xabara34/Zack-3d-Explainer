// lib/wanted.js — the wanted-level star meter that floats above Max's head.
import { E, ease, prog, clamp, lerp, glow, alpha, text, FONTS } from '/engine/core.js';
export function starPath(g, x, y, R, rot = 0, inner = 0.45) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, r = i % 2 ? R * inner : R; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); }
export function star(g, x, y, R, fill = '#ffd23a', o = {}) {
  g.save(); if (o.glow !== false) glow(g, x, y, R * 3, fill, 0.35 * (o.a ?? 1)); g.globalAlpha *= o.a ?? 1;
  starPath(g, x, y, R, o.rot || 0); g.lineJoin = 'round'; g.lineWidth = Math.max(3, R * 0.16); g.strokeStyle = '#0a0a10'; g.stroke(); g.fillStyle = fill; g.fill();
  starPath(g, x - R * 0.08, y - R * 0.1, R * 0.55, o.rot || 0); g.fillStyle = alpha('#fff', 0.35); g.fill(); g.restore();
}
export const starColor = (n, t) => n >= 4 ? ((Math.floor(t * 4) % 2) ? '#ff3a3a' : '#ffd23a') : n === 3 ? '#ff9a2a' : '#ffd23a';
// n stars (0-5) in a row centred at x,y. o: { slots (show empty outlines), popT (seconds since last star appeared), flash, gone:[[i, tGone]], R }
export function wanted(g, x, y, R, n, t, o = {}) {
  if (o.popT != null && o.popT < 0) o = { ...o, popT: null };
  const sp = R * 2.35, total = o.slots ? 5 : Math.ceil(n), x0 = x - (total - 1) * sp / 2, bob = Math.sin(t * 2.2) * R * 0.12;
  for (let i = 0; i < total; i++) {
    const sx = x0 + i * sp, sy = y + bob + Math.sin(t * 2.2 + i * 0.7) * R * 0.05; const on = i < n;
    if (!on) { if (o.slots) { g.save(); starPath(g, sx, sy, R * 0.9); g.lineWidth = Math.max(3, R * 0.14); g.strokeStyle = alpha('#ffe9a8', 0.85); g.setLineDash([R * 0.25, R * 0.18]); g.stroke(); g.restore(); } continue; }
    const fresh = i === Math.ceil(n) - 1 && o.popT != null ? ease.outBack(prog(o.popT, 0, 0.35)) : 1; if (fresh <= 0) continue;
    const flashA = o.flash ? 0.65 + 0.35 * Math.sin(t * 14) : 1, part = clamp(n - i);
    star(g, sx, sy, R * fresh * (0.6 + 0.4 * part), starColor(Math.ceil(n), t + (o.seed || 0)), { a: flashA * part, rot: (1 - fresh) * 1.5 });
    if (o.popT != null && i === Math.ceil(n) - 1 && o.popT < 0.6) { g.save(); g.strokeStyle = alpha('#fff3b0', 1 - o.popT / 0.6); g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, R * (1 + o.popT * 5), 0, 7); g.stroke(); g.restore(); }
  }
}
