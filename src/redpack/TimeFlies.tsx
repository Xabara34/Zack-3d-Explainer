import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { K, R, popAt, SANS, SERIF, back, inOut, W } from "../sandwich/kit";
import { CHUNKS } from "./timeWords";

// "Why does every year feel shorter?" — original voiceover, music and visuals.
// 1080x1920, 30 fps. All times below are in SECONDS, taken from the voiceover.
export const TIME_FRAMES = 1364;

const win = (g: number, a: number, b: number, f = 0.25) =>
  Math.min(R(g, a, a + f), R(g, b - f, b, 1, 0));

// ---- tiny line icons (drawn in a 100x100 box centred on 0,0) -------------
const ICONS: Record<string, string> = {
  mountain: "M-42 30 L-12 -22 L4 2 L16 -14 L42 30 Z M-20 -8 L-12 -22 L-4 -8",
  plane: "M-40 6 L40 -6 M-4 0 L-22 -30 L-10 -30 L14 -2 M-4 2 L-20 30 L-8 30 L14 4 M30 -4 L40 -20",
  sun: "M0 -16 A16 16 0 1 1 -0.1 -16 M0 -38 L0 -28 M0 28 L0 38 M-38 0 L-28 0 M28 0 L38 0 M-27 -27 L-20 -20 M20 20 L27 27 M27 -27 L20 -20 M-20 20 L-27 27",
  star: "M0 -36 L10 -12 L36 -10 L16 6 L22 32 L0 18 L-22 32 L-16 6 L-36 -10 L-10 -12 Z",
  wave: "M-42 10 Q-28 -6 -14 10 T14 10 T42 10 M-42 26 Q-28 10 -14 26 T14 26 T42 26 M10 -16 A10 10 0 1 1 9.9 -16",
  heart: "M0 30 L-32 -2 A16 16 0 0 1 0 -22 A16 16 0 0 1 32 -2 Z",
  music: "M-10 24 A10 8 0 1 1 -10.1 24 M0 24 L0 -30 L30 -38 L30 14 M20 14 A10 8 0 1 1 19.9 14",
  bus: "M-36 -26 L36 -26 L36 22 L-36 22 Z M-36 -4 L36 -4 M-22 22 L-22 32 M22 22 L22 32 M-28 10 L-20 10 M20 10 L28 10",
  desk: "M-30 10 L-30 -24 L30 -24 L30 10 M-42 10 L42 10 M-36 10 L-36 34 M36 10 L36 34",
  screen: "M-20 -36 L20 -36 L20 36 L-20 36 Z M-8 28 L8 28",
};
const Icon: React.FC<{ name: string; c: string; w?: number }> = ({ name, c, w = 5 }) => (
  <path d={ICONS[name]} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
);

// ---- one film frame -------------------------------------------------------
const Frame: React.FC<{
  x: number;
  y: number;
  icon?: string;
  lit?: number; // 0..1 how "new" (red glow) it is
  o?: number;
  k?: number;
  fw?: number;
  grey?: boolean;
}> = ({ x, y, icon, lit = 0, o = 1, k = 1, fw = 200, grey }) => {
  const fh = fw * 0.78;
  const stroke = grey ? K.grey : K.white;
  const holes = [];
  for (let i = 0; i < 5; i++) {
    const hx = -fw / 2 + 14 + i * ((fw - 36) / 4);
    holes.push(<rect key={`t${i}`} x={hx} y={-fh / 2 - 26} width={10} height={12} rx={2} fill={K.dim} />);
    holes.push(<rect key={`b${i}`} x={hx} y={fh / 2 + 14} width={10} height={12} rx={2} fill={K.dim} />);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      <rect x={-fw / 2 - 8} y={-fh / 2 - 34} width={fw + 16} height={fh + 68} fill="#070707" />
      {holes}
      <rect
        x={-fw / 2}
        y={-fh / 2}
        width={fw}
        height={fh}
        fill={lit > 0 ? K.redDeep : K.panel}
        fillOpacity={lit * 0.85 + 0.15}
        stroke={lit > 0.5 ? K.redGlow : stroke}
        strokeWidth={3}
      />
      {icon ? (
        <g transform={`scale(${fw / 200})`}>
          <Icon name={icon} c={grey ? K.grey : lit > 0.5 ? K.white : K.white} />
        </g>
      ) : null}
    </g>
  );
};

// ---- big headline ---------------------------------------------------------
const Head: React.FC<{
  g: number;
  at: number;
  until: number;
  lines: React.ReactNode[];
  top?: number;
  size?: number;
  kicker?: string;
}> = ({ g, at, until, lines, top = 230, size = 96, kicker }) => {
  const o = win(g, at, until, 0.2);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top, opacity: o, textAlign: "center" }}>
      {kicker ? (
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: 8,
            color: K.redGlow,
            marginBottom: 14,
            opacity: R(g, at, at + 0.3),
          }}
        >
          {kicker}
        </div>
      ) : null}
      {lines.map((l, i) => {
        const s = at + i * 0.18;
        return (
          <div
            key={i}
            style={{
              fontFamily: SANS,
              fontWeight: 900,
              fontSize: size,
              lineHeight: 1.04,
              letterSpacing: -2,
              color: K.white,
              opacity: R(g, s, s + 0.2),
              transform: `translateY(${R(g, s, s + 0.35, 40, 0)}px) scale(${R(g, s, s + 0.35, 1.12, 1, back)})`,
            }}
          >
            {l}
          </div>
        );
      })}
    </div>
  );
};
const Rd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: K.redGlow }}>{children}</span>
);
const It: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, letterSpacing: 0 }}>{children}</span>
);

// ---- karaoke captions -----------------------------------------------------
const Captions: React.FC<{ g: number }> = ({ g }) => {
  const t = g / 30;
  const ch = CHUNKS.find((c, i) => {
    const next = CHUNKS[i + 1];
    return t >= c[0][1] - 0.05 && t < (next ? next[0][1] - 0.05 : c[c.length - 1][2] + 0.8);
  });
  if (!ch) return null;
  const s = ch[0][1];
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1560,
        textAlign: "center",
        fontFamily: SANS,
        fontWeight: 900,
        fontSize: 64,
        lineHeight: 1.15,
        textTransform: "uppercase",
        transform: `scale(${R(g, s - 0.05, s + 0.12, 0.86, 1, back)})`,
      }}
    >
      {ch.map(([w, a], i) => {
        const on = t >= a - 0.03;
        return (
          <span
            key={i}
            style={{
              color: on ? K.white : "#4a4a4a",
              textShadow: on && t < (ch[i + 1]?.[1] ?? a + 0.4) ? `0 0 26px ${K.red}` : "none",
              WebkitTextStroke: on && t < (ch[i + 1]?.[1] ?? a + 0.4) ? `2px ${K.redGlow}` : "0",
            }}
          >
            {w}{" "}
          </span>
        );
      })}
    </div>
  );
};

// ---- REC badge (top-left) -------------------------------------------------
const RecBadge: React.FC<{ g: number }> = ({ g }) => {
  const t = g / 30;
  const show = win(g, 17.8, 45.5, 0.3);
  const paused = t > 39.6 && t < 41.9;
  const blink = Math.floor(g / 15) % 2 === 0 ? 1 : 0.35;
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        top: 110,
        opacity: show,
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: 36,
        letterSpacing: 6,
        color: paused ? K.grey : K.white,
      }}
    >
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: 15,
          background: paused ? K.dim : K.redGlow,
          opacity: paused ? 1 : blink,
          boxShadow: paused ? "none" : `0 0 24px ${K.redGlow}`,
        }}
      />
      {paused ? "PAUSED" : "REC"}
    </div>
  );
};

// ---- dark-red vignette + film grain dust ----------------------------------
const Atmos: React.FC<{ g: number }> = ({ g }) => {
  const dots = [];
  for (let i = 0; i < 46; i++) {
    const sx = (i * 397) % W;
    const sp = 12 + ((i * 7) % 20);
    const y = 1920 - (((g * sp) / 10 + i * 211) % 2100);
    const r = 1.5 + (i % 3);
    dots.push(<circle key={i} cx={sx + Math.sin((g + i * 40) / 50) * 20} cy={y} r={r} fill={K.red} opacity={0.18 + (i % 4) * 0.07} />);
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="vig" cx="50%" cy="48%" r="75%">
          <stop offset="55%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor={K.redDeep} stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#vig)" />
      {dots}
    </svg>
  );
};

// ===========================================================================
// S1 — hook: years flipping faster and faster (0 – 3.6)
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const Calendar: React.FC<{ g: number; t0: number; dur: number; y0: number; cy?: number; o?: number }> = ({
  g,
  t0,
  dur,
  y0,
  cy = 1000,
  o = 1,
}) => {
  const p = Math.max(0, Math.min(1, (g / 30 - t0) / dur));
  const idx = p * p * p * 130;
  const i = Math.floor(idx);
  const frac = idx - i;
  const yr = y0 + Math.floor(i / 12);
  const card = (m: number, y: number) => (
    <>
      <rect x={-230} y={-260} width={460} height={520} rx={26} fill="#0b0b0b" stroke={K.white} strokeWidth={6} />
      <rect x={-230} y={-260} width={460} height={120} rx={26} fill={K.red} />
      <rect x={-230} y={-170} width={460} height={30} fill={K.red} />
      <circle cx={-120} cy={-262} r={16} fill="none" stroke={K.white} strokeWidth={6} />
      <circle cx={120} cy={-262} r={16} fill="none" stroke={K.white} strokeWidth={6} />
      <text x={0} y={-178} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={70} fill={K.white}>
        {MONTHS[m % 12]}
      </text>
      <text x={0} y={110} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={190} fill={K.white} letterSpacing={-6}>
        {y}
      </text>
    </>
  );
  const shake = p > 0.6 ? Math.sin(g * 2.3) * 6 * (p - 0.6) : 0;
  return (
    <g transform={`translate(${540 + shake} ${cy})`} opacity={o}>
      {/* speed streaks */}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <line
          key={s}
          x1={-420}
          x2={-300 + ((g * 37 + s * 90) % 160)}
          y1={-200 + s * 80}
          y2={-200 + s * 80}
          stroke={K.red}
          strokeWidth={5}
          opacity={p * 0.7}
          strokeLinecap="round"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((s) => (
        <line
          key={`r${s}`}
          x1={420}
          x2={300 - ((g * 41 + s * 70) % 160)}
          y1={-160 + s * 80}
          y2={-160 + s * 80}
          stroke={K.red}
          strokeWidth={5}
          opacity={p * 0.7}
          strokeLinecap="round"
        />
      ))}
      {card(i, yr)}
      {/* page flying away */}
      <g transform={`translate(${frac * 620} ${frac * 260}) rotate(${frac * 35})`} opacity={1 - frac}>
        {card(Math.max(0, i - 1), y0 + Math.floor(Math.max(0, i - 1) / 12))}
      </g>
    </g>
  );
};

const S1: React.FC<{ g: number }> = ({ g }) => {
  const o = win(g, -1, 3.7, 0.3);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 190, textAlign: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 82, color: K.white, lineHeight: 1.02, letterSpacing: -3 }}>
          WHY DOES EVERY YEAR
        </div>
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 900,
            fontSize: 124,
            lineHeight: 1.05,
            letterSpacing: -4,
            color: K.white,
            transform: `scale(${R(g, 0.9, 1.3, 1, 1.08, back)})`,
          }}
        >
          FEEL <span style={{ color: K.redGlow }}>SHORTER?</span>
        </div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Calendar g={g} t0={0} dur={3.4} y0={2014} cy={1040} />
      </svg>
    </AbsoluteFill>
  );
};

// S2 — the life pie: one year is 1/5, 1/20, 1/50 (3.6 – 14.3)
const S2: React.FC<{ g: number }> = ({ g }) => {
  const o = win(g, 3.55, 14.35);
  if (o <= 0) return null;
  const age = 5 + R(g, 6.55, 7.1, 0, 15, inOut) + R(g, 8.45, 9.0, 0, 30, inOut);
  const n = Math.round(age);
  const slice = 360 / age;
  const cx = 540;
  const cy = 960;
  const r = 300 * R(g, 3.6, 4.1, 0.2, 1, back);
  const lines = [];
  for (let i = 0; i < n; i++) {
    const a = (-90 + (i * 360) / age) * (Math.PI / 180);
    lines.push(
      <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} stroke={K.dim} strokeWidth={n > 30 ? 2 : 4} />,
    );
  }
  const a0 = -90 * (Math.PI / 180);
  const a1 = (-90 + slice) * (Math.PI / 180);
  const large = slice > 180 ? 1 : 0;
  const pulse = 1 + Math.sin(g / 5) * 0.015;
  const zoom = R(g, 10.9, 14.2, 1, 1.3, inOut);
  // zoom towards the slice
  const mid = (-90 + slice / 2) * (Math.PI / 180);
  const fx = cx + Math.cos(mid) * r * 0.55;
  const fy = cy + Math.sin(mid) * r * 0.55;
  const tx = (cx - fx) * (zoom - 1);
  const ty = (cy - fy) * (zoom - 1);
  const label = age < 12 ? "1/5" : age < 35 ? "1/20" : "1/50";
  const pct = age < 12 ? "20%" : age < 35 ? "5%" : "2%";
  const labelPop = Math.max(R(g, 3.9, 4.2), 0) * (1 - R(g, 10.9, 11.3));
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <div style={{ position: "absolute", top: 200, left: 0, right: 0, textAlign: "center", opacity: 1 - R(g, 10.8, 11.1) }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: K.grey }}>WHEN YOU WERE</div>
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 900,
            fontSize: 220,
            lineHeight: 1,
            color: K.white,
            letterSpacing: -8,
          }}
        >
          {n}
        </div>
      </div>
      <Head g={g} at={11.0} until={14.35} top={200} size={88} lines={["EVERY YEAR IS A", <Rd key="s">SMALLER SLICE</Rd>]} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${tx} ${ty}) translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>
          <circle cx={cx} cy={cy} r={r + 30} fill={K.redDeep} opacity={0.18} />
          <circle cx={cx} cy={cy} r={r} fill="#0a0a0a" stroke={K.white} strokeWidth={6} />
          {lines}
          <path
            d={`M${cx} ${cy} L${cx + Math.cos(a0) * r * pulse} ${cy + Math.sin(a0) * r * pulse} A${r * pulse} ${r * pulse} 0 ${large} 1 ${
              cx + Math.cos(a1) * r * pulse
            } ${cy + Math.sin(a1) * r * pulse} Z`}
            fill={K.red}
            stroke={K.redGlow}
            strokeWidth={5}
          />
          <circle cx={cx} cy={cy} r={10} fill={K.white} />
        </g>
        <g opacity={labelPop}>
          <text x={540} y={1380} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={110} fill={K.redGlow}>
            {label}
          </text>
          <text x={540} y={1440} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} letterSpacing={6} fill={K.grey}>
            ONE YEAR = {pct} OF YOUR LIFE
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// S3 — "but there's a second reason" (14.35 – 17.6)
const S3: React.FC<{ g: number }> = ({ g }) => {
  const o = win(g, 14.35, 17.65);
  if (o <= 0) return null;
  const d = R(g, 14.5, 15.3);
  const L = 1400;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Head g={g} at={14.5} until={17.65} top={250} size={80} kicker="BUT THERE'S A" lines={["SECOND REASON"]} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(540 960) scale(${R(g, 14.5, 17.6, 1, 1.12)})`}>
          <circle r={290} fill="none" stroke={K.red} strokeWidth={8} strokeDasharray={1822} strokeDashoffset={1822 * (1 - d)} />
          <text
            y={150}
            textAnchor="middle"
            fontFamily={SANS}
            fontWeight={900}
            fontSize={440}
            fill="none"
            stroke={K.white}
            strokeWidth={8}
            strokeDasharray={L}
            strokeDashoffset={L * (1 - R(g, 14.7, 15.6))}
          >
            2
          </text>
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 1330,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 66,
          color: K.white,
          opacity: R(g, 15.9, 16.2),
        }}
      >
        AND THIS ONE{" "}
        <span style={{ color: K.redGlow, display: "inline-block", transform: `scale(${R(g, 16.7, 17.0, 1.5, 1, back)})` }}>
          YOU CAN CHANGE
        </span>
      </div>
    </AbsoluteFill>
  );
};

// S4+S5 — memories on a film strip: new experiences vs routine (17.65 – 31.3)
const NEW_ICONS = ["mountain", "plane", "sun", "wave", "star", "heart", "music", "mountain", "plane", "star", "sun", "heart"];
const S4: React.FC<{ g: number }> = ({ g }) => {
  const o = win(g, 17.65, 31.3);
  if (o <= 0) return null;
  const t = g / 30;
  // phase A: new experiences fill frames (20.3 – 23.2), then pull back to show the long strip (23.2 – 24.9)
  const pull = R(g, 23.0, 24.4, 1, 0.55, inOut) * R(g, 24.9, 25.4, 1, 1 / 0.55, inOut);
  const routine = t >= 25.1;
  const items: React.ReactNode[] = [];
  const count = 12;
  const fw = 200;
  const gap = 34;
  const span = (fw + gap) * count;
  // new-experience strip scrolls left as frames pop
  const scroll = R(g, 20.3, 23.2, 0, -(span - 900), inOut);
  if (!routine) {
    for (let i = 0; i < count; i++) {
      const at = 20.35 + i * 0.22;
      const p = popAt(g, at, 0.3);
      const lit = R(g, at, at + 0.15) * (1 - R(g, at + 0.5, at + 1.1)) + R(g, at, at + 0.15) * 0.35;
      items.push(
        <Frame key={i} x={180 + i * (fw + gap) + scroll} y={0} icon={t >= at ? NEW_ICONS[i] : undefined} lit={t >= at ? lit : 0} k={t >= at ? p.k : 1} fw={fw} />,
      );
    }
  } else {
    // routine: identical grey frames sliding by, then merge into one
    const merge = R(g, 29.8, 30.9, 0, 1, inOut);
    const rIcons = ["bus", "desk", "screen"];
    const slide = ((t - 25.1) * 260) % ((fw + gap) * 3);
    for (let i = 0; i < 9; i++) {
      const baseX = 540 + (i - 4) * (fw + gap) - slide + (fw + gap);
      const x = baseX * (1 - merge) + 540 * merge;
      items.push(<Frame key={i} x={x} y={0} icon={rIcons[i % 3]} grey fw={fw} o={1 - merge * 0.85 + (i === 4 ? merge * 0.85 : 0)} />);
    }
  }
  const memCount = routine ? 0 : Math.min(count, Math.floor(Math.max(0, (t - 20.35) / 0.22) + (t >= 20.35 ? 1 : 0)));
  const longArrow = R(g, 23.4, 24.3);
  const blurO = R(g, 30.0, 30.4);
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Head g={g} at={17.9} until={20.25} top={260} size={84} lines={["YOUR BRAIN MEASURES", <span key="a">TIME IN <Rd>MEMORIES</Rd></span>]} />
      <Head g={g} at={20.3} until={23.15} top={260} size={96} kicker="NEW EXPERIENCES" lines={[<span key="b">= <Rd>LOTS</Rd> OF THEM</span>]} />
      <Head g={g} at={23.2} until={25.1} top={260} size={90} kicker="WHEN YOU LOOK BACK" lines={[<span key="c">TIME FEELS <Rd>LONG</Rd></span>]} />
      <Head g={g} at={25.2} until={26.95} top={260} size={96} kicker="ROUTINE CREATES" lines={[<It key="d">almost none.</It>]} />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", opacity: win(g, 27.0, 29.75, 0.15) }}>
        {[
          ["SAME COMMUTE", 27.05],
          ["SAME DESK", 27.85],
          ["SAME SCREEN", 28.45],
        ].map(([w, a]) => (
          <div
            key={w as string}
            style={{
              fontFamily: SANS,
              fontWeight: 900,
              fontSize: 78,
              lineHeight: 1.1,
              color: t >= (a as number) + 0.6 ? K.grey : K.white,
              opacity: R(g, a as number, (a as number) + 0.15),
              transform: `scale(${R(g, a as number, (a as number) + 0.25, 1.3, 1, back)})`,
            }}
          >
            {w}
          </div>
        ))}
      </div>
      <Head g={g} at={29.8} until={31.3} top={260} size={92} kicker="AND THE WEEKS" lines={[<span key="e"><Rd>BLUR</Rd> INTO ONE</span>]} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="blr">
            <feGaussianBlur stdDeviation={6 * blurO} />
          </filter>
        </defs>
        <g transform={`translate(540 980) scale(${pull}) translate(-540 0)`} filter={routine ? "url(#blr)" : undefined}>
          {items}
        </g>
        {/* "feels long" measuring arrow */}
        <g opacity={longArrow * (1 - R(g, 24.9, 25.2))}>
          <line x1={540 - 480 * longArrow} x2={540 + 480 * longArrow} y1={1210} y2={1210} stroke={K.redGlow} strokeWidth={6} />
          <path d={`M${60 + 480 * (1 - longArrow)} 1190 L${40 + 480 * (1 - longArrow)} 1210 L${60 + 480 * (1 - longArrow)} 1230`} stroke={K.redGlow} strokeWidth={6} fill="none" />
          <path d={`M${1020 - 480 * (1 - longArrow)} 1190 L${1040 - 480 * (1 - longArrow)} 1210 L${1020 - 480 * (1 - longArrow)} 1230`} stroke={K.redGlow} strokeWidth={6} fill="none" />
        </g>
      </svg>
      {/* memory counter */}
      <div
        style={{
          position: "absolute",
          top: 1300,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 38,
          letterSpacing: 6,
          color: routine ? K.grey : K.white,
          opacity: R(g, 20.3, 20.6) * (1 - R(g, 29.9, 30.2)),
        }}
      >
        MEMORIES SAVED:{" "}
        <span style={{ color: routine ? K.grey : K.redGlow, fontSize: 60, fontWeight: 900 }}>{memCount}</span>
      </div>
    </AbsoluteFill>
  );
};

// S6 — one-week trip vs a month at home (31.3 – 35.2)
const S6: React.FC<{ g: number }> = ({ g }) => {
  const o = win(g, 31.3, 35.25);
  if (o <= 0) return null;
  const t = g / 30;
  const fw = 110;
  const gap = 18;
  const trip = [];
  for (let i = 0; i < 7; i++) {
    const at = 31.9 + i * 0.1;
    const p = popAt(g, at, 0.3);
    trip.push(<Frame key={i} x={130 + i * (fw + gap)} y={0} icon={NEW_ICONS[i]} lit={0.7} fw={fw} k={t >= at ? p.k : 0} o={p.o} />);
  }
  const home = [];
  for (let i = 0; i < 2; i++) {
    const at = 32.9 + i * 0.15;
    const p = popAt(g, at, 0.3);
    home.push(<Frame key={i} x={130 + i * (fw + gap)} y={0} icon={i ? "screen" : "desk"} grey fw={fw} k={t >= at ? p.k : 0} o={p.o} />);
  }
  const tripBar = R(g, 32.0, 33.0) * 820;
  const homeBar = R(g, 33.0, 33.6) * 240;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Head g={g} at={31.5} until={35.25} top={220} size={78} lines={["WHICH FEELS", <Rd key="l">LONGER?</Rd>]} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <text x={80} y={700} fontFamily={SANS} fontWeight={900} fontSize={52} fill={K.white} opacity={R(g, 31.7, 32.0)}>
          1-WEEK TRIP
        </text>
        <g transform="translate(0 820)">{trip}</g>
        <rect x={80} y={940} width={tripBar} height={22} rx={11} fill={K.redGlow} />
        <text x={80} y={1150} fontFamily={SANS} fontWeight={900} fontSize={52} fill={K.grey} opacity={R(g, 32.7, 33.0)}>
          1 MONTH AT HOME
        </text>
        <g transform="translate(0 1270)">{home}</g>
        <rect x={80} y={1390} width={homeBar} height={22} rx={11} fill={K.grey} />
        <text x={80 + tripBar + 20} y={962} fontFamily={SANS} fontWeight={800} fontSize={30} fill={K.redGlow} opacity={R(g, 33.6, 33.9)} letterSpacing={3}>
          {tripBar > 700 ? "" : ""}
        </text>
        <text x={1000} y={700} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={4} fill={K.redGlow} opacity={R(g, 33.8, 34.1)}>
          FEELS LONG
        </text>
        <text x={1000} y={1150} textAnchor="end" fontFamily={SANS} fontWeight={800} fontSize={30} letterSpacing={4} fill={K.grey} opacity={R(g, 34.2, 34.5)}>
          FEELS SHORT
        </text>
      </svg>
    </AbsoluteFill>
  );
};

// S7 — "this year flew by... your brain just stopped hitting record" (35.25 – 40.9)
const S7: React.FC<{ g: number }> = ({ g }) => {
  const o = win(g, 35.25, 40.95);
  if (o <= 0) return null;
  const t = g / 30;
  const calO = win(g, 35.3, 37.4, 0.2);
  const clockO = win(g, 37.4, 38.6, 0.2);
  const recO = R(g, 38.5, 38.8);
  const off = R(g, 39.75, 40.25);
  const sec = Math.floor(t) * 6;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Head g={g} at={35.4} until={36.05} top={230} size={88} lines={["IF THIS YEAR", <Rd key="f">FLEW BY…</Rd>]} />
      <Head g={g} at={36.1} until={37.45} top={230} size={88} lines={["…TIME DIDN'T", <span key="s" style={{ textDecoration: "line-through", textDecorationColor: K.redGlow, textDecorationThickness: 12 }}>SPEED UP</span>]} />
      <Head g={g} at={37.5} until={40.95} top={230} size={80} kicker="YOUR BRAIN JUST" lines={[<span key="r">STOPPED <Rd>HITTING RECORD</Rd></span>]} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Calendar g={g} t0={35.3} dur={2.3} y0={2026} cy={1040} o={calO} />
        <g transform="translate(540 1000)" opacity={clockO}>
          <circle r={260} fill="#0b0b0b" stroke={K.white} strokeWidth={8} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={0} y1={-230} x2={0} y2={-200} stroke={K.grey} strokeWidth={6} transform={`rotate(${i * 30})`} />
          ))}
          <line x1={0} y1={0} x2={0} y2={-200} stroke={K.redGlow} strokeWidth={6} transform={`rotate(${sec})`} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={-120} stroke={K.white} strokeWidth={12} transform="rotate(60)" strokeLinecap="round" />
          <circle r={14} fill={K.white} />
          <text y={340} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={36} letterSpacing={6} fill={K.grey}>
            SAME SPEED AS ALWAYS
          </text>
        </g>
        <g transform={`translate(540 1000) scale(${R(g, 38.5, 38.9, 0.5, 1, back)})`} opacity={recO}>
          <circle r={250} fill="none" stroke={K.white} strokeWidth={10} />
          <circle r={190 - off * 10} fill={off > 0.5 ? K.dim : K.redGlow} opacity={1} />
          {off < 0.5 ? <circle r={220 + Math.sin(g / 3) * 12} fill="none" stroke={K.red} strokeWidth={6} opacity={0.6} /> : null}
          <text y={360} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={70} letterSpacing={12} fill={off > 0.5 ? K.grey : K.white}>
            {off > 0.5 ? "■ STOPPED" : "● REC"}
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// S8 — CTA: do one new thing this week (40.95 – end)
const S8: React.FC<{ g: number }> = ({ g }) => {
  const o = R(g, 40.95, 41.2) * R(g, 45.0, 45.44, 1, 0);
  if (o <= 0) return null;
  const on = R(g, 41.9, 42.15);
  const rings = [0, 1, 2].map((i) => {
    const p = ((g / 30 - 42 + i * 0.5) % 1.5) / 1.5;
    return g / 30 < 42 ? null : (
      <circle key={i} r={190 + p * 260} fill="none" stroke={K.redGlow} strokeWidth={6} opacity={(1 - p) * 0.7} />
    );
  });
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Head g={g} at={41.0} until={46} top={230} size={96} kicker="THIS WEEK" lines={["DO ONE", <Rd key="n">NEW THING</Rd>]} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(540 1000) scale(${R(g, 41.0, 41.4, 0.7, 1, back)})`}>
          {rings}
          <circle r={250} fill="none" stroke={K.white} strokeWidth={10} />
          <circle r={190} fill={on > 0.5 ? K.redGlow : K.dim} />
          <g opacity={on}>
            <g transform="scale(2.4)">
              <Icon name="star" c={K.white} w={4} />
            </g>
          </g>
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 1320,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 66,
          color: K.white,
          opacity: R(g, 42.1, 42.5),
        }}
      >
        future you will remember it.
      </div>
    </AbsoluteFill>
  );
};

export const TimeFlies: React.FC = () => {
  const g = useCurrentFrame();
  // subtle Level-1 depth: slow breathing camera push on the whole stage
  const cam = 1 + Math.sin(g / 90) * 0.012 + (g / 1364) * 0.03;
  return (
    <AbsoluteFill style={{ background: K.bg, overflow: "hidden" }}>
      <Audio src={staticFile("timeflies/audio.m4a")} />
      <Atmos g={g} />
      <AbsoluteFill style={{ transform: `scale(${cam})` }}>
        <S1 g={g} />
        <S2 g={g} />
        <S3 g={g} />
        <S4 g={g} />
        <S6 g={g} />
        <S7 g={g} />
        <S8 g={g} />
      </AbsoluteFill>
      <RecBadge g={g} />
      <Captions g={g} />
    </AbsoluteFill>
  );
};
