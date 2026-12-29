import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { K, R, SANS, SERIF, back, inOut } from "../sandwich/kit";

// "Memory Reboot" — a beat-synced New Year reset edit. 1080x1920, 30 fps, 30 s.
// Music: the user's track, cut from 17.26 s so the drop lands at 7.5 s.
// Beat grid (from kick detection): one beat every 0.75 s, drop on beat 10.
export const REBOOT_FRAMES = 900;
const BEAT = 0.75;
const DROP = 7.5;
const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";

/** 0..1 punch that decays after every beat (only after `from`). */
const kick = (t: number, from = DROP, decay = 0.22) => {
  if (t < from - 0.02) return 0;
  const since = (t - from + 10 * BEAT) % BEAT;
  return Math.max(0, 1 - since / decay);
};
const rand = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const win = (g: number, a: number, b: number, f = 0.12) => Math.min(R(g, a, a + f), R(g, b - f, b, 1, 0));

// ---- glitchy headline (RGB-split in white / dark red) ---------------------
const Glitch: React.FC<{
  text: React.ReactNode;
  size: number;
  g: number;
  amt: number;
  color?: string;
  font?: string;
  weight?: number;
  spacing?: number;
}> = ({ text, size, g, amt, color = K.white, font = SANS, weight = 900, spacing = -3 }) => {
  const jx = (rand(Math.floor(g / 2)) - 0.5) * 30 * amt;
  const base: React.CSSProperties = {
    fontFamily: font,
    fontWeight: weight,
    fontSize: size,
    lineHeight: 1.0,
    letterSpacing: spacing,
    whiteSpace: "pre-wrap",
  };
  return (
    <div style={{ position: "relative" }}>
      <div style={{ ...base, position: "absolute", inset: 0, color: K.redGlow, opacity: 0.85 * Math.min(1, amt * 1.5), transform: `translateX(${-10 * amt + jx}px)` }}>
        {text}
      </div>
      <div style={{ ...base, position: "absolute", inset: 0, color: "#5ad1ff", opacity: 0.35 * amt, transform: `translateX(${8 * amt - jx}px)`, mixBlendMode: "screen" }}>
        {text}
      </div>
      <div style={{ ...base, position: "relative", color }}>{text}</div>
    </div>
  );
};

// ---- background: scanlines, grid, beat flash, red embers ------------------
const Backdrop: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  const k = kick(t);
  const post = t >= DROP;
  const embers = [];
  for (let i = 0; i < 60; i++) {
    const sp = 30 + rand(i) * 90;
    const y = 1980 - ((t * sp * (post ? 2.2 : 1) + rand(i + 9) * 2000) % 2100);
    const x = rand(i + 3) * 1080 + Math.sin(t * 1.3 + i) * 18;
    embers.push(<circle key={i} cx={x} cy={y} r={1.5 + rand(i + 5) * 3} fill={i % 5 ? K.red : K.redGlow} opacity={0.25 + rand(i + 7) * 0.5} />);
  }
  const gridShift = (t * (post ? 220 : 60)) % 120;
  const lines = [];
  for (let i = 0; i < 12; i++) {
    const y = 1180 + Math.pow((i * 120 + gridShift) / 1440, 2) * 760;
    lines.push(<line key={`h${i}`} x1={0} x2={1080} y1={y} y2={y} stroke={K.red} strokeWidth={2} opacity={0.35} />);
  }
  for (let i = -8; i <= 8; i++) {
    lines.push(<line key={`v${i}`} x1={540 + i * 40} y1={1180} x2={540 + i * 260} y2={1940} stroke={K.red} strokeWidth={2} opacity={0.3} />);
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="rbv" cx="50%" cy="45%" r="75%">
          <stop offset="40%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor={K.redDeep} stopOpacity={0.5 + k * 0.4} />
        </radialGradient>
        <linearGradient id="hz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={K.redGlow} stopOpacity={0.55} />
          <stop offset="100%" stopColor={K.redGlow} stopOpacity={0} />
        </linearGradient>
      </defs>
      <g opacity={post ? 1 : R(g, 0, 7.4, 0.25, 0.7)}>{lines}</g>
      <rect x={0} y={1176} width={1080} height={6} fill={K.redGlow} opacity={0.5 + k * 0.5} />
      <rect x={0} y={1060} width={1080} height={120} fill="url(#hz)" opacity={0.35 + k * 0.4} />
      {embers}
      <rect width={1080} height={1920} fill="url(#rbv)" />
      <rect width={1080} height={1920} fill={K.red} opacity={k * 0.12} />
    </svg>
  );
};

const Scanlines: React.FC<{ g: number }> = ({ g }) => (
  <AbsoluteFill
    style={{
      background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 2px, transparent 2px, transparent 5px)",
      transform: `translateY(${(g * 2) % 5}px)`,
      pointerEvents: "none",
    }}
  />
);

// ---- terminal log lines (build-up) ----------------------------------------
const LOG: [number, string][] = [
  [0.3, "> saving 365 days of memories..."],
  [1.3, "> archiving: the wins"],
  [2.1, "> archiving: the lessons"],
  [2.9, "> archiving: the people who stayed"],
  [3.9, "> closing 2026.exe ..."],
  [4.9, "> WARNING: system restart required"],
];

const S1Shutdown: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  const o = R(g, 7.0, 7.45, 1, 0);
  if (t > 7.5) return null;
  const bar = R(g, 0.2, 7.1, 1, 0, inOut);
  const shake = t > 5.6 ? (rand(g) - 0.5) * 18 * R(g, 5.6, 7.4) : 0;
  const glitch = t > 5.2 ? 0.3 + R(g, 5.2, 7.4) * 0.9 : 0.15;
  return (
    <AbsoluteFill style={{ opacity: o, transform: `translateX(${shake}px)` }}>
      <div style={{ position: "absolute", top: 230, left: 80, right: 80 }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: K.redGlow, marginBottom: 18 }}>
          ● SYSTEM MESSAGE
        </div>
        <Glitch g={g} amt={glitch} size={150} text="2026" spacing={-6} />
        <Glitch g={g} amt={glitch} size={104} text={"IS SHUTTING\nDOWN"} />
      </div>
      <div style={{ position: "absolute", top: 820, left: 80, right: 80, fontFamily: MONO, fontSize: 34, lineHeight: 1.7 }}>
        {LOG.map(([at, s], i) => {
          if (t < at) return null;
          const n = Math.floor(R(g, at, at + 0.45, 0, s.length, (x) => x));
          const warn = s.includes("WARNING");
          return (
            <div key={i} style={{ color: warn ? K.redGlow : i === LOG.length - 2 ? K.white : K.grey, fontWeight: warn ? 800 : 400 }}>
              {s.slice(0, n)}
              {n < s.length || (i === LOG.filter(([a]) => t >= a).length - 1 && Math.floor(g / 8) % 2) ? "▌" : ""}
            </div>
          );
        })}
      </div>
      {/* battery-style shutdown bar */}
      <div style={{ position: "absolute", top: 1330, left: 80, right: 80 }}>
        <div style={{ fontFamily: MONO, fontSize: 30, color: K.grey, letterSpacing: 4, marginBottom: 14, display: "flex", justifyContent: "space-between" }}>
          <span>2026 REMAINING</span>
          <span style={{ color: bar < 0.2 ? K.redGlow : K.white }}>{Math.round(bar * 100)}%</span>
        </div>
        <div style={{ height: 46, border: `4px solid ${K.white}`, padding: 6 }}>
          <div style={{ height: "100%", width: `${bar * 100}%`, background: bar < 0.2 ? K.redGlow : K.white }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- the drop: MEMORY REBOOT ----------------------------------------------
const S2Title: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < DROP - 0.05 || t > 9.05) return null;
  const k = kick(t);
  const s = R(g, DROP, DROP + 0.3, 1.6, 1, back);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: win(g, DROP - 0.02, 9.05, 0.05) }}>
      <div style={{ transform: `scale(${s * (1 + k * 0.05)})`, textAlign: "center" }}>
        <Glitch g={g} amt={0.4 + k} size={170} text={"MEMORY"} spacing={-6} />
        <Glitch g={g} amt={0.4 + k} size={170} text={"REBOOT"} color={K.redGlow} spacing={-6} />
        <div style={{ fontFamily: MONO, fontSize: 32, letterSpacing: 10, color: K.grey, marginTop: 30 }}>v2027.0 — STARTING</div>
      </div>
    </AbsoluteFill>
  );
};

// ---- DELETE / INSTALL items (2 beats each) --------------------------------
type Item = { at: number; kind: "del" | "ins"; text: string };
const ITEMS: Item[] = [
  { at: 9.0, kind: "del", text: "EXCUSES" },
  { at: 10.5, kind: "del", text: "OVERTHINKING" },
  { at: 12.0, kind: "del", text: "PEOPLE WHO\nDRAINED YOU" },
  { at: 13.5, kind: "del", text: "\"I'LL START\nMONDAY\"" },
  { at: 15.0, kind: "ins", text: "DISCIPLINE" },
  { at: 16.5, kind: "ins", text: "FOCUS" },
  { at: 18.0, kind: "ins", text: "PEACE OF\nMIND" },
  { at: 19.5, kind: "ins", text: "SELF-RESPECT" },
  { at: 21.0, kind: "ins", text: "A NEW\nVERSION OF YOU" },
];

const Shatter: React.FC<{ text: string; p: number; size: number }> = ({ text, p, size }) => {
  // letters fly apart as the item is deleted
  const lines = text.split("\n");
  return (
    <div style={{ textAlign: "center" }}>
      {lines.map((ln, li) => (
        <div key={li} style={{ whiteSpace: "pre" }}>
          {ln.split("").map((ch, ci) => {
            const r1 = rand(ci * 13 + li * 7 + 1);
            const r2 = rand(ci * 29 + li * 3 + 2);
            const dx = (r1 - 0.5) * 900 * p;
            const dy = (r2 - 0.2) * 700 * p * p;
            return (
              <span
                key={ci}
                style={{
                  display: "inline-block",
                  fontFamily: SANS,
                  fontWeight: 900,
                  fontSize: size,
                  letterSpacing: -2,
                  color: p > 0.05 ? K.redGlow : K.white,
                  opacity: 1 - p,
                  transform: `translate(${dx}px, ${dy}px) rotate(${(r1 - 0.5) * 220 * p}deg)`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const S3Items: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < 9.0 || t > 22.55) return null;
  const k = kick(t);
  const delPhase = t < 15.0;
  const cur = [...ITEMS].reverse().find((it) => t >= it.at);
  if (!cur) return null;
  const local = t - cur.at;
  const lines = cur.text.split("\n").length;
  const size = cur.text.replace("\n", "").length > 12 ? 118 : 150;
  // install progress
  const installed = ITEMS.filter((it) => it.kind === "ins" && t >= it.at + 0.4).length;
  const prog = R(g, 15.0, 22.4, 0, 1, (x) => x);
  const deleted = ITEMS.filter((it) => it.kind === "del" && t >= it.at + 0.9).length;
  return (
    <AbsoluteFill>
      {/* section header */}
      <div style={{ position: "absolute", top: 210, left: 80, right: 80, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 36, letterSpacing: 6 }}>
        <span style={{ color: delPhase ? K.redGlow : K.white, fontWeight: 800 }}>{delPhase ? "■ DELETING" : "▲ INSTALLING"}</span>
        <span style={{ color: K.grey }}>{delPhase ? `${deleted}/4 REMOVED` : `${installed}/5`}</span>
      </div>
      <div style={{ position: "absolute", top: 268, left: 80, right: 80, height: 4, background: K.dim }}>
        <div style={{ width: `${(delPhase ? R(g, 9.0, 15.0, 0, 1, (x) => x) : prog) * 100}%`, height: "100%", background: delPhase ? K.redGlow : K.white }} />
      </div>

      {/* main word */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -120 }}>
        <div style={{ textAlign: "center", transform: `scale(${R(g, cur.at, cur.at + 0.18, 1.35, 1, back) * (1 + k * 0.035)})` }}>
          <div
            style={{
              fontFamily: MONO,
              fontWeight: 800,
              fontSize: 42,
              letterSpacing: 8,
              marginBottom: 26,
              color: cur.kind === "del" ? K.redGlow : K.grey,
            }}
          >
            {cur.kind === "del" ? "DELETE:" : "+ INSTALL:"}
          </div>
          {cur.kind === "del" ? (
            <div style={{ position: "relative" }}>
              <Shatter text={cur.text} p={R(g, cur.at + 0.9, cur.at + 1.45, 0, 1, (x) => x * x)} size={size} />
              {/* red strike-through */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  height: 14,
                  width: `${R(g, cur.at + 0.38, cur.at + 0.6) * 105}%`,
                  transform: "translate(-50%, -50%) rotate(-4deg)",
                  background: K.redGlow,
                  boxShadow: `0 0 30px ${K.redGlow}`,
                  opacity: 1 - R(g, cur.at + 0.95, cur.at + 1.2),
                }}
              />
            </div>
          ) : (
            <div style={{ position: "relative" }}>
              <Glitch g={g} amt={k * 0.8} size={size} text={cur.text} />
              <div
                style={{
                  marginTop: 34,
                  fontFamily: MONO,
                  fontSize: 34,
                  letterSpacing: 6,
                  color: local > 0.4 ? K.redGlow : K.grey,
                  opacity: R(g, cur.at + 0.1, cur.at + 0.25),
                }}
              >
                {local > 0.4 ? "✓ INSTALLED" : "installing…"}
              </div>
            </div>
          )}
          {lines > 1 ? null : null}
        </div>
      </AbsoluteFill>

      {/* installed stack */}
      {!delPhase ? (
        <div style={{ position: "absolute", top: 1290, left: 80, right: 80, display: "flex", flexWrap: "wrap", gap: 14 }}>
          {ITEMS.filter((it) => it.kind === "ins" && t >= it.at + 0.4).map((it) => (
            <div
              key={it.text}
              style={{
                fontFamily: MONO,
                fontWeight: 700,
                fontSize: 28,
                letterSpacing: 3,
                color: K.white,
                border: `3px solid ${K.red}`,
                background: "rgba(92,10,14,0.45)",
                padding: "10px 18px",
                transform: `scale(${R(g, it.at + 0.4, it.at + 0.6, 0.6, 1, back)})`,
              }}
            >
              ✓ {it.text.replace("\n", " ")}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ position: "absolute", top: 1290, left: 80, right: 80, display: "flex", flexWrap: "wrap", gap: 14 }}>
          {ITEMS.filter((it) => it.kind === "del" && t >= it.at + 1.0).map((it) => (
            <div
              key={it.text}
              style={{
                fontFamily: MONO,
                fontSize: 28,
                letterSpacing: 3,
                color: K.grey,
                border: `3px solid ${K.dim}`,
                padding: "10px 18px",
                textDecoration: "line-through",
                textDecorationColor: K.redGlow,
              }}
            >
              {it.text.replace("\n", " ")}
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---- REBOOT COMPLETE + 2026 → 2027 ----------------------------------------
const S4Complete: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < 22.45) return null;
  const k = kick(t);
  const flip = R(g, 23.25, 23.6, 0, 1, inOut);
  const endO = R(g, 28.9, 29.9, 1, 0);
  const tag = R(g, 25.5, 25.8);
  return (
    <AbsoluteFill style={{ opacity: endO }}>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", opacity: R(g, 22.5, 22.65) }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: K.redGlow }}>✓ REBOOT COMPLETE</div>
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -100 }}>
        <div style={{ position: "relative", height: 330, width: 1000, overflow: "hidden", transform: `scale(${1 + k * 0.05})` }}>
          <div style={{ position: "absolute", inset: 0, textAlign: "center", transform: `translateY(${-flip * 330}px)`, opacity: 1 - flip * 0.8 }}>
            <Glitch g={g} amt={0.3 + k} size={300} text="2026" color={K.grey} spacing={-12} />
          </div>
          <div style={{ position: "absolute", inset: 0, textAlign: "center", transform: `translateY(${(1 - flip) * 330}px)` }}>
            <Glitch g={g} amt={0.3 + k} size={300} text="2027" spacing={-12} />
          </div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontFamily: SERIF,
            fontStyle: "italic",
            fontSize: 78,
            color: K.white,
            opacity: R(g, 24.0, 24.4),
            transform: `translateY(${R(g, 24.0, 24.4, 30, 0)}px)`,
          }}
        >
          new year. <span style={{ color: K.redGlow }}>new system.</span>
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 1320,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: tag,
          transform: `scale(${R(g, 25.5, 25.8, 1.3, 1, back)})`,
        }}
      >
        <div style={{ display: "inline-block", border: `4px solid ${K.redGlow}`, padding: "22px 40px", fontFamily: SANS, fontWeight: 900, fontSize: 52, color: K.white, letterSpacing: 1 }}>
          SAVE THIS FOR <span style={{ color: K.redGlow }}>JAN 1</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- glitch slices on the drop and section changes -------------------------
const CUTS = [DROP, 9.0, 15.0, 22.5, 23.25];
const GlitchBars: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  const c = CUTS.find((x) => t >= x - 0.08 && t < x + 0.2);
  if (c === undefined) return null;
  const bars = [];
  for (let i = 0; i < 7; i++) {
    const y = rand(g * 3 + i) * 1920;
    bars.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: y,
          height: 10 + rand(g + i * 5) * 70,
          background: i % 2 ? K.redGlow : K.white,
          opacity: 0.18 + rand(i + g) * 0.25,
          transform: `translateX(${(rand(i * 9 + g) - 0.5) * 200}px)`,
          mixBlendMode: "screen",
        }}
      />,
    );
  }
  return <AbsoluteFill>{bars}</AbsoluteFill>;
};

export const MemoryReboot: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / 30;
  const k = kick(t);
  const shake = t >= DROP ? (rand(Math.floor(g)) - 0.5) * 14 * k : 0;
  const flash = R(g, DROP - 0.05, DROP, 0, 1) * R(g, DROP, DROP + 0.25, 1, 0);
  const zoom = 1 + k * 0.025;
  return (
    <AbsoluteFill style={{ background: K.bg, overflow: "hidden" }}>
      <Audio src={staticFile("reboot/music.m4a")} />
      <Backdrop g={g} t={t} />
      <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.6}px) scale(${zoom})` }}>
        <S1Shutdown g={g} t={t} />
        <S2Title g={g} t={t} />
        <S3Items g={g} t={t} />
        <S4Complete g={g} t={t} />
      </AbsoluteFill>
      <GlitchBars g={g} t={t} />
      <Scanlines g={g} />
      <AbsoluteFill style={{ background: K.white, opacity: flash * 0.85 }} />
    </AbsoluteFill>
  );
};
