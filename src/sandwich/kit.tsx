import React, { createContext, useContext } from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SANS, SERIF } from "../infographic/primitives";

export { SANS, SERIF };

// ---- Palette: black + white line art + dark red -------------------------
export const K = {
  bg: "#000000",
  white: "#F2F0EC",
  grey: "#7C7C7C",
  dim: "#2E2E2E",
  red: "#A3161C", // dark red: the paid line, key accents
  redDeep: "#5C0A0E",
  redGlow: "#D02A30", // sparing highlight
  panel: "#0B0B0B",
};
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const GY = 1300; // stage ground line
export const T = (s: number) => Math.round(s * FPS);

// ---- Global time inside scenes (seconds-based helpers) -------------------
const OffsetCtx = createContext(0);
export const SceneOffset = OffsetCtx.Provider;
/** Global frame, even inside a <Sequence>. */
export const useG = () => useCurrentFrame() + useContext(OffsetCtx);

export const ease = Easing.out(Easing.cubic);
export const inOut = Easing.inOut(Easing.cubic);
export const back = Easing.out(Easing.back(1.7));

/** Ramp between two times given in SECONDS. */
export const R = (
  g: number,
  a: number,
  b: number,
  from = 0,
  to = 1,
  e: (t: number) => number = ease,
) =>
  interpolate(g, [a * FPS, b * FPS], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: e,
  });

export const popAt = (g: number, s: number, dur = 0.35, from = 0.6) => ({
  o: R(g, s, s + dur * 0.6),
  k: R(g, s, s + dur, from, 1, back),
});

/** Horizontal move with a walk cycle. */
export const walkMove = (g: number, a: number, b: number, x0: number, x1: number) => {
  const t = R(g, a, b, 0, 1, inOut);
  const x = x0 + (x1 - x0) * t;
  const moving = g >= a * FPS && g <= b * FPS;
  const amt = moving ? Math.min(1, Math.sin(Math.PI * t) * 2.2) : 0;
  return { x, phase: Math.abs(x - x0) / 20, amt };
};

// ---- Draw-on path --------------------------------------------------------
export const Draw: React.FC<{
  d: string;
  p: number;
  c?: string;
  w?: number;
  o?: number;
  dash?: string;
}> = ({ d, p, c = K.white, w = 4, o = 1 }) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray={1}
    strokeDashoffset={1 - p}
    stroke={c}
    strokeWidth={w}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    opacity={o}
  />
);

// ---- Figure --------------------------------------------------------------
export type Arms = "down" | "up" | "wrist" | "reach" | "hold" | "point";
export const Fig: React.FC<{
  x: number;
  y?: number;
  s?: number;
  c?: string;
  o?: number;
  k?: number; // pop scale
  phase?: number;
  amt?: number; // walk amount 0..1
  lean?: number;
  arms?: Arms;
  hat?: boolean;
  pony?: boolean;
  flip?: boolean;
  tilt?: number;
  glow?: boolean;
}> = ({
  x,
  y = GY,
  s = 1,
  c = K.white,
  o = 1,
  k = 1,
  phase = 0,
  amt = 0,
  lean = 0,
  arms = "down",
  hat,
  pony,
  flip,
  tilt = 0,
  glow,
}) => {
  const sw = Math.sin(phase);
  const lf = [-16 + sw * 22 * amt, -Math.max(0, Math.cos(phase)) * 8 * amt];
  const rf = [16 - sw * 22 * amt, -Math.max(0, -Math.cos(phase)) * 8 * amt];
  const bob = Math.abs(Math.sin(phase)) * 4 * amt;
  const swing = sw * 16 * amt;
  let L = `${-26 - swing},-78`;
  let Rr = `${26 + swing},-78`;
  let Rel = "";
  if (arms === "up") {
    L = "-40,-160";
    Rr = "40,-160";
  } else if (arms === "reach") {
    Rr = "54,-118";
  } else if (arms === "hold") {
    L = "34,-96";
    Rr = "40,-104";
  } else if (arms === "point") {
    Rr = "58,-128";
  } else if (arms === "wrist") {
    Rel = "26,-92";
    Rr = "4,-118";
  }
  return (
    <g
      transform={`translate(${x} ${y - bob}) scale(${(flip ? -1 : 1) * s * k} ${s * k}) rotate(${lean})`}
      opacity={o}
      stroke={c}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {glow ? (
        <ellipse cx={0} cy={-90} rx={46} ry={100} fill={c} opacity={0.16} stroke="none" />
      ) : null}
      <g transform={`rotate(${tilt} 0 -130)`}>
        <circle cx={0} cy={-152} r={21} fill={c} stroke="none" />
        {hat ? (
          <path
            d="M -17 -168 h 34 v -12 a 11 11 0 0 0 -4 -20 a 12 12 0 0 0 -26 0 a 11 11 0 0 0 -4 20 z"
            fill={c}
            stroke={K.bg}
            strokeWidth={2.5}
          />
        ) : null}
        {pony ? (
          <>
            <circle cx={-25} cy={-160} r={10} fill={c} stroke="none" />
            <path d="M -30 -156 q -10 18 -4 34" strokeWidth={5} />
          </>
        ) : null}
      </g>
      <line x1={0} y1={-128} x2={0} y2={-68} />
      {Rel ? (
        <polyline points={`${L} 0,-114 ${Rel} ${Rr}`} />
      ) : (
        <polyline points={`${L} 0,-114 ${Rr}`} />
      )}
      <polyline points={`${lf[0]},${lf[1]} 0,-68 ${rf[0]},${rf[1]}`} />
      {pony ? (
        <path d="M -4 -96 L -26 -40 H 26 L 4 -96" strokeWidth={5} fill={K.bg} />
      ) : null}
    </g>
  );
};

// ---- Sandwich icon -------------------------------------------------------
export const Sandwich: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({
  x,
  y,
  s = 1,
  o = 1,
}) => (
  <g
    transform={`translate(${x} ${y}) scale(${s})`}
    opacity={o}
    stroke={K.white}
    strokeWidth={4}
    strokeLinejoin="round"
    strokeLinecap="round"
    fill="none"
  >
    <path d="M -56 -10 Q -56 -46 0 -46 Q 56 -46 56 -10 Z" fill={K.bg} />
    <path d="M -24 -30 l 4 -3 M 0 -34 l 4 -3 M 22 -30 l 4 -3" strokeWidth={3} />
    <path d="M -60 -4 l 10 -8 l 10 8 l 10 -8 l 10 8 l 10 -8 l 10 8 l 10 -8 l 10 8 l 10 -8 l 10 8 l 10 -8" />
    <rect x={-54} y={2} width={108} height={8} rx={3} fill={K.red} stroke={K.red} />
    <rect x={-58} y={14} width={116} height={18} rx={8} fill={K.bg} />
  </g>
);

// ---- $10 bill -------------------------------------------------------------
export const Bill: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number }> = ({
  x,
  y,
  s = 1,
  o = 1,
  r = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-26} width={100} height={52} rx={6} fill={K.redDeep} stroke={K.redGlow} strokeWidth={3} />
    <circle cx={0} cy={0} r={15} fill="none" stroke={K.redGlow} strokeWidth={2.5} />
    <text x={0} y={7} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={19} fill={K.white}>
      $10
    </text>
    <text x={-36} y={-10} fontFamily={SANS} fontWeight={800} fontSize={12} fill={K.white}>
      10
    </text>
    <text x={26} y={20} fontFamily={SANS} fontWeight={800} fontSize={12} fill={K.white}>
      10
    </text>
  </g>
);

// ---- Shop facade (origin: bottom-centre on the ground) ---------------------
export const Shop: React.FC<{
  x: number;
  y?: number;
  s?: number;
  o?: number;
  draw?: number;
  doorOpen?: number;
  light?: number;
}> = ({ x, y = GY, s = 1, o = 1, draw = 1, doorOpen = 0, light = 0 }) => {
  const stripes = 8;
  const aw = 440;
  const sw = aw / stripes;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {/* light spill from the door */}
      {light > 0 ? (
        <polygon
          points="40,0 180,0 330,40 -60,40"
          fill={K.redGlow}
          opacity={0.22 * light}
        />
      ) : null}
      <rect x={-220} y={-560} width={440} height={560} fill={K.panel} opacity={draw} />
      <Draw d="M -220 0 V -560 H 220 V 0" p={draw} w={4} />
      {/* sign */}
      <g opacity={draw}>
        <rect x={-150} y={-540} width={300} height={56} rx={8} fill="none" stroke={K.white} strokeWidth={3} />
        <text x={18} y={-500} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={30} letterSpacing={6} fill={K.white}>
          DELI
        </text>
        <circle cx={-80} cy={-512} r={14} fill={K.red} />
        <circle cx={-80} cy={-512} r={6} fill={K.bg} />
      </g>
      {/* striped awning with scalloped edge */}
      <g opacity={draw}>
        {Array.from({ length: stripes }).map((_, i) => (
          <path
            key={i}
            d={`M ${-aw / 2 + i * sw} -470 h ${sw} v 54 a ${sw / 2} ${sw / 2.4} 0 0 1 ${-sw} 0 z`}
            fill={i % 2 === 0 ? K.red : K.bg}
            stroke={K.white}
            strokeWidth={2.5}
          />
        ))}
      </g>
      {/* window */}
      <g opacity={draw}>
        <rect x={-190} y={-360} width={170} height={200} fill="#120405" stroke={K.white} strokeWidth={3} />
        <line x1={-190} y1={-230} x2={-20} y2={-230} stroke={K.grey} strokeWidth={2} />
        <Sandwich x={-105} y={-268} s={0.55} />
        <Sandwich x={-105} y={-180} s={0.55} />
        <line x1={-200} y1={-150} x2={-10} y2={-150} stroke={K.white} strokeWidth={4} />
      </g>
      {/* door */}
      <g opacity={draw}>
        <rect x={40} y={-380} width={140} height={380} fill="#150304" stroke={K.white} strokeWidth={3} />
        <rect
          x={40}
          y={-380}
          width={140 * (1 - doorOpen * 0.75)}
          height={380}
          fill={K.panel}
          stroke={K.white}
          strokeWidth={3}
        />
        <rect x={62} y={-330} width={70} height={30} rx={4} fill={K.red} opacity={1 - doorOpen} />
        <text x={97} y={-308} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={16} fill={K.white} opacity={1 - doorOpen}>
          OPEN
        </text>
        <circle cx={40 + 140 * (1 - doorOpen * 0.75) - 18} cy={-190} r={6} fill={K.white} />
      </g>
    </g>
  );
};

// ---- Clock ---------------------------------------------------------------
export const Clock: React.FC<{
  x: number;
  y: number;
  r?: number;
  h: number; // hours (float)
  m: number; // minutes (float)
  o?: number;
  k?: number;
  arcTo?: number; // minutes until 12 shown as red arc (0 = none)
}> = ({ x, y, r = 120, h, m, o = 1, k = 1, arcTo = 0 }) => {
  const ma = (m / 60) * 360;
  const ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
  const hand = (a: number, len: number) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return `M 0 0 L ${Math.cos(rad) * len} ${Math.sin(rad) * len}`;
  };
  let arc = "";
  if (arcTo > 0) {
    const a0 = ((ma - 90) * Math.PI) / 180;
    const a1 = ((360 - 90) * Math.PI) / 180;
    const rr = r * 0.82;
    const large = 360 - ma > 180 ? 1 : 0;
    arc = `M 0 0 L ${Math.cos(a0) * rr} ${Math.sin(a0) * rr} A ${rr} ${rr} 0 ${large} 1 ${Math.cos(a1) * rr} ${Math.sin(a1) * rr} Z`;
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      <circle r={r} fill={K.panel} stroke={K.white} strokeWidth={5} />
      {arc ? <path d={arc} fill={K.red} opacity={0.55 * arcTo} /> : null}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const r0 = i % 3 === 0 ? r * 0.78 : r * 0.86;
        return (
          <line
            key={i}
            x1={Math.cos(a) * r0}
            y1={Math.sin(a) * r0}
            x2={Math.cos(a) * r * 0.93}
            y2={Math.sin(a) * r * 0.93}
            stroke={K.white}
            strokeWidth={i % 3 === 0 ? 5 : 3}
            strokeLinecap="round"
          />
        );
      })}
      <path d={hand(ha, r * 0.5)} stroke={K.white} strokeWidth={8} strokeLinecap="round" />
      <path d={hand(ma, r * 0.76)} stroke={K.redGlow} strokeWidth={5} strokeLinecap="round" />
      <circle r={8} fill={K.white} />
    </g>
  );
};

// ---- Speech bubble -------------------------------------------------------
export const Bubble: React.FC<{
  x: number; // tail tip
  y: number;
  lines: string[];
  size?: number;
  o?: number;
  k?: number;
  dx?: number; // box centre offset from tail
  red?: boolean;
  chars?: number; // typewriter: visible characters
}> = ({ x, y, lines, size = 40, o = 1, k = 1, dx = 0, red, chars }) => {
  const longest = Math.max(...lines.map((l) => l.length));
  const w = longest * size * 0.56 + size * 1.4;
  const h = lines.length * size * 1.25 + size * 0.9;
  const bx = dx - w / 2;
  const by = -30 - h;
  let left = chars ?? 1e9;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      <rect x={bx} y={by} width={w} height={h} rx={size * 0.6} fill={red ? K.redDeep : K.panel} stroke={red ? K.redGlow : K.white} strokeWidth={3.5} />
      <path d={`M -16 -31 L 0 0 L 16 -31`} fill={red ? K.redDeep : K.panel} stroke={red ? K.redGlow : K.white} strokeWidth={3.5} strokeLinejoin="round" />
      <rect x={-14} y={-36} width={28} height={8} fill={red ? K.redDeep : K.panel} />
      {lines.map((l, i) => {
        const shown = l.slice(0, Math.max(0, left));
        left -= l.length;
        return (
          <text
            key={i}
            x={dx}
            y={by + size * 0.45 + (i + 1) * size * 1.25 - size * 0.25}
            textAnchor="middle"
            fontFamily={SANS}
            fontWeight={700}
            fontSize={size}
            fill={K.white}
          >
            {shown}
          </text>
        );
      })}
    </g>
  );
};

// ---- Captions ------------------------------------------------------------
export const Cap: React.FC<{
  g: number;
  kicker?: string;
  big?: React.ReactNode;
  at: number;
  bigAt?: number;
  until?: number;
  size?: number;
  top?: number;
}> = ({ g, kicker, big, at, bigAt, until = 1e9, size = 104, top = 250 }) => {
  const out = R(g, until - 0.2, until, 1, 0);
  const kIn = R(g, at, at + 0.25);
  const ba = bigAt ?? at + 0.1;
  const bIn = R(g, ba, ba + 0.3);
  const bK = R(g, ba, ba + 0.35, 1.25, 1, back);
  const n = kicker ? Math.floor(R(g, at, at + 0.4, 0, kicker.length, (t) => t)) : 0;
  return (
    <div style={{ position: "absolute", left: 84, top, right: 70, opacity: out }}>
      <div
        style={{
          position: "absolute",
          left: -28,
          top: 6,
          width: 8,
          height: R(g, at, at + 0.35, 0, kicker ? size + 70 : size),
          background: K.red,
        }}
      />
      {kicker ? (
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: 7,
            color: K.redGlow,
            opacity: kIn,
            height: 48,
          }}
        >
          {kicker.slice(0, n)}
        </div>
      ) : null}
      {big ? (
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 900,
            fontSize: size,
            lineHeight: 1.02,
            color: K.white,
            opacity: bIn,
            transform: `scale(${bK})`,
            transformOrigin: "left center",
            marginTop: 6,
          }}
        >
          {big}
        </div>
      ) : null}
    </div>
  );
};

export const Red: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: K.redGlow }}>{children}</span>
);

// ---- Shared SVG defs -----------------------------------------------------
export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="redfloor" cx="0.5" cy="1" r="0.8">
      <stop offset="0" stopColor="#3A0508" stopOpacity="0.85" />
      <stop offset="0.6" stopColor="#140203" stopOpacity="0.5" />
      <stop offset="1" stopColor="#000" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="beamW" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
      <stop offset="1" stopColor="#fff" stopOpacity="0.05" />
    </linearGradient>
    <linearGradient id="beamR" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={K.redGlow} stopOpacity="0.55" />
      <stop offset="1" stopColor={K.redGlow} stopOpacity="0.06" />
    </linearGradient>
    <radialGradient id="pool" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
      <stop offset="1" stopColor="#fff" stopOpacity="0" />
    </radialGradient>
    <filter id="soft" x="-30%" y="-10%" width="160%" height="120%">
      <feGaussianBlur stdDeviation="10" />
    </filter>
  </defs>
);

export const Beam: React.FC<{ x: number; y: number; w?: number; o?: number; red?: boolean }> = ({
  x,
  y,
  w = 300,
  o = 1,
  red,
}) => (
  <g opacity={o}>
    <polygon
      points={`${x - 24},-40 ${x + 24},-40 ${x + w / 2},${y} ${x - w / 2},${y}`}
      fill={red ? "url(#beamR)" : "url(#beamW)"}
      filter="url(#soft)"
    />
    <ellipse cx={x} cy={y} rx={w / 2 + 20} ry={24} fill="url(#pool)" />
  </g>
);

export const Ground: React.FC<{ g: number; at?: number; y?: number }> = ({ g, at = -1, y = GY }) => (
  <Draw d={`M 40 ${y} H 1040`} p={at < 0 ? 1 : R(g, at, at + 0.5, 0, 1, inOut)} c={K.grey} w={3} />
);
