import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { K, R, SANS, SERIF, back } from "../sandwich/kit";

// "Screenshot to get your 2027 word" — beat-synced word roulette on "Memory Reboot".
// Music clip starts at 103.51 s (steady high-energy section, on the beat grid).
export const WORD_FRAMES = 900;
const BEAT = 0.75;
const START = 3.0; // roulette starts
const END = 27.0; // roulette ends
const STEP = BEAT / 2; // a new word every half beat
const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";

const WORDS = [
  "GROWTH", "PEACE", "MONEY", "DISCIPLINE", "LOVE", "FREEDOM", "FOCUS", "HEALING",
  "TRAVEL", "ABUNDANCE", "COURAGE", "SUCCESS", "GLOW-UP", "CLARITY", "POWER", "JOY",
  "WEALTH", "BALANCE", "HEALTH", "CONFIDENCE", "PURPOSE", "GRATITUDE", "FAITH", "STRENGTH",
  "CREATIVITY", "BOUNDARIES", "LEADERSHIP", "LUCK", "PATIENCE", "AMBITION", "ADVENTURE", "BREAKTHROUGH",
  "CONSISTENCY", "INDEPENDENCE", "FAMILY", "REST", "FEARLESS", "UPGRADE", "LEGACY", "PROMOTION",
  "SOFT LIFE", "MOMENTUM", "SELF-LOVE", "BLESSINGS", "WISDOM", "RESILIENCE", "VISION", "WINNING",
  "NEW HOME", "FRIENDSHIP", "ENERGY", "CALM", "BUILDING", "PROSPERITY", "GLORY", "DREAMS",
  "OWNERSHIP", "HARVEST", "RENEWAL", "MASTERY", "LIGHT", "HUSTLE", "ALIGNMENT", "MIRACLES",
];

const kick = (t: number) => {
  if (t < 0) return 0;
  return Math.max(0, 1 - (t % BEAT) / 0.22);
};
const rand = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const Backdrop: React.FC<{ t: number }> = ({ t }) => {
  const k = kick(t);
  const embers = [];
  for (let i = 0; i < 55; i++) {
    const sp = 40 + rand(i) * 110;
    const y = 1980 - ((t * sp * 1.8 + rand(i + 9) * 2000) % 2100);
    const x = rand(i + 3) * 1080 + Math.sin(t * 1.2 + i) * 16;
    embers.push(<circle key={i} cx={x} cy={y} r={1.5 + rand(i + 5) * 3} fill={i % 5 ? K.red : K.redGlow} opacity={0.2 + rand(i + 7) * 0.5} />);
  }
  // rotating sunburst rays behind the word
  const rays = [];
  for (let i = 0; i < 24; i++) {
    const a = (i * 15 + t * 12) * (Math.PI / 180);
    const a2 = a + 0.07;
    rays.push(
      <path
        key={i}
        d={`M540 960 L${540 + Math.cos(a) * 1500} ${960 + Math.sin(a) * 1500} L${540 + Math.cos(a2) * 1500} ${960 + Math.sin(a2) * 1500} Z`}
        fill={K.red}
        opacity={i % 2 ? 0.07 : 0.03}
      />,
    );
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="ywv" cx="50%" cy="50%" r="70%">
          <stop offset="35%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor={K.redDeep} stopOpacity={0.55 + k * 0.35} />
        </radialGradient>
        <radialGradient id="ywc" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={K.red} stopOpacity={0.35 + k * 0.25} />
          <stop offset="100%" stopColor={K.red} stopOpacity={0} />
        </radialGradient>
      </defs>
      {rays}
      <circle cx={540} cy={960} r={520} fill="url(#ywc)" />
      {embers}
      <rect width={1080} height={1920} fill="url(#ywv)" />
      <rect width={1080} height={1920} fill={K.red} opacity={k * 0.08} />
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

const Bracket: React.FC<{ x: number; y: number; flipX?: boolean; flipY?: boolean }> = ({ x, y, flipX, flipY }) => (
  <path
    d="M0 70 L0 0 L70 0"
    transform={`translate(${x} ${y}) scale(${flipX ? -1 : 1} ${flipY ? -1 : 1})`}
    fill="none"
    stroke={K.redGlow}
    strokeWidth={10}
    strokeLinecap="square"
  />
);

// ---- hook: instructions + 3-2-1 (0 – 3) ------------------------------------
const Hook: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t > START + 0.05) return null;
  const n = 3 - Math.floor(t / BEAT); // 3,2,1,(0 at 2.25)
  const local = (t % BEAT) / BEAT;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 260, left: 60, right: 60, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 38, letterSpacing: 8, color: K.redGlow }}>● 2027 WORD GENERATOR</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 112, lineHeight: 1.02, letterSpacing: -3, color: K.white, marginTop: 24 }}>
          SCREENSHOT
          <br />
          <span style={{ color: K.redGlow }}>TO GET YOUR</span>
          <br />
          2027 WORD
        </div>
      </div>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: 380 }}>
        {n >= 1 ? (
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 900,
              fontSize: 300,
              color: K.white,
              opacity: 1 - local * 0.6,
              transform: `scale(${1.5 - local * 0.5})`,
              textShadow: `0 0 50px ${K.red}`,
            }}
          >
            {n}
          </div>
        ) : (
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 140, color: K.redGlow, transform: `scale(${R(g, 2.25, 2.45, 1.6, 1, back)})` }}>GO!</div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- roulette (3 – 27) -----------------------------------------------------
const Roulette: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < START - 0.05 || t > END + 0.1) return null;
  const k = kick(t);
  const idx = Math.min(WORDS.length - 1, Math.max(0, Math.floor((t - START) / STEP)));
  const local = ((t - START) % STEP) / STEP;
  const word = WORDS[idx];
  const prev = WORDS[Math.max(0, idx - 1)];
  // slot-machine roll: the new word drops in, the old word drops out
  const roll = Math.min(1, local / 0.28);
  const size = word.length > 10 ? 100 : word.length > 7 ? 124 : 160;
  const psize = prev.length > 10 ? 100 : prev.length > 7 ? 124 : 160;
  const o = Math.min(R(g, START - 0.05, START + 0.1), R(g, END - 0.05, END + 0.1, 1, 0));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: K.grey }}>2027 IS YOUR YEAR OF</div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(540 960) scale(${1 + k * 0.04})`}>
          <rect x={-470} y={-190} width={940} height={380} fill="rgba(10,10,10,0.85)" stroke={K.dim} strokeWidth={4} />
          <Bracket x={-470} y={-190} />
          <Bracket x={470} y={-190} flipX />
          <Bracket x={-470} y={190} flipY />
          <Bracket x={470} y={190} flipX flipY />
          <line x1={-470} x2={470} y1={0} y2={0} stroke={K.red} strokeWidth={2} opacity={0.25} />
        </g>
      </svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", width: 940, height: 380, overflow: "hidden", transform: `scale(${1 + k * 0.04})` }}>
          {idx > 0 && roll < 1 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SANS,
                fontWeight: 900,
                fontSize: psize,
                letterSpacing: -3,
                color: K.grey,
                transform: `translateY(${roll * 380}px)`,
                filter: `blur(${roll * 6}px)`,
              }}
            >
              {prev}
            </div>
          ) : null}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: SANS,
              fontWeight: 900,
              fontSize: size,
              letterSpacing: -3,
              color: idx % 2 ? K.white : K.redGlow,
              transform: `translateY(${(1 - roll) * -380}px)`,
              filter: `blur(${(1 - roll) * 6}px)`,
              textShadow: `0 0 40px ${K.red}`,
            }}
          >
            {word}
          </div>
        </div>
      </AbsoluteFill>
      {/* spin counter + hint */}
      <div style={{ position: "absolute", top: 1240, left: 0, right: 0, textAlign: "center", fontFamily: MONO, fontSize: 34, letterSpacing: 6, color: K.grey }}>
        #{idx < 9 ? "0" : ""}{idx + 1} / {WORDS.length}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1420,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 54,
          color: K.white,
          opacity: 0.55 + 0.45 * (Math.floor(g / 10) % 2),
        }}
      >
        📸 SCREENSHOT NOW
      </div>
      <div style={{ position: "absolute", top: 1510, left: 0, right: 0, textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 46, color: K.grey }}>
        or pause at a random moment
      </div>
    </AbsoluteFill>
  );
};

// ---- end card (27 – 30) ----------------------------------------------------
const EndCard: React.FC<{ g: number; t: number }> = ({ g, t }) => {
  if (t < END) return null;
  const k = kick(t);
  const o = R(g, END, END + 0.15) * R(g, 29.0, 29.95, 1, 0);
  return (
    <AbsoluteFill style={{ opacity: o, alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", transform: `scale(${R(g, END, END + 0.3, 1.4, 1, back) * (1 + k * 0.04)})` }}>
        <div style={{ fontFamily: MONO, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: K.redGlow }}>WHAT DID YOU GET?</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 130, lineHeight: 1.02, letterSpacing: -4, color: K.white, marginTop: 30 }}>
          COMMENT
          <br />
          <span style={{ color: K.redGlow }}>YOUR WORD</span>
        </div>
        <div style={{ fontSize: 110, marginTop: 30, transform: `translateY(${Math.sin(t * 8) * 14}px)` }}>👇</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 54, color: K.grey, marginTop: 20 }}>and claim it for 2027.</div>
      </div>
    </AbsoluteFill>
  );
};

export const YourWord: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / 30;
  const k = kick(t);
  const shake = (rand(g) - 0.5) * 10 * k;
  const flash = (t >= START - 0.05 && t < START + 0.2 ? 1 - Math.abs(t - START) / 0.2 : 0) + (t >= END - 0.05 && t < END + 0.2 ? 1 - Math.abs(t - END) / 0.2 : 0);
  return (
    <AbsoluteFill style={{ background: K.bg, overflow: "hidden" }}>
      <Audio src={staticFile("reboot/music3.m4a")} />
      <Backdrop t={t} />
      <AbsoluteFill style={{ transform: `translate(${shake}px, ${shake * 0.6}px)` }}>
        <Hook g={g} t={t} />
        <Roulette g={g} t={t} />
        <EndCard g={g} t={t} />
      </AbsoluteFill>
      <Scanlines g={g} />
      <AbsoluteFill style={{ background: K.white, opacity: Math.max(0, flash) * 0.7 }} />
    </AbsoluteFill>
  );
};
