// lib/director.js — data-driven shots. auto(id, spec) draws a shot from a compact spec:
//  set, cam, cast (who/where/pose/expression keyed to words), tags (standards holograms), meter, face close-ups,
//  props (tables, benches, desks), fx, and the shot's speech bubbles (auto-anchored to the speakers' heads, mouths synced).
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, prog, key, clamp, lerp, shake, talkAmount, wordTime, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, measure, FONTS, S, linGrad } from '/engine/core.js';
import { POSES, posesAt, breathe, walkPose } from '/engine/rig2d.js';
import { drawToon as drawFigure, toonFace as bigFace, toonHead as headPos, toonHand } from './toon.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { toScreen, bubbles, holoTags, shimmer, nameTag, thoughtCloud, speechBubble, SPEAKER_COLORS } from './comic.js';
import * as SETS from '../sets/sets.js';
import * as SETS2 from '../sets/sets2.js';
import * as SETS3 from '../sets/sets3.js';
import { wanted } from './wanted.js';
import { drawHud } from './hud.js';
import * as SETS4 from '../sets/sets4.js';
import * as C from '../cast.js';

export const SETFN = { ...SETS.SETFN, ...SETS2.SETFN2, ...SETS3.SETFN3, ...SETS4.SETFN4 };
export const OUTFIT = { ...C, X: { top: 'none', head: 'none' } };
const SCALE = {};
export const ALIAS = C.ALIAS;

// time key: number = seconds into the shot, 'word' = when that word is spoken (inside the shot), 'word+0.3' with offset
export function tk(v, info) {
  if (typeof v === 'number') return v;
  const m = String(v).match(/^(.*?)([+-][\d.]+)?$/); const w = wordTime(m[1], info.shot.start - 0.25);
  return (w == null ? 0 : w - info.shot.start) + (m[2] ? +m[2] : 0);
}
const keyed = (spec, t, info, fallback) => {
  if (spec == null) return fallback; if (!Array.isArray(spec) || !Array.isArray(spec[0])) return spec;
  let cur = spec[0][1]; for (const [k, v] of spec) if (t >= tk(k, info)) cur = v; return cur;
};
function poseAt(spec, t, info) {
  if (!spec) return POSES.stand; if (typeof spec === 'string') return POSES[spec] || POSES.stand; if (!Array.isArray(spec)) return spec;
  return posesAt(t, spec.map(([k, p]) => [tk(k, info), typeof p === 'string' ? POSES[p] || POSES.stand : p]), 0.3);
}
export const P = {   // extra poses
  hip: { ...POSES.stand, eF: [22, -128], hF: [12, -104], eB: [-18, -128], hB: [-6, -104] },
  heart: { ...POSES.stand, eF: [18, -140], hF: [8, -160] },
  mouth: { ...POSES.stand, eF: [24, -160], hF: [20, -196] },
  faceHands: { ...POSES.stand, head: [10, -196], eF: [30, -160], hF: [22, -196], eB: [24, -160], hB: [16, -192] },
  lean: { ...POSES.stand, head: [24, -200], sh: [12, -170], eF: [36, -140], hF: [52, -150] },
  pat: { ...POSES.stand, eF: [30, -170], hF: [62, -176] },
  laugh: { ...POSES.stand, head: [-4, -210], sh: [-3, -175], eF: [14, -130], hF: [10, -110], eB: [-14, -128], hB: [-4, -108] },
  bend: { ...POSES.stand, head: [6, -200], eF: [34, -170], hF: [54, -186], eB: [-4, -134], hB: [-6, -100] },
  pinch: { ...POSES.stand, eF: [24, -164], hF: [18, -200], eB: [-24, -130], hB: [-40, -150] },
  throw: { ...POSES.stand, eF: [-10, -200], hF: [-30, -236] },
  hold: { ...POSES.stand, eF: [24, -140], hF: [44, -150] },
  coverMouth: { ...POSES.sit, eF: [24, -150], hF: [16, -172] },
  sitFaceHands: { ...POSES.sit, head: [12, -168], eF: [36, -130], hF: [22, -166], eB: [28, -130], hB: [14, -162] },
  sitLaugh: { ...POSES.sitBack, eF: [10, -110], hF: [16, -90] },
  sitLean: { ...POSES.sit, head: [22, -176], sh: [10, -144] },
  sitRead: { ...POSES.sit, eF: [24, -114], hF: [40, -124], eB: [18, -114], hB: [34, -126] },
  sitPoint: { ...POSES.sit, eF: [30, -150], hF: [62, -156] },
  sitRaise: { ...POSES.sit, eF: [16, -180], hF: [18, -220] },
  sitHead: { ...POSES.sit, head: [14, -172], eF: [30, -150], hF: [24, -182] },
};

// heads of the cast in screen space (for bubbles/tags)
function castNodes(g, t, info, spec, cam, GY, M) {
  const light = spec.light ?? -1, out = {};
  const list = (spec.cast || []).map((c, i) => {
    const name = c.c, base = OUTFIT[name] || OUTFIT.X, who = c.as || ALIAS[name] || name;
    const sc = (c.s ?? spec.s ?? V(2.2, 2.3)) * (SCALE[name] || 1);
    let x = E.W / 2 + (c.x || 0), y = GY + (c.y || 0);
    let pose;
    if (c.walk) { const [x0, x1, t0 = 0, t1 = info.dur] = c.walk; const k = prog(t, tk(t0, info), tk(t1, info)); x = E.W / 2 + lerp(x0, x1, k); pose = k > 0 && k < 1 ? walkPose(t * Math.PI * 2 * (c.run ? 1.6 : 0.9), { run: !!c.run }) : poseAt(c.pose, t, info); }
    else pose = poseAt(c.pose, t, info);
    if (c.nod) { const d = Math.max(0, Math.sin(t * 6 + i)) * 8; pose = { ...pose, head: [pose.head[0] + d * 0.4, pose.head[1] + d] }; }
    if (c.shake) { const d = Math.sin(t * 9) * 5; pose = { ...pose, head: [pose.head[0] + d, pose.head[1]] }; }
    if (c.bounce) { const d = Math.abs(Math.sin(t * 9)) * 10; pose = { ...pose, head: [pose.head[0], pose.head[1] - d], sh: [pose.sh[0], pose.sh[1] - d * 0.6] }; }
    if (!c.walk && !c.still && !spec.freeze) pose = breathe(pose, t, c.hold ? 0.5 : 1, i * 1.9);
    if (c.wiggle) { const w = Math.sin(t * 11 + i) * 10; pose = { ...pose, fF: [pose.fF[0] + w, pose.fF[1] - Math.abs(w) * 0.6], fB: [pose.fB[0] - w, pose.fB[1] - Math.abs(w) * 0.4], hB: [pose.hB[0] - w * 0.5, pose.hB[1] + w * 0.5] }; }
    const talkB = (info.bubbles || []).filter(b => b.who === who);
    const talk = talkB.reduce((a, b) => Math.max(a, talkAmount(info.globalT, b.at - 0.02, b.to + 0.05)), 0);
    if (c.xk) x = E.W / 2 + key(t, c.xk.map(([kk, v]) => [tk(kk, info), v]));
    if (c.yk) y = GY + key(t, c.yk.map(([kk, v]) => [tk(kk, info), v]));
    const o = { x, y, s: sc, facing: keyed(c.f, t, info, 1), outfit: c.outfit || base, pose, expr: keyed(c.e, t, info, 'neutral'), talk, look: keyed(c.look, t, info, undefined), prop: c.prop, rot: c.rot, dim: c.dim, alpha: c.alpha,
      blink: ((t + i * 0.9) % (2.9 + i * 0.4)) > (2.8 + i * 0.4), rim: { color: M.rim, dir: c.rim || [light * 0.75, -0.6], w: 4.5 }, trail: c.trail };
    return { c, o, who, depth: c.d ?? 1 };
  });
  // held figures: { c:'BUG', hold:'HAILEY', dx, dy, pose, e, look, f }  -> sits at the holder's near hand
  list.forEach(n => { if (!n.c.hold) return; const h = list.find(m => m.c.c === n.c.hold || m.who === n.c.hold); if (!h) return;
    const [hx, hy] = toonHand(h.o, n.c.hand || 'F'); n.o = { ...n.o, atHip: [hx + (n.c.dx || 0) * h.o.facing, hy + (n.c.dy ?? -6)], facing: keyed(n.c.f, t, info, h.o.facing), shadow: false, rim: { ...n.o.rim, w: 3 } };
    n.depth = h.depth; n.heldBy = h; h.held = n; });
  return list;
}

function drawCast(g, list, cam, blurFg = {}) {
  for (const n of list.filter(n => n.depth <= 1.2 && !!n.c.behind === !!blurFg.behind)) layer(g, cam, n.depth, (g) => { if (n.heldBy) return; drawFigure(g, n.o); if (n.held) { drawFigure(g, n.held.o); drawFigure(g, { ...n.o, only: 'nearArm' }); } });
}
function headScreen(n, cam) { const [x, y, r] = headPos(n.o); const s = toScreen(cam, n.depth, x, y); return [s[0], s[1], r * n.o.s * s[2]]; }

// ---- FX helpers keyed by name ----
const FXS = {
  stars(g, t, h, o = {}, info) { const ks = Array.isArray(o.n) ? o.n : [[0, o.n ?? 1]]; let n = ks[0][1], prev = n, at = null;
    for (const [kk, v] of ks) { const tt = info ? tk(kk, info) : kk; if (t < tt) break; if (v > prev) at = tt; prev = v; n = v; }
    if (o.pop != null && at == null) at = o.pop;
    const face = h[3] === 'face', hr = face ? h[4] : h[2] / 4.1, hy = face ? h[5] : h[1];
    g.save(); g.globalAlpha *= typeof o.a === 'function' ? o.a(t) : (o.a ?? 1); wanted(g, h[0] + (o.dx || 0), hy - hr * (o.dy ?? (face ? 1.42 : 2.7)), o.R ?? Math.max(18, hr * (face ? 0.14 : 0.55)), n, t, { slots: o.slots, popT: at != null ? t - at : null, flash: o.flash ?? n >= 3, seed: o.seed }); g.restore(); },
  rings(g, t, h) { FX.rings(g, h[0], h[1], t, { r0: h[2] * 1.4, r1: h[2] * 3.6, a: 0.4 }); },
  stink(g, t, h) { g.save(); for (let k = 0; k < 5; k++) { const ph = (t * 0.6 + k / 5) % 1; g.strokeStyle = alpha('#9ac84a', 0.55 * Math.sin(ph * Math.PI)); g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; const x = h[0] - 90 + k * 45 + Math.sin(u * 8 + t * 4 + k) * 12, y = h[1] + 140 - u * 260 - ph * 120; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore(); },
  laugh(g, t, h, o) { const r = (k) => ((k * 9301 + 49297) % 233280) / 233280; for (let k = 0; k < (o?.n || 6); k++) { const ph = (t * 0.9 + r(k)) % 1; text(g, k % 2 ? 'HA!' : 'HAHA', h[0] + (r(k + 3) - 0.5) * E.W * 0.8, h[1] - ph * 160 + r(k + 7) * 200, { size: 34 + r(k + 1) * 30, color: S().ui.gold, alpha: Math.sin(ph * Math.PI) * 0.9, glow: 12, glowColor: 'rgba(255,180,60,.6)', font: FONTS.title }); } },
  sweat(g, t, h) { const ph = (t * 1.5) % 1; g.fillStyle = '#9fd8ff'; g.beginPath(); g.ellipse(h[0] - h[2] * 0.9, h[1] - h[2] * 0.3 + ph * 30, 7, 11, 0, 0, 7); g.fill(); },
  hearts(g, t, h) { for (let k = 0; k < 6; k++) { const ph = (t * 0.6 + k / 6) % 1, x = h[0] + Math.sin(k * 2.3 + t * 2) * 50, y = h[1] - h[2] - ph * 160; heart(g, x, y, 14 + 6 * Math.sin(ph * 3), alpha('#ff7aa8', Math.sin(ph * Math.PI))); } },
  shimmer(g, t, h) { shimmer(g, t, h[0], h[1] - h[2], { h: 160 }); },
  exclaim(g, t, h, o) { const k = ease.outBack(prog(t, o?.at || 0, (o?.at || 0) + 0.3)); if (k <= 0) return; g.save(); g.translate(h[0] + h[2] * 0.5, h[1] - h[2] * 2.4); g.scale(k, k); text(g, o?.str || '!', 0, 0, { size: 90, color: S().ui.gold, glow: 20, glowColor: 'rgba(255,190,60,.8)' }); g.restore(); },
  question(g, t, h, o) { FXS.exclaim(g, t, h, { ...o, str: '?' }); },
  zzz(g, t, h) { for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; text(g, 'z', h[0] + 30 + ph * 60, h[1] - 40 - ph * 120, { size: 30 + ph * 30, color: '#cfe0ff', alpha: Math.sin(ph * Math.PI) }); } },
  speed(g, t) { FX.speedLines(g, t, { count: 50, a: 0.2 }); },
  sparkle(g, t, h) { FX.sparkle(g, h[0] + 40, h[1] - 10, 18, '#bfe6ff', 0.6 + 0.3 * Math.sin(t * 9)); },
};
export function heart(g, x, y, s, c) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + s * 0.9); g.bezierCurveTo(x - s * 1.6, y - s * 0.2, x - s * 0.6, y - s * 1.3, x, y - s * 0.4); g.bezierCurveTo(x + s * 0.6, y - s * 1.3, x + s * 1.6, y - s * 0.2, x, y + s * 0.9); g.fill(); }

// ---- the match meter ----
export function meter(g, globalT, o) {
  const { x, y, label = 'MATCH CHANCE', pct, at, from = 0, w = 420, color = null, size = 1 } = o;
  const age = globalT - at; if (age < -0.05) return; const ui = S().ui;
  const p = ease.out(prog(age, 0, 1.1)), v = lerp(from, pct, p), c = color || (pct >= 50 ? '#5fd39a' : pct >= 5 ? ui.gold : ui.accent), a = clamp(age / 0.2);
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(size, size);
  rr(g, -w / 2 - 20, -46, w + 40, 100, 20); g.fillStyle = 'rgba(10,14,28,.78)'; g.fill(); g.strokeStyle = alpha(c, 0.7); g.lineWidth = 2.5; g.stroke();
  text(g, label, -w / 2, -20, { size: 22, color: alpha(ui.cream, 0.8), font: FONTS.ui, weight: 900, align: 'left', spacing: 2 });
  const vs = pct < 1 ? v.toFixed(2) + '%' : Math.round(v) + '%'; text(g, vs, w / 2, -18, { size: 40, color: c, font: FONTS.ui, weight: 900, align: 'right', glow: 14, glowColor: alpha(c, 0.7) });
  rr(g, -w / 2, 16, w, 18, 9); g.fillStyle = alpha(c, 0.15); g.fill(); rr(g, -w / 2, 16, Math.max(12, w * Math.max(v, 0.6) / 100), 18, 9); g.fillStyle = c; g.fill();
  g.restore();
}

// ---- main ----
const hudOf = (g, t, info) => { const h = info.shot && info.shot.params && info.shot.params.hud; if (h) drawHud(g, t, info, h); };
export function auto(id, spec) {
  if (spec.kind === '3d') return registerShot(id, spec);
  if (spec.draw) return registerShot(id, { draw: (g, t, info) => { spec.draw(g, t, info); hudOf(g, t, info); if (spec.bubbles !== false) bubbles(g, info, { _: { at: [E.W * 0.8, E.H * 0.88], side: -1 }, ...(spec.anchors || {}) }); } });
  registerShot(id, { draw: (g, t, info) => { direct(g, t, info, spec); hudOf(g, t, info); } });
}

export function direct(g, t, info, spec) {
  const d = info.dur, k = ease.inOut(t / d), cs = spec.cam || {};
  const rng2 = (v, def) => Array.isArray(v) ? lerp(v[0], v[1], k) : (v ?? def);
  let cam = { z: rng2(cs.z, 1 + 0.06 * k), x: rng2(cs.x, (spec.dir ?? 1) * 40 * k - 20), y: rng2(cs.y, 0), r: cs.r || 0 };
  if (cs.shake) { const st = tk(cs.shake[0], info), amp = cs.shake[1] ?? 10; if (t > st) { const [sx, sy] = shake(t, amp * Math.max(0, 1 - (t - st) / 0.8), 9); cam.x += sx; cam.y += sy; } }
  const setFn = SETFN[spec.set] || SETFN.void; const tt = spec.freeze ? tk(spec.freeze, info) + (t - tk(spec.freeze, info)) * 0.02 : t;
  const T = spec.freeze && t < tk(spec.freeze, info) ? t : tt;
  // ---------- FACE close-up ----------
  if (spec.face) {
    const f = spec.face, bgCam = { ...cam, z: 1.25 };
    blurLayer(g, 14, (g) => setFn(g, T, bgCam, spec.setOpt || {}), null); veil(g, '#120a14', 0.35);
    FX.dust(g, t, { count: 26, a: 0.3, seed: 5 });
    const M = mood(spec.setOpt?.mood || defaultMood(spec.set)), r = (f.r ?? V(300, 330)) * (1 + (f.push ?? 0.05) * k);
    const cx = E.W / 2 + (f.x ?? V(200, 0)) * (spec.flip ? -1 : 1), cy = E.H * V(0.6, 0.55) + (f.y || 0);
    let [sx, sy] = cs.shake && t > tk(cs.shake[0], info) ? shake(t, (cs.shake[1] ?? 14) * Math.max(0, 1 - (t - tk(cs.shake[0], info)) / 0.8), 9) : [0, 0];
    const who = f.as || ALIAS[f.c] || f.c, talkB = (info.bubbles || []).filter(b => b.who === who);
    const talk = talkB.reduce((a, b) => Math.max(a, talkAmount(info.globalT, b.at - 0.02, b.to + 0.05)), 0);
    if (spec.under) spec.under(g, t, info, { cx, cy, r });
    bigFace(g, cx + sx, cy + sy, r, { outfit: f.outfit || OUTFIT[f.c], expr: keyed(f.e, t, info, 'neutral'), look: keyed(f.look, t, info, undefined), talk, blink: (t % 3.3) > 3.18, rimColor: M.rim, rimSide: f.x != null && f.x < 0 ? -1 : 1, tilt: (f.tilt || 0) + 0.025 * Math.sin(t * 1.1) });
    if (spec.fx) spec.fx.forEach(fx => { const [nm, , o] = fx; FXS[nm]?.(g, t, [cx, cy - r * 0.3, r * 0.4, 'face', r, cy], o, info); });
    const side = cx > E.W / 2 ? -1 : 1, anchors = { [who]: { at: [cx + side * r * 0.75, cy - r * 0.3], side } };
    Object.assign(anchors, offAnchors(spec));
    if (spec.tags) tagsFor(g, info, spec.tags, [cx, cy - r * 1.05], t);
    if (spec.over) spec.over(g, t, info, { cx, cy, r, cam });
    SETS.grade(g, spec.grade, t, 1);
    bubbles(g, info, anchors, spec.bubbleOpt || {});
    return;
  }
  // ---------- staged shot ----------
  const { GY, M } = setFn(g, T, cam, spec.setOpt || {});
  if (spec.crowd && SETS.crowdAt) SETS.crowdAt(g, T, cam, spec.crowd.d ?? 0.88, M, spec.crowd.list.map(p => ({ ...p, x: E.W / 2 + p.x, y: GY + (p.y || -8) })));
  const list = castNodes(g, T, info, spec, cam, GY, M);
  if (spec.under) layer(g, cam, 1, (g) => spec.under(g, t, info, { cam, GY, M }));
  drawCast(g, list, cam, { behind: true });
  // props behind the cast
  (spec.props || []).filter(p => p.behind).forEach(p => prop(g, cam, GY, M, p, T));
  drawCast(g, list, cam);
  (spec.props || []).filter(p => !p.behind).forEach(p => prop(g, cam, GY, M, p, T));
  if (spec.world) layer(g, cam, 1, (g) => spec.world(g, t, info, { GY, M, list }));
  const heads = {}; list.forEach((n, i) => { const h = headScreen(n, cam); heads['#' + i] = h; if (!heads[n.who]) heads[n.who] = h; if (!heads[n.c.c]) heads[n.c.c] = h; });
  // foreground blurred elements
  (spec.fg || []).forEach(f => blurLayer(g, f.blur ?? 10, (g) => f.draw ? f.draw(g, t, { GY, M }) : drawFigure(g, { x: E.W / 2 + f.x, y: GY + (f.y ?? 420), s: f.s ?? 3.4, facing: f.f ?? 1, outfit: OUTFIT[f.c] || OUTFIT.X, pose: poseAt(f.pose, t, info), rim: { color: M.rim, dir: [-(f.f ?? 1) * 0.6, -0.6], w: 7 }, facingNoFace: true, shadow: false, expr: f.e || 'neutral' }), cam, f.d ?? 1.6));
  if (spec.freeze && t >= tk(spec.freeze, info)) { veil(g, '#7fb8ff', 0.12, 'source-over'); FX.drops(g, t, { count: 60, rMin: 2, rMax: 9, seed: 7 }); UI.badge(g, { str: 'TIME: PAUSED', color: '#bfe6ff', size: V(32, 40), y: V(110, 160) }); }
  (spec.fx || []).forEach(([nm, whoKey, o]) => { const st = o?.from != null ? tk(o.from, info) : 0; if (t < st) return; const h = heads[whoKey] || [E.W / 2, E.H / 2, 40]; FXS[nm]?.(g, t - st, h, o, info); });
  if (spec.tags) (Array.isArray(spec.tags) ? spec.tags : [spec.tags]).forEach(tg => tagsFor(g, info, tg, heads[tg.on] || [E.W / 2, E.H * 0.4, 40], t));
  if (spec.meter) (Array.isArray(spec.meter) ? spec.meter : [spec.meter]).forEach(m => { const h = heads[m.on] || [E.W / 2, E.H * 0.4, 40]; meter(g, info.globalT, { x: m.x != null ? E.W / 2 + m.x : h[0], y: m.y != null ? m.y : h[1] - h[2] - 120, label: m.label, pct: m.pct, from: m.from ?? 0, at: info.shot.start + tk(m.at ?? 0, info), size: m.size ?? 1 }); });
  if (spec.name) nameTag(g, t, { x: V(140, 90), y: E.H - V(200, 520), str: spec.name[0], sub: spec.name[1], start: 0.15, dur: d, color: spec.name[2] || S().ui.gold });
  if (spec.over) spec.over(g, t, info, { cam, GY, M, heads });
  SETS.grade(g, spec.grade, t, 1);
  const anchors = {}; for (const [w, h] of Object.entries(heads)) anchors[w] = { at: [h[0] + (h[0] < E.W / 2 ? 1 : -1) * 0, h[1] - h[2] * 0.6], side: h[0] < E.W / 2 ? 1 : -1 };
  Object.assign(anchors, offAnchors(spec));
  bubbles(g, info, anchors, spec.bubbleOpt || {});
}
function offAnchors(spec) { const a = {}; for (const [w, v] of Object.entries(spec.off || {})) a[w] = { at: [E.W / 2 + v[0], v[1]], side: v[2] ?? (v[0] < 0 ? 1 : -1) }; return a; }
function defaultMood(set) { return SETS4.MOODS4[set] || SETS3.MOODS3[set] || SETS.MOODS[set] || SETS2.MOODS2[set] || 'interiorWarm'; }
// tags: { on, items: [[str, timeKey, opts]], tone, dx, dy, all, out }
function tagsFor(g, info, tg, h, t) {
  const items = tg.items.map(([str, at, o]) => ({ str, at: tg.all ? info.shot.start - 1 : info.shot.start + tk(at ?? 0, info), tone: (o && o.tone) || tg.tone || 'gold', ...(o || {}),
    check: o?.check != null ? info.shot.start + tk(o.check, info) : undefined, cross: o?.cross != null ? info.shot.start + tk(o.cross, info) : undefined,
    alpha: o?.gone != null ? clamp(1 - (t - tk(o.gone, info)) / 0.4) : 1 }));
  const n = items.length, sz = tg.size ?? V(50, 54);
  const x = tg.x != null ? E.W / 2 + tg.x : h[0] + (tg.dx ?? 0), y = tg.y != null ? tg.y : h[1] - h[2] - (tg.dy ?? 100) - n * (sz * 1.55 + 16);
  const outT = tg.out != null ? tk(tg.out, info) - t : 99;
  holoTags(g, info.globalT, { x, y: Math.max(V(80, 120), y), items, head: tg.lead === false ? null : [h[0], h[1] - h[2] - 10], size: sz, out: outT });
}
// props: { type: 'cafTable'|'desk'|'bench'|'kTable'|'busSeat', x, w, behind }
function prop(g, cam, GY, M, p, t = 0) {
  const x = E.W / 2 + (p.x || 0);
  if (p.type === 'fn') layer(g, cam, p.d ?? 1, (g) => p.draw(g, GY, M, t));
}

// ---------- full-screen card kinds ----------
// phone notification: lines = [title, body, ...]; tone
export function phoneCard(g, t, info, o) {
  const { title = 'NEW ABILITY UNLOCKED', body = [], tone = '#7fe3d8', set = 'void', setOpt = {}, extra } = o;
  const cam = { z: 1.2 + 0.05 * t / info.dur, x: 0 };
  blurLayer(g, 14, (g) => (SETFN[set] || SETFN.void)(g, t, cam, setOpt)); veil(g, '#0a0812', 0.45);
  const buzz = t < 0.5 ? Math.sin(t * 90) * 6 * (1 - t / 0.5) : 0;
  const pw = V(560, 700), ph = V(900, 1120), px = E.W / 2 - pw / 2 + buzz, py = E.H / 2 - ph / 2 + V(60, 80) + (1 - ease.out(prog(t, 0, 0.4))) * 200;
  g.save(); glow(g, E.W / 2, E.H / 2, 700, tone, 0.18);
  // hand
  g.fillStyle = S().ink; rr(g, px - 50, py + ph * 0.55, pw + 100, ph, 120); g.fill();
  rr(g, px - 14, py - 14, pw + 28, ph + 28, 64); g.fillStyle = '#0c0c14'; g.fill(); rr(g, px, py, pw, ph, 52); g.fillStyle = linGrad(g, 0, py, 0, py + ph, ['#141a30', '#0c1020']); g.fill();
  text(g, '9:41', px + 60, py + 50, { size: 26, color: '#cfd8f0', font: FONTS.ui, weight: 900, align: 'left' });
  // notification card
  const k = ease.outBack(prog(t, 0.25, 0.7)); g.save(); g.translate(E.W / 2 + buzz, py + ph * 0.36); g.scale(k, k);
  const cw = pw - 60, chh = 190 + body.length * 56; rr(g, -cw / 2, -chh / 2, cw, chh, 30); g.fillStyle = 'rgba(28,34,58,.96)'; g.fill(); g.strokeStyle = alpha(tone, 0.9); g.lineWidth = 3; g.shadowColor = tone; g.shadowBlur = 24; g.stroke(); g.shadowBlur = 0;
  rr(g, -cw / 2 + 30, -chh / 2 + 28, 64, 64, 16); g.fillStyle = tone; g.fill(); heart(g, -cw / 2 + 62, -chh / 2 + 64, 16, '#0c1020');
  text(g, title, -cw / 2 + 112, -chh / 2 + 60, { size: Math.min(34, (cw - 140) / Math.max(1, title.length * 0.62)), color: tone, font: FONTS.title, align: 'left', spacing: 1.5 });
  body.forEach((ln, i) => { const at = typeof ln === 'string' ? 0.6 + i * 0.5 : Math.min(tk(ln[1], info), info.dur * 0.4 + i * 0.3); const s2 = typeof ln === 'string' ? ln : ln[0]; const a = clamp((t - at) / 0.3); if (a > 0) text(g, s2, 0, -chh / 2 + 140 + i * 56, { size: 34, color: '#f4efe6', font: FONTS.ui, weight: 900, alpha: a }); });
  // xp bar
  const xp = ease.inOut(prog(t, 0.6, 2.2)); rr(g, -cw / 2 + 30, chh / 2 - 34, cw - 60, 12, 6); g.fillStyle = alpha(tone, 0.2); g.fill(); rr(g, -cw / 2 + 30, chh / 2 - 34, (cw - 60) * xp, 12, 6); g.fillStyle = tone; g.fill();
  g.restore();
  if (extra) extra(g, t, info, { px, py, pw, ph });
  g.restore();
  FX.rings(g, E.W / 2, py + ph * 0.36, t, { r0: 200, r1: 520, a: 0.12 * clamp(1 - t / 1.5) });
}
// scoreboard of rows (label, value, pct, timeKey)
export function board(g, t, info, o) {
  const { title, rows, set = 'void', setOpt = {}, sub } = o;
  const cam = { z: 1.2, x: 30 * Math.sin(t * 0.3) };
  blurLayer(g, 14, (g) => (SETFN[set] || SETFN.void)(g, t, cam, setOpt)); veil(g, '#0a0812', 0.5);
  const ui = S().ui, cw = V(1300, 940), ch = 200 + rows.length * 120, cx = E.W / 2 - cw / 2, cy = E.H / 2 - ch / 2;
  const aIn = ease.out(prog(t, 0, 0.35)); g.save(); g.globalAlpha *= aIn;
  rr(g, cx, cy, cw, ch, 28); g.fillStyle = 'rgba(14,20,38,.94)'; g.fill(); g.strokeStyle = alpha(ui.gold, 0.35); g.lineWidth = 2.5; g.stroke();
  text(g, title, cx + 70, cy + 80, { size: V(46, 48), color: ui.gold, font: FONTS.title, align: 'left', spacing: 3, glow: 14, glowColor: alpha(ui.gold, 0.5) });
  if (sub) text(g, sub, cx + 72, cy + 126, { size: 24, color: ui.sub, font: FONTS.ui, weight: 900, align: 'left', spacing: 2 });
  rows.forEach((r, i) => {
    const at = tk(r.at ?? 0.3 + i * 0.4, info), a = clamp((t - at) / 0.25); if (a <= 0) return;
    const y = cy + 190 + i * 120, p = ease.out(prog(t, at, at + 0.9));
    if (r.color) circle(g, cx + 92, y, 20, r.color);
    text(g, r.label, cx + 130, y, { size: 40, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left', alpha: a });
    const bw = cw - 760, bx = cx + 470; rr(g, bx, y - 12, bw, 24, 12); g.fillStyle = alpha('#ffffff', 0.08); g.fill();
    if (r.pct != null) { const c = r.pct >= 50 ? '#5fd39a' : r.pct >= 3 ? ui.gold : ui.accent; rr(g, bx, y - 12, Math.max(14, bw * (r.pct / 100) * p * (r.scale || 1)), 24, 12); g.fillStyle = c; g.fill();
      const v = r.pct * p; text(g, r.text || (r.pct < 1 ? v.toFixed(2) : Math.round(v)) + '%', cx + cw - 70, y, { size: 48, color: c, font: FONTS.ui, weight: 900, align: 'right', glow: 14, glowColor: alpha(c, 0.6), alpha: a }); }
    if (r.mark) { const ok = r.mark === 'yes'; const k2 = ease.outBack(prog(t, at + 0.2, at + 0.5)); g.save(); g.translate(cx + cw - 110, y); g.scale(k2, k2); circle(g, 0, 0, 30, ok ? '#5fd39a' : ui.accent); if (ok) seg(g, [[-13, 0], [-3, 11], [15, -11]], 7, '#fff'); else { seg(g, [[-11, -11], [11, 11]], 7, '#fff'); seg(g, [[11, -11], [-11, 11]], 7, '#fff'); } g.restore(); }
  });
  g.restore();
  if (o.after) o.after(g, t, info, { cx, cy, cw, ch });
}
