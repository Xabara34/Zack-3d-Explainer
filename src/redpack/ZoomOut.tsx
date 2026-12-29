import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { K, R, SANS, SERIF, back } from "../sandwich/kit";

// "Zoom out" — one continuous, log-scale camera pull from you (1.7 m) to the
// observable universe (93 billion light-years). Every object is drawn at its true
// relative size. Music: "Memory Reboot" from 9.76 s — build-up, drop at 15.0 s.
export const ZOOM_FRAMES = 900;
const DROP = 15.0;
const BEAT = 0.75;
const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
const CX = 540;
const CY = 900;
const FRAME_W = 1080; // the field of view spans the frame width

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const smooth = (x: number) => x * x * (3 - 2 * x);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const rand = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** log10 of the field of view (metres) at time t */
const logFov = (t: number) => {
  if (t < 2.0) return 0.62;
  if (t < DROP) return 0.62 + (7.55 - 0.62) * smooth((t - 2.0) / (DROP - 2.0));
  if (t < 25.6) return 7.55 + (27.2 - 7.55) * easeOut((t - DROP) / (25.6 - DROP));
  return 27.2 + (t - 25.6) * 0.012;
};
const kick = (t: number) => (t < DROP - 0.02 || t > 28.6 ? 0 : Math.max(0, 1 - ((t - DROP) % BEAT) / 0.22));

type Obj = { d: number; name: string; size: string; icon: (o: number) => React.ReactNode };
const NS = { vectorEffect: "non-scaling-stroke" as const };
const line = (o: number, c = K.white, w = 3) => ({ fill: "none", stroke: c, strokeWidth: w, opacity: o, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, ...NS });

// spiral galaxy arm points
const spiral = (arms: number, turns: number, r0: number, r1: number) => {
  const out: string[] = [];
  for (let a = 0; a < arms; a++) {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const p = i / 80;
      const th = p * turns * Math.PI * 2 + (a * Math.PI * 2) / arms;
      const r = r0 + (r1 - r0) * Math.pow(p, 0.9);
      pts.push(`${(Math.cos(th) * r).toFixed(4)},${(Math.sin(th) * r).toFixed(4)}`);
    }
    out.push(pts.join(" "));
  }
  return out;
};
const MW_ARMS = spiral(4, 0.9, 0.04, 0.5);
const WEB = Array.from({ length: 260 }).map((_, i) => {
  const r = Math.sqrt(rand(i * 3 + 1)) * 0.49;
  const a = rand(i * 7 + 2) * Math.PI * 2;
  return [Math.cos(a) * r, Math.sin(a) * r] as [number, number];
});
const WEB_LINKS: [number, number][] = [];
WEB.forEach((p, i) => {
  WEB.forEach((q, j) => {
    if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.055) WEB_LINKS.push([i, j]);
  });
});

const OBJS: Obj[] = [
  {
    d: 1.7,
    name: "YOU",
    size: "1.7 m",
    icon: (o) => (
      <g {...line(o, K.white, 6)}>
        <circle cx={0} cy={-0.4} r={0.08} />
        <path d="M0 -0.32 L0 0.1 M0 -0.2 L-0.18 0.0 M0 -0.2 L0.18 0.0 M0 0.1 L-0.13 0.5 M0 0.1 L0.13 0.5" />
      </g>
    ),
  },
  {
    d: 30,
    name: "BLUE WHALE",
    size: "30 m",
    icon: (o) => (
      <g {...line(o, K.white, 4)}>
        <path d="M-0.5 0 Q-0.3 -0.15 0.2 -0.08 Q0.38 -0.05 0.44 0.02 L0.5 -0.1 L0.5 0.1 L0.44 0.02 Q0.3 0.1 -0.1 0.08 Q-0.4 0.07 -0.5 0 Z" />
        <circle cx={-0.36} cy={-0.02} r={0.008} fill={K.white} />
      </g>
    ),
  },
  {
    d: 330,
    name: "EIFFEL TOWER",
    size: "330 m",
    icon: (o) => (
      <g {...line(o, K.white, 4)}>
        <path d="M-0.2 0.5 L-0.03 -0.5 L0.03 -0.5 L0.2 0.5 M-0.13 0.12 L0.13 0.12 M-0.07 -0.18 L0.07 -0.18 M-0.11 0.5 Q0 0.3 0.11 0.5" />
      </g>
    ),
  },
  {
    d: 8849,
    name: "MOUNT EVEREST",
    size: "8,849 m tall",
    icon: (o) => (
      <g {...line(o, K.white, 4)}>
        <path d="M-0.5 0.32 L-0.1 -0.4 L0.05 -0.15 L0.16 -0.27 L0.5 0.32 Z M-0.2 -0.22 L-0.1 -0.4 L-0.01 -0.22 L-0.07 -0.26 Z" />
      </g>
    ),
  },
  {
    d: 4.8e6,
    name: "THE SAHARA",
    size: "4,800 km wide",
    icon: (o) => (
      <g {...line(o, K.white, 3)}>
        <path d="M-0.5 0.05 Q-0.35 -0.08 -0.2 0.05 T0.1 0.05 T0.4 0.05 L0.5 0.0 M-0.45 0.2 Q-0.3 0.08 -0.15 0.2 T0.15 0.2 T0.45 0.2 M-0.3 -0.1 Q-0.15 -0.22 0 -0.1 T0.3 -0.1" />
        <circle cx={0.28} cy={-0.32} r={0.06} />
      </g>
    ),
  },
  {
    d: 1.2742e7,
    name: "EARTH",
    size: "12,742 km",
    icon: (o) => (
      <g {...line(o, K.white, 4)}>
        <circle r={0.5} fill={K.redDeep} fillOpacity={0.35 * o} />
        <ellipse rx={0.22} ry={0.5} />
        <ellipse rx={0.42} ry={0.5} opacity={0.5} />
        <path d="M-0.5 0 L0.5 0 M-0.43 -0.25 L0.43 -0.25 M-0.43 0.25 L0.43 0.25" opacity={0.6} />
      </g>
    ),
  },
  {
    d: 7.688e8,
    name: "THE MOON'S ORBIT",
    size: "768,800 km across",
    icon: (o) => (
      <g opacity={o}>
        <circle r={0.5} {...line(1, K.grey, 3)} strokeDasharray="6 10" />
        <circle cx={0.354} cy={-0.354} r={0.012} fill={K.white} />
      </g>
    ),
  },
  {
    d: 1.3927e9,
    name: "THE SUN",
    size: "1.39 million km",
    icon: (o) => (
      <g opacity={o}>
        <circle r={0.5} fill={K.red} fillOpacity={0.55} />
        <circle r={0.5} {...line(1, K.redGlow, 5)} />
        <circle r={0.42} {...line(0.6, K.redGlow, 2)} />
      </g>
    ),
  },
  {
    d: 2.992e11,
    name: "EARTH'S ORBIT",
    size: "300 million km across",
    icon: (o) => (
      <g opacity={o}>
        <circle r={0.5} {...line(1, K.grey, 3)} strokeDasharray="6 10" />
        <circle cx={-0.5} cy={0} r={0.012} fill={K.white} />
      </g>
    ),
  },
  {
    d: 9.0e12,
    name: "THE SOLAR SYSTEM",
    size: "9 billion km",
    icon: (o) => (
      <g opacity={o}>
        {[0.5, 0.32, 0.17, 0.1, 0.05].map((r, i) => (
          <g key={r}>
            <circle r={r} {...line(1, K.grey, 2)} />
            <circle cx={Math.cos(i * 2.1) * r} cy={Math.sin(i * 2.1) * r} r={0.01} fill={K.white} />
          </g>
        ))}
      </g>
    ),
  },
  {
    d: 8.02e16,
    name: "NEAREST STAR",
    size: "4.24 light-years away",
    icon: (o) => (
      <g opacity={o}>
        <path d="M0 0 L0.5 0" {...line(1, K.redGlow, 3)} strokeDasharray="8 10" />
        <circle cx={0.5} cy={0} r={0.014} fill={K.redGlow} />
      </g>
    ),
  },
  {
    d: 9.46e20,
    name: "THE MILKY WAY",
    size: "100,000 light-years",
    icon: (o) => (
      <g opacity={o}>
        <circle r={0.08} fill={K.redGlow} opacity={0.25} />
        {MW_ARMS.map((p, i) => (
          <polyline key={i} points={p} {...line(1, i % 2 ? K.white : K.redGlow, 4)} />
        ))}
      </g>
    ),
  },
  {
    d: 4.73e22,
    name: "ANDROMEDA",
    size: "2.5 million light-years away",
    icon: (o) => (
      <g opacity={o}>
        <path d="M0 0 L0.47 -0.17" {...line(1, K.grey, 3)} strokeDasharray="8 10" />
        <g transform="translate(0.47 -0.17) rotate(-35) scale(0.07 0.035)">
          {MW_ARMS.map((p, i) => (
            <polyline key={i} points={p} {...line(1, K.white, 2)} />
          ))}
        </g>
      </g>
    ),
  },
  {
    d: 8.8e26,
    name: "OBSERVABLE UNIVERSE",
    size: "93 billion light-years",
    icon: (o) => (
      <g opacity={o}>
        {WEB_LINKS.map(([a, b], i) => (
          <line key={i} x1={WEB[a][0]} y1={WEB[a][1]} x2={WEB[b][0]} y2={WEB[b][1]} {...line(0.5, K.red, 2)} />
        ))}
        {WEB.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={0.0025} fill={i % 4 ? K.white : K.redGlow} />
        ))}
        <circle r={0.5} {...line(1, K.redGlow, 3)} />
      </g>
    ),
  },
];

const fmtFov = (m: number) => {
  const LY = 9.461e15;
  if (m < 1000) return `${m < 10 ? m.toFixed(1) : Math.round(m)} m`;
  if (m < 1e9) return `${Math.round(m / 1000).toLocaleString("en-US")} km`;
  if (m < 0.1 * LY) {
    const km = m / 1000;
    if (km < 1e9) return `${(km / 1e6).toFixed(km < 1e7 ? 1 : 0)} million km`;
    if (km < 1e12) return `${(km / 1e9).toFixed(km < 1e10 ? 1 : 0)} billion km`;
    return `${(km / 1e12).toFixed(1)} trillion km`;
  }
  const ly = m / LY;
  if (ly < 1e6) return `${ly < 10 ? ly.toFixed(1) : Math.round(ly).toLocaleString("en-US")} light-years`;
  if (ly < 1e9) return `${(ly / 1e6).toFixed(ly < 1e7 ? 1 : 0)} million light-years`;
  return `${(ly / 1e9).toFixed(0)} billion light-years`;
};

// ---- warp streaks: lines rushing into the centre while zooming fast --------
const Warp: React.FC<{ t: number; speed: number }> = ({ t, speed }) => {
  const s = clamp((speed - 0.4) / 2.5);
  if (s <= 0) return null;
  return (
    <g>
      {Array.from({ length: 90 }).map((_, i) => {
        const a = rand(i) * Math.PI * 2;
        const ph = (rand(i + 50) + t * (0.6 + rand(i + 9) * 0.8) * (1 + speed)) % 1;
        const r = 1300 * (1 - ph);
        const len = 30 + s * 260 * (1 - ph);
        return (
          <line
            key={i}
            x1={CX + Math.cos(a) * r}
            y1={CY + Math.sin(a) * r}
            x2={CX + Math.cos(a) * (r + len)}
            y2={CY + Math.sin(a) * (r + len)}
            stroke={i % 6 ? K.white : K.redGlow}
            strokeWidth={1.5 + rand(i + 3) * 2}
            opacity={s * (0.15 + 0.5 * ph)}
          />
        );
      })}
    </g>
  );
};

const Stars: React.FC<{ L: number }> = ({ L }) => {
  // star field fades in once we leave the Earth, layered with slight parallax
  const o = clamp((L - 7.8) / 1.2) * 0.9;
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      {Array.from({ length: 140 }).map((_, i) => {
        const depth = 0.3 + rand(i + 4) * 0.7;
        const sc = 1 + ((L * depth * 0.35) % 1) * 0.0; // static field, twinkle below
        const x = rand(i) * 1080;
        const y = rand(i + 77) * 1920;
        return <circle key={i} cx={CX + (x - CX) * sc} cy={CY + (y - CY) * sc} r={0.8 + depth * 1.8} fill={i % 9 ? K.white : K.redGlow} opacity={0.25 + 0.5 * Math.abs(Math.sin(L * 3 + i))} />;
      })}
    </g>
  );
};

export const ZoomOut: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / 30;
  const L = logFov(t);
  const speed = (logFov(t + 1 / 30) - L) * 30; // decades per second
  const fov = Math.pow(10, L);
  const k = kick(t);
  const rot = t * 2.2 + (t > DROP ? (t - DROP) * 3 : 0);
  const shake = (rand(g) - 0.5) * 8 * k;
  const flash = t > DROP - 0.05 && t < DROP + 0.3 ? 1 - Math.abs(t - DROP) / 0.3 : 0;

  // which object is "framed" now (ring ~50% of frame)
  const pxOf = (d: number) => (d / fov) * FRAME_W;
  const framed = OBJS.filter((o) => pxOf(o.d) > 300 && pxOf(o.d) < 1500).sort(
    (a, b) => Math.abs(Math.log(pxOf(a.d) / 650)) - Math.abs(Math.log(pxOf(b.d) / 650)),
  )[0];
  const youPx = pxOf(1.7);
  const marker = clamp((40 - youPx) / 30);

  // end text
  const endA = R(g, 25.7, 26.0);
  const endB = R(g, 26.45, 26.75);
  const endOut = R(g, 29.0, 29.9, 1, 0);

  return (
    <AbsoluteFill style={{ background: K.bg, overflow: "hidden" }}>
      <Audio src={staticFile("reboot/music4.m4a")} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <style>{`.ns, .ns * { vector-effect: non-scaling-stroke; }`}</style>
        <defs>
          <radialGradient id="zv" cx="50%" cy="47%" r="72%">
            <stop offset="40%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor={K.redDeep} stopOpacity={0.55 + k * 0.35} />
          </radialGradient>
          <radialGradient id="zc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={K.red} stopOpacity={0.3 + k * 0.2} />
            <stop offset="100%" stopColor={K.red} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r={480} fill="url(#zc)" />
        <Stars L={L} />
        <Warp t={t} speed={speed} />
        <g transform={`translate(${CX + shake} ${CY + shake * 0.6}) rotate(${rot})`}>
          {OBJS.map((o, i) => {
            const D = pxOf(o.d);
            if (D < 1.5 || D > 9000) return null;
            const ringO = clamp((D - 4) / 40) * clamp((6000 - D) / 3000);
            const iconO = clamp((D - 40) / 160) * clamp((3800 - D) / 1600);
            const isFramed = framed === o;
            const ring = i === 0 ? null : (
              <circle r={D / 2} fill="none" stroke={isFramed ? K.redGlow : K.grey} strokeWidth={isFramed ? 3 + k * 3 : 1.5} opacity={ringO * (isFramed ? 0.9 : 0.35)} />
            );
            return (
              <g key={o.name}>
                {ring}
                {/* keep icons upright while the scene slowly rotates */}
                <g className="ns" transform={`rotate(${-rot}) scale(${D})`}>{o.icon(iconO)}</g>
                {D < 40 && D > 1.5 && i > 0 ? <circle r={2.5} fill={K.white} opacity={0.6 * clamp(D / 10)} /> : null}
              </g>
            );
          })}
          {/* "you are here" */}
          <g opacity={marker} transform={`rotate(${-rot})`}>
            <circle r={7 + k * 4} fill={K.redGlow} />
            <circle r={22 + ((t * 30) % 30)} fill="none" stroke={K.redGlow} strokeWidth={3} opacity={1 - ((t * 30) % 30) / 30} />
          </g>
        </g>
        <rect width={1080} height={1920} fill="url(#zv)" />
      </svg>

      {/* you-are-here label */}
      <div style={{ position: "absolute", left: CX + 40, top: CY - 22, fontFamily: MONO, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: K.redGlow, opacity: marker * (1 - endA) }}>
        ← YOU ARE HERE
      </div>

      {/* opening hook */}
      <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center", opacity: R(g, 1.7, 2.3, 1, 0) }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 150, letterSpacing: -5, color: K.white, lineHeight: 1 }}>THIS IS</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 190, letterSpacing: -6, color: K.redGlow, lineHeight: 1 }}>YOU.</div>
      </div>
      <div style={{ position: "absolute", top: 1440, left: 0, right: 0, textAlign: "center", opacity: R(g, 0.6, 0.9) * R(g, 2.3, 2.8, 1, 0) }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 64, color: K.white }}>now let's zoom out.</div>
      </div>

      {/* HUD: field of view */}
      <div style={{ position: "absolute", top: 110, left: 70, right: 70, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 30, letterSpacing: 4, color: K.grey, opacity: R(g, 2.0, 2.5) * (1 - endA) }}>
        <span>FIELD OF VIEW</span>
        <span>
          10<sup style={{ color: K.redGlow }}>{Math.floor(L)}</sup> m
        </span>
      </div>
      <div style={{ position: "absolute", top: 160, left: 70, right: 70, fontFamily: SANS, fontWeight: 900, fontSize: 64, color: K.white, opacity: R(g, 2.0, 2.5) * (1 - endA) }}>
        {fmtFov(fov)}
      </div>
      <div style={{ position: "absolute", top: 250, left: 70, right: 70, height: 4, background: K.dim, opacity: R(g, 2.0, 2.5) * (1 - endA) }}>
        <div style={{ width: `${clamp((L - 0.62) / (27.2 - 0.62)) * 100}%`, height: "100%", background: K.redGlow }} />
      </div>

      {/* object caption */}
      {framed && t > 2.2 && t < 25.8 ? (
        <div key={framed.name} style={{ position: "absolute", top: 1500, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: framed.name.length > 14 ? 78 : 96, letterSpacing: -2, color: K.white, lineHeight: 1 }}>{framed.name}</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: K.redGlow, marginTop: 16 }}>{framed.size}</div>
        </div>
      ) : null}

      {/* ending */}
      <div style={{ position: "absolute", top: 1380, left: 60, right: 60, textAlign: "center", opacity: endOut }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 66, color: K.white, opacity: endA, transform: `translateY(${(1 - endA) * 30}px)` }}>
          all of this…
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 82, lineHeight: 1.04, letterSpacing: -2, color: K.white, marginTop: 24, opacity: endB, transform: `scale(${R(g, 26.45, 26.75, 1.3, 1, back)})` }}>
          AND YOU&apos;RE WORRIED ABOUT
          <br />
          <span style={{ color: K.redGlow }}>WHAT THEY THINK?</span>
        </div>
      </div>

      <AbsoluteFill
        style={{
          background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, transparent 2px, transparent 5px)",
          transform: `translateY(${(g * 2) % 5}px)`,
        }}
      />
      <AbsoluteFill style={{ background: K.white, opacity: Math.max(0, flash) * 0.7 }} />
    </AbsoluteFill>
  );
};
