// ACT 1 · the roof (cold open) + the rules (s001–s032)
import { E, ease, prog, clamp, lerp, seg, circle, rr, poly, glow, alpha, text, FONTS, rng, veil } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { st, fc, ins, card, phone, POSES, ink, box, chunky, stamp, YEL, INK } from '../lib/q.js';
import { cm, blueprint, BP, pill, rewind } from '../lib/w.js';
import { marker, chunkyText, money$, msgHeader, msgScreen, bubble, typing, finePrint, rulesList, ruleCard, bill, saveIcon, coin, bigHeart, GOLD, RED, GREEN } from '../lib/gta.js';
import { tagTop } from '../lib/gta.js';

const R7 = {}; // roof, default edge
const PH = { set: 'roof', setOpt: {} };

// s001 — Day seven. Eleven o'clock at night.
st('s001', 'roof', { marker: true }, [{ c: 'MAX', x: 380, f: 1, pose: 'stand', e: 'neutral', look: [1, 0], s: 1.5 }],
  { cam: cm(0.85, 0.95, 120, 200), over: (g, t) => { stamp(g, t, 'DAY 7', { at: 0.35, size: 170, color: YEL, y: E.H * 0.3, sub: '11:00 PM' }); } });
// s002 — standing on the roof of a parking garage
st('s002', 'roof', { marker: true }, [{ c: 'MAX', x: 300, f: 1, pose: 'relaxed', e: 'neutral', look: [1, 0.3] }], { cam: cm(1.25, 1.32, 250, 280) });
// s003 — a small map in the corner of your eye
st('s003', 'roof', { marker: true }, [{ c: 'MAX', x: 250, f: -1, pose: 'stand', e: 'surprised', look: [[0, [1, 0]], [0.5, [-1, 0.7]]] }], { cam: cm(1.4, 1.48, 200, 220) });
// s004 — a yellow marker blinking on the next roof
st('s004', 'roof', { edgeX: -300 }, [{ c: 'MAX', x: -380, f: 1, pose: 'stand', e: 'awe', look: [1, 0], s: 1.7 }], { cam: cm(0.95, 1.02, 120, 160) });
// s005 — Above it, a number.
ins('s005', 'roof', { edgeX: -300 }, (g, t) => { marker(g, 0, 330, t, 1.25); const k = ease.outBack(prog(t, 0.2, 0.6)); if (k > 0) { g.save(); g.translate(0, -420); g.rotate((1 - k) * 3); g.scale(k, k); ink(g, () => rr(g, -170, -60, 340, 120, 30), GOLD, 7); text(g, '$ ?', 0, 4, { size: 70, color: INK, font: FONTS.title }); g.restore(); } }, { veilA: 0.25, blur: 10 });
// s006 — Ten thousand dollars.
ins('s006', 'roof', { edgeX: -300 }, (g, t) => { marker(g, 0, 380, t, 1.1, 0.8); const k = ease.outBack(prog(t, 0.05, 0.4)); g.save(); g.translate(0, -300); g.scale(k, k); chunkyText(g, '$10,000', 0, 0, 220, GOLD, { glow: '#ffb020' }); g.restore(); for (let i = 0; i < 10; i++) { const ph = (t * 0.7 + i / 10) % 1; coin(g, -600 + i * 130, -500 + ph * 900, 0.8, t * 4 + i); } }, { veilA: 0.3 });
// s007 — Your health bar is full.
fc('s007', 'roof', 'MAX', 'smile', { x: 260, look: [-0.9, 0.7], over: (g, t) => { glow(g, 240, E.H - 140, 420, GREEN, 0.25 + 0.1 * Math.sin(t * 6)); FX.sparkle(g, 340, E.H - 70, 26, '#cfffd0', 0.8 * (Math.sin(t * 5) * 0.5 + 0.5)); } });
// s008 — Your bank balance is not.
fc('s008', 'roof', 'MAX', [[0, 'neutral'], [0.6, 'worried']], { x: -220, look: [0.9, -0.8], over: (g, t) => { glow(g, E.W - 260, 110, 380, RED, 0.25 + 0.15 * Math.sin(t * 7)); } });
// s009 — minus two thousand, three hundred and forty dollars
ins('s009', 'roof', { marker: true }, (g, t) => { const s = Math.sin(t * 40) * 6 * clamp(1 - t / 1.2); g.save(); g.translate(s, 0); const k = ease.outBack(prog(t, 0.05, 0.4)); g.scale(k, k); chunkyText(g, '-$2,340', 0, -30, 250, RED, { glow: '#ff2a2a' }); g.restore(); text(g, 'BANK BALANCE', 0, 150, { size: 56, color: '#ffd0d0', font: FONTS.title, alpha: prog(t, 0.6, 1) }); }, { veil: '#2a0808', veilA: 0.5 });
// s010 — The gap between the two roofs is four meters.
blueprint('s010', 'THE GAP', (g, t) => {
  const p = ease.out(prog(t, 0.2, 0.9)); g.strokeStyle = BP.line; g.lineWidth = 6;
  g.strokeRect(-760, -60, 520, 460); g.strokeRect(240, 20, 560, 380); g.setLineDash([14, 10]); g.beginPath(); g.moveTo(-240, -40); g.lineTo(-240 + 480 * p, -40); g.stroke(); g.setLineDash([]);
  seg(g, [[-240, -80], [-240, 0]], 4, BP.gold); seg(g, [[240, -80], [240, 0]], 4, BP.gold); if (p > 0.95) seg(g, [[-230, -40], [230, -40]], 6, BP.gold);
  text(g, '4 METRES', 0, -130, { size: 86, color: BP.gold, font: FONTS.title, alpha: prog(t, 0.8, 1.1) });
  text(g, 'ROOF', -500, 160, { size: 40, color: BP.line, font: FONTS.ui, weight: 900 }); text(g, 'NEXT ROOF', 520, 200, { size: 40, color: BP.line, font: FONTS.ui, weight: 900 });
  text(g, '10 FLOORS DOWN', 0, 330, { size: 38, color: BP.red, font: FONTS.ui, weight: 900, alpha: prog(t, 1.3, 1.7) }); seg(g, [[0, 0], [0, 290]], 4, alpha(BP.red, prog(t, 1.3, 1.7)));
});
// s011 — Behind you, the stairwell door opens.
st('s011', 'roof', { marker: true, doorOpen: (t) => ease.out(prog(t, 0.3, 1.0)) }, [{ c: 'MAX', x: 330, f: 1, pose: 'stand', e: [[0, 'neutral'], [0.8, 'surprised']], look: [[0, [1, 0]], [0.8, [-1, 0]]] }],
  { cam: cm(0.95, 1.0, -100, -60), s: 1.9 });
// s012 — It is Leo.
st('s012', 'roof', { doorX: -200, doorOpen: 1 }, [{ c: 'LEO', x: -200, f: 1, pose: 'stand', e: 'worried', look: [1, 0], bounce: true }], { cam: cm(1.35, 1.4, -160, -150), over: tagTop('LEO', 'best friend', '#ff6a5a') });
// s013 — He is holding your phone.
ins('s013', 'roof', { doorX: -200, doorOpen: 1 }, (g, t) => {
  ink(g, () => { g.beginPath(); g.ellipse(-40, 300, 190, 230, 0.15, 0, 7); }, '#101018', 8);
  g.save(); g.rotate(-0.08); ink(g, () => rr(g, -150, -300, 300, 560, 40), '#16161e', 8); rr(g, -132, -282, 264, 524, 28); g.fillStyle = '#0e0e16'; g.fill();
  g.save(); g.translate(-132, -250); g.scale(0.42, 0.42); rulesList(g, 628, 160, t, {}); g.restore(); g.restore();
  glow(g, 0, -40, 500, '#8ab0ff', 0.25);
  ink(g, () => { g.beginPath(); g.ellipse(150, 40, 60, 110, -0.4, 0, 7); }, '#101018', 8);
}, { veilA: 0.35, z: 0.9 });
// s014 — He says, Max, you didn't read rule five.
st('s014', 'roof', { doorX: -900, doorOpen: 1, marker: true }, [{ c: 'LEO', x: -260, f: 1, pose: 'holdFront', e: 'flat', look: [1, 0], prop: 'phone' }, { c: 'MAX', x: 420, f: -1, pose: 'stand', e: 'confused', look: [-1, 0] }], { cam: cm(1.2, 1.26, 40, 60) });
// s015 — Seven days earlier
st('s015', 'roof', { marker: true }, [{ c: 'MAX', x: 330, f: 1, pose: 'stand', e: 'neutral', s: 1.6 }], { cam: { z: [1.0, 0.8], x: [0, -300], y: [-30, -10], r: 0 },
  over: (g, t, info) => { rewind(g, t, 1); const w = prog(t, 1.4, 2.6); if (w > 0) veil(g, '#fff4dc', w); stamp(g, t, 'SEVEN DAYS EARLIER', { at: 0.6, size: 110, color: '#fff', y: E.H * 0.45 }); } });

// ---- MONDAY: the screen boots ----
// s016 — Your name is Max.
st('s016', 'bedroom', {}, [{ c: 'MAX', x: -260, y: -40, f: 1, pose: 'sitBack', e: 'sleepy', look: [1, 0] }], { cam: cm(1.25, 1.3, -180, -160), over: tagTop('MAX', 'that is you', YEL) });
// s017 — the world has a screen on it
fc('s017', 'bedroom', 'MAX', [[0, 'sleepy'], [1.0, 'surprised']], { x: 180, look: [0, 0],
  over: (g, t) => { const a = clamp(prog(t, 0.9, 1.3)) * (1 - prog(t, 3.2, 3.8) * 0.6); if (a <= 0) return; g.save(); g.globalAlpha = a * 0.5; g.fillStyle = '#000'; for (let y = (t * 60) % 8; y < E.H; y += 8) g.fillRect(0, y, E.W, 3); g.restore();
    g.save(); g.globalAlpha = a; g.strokeStyle = alpha('#8affc0', 0.9); g.lineWidth = 6; const m = 50; [[m, m, 1, 1], [E.W - m, m, -1, 1], [m, E.H - m, 1, -1], [E.W - m, E.H - m, -1, -1]].forEach(([x, y, sx, sy]) => { g.beginPath(); g.moveTo(x, y + 90 * sy); g.lineTo(x, y); g.lineTo(x + 90 * sx, y); g.stroke(); }); g.restore();
    const dots = '.'.repeat(1 + Math.floor(t * 3) % 3); text(g, 'LOADING' + dots, E.W / 2 - 520, E.H - 110, { size: 44, color: '#8affc0', font: FONTS.ui, weight: 900, align: 'left', alpha: a }); } });
// s018 — map in the corner of your eye
st('s018', 'bedroom', {}, [{ c: 'MAX', x: -260, y: -40, f: 1, pose: 'sitBack', e: 'confused', look: [-1, 0.6] }], { cam: cm(1.4, 1.45, -200, -190) });
// s019 — green bar under it
st('s019', 'bedroom', {}, [{ c: 'MAX', x: -260, y: -40, f: 1, pose: 'sitBack', e: 'surprised', look: [-1, 0.8] }], { cam: cm(1.45, 1.5, -200, -190), fx: [['question', 'MAX', { at: 0.3 }]] });
// s020 — a number that says zero dollars
fc('s020', 'bedroom', 'MAX', [[0, 'confused'], [1.2, 'thinking']], { x: -240, look: [0.9, -0.8] });
// s021 — Your phone buzzes.
ins('s021', 'bedroom', {}, (g, t) => {
  g.fillStyle = '#6a4a3a'; g.fillRect(-900, 120, 1800, 600); g.fillStyle = '#7a5a48'; g.fillRect(-900, 120, 1800, 24);
  const bz = Math.sin(t * 70) * 10 * (Math.floor(t * 2.5) % 2 === 0 ? 1 : 0.2), sl = t * 18;
  g.save(); g.translate(bz + sl, 60); g.rotate(-0.35 + bz * 0.002); ink(g, () => rr(g, -90, -170, 180, 340, 28), '#16161e', 7); rr(g, -76, -156, 152, 312, 18); g.fillStyle = '#2a2a3a'; g.fill(); text(g, '1 NEW', 0, -40, { size: 30, color: '#fff', font: FONTS.ui, weight: 900 }); circle(g, 0, 30, 26, YEL); g.restore();
  for (let k = 0; k < 3; k++) { const ph = (t * 2 + k / 3) % 1; g.strokeStyle = alpha('#fff', 1 - ph); g.lineWidth = 5; g.beginPath(); g.arc(sl, 60, 210 + ph * 120, -0.6, 0.6); g.stroke(); g.beginPath(); g.arc(sl, 60, 210 + ph * 120, Math.PI - 0.6, Math.PI + 0.6); g.stroke(); }
}, { veilA: 0.3 });
// s022–s024 — the message
phone('s022', (g, t, info, k, { w, h }) => { msgScreen(g, w, h); msgHeader(g, w); typing(g, 40, 260, t); }, { ...PH, set: 'bedroom', buzz: true });
phone('s023', (g, t, info, k, { w, h }) => { msgScreen(g, w, h); msgHeader(g, w); bubble(g, 40, 240, 360, ['WELCOME.'], prog(t, 0.05, 0.3), { size: 54 }); }, { set: 'bedroom' });
phone('s024', (g, t, info, k, { w, h }) => { msgScreen(g, w, h); msgHeader(g, w); let y = bubble(g, 40, 240, 360, ['WELCOME.'], 1, { size: 54 }); bubble(g, 40, y, 560, ['FOR 7 DAYS,', 'YOU LIVE BY', 'GAME RULES.'], prog(t, 0.15, 0.45), { size: 52, bg: '#3a3010', color: GOLD }); }, { set: 'bedroom' });
// s025 — Rule one
card('s025', (g, t) => ruleCard(g, t, '1', 'HURT? REST. HEALTH COMES BACK.', null, (g, t) => {
  const hp = t < 1.2 ? 1 - prog(t, 0.5, 0.8) * 0.6 : 0.4 + 0.6 * ease.out(prog(t, 1.6, 3.2));
  g.save(); g.translate(-300, 120); g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; circle(g, 0, -190, 50, INK); seg(g, [[0, -140], [0, -10]], 14, YEL); seg(g, [[0, -10], [-60, 90]], 12, INK); seg(g, [[0, -10], [60, 90]], 12, INK); g.restore();
  if (t > 0.5 && t < 1.4) text(g, 'OUCH', -160, -160, { size: 60, color: RED, font: FONTS.title, alpha: 1 - prog(t, 1.1, 1.4) });
  g.save(); g.translate(250, 20); rr(g, -260, -40, 520, 80, 20); g.fillStyle = INK; g.fill(); rr(g, -248, -28, 496 * hp, 56, 14); g.fillStyle = hp < 0.5 ? '#e0a030' : GREEN; g.fill(); text(g, Math.round(hp * 100) + '%', 0, 110, { size: 64, color: INK, font: FONTS.title }); g.restore();
  if (t > 1.6) text(g, 'REST 1 MIN', 250, -160, { size: 48, color: '#2a7a4a', font: FONTS.title, alpha: prog(t, 1.6, 1.9) });
}), { bg: ['#103018', '#1a4a28', '#246034'], glow: '#6ad36a' });
// s026 — Rule two: hospital, and the bill is real
card('s026', (g, t) => ruleCard(g, t, '2', 'HEALTH 0 = HOSPITAL.', 'THE HOSPITAL BILL IS REAL.', (g, t) => {
  g.save(); g.translate(-330, 60); ink(g, () => rr(g, -220, -20, 440, 90, 20), '#e8eef8', 6); ink(g, () => rr(g, -220, -110, 110, 100, 20), '#fff', 6); seg(g, [[-200, 70], [-200, 160]], 10, INK); seg(g, [[200, 70], [200, 160]], 10, INK); g.fillStyle = '#e03a3a'; g.fillRect(-20, -150, 40, 110); g.fillRect(-75, -115, 150, 40); g.restore();
  g.save(); g.translate(330, 20); g.scale(0.42, 0.42); bill(g, t, { at: [0.6, 0.9, 1.2], total: 1.6, stampAt: 3.0 }); g.restore();
}), { bg: ['#301010', '#4a1a1a', '#602424'], glow: '#ff6a5a' });
// s027 — Rule three: markers pay
card('s027', (g, t) => ruleCard(g, t, '3', 'MARKERS APPEAR. FINISH = MONEY.', null, (g, t) => {
  marker(g, -300, 220, t, 0.75); const tk = ease.outBack(prog(t, 1.4, 1.8)); if (tk > 0) { g.save(); g.translate(-300, -60); g.scale(tk, tk); circle(g, 0, 0, 60, GREEN); seg(g, [[-26, 0], [-6, 22], [30, -22]], 14, '#fff'); g.restore(); }
  for (let i = 0; i < 6; i++) { const p = prog(t, 2.0 + i * 0.15, 2.6 + i * 0.15); if (p > 0) coin(g, 200 + (i % 3) * 110, -200 + p * 300 + Math.floor(i / 3) * -40, 1, t * 5 + i); }
  chunkyText(g, '+$', 300, -220, 90, GOLD, { alpha: prog(t, 2.0, 2.3) });
}), { bg: ['#2a2208', '#3a300a', '#5a4810'], glow: '#ffd23a' });
// s028 — Rule four: save when you sleep
card('s028', (g, t) => ruleCard(g, t, '4', 'YOU CAN ONLY SAVE WHEN YOU SLEEP.', null, (g, t) => {
  g.save(); g.translate(-280, 120); ink(g, () => rr(g, -240, -60, 480, 110, 20), '#6a6ad0', 6); ink(g, () => rr(g, -240, -110, 130, 70, 20), '#fff', 6); seg(g, [[-220, 50], [-220, 120]], 10, INK); seg(g, [[220, 50], [220, 120]], 10, INK); for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; text(g, 'z', -100 + ph * 80, -150 - ph * 120, { size: 40 + ph * 30, color: '#5a5ab0', alpha: Math.sin(ph * Math.PI), font: FONTS.title }); } g.restore();
  const s = 1 + 0.06 * Math.sin(t * 4); saveIcon(g, 300, 0, 1.3 * s); text(g, 'SAVED', 300, 170, { size: 48, color: '#2a4a9a', font: FONTS.title, alpha: prog(t, 1.2, 1.6) });
}), { bg: ['#101030', '#1a1a4a', '#242460'], glow: '#6a8aff' });
// s029 — There is a fifth line. Long and grey.
phone('s029', (g, t, info, k, { w, h }) => { msgScreen(g, w, h); msgHeader(g, w, 'RULES', '7 days'); const fy = rulesList(g, w, 300, t, { hi: true }); const p = 0.5 + 0.5 * Math.sin(t * 5); g.save(); g.strokeStyle = alpha(GOLD, 0.4 * p * prog(t, 0.4, 0.8)); g.lineWidth = 5; rr(g, 30, fy - 30, w - 60, 130, 20); g.stroke(); g.restore(); }, { set: 'bedroom', z: 0.9 });
// s030 — You scroll past it.
phone('s030', (g, t, info, k, { w, h }) => { msgScreen(g, w, h); const off = -ease.in(prog(t, 0.2, 0.9)) * 1600; g.save(); g.translate(0, off); rulesList(g, w, 300, t); for (let i = 0; i < 8; i++) finePrint(g, 135, 900 + i * 110, w - 180, 4, 1); g.restore(); msgHeader(g, w, 'RULES', '7 days'); if (t > 0.3 && t < 1.1) { g.save(); g.globalAlpha = 0.5; for (let i = 0; i < 12; i++) seg(g, [[60 + i * 50, 400], [60 + i * 50, 900]], 3, '#fff'); g.restore(); } }, { set: 'bedroom' });
// s031 — Nobody reads the terms.
card('s031', (g, t) => { const cx = E.W / 2; g.save(); g.translate(cx, 0); const off = (t * 900) % 60; ink(g, () => rr(g, -420, -40, 840, E.H + 80, 0), '#fbf8f0', 7); for (let y = -60 + off; y < E.H + 60; y += 30) finePrint(g, -360, y, 720, 1, 1, '#b0aaa0'); text(g, 'TERMS & CONDITIONS', 0, 90, { size: 52, color: INK, font: FONTS.title }); ink(g, () => rr(g, -460, E.H - 90, 920, 120, 50), '#e0d8c8', 7); g.restore(); stamp(g, t, 'READ BY: 0', { at: 0.3, size: 90, color: RED, y: E.H * 0.5, rot: -0.12 }); }, { bg: ['#1a1a24', '#24243a', '#2a2a44'] });
// s032 — Remember that.
phone('s032', (g, t, info, k, { w, h }) => { msgScreen(g, w, h); msgHeader(g, w, 'RULES', '7 days'); const fy = rulesList(g, w, 300, 0, { hi: true }); const p = ease.out(prog(t, 0.05, 0.5)); g.save(); g.strokeStyle = '#ff3a3a'; g.lineWidth = 10; g.beginPath(); g.ellipse(w / 2 + 30, fy + 30, 300, 90, -0.04, -0.4, -0.4 + p * 6.5); g.stroke(); g.restore(); }, { set: 'bedroom', z: 0.9,
  over: (g, t) => { veil(g, '#7fb8ff', 0.12 * prog(t, 0.4, 0.6)); stamp(g, t, 'RULE 5', { at: 0.5, size: 130, color: RED, x: E.W * 0.8, y: E.H * 0.4, rot: 0.1, sub: 'REMEMBER THAT' }); } });
