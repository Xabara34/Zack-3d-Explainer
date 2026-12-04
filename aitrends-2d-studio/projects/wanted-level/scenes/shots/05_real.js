// ACT 7 · IS ANY OF THIS REAL? + the end  (s132–s142)
import { E, V, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, shade, text, FONTS, rng, veil, linGrad } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { auto, st, fc, ins, card, tk, Q, POSES, ink, box, chunky, stamp, YEL, INK, toonFace, OUTFIT } from '../lib/q.js';
import { cm, W, blueprint, BP, bpPerson, tick, cross, pill, star, starPath, wanted, count } from '../lib/w.js';
import { FEST } from './01_open.js';

const F = (o = {}) => ({ ...FEST, barrierX: 330, barrierN: 3, bent: 1, posts: [-260, 40], ...o });
const chunk = (g, str, x, y, o) => { const k = ease.outBack(prog(o.t, o.at || 0, (o.at || 0) + 0.4)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); chunky(g, [[str, o.size, o.color]], 0, 0, {}); g.restore(); };
// the checklist (rows already shown in earlier shots stay on)
const ROWS = [['WANTED STARS', 'FICTION', BP.red], ['REAL POLICE METER', "DOESN'T EXIST", BP.red], ['PHYSICS', 'REAL', BP.green], ['STRESS & MEMORY', 'REAL · STILL TESTED', BP.gold]];
function checklist(g, t, info, show, keys) {
  ROWS.forEach(([a, b, c], i) => { if (i >= show) return; const y = -250 + i * 120, tt = keys[i] != null ? tk(keys[i], info) : -1, p = clamp((t - tt) / 0.3);
    text(g, a, -620, y, { size: 50, color: BP.cream, font: FONTS.title, align: 'left', alpha: keys[i] != null ? clamp((t - tt + 0.4) / 0.3) : 1 });
    if (p > 0) { const k = ease.outBack(p); g.save(); g.translate(330, y); g.rotate(-0.05); g.scale(k, k); g.strokeStyle = c; g.lineWidth = 6; g.font = '900 44px Nunito'; const w = g.measureText(b).width + 60; rr(g, -w / 2, -40, w, 80, 12); g.stroke(); text(g, b, 0, 2, { size: 44, color: c, font: FONTS.title }); g.restore(); } });
}

// s132 — Is any of this real?
card('s132', (g, t) => { chunk(g, 'IS ANY OF THIS', E.W / 2, E.H * 0.4, { size: 120, color: '#fff', t, at: 0 }); chunk(g, 'REAL?', E.W / 2, E.H * 0.6, { size: 170, color: YEL, t, at: 0.25 }); const R = rng(2); for (let i = 0; i < 6; i++) star(g, R() * E.W, R() * E.H, 20 + R() * 20, alpha('#ffd23a', 0.3)); }, { bg: ['#0a1428', '#14244a', '#1a3060'] });
// s133 — stars: fiction; police meter: doesn't exist
blueprint('s133', 'IS ANY OF THIS REAL?', (g, t, info) => checklist(g, t, info, 2, ['fiction.', 'meter.']));
// s134 — physics is real
blueprint('s134', 'IS ANY OF THIS REAL?', (g, t, info) => { checklist(g, t, info, 3, [null, null, 'real:']); const tr = tk('speed', info), tb = tk('braking', info);
  const x0 = -620, W1 = 1240 * 33 / 67, W2 = 1240 * 34 / 67; if (t > tr) { box(g, x0, 200, W1 * ease.out(prog(t, tr, tr + 1)), 60, alpha(BP.gold, 0.85), 16, 3); text(g, 'REACTION', x0 + 20, 232, { size: 30, color: INK, font: FONTS.title, align: 'left', alpha: clamp((t - tr - 0.5) / 0.3) }); }
  if (t > tb) { box(g, x0 + W1, 200, W2 * ease.out(prog(t, tb, tb + 1)), 60, alpha(BP.red, 0.85), 16, 3); text(g, '+ BRAKING', x0 + W1 + 20, 232, { size: 30, color: '#fff', font: FONTS.title, align: 'left', alpha: clamp((t - tb - 0.5) / 0.3) }); } });
// s135 — stress & memory: real, still being tested
blueprint('s135', 'IS ANY OF THIS REAL?', (g, t, info) => { checklist(g, t, info, 4, [null, null, null, 'Stress']); const tr = tk('researchers', info); if (t > tr) { g.save(); g.translate(330, 260); g.rotate(t * 2); g.strokeStyle = BP.gold; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 40, 0, 5); g.stroke(); g.restore(); text(g, 'RESEARCH ONGOING', 330, 340, { size: 32, color: BP.gold, font: FONTS.ui, weight: 900 }); } });
// s136 — a glowing number cannot prove guilt
auto('s136', { draw(g, t, info) { g.fillStyle = linGrad(g, 0, 0, 0, E.H, ['#2a1a10', '#4a2e18', '#2a1a10']); g.fillRect(0, 0, E.W, E.H); for (let k = 0; k < 6; k++) box(g, 120 + k * 300, 140, 40, 700, '#6a4a2a', 6, 4); box(g, 0, E.H * 0.72, E.W, E.H, '#5a3a20', 0, 5);
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, E.W * 0.38, E.H * 0.42, 380, '#ffd23a', 0.4); g.restore(); star(g, E.W * 0.38, E.H * 0.42, 150, '#ffd23a');
  const tg = tk('guilt.', info), sw = t > tg - 0.25 ? ease.outBack(prog(t, tg - 0.25, tg)) : 0; g.save(); g.translate(E.W * 0.7, E.H * 0.62); g.rotate(-0.9 + sw * 0.9); box(g, -20, -260, 40, 260, '#8a5a2a', 10, 5); box(g, -110, -320, 220, 100, '#6a3a1a', 20, 5); g.restore(); box(g, E.W * 0.6, E.H * 0.66, 260, 50, '#6a3a1a', 10, 5);
  if (t > tg) stamp(g, t, 'NOT PROOF', { at: tg, size: 140, color: '#ff5a5a', y: E.H * 0.2 }); } });
// s137 — a clip is not the whole event (zoom out)
auto('s137', { draw(g, t, info) { g.fillStyle = '#0c0c14'; g.fillRect(0, 0, E.W, E.H); const z = lerp(3.2, 1, ease.inOut(prog(t, 0.2, 2.0))); g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z);
  const cols = ['#3a4a6a', '#4a6a5a', '#6a4a5a', '#c84a4a', '#4a5a7a', '#5a7a5a']; const labs = ['FESTIVAL', 'VAN ROLLS', 'MAX SEES', 'THE CLIP', 'BRAKE', 'NOBODY HURT']; for (let k = 0; k < 6; k++) { const x = -720 + k * 245; box(g, x, -90, 220, 160, cols[k], 16, k === 3 ? 6 : 3); text(g, labs[k], x + 110, -8, { size: 26, color: '#fff', font: FONTS.title }); if (k === 3) wanted(g, x + 110, -50, 12, 5, t, { flash: true }); }
  g.restore(); const a = clamp((t - 1.6) / 0.4); text(g, 'THE WHOLE EVENT', E.W / 2, E.H * 0.78, { size: 70, color: '#ffd23a', font: FONTS.title, alpha: a }); text(g, 'THE CLIP', E.W / 2, E.H * 0.2, { size: 60, color: '#ff6a6a', font: FONTS.title, alpha: 1 - a }); } });
// s138 — what should a wanted level measure? (one gentle outline)
const outline = (g, x, y, R, t, a = 1) => { g.save(); g.globalAlpha *= a; g.setLineDash([12, 8]); g.lineDashOffset = -t * 20; g.strokeStyle = '#ffe6a0'; g.lineWidth = 5; starPath(g, x, y, R, 0); g.stroke(); g.restore(); };
fc('s138', 'plaza', 'MAX', 'neutral', { setOpt: F({ crowd: false }), x: 0, look: [0, -0.3], push: 0.05, over: (g, t) => outline(g, E.W / 2, E.H * 0.13, 60, t, clamp(t / 0.5)) });
// s139 — not how scary you look: what you do next
fc('s139', 'plaza', 'MAX', [[0, 'neutral'], ['next.', 'smile']], { setOpt: F({ crowd: false }), x: -300, look: [1, -0.2], over: (g, t, info) => { const tn = tk('next.', info), p = clamp((t - tn + 0.6) / 0.6); outline(g, E.W * 0.34, E.H * 0.13, 60, t, 1 - p);
  if (p > 0) { const k = ease.outBack(p); g.save(); g.translate(E.W * 0.7, E.H * 0.45); g.scale(k, k); circle(g, 0, 0, 120, '#5fd39a'); poly(g, [[-30, -60], [60, 0], [-30, 60]], '#fff'); g.restore(); text(g, 'WHAT YOU DO NEXT', E.W * 0.7, E.H * 0.7, { size: 56, color: '#fff', font: FONTS.title, stroke: 8, strokeColor: INK, alpha: p }); } } });
// s140 — end question + comment bubble
card('s140', (g, t) => { chunk(g, 'WHAT WOULD YOUR', E.W / 2, E.H * 0.24, { size: 80, color: '#fff', t, at: 0 }); chunk(g, 'WANTED LEVEL BE', E.W / 2, E.H * 0.38, { size: 80, color: YEL, t, at: 0.15 }); chunk(g, 'AFTER ONE BAD DECISION?', E.W / 2, E.H * 0.52, { size: 70, color: '#fff', t, at: 0.3 });
  wanted(g, E.W / 2, E.H * 0.67, 34, Math.floor(t * 2) % 6, t, { slots: true });
  const p = ease.outBack(prog(t, 3.8, 4.2)); if (p > 0) { g.save(); g.translate(E.W / 2, E.H * 0.84); g.scale(p, p); box(g, -360, -50, 720, 100, '#fff', 50, 5); poly(g, [[-260, 40], [-220, 40], [-280, 90]], '#fff'); text(g, '💬  TELL US IN THE COMMENTS', 0, 4, { size: 40, color: INK, font: FONTS.title }); g.restore(); } }, { bg: ['#0a1428', '#14244a', '#1a3060'] });
// s141 — like + subscribe, Max and Leo waving
st('s141', 'plaza', F({ crowd: false }), [{ c: 'MAX', x: -260, f: 1, pose: 'wave', e: 'joy', look: [1, 0] }, { c: 'LEO', x: 260, f: -1, pose: 'wave', e: 'laugh', look: [-1, 0] }], { cam: cm(1.05, 1.1, 0, 0),
  over: (g, t, info) => { const tl = tk('like,', info), ts = tk('subscribe', info); [['👍 LIKE', tl, E.W * 0.32, '#3a8ae0'], ['🔔 SUBSCRIBE', ts, E.W * 0.66, '#e0443a']].forEach(([s, tt, x, c]) => { const k = ease.outBack(clamp((t - tt + 0.1) / 0.35)); if (k <= 0) return; g.save(); g.translate(x, E.H * 0.82); g.scale(k, k); g.font = '900 56px Nunito'; const w = g.measureText(s).width + 90; box(g, -w / 2, -50, w, 100, c, 50, 6); text(g, s, 0, 4, { size: 56, color: '#fff', font: FONTS.title }); g.restore(); }); } });
// s142 — five stars float up and fade: LOOK PAST THE STARS
card('s142', (g, t, info) => { for (let i = 0; i < 5; i++) { const ph = clamp((t - i * 0.25) / 4); star(g, E.W * (0.3 + i * 0.1), E.H * 0.5 - ph * E.H * 0.6, 50, alpha('#ffd23a', 1 - ph)); }
  const tl = tk('look', info); if (t > tl - 0.2) { chunk(g, 'LOOK PAST', E.W / 2, E.H * 0.45, { size: 140, color: '#fff', t, at: tl - 0.2 }); chunk(g, 'THE STARS.', E.W / 2, E.H * 0.63, { size: 140, color: YEL, t, at: tl }); }
  const fo = clamp((t - 4.9) / 1.0); if (fo > 0) { g.fillStyle = alpha('#000', fo); g.fillRect(0, 0, E.W, E.H); } }, { bg: ['#0a1428', '#14244a', '#1a3060'] });
