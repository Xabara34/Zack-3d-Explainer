import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { K, R, SANS, SERIF, back, inOut } from "../sandwich/kit";

// "The 1% rule" — beat-synced, text-only edit on "Memory Reboot" (second drop).
// Music clip starts at 88.51 s of the track: energetic bars, a near-silent
// break at ~4.5–7.0 s, and the drop on 7.5 s. Beats every 0.75 s.
// Maths is exact: 1.01^365 = 37.78, 0.99^365 = 0.026.
export const ONE_FRAMES = 900;
const BEAT = 0.75;
const DROP = 7.5;
const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";

const kickAt = (t: number, from: number, to = 1e9, decay = 0.22) => {
  if (t < from - 0.02 || t > to) return 0;
  const since = (t - from) % BEAT;
  return Math.max(0, 1 - since / decay);
};
const kick = (t: number) => Math.max(kickAt(t, 0, 4.4), kickAt(t, DROP, 28.5));
const rand = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// day counter: 1 → 365 between the drop and 21 s, slow start then racing
const dayAt = (t: number) => {
  if (t < DROP) return 0;
  const p = Math.min(1, (t - DROP) / 13.5);
  return Math.max(1, Math.round(1 + 364 * Math.pow(p, 1.7)));
};
const up = (d: number) => Math.pow(1.01, d);
const down = (d: number) => Math.pow(0.99, d);
const fmt = (v: number) => (v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : v.toFixed(3));

const Backdrop: React.FC<{ t: number }> = ({ t }) => {
  const k = kick(t);
  const silent = t > 4.45 && t < DROP;
  const embers = [];
  for (let i = 0; i < 55; i++) {
    const sp = 30 + rand(i) * 90;
    const y = 1980 - ((t * sp * (t > DROP ? 2 : 1) + rand(i + 9) * 2000) % 2100);
    const x = rand(i + 3) * 1080 + Math.sin(t * 1.2 + i) * 16;
    embers.push(<circle key={i} cx={x} cy={y} r={1.5 + rand(i + 5) * 3} fill={i % 5 ? K.red : K.redGlow} opacity={(0.2 + rand(i + 7) * 0.5) * (silent ? 0.25 : 1)} />);
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="opv" cx="50%" cy="45%" r="75%">
          <stop offset="40%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor={K.redDeep} stopOpacity={silent ? 0.15 : 0.5 + k * 0.4} />
        </radialGradient>
      </defs>
      {embers}
      <rect width={1080} height={1920} fill="url(#opv)" />
      <rect width={1080} height={1920} fill={K.red} opacity={k * 0.1} />
    </svg>
  );
};

const Scanlines: React.FC<{ g: number }> = ({ g }) => (
  <AbsoluteFill
    style={{
      background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 5px)",
      transform: `translateY(${(g * 2) % 5}px)`,
    }}
  />
);

const RGB: React.FC<{ children: React.ReactNode; amt: number; g: number; style: React.CSSProperties }> = ({ children, amt, g, style }) => {
  const j = (rand(Math.floor(g / 2)) - 0.5) * 24 * amt;
  return (
    <div style={{ position: "relative" }}>
      <div style={{ ...style, position: "absolute", inset: 0, color: K.redGlow, opacity: Math.min(1, amt * 1.4), transform: `translateX(${-9 * amt + j}px)` }}>{children}</div>
      <div style={{ ...style, position: "relative" }}>{children}</div>
    </div>
  );
};

// ---- S1 hook: the question (0 – 4.45) ------------------------------------
const S1: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t > 4.5) return null;
  const k = kick(t);
  const o = R(g, 4.25, 4.45, 1, 0);
  const lines: [string, number, string][] = [
    ["WHAT IF YOU GOT", 0, K.white],
    ["1% BETTER", 0.75, K.redGlow],
    ["EVERY DAY", 1.5, K.white],
    ["FOR A YEAR?", 2.25, K.white],
  ];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", top: 300, left: 70, right: 70, textAlign: "center" }}>
        {lines.map(([s, at, c], i) => (
          <div
            key={i}
            style={{
              opacity: i === 0 ? 1 : R(g, at, at + 0.08),
              transform: `scale(${i === 0 ? 1 : R(g, at, at + 0.22, 1.5, 1, back)})`,
            }}
          >
            <RGB
              g={g}
              amt={t >= at && t < at + 0.3 ? 0.8 : k * 0.3}
              style={{ fontFamily: SANS, fontWeight: 900, fontSize: i === 1 ? 150 : 104, lineHeight: 1.08, letterSpacing: -3, color: c }}
            >
              {s}
            </RGB>
          </div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1080,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: MONO,
          fontWeight: 800,
          fontSize: 120,
          color: K.white,
          opacity: R(g, 3.0, 3.1),
          transform: `scale(${R(g, 3.0, 3.25, 1.4, 1, back) * (1 + k * 0.04)})`,
        }}
      >
        1.01<sup style={{ fontSize: 60, color: K.redGlow }}>365</sup> = <span style={{ color: K.redGlow }}>?</span>
      </div>
    </AbsoluteFill>
  );
};

// ---- S2 the silent break (4.45 – 7.5) -------------------------------------
const S2: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < 4.4 || t > DROP) return null;
  const msg = "most people never find out.";
  const n = Math.floor(R(g, 4.7, 6.0, 0, msg.length, (x) => x));
  const beat = Math.max(0, 1 - ((t - 4.6) % 0.9) / 0.25);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: R(g, 4.45, 4.6) }}>
      <div style={{ width: 22, height: 22, borderRadius: 11, background: K.redGlow, transform: `scale(${1 + beat * 0.6})`, boxShadow: `0 0 ${20 + beat * 30}px ${K.redGlow}`, marginBottom: 60 }} />
      <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 76, color: K.white }}>
        {msg.slice(0, n)}
        <span style={{ opacity: Math.floor(g / 8) % 2 }}>|</span>
      </div>
      <div style={{ marginTop: 40, fontFamily: MONO, fontSize: 34, letterSpacing: 8, color: K.grey, opacity: R(g, 6.3, 6.6) }}>
        WATCH.
      </div>
    </AbsoluteFill>
  );
};

// ---- S3 the race: two curves over 365 days (7.5 – 21.8) --------------------
const PANEL_W = 920;
const Curve: React.FC<{ day: number; f: (d: number) => number; ymax: number; h: number; color: string; glow?: boolean }> = ({ day, f, ymax, h, color, glow }) => {
  const pts: string[] = [];
  const steps = Math.max(2, day);
  for (let i = 0; i <= steps; i += Math.max(1, Math.floor(steps / 120))) {
    const x = (i / 365) * PANEL_W;
    const y = h - (Math.min(f(i), ymax) / ymax) * h;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const lx = (day / 365) * PANEL_W;
  const ly = h - (Math.min(f(day), ymax) / ymax) * h;
  pts.push(`${lx.toFixed(1)},${ly.toFixed(1)}`);
  return (
    <>
      <polyline points={`0,${h} ${pts.join(" ")} ${lx},${h}`} fill={color} opacity={0.12} />
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" style={glow ? { filter: `drop-shadow(0 0 12px ${color})` } : undefined} />
      <circle cx={lx} cy={ly} r={14} fill={color} />
      <circle cx={lx} cy={ly} r={26} fill="none" stroke={color} strokeWidth={3} opacity={0.6} />
    </>
  );
};

const MILESTONES = [30, 100, 200];

const S3: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < DROP - 0.02 || t > 22.0) return null;
  const k = kick(t);
  const day = dayAt(t);
  const vu = up(day);
  const vd = down(day);
  const ymax = Math.max(1.6, vu * 1.2);
  const o = R(g, 21.6, 22.0, 1, 0);
  const s = R(g, DROP, DROP + 0.3, 1.25, 1, back);
  const hit = MILESTONES.find((m) => day >= m && day < m + (m === 30 ? 12 : 28));
  return (
    <AbsoluteFill style={{ opacity: o, transform: `scale(${s})` }}>
      {/* day counter */}
      <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontSize: 34, letterSpacing: 10, color: K.grey }}>DAY</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 150, lineHeight: 1, color: K.white, letterSpacing: -4, transform: `scale(${1 + k * 0.06})` }}>
          {day}
          <span style={{ fontSize: 60, color: K.grey }}> /365</span>
        </div>
      </div>

      {/* top panel: 1% better */}
      <div style={{ position: "absolute", top: 400, left: 80, right: 80, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: K.redGlow }}>▲ 1% BETTER / DAY</span>
        <span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 84, color: K.white }}>{fmt(vu)}×</span>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform="translate(80 520)">
          <line x1={0} y1={480} x2={PANEL_W} y2={480} stroke={K.dim} strokeWidth={3} />
          <line x1={0} y1={480 - (1 / ymax) * 480} x2={PANEL_W} y2={480 - (1 / ymax) * 480} stroke={K.grey} strokeWidth={2} strokeDasharray="8 10" opacity={0.6} />
          <Curve day={day} f={up} ymax={ymax} h={480} color={K.redGlow} glow />
        </g>
        <g transform="translate(80 1230)">
          <line x1={0} y1={300} x2={PANEL_W} y2={300} stroke={K.dim} strokeWidth={3} />
          <Curve day={day} f={down} ymax={1.1} h={300} color={K.grey} />
        </g>
      </svg>
      {/* bottom panel: 1% worse */}
      <div style={{ position: "absolute", top: 1110, left: 80, right: 80, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: MONO, fontWeight: 800, fontSize: 32, letterSpacing: 4, color: K.grey }}>▼ 1% WORSE / DAY</span>
        <span style={{ fontFamily: SANS, fontWeight: 900, fontSize: 84, color: K.grey }}>{fmt(vd)}×</span>
      </div>
      {/* milestone flash */}
      {hit ? (
        <div style={{ position: "absolute", top: 1600, left: 0, right: 0, textAlign: "center" }}>
          <div
            style={{
              display: "inline-block",
              fontFamily: MONO,
              fontWeight: 800,
              fontSize: 40,
              letterSpacing: 4,
              color: K.white,
              border: `4px solid ${K.redGlow}`,
              background: "rgba(92,10,14,0.5)",
              padding: "16px 28px",
            }}
          >
            DAY {hit}: <span style={{ color: K.redGlow }}>{fmt(up(hit))}×</span> vs {fmt(down(hit))}×
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---- S4 the result (21.8 – 30) -------------------------------------------
const S4: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < 21.7) return null;
  const k = kick(t);
  const end = R(g, 28.8, 29.9, 1, 0);
  const cnt = R(g, 21.8, 22.6, 1, 37.78, inOut);
  return (
    <AbsoluteFill style={{ opacity: end }}>
      <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontWeight: 800, fontSize: 38, letterSpacing: 10, color: K.grey, opacity: R(g, 21.8, 22.0) }}>
        AFTER 365 DAYS
      </div>
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", transform: `scale(${R(g, 21.8, 22.1, 1.4, 1, back) * (1 + k * 0.05)})` }}>
        <RGB g={g} amt={0.3 + k * 0.9} style={{ fontFamily: SANS, fontWeight: 900, fontSize: 250, lineHeight: 1, letterSpacing: -10, color: K.redGlow }}>
          {cnt.toFixed(1)}×
        </RGB>
        <div style={{ fontFamily: MONO, fontSize: 36, letterSpacing: 6, color: K.white, marginTop: 10 }}>1.01³⁶⁵ — 1% BETTER</div>
      </div>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", opacity: R(g, 22.55, 22.7), transform: `scale(${R(g, 22.55, 22.8, 1.4, 1, back)})` }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 130, color: K.grey, letterSpacing: -4 }}>0.03×</div>
        <div style={{ fontFamily: MONO, fontSize: 36, letterSpacing: 6, color: K.grey }}>0.99³⁶⁵ — 1% WORSE</div>
      </div>
      <div style={{ position: "absolute", top: 1130, left: 70, right: 70, textAlign: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 84, lineHeight: 1.05, color: K.white, opacity: R(g, 24.0, 24.15), transform: `scale(${R(g, 24.0, 24.25, 1.3, 1, back)})` }}>
          SAME 365 DAYS.
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 84, lineHeight: 1.05, color: K.redGlow, opacity: R(g, 24.75, 24.9), transform: `scale(${R(g, 24.75, 25.0, 1.3, 1, back)})` }}>
          DIFFERENT 1%.
        </div>
      </div>
      <div style={{ position: "absolute", top: 1460, left: 0, right: 0, textAlign: "center", opacity: R(g, 26.25, 26.5) }}>
        <div style={{ display: "inline-block", border: `4px solid ${K.redGlow}`, padding: "22px 40px", fontFamily: SANS, fontWeight: 900, fontSize: 52, color: K.white, transform: `scale(${R(g, 26.25, 26.5, 1.3, 1, back)})` }}>
          DAY 1 = <span style={{ color: K.redGlow }}>JAN 1</span>
        </div>
        <div style={{ marginTop: 34, fontFamily: SERIF, fontStyle: "italic", fontSize: 58, color: K.white, opacity: R(g, 27.0, 27.4) }}>which line are you on?</div>
      </div>
    </AbsoluteFill>
  );
};

const CUTS = [0.75, DROP, 21.8, 24.0];
const GlitchBars: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (!CUTS.some((x) => t >= x - 0.06 && t < x + 0.18)) return null;
  return (
    <AbsoluteFill>
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: rand(g * 3 + i) * 1920,
            height: 10 + rand(g + i * 5) * 70,
            background: i % 2 ? K.redGlow : K.white,
            opacity: 0.15 + rand(i + g) * 0.25,
            transform: `translateX(${(rand(i * 9 + g) - 0.5) * 200}px)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

export const OnePercent: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / 30;
  const k = kick(t);
  const shake = (rand(g) - 0.5) * 12 * k * (t > DROP ? 1 : 0.4);
  const flash = R(g, DROP - 0.05, DROP, 0, 1) * R(g, DROP, DROP + 0.25, 1, 0);
  return (
    <AbsoluteFill style={{ background: K.bg, overflow: "hidden" }}>
      <Audio src={staticFile("reboot/music2.m4a")} />
      <Backdrop t={t} />
      <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.6}px) scale(${1 + k * 0.02})` }}>
        <S1 g={g} t={t} />
        <S2 g={g} t={t} />
        <S3 g={g} t={t} />
        <S4 g={g} t={t} />
      </AbsoluteFill>
      <GlitchBars g={g} t={t} />
      <Scanlines g={g} />
      <AbsoluteFill style={{ background: K.white, opacity: flash * 0.85 }} />
    </AbsoluteFill>
  );
};
