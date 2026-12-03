// shots/01_coldopen.js — s001–s010: Alex in the hallway, Britney's three glowing words, her rant, Alex's look.
import { E, V, registerShot, mood, layer, blurLayer, veil, ease, prog, key, clamp, lerp, shake, talkAmount, wordTime, seg, circle, rr, glow, alpha, shade, mix, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose, bigFace, headPos } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { hallway, extras } from '../sets/hallway.js';
import { toScreen, bubbles, holoTags, shimmer, nameTag, thoughtCloud, hatchback } from '../lib/comic.js';
import { ALEX, BRITNEY } from '../cast.js';

const FRIEND_A = { top: 'none', head: 'ponytail' }, FRIEND_B = { top: 'none', head: 'bun' };
const HIP = { ...POSES.stand, eF: [22, -128], hF: [12, -104], eB: [-18, -128], hB: [-6, -104] };       // hands on hips
const HEART = { ...POSES.stand, eF: [18, -140], hF: [8, -160] };                                     // hand on heart
const FLIP = { ...POSES.stand, eF: [20, -196], hF: [-6, -214], head: [5, -206] };                     // hair flip
const rimOf = (M, dir = [-0.7, -0.6]) => ({ color: M.rim, dir, w: 4.5 });
// Britney's three words, keyed to the real word times (fallback offsets if a word is missing)
function britTags(after) {
  const t1 = wordTime('rich', after) ?? after + 0.5, t2 = wordTime('6', t1) ?? t1 + 0.8, t3 = wordTime('muscular', t2) ?? t2 + 1.5;
  return [{ str: 'RICH', at: t1 }, { str: `6'5"`, at: t2 }, { str: 'MUSCULAR', at: t3 }];
}
const BG_STUDENTS = (GY) => [
  { x: E.W / 2 - 900, y: GY - 6, s: 0.82, f: 1, walk: 1, ph: 0.1 }, { x: E.W / 2 + 980, y: GY - 6, s: 0.8, f: -1, walk: -1, ph: 0.5, head: 'cap' },
  { x: E.W / 2 - 120, y: GY - 8, s: 0.78, f: -1, pose: 'phone', ph: 0.3, head: 'ponytail' }, { x: E.W / 2 + 560, y: GY - 8, s: 0.8, f: 1, pose: 'talk', ph: 0.8, head: 'curly' },
  { x: E.W / 2 + 660, y: GY - 8, s: 0.82, f: -1, pose: 'crossArms', ph: 0.6 } ];

// ---------- s001 · 3D fly-through behind Alex ----------
registerShot('s001', {
  kind: '3d',
  init(T) {
    const M = mood('interiorWarm'), st = T.stage({ mood: 'interiorWarm', fov: V(46, 62), fog: [8, 40], keyPos: [6, 6, 4], keyIntensity: 2.2, ambient: 1.7, sky: M.dark });
    const { THREE } = T, L = 60;
    st.add(T.ground(8, L * 2, M.floor, T.tiles(shade(M.floor, 0.1), 6, [3, 40])));
    const ceil = T.plane(8, L * 2, shade(M.dark, -0.2)); ceil.rotation.x = Math.PI / 2; ceil.position.y = 3.6; st.add(ceil);
    // left wall: lockers in two tones + notice boards
    const lockA = shade(mix(M.wall, M.sky[0], 0.35), -0.15), lockB = shade(mix(M.wall, M.sky[0], 0.5), -0.25);
    st.add(T.box(0.2, 3.6, L * 2, shade(M.wall, -0.2), -3.1, 1.8, -L / 2));
    for (let i = 0; i < 120; i++) st.add(T.box(0.25, 1.9, 0.48, i % 2 ? lockA : lockB, -2.92, 0.95, 4 - i * 0.5));
    for (let i = 0; i < 14; i++) { const nb = T.box(0.05, 0.7, 1.2, '#7a5236', -2.95, 2.5, 2 - i * 4.3); st.add(nb); }
    // right wall: tall sunny windows
    st.add(T.box(0.2, 3.6, L * 2, shade(M.wall, -0.1), 3.1, 1.8, -L / 2));
    for (let i = 0; i < 14; i++) { const w = T.windowPane(1.8, 2.4, { glowColor: M.key, cols: 2, rows: 3, power: 1.25 }); w.position.set(2.98, 1.7, 2 - i * 4.3); w.rotation.y = -Math.PI / 2; st.add(w);
      const s = T.shaft(1.8, 4.5, M.key, 0.06); s.position.set(1.6, 1.2, 2 - i * 4.3); s.rotation.z = -1.0; s.rotation.y = Math.PI / 2; st.add(s); }
    // ceiling lights
    for (let i = 0; i < 20; i++) st.add(T.box(0.9, 0.05, 0.25, T.basic('#fff3dc'), 0, 3.55, 2 - i * 3));
    // students along the corridor
    const extrasList = [[-2.2, -6, 0.6], [2.0, -9, -2.4], [-2.1, -13, 1.2], [1.8, -16, 3.0], [-1.6, -20, 0.2], [2.2, -24, -1.6]];
    for (const [x, z, ry] of extrasList) { const f = T.figure3D({ top: 'none' }, { rim: M.rim, pose: POSES.stand }); f.position.set(x, 0, z); f.rotation.y = ry; st.add(f); }
    const alex = T.figure3D(ALEX, { rim: M.rim, pose: POSES.stand }); alex.rotation.y = Math.PI / 2; st.add(alex);
    return { stage: st, alex };
  },
  draw(s, t, info, T) {
    s.alex.setPose(walkPose(t * Math.PI * 2 * 0.9)); s.alex.position.set(0, 0, -t * 1.25);
    const z = -t * 1.25;
    T.dolly(s.stage.camera, t, [[0, { pos: [0.4, 1.05, z + 2.4], look: [0, 1.2, z - 6] }], [info.dur, { pos: [0.1, 1.5, z + 3.1], look: [0, 1.35, z - 6] }]]);
  },
});

// ---------- s002 · Alex stops, a girl across the hall begins to glow ----------
registerShot('s002', { draw(g, t, info) {
  const cam = { z: 1 + 0.06 * ease.inOut(t / info.dur), x: 30 * ease.inOut(t / info.dur) };
  const { GY, M } = hallway(g, t, cam);
  extras(g, t, cam, 0.95, BG_STUDENTS(GY - 10).slice(0, 4), M, drawFigure, POSES, breathe, walkPose);
  const walking = t < 0.7, ax = E.W / 2 - 430 + Math.min(t, 0.7) * 210;
  const alex = { x: ax, y: GY + 40, s: 1.8, facing: 1, outfit: ALEX, pose: walking ? walkPose(t * Math.PI * 2 * 0.9) : breathe(posesAt(t - 0.7, [[0, 'stand'], [0.15, { ...POSES.stand, head: [8, -212] }]]), t), expr: t > 0.9 ? 'surprised' : 'neutral', look: [0.6, -0.5], rim: rimOf(M) };
  const brit = { x: E.W / 2 + 470, y: GY - 4, s: 1.3, facing: -1, outfit: BRITNEY, pose: breathe(HIP, t, 1, 2), expr: 'smirk', rim: rimOf(M, [0.7, -0.6]) };
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: brit.x - 210, y: GY - 4, s: 1.2, facing: 1, outfit: FRIEND_A, pose: breathe(POSES.phone, t, 1, 4), dim: true, rim: rimOf(M), prop: 'phone' });
    drawFigure(g, brit); drawFigure(g, alex);
    const [hx, hy] = headPos(brit); if (t > 0.6) shimmer(g, t - 0.6, hx, hy - 40, { h: 170 });
  });
}});

// ---------- s003 · low angle on Britney: RICH / 6'5" / MUSCULAR ----------
registerShot('s003', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.1 + 0.08 * k, x: 150 - 60 * k, y: 40 - 30 * k };
  const { GY, M } = hallway(g, t, cam);
  const brit = { x: E.W / 2 + 260, y: GY, s: 1.85, facing: -1, outfit: BRITNEY, pose: breathe(posesAt(t, [[0, HIP], [2.6, FLIP], [3.3, HIP]], 0.3), t), expr: 'smirk', rim: rimOf(M, [0.6, -0.7]), blink: (t % 3.1) > 3.0 };
  layer(g, cam, 1, (g) => drawFigure(g, brit));
  const [hx, hy] = headPos(brit), hs = toScreen(cam, 1, hx, hy);
  shimmer(g, t + 1.4, hs[0], hs[1] - 60, { h: 200 });
  holoTags(g, info.globalT, { x: hs[0] - V(300, 120), y: hs[1] - V(330, 360), items: britTags(info.shot.start - 0.3), head: [hs[0] - 20, hs[1] - 70] });
  // a student crossing close to the lens (blurred)
  blurLayer(g, 12, (g) => drawFigure(g, { x: E.W + 200 - t * 520, y: GY + 380, s: 3.2, facing: -1, outfit: { top: 'none', head: 'cap', headColor: '#2a2430' }, pose: walkPose(t * Math.PI * 2 * 0.9), rim: false, shadow: false }), cam, 1.7);
}});

// ---------- s004 · wide: Britney at her locker with friends, name tag ----------
registerShot('s004', { draw(g, t, info) {
  const cam = { z: 1 + 0.05 * ease.inOut(t / info.dur), x: -60 + 50 * ease.inOut(t / info.dur) };
  const { GY, M } = hallway(g, t, cam);
  extras(g, t, cam, 0.9, BG_STUDENTS(GY - 14), M, drawFigure, POSES, breathe, walkPose);
  const bx = E.W / 2 + 120;
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: bx - 230, y: GY, s: 1.1, facing: 1, outfit: FRIEND_A, pose: breathe(POSES.crossArms, t, 1, 1), expr: 'neutral', rim: rimOf(M), dim: true });
    drawFigure(g, { x: bx + 230, y: GY, s: 1.08, facing: -1, outfit: FRIEND_B, pose: breathe(POSES.holdFront, t, 1, 3), expr: 'surprised', rim: rimOf(M, [0.6, -0.7]), dim: true, prop: 'paper' });
    drawFigure(g, { x: bx, y: GY, s: 1.15, facing: 1, outfit: BRITNEY, pose: breathe(posesAt(t, [[0, 'explain'], [0.7, 'shrug'], [1.4, 'explain']]), t, 1.4), expr: 'angry', rim: rimOf(M) });
    FX.rings(g, bx + 10, GY - 245, t, { r0: 40, r1: 110, a: 0.35 });
  });
  nameTag(g, t, { x: V(140, 90), y: E.H - V(190, 520), str: 'BRITNEY', sub: 'STANDARDS: VERY HIGH', start: 0.15, dur: info.dur, color: '#f29ac0' });
}});

// ---------- s005 · Britney ranting about the 6 ft guy (blueprint thought cloud) ----------
registerShot('s005', { draw(g, t, info) {
  const cam = { z: 1.12 + 0.05 * ease.inOut(t / info.dur), x: 40 };
  const { GY, M } = hallway(g, t, cam);
  const bx = E.W / 2 + 300;
  const brit = { x: bx, y: GY, s: 1.6, facing: -1, outfit: BRITNEY, pose: breathe(posesAt(t, [[0, 'explain'], [0.9, 'shrug'], [1.8, 'talk'], [2.6, 'explain'], [3.4, 'shrug']]), t, 1.5), expr: t > 2.2 ? 'angry' : 'smirk', rim: rimOf(M, [0.6, -0.7]) };
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 - 280, y: GY, s: 1.5, facing: 1, outfit: FRIEND_A, pose: breathe(POSES.stand, t, 1, 1), expr: 'worried', rim: rimOf(M), dim: true, look: [0.4, -0.2] });
    drawFigure(g, { x: E.W / 2 - 470, y: GY, s: 1.45, facing: 1, outfit: FRIEND_B, pose: breathe(POSES.holdFront, t, 1, 3), expr: 'neutral', rim: rimOf(M), dim: true });
    drawFigure(g, brit);
    const [hx, hy] = headPos(brit); FX.rings(g, hx - 10, hy, t, { r0: 50, r1: 130, a: 0.3 });
  });
  const [hx, hy] = headPos(brit), hs = toScreen(cam, 1, hx, hy);
  const t6 = (wordTime('6', info.shot.start) ?? info.shot.start + 2.4) - info.shot.start;
  thoughtCloud(g, t, { x: E.W / 2 - 20, y: V(300, 600), w: 520, h: 330, from: [hs[0] - 60, hs[1] - 80], start: 0.5, color: '#14203a' }, (g, x, y) => {
    UI.blueprint(g, { grid: 36, a: 0.12 });
    UI.lineFigure(g, { x: x - 40, y: y + 120, s: 0.95, color: '#cfe2ff', pose: POSES.relaxed });
    UI.dimension(g, t, { x1: x + 70, y1: y + 120, x2: x + 70, y2: y + 120 - 228, str: '6 FT', start: t6, color: S_gold() });
    if (t > t6 + 0.9) text(g, 'ONLY?!', x - 40, y - 100, { size: 34, color: '#ff8f7a', font: FONTS.title, weight: 700, glow: 12, glowColor: 'rgba(255,80,60,.7)' });
  });
}});
const S_gold = () => '#ffd47e';

// ---------- s006 · FACE: "Like, what am I supposed to do with that?" ----------
function faceBG(g, t, cam, mood_) { blurLayer(g, 14, (g) => hallway(g, t, { ...cam, z: 1.25 }, { mood: mood_ })); veil(g, '#120a14', 0.35); }
registerShot('s006', { draw(g, t, info) {
  const cam = { z: 1, x: 40 * Math.sin(t * 0.4) };
  faceBG(g, t, cam);
  const M = mood('interiorWarm'), b = info.bubbles[0], k = ease.inOut(t / info.dur);
  const cx = E.W / 2 + V(200, 0), cy = E.H * V(0.6, 0.55) - 10 * k, r = V(300, 330) * (1 + 0.05 * k);
  FX.dust(g, t, { count: 30, a: 0.35 });
  bigFace(g, cx, cy, r, { outfit: BRITNEY, expr: t < 1.2 ? 'confused' : 'smirk', look: t < 1.2 ? [0.35, -1] : [0, 0], talk: talkAmount(info.globalT, b.at, b.to + 0.05), rimColor: M.rim, rimSide: 1, tilt: -0.06 + 0.04 * Math.sin(t * 1.3) });
  bubbles(g, info, { BRITNEY: { at: [cx - r * 0.75, cy - r * 0.35], side: -1 } });
}});

// ---------- s007 · friends nod like she survived a tragedy ----------
registerShot('s007', { draw(g, t, info) {
  const cam = { z: 1.15 + 0.06 * ease.inOut(t / info.dur), x: -120 };
  const { GY, M } = hallway(g, t, cam);
  const nod = (ph) => { const p = { ...HEART }; const d = Math.max(0, Math.sin(t * 5.5 + ph)) * 9; p.head = [p.head[0] + d * 0.5, p.head[1] + d]; return p; };
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 - 280, y: GY, s: 1.6, facing: 1, outfit: FRIEND_A, pose: breathe(nod(0), t, 1, 1), expr: 'sad', rim: rimOf(M) });
    const fb = { x: E.W / 2 + 10, y: GY, s: 1.55, facing: 1, outfit: FRIEND_B, pose: breathe({ ...nod(1.2), eF: [26, -170], hF: [30, -196] }, t, 1, 3), expr: 'cry', rim: rimOf(M) };
    drawFigure(g, fb);
    const [hx, hy] = headPos(fb); if (t > 1.2) FX.sparkle(g, hx + 30, hy - 10, 16, '#bfe6ff', 0.7 + 0.3 * Math.sin(t * 9));
  });
  // Britney as a big soft shape in the foreground (OTS-ish)
  blurLayer(g, 10, (g) => drawFigure(g, { x: E.W / 2 + 560, y: hallGY() + 420, s: 3.4, facing: -1, outfit: BRITNEY, pose: breathe(POSES.explain, t, 1.5), rim: false, shadow: false }), cam, 1.6);
  const tg = (wordTime('tragedy', info.shot.start) ?? info.shot.start + 2) - info.shot.start;
  if (t > tg) text(g, 'R.I.P.', E.W / 2 - 120, V(200, 420), { size: V(46, 56), color: '#e8e0f0', font: FONTS.title, alpha: clamp((t - tg) / 0.3) * 0.85, glow: 16, glowColor: 'rgba(200,180,255,.6)', spacing: 6 });
}});
const hallGY = () => E.H * V(0.8, 0.68);

// ---------- s008 · INSERT: "And he drives a Toyota." ----------
registerShot('s008', { draw(g, t, info) {
  const cam = { z: 1.3, x: -200 + 40 * t };
  blurLayer(g, 12, (g) => hallway(g, t, cam)); veil(g, '#140a16', 0.4);
  blurLayer(g, 8, (g) => drawFigure(g, { x: V(260, 200), y: E.H + 260, s: 3.2, facing: 1, outfit: BRITNEY, pose: POSES.explain, rim: { color: mood('interiorWarm').rim, dir: [0.7, -0.6], w: 6 }, shadow: false }));
  const tToy = (wordTime('toyota', info.shot.start) ?? info.shot.start + 0.8) - info.shot.start;
  thoughtCloud(g, t, { x: E.W / 2 + V(260, 0), y: E.H * V(0.55, 0.5), w: 640, h: 400, from: [V(380, 260), E.H * 0.82], start: 0.05, color: '#f4efe6' }, (g, x, y) => {
    const drive = ease.out(prog(t, 0.1, 0.7));
    g.fillStyle = '#d9d2c6'; g.fillRect(x - 400, y + 72, 800, 6);
    hatchback(g, x - 260 + drive * 260, y + 75, 1.15, '#b9b4ac', { sign: ease.outBack(prog(t, tToy + 0.35, tToy + 0.65)), signText: 'UBER' });
    if (t > tToy) text(g, 'TOYOTA', x + 10, y - 170, { size: 34, color: '#3a3240', font: FONTS.ui, weight: 900, spacing: 6, alpha: clamp((t - tToy) / 0.2) });
  });
  bubbles(g, info, { BRITNEY: { at: [V(330, 240), E.H * 0.62], side: 1, o: { lift: V(260, 300) } } });
}});

// ---------- s009 · FACE: "I'm not dating somebody's Uber driver." ----------
registerShot('s009', { draw(g, t, info) {
  const cam = { z: 1, x: -30 * t };
  faceBG(g, t, cam);
  const M = mood('interiorWarm'), b = info.bubbles[0], k = ease.inOut(t / info.dur);
  const cx = E.W / 2 + V(240, 0), cy = E.H * V(0.62, 0.55), r = V(320, 340) * (1.04 - 0.04 * k);
  FX.dust(g, t, { count: 30, a: 0.35, seed: 9 });
  const flip = ease.inOut(prog(t, 1.7, 2.1));
  bigFace(g, cx, cy, r, { outfit: BRITNEY, expr: 'angry', look: [-0.4, 0], talk: talkAmount(info.globalT, b.at, b.to + 0.05), rimColor: M.rim, rimSide: 1, tilt: 0.08 * Math.sin(flip * Math.PI) - 0.04 });
  bubbles(g, info, { BRITNEY: { at: [cx - r * 0.8, cy - r * 0.3], side: -1 } });
}});

// ---------- s010 · OTS: Alex looks at the words, then at Britney, then back at the words ----------
registerShot('s010', { draw(g, t, info) {
  const T0 = info.shot.start, gt = info.globalT;
  const tB = wordTime('britney', T0) ?? T0 + 1.5, tBack = wordTime('back', tB) ?? T0 + 3;
  const up = gt < tB - 0.1 ? 1 : gt < tBack - 0.05 ? 0 : 1;              // 1 = looking at the words, 0 = at Britney
  const snap = (a, b2) => ease.out(prog(gt, a, a + 0.22));
  const lookUp = gt < tB - 0.1 ? 1 : gt < tBack - 0.05 ? 1 - snap(tB - 0.1) : snap(tBack - 0.05);
  const cam = { z: 1.18 + 0.04 * t / info.dur, x: 80, y: -150 * lookUp };
  const { GY, M } = hallway(g, t, cam);
  const brit = { x: E.W / 2 + 330, y: GY, s: 1.5, facing: -1, outfit: BRITNEY, pose: breathe(posesAt(t, [[0, 'explain'], [1.2, 'shrug'], [2.4, 'explain'], [3.6, HIP]]), t, 1.4), expr: 'smirk', rim: rimOf(M, [0.6, -0.7]) };
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 + 120, y: GY - 6, s: 1.38, facing: 1, outfit: FRIEND_A, pose: breathe(POSES.stand, t, 1, 2), dim: true, rim: rimOf(M), expr: 'neutral' });
    drawFigure(g, brit);
  });
  const [hx, hy] = headPos(brit), hs = toScreen(cam, 1, hx, hy);
  holoTags(g, gt, { x: hs[0] - 60, y: hs[1] - V(330, 360), items: britTags(T0 - 30).map(it => ({ ...it, at: T0 - 1 })), head: [hs[0], hs[1] - 60] });
  // Alex's shoulder + back of head, huge and soft in the foreground (no face: we're behind him)
  blurLayer(g, 9, (g) => { const bx = V(330, 200), by = E.H + 40 - 30 * lookUp; const rc = M.rim;
    g.fillStyle = shade(ALEX.color, -0.35); g.beginPath(); g.ellipse(bx, by, 330, 230, 0, Math.PI, Math.PI * 2); g.fill();
    g.fillStyle = shade(ALEX.color, -0.55); g.beginPath(); g.ellipse(bx + 40, by - 190, 150, 70, -0.2, 0, Math.PI * 2); g.fill();
    circle(g, bx + 70, by - 330 - 40 * lookUp, 178, rc); circle(g, bx + 60, by - 325 - 40 * lookUp, 172, '#0e0b12');
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * 0.13); g.fillStyle = '#0e0b12'; g.beginPath(); g.moveTo(bx + 60 + Math.cos(a) * 150, by - 325 - 40 * lookUp + Math.sin(a) * 150); g.lineTo(bx + 60 + Math.cos(a + 0.09) * 215, by - 325 - 40 * lookUp + Math.sin(a + 0.09) * 215); g.lineTo(bx + 60 + Math.cos(a + 0.2) * 150, by - 325 - 40 * lookUp + Math.sin(a + 0.2) * 150); g.fill(); }
  });
  if (gt > tB - 0.1 && gt < tB + 0.25 || gt > tBack - 0.05 && gt < tBack + 0.3) FX.speedLines(g, t, { count: 30, a: 0.18, inner: 420 });
}});
