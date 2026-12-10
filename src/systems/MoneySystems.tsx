import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  C,
  Defs,
  DrawPath,
  Pill,
  SANS,
  SegmentBar,
  Spotlight,
  StickFigure,
  backOut,
  inOut,
  pop,
  ramp,
  windowOpacity,
} from "../infographic/primitives";

// Narration-driven explainer: "Money follows systems, not effort."
// Times are taken from word timestamps of the voiceover (seconds → frames).
export const FPS = 30;
export const SYSTEMS_FRAMES = 1495; // 49.8 s
const s = (sec: number) => Math.round(sec * FPS);
const W = 1920;
const H = 1080;
const GROUND = 820;

// ---------------------------------------------------------------- helpers
const T: React.FC<{
  x: number;
  y: number;
  size: number;
  children: React.ReactNode;
  color?: string;
  weight?: number;
  opacity?: number;
  anchor?: "start" | "middle" | "end";
  scale?: number;
  spacing?: number;
}> = ({
  x,
  y,
  size,
  children,
  color = C.white,
  weight = 800,
  opacity = 1,
  anchor = "middle",
  scale = 1,
  spacing = 0.02,
}) => (
  <text
    x={0}
    y={0}
    transform={`translate(${x} ${y}) scale(${scale})`}
    textAnchor={anchor}
    fontFamily={SANS}
    fontWeight={weight}
    fontSize={size}
    letterSpacing={size * spacing}
    fill={color}
    opacity={opacity}
  >
    {children}
  </text>
);

const Coin: React.FC<{ x: number; y: number; r?: number; o?: number; sc?: number }> = ({
  x,
  y,
  r = 26,
  o = 1,
  sc = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${sc})`} opacity={o}>
    <circle r={r} fill="none" stroke={C.green} strokeWidth={4} />
    <text
      y={r * 0.38}
      textAnchor="middle"
      fontFamily={SANS}
      fontWeight={800}
      fontSize={r * 1.1}
      fill={C.green}
    >
      $
    </text>
  </g>
);

const Clock: React.FC<{ x: number; y: number; r?: number; t: number; o?: number }> = ({
  x,
  y,
  r = 60,
  t,
  o = 1,
}) => (
  <g transform={`translate(${x} ${y})`} opacity={o} stroke={C.white} strokeLinecap="round" fill="none">
    <circle r={r} strokeWidth={5} />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return (
        <line
          key={i}
          x1={Math.sin(a) * r * 0.78}
          y1={-Math.cos(a) * r * 0.78}
          x2={Math.sin(a) * r * 0.9}
          y2={-Math.cos(a) * r * 0.9}
          strokeWidth={3}
        />
      );
    })}
    <line x1={0} y1={0} x2={0} y2={-r * 0.7} strokeWidth={5} transform={`rotate(${t * 360})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.45} strokeWidth={6} transform={`rotate(${t * 30})`} />
  </g>
);

// Subtle background: vignette + faint floor grid with perspective (Level 1 depth)
const Floor: React.FC<{ o?: number; drift?: number }> = ({ o = 1, drift = 0 }) => {
  const lines = [];
  for (let i = -12; i <= 12; i++) {
    const xb = W / 2 + i * 260 + drift;
    lines.push(
      <line key={`v${i}`} x1={W / 2 + i * 40 + drift * 0.15} y1={GROUND} x2={xb} y2={H + 40} stroke="#1A1A1A" strokeWidth={2} />,
    );
  }
  for (let j = 0; j < 6; j++) {
    const y = GROUND + Math.pow(j / 6, 1.8) * 300;
    lines.push(<line key={`h${j}`} x1={0} y1={y} x2={W} y2={y} stroke="#161616" strokeWidth={2} />);
  }
  return (
    <g opacity={o}>
      {lines}
      <line x1={120} y1={GROUND} x2={W - 120} y2={GROUND} stroke={C.dim} strokeWidth={3} />
    </g>
  );
};

const Scene: React.FC<{ f: number; a: number; b: number; push?: number; children: React.ReactNode; fade?: number }> = ({
  f,
  a,
  b,
  push = 0.03,
  children,
  fade = 9,
}) => {
  if (f < a - 1 || f > b + 1) return null;
  const o = windowOpacity(f, a, b, fade);
  const sc = 1 + push * ramp(f, a, b, 0, 1, (t) => t);
  return (
    <g opacity={o} transform={`translate(${W / 2} ${H / 2}) scale(${sc}) translate(${-W / 2} ${-H / 2})`}>
      {children}
    </g>
  );
};

// deterministic PRNG
const prng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ------------------------------------------------------------- S2: effort
const S2: React.FC<{ f: number }> = ({ f }) => {
  const a = s(3.3);
  const b = s(11.5);
  const run = Math.sin(f * 0.55);
  const effort = ramp(f, s(3.6), s(7.0), 0, 1, inOut);
  const income = ramp(f, s(3.6), s(7.0), 0, 0.14, inOut);
  const q = pop(f, s(5.2));
  const neq = pop(f, s(9.2), 12);
  const beltShift = (f * 9) % 60;
  return (
    <Scene f={f} a={a} b={b}>
      <Floor o={0.9} />
      <Spotlight x={620} groundY={GROUND} width={420} intensity={0.8} />
      {/* treadmill */}
      <g stroke={C.white} strokeWidth={5} fill="none" strokeLinecap="round">
        <rect x={440} y={GROUND - 34} width={360} height={30} rx={15} />
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i} x1={455 + ((i * 60 + 360 - beltShift) % 360)} y1={GROUND - 28} x2={455 + ((i * 60 + 360 - beltShift) % 360)} y2={GROUND - 10} stroke={C.dim} />
        ))}
        <line x1={790} y1={GROUND - 34} x2={830} y2={GROUND - 230} />
        <line x1={830} y1={GROUND - 230} x2={770} y2={GROUND - 230} />
      </g>
      <g transform={`translate(0 ${Math.abs(run) * -8})`}>
        <StickFigure x={610} y={GROUND - 36} s={1.25} stride={run} tilt={8} />
      </g>
      {/* sweat */}
      {[0, 1, 2].map((i) => {
        const p = ((f + i * 12) % 36) / 36;
        return (
          <circle key={i} cx={560 - p * 50 - i * 10} cy={GROUND - 250 + p * 60} r={5} fill={C.white} opacity={(1 - p) * ramp(f, s(4), s(4.5))} />
        );
      })}
      <T x={620} y={220} size={64} opacity={ramp(f, s(3.4), s(3.9))}>
        WORK HARDER
      </T>
      <T x={620} y={300} size={64} opacity={q.opacity} color={C.white}>
        → GET RICH<tspan fill={C.yellow}>?</tspan>
      </T>
      {/* bars */}
      {[
        { label: "EFFORT", v: effort, col: C.white, x: 1180 },
        { label: "INCOME", v: income, col: C.green, x: 1440 },
      ].map((bar) => (
        <g key={bar.label} opacity={ramp(f, s(3.6), s(4.1))}>
          <rect x={bar.x - 60} y={GROUND - 440} width={120} height={440} rx={10} fill="none" stroke={C.dim} strokeWidth={4} />
          <rect x={bar.x - 52} y={GROUND - 8 - 424 * bar.v} width={104} height={424 * bar.v} rx={6} fill={bar.col} />
          <T x={bar.x} y={GROUND + 60} size={34} color={bar.col}>
            {bar.label}
          </T>
        </g>
      ))}
      <g opacity={neq.opacity} transform={`translate(1310 230) scale(${neq.scale})`}>
        <T x={-215} y={20} size={70}>
          EFFORT
        </T>
        <T x={0} y={22} size={90} color={C.red}>
          ≠
        </T>
        <T x={215} y={20} size={70} color={C.green}>
          INCOME
        </T>
      </g>
    </Scene>
  );
};

// ------------------------------------------------------------ S3: service
const S3: React.FC<{ f: number }> = ({ f }) => {
  const a = s(11.5);
  const b = s(19.1);
  const t0 = s(14.2);
  const every = 13; // frames per customer
  const served = Math.max(0, Math.min(10, Math.floor((f - t0) / every)));
  const deskX = 760;
  const custs = Array.from({ length: 12 }).map((_, i) => {
    const arrive = t0 + i * every;
    const x = Math.max(deskX + 230, deskX + 230 + (i - Math.max(0, (f - t0) / every)) * 105);
    const leaving = ramp(f, arrive + every - 6, arrive + every + 6);
    const done = f > arrive + every - 6;
    return { i, x: done ? deskX + 230 + leaving * 40 : x, o: done ? 1 - leaving : 1, done };
  });
  const cellTimes = Array.from({ length: 10 }).map((_, i) => t0 + (i + 1) * every - 4);
  const full = pop(f, s(18.45), 8);
  return (
    <Scene f={f} a={a} b={b}>
      <Floor o={0.9} />
      <Pill x={W / 2} y={120} text="SERVICE" size={34} opacity={ramp(f, a, a + 10)} />
      <g opacity={ramp(f, s(11.8), s(12.3))}>
        <Clock x={330} y={330} r={80} t={ramp(f, s(11.8), s(19), 0, 10, (x) => x)} />
        <T x={330} y={470} size={44}>
          10 HRS / DAY
        </T>
      </g>
      <Spotlight x={deskX} groundY={GROUND} width={360} intensity={0.8} />
      {/* desk */}
      <g stroke={C.white} strokeWidth={5} fill="none" strokeLinecap="round">
        <line x1={deskX + 40} y1={GROUND - 120} x2={deskX + 200} y2={GROUND - 120} />
        <line x1={deskX + 60} y1={GROUND - 120} x2={deskX + 60} y2={GROUND} />
        <line x1={deskX + 180} y1={GROUND - 120} x2={deskX + 180} y2={GROUND} />
      </g>
      <StickFigure x={deskX} y={GROUND} s={1.2} armUp={0.15 + 0.15 * Math.sin(f * 0.4)} />
      {custs.map((c) =>
        c.x < 1290 && c.o > 0.01 ? (
          <StickFigure key={c.i} x={c.x} y={GROUND} s={0.95} color={c.done ? C.grey : C.white} opacity={c.o * ramp(f, s(13.8), s(14.3))} />
        ) : null,
      )}
      {/* coins per customer */}
      {Array.from({ length: 10 }).map((_, i) => {
        const tt = t0 + (i + 1) * every - 6;
        const p = ramp(f, tt, tt + 18);
        return p > 0 && p < 1 ? <Coin key={i} x={deskX + 120} y={GROUND - 200 - p * 140} o={1 - p * p} r={24} /> : null;
      })}
      <g opacity={ramp(f, s(14.8), s(15.3))}>
        <T x={1560} y={300} size={40} color={C.grey} weight={700}>
          1 CUSTOMER → 1 PAYMENT
        </T>
        <T x={1560} y={390} size={34} color={C.white} weight={700}>
          CUSTOMERS HELPED
        </T>
        <T x={1560} y={480} size={90} color={C.green}>
          {served}
        </T>
        <T x={1560} y={560} size={28} color={C.grey} weight={700}>
          YOUR HOURS
        </T>
        <SegmentBar x={1560} y={605} cells={10} fillTimes={cellTimes} frame={f} cellW={30} cellH={34} />
      </g>
      <g opacity={full.opacity} transform={`translate(1560 690) scale(${full.scale})`}>
        <Pill x={0} y={0} text="AT CAPACITY" size={30} color={C.red} />
      </g>
    </Scene>
  );
};

// ------------------------------------------------- S4: product (L1 depth)
const crowd = (() => {
  const r = prng(77);
  const pts: { x: number; y: number; z: number; d: number }[] = [];
  for (let i = 0; i < 1400; i++) {
    const ang = r() * Math.PI * 2;
    const rad = 160 + Math.sqrt(r()) * 1500;
    pts.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad * 0.55, z: r(), d: rad });
  }
  return pts;
})();

const Box: React.FC<{ p: number; x: number; y: number; sc?: number; glow?: number }> = ({ p, x, y, sc = 1, glow = 0 }) => {
  // isometric box drawn on with p
  const d1 = "M -90 -40 L 0 -90 L 90 -40 L 0 10 Z";
  const d2 = "M -90 -40 L -90 70 L 0 120 L 0 10";
  const d3 = "M 90 -40 L 90 70 L 0 120";
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`}>
      {glow > 0 && <circle r={170} fill="url(#pool)" opacity={glow} />}
      <DrawPath d={d1} progress={ramp(p, 0, 0.4)} color={C.green} width={6} />
      <DrawPath d={d2} progress={ramp(p, 0.3, 0.7)} color={C.green} width={6} />
      <DrawPath d={d3} progress={ramp(p, 0.5, 0.9)} color={C.green} width={6} />
    </g>
  );
};

const S4: React.FC<{ f: number }> = ({ f }) => {
  const a = s(19.1);
  const b = s(25.3);
  const build = ramp(f, s(20.2), s(22.6), 0, 1, (t) => t);
  const pull = ramp(f, s(23.2), s(24.9), 0, 1, inOut); // camera pull-back
  const hammer = Math.sin(f * 0.6);
  const cx = 960;
  const cy = 560;
  return (
    <Scene f={f} a={a} b={b} push={0}>
      <g opacity={1 - pull}>
        <Floor o={0.9} />
        <Pill x={W / 2} y={120} text="PRODUCT" size={34} color={C.green} opacity={ramp(f, a, a + 10)} />
        <g opacity={ramp(f, s(19.4), s(19.9))}>
          <Clock x={330} y={330} r={80} t={ramp(f, s(19.4), s(23), 0, 8, (x) => x)} />
          <T x={330} y={470} size={44}>
            SAME 10 HRS
          </T>
        </g>
        <Spotlight x={720} groundY={GROUND} width={360} intensity={0.8} />
        <StickFigure x={720} y={GROUND} s={1.2} armUp={0.35 + 0.25 * hammer} tilt={10} />
      </g>
      {/* camera: box + crowd scaled together */}
      {(() => {
        const sc = 1 - pull * 0.62;
        const bx = 980 + (cx - 980) * pull;
        const by = 680 + (cy - 680) * pull;
        return (
          <g>
            {pull > 0 &&
              crowd.map((p, i) => {
                const depth = 0.55 + p.z * 0.6; // parallax layers
                const scl = 1 - pull * (0.62 - (1 - depth) * 0.25);
                const px = cx + p.x * scl * 0.62;
                const py = cy + p.y * scl * 0.62 + 30;
                const lit = ramp(f, s(23.6) + p.d / 40, s(23.6) + p.d / 40 + 8);
                if (px < -10 || px > W + 10 || py < -10 || py > H + 10) return null;
                const r = 2.2 + depth * 2.4;
                return <circle key={i} cx={px} cy={py} r={r} fill={lit > 0.5 ? C.green : C.white} opacity={pull * (0.35 + 0.65 * depth) * (0.4 + 0.6 * lit)} />;
              })}
            <Box p={build} x={bx} y={by} sc={sc * 1.2} glow={pull * 0.8} />
          </g>
        );
      })()}
      <g opacity={ramp(f, s(23.5), s(24.0))}>
        <T x={W / 2} y={140} size={62}>
          SOLD TO <tspan fill={C.green}>THOUSANDS</tspan>
        </T>
      </g>
    </Scene>
  );
};

// ----------------------------------------------------- S5: split compare
const S5: React.FC<{ f: number }> = ({ f }) => {
  const a = s(25.1);
  const b = s(34.3);
  const eq = ramp(f, s(25.4), s(26.6), 0, 1, inOut);
  const hourly = Math.max(0, Math.min(10, Math.floor((f - s(27.2)) / 7)));
  const burst = ramp(f, s(30.2), s(33.2), 0, 1, (t) => t * t);
  const once = pop(f, s(32.4), 10);
  const multi = Math.floor(burst * 1000);
  const lp = ramp(f, s(27.0), s(29.6), 0, 1, (t) => t);
  const rp = ramp(f, s(30.0), s(33.4), 0, 1, (t) => t);
  const rng = prng(9);
  const coins = Array.from({ length: 40 }).map(() => ({ x: rng() * 520 - 260, sp: 0.6 + rng() * 0.8, ph: rng() }));
  return (
    <Scene f={f} a={a} b={b} push={0.02}>
      <line x1={W / 2} y1={160} x2={W / 2} y2={980} stroke={C.dim} strokeWidth={3} strokeDasharray="10 14" opacity={ramp(f, a, a + 12)} />
      <Pill x={480} y={110} text="PAID PER HOUR" size={28} opacity={ramp(f, a, a + 12)} />
      <Pill x={1440} y={110} text="BUILT ONCE" size={28} color={C.green} opacity={ramp(f, a, a + 12)} />
      {[480, 1440].map((x) => (
        <g key={x}>
          <StickFigure x={x - 170} y={520} s={0.95} armUp={0.3 + 0.2 * Math.sin(f * 0.5 + x)} />
          <T x={x + 40} y={330} size={24} color={C.grey} weight={700} anchor="start">
            EFFORT
          </T>
          <rect x={x + 40} y={350} width={240} height={22} rx={11} fill="none" stroke={C.dim} strokeWidth={3} />
          <rect x={x + 44} y={354} width={232 * eq} height={14} rx={7} fill={C.white} />
        </g>
      ))}
      <T x={W / 2} y={460} size={30} color={C.grey} weight={700} opacity={ramp(f, s(25.6), s(26.0)) * (1 - ramp(f, s(26.8), s(27.2)))}>
        = SAME
      </T>
      {/* left: linear */}
      <g opacity={ramp(f, s(26.9), s(27.3))}>
        <Clock x={560} y={460} r={52} t={ramp(f, s(27), s(34), 0, 10, (x) => x)} />
        <T x={480} y={650} size={30} color={C.grey} weight={700}>
          HOURS WORKED → PAYMENTS
        </T>
        <T x={480} y={740} size={96} color={C.green}>
          ×{hourly}
        </T>
        <g transform="translate(250 960)">
          <line x1={0} y1={0} x2={460} y2={0} stroke={C.dim} strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-170} stroke={C.dim} strokeWidth={3} />
          <DrawPath d="M 0 0 L 440 -150" progress={lp} color={C.white} width={6} />
        </g>
      </g>
      {/* right: multiplied */}
      <g opacity={ramp(f, s(29.6), s(30.0))}>
        {coins.map((c, i) => {
          const p = (burst * 3 * c.sp + c.ph) % 1;
          return burst > 0.02 ? <Coin key={i} x={1600 + c.x * 0.5} y={610 - p * 200} r={16} o={(1 - p) * Math.min(1, burst * 4)} /> : null;
        })}
        <T x={1440} y={650} size={30} color={C.grey} weight={700}>
          ONE PIECE OF WORK → PAYMENTS
        </T>
        <T x={1440} y={740} size={96} color={C.green}>
          ×{multi >= 1000 ? "1000s" : multi}
        </T>
        <g transform="translate(1210 960)">
          <line x1={0} y1={0} x2={460} y2={0} stroke={C.dim} strokeWidth={3} />
          <line x1={0} y1={0} x2={0} y2={-170} stroke={C.dim} strokeWidth={3} />
          <DrawPath d="M 0 0 C 260 -10 360 -40 440 -165" progress={rp} color={C.green} width={6} />
        </g>
      </g>
      <g opacity={once.opacity} transform={`translate(1440 230) scale(${once.scale})`}>
        <T x={0} y={0} size={34} color={C.white}>
          DONE ONCE ✓
        </T>
      </g>
    </Scene>
  );
};

// -------------------------------------------------- S6: how much vs what
const S6: React.FC<{ f: number }> = ({ f }) => {
  const a = s(34.3);
  const b = s(41.1);
  const sw = ramp(f, s(38.0), s(38.8), 0, 1, inOut);
  const drift = ramp(f, a, b, -30, 30, (t) => t);
  const gear = f * 2.2 * sw;
  const flowP = (f % 24) / 24;
  // arrow from left source into cup (before) or gear (after)
  const targetX = 620 + (1300 - 620) * sw;
  return (
    <Scene f={f} a={a} b={b} push={0.025}>
      <g transform={`translate(${drift * 0.4} 0)`}>
        <Floor o={0.7} drift={drift} />
      </g>
      <g transform={`translate(${-drift * 0.2} 0)`}>
        <T x={W / 2} y={170} size={40} color={C.grey} weight={700} opacity={ramp(f, s(34.6), s(35.0))}>
          WEALTH IS LESS ABOUT
        </T>
        <T x={W / 2} y={260} size={78} opacity={ramp(f, s(36.4), s(36.9)) * (1 - 0.65 * sw)} scale={1 - 0.25 * sw}>
          HOW MUCH EFFORT
        </T>
        <T x={W / 2} y={350} size={40} color={C.grey} weight={700} opacity={ramp(f, s(38.1), s(38.5))}>
          AND MORE ABOUT
        </T>
        <T x={W / 2} y={445} size={78} color={C.green} opacity={ramp(f, s(38.8), s(39.3))} scale={ramp(f, s(38.8), s(39.4), 0.9, 1, backOut)}>
          WHAT YOU PUT IT INTO
        </T>
      </g>
      {/* effort source */}
      <g opacity={ramp(f, s(35), s(35.5))}>
        <StickFigure x={300} y={GROUND} s={1} armUp={0.45} />
        <T x={300} y={GROUND + 60} size={26} color={C.grey} weight={700}>
          EFFORT
        </T>
        <DrawPath d={`M 360 ${GROUND - 120} Q ${(360 + targetX) / 2} ${GROUND - 260} ${targetX - 60} ${GROUND - 150}`} progress={1} color={C.white} width={5} opacity={0.9} />
        {[0, 1, 2].map((i) => {
          const p = (flowP + i / 3) % 1;
          const x0 = 360, y0 = GROUND - 120, x2 = targetX - 60, y2 = GROUND - 150;
          const cx = (x0 + x2) / 2, cy = GROUND - 260;
          const x = (1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * cx + p * p * x2;
          const y = (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * cy + p * p * y2;
          return <circle key={i} cx={x} cy={y} r={8} fill={C.white} />;
        })}
      </g>
      {/* cup: hours */}
      <g opacity={ramp(f, s(35.5), s(36)) * (1 - 0.6 * sw)}>
        <path d={`M 560 ${GROUND - 170} L 585 ${GROUND} L 735 ${GROUND} L 760 ${GROUND - 170}`} stroke={C.white} strokeWidth={5} fill="none" />
        <rect x={590} y={GROUND - 150 + 0} width={140} height={146} fill={C.dim} stroke="none" opacity={0.8} />
        <T x={660} y={GROUND + 60} size={26} color={C.grey} weight={700}>
          HOURS
        </T>
        <Coin x={820} y={GROUND - 90} r={20} o={0.8} />
        <T x={860} y={GROUND - 80} size={26} color={C.grey} weight={700} anchor="start">
          ×1
        </T>
      </g>
      {/* gear: system */}
      <g opacity={ramp(f, s(37.6), s(38.2))}>
        <g transform={`translate(1360 ${GROUND - 110}) rotate(${gear})`} stroke={C.green} strokeWidth={6} fill="none">
          <circle r={70} />
          <circle r={24} />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={-12} y={-100} width={24} height={30} rx={4} transform={`rotate(${i * 36})`} />
          ))}
        </g>
        <T x={1360} y={GROUND + 60} size={26} color={C.green} weight={700}>
          SYSTEM
        </T>
        {Array.from({ length: 7 }).map((_, i) => {
          const p = ((f * 0.03 + i / 7) % 1) * sw;
          return <Coin key={i} x={1460 + p * 330} y={GROUND - 110 - Math.sin(i * 1.7) * 60 * p} r={18} o={sw * (1 - p)} />;
        })}
      </g>
    </Scene>
  );
};

// --------------------------------------------------------- S7: the goal
const S7: React.FC<{ f: number }> = ({ f }) => {
  const a = s(41.1);
  const b = SYSTEMS_FRAMES + 20;
  const intro = 1 - ramp(f, s(43.2), s(43.7));
  const chart = ramp(f, s(43.4), s(43.9));
  const draw = ramp(f, s(43.9), s(48.2), 0, 1, (t) => t);
  const end = pop(f, s(48.3), 12);
  const fadeOut = 1 - ramp(f, SYSTEMS_FRAMES - 14, SYSTEMS_FRAMES - 1);
  const X0 = 360;
  const Y0 = 820;
  const CW = 1200;
  const incomeD = `M ${X0} ${Y0 - 20} C ${X0 + 500} ${Y0 - 40} ${X0 + 850} ${Y0 - 160} ${X0 + CW} ${Y0 - 520}`;
  const hoursD = `M ${X0} ${Y0 - 150} L ${X0 + CW} ${Y0 - 150}`;
  return (
    <Scene f={f} a={a} b={b} push={0.02}>
      <g opacity={fadeOut}>
        <g opacity={intro}>
          <Floor o={0.9} />
          <Spotlight x={W / 2} groundY={GROUND} width={380} intensity={0.8} />
          <StickFigure x={W / 2} y={GROUND} s={1.3} armUp={0.4 + 0.3 * Math.sin(f * 0.55)} />
          <T x={W / 2} y={260} size={64} opacity={ramp(f, s(41.4), s(41.9))}>
            THE GOAL ISN'T TO <tspan fill={C.red}>STOP</tspan> WORKING HARD
          </T>
        </g>
        <g opacity={chart}>
          <T x={W / 2} y={150} size={50}>
            BUILD SOMETHING THAT GROWS <tspan fill={C.green}>WITHOUT YOU</tspan>
          </T>
          <line x1={X0} y1={Y0} x2={X0 + CW + 40} y2={Y0} stroke={C.dim} strokeWidth={4} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y0 - 560} stroke={C.dim} strokeWidth={4} />
          <T x={X0 + CW + 40} y={Y0 + 50} size={26} color={C.grey} weight={700} anchor="end">
            TIME →
          </T>
          <DrawPath d={hoursD} progress={draw} color={C.white} width={6} />
          <DrawPath d={incomeD} progress={draw} color={C.green} width={8} />
          <T x={X0 + CW + 20} y={Y0 - 165} size={30} color={C.white} weight={700} anchor="start" opacity={ramp(f, s(47.2), s(47.7))}>
            WORKING HOURS
          </T>
          <T x={X0 + CW + 20} y={Y0 - 520} size={30} color={C.green} weight={700} anchor="start" opacity={ramp(f, s(46.6), s(47.1))}>
            INCOME
          </T>
        </g>
        <g opacity={end.opacity} transform={`translate(${W / 2} 990) scale(${end.scale})`}>
          <Pill x={0} y={0} text="MONEY FOLLOWS SYSTEMS" size={30} color={C.green} filled />
        </g>
      </g>
    </Scene>
  );
};

// ---------------------------------------------------------------- root
export const MoneySystems: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        <Defs />
        <rect width={W} height={H} fill="url(#vignette)" />
        <S2 f={f} />
        <S3 f={f} />
        <S4 f={f} />
        <S5 f={f} />
        <S6 f={f} />
        <S7 f={f} />
      </svg>
      {/* Level 2 hero: OpenMotion particle title, 0–3.4 s */}
      <Sequence durationInFrames={s(3.4)}>
        <AbsoluteFill style={{ opacity: 1 - ramp(f, s(3.1), s(3.4)) }}>
          <OffthreadVideo src={staticFile("systems/hero.mp4")} muted />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
