// lib/toon.js — the yellow-hoodie toon rig: round black head with a rim of light, white lidded eyes, chunky
// outlined limbs, hoodie/tee/dress tops, black gloves, sneakers. Same pose data as engine/rig2d.js (POSES), so the
// director, walk cycles and pose blending all work unchanged.
//   drawToon(g, o)  o = { x, y, s, facing, pose, rot, outfit, expr, talk, blink, look:[x,y], rim:{dir,color,w}, dim, alpha, prop, only, atHip }
//   toonFace(g, cx, cy, r, o)   giant close-up head (same options as rig2d.bigFace)
//   toonHead(o) -> [x, y, r] head centre in world space;  toonHand(o, 'F'|'B') -> [x, y]
// outfit = { age: 'adult'|'teen'|'kid'|'toddler'|'baby', top: 'hoodie'|'tee'|'dress'|'suit'|'jacket'|'cardigan'|'onesie'|'pjs'|'gown'|'robe'|'polo'|'apron',
//            color, color2, legs, shoes, hair: 'long'|'pony'|'bun'|'short'|'spiky'|'curly'|'bob'|'buzz'|'swoop'|'tuft', hairColor, hat: 'cap'|'capBack'|'beanie'|'veil'|'hood',
//            hatColor, glasses, lashes, bow, blush, tie, gloves (false = bare hands) }
import { clamp, lerp, circle, alpha, shade, mix, rr } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';

export const INK = '#0a0a10', HEAD = '#101018', WHITE = '#fbf7ee', MOUTH = '#6a1420';
const O = 3.2;                      // outline width (pose units)
const AGE = {
  adult:   { s: 1.0,  hr: 33, leg: 1.0,  tor: 1.0,  w: 1.0 },
  teen:    { s: 0.86, hr: 36, leg: 0.95, tor: 0.95, w: 0.95 },
  kid:     { s: 0.66, hr: 41, leg: 0.8,  tor: 0.86, w: 0.95 },
  toddler: { s: 0.54, hr: 46, leg: 0.6,  tor: 0.74, w: 1.05 },
  baby:    { s: 0.5, hr: 50, leg: 0.46, tor: 0.62, w: 1.15 },
};
const ageOf = (of) => AGE[of?.age || 'adult'] || AGE.adult;

// ---- expressions ----
export const TEXPR = {
  neutral:   { eye: 'open', lid: 0.22, mouth: 'smallSmile' },
  smug:      { eye: 'open', lid: 0.5, mouth: 'smirk' },
  smirk:     { eye: 'open', lid: 0.45, mouth: 'smirk' },
  happy:     { eye: 'happy', mouth: 'grin' },
  joy:       { eye: 'happy', brows: 'raised', mouth: 'grin' },
  smile:     { eye: 'open', lid: 0.15, mouth: 'smile' },
  surprised: { eye: 'wide', brows: 'raised', mouth: 'o' },
  shocked:   { eye: 'wide', pupil: 0.55, brows: 'raised', mouth: 'oBig' },
  scared:    { eye: 'wide', pupil: 0.6, brows: 'worried', mouth: 'wavy' },
  worried:   { eye: 'open', lid: 0.12, brows: 'worried', mouth: 'wavy' },
  nervous:   { eye: 'open', lid: 0.1, brows: 'worried', mouth: 'flat', sweat: true },
  angry:     { eye: 'open', lid: 0.38, tilt: 1, brows: 'angry', mouth: 'flat' },
  grit:      { eye: 'open', lid: 0.42, tilt: 1, brows: 'angry', mouth: 'grit' },
  determined:{ eye: 'open', lid: 0.4, tilt: 0.6, mouth: 'smallFlat' },
  sad:       { eye: 'open', lid: 0.32, tilt: -1, brows: 'worried', mouth: 'frown' },
  cry:       { eye: 'closed', brows: 'worried', mouth: 'frownOpen', tears: true },
  tearful:   { eye: 'open', lid: 0.25, tilt: -0.8, brows: 'worried', mouth: 'frown', shine: true, tearDrop: true },
  sleepy:    { eye: 'closed', mouth: 'flat' },
  asleep:    { eye: 'closed', mouth: 'o' },
  thinking:  { eye: 'open', lid: 0.3, mouth: 'smallFlat', look: [0.6, -0.6] },
  confused:  { eye: 'open', lid: 0.15, brows: 'confused', mouth: 'wavy' },
  awe:       { eye: 'wide', mouth: 'o', shine: true },
  love:      { eye: 'open', lid: 0.05, mouth: 'smile', shine: true, blush: true, pupil: 1.35 },
  shy:       { eye: 'open', lid: 0.35, tilt: -0.5, mouth: 'smallSmile', blush: true, look: [0.3, 0.5] },
  laugh:     { eye: 'happy', mouth: 'laugh' },
  flat:      { eye: 'open', lid: 0.5, mouth: 'flat' },
  deadpan:   { eye: 'open', lid: 0.55, mouth: 'smallFlat' },
  gross:     { eye: 'open', lid: 0.45, tilt: 1, brows: 'angry', mouth: 'wavy' },
  baby:      { eye: 'open', lid: 0.0, pupil: 1.3, mouth: 'smallSmile', shine: true },
  babyCry:   { eye: 'closed', brows: 'worried', mouth: 'oBig', tears: true },
};

// ---- geometry: pose -> proportioned toon points ----
function geom(o) {
  const of = o.outfit || {}, A = ageOf(of), p0 = o.pose || POSES.stand;
  const HR = A.hr * (of.headScale || 1);
  const L = (pt) => [pt[0] * A.w, pt[1] * A.leg];
  const hip = L(p0.hip), rel = (pt) => [hip[0] + (pt[0] - p0.hip[0]) * A.tor * A.w, hip[1] + (pt[1] - p0.hip[1]) * A.tor];
  const p = { hip, kF: L(p0.kF), fF: L(p0.fF), kB: L(p0.kB), fB: L(p0.fB), sh: rel(p0.sh), eF: rel(p0.eF), hF: rel(p0.hF), eB: rel(p0.eB), hB: rel(p0.hB) };
  const hd = rel(p0.head), dx = hd[0] - p.sh[0], dy = hd[1] - p.sh[1], d = Math.hypot(dx, dy) || 1;
  p.head = [p.sh[0] + dx / d * HR * 0.86, p.sh[1] + dy / d * HR * 0.86];
  const s = (o.s ?? 1) * A.s, f = o.facing ?? 1;
  let ox = o.x, oy = o.y;
  if (o.atHip) { ox = o.atHip[0] - p.hip[0] * f * s; oy = o.atHip[1] - p.hip[1] * s; }
  return { p, HR, s, f, ox, oy, A };
}
const rotPt = (o, p, pt) => { if (!o.rot) return pt; const [hx, hy] = p.hip, c = Math.cos(o.rot), sn = Math.sin(o.rot); return [hx + (pt[0] - hx) * c - (pt[1] - hy) * sn, hy + (pt[0] - hx) * sn + (pt[1] - hy) * c]; };
export function toonHead(o) { const G = geom(o), [x, y] = rotPt(o, G.p, G.p.head); return [G.ox + x * G.f * G.s, G.oy + y * G.s, G.HR * G.s]; }
export function toonHand(o, w = 'F') { const G = geom(o), [x, y] = rotPt(o, G.p, G.p['h' + w]); return [G.ox + x * G.f * G.s, G.oy + y * G.s]; }
export function toonHip(o) { const G = geom(o), [x, y] = rotPt(o, G.p, G.p.hip); return [G.ox + x * G.f * G.s, G.oy + y * G.s]; }

// ---- paint helpers (pass: 'main' | 'sil') ----
function tube(g, pts, w, col, P, outline = true) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  const path = () => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); };
  if (P.sil) { path(); g.strokeStyle = P.rim; g.lineWidth = w + O * 2 + P.grow; g.stroke(); return; }
  if (outline) { path(); g.strokeStyle = INK; g.lineWidth = w + O * 2; g.stroke(); }
  path(); g.strokeStyle = col; g.lineWidth = w; g.stroke();
}
function blob(g, pathFn, col, P, ow = O) {
  pathFn(); if (P.sil) { g.strokeStyle = P.rim; g.lineWidth = ow * 2 + P.grow; g.lineJoin = 'round'; g.stroke(); g.fillStyle = P.rim; g.fill(); return; }
  g.strokeStyle = INK; g.lineWidth = ow * 2; g.lineJoin = 'round'; g.stroke(); g.fillStyle = col; g.fill();
}
const lerpPt = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
function perp(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [-dy / d, dx / d]; }

const TOPS_LONG = ['hoodie', 'jacket', 'cardigan', 'suit', 'pjs', 'onesie', 'gown', 'robe', 'sweater'];
function topColor(of) { return of.color || ({ hoodie: '#ffc61a', suit: '#1c1c28', robe: '#16141c', gown: '#f6f2ea', onesie: '#9fd0f0' }[of.top]) || '#ffc61a'; }
function sleeveCol(of, far) { const c = of.top === 'jacket' ? (of.color2 || '#f2efe6') : topColor(of); return far ? shade(c, -0.22) : c; }

// ---- the figure ----
function parts(g, o, G, P) {
  const of = o.outfit || {}, p = G.p, HR = G.HR, top = of.top || 'hoodie', col = topColor(of);
  const dimK = o.dim ? 0.45 : 0;
  const C = (c) => (dimK ? mix(c, '#14121c', dimK) : c);
  const legsC = C(of.legs || (top === 'onesie' || top === 'pjs' ? col : '#2a3550')), shoeC = C(of.shoes || '#f4f2ee');
  const bare = top === 'onesie' || of.barefoot;
  const legW = 15 * (G.A.w), armW = 14 * G.A.w, long = TOPS_LONG.includes(top);
  // far leg + shoe
  if (!(top === 'gown' || top === 'robe')) {
    tube(g, [p.hip, p.kB, p.fB], legW, shade(legsC, -0.25), P);
    shoe(g, p.fB, legW, bare ? shade(legsC, -0.25) : shade(shoeC, -0.2), P, bare);
  }
  // long hair behind everything
  if (['long', 'bob', 'pony', 'curly'].includes(of.hair)) hairBack(g, p.head, HR, of, P, C);
  // far arm
  tube(g, [p.sh, p.eB, p.hB], armW, long ? C(sleeveCol(of, true)) : HEAD, P);
  if (!long) tube(g, [p.sh, lerpPt(p.sh, p.eB, 0.6)], armW + 3, C(sleeveCol(of, true)), P);
  hand(g, p.hB, armW, of, P, true);
  // torso
  torso(g, p, of, top, C(col), P, G);
  // near leg + shoe
  if (!(top === 'gown' || top === 'robe')) {
    tube(g, [p.hip, p.kF, p.fF], legW, legsC, P);
    shoe(g, p.fF, legW, bare ? legsC : shoeC, P, bare);
  }
  if (o.only === 'body') return;
  // head
  headDraw(g, p.head, HR, of, o, P, C);
  // near arm on top (so hands can reach the face)
  if (o.holdBehind) return;
  nearArm(g, p, of, armW, long, P, C);
  if (o.prop && !P.sil) drawProp(g, o.prop, p, HR);
}
function nearArm(g, p, of, armW, long, P, C) {
  tube(g, [p.sh, p.eF, p.hF], armW, long ? C(sleeveCol(of, false)) : HEAD, P);
  if (!long) tube(g, [p.sh, lerpPt(p.sh, p.eF, 0.6)], armW + 3, C(sleeveCol(of, false)), P);
  else if (!P.sil) { // cuff
    const c = lerpPt(p.eF, p.hF, 0.86); g.save(); g.lineCap = 'butt'; g.strokeStyle = shade(sleeveCol(of, false), -0.18); g.lineWidth = armW; g.beginPath(); g.moveTo(...lerpPt(p.eF, p.hF, 0.78)); g.lineTo(...c); g.stroke(); g.restore(); }
  hand(g, p.hF, armW, of, P, false);
}
function hand(g, h, w, of, P, far) {
  const r = w * 0.72;
  if (P.sil) { circle(g, h[0], h[1], r + O + P.grow / 2, P.rim); return; }
  circle(g, h[0], h[1], r + O, INK); circle(g, h[0], h[1], r, of.gloves === false ? HEAD : far ? '#0c0c12' : '#16161e');
  g.strokeStyle = alpha('#c9b6ff', 0.35); g.lineWidth = 1.6; g.beginPath(); g.arc(h[0], h[1], r * 0.7, Math.PI * 1.1, Math.PI * 1.6); g.stroke();
}
function shoe(g, f, w, col, P, bare) {
  const x = f[0], y = f[1], L = bare ? w * 1.25 : w * 1.75, H = bare ? w * 0.8 : w * 0.95;
  blob(g, () => { rr(g, x - w * 0.55, y - H, L + w * 0.3, H, H * 0.5); }, col, P);
  if (!P.sil && !bare) { g.fillStyle = '#d6d2ca'; g.fillRect(x - w * 0.5, y - H * 0.32, L + w * 0.2, H * 0.22); g.fillStyle = alpha('#3a6ad8', 0.9); g.fillRect(x + w * 0.1, y - H * 0.8, w * 0.5, H * 0.3); }
}
function torso(g, p, of, top, col, P, G) {
  const pp = perp(p.sh, p.hip), sw = 23 * G.A.w, hw = 21 * G.A.w;
  const dir = [p.hip[0] - p.sh[0], p.hip[1] - p.sh[1]], dl = Math.hypot(...dir) || 1, dn = [dir[0] / dl, dir[1] / dl];
  const hemK = top === 'dress' ? 46 : top === 'gown' || top === 'robe' ? (-p.hip[1]) + 2 : top === 'tee' || top === 'polo' ? 6 : 12;
  const hem = [p.hip[0] + dn[0] * hemK, p.hip[1] + dn[1] * hemK];
  const flare = top === 'dress' ? 22 : top === 'gown' ? 40 : top === 'robe' ? 16 : 0;
  const sh = (k) => [p.sh[0] + pp[0] * sw * k, p.sh[1] + pp[1] * sw * k - 4], hm = (k) => [hem[0] + pp[0] * (hw + flare) * k, hem[1] + pp[1] * (hw + flare) * k];
  const pts = [sh(-1), sh(1), hm(1), hm(-1)];
  const path = () => { g.beginPath(); g.moveTo(...lerpPt(pts[0], pts[1], 0.5)); g.arcTo(...pts[1], ...pts[2], 12); g.arcTo(...pts[2], ...pts[3], 6); g.arcTo(...pts[3], ...pts[0], 6); g.arcTo(...pts[0], ...pts[1], 12); g.closePath(); };
  blob(g, path, col, P);
  if (P.sil) return;
  g.save(); path(); g.clip();
  g.fillStyle = alpha('#000', 0.18); g.beginPath(); g.moveTo(...sh(-1)); g.lineTo(...lerpPt(sh(-1), sh(1), 0.32)); g.lineTo(...lerpPt(hm(-1), hm(1), 0.25)); g.lineTo(...hm(-1)); g.closePath(); g.fill();   // back-side shade
  g.fillStyle = alpha('#fff', 0.16); g.beginPath(); g.moveTo(...lerpPt(sh(-1), sh(1), 0.82)); g.lineTo(...sh(1)); g.lineTo(...hm(1)); g.lineTo(...lerpPt(hm(-1), hm(1), 0.88)); g.closePath(); g.fill();
  const mid = (a, b) => lerpPt(lerpPt(sh(-1), sh(1), a), lerpPt(hm(-1), hm(1), a), b);
  if (top === 'hoodie' || top === 'sweater') {
    if (top === 'hoodie') { g.strokeStyle = alpha(INK, 0.4); g.lineWidth = 2.2; g.beginPath(); g.moveTo(...mid(0.32, 0.6)); g.lineTo(...mid(0.86, 0.6)); g.lineTo(...mid(0.92, 0.88)); g.lineTo(...mid(0.26, 0.88)); g.closePath(); g.stroke(); }
    g.fillStyle = shade(col, -0.2); g.fillRect(...lerpPt(hm(-1), hm(1), 0), 0, 0); const a = lerpPt(hm(-1), hem, 0), b = hm(1);
    g.strokeStyle = shade(col, -0.25); g.lineWidth = 6; g.beginPath(); g.moveTo(a[0] - dn[0] * 4, a[1] - dn[1] * 4); g.lineTo(b[0] - dn[0] * 4, b[1] - dn[1] * 4); g.stroke();
  }
  if (top === 'jacket') { g.fillStyle = of.color2 || '#f2efe6'; const a = mid(0.55, 0), b = mid(0.62, 1); g.fillRect(0, 0, 0, 0); g.strokeStyle = of.color2 || '#f2efe6'; g.lineWidth = 4; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); if (of.letter) { g.font = '900 22px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = of.color2 || '#f2efe6'; const c = mid(0.78, 0.32); g.fillText(of.letter, c[0], c[1]); } }
  if (top === 'suit' || top === 'robe') { g.fillStyle = top === 'robe' ? '#f2f2f2' : '#f2efe6'; g.beginPath(); g.moveTo(...mid(0.6, 0)); g.lineTo(...mid(0.85, 0)); g.lineTo(...mid(0.74, top === 'robe' ? 0.12 : 0.45)); g.closePath(); g.fill();
    if (top === 'suit') { g.strokeStyle = of.tie || '#2a5ac8'; g.lineWidth = 5; g.beginPath(); g.moveTo(...mid(0.73, 0.04)); g.lineTo(...mid(0.74, 0.4)); g.stroke(); g.strokeStyle = alpha('#fff', 0.15); g.lineWidth = 2; g.beginPath(); g.moveTo(...mid(0.6, 0)); g.lineTo(...mid(0.7, 0.55)); g.stroke(); if (of.flower) circle(g, ...mid(0.9, 0.18), 5, of.flower); } }
  if (top === 'cardigan') { g.strokeStyle = shade(col, -0.3); g.lineWidth = 3; g.beginPath(); g.moveTo(...mid(0.72, 0)); g.lineTo(...mid(0.72, 1)); g.stroke(); for (let k = 0; k < 3; k++) circle(g, ...mid(0.76, 0.25 + k * 0.22), 2.6, '#f2e6c8'); g.fillStyle = of.color2 || '#f2efe6'; g.beginPath(); g.moveTo(...mid(0.6, 0)); g.lineTo(...mid(0.84, 0)); g.lineTo(...mid(0.72, 0.25)); g.closePath(); g.fill(); }
  if (top === 'polo' || top === 'tee') { g.fillStyle = shade(col, -0.2); g.beginPath(); g.moveTo(...mid(0.55, 0)); g.lineTo(...mid(0.88, 0)); g.lineTo(...mid(0.72, 0.12)); g.closePath(); g.fill(); if (of.print) { g.font = '900 16px Nunito'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = alpha('#fff', 0.85); const c = mid(0.7, 0.45); g.fillText(of.print, c[0], c[1]); } }
  if (top === 'apron') { g.fillStyle = of.color2 || '#f2efe6'; g.beginPath(); g.moveTo(...mid(0.5, 0.2)); g.lineTo(...mid(0.95, 0.2)); g.lineTo(...mid(0.98, 1)); g.lineTo(...mid(0.45, 1)); g.closePath(); g.fill(); }
  if (top === 'onesie' || top === 'pjs') { g.fillStyle = alpha('#fff', 0.5); for (let k = 0; k < 3; k++) circle(g, ...mid(0.72, 0.2 + k * 0.25), 2.4, alpha('#fff', 0.7)); if (top === 'pjs') { g.fillStyle = of.color2 || '#3a9a5a'; for (const [a, b] of [[0.4, 0.35], [0.75, 0.62], [0.5, 0.85]]) { const c = mid(a, b); g.beginPath(); g.ellipse(c[0], c[1], 6, 4, 0.3, 0, 7); g.fill(); circle(g, c[0] + 5, c[1] - 3, 3, of.color2 || '#3a9a5a'); } } }
  if (top === 'dress' || top === 'gown') { g.strokeStyle = alpha('#000', 0.12); g.lineWidth = 2; for (const k of [0.3, 0.6]) { g.beginPath(); g.moveTo(...mid(k + 0.05, 0.45)); g.lineTo(...mid(k, 1)); g.stroke(); } if (top === 'gown') { g.fillStyle = alpha('#fff', 0.6); for (let k = 0; k < 10; k++) circle(g, ...mid(0.15 + (k % 5) * 0.17, 0.1 + Math.floor(k / 5) * 0.08), 1.8, '#e8e0f0'); } }
  g.restore();
  // hood collar (hoodie) sits behind the head, around the neck
  if (top === 'hoodie' && of.hat !== 'hood') blob(g, () => { g.beginPath(); g.ellipse(p.sh[0] - 3, p.sh[1] - 1, 20 * G.A.w, 9, Math.atan2(pp[1], pp[0]) - Math.PI / 2 + Math.PI / 2, 0, 7); }, shade(col, -0.22), P, 2.4);
  if (top === 'hoodie') for (const k of [0.45, 0.8]) { const a = mid(k, 0.02), b = mid(k + 0.02, 0.32); g.strokeStyle = '#f4f4f4'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); circle(g, b[0], b[1] + 1, 2.6, '#e8e8e8'); }
}
// ---- hair ----
function hairBack(g, h, R, of, P, C) {
  const c = C(of.hairColor || '#5a2e1c');
  if (of.hair === 'long') blob(g, () => { g.beginPath(); g.moveTo(h[0] - R * 0.2, h[1] - R * 1.05); g.bezierCurveTo(h[0] - R * 1.55, h[1] - R * 0.9, h[0] - R * 1.35, h[1] + R * 0.9, h[0] - R * 1.05, h[1] + R * 1.75); g.quadraticCurveTo(h[0] - R * 0.4, h[1] + R * 1.95, h[0] + R * 0.25, h[1] + R * 1.45); g.lineTo(h[0] + R * 0.2, h[1]); g.closePath(); }, c, P);
  if (of.hair === 'bob') blob(g, () => { g.beginPath(); g.moveTo(h[0] - R * 0.1, h[1] - R * 1.08); g.bezierCurveTo(h[0] - R * 1.4, h[1] - R * 1.0, h[0] - R * 1.4, h[1] + R * 0.6, h[0] - R * 1.0, h[1] + R * 0.85); g.lineTo(h[0] + R * 0.1, h[1] + R * 0.7); g.closePath(); }, c, P);
  if (of.hair === 'pony') { blob(g, () => { g.beginPath(); g.moveTo(h[0] - R * 0.85, h[1] - R * 0.7); g.bezierCurveTo(h[0] - R * 1.9, h[1] - R * 0.6, h[0] - R * 1.7, h[1] + R * 0.8, h[0] - R * 1.4, h[1] + R * 1.2); g.bezierCurveTo(h[0] - R * 1.25, h[1] + R * 0.5, h[0] - R * 1.2, h[1] - R * 0.2, h[0] - R * 0.7, h[1] - R * 0.35); g.closePath(); }, c, P); }
  if (of.hair === 'curly') for (let i = 0; i < 9; i++) { const a = Math.PI * (0.55 + i * 0.12); blob(g, () => { g.beginPath(); g.arc(h[0] + Math.cos(a) * R * 0.95, h[1] + Math.sin(a) * R * 0.95, R * 0.36, 0, 7); }, c, P, 2.2); }
}
function hairFront(g, h, R, of, P, C, front) {
  const c = C(of.hairColor || '#5a2e1c'), hi = shade(c, 0.28);
  const capPath = (y0, k = 1.07) => { g.beginPath(); g.arc(h[0], h[1], R * k, Math.PI * 1.0, Math.PI * 2.0); g.lineTo(h[0] + R * k, h[1] - R * y0); g.closePath(); };
  switch (of.hair) {
    case 'long': case 'bob': case 'pony': case 'curly': {
      blob(g, () => { g.beginPath(); g.moveTo(h[0] - R * 1.08, h[1] + (of.hair === 'pony' ? -R * 0.1 : R * 0.35)); g.arc(h[0], h[1], R * 1.08, Math.PI * 1.0, Math.PI * 1.92);
        if (front) { g.quadraticCurveTo(h[0] + R * 0.6, h[1] - R * 0.35, h[0] + R * 0.05, h[1] - R * 0.5); g.quadraticCurveTo(h[0] - R * 0.4, h[1] - R * 0.3, h[0] - R * 0.75, h[1] - R * 0.45); g.quadraticCurveTo(h[0] - R * 0.9, h[1] - R * 0.1, h[0] - R * 0.85, h[1] + R * 0.35); }
        else { g.quadraticCurveTo(h[0] + R * 0.75, h[1] - R * 0.45, h[0] + R * 0.35, h[1] - R * 0.62); g.quadraticCurveTo(h[0] - R * 0.05, h[1] - R * 0.35, h[0] - R * 0.35, h[1] - R * 0.2); g.quadraticCurveTo(h[0] - R * 0.55, h[1] + R * 0.2, h[0] - R * 0.7, h[1] + R * 0.6); }
        g.closePath(); }, c, P, 2.6);
      if (!P.sil) { g.strokeStyle = alpha(hi, 0.8); g.lineWidth = R * 0.07; g.lineCap = 'round'; g.beginPath(); g.arc(h[0], h[1], R * 0.85, Math.PI * 1.18, Math.PI * 1.45); g.stroke(); }
      if (of.bow && !P.sil) { const bx = front ? h[0] + R * 0.6 : h[0] - R * 0.35, by = h[1] - R * 0.95; for (const d of [-1, 1]) { g.fillStyle = of.bow; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + d * R * 0.32, by - R * 0.18); g.lineTo(bx + d * R * 0.32, by + R * 0.18); g.closePath(); g.fill(); } circle(g, bx, by, R * 0.08, shade(of.bow, -0.3)); }
      if (of.hair === 'pony' && !P.sil) { g.fillStyle = of.bow || '#e84a7a'; g.fillRect(h[0] - R * 0.98, h[1] - R * 0.6, R * 0.16, R * 0.22); }
      break; }
    case 'bun': blob(g, () => capPath(0.25, 1.06), c, P, 2.4); blob(g, () => { g.beginPath(); g.arc(h[0] - R * (front ? 0 : 0.45), h[1] - R * 1.05, R * 0.42, 0, 7); }, c, P, 2.4); break;
    case 'short': case 'buzz': blob(g, () => { g.beginPath(); g.arc(h[0], h[1], R * 1.06, Math.PI * 0.95, Math.PI * 1.95); g.quadraticCurveTo(h[0] + R * 0.6, h[1] - R * 0.55, h[0] + R * 0.1, h[1] - R * 0.62); g.quadraticCurveTo(h[0] - R * 0.5, h[1] - R * 0.5, h[0] - R * 0.98, h[1] + R * 0.15); g.closePath(); }, c, P, 2.4); break;
    case 'swoop': blob(g, () => { g.beginPath(); g.arc(h[0], h[1], R * 1.07, Math.PI * 0.95, Math.PI * 1.9); g.quadraticCurveTo(h[0] + R * 1.35, h[1] - R * 0.9, h[0] + R * 1.1, h[1] - R * 0.35); g.quadraticCurveTo(h[0] + R * 0.3, h[1] - R * 0.75, h[0] - R * 0.3, h[1] - R * 0.5); g.quadraticCurveTo(h[0] - R * 0.8, h[1] - R * 0.3, h[0] - R * 1.0, h[1] + R * 0.2); g.closePath(); }, c, P, 2.4); break;
    case 'spiky': blob(g, () => { g.beginPath(); g.moveTo(h[0] - R * 1.02, h[1] + R * 0.1); for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.0 + i * 0.12), rr2 = i % 2 ? R * 1.5 : R * 1.02; g.lineTo(h[0] + Math.cos(a) * rr2 + (i % 2 ? R * 0.18 : 0), h[1] + Math.sin(a) * rr2); } g.quadraticCurveTo(h[0] + R * 0.3, h[1] - R * 0.5, h[0] - R * 0.4, h[1] - R * 0.45); g.closePath(); }, c, P, 2.4); break;
    case 'tuft': blob(g, () => { g.beginPath(); g.moveTo(h[0] - R * 0.1, h[1] - R * 0.98); g.quadraticCurveTo(h[0] + R * 0.1, h[1] - R * 1.5, h[0] + R * 0.45, h[1] - R * 1.35); g.quadraticCurveTo(h[0] + R * 0.2, h[1] - R * 1.2, h[0] + R * 0.2, h[1] - R * 0.98); g.closePath(); }, c, P, 2); break;
  }
}
function hatDraw(g, h, R, of, P, C, front) {
  const c = C(of.hatColor || '#2a6ad8'), d = shade(c, -0.25);
  if (of.hat === 'cap' || of.hat === 'capBack') { const b = of.hat === 'capBack' ? -1 : 1;
    blob(g, () => { g.beginPath(); g.arc(h[0], h[1] - R * 0.12, R * 1.08, Math.PI * 1.0, Math.PI * 2.0); g.closePath(); }, c, P, 2.6);
    if (!front) blob(g, () => { g.beginPath(); g.ellipse(h[0] + b * R * 1.15, h[1] - R * 0.16, R * 0.62, R * 0.14, b * 0.08, 0, 7); }, d, P, 2.4);
    else blob(g, () => { g.beginPath(); g.ellipse(h[0], h[1] - R * 0.14, R * 1.15, R * 0.2, 0, Math.PI * 0.02, Math.PI * 0.98); g.closePath(); }, d, P, 2.4); }
  if (of.hat === 'beanie') { blob(g, () => { g.beginPath(); g.arc(h[0], h[1] - R * 0.05, R * 1.1, Math.PI, Math.PI * 2); g.closePath(); }, c, P, 2.6); blob(g, () => { g.beginPath(); g.arc(h[0], h[1] - R * 1.12, R * 0.22, 0, 7); }, shade(c, 0.3), P, 2); }
  if (of.hat === 'veil' && !P.sil) { g.fillStyle = alpha('#ffffff', 0.45); g.beginPath(); g.moveTo(h[0] - R * 0.2, h[1] - R * 1.0); g.quadraticCurveTo(h[0] - R * 1.9, h[1] - R * 0.2, h[0] - R * 1.6, h[1] + R * 2.6); g.lineTo(h[0] - R * 0.6, h[1] + R * 2.4); g.quadraticCurveTo(h[0] - R * 0.7, h[1], h[0] + R * 0.2, h[1] - R * 0.95); g.closePath(); g.fill(); for (let k = 0; k < 5; k++) circle(g, h[0] - R * 0.5 + k * R * 0.2, h[1] - R * 1.0 + Math.abs(k - 2) * R * 0.05, R * 0.07, '#fff6e8'); }
  if (of.hat === 'hood') blob(g, () => { g.beginPath(); g.arc(h[0] - R * 0.08, h[1] + R * 0.02, R * 1.2, Math.PI * 0.55, Math.PI * 2.05); g.closePath(); }, C(of.hatColor || topColor(of)), P, 2.6);
  if (of.hat === 'peanut' && !P.sil) { // Halloween peanut costume shell around the head
    g.fillStyle = '#d8a860'; g.strokeStyle = INK; g.lineWidth = O * 2; g.beginPath(); g.ellipse(h[0], h[1] - R * 0.3, R * 1.45, R * 1.6, 0, 0, 7); g.stroke(); g.fill();
    g.strokeStyle = alpha('#8a6030', 0.6); g.lineWidth = 2; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(h[0] + (k % 3 - 1) * R * 0.6, h[1] - R * 1.1 + Math.floor(k / 3) * R * 1.6, R * 0.12, 0, 7); g.stroke(); }
    g.fillStyle = HEAD; g.beginPath(); g.ellipse(h[0] + (front ? 0 : R * 0.2), h[1] + R * 0.1, R * 0.82, R * 0.78, 0, 0, 7); g.fill(); }
}
// ---- head + face ----
function headDraw(g, h, R, of, o, P, C, front = false) {
  if (of.hat === 'hood') hatDraw(g, h, R, of, P, C, front);
  if (P.sil) { circle(g, h[0], h[1], R + O + P.grow / 2, P.rim); hairFront(g, h, R, of, P, C, front); if (of.hat && of.hat !== 'hood') hatDraw(g, h, R, of, P, C, front); return; }
  circle(g, h[0], h[1], R + O, INK); circle(g, h[0], h[1], R, o.dim ? '#0c0c12' : HEAD);
  const hl = g.createRadialGradient(h[0] - R * 0.35, h[1] - R * 0.45, R * 0.1, h[0], h[1], R); hl.addColorStop(0, 'rgba(110,100,170,.32)'); hl.addColorStop(0.55, 'rgba(40,36,70,.08)'); hl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = hl; g.beginPath(); g.arc(h[0], h[1], R, 0, 7); g.fill();
  g.save(); g.strokeStyle = alpha(o.rimColor || '#c9b6ff', 0.75); g.lineWidth = R * 0.06; g.lineCap = 'round'; g.beginPath(); g.arc(h[0], h[1], R * 0.92, Math.PI * 1.08, Math.PI * 1.5); g.stroke(); g.restore();
  if (of.hat === 'peanut') hatDraw(g, h, R, of, P, C, front);
  toonFace2(g, h[0], h[1], R, { ...o, front, of });
  hairFront(g, h, R, of, P, C, front);
  if (of.hat && of.hat !== 'hood' && of.hat !== 'peanut') hatDraw(g, h, R, of, P, C, front);
  if (of.glasses) { const ex = front ? [-0.36, 0.36] : [-0.02, 0.46]; g.strokeStyle = of.glasses === true ? '#e8e4dc' : of.glasses; g.lineWidth = R * 0.06; for (const x of ex) { rr(g, h[0] + x * R - R * 0.24, h[1] - R * 0.3, R * 0.48, R * 0.4, R * 0.1); g.stroke(); } g.beginPath(); g.moveTo(h[0] + (ex[0] + 0.24) * R, h[1] - R * 0.12); g.lineTo(h[0] + (ex[1] - 0.24) * R, h[1] - R * 0.12); g.stroke(); }
}
// eyes + brows + mouth, drawn white on the black head
function toonFace2(g, hx, hy, R, o) {
  const ex = { ...(TEXPR[o.expr] || TEXPR.neutral), ...(o.override || {}) }, of = o.of || {};
  const front = o.front, look = o.look || ex.look || [0, 0];
  const xs = front ? [-R * 0.36, R * 0.36] : [-R * 0.02, R * 0.46], sc = front ? [1, 1] : [0.82, 1];
  const ey = hy - R * 0.1, ew = R * (front ? 0.27 : 0.25) * (of.age === 'baby' || of.age === 'toddler' ? 1.15 : 1);
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  const blink = o.blink || ex.eye === 'closed';
  xs.forEach((dx, i) => {
    const x = hx + dx, w = ew * sc[i], h = w * 1.18, side = i === 0 ? -1 : 1;
    if (blink) { g.strokeStyle = WHITE; g.lineWidth = R * 0.075; g.beginPath(); g.moveTo(x - w * 0.85, ey + h * 0.05); g.quadraticCurveTo(x, ey + h * 0.45, x + w * 0.85, ey + h * 0.05); g.stroke(); if (of.lashes) { g.lineWidth = R * 0.04; g.beginPath(); g.moveTo(x + side * w * 0.8, ey + h * 0.05); g.lineTo(x + side * w * 1.15, ey - h * 0.15); g.stroke(); } return; }
    if (ex.eye === 'happy') { g.strokeStyle = WHITE; g.lineWidth = R * 0.085; g.beginPath(); g.moveTo(x - w * 0.85, ey + h * 0.2); g.quadraticCurveTo(x, ey - h * 0.55, x + w * 0.85, ey + h * 0.2); g.stroke(); return; }
    const big = ex.eye === 'wide' ? 1.15 : 1;
    g.save(); g.beginPath(); g.ellipse(x, ey, w * big, h * big, 0, 0, 7); g.fillStyle = WHITE; g.fill(); g.clip();
    const pr = w * 0.48 * (ex.pupil || 1) * (ex.eye === 'wide' ? 0.75 : 1), px = x + look[0] * w * 0.42 + (front ? 0 : w * 0.12), py = ey + h * 0.12 + look[1] * h * 0.35;
    circle(g, px, py, pr, '#0a0a14'); if (ex.shine || of.age === 'baby' || of.age === 'toddler') { circle(g, px - pr * 0.35, py - pr * 0.4, pr * 0.32, '#fff'); circle(g, px + pr * 0.3, py + pr * 0.3, pr * 0.14, '#fff'); }
    // lid
    const lid = ex.lid ?? 0.2, tilt = (ex.tilt || 0) * side * (front ? 1 : 1);
    if (lid > 0.01) { g.fillStyle = HEAD; const ly = ey - h * big + lid * 2 * h * big; g.beginPath(); g.moveTo(x - w * 1.3, ly - tilt * h * 0.35 - h * 2); g.lineTo(x + w * 1.3, ly - h * 2 + tilt * h * 0.35); g.lineTo(x + w * 1.3, ly + tilt * h * 0.35); g.lineTo(x - w * 1.3, ly - tilt * h * 0.35); g.closePath(); g.fill(); }
    g.restore();
    if (of.shadow) { g.save(); g.globalAlpha *= 0.9; g.strokeStyle = of.shadow; g.lineWidth = R * 0.09; g.beginPath(); g.ellipse(x, ey, w * 1.05, h * 1.05, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.restore(); }
    if (of.lashes) { g.strokeStyle = HEAD; g.lineWidth = R * 0.045; g.beginPath(); g.moveTo(x + side * w * 0.75, ey - h * 0.55 + lid * h); g.lineTo(x + side * w * 1.2, ey - h * 0.85 + lid * h); g.stroke(); g.strokeStyle = WHITE; g.lineWidth = R * 0.03; g.stroke(); }
    if (ex.tearDrop && i === 1) { g.fillStyle = '#9fd8ff'; g.beginPath(); g.ellipse(x + w * 0.2, ey + h * 1.25, w * 0.16, w * 0.26, 0, 0, 7); g.fill(); }
  });
  // brows
  const by = ey - ew * 1.18 - R * 0.12;
  if (ex.brows) { g.strokeStyle = WHITE; g.lineWidth = R * 0.065;
    xs.forEach((dx, i) => { const x = hx + dx, w = ew * sc[i] * 0.85, side = i === 0 ? -1 : 1; g.beginPath();
      if (ex.brows === 'raised') { g.arc(x, by + w * 0.7, w, Math.PI * 1.2, Math.PI * 1.8); }
      else if (ex.brows === 'angry') { g.moveTo(x - side * w, by - w * 0.25); g.lineTo(x + side * w * 0.6, by + w * 0.3); }
      else if (ex.brows === 'worried') { g.moveTo(x - side * w * 0.8, by + w * 0.25); g.lineTo(x + side * w * 0.8, by - w * 0.15); }
      else if (ex.brows === 'confused') { if (i) g.arc(x, by + w * 0.5, w, Math.PI * 1.2, Math.PI * 1.8); else { g.moveTo(x - w, by + w * 0.2); g.lineTo(x + w * 0.6, by + w * 0.2); } }
      g.stroke(); });
  }
  if (ex.blush || of.blush) { g.fillStyle = alpha('#ff7a9a', 0.5); for (const dx of front ? [-0.62, 0.62] : [0.0, 0.72]) { g.beginPath(); g.ellipse(hx + dx * R, ey + ew * 1.55, R * 0.16, R * 0.08, 0, 0, 7); g.fill(); } }
  // mouth
  const mx = hx + (front ? 0 : R * 0.3), my = hy + R * 0.5, talk = o.talk || 0;
  g.strokeStyle = WHITE; g.fillStyle = WHITE; g.lineWidth = R * 0.07;
  if (talk > 0.05) { g.beginPath(); g.ellipse(mx, my, R * 0.17, R * (0.05 + 0.17 * talk), 0, 0, 7); g.fillStyle = MOUTH; g.fill(); g.lineWidth = R * 0.045; g.stroke(); }
  else switch (ex.mouth) {
    case 'grin': g.beginPath(); g.moveTo(mx - R * 0.3, my - R * 0.08); g.quadraticCurveTo(mx, my + R * 0.4, mx + R * 0.3, my - R * 0.08); g.closePath(); g.fill(); break;
    case 'laugh': g.beginPath(); g.moveTo(mx - R * 0.3, my - R * 0.1); g.quadraticCurveTo(mx, my + R * 0.5, mx + R * 0.3, my - R * 0.1); g.closePath(); g.fillStyle = MOUTH; g.fill(); g.lineWidth = R * 0.045; g.stroke(); g.fillStyle = WHITE; g.fillRect(mx - R * 0.22, my - R * 0.09, R * 0.44, R * 0.07); break;
    case 'smile': g.beginPath(); g.arc(mx, my - R * 0.2, R * 0.25, 0.4, Math.PI - 0.4); g.stroke(); break;
    case 'smallSmile': g.beginPath(); g.arc(mx, my - R * 0.13, R * 0.16, 0.45, Math.PI - 0.45); g.stroke(); break;
    case 'o': g.beginPath(); g.ellipse(mx, my, R * 0.09, R * 0.12, 0, 0, 7); g.fill(); break;
    case 'oBig': g.beginPath(); g.ellipse(mx, my + R * 0.03, R * 0.14, R * 0.18, 0, 0, 7); g.fillStyle = MOUTH; g.fill(); g.lineWidth = R * 0.05; g.stroke(); break;
    case 'flat': g.beginPath(); g.moveTo(mx - R * 0.18, my); g.lineTo(mx + R * 0.18, my); g.stroke(); break;
    case 'smallFlat': g.beginPath(); g.moveTo(mx - R * 0.1, my); g.lineTo(mx + R * 0.1, my); g.stroke(); break;
    case 'frown': g.beginPath(); g.arc(mx, my + R * 0.18, R * 0.18, Math.PI + 0.55, Math.PI * 2 - 0.55); g.stroke(); break;
    case 'frownOpen': g.beginPath(); g.moveTo(mx - R * 0.22, my + R * 0.1); g.quadraticCurveTo(mx, my - R * 0.22, mx + R * 0.22, my + R * 0.1); g.closePath(); g.fillStyle = MOUTH; g.fill(); g.lineWidth = R * 0.045; g.stroke(); break;
    case 'smirk': g.beginPath(); g.moveTo(mx - R * 0.16, my + R * 0.02); g.quadraticCurveTo(mx + R * 0.05, my + R * 0.1, mx + R * 0.24, my - R * 0.1); g.stroke(); break;
    case 'grit': rr(g, mx - R * 0.24, my - R * 0.07, R * 0.48, R * 0.15, R * 0.05); g.fill(); g.strokeStyle = HEAD; g.lineWidth = R * 0.025; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(mx - R * 0.24 + i * R * 0.12, my - R * 0.07); g.lineTo(mx - R * 0.24 + i * R * 0.12, my + R * 0.08); g.stroke(); } break;
    case 'wavy': g.beginPath(); for (let i = 0; i <= 14; i++) { const u = i / 14; const x = mx - R * 0.22 + u * R * 0.44, y = my + Math.sin(u * Math.PI * 2) * R * 0.05; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); break;
  }
  if (ex.tears) { g.fillStyle = '#8fd0ff'; for (const dx of xs) { g.beginPath(); g.ellipse(hx + dx, ey + ew * 1.5, R * 0.05, R * 0.1, 0, 0, 7); g.fill(); } }
  if (ex.sweat) { g.fillStyle = '#9fd8ff'; g.beginPath(); g.ellipse(hx - R * 0.7, hy - R * 0.45, R * 0.08, R * 0.13, 0, 0, 7); g.fill(); }
  g.restore();
}

// ---- props held in the near hand (local space) ----
export function drawProp(g, prop, p, HR) {
  const t = typeof prop === 'string' ? { type: prop } : prop; const h = t.hand === 'B' ? p.hB : p.hF, [x, y] = h;
  const ol = (fn, col) => { fn(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.fillStyle = col; g.fill(); };
  switch (t.type) {
    case 'phone': ol(() => rr(g, x - 4, y - 30, 18, 32, 4), '#1a1a22'); g.fillStyle = t.glow || '#9fd8ff'; g.fillRect(x - 1, y - 27, 12, 24); break;
    case 'note': ol(() => rr(g, x - 2, y - 24, 22, 18, 2), '#f6f2e6'); g.strokeStyle = '#8aa0c8'; g.lineWidth = 1; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x + 1, y - 20 + k * 5); g.lineTo(x + 17, y - 20 + k * 5); g.stroke(); } break;
    case 'paper': ol(() => rr(g, x - 4, y - 40, 32, 42, 2), '#f6f2e6'); g.strokeStyle = '#8aa0c8'; g.lineWidth = 1.2; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x, y - 34 + k * 7); g.lineTo(x + 24, y - 34 + k * 7); g.stroke(); } if (t.grade) { g.font = '900 16px Nunito'; g.fillStyle = '#e0302a'; g.fillText(t.grade, x + 4, y - 26); } break;
    case 'flowers': for (let k = 0; k < 5; k++) { const a = -1.9 + k * 0.32; g.strokeStyle = '#3a8a3a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 34, y + Math.sin(a) * 34); g.stroke(); circle(g, x + Math.cos(a) * 36, y + Math.sin(a) * 36, 7, t.color || ['#ff6a8a', '#ffd04a', '#ff9a4a', '#e85aa8', '#fff'][k]); } ol(() => { g.beginPath(); g.moveTo(x - 9, y - 10); g.lineTo(x + 9, y - 10); g.lineTo(x + 3, y + 14); g.lineTo(x - 3, y + 14); g.closePath(); }, '#f2e6c8'); break;
    case 'controller': ol(() => rr(g, x - 16, y - 12, 34, 18, 8), t.color || '#2a2a36'); circle(g, x + 9, y - 4, 2.5, '#e04a3a'); circle(g, x - 7, y - 4, 2.5, '#4ad0ff'); break;
    case 'juice': ol(() => rr(g, x - 6, y - 26, 18, 26, 2), t.color || '#8a3ad0'); g.strokeStyle = '#f2f2f2'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 8, y - 26); g.lineTo(x + 12, y - 36); g.stroke(); g.fillStyle = '#fff'; g.fillRect(x - 3, y - 18, 12, 6); break;
    case 'slurpee': ol(() => { g.beginPath(); g.moveTo(x - 10, y - 36); g.lineTo(x + 14, y - 36); g.lineTo(x + 10, y + 2); g.lineTo(x - 6, y + 2); g.closePath(); }, '#f2f2f2'); g.fillStyle = '#2a8af0'; g.beginPath(); g.ellipse(x + 2, y - 38, 13, 7, 0, Math.PI, 0); g.fill(); g.strokeStyle = '#e04a3a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x + 4, y - 40); g.lineTo(x + 10, y - 56); g.stroke(); break;
    case 'popsicle': ol(() => rr(g, x - 7, y - 40, 16, 30, 7), '#8a3ad0'); g.strokeStyle = '#e8d0a0'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 1, y - 10); g.lineTo(x + 1, y + 4); g.stroke(); break;
    case 'lemonade': ol(() => rr(g, x - 8, y - 30, 20, 30, 3), alpha('#fff27a', 0.95)); circle(g, x + 12, y - 30, 6, '#ffe04a'); break;
    case 'glass': ol(() => { g.beginPath(); g.moveTo(x - 9, y - 34); g.lineTo(x + 11, y - 34); g.lineTo(x + 3, y - 12); g.lineTo(x + 1, y - 12); g.closePath(); }, alpha(t.color || '#f2e6a0', 0.9)); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 2, y - 12); g.lineTo(x + 2, y); g.stroke(); break;
    case 'mic': g.strokeStyle = '#2a2a30'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y - 22); g.stroke(); circle(g, x + 8, y - 28, 8, '#8a8a96'); break;
    case 'blaster': ol(() => rr(g, x - 10, y - 18, 56, 16, 5), '#ff8a1a'); ol(() => rr(g, x - 6, y - 6, 12, 18, 3), '#2a6ad8'); ol(() => rr(g, x + 46, y - 16, 10, 12, 2), '#f2c21a'); break;
    case 'rings': ol(() => rr(g, x - 9, y - 18, 20, 16, 4), '#3a1a4a'); circle(g, x + 1, y - 20, 5, '#f2c21a'); break;
    case 'pen': g.strokeStyle = '#1a2a6a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18, y - 22); g.stroke(); break;
    case 'crayon': g.strokeStyle = t.color || '#e04a3a'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16, y - 20); g.stroke(); break;
    case 'bag': ol(() => { g.beginPath(); g.ellipse(x, y + 18, 18, 16, 0, 0, 7); }, '#ff8a1a'); g.fillStyle = INK; g.fillRect(x - 8, y + 12, 5, 4); g.fillRect(x + 3, y + 12, 5, 4); break;
    case 'banana': g.save(); g.translate(x, y); g.rotate(-0.6); ol(() => { g.beginPath(); g.ellipse(0, -40, 18, 52, 0.2, 0, 7); }, '#ffe04a'); circle(g, -4, -48, 3, INK); circle(g, 8, -46, 3, INK); g.restore(); break;
    case 'mower': break;
    case 'tissue': ol(() => rr(g, x - 6, y - 16, 18, 16, 3), '#ffffff'); break;
    case 'cup': ol(() => rr(g, x - 6, y - 22, 16, 22, 3), t.color || '#f2efe8'); break;
    case 'plate': ol(() => { g.beginPath(); g.ellipse(x + 6, y - 4, 26, 6, 0, 0, 7); }, '#f2efe8'); ol(() => rr(g, x - 6, y - 20, 22, 14, 4), '#f6d8e8'); break;
    case 'bottle': ol(() => rr(g, x - 5, y - 24, 14, 24, 5), '#f2f2f2'); g.fillStyle = '#e8c8a0'; g.fillRect(x - 2, y - 32, 8, 8); break;
    case 'diaper': ol(() => rr(g, x - 6, y - 16, 28, 20, 8), '#f8f8ff'); break;
    case 'pillow': ol(() => rr(g, x - 30, y - 30, 60, 40, 14), t.color || '#f2d8e8'); break;
  }
}

// ---- main ----
export function drawToon(g, o) {
  const G = geom(o), of = o.outfit || {};
  const rim = o.rim === false ? null : { dir: [-0.8, -0.5], w: 4, color: '#c9b6ff', ...(o.rim || {}) };
  g.save(); if (o.alpha != null) g.globalAlpha *= o.alpha;
  const tf = (dx = 0, dy = 0) => { g.translate(G.ox + dx, G.oy + dy); g.scale(G.f * G.s, G.s); if (o.rot) { g.translate(G.p.hip[0], G.p.hip[1]); g.rotate(o.rot); g.translate(-G.p.hip[0], -G.p.hip[1]); } };
  if (o.only === 'nearArm') { g.save(); tf(); const long = TOPS_LONG.includes(of.top || 'hoodie'); nearArm(g, G.p, of, 14 * G.A.w, long, { sil: false }, (c) => c); if (o.prop) drawProp(g, o.prop, G.p, G.HR); g.restore(); g.restore(); return; }
  if (o.shadow !== false && !o.rot && !o.atHip) { g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(G.ox, G.oy + 2, 40 * G.s, 7 * G.s, 0, 0, Math.PI * 2); g.fill(); }
  if (o.trail) { const { count = 4, dx = -40, dy = 0, a = 0.22 } = o.trail; for (let i = count; i >= 1; i--) { g.save(); g.globalAlpha *= a * (1 - i / (count + 1)); g.save(); tf(dx * i, dy * i); parts(g, o, G, { sil: true, rim: rim?.color || '#fff', grow: 0 }); g.restore(); g.restore(); } }
  if (rim) { g.save(); tf(rim.dir[0] * rim.w / G.s * 1.2, rim.dir[1] * rim.w / G.s * 1.2); parts(g, { ...o, prop: null }, G, { sil: true, rim: rim.color, grow: 1.5 }); g.restore(); }
  g.save(); tf(); parts(g, { ...o, rimColor: rim?.color }, G, { sil: false }); g.restore();
  g.restore();
}

// ---- giant close-up (front view) ----
export function toonFace(g, cx, cy, r, o = {}) {
  const of = o.outfit || {}, rc = o.rimColor || '#c9b6ff', side = o.rimSide ?? -1, top = of.top || 'hoodie', col = topColor(of);
  const P = { sil: false }, C = (c) => c;
  g.save(); g.translate(cx, cy); if (o.tilt) g.rotate(o.tilt);
  const R = r, sc = R / 36;
  // shoulders + top
  g.save(); g.scale(sc, sc);
  const shY = R / sc * 1.05;
  if (['long', 'bob', 'pony', 'curly'].includes(of.hair)) hairBack(g, [0, 0], R / sc, { ...of, hair: of.hair === 'pony' ? 'bob' : of.hair }, P, C);
  blob(g, () => { g.beginPath(); g.moveTo(-70, shY + 70); g.quadraticCurveTo(-66, shY + 6, -26, shY - 6); g.lineTo(26, shY - 6); g.quadraticCurveTo(66, shY + 6, 70, shY + 70); g.closePath(); }, col, P);
  if (top === 'hoodie') { blob(g, () => { g.beginPath(); g.ellipse(0, shY - 2, 34, 12, 0, 0, 7); }, shade(col, -0.22), P, 2.4); for (const dx of [-10, 10]) { g.strokeStyle = '#f4f4f4'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(dx, shY + 6); g.lineTo(dx * 1.2, shY + 34); g.stroke(); circle(g, dx * 1.2, shY + 36, 2.6, '#e8e8e8'); } }
  if (top === 'suit') { g.fillStyle = '#f2efe6'; g.beginPath(); g.moveTo(-12, shY - 4); g.lineTo(12, shY - 4); g.lineTo(0, shY + 40); g.closePath(); g.fill(); g.strokeStyle = of.tie || '#2a5ac8'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, shY); g.lineTo(0, shY + 36); g.stroke(); }
  if (top === 'gown') { g.fillStyle = alpha('#fff', 0.5); for (let k = 0; k < 7; k++) circle(g, -24 + k * 8, shY + 6 + Math.abs(k - 3) * 2, 2, '#e8e0f0'); }
  g.restore();
  // rim crescent
  g.save(); g.beginPath(); g.arc(0, 0, R + R * 0.07, 0, Math.PI * 2); g.arc(side * R * 0.08, R * 0.02, R, 0, Math.PI * 2, true); g.fillStyle = rc; g.fill('evenodd'); g.restore();
  headDraw(g, [0, 0], R, of, { ...o, rimColor: rc }, P, C, true);
  g.restore();
}
