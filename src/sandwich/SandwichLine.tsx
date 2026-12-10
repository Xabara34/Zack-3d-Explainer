import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import {
  Beam,
  Bill,
  Bubble,
  Cap,
  Clock,
  Defs,
  Draw,
  Fig,
  GY,
  Ground,
  H,
  inOut,
  K,
  popAt,
  R,
  Red,
  SANS,
  Sandwich,
  SceneOffset,
  SERIF,
  Shop,
  T,
  useG,
  W,
  walkMove,
} from "./kit";

/**
 * "The Line" — original vertical re-visualisation of the supplied narration.
 * 1080x1920 · 30fps. Visual idea: the five PAID men glow dark red the whole
 * time, so the viewer sees what the woman in the line cannot.
 */
export const SANDWICH_FRAMES = 1828; // 60.93s, covers the 60.90s narration

const LINE_X = [800, 710, 620, 530, 440]; // paid men, front → back
const REAL_X = [260, 170, 80];

// ---------- helpers -------------------------------------------------------
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
    <Defs />
    {children}
  </svg>
);

const Register: React.FC<{ x: number; y: number; s?: number; drawer?: number; shake?: number; o?: number }> = ({
  x,
  y,
  s = 1,
  drawer = 0,
  shake = 0,
  o = 1,
}) => (
  <g transform={`translate(${x + shake} ${y}) scale(${s})`} opacity={o} stroke={K.white} strokeWidth={4} strokeLinejoin="round">
    {/* drawer */}
    <rect x={-230} y={-10 + drawer * 70} width={460} height={70} rx={8} fill={K.panel} />
    <line x1={-40} y1={28 + drawer * 70} x2={40} y2={28 + drawer * 70} strokeWidth={5} strokeLinecap="round" />
    {/* body */}
    <path d="M -260 0 L -200 -230 H 200 L 260 0 Z" fill={K.panel} />
    {Array.from({ length: 12 }).map((_, i) => {
      const c = i % 4;
      const r = Math.floor(i / 4);
      return (
        <rect key={i} x={-150 + c * 78 - r * 12} y={-196 + r * 58} width={60} height={40} rx={6} fill={i === 11 ? K.red : "none"} strokeWidth={3} />
      );
    })}
    {/* display */}
    <line x1={0} y1={-230} x2={0} y2={-300} />
    <rect x={-190} y={-440} width={380} height={140} rx={14} fill="#140304" stroke={K.white} />
    <text x={-160} y={-394} fontFamily={SANS} fontWeight={800} fontSize={24} letterSpacing={5} fill={K.grey} stroke="none">
      SOLD
    </text>
    <text x={150} y={-326} textAnchor="end" fontFamily="'DejaVu Sans Mono', monospace" fontWeight={700} fontSize={92} fill={K.redGlow} stroke="none">
      0
    </text>
  </g>
);

const Badge: React.FC<{ x: number; y: number; n: string; o?: number; k?: number; red?: boolean; r?: number }> = ({
  x,
  y,
  n,
  o = 1,
  k = 1,
  red = true,
  r = 30,
}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
    <circle r={r} fill={red ? K.red : K.white} />
    <text y={r * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={r * 1.05} fill={red ? K.white : K.bg}>
      {n}
    </text>
  </g>
);

const Scene: React.FC<{ from: number; to: number; first?: boolean; push?: number; C: React.FC }> = ({
  from,
  to,
  first,
  push = 0.035,
  C,
}) => {
  const d = T(to) - T(from);
  return (
    <Sequence from={T(from)} durationInFrames={d} layout="none">
      <SceneOffset value={T(from)}>
        <Shell d={d} first={first} push={push}>
          <C />
        </Shell>
      </SceneOffset>
    </Sequence>
  );
};

const Shell: React.FC<{ d: number; first?: boolean; push: number; children: React.ReactNode }> = ({
  d,
  first,
  push,
  children,
}) => {
  const f = useCurrentFrame();
  const o = first ? 1 : Math.min(1, f / 5);
  const k = 1 + (f / d) * push;
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${k})`, transformOrigin: "540px 1100px" }}>{children}</AbsoluteFill>;
};

// ===================== SCENES =====================

// S1 · 0.00–3.85 · Hook: a man pays five strangers
const S1: React.FC = () => {
  const g = useG();
  const shopX = 820;
  const manX = shopX + 0.85 * 110;
  const startX = [90, 190, 290, 390, 490];
  return (
    <>
      <Svg>
        <Ground g={g} at={0} />
        <Shop x={shopX} s={0.85} draw={R(g, 0.05, 0.7, 0, 1, inOut)} doorOpen={1} light={R(g, 0.4, 0.9)} />
        <Beam x={manX} y={GY} w={260} o={R(g, 0.3, 0.8)} red />
        <Fig x={manX} hat flip arms={g > T(1.0) ? "point" : "down"} {...(() => { const p = popAt(g, 0.35); return { o: p.o, k: p.k }; })()} />
        {startX.map((sx, i) => {
          const land = 1.15 + i * 0.16;
          const mv = walkMove(g, 2.0 + i * 0.07, 3.5, sx, LINE_X[4 - i] - 10);
          const paid = g >= T(land + 0.4);
          const p = popAt(g, 0.6 + i * 0.06);
          const bt = R(g, land, land + 0.4, 0, 1, inOut);
          const bx = manX + (sx - manX) * bt;
          const by = GY - 170 - Math.sin(Math.PI * bt) * 200;
          return (
            <g key={i}>
              <Fig x={mv.x} phase={mv.phase} amt={mv.amt} c={paid ? K.red : K.white} glow={paid} o={p.o} k={p.k} />
              {bt > 0 && bt < 1 ? <Bill x={bx} y={by} s={0.7} r={bt * 340} /> : null}
            </g>
          );
        })}
      </Svg>
      <Cap g={g} kicker="IMAGINE A MAN WHO PAYS" big={<><Red>5</Red> STRANGERS</>} at={0} bigAt={1.0} until={1.85} />
      <Cap g={g} kicker="TO STAND OUTSIDE HIS" big="SANDWICH SHOP" at={1.85} bigAt={2.8} size={96} />
    </>
  );
};

// S2 · 3.85–6.15 · By noon, 50 people
const S2: React.FC = () => {
  const g = useG();
  const rows = [1040, 1180, 1320];
  const pos = Array.from({ length: 50 }, (_, i) => {
    const row = Math.floor(i / 17);
    const col = i % 17;
    const x = row === 1 ? 94 + col * 46 : 830 - col * 46;
    return [x, rows[row]] as const;
  });
  const n = Math.round(R(g, 4.3, 5.6, 0, 50, (t) => t));
  return (
    <>
      <Svg>
        {rows.map((y) => (
          <line key={y} x1={50} x2={1030} y1={y} y2={y} stroke={K.dim} strokeWidth={2} />
        ))}
        <Shop x={960} y={1040} s={0.42} />
        {/* stanchion ropes between rows */}
        {rows.map((y, r) =>
          Array.from({ length: 5 }).map((_, j) => {
            const x0 = 110 + j * 180;
            const p = R(g, 3.9 + r * 0.1 + j * 0.04, 4.4 + r * 0.1 + j * 0.04);
            return (
              <g key={`${r}-${j}`} opacity={p}>
                <line x1={x0} x2={x0} y1={y + 46} y2={y + 6} stroke={K.grey} strokeWidth={3} />
                {j < 4 ? <path d={`M ${x0} ${y + 10} Q ${x0 + 90} ${y + 34} ${x0 + 180} ${y + 10}`} stroke={K.red} strokeWidth={4} fill="none" /> : null}
                <line x1={x0 + 180} x2={x0 + 180} y1={y + 46} y2={y + 6} stroke={K.grey} strokeWidth={3} />
              </g>
            );
          }),
        )}
        {pos.map(([x, y], i) => {
          const p = popAt(g, 4.2 + i * 0.027, 0.25, 0.3);
          return <Fig key={i} x={x} y={y} s={0.42} c={i < 5 ? K.red : K.white} o={p.o} k={p.k} glow={i < 5} />;
        })}
        <Clock x={900} y={560} r={70} h={12} m={0} {...(() => { const p = popAt(g, 3.95); return { o: p.o, k: p.k }; })()} />
      </Svg>
      <Cap g={g} kicker="BY NOON" big={<><Red>{n}</Red> PEOPLE</>} at={3.9} bigAt={4.3} />
      <div style={{ position: "absolute", left: 84, top: 520, fontFamily: SERIF, fontStyle: "italic", fontSize: 46, color: K.white, opacity: R(g, 5.1, 5.5) }}>
        waiting to get in.
      </div>
    </>
  );
};

// S3 · 6.15–8.30 · Hasn't sold a single sandwich
const S3: React.FC = () => {
  const g = useG();
  const shake = g > T(6.98) && g < T(7.4) ? Math.sin(g * 2.4) * 8 * R(g, 6.98, 7.4, 1, 0) : 0;
  const p = popAt(g, 6.2, 0.4, 0.85);
  return (
    <>
      <Svg>
        <line x1={60} x2={1020} y1={1240} y2={1240} stroke={K.grey} strokeWidth={3} />
        <g opacity={p.o} transform={`translate(540 1240) scale(${p.k}) translate(-540 -1240)`}>
          <Register x={540} y={1240} s={1.25} shake={shake} />
        </g>
        <circle cx={540} cy={1240 - 1.25 * 370} r={R(g, 6.9, 7.6, 0, 340)} fill="none" stroke={K.red} strokeWidth={4} opacity={R(g, 7.0, 7.7, 0.8, 0)} />
      </Svg>
      <Cap g={g} kicker="SANDWICHES SOLD" big={<Red>NOT ONE.</Red>} at={6.24} bigAt={6.98} />
    </>
  );
};

// S4 · 8.30–11.50 · Flashback: people walk straight past
const S4: React.FC = () => {
  const g = useG();
  const shopX = 700;
  const manX = shopX + 0.9 * 110;
  const walkers = [
    { a: 8.35, b: 11.0, d: 1 },
    { a: 8.9, b: 11.5, d: 1 },
    { a: 9.4, b: 11.6, d: -1 },
    { a: 9.95, b: 11.8, d: 1 },
  ];
  const lead = walkMove(g, walkers[0].a, walkers[0].b, -80, 1160).x;
  return (
    <>
      <Svg>
        <rect x={24} y={24} width={W - 48} height={H - 48} fill="none" stroke={K.red} strokeWidth={6} opacity={0.7} />
        <Ground g={g} />
        <Shop x={shopX} s={0.9} doorOpen={1} light={1} />
        <Fig x={manX} hat flip lean={-6} tilt={Math.max(-14, Math.min(14, (lead - manX) / 30))} />
        {walkers.map((w, i) => {
          const mv = w.d > 0 ? walkMove(g, w.a, w.b, -80, 1160) : walkMove(g, w.a, w.b, 1160, -80);
          return <Fig key={i} x={mv.x} phase={mv.phase} amt={mv.amt} flip={w.d < 0} pony={i === 1} />;
        })}
      </Svg>
      <Cap g={g} kicker="◀◀ THAT MORNING" big={<>PEOPLE WALK<br />STRAIGHT <Red>PAST</Red></>} at={8.4} bigAt={9.82} size={96} />
    </>
  );
};

// S5 · 11.50–15.70 · Five $10 bills → five guys on the corner
const S5: React.FC = () => {
  const g = useG();
  const regO = R(g, 13.45, 13.7, 1, 0);
  const cornerO = R(g, 13.6, 13.85);
  return (
    <>
      <Svg>
        <Ground g={g} />
        <g opacity={regO}>
          <Register x={540} y={GY} s={1} drawer={R(g, 11.9, 12.2, 0, 1, inOut)} />
          {[0, 1, 2, 3, 4].map((i) => {
            const t = R(g, 12.3 + i * 0.1, 12.75 + i * 0.1, 0, 1, inOut);
            return (
              <Bill key={i} x={540 + (i - 2) * 160 * t} y={GY + 30 - t * 560 + Math.abs(i - 2) * 40 * t} r={(i - 2) * 9 * t} s={0.6 + t * 0.9} o={R(g, 12.3 + i * 0.1, 12.4 + i * 0.1)} />
            );
          })}
        </g>
        <g opacity={cornerO}>
          {/* street lamp + sign */}
          <Draw d={`M 860 ${GY} V 620 Q 860 580 820 580 H 760`} p={R(g, 13.6, 14.1, 0, 1, inOut)} w={8} />
          <path d="M 730 580 h 60 l 14 34 h -88 z" fill={K.white} opacity={R(g, 14.0, 14.2)} />
          <polygon points={`716,614 804,614 900,${GY} 620,${GY}`} fill="url(#beamR)" opacity={R(g, 14.1, 14.5) * 0.9} filter="url(#soft)" />
          <rect x={880} y={900} width={140} height={40} rx={4} fill={K.red} opacity={R(g, 14.2, 14.4)} />
          <text x={950} y={928} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={20} letterSpacing={3} fill={K.white} opacity={R(g, 14.2, 14.4)}>
            CORNER
          </text>
          {[220, 340, 460, 580, 700].map((x, i) => {
            const p = popAt(g, 13.9 + i * 0.08);
            const arms = (["down", "hold", "down", "wrist", "down"] as const)[i];
            return <Fig key={x} x={x} o={p.o} k={p.k} arms={arms} lean={i === 4 ? 6 : 0} flip={i % 2 === 1} />;
          })}
        </g>
      </Svg>
      <Cap g={g} kicker="FROM THE REGISTER" big={<><Red>5</Red> × $10</>} at={11.6} bigAt={12.3} until={13.6} />
      <div style={{ position: "absolute", left: 84, top: 470, fontFamily: SERIF, fontStyle: "italic", fontSize: 54, color: K.redGlow, opacity: Math.min(R(g, 12.9, 13.2), R(g, 13.4, 13.6, 1, 0)) }}>
        = $50 on the line
      </div>
      <Cap g={g} kicker="FOUND ON THE CORNER" big={<><Red>5</Red> GUYS</>} at={13.65} bigAt={14.04} />
    </>
  );
};

// S6 · 15.70–19.20 · The deal
const S6: React.FC = () => {
  const g = useG();
  const guys = [180, 290, 400, 510, 620];
  const manX = 900;
  const text = "Stand in line till 12.";
  const chars = Math.floor(R(g, 15.94, 17.5, 0, text.length, (t) => t));
  return (
    <>
      <Svg>
        <Ground g={g} />
        <Beam x={manX} y={GY} w={240} o={0.8} />
        <Fig x={manX} hat flip arms="point" />
        <Bubble x={manX - 20} y={GY - 210} lines={["Stand in line", "till 12."]} chars={chars} dx={-170} size={44} o={R(g, 15.9, 16.05)} />
        <Clock x={880} y={700} r={95} h={12} m={0} arcTo={0} {...(() => { const p = popAt(g, 17.3); return { o: p.o, k: p.k }; })()} />
        {guys.map((x, i) => {
          const land = 18.0 + i * 0.1;
          const bt = R(g, land, land + 0.4, 0, 1, inOut);
          const paid = g >= T(land + 0.4);
          return (
            <g key={x}>
              <Fig x={x} c={paid ? K.red : K.white} glow={paid} arms={paid ? "hold" : "down"} />
              {bt > 0 && bt < 1 ? <Bill x={manX - 60 + (x + 30 - manX + 60) * bt} y={GY - 200 - Math.sin(Math.PI * bt) * 180 + bt * 100} s={0.6} r={bt * 300} /> : null}
              {paid ? <Bill x={x + 36} y={GY - 112} s={0.4} r={-10} /> : null}
            </g>
          );
        })}
      </Svg>
      <Cap g={g} kicker="THE DEAL" big={<>STAND TILL <Red>12:00</Red></>} at={15.94} bigAt={17.2} until={17.95} size={96} />
      <Cap g={g} kicker="AND THE CASH IS" big={<Red>YOURS.</Red>} at={17.96} bigAt={18.3} />
    </>
  );
};

// S7 · 19.20–25.95 · A woman slows, looks, counts, joins
const S7: React.FC = () => {
  const g = useG();
  const a = walkMove(g, 19.3, 20.9, -70, 250);
  const b = walkMove(g, 24.62, 25.5, 250, 350);
  const wx = g < T(24.62) ? a.x : b.x;
  const wmv = g < T(24.62) ? a : b;
  const look = R(g, 21.3, 21.7) * R(g, 22.9, 23.1, 1, 0);
  const winX = 820 - 0.85 * 105;
  const winY = GY - 0.85 * 268;
  const countT = [23.32, 23.52, 23.7, 23.92, 24.16];
  return (
    <>
      <Svg>
        <Ground g={g} />
        <Shop x={820} s={0.85} />
        <rect x={820 - 0.85 * 190} y={GY - 0.85 * 360} width={0.85 * 170} height={0.85 * 200} fill={K.redGlow} opacity={look * 0.25} />
        <line x1={wx + 22} y1={GY - 152} x2={winX} y2={winY} stroke={K.redGlow} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={look} />
        {LINE_X.map((x, i) => {
          const ci = 4 - i;
          const p = popAt(g, countT[ci], 0.3, 0.3);
          return (
            <g key={x}>
              <Fig x={x} c={K.red} glow arms={i === 0 ? "down" : "hold"} />
              <Badge x={x} y={GY - 230} n={String(ci + 1)} o={p.o * R(g, 24.6, 24.9, 1, 0.0)} k={p.k} red={false} r={26} />
            </g>
          );
        })}
        <Fig x={wx} pony phase={wmv.phase} amt={wmv.amt} tilt={look * -8} />
        <g opacity={R(g, 25.3, 25.5)}>
          <rect x={wx - 44} y={GY - 262} width={88} height={46} rx={23} fill={K.white} />
          <text x={wx} y={GY - 229} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={28} fill={K.bg}>
            #6
          </text>
        </g>
      </Svg>
      <Cap g={g} kicker="10 MINUTES LATER" big="A WOMAN SLOWS" at={19.34} bigAt={20.2} until={21.25} size={96} />
      <Cap g={g} kicker="SHE LOOKS AT THE" big="SANDWICHES" at={21.26} bigAt={22.32} until={23.05} />
      <Cap g={g} kicker="SHE COUNTS" big={<><Red>5</Red> AHEAD</>} at={23.08} bigAt={23.52} until={24.55} />
      <Cap g={g} kicker="AND TAKES HER PLACE" big="BEHIND THEM" at={24.56} bigAt={25.14} />
    </>
  );
};

// S8 · 25.95–30.15 · Inside: he can only see the first six
const S8: React.FC = () => {
  const g = useG();
  const wx0 = 500;
  const wx1 = 990;
  const outY = 1120;
  const inside = [930, 855, 780, 705, 630];
  const ghosts = [430, 355, 280, 205, 130, 55];
  const cone = R(g, 28.5, 29.0);
  const six = popAt(g, 29.34, 0.4, 0.3);
  return (
    <>
      <Svg>
        {/* outside, beyond the window: the line keeps going (he can't see it) */}
        {ghosts.map((x, i) => (
          <Fig key={x} x={x} y={outY} s={0.6} c={K.white} o={R(g, 26.7 + i * 0.12, 27.1 + i * 0.12) * 0.13} />
        ))}
        <rect x={wx0} y={600} width={wx1 - wx0} height={560} fill="#120203" stroke={K.white} strokeWidth={8} />
        <line x1={wx0} x2={wx1} y1={outY} y2={outY} stroke={K.grey} strokeWidth={2} />
        {inside.map((x, i) => (
          <Fig key={x} x={x} y={outY} s={0.6} c={K.red} glow o={R(g, 26.0 + i * 0.05, 26.3 + i * 0.05)} />
        ))}
        <Fig x={555} y={outY} s={0.6} pony o={R(g, 26.3, 26.6)} />
        <line x1={(wx0 + wx1) / 2} x2={(wx0 + wx1) / 2} y1={600} y2={1160} stroke={K.white} strokeWidth={6} />
        <line x1={wx0} x2={wx1} y1={820} y2={820} stroke={K.white} strokeWidth={6} />
        {/* his gaze */}
        <polygon points={`250,1300 ${wx1},660 ${wx1},1150`} fill="url(#beamR)" opacity={cone * 0.5} />
        <Fig x={230} y={1580} s={1.7} hat />
        <rect x={40} y={1420} width={1000} height={170} fill={K.panel} stroke={K.white} strokeWidth={4} />
        <Sandwich x={780} y={1395} s={1.1} />
        <Badge x={wx1 - 10} y={600} n="6" o={six.o} k={six.k} r={56} />
      </Svg>
      <Cap g={g} kicker="BY 11:00 THE LINE IS" big={<>PAST THE<br />WINDOW</>} at={26.06} bigAt={26.92} until={27.95} size={96} />
      <Cap g={g} kicker="HE CAN ONLY SEE" big={<>THE FIRST <Red>6</Red></>} at={27.96} bigAt={29.18} />
    </>
  );
};

// S9 · 30.15–35.85 · Phone buzzes, the photo, "Dude, what are you selling?"
const S9: React.FC = () => {
  const g = useG();
  const px = 540;
  const py = 1060;
  const buzz = g > T(30.75) && g < T(31.5) ? Math.sin(g * 3.1) * 10 : 0;
  const note = popAt(g, 31.7, 0.35, 0.8);
  const photo = R(g, 32.6, 33.0, 0, 1, inOut);
  const photoUp = R(g, 34.3, 34.6, 0, 1, inOut);
  // block perimeter for the queue dots
  const bx0 = 380;
  const by0 = 870;
  const side = 320;
  const per = (t: number): [number, number] => {
    const d = t * 4 * side;
    if (d < side) return [bx0 + side - d, by0 + side];
    if (d < 2 * side) return [bx0, by0 + side - (d - side)];
    if (d < 3 * side) return [bx0 + (d - 2 * side), by0];
    return [bx0 + side, by0 + (d - 3 * side)];
  };
  const dots = Math.floor(R(g, 32.9, 33.9, 0, 70, (t) => t));
  const t1 = "Dude.";
  const t2 = "what are you selling?";
  const c2 = Math.floor(R(g, 34.72, 35.3, 0, t2.length, (t) => t));
  return (
    <>
      <Svg>
        <g transform={`translate(${buzz} 0)`}>
          <rect x={px - 250} y={py - 470} width={500} height={940} rx={64} fill={K.panel} stroke={K.white} strokeWidth={6} />
          <rect x={px - 60} y={py - 446} width={120} height={20} rx={10} fill={K.white} opacity={0.5} />
          {[1, 2].map((k) => (
            <g key={k} opacity={buzz !== 0 ? 1 : 0}>
              <path d={`M ${px - 280 - k * 22} ${py - 60} q -18 60 0 120`} stroke={K.redGlow} strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d={`M ${px + 280 + k * 22} ${py - 60} q 18 60 0 120`} stroke={K.redGlow} strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          ))}
          {/* notification */}
          <g opacity={note.o * (1 - photo * 0.0)} transform={`translate(${px} ${py - 340}) scale(${note.k})`}>
            <rect x={-215} y={-50} width={430} height={100} rx={22} fill="#1A1A1A" stroke={K.grey} strokeWidth={2} />
            <circle cx={-160} cy={0} r={30} fill={K.red} />
            <text x={-160} y={11} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={30} fill={K.white}>
              B
            </text>
            <text x={-112} y={-8} fontFamily={SANS} fontWeight={800} fontSize={28} fill={K.white}>
              Brother
            </text>
            <text x={-112} y={28} fontFamily={SANS} fontWeight={500} fontSize={24} fill={K.grey}>
              sent you a photo
            </text>
          </g>
          {/* the photo: a whole city block, the queue wrapping around it */}
          <g opacity={photo} transform={`translate(0 ${-photoUp * 190}) translate(${px} ${py + 60}) scale(${0.6 + photo * 0.4 - photoUp * 0.3}) translate(${-px} ${-(py + 60)})`}>
            <rect x={px - 220} y={py - 230} width={440} height={440} rx={20} fill="#0E0E0E" stroke={K.white} strokeWidth={3} />
            <rect x={bx0 + 30} y={by0 + 30} width={side - 60} height={side - 60} fill="#1B1B1B" stroke={K.dim} strokeWidth={3} />
            <rect x={bx0 + side - 46} y={by0 + side - 46} width={40} height={40} fill={K.red} />
            {Array.from({ length: dots }).map((_, i) => {
              const [x, y] = per(0.03 + i / 72);
              return <circle key={i} cx={x} cy={y} r={7} fill={i < 5 ? K.redGlow : K.white} />;
            })}
          </g>
          {/* chat */}
          <g opacity={R(g, 34.5, 34.6)}>
            <Bubble x={px - 120} y={py + 260} lines={[t1]} size={40} dx={40} red chars={t1.length} />
          </g>
          <g opacity={R(g, 34.7, 34.8)}>
            <Bubble x={px - 40} y={py + 420} lines={[t2.slice(0, 11), t2.slice(11)]} size={36} dx={50} red chars={c2} />
          </g>
        </g>
      </Svg>
      <Cap g={g} kicker="THEN HIS PHONE" big={<Red>BUZZES</Red>} at={30.26} bigAt={30.82} until={31.65} />
      <Cap g={g} kicker="HIS BROTHER, FROM THE" big={<>OTHER END OF<br />THE BLOCK</>} at={31.68} bigAt={32.88} until={34.45} size={88} />
      <Cap g={g} kicker="HIS BROTHER TEXTS" big={<>“DUDE.”</>} at={34.5} bigAt={34.54} />
    </>
  );
};

// S10 · 35.85–38.45 · Grinning, he wraps the last sandwich
const S10: React.FC = () => {
  const g = useG();
  const cy = 1080;
  const wrap = R(g, 36.4, 36.9, 0, 1, inOut);
  const flaps = R(g, 36.85, 37.2, 0, 1, inOut);
  const ribbon = R(g, 37.2, 37.6, 0, 1, inOut);
  const p = popAt(g, 35.9, 0.4, 0.7);
  return (
    <>
      <Svg>
        <line x1={60} x2={1020} y1={cy + 140} y2={cy + 140} stroke={K.grey} strokeWidth={3} />
        <g opacity={p.o} transform={`translate(540 ${cy}) scale(${p.k}) translate(-540 ${-cy})`}>
          <Sandwich x={540} y={cy} s={3.2} />
          {/* paper sliding up over it */}
          <rect x={540 - 230} y={cy + 120 - wrap * 320} width={460} height={wrap * 320} fill={K.white} />
          <path
            d={`M ${540 - 230} ${cy - 200} L 540 ${cy - 200 + flaps * 150} L ${540 + 230} ${cy - 200}`}
            stroke={K.bg}
            strokeWidth={5}
            fill="none"
            opacity={flaps}
          />
          <Draw d={`M 540 ${cy - 200} V ${cy + 120}`} p={ribbon} c={K.red} w={22} />
          <Draw d={`M ${540 - 230} ${cy - 40} H ${540 + 230}`} p={ribbon} c={K.red} w={22} />
          <g opacity={R(g, 37.5, 37.7)}>
            <circle cx={540} cy={cy - 40} r={26} fill={K.redGlow} />
            <path d={`M 540 ${cy - 40} l -50 -40 M 540 ${cy - 40} l 50 -40`} stroke={K.redGlow} strokeWidth={14} strokeLinecap="round" />
          </g>
        </g>
      </Svg>
      <Cap g={g} kicker="GRINNING, HE WRAPS" big={<>THE <Red>LAST</Red> ONE</>} at={35.94} bigAt={36.72} />
    </>
  );
};

// S11 · 38.45–39.40 · "Who's first?"
const S11: React.FC = () => {
  const g = useG();
  const k = R(g, 38.55, 38.8, 1.4, 1, Easing2);
  return (
    <>
      <Svg>
        <rect width={W} height={H} fill={K.red} opacity={R(g, 38.55, 39.3, 0.55, 0)} />
        <Ground g={g} />
        <Beam x={540} y={GY} w={300} />
        <Fig x={540} s={1.3} hat arms="hold" />
        <g transform={`translate(600 ${GY - 135}) scale(0.5)`}>
          <rect x={-60} y={-46} width={120} height={70} rx={8} fill={K.white} />
          <rect x={-8} y={-46} width={16} height={70} fill={K.red} />
        </g>
      </Svg>
      <div
        style={{
          position: "absolute",
          top: 420,
          width: "100%",
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 900,
          fontSize: 190,
          lineHeight: 0.95,
          color: K.white,
          transform: `scale(${k})`,
          opacity: R(g, 38.55, 38.7),
        }}
      >
        WHO’S
        <br />
        <span style={{ color: K.redGlow }}>FIRST?</span>
      </div>
    </>
  );
};
const Easing2 = (t: number) => 1 - Math.pow(1 - t, 3);

// S12 · 39.40–42.90 · The guy by the door checks his watch: 11:58
const S12: React.FC = () => {
  const g = useG();
  const gx = 360;
  const gy = 1560;
  const s = 3.0;
  const wrist = g > T(40.3);
  const inset = popAt(g, 40.6, 0.4, 0.5);
  const text = "Still got 2 minutes, boss.";
  const chars = Math.floor(R(g, 41.26, 42.3, 0, text.length, (t) => t));
  return (
    <>
      <Svg>
        <line x1={40} x2={1040} y1={gy} y2={gy} stroke={K.grey} strokeWidth={3} />
        <Fig x={gx} y={gy} s={s} c={K.red} glow arms={wrist ? "wrist" : "down"} tilt={wrist ? 10 : 0} />
        <line x1={gx + 12} y1={gy - 118 * s} x2={700} y2={1260} stroke={K.redGlow} strokeWidth={3} strokeDasharray="6 10" opacity={inset.o} />
        <Clock x={800} y={1260} r={140} h={11} m={58} arcTo={1} o={inset.o} k={inset.k} />
        <Bubble x={gx + 40} y={gy - 175 * s - 10} lines={["Still got 2 minutes,", "boss."]} chars={chars} dx={140} size={42} o={R(g, 41.2, 41.3)} red />
      </Svg>
      <Cap g={g} kicker="THE GUY BY THE DOOR" big={<>CHECKS HIS<br /><Red>WATCH</Red></>} at={39.5} bigAt={40.24} until={41.2} size={96} />
      <Cap g={g} kicker="12:00 MINUS 2 MIN" big={<Red>11:58</Red>} at={41.26} bigAt={41.66} size={120} />
    </>
  );
};

// S13 · 42.90–46.30 · She leans in: "Wait, you guys don't want sandwiches?"
const S13: React.FC = () => {
  const g = useG();
  const lean = R(g, 43.3, 43.7, 0, 16, inOut);
  const turn = R(g, 45.5, 45.8);
  const text = "Wait… you guys don't want sandwiches?";
  const chars = Math.floor(R(g, 44.38, 45.8, 0, text.length, (t) => t));
  return (
    <>
      <Svg>
        <Ground g={g} />
        <Shop x={820} s={0.85} />
        {LINE_X.map((x, i) => (
          <Fig key={x} x={x} c={K.red} glow flip={turn > 0.5 && i === 4} tilt={-turn * 10} arms={i === 0 ? "wrist" : "hold"} />
        ))}
        <Fig x={350} pony lean={lean} />
        {REAL_X.map((x) => (
          <Fig key={x} x={x} o={0.85} />
        ))}
        <Bubble x={390} y={GY - 215} lines={["Wait… you guys don't", "want sandwiches?"]} chars={chars} dx={130} size={40} o={R(g, 44.3, 44.4)} />
      </Svg>
      <Cap g={g} kicker="THE WOMAN" big="LEANS IN" at={43.0} bigAt={43.32} />
    </>
  );
};

// S14 · 46.30–47.70 · The clock hits 12
const S14: React.FC = () => {
  const g = useG();
  const m = R(g, 46.35, 47.08, 58, 60, inOut);
  const hit = R(g, 47.08, 47.6);
  return (
    <>
      <Svg>
        <circle cx={540} cy={1080} r={260 + hit * 260} fill="none" stroke={K.redGlow} strokeWidth={10} opacity={(1 - hit) * (g >= T(47.08) ? 1 : 0)} />
        <circle cx={540} cy={1080} r={300} fill={K.red} opacity={g >= T(47.08) ? 0.25 * (1 - hit) + 0.1 : 0} />
        <Clock x={540} y={1080} r={270} h={11} m={m} arcTo={1 - R(g, 46.35, 47.08, 0, 1, inOut)} />
      </Svg>
      <Cap g={g} kicker="THE CLOCK HITS" big={<Red>12:00</Red>} at={46.48} bigAt={47.08} size={150} />
    </>
  );
};

// S15 · 47.70–50.15 · All five pocket the cash and walk away
const S15: React.FC = () => {
  const g = useG();
  return (
    <>
      <Svg>
        <Ground g={g} />
        <Shop x={820} s={0.85} />
        {LINE_X.map((x, i) => {
          const pocket = R(g, 48.45 + i * 0.05, 48.9 + i * 0.05, 0, 1, inOut);
          const mv = walkMove(g, 49.0 + (4 - i) * 0.06, 50.15, x, x + 900);
          return (
            <g key={x}>
              <Fig x={mv.x} c={K.red} glow phase={mv.phase} amt={mv.amt} arms={pocket < 1 ? "hold" : "down"} o={R(g, 49.6, 50.1, 1, 0.3)} />
              <Bill x={x + 36 - pocket * 30} y={GY - 112 + pocket * 30} s={0.4 * (1 - pocket)} o={1 - pocket} />
            </g>
          );
        })}
        <Fig x={350} pony />
        {REAL_X.map((x) => (
          <Fig key={x} x={x} o={0.85} />
        ))}
      </Svg>
      <Cap g={g} kicker="ALL FIVE MEN" big={<>POCKET THE<br /><Red>CASH</Red></>} at={47.82} bigAt={48.5} until={49.45} size={96} />
      <Cap g={g} kicker="AND THEY" big="WALK AWAY" at={49.32} bigAt={49.48} />
    </>
  );
};

// S16 · 50.15–51.70 · The woman is first now
const S16: React.FC = () => {
  const g = useG();
  const w = walkMove(g, 50.2, 51.15, 350, 790);
  const spot = R(g, 50.6, 51.0);
  const one = popAt(g, 50.76, 0.35, 0.3);
  return (
    <>
      <Svg>
        <Ground g={g} />
        <Shop x={820} s={0.85} />
        <Beam x={w.x} y={GY} w={250} o={spot} />
        {REAL_X.map((x, i) => {
          const m = walkMove(g, 50.35 + i * 0.1, 51.4 + i * 0.1, x, x + 440);
          return <Fig key={x} x={m.x} phase={m.phase} amt={m.amt} o={0.85} />;
        })}
        {[-10, -100].map((x, i) => {
          const m = walkMove(g, 50.5 + i * 0.1, 51.6, x - 200, x + 260);
          return <Fig key={x} x={m.x} phase={m.phase} amt={m.amt} o={0.85} />;
        })}
        <Fig x={w.x} pony phase={w.phase} amt={w.amt} />
        <Badge x={w.x} y={GY - 240} n="#1" o={one.o} k={one.k} r={36} />
      </Svg>
      <Cap g={g} kicker="THE WOMAN IS" big={<Red>FIRST NOW</Red>} at={50.26} bigAt={50.76} />
    </>
  );
};

// S17 · 51.70–55.40 · Hand on the door — "Is it any good?"
const S17: React.FC = () => {
  const g = useG();
  const behind = [700, 610, 520, 430, 340, 250, 160, 70];
  const text = "Is it any good?";
  const chars = Math.floor(R(g, 54.4, 54.95, 0, text.length, (t) => t));
  const reach = g > T(51.95);
  return (
    <>
      <Svg>
        <Ground g={g} />
        <Shop x={820} s={0.85} />
        <circle cx={820 + 0.85 * 162} cy={GY - 0.85 * 190} r={22} fill={K.redGlow} opacity={reach ? 0.6 : 0} />
        <Beam x={790} y={GY} w={250} o={0.8} />
        {behind.map((x, i) => (
          <Fig key={x} x={x} o={0.85 - i * 0.06} tilt={i === 0 && g > T(53.4) ? 8 : 0} arms={i === 0 && g > T(53.4) ? "point" : "down"} />
        ))}
        <Fig x={790} pony arms={reach ? "reach" : "down"} tilt={g > T(54.8) ? -12 : 0} />
        <Bubble x={690} y={GY - 210} lines={[text]} chars={chars} dx={-120} size={42} o={R(g, 54.35, 54.45)} />
      </Svg>
      <Cap g={g} kicker="HER HAND IS ON" big="THE DOOR" at={51.8} bigAt={52.82} until={53.95} />
      <Cap g={g} kicker="SOMEONE BEHIND HER ASKS" big={<>IS IT ANY<br /><Red>GOOD?</Red></>} at={53.96} bigAt={54.4} size={96} />
    </>
  );
};

// S18 · 55.40–57.90 · She looks at the sandwich she picked an hour ago
const S18: React.FC = () => {
  const g = useG();
  const p = popAt(g, 55.5, 0.4, 0.9);
  return (
    <>
      <Svg>
        <g opacity={p.o}>
          <rect x={150} y={720} width={780} height={600} fill="#120203" stroke={K.white} strokeWidth={8} />
          <line x1={150} x2={930} y1={1180} y2={1180} stroke={K.white} strokeWidth={5} />
          <polygon points="510,720 570,720 760,1180 320,1180" fill="url(#beamW)" filter="url(#soft)" opacity={R(g, 55.6, 56.1)} />
          <Sandwich x={540} y={1130} s={2.4} />
          <Sandwich x={260} y={1150} s={1.1} o={0.25} />
          <Sandwich x={820} y={1150} s={1.1} o={0.25} />
        </g>
        {/* her head, foreground */}
        <g transform="translate(150 1700) scale(4.2)" opacity={R(g, 55.5, 55.9)}>
          <circle cx={0} cy={-12} r={26} fill={K.white} />
          <circle cx={-30} cy={-20} r={12} fill={K.white} />
          <path d="M -6 14 L -40 90 H 40 L 6 14" fill={K.white} />
        </g>
        <line x1={250} y1={1640} x2={520} y2={1140} stroke={K.redGlow} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={R(g, 55.9, 56.2)} />
        <g opacity={R(g, 56.7, 57.0)}>
          <rect x={620} y={1360} width={330} height={64} rx={32} fill={K.red} />
          <text x={785} y={1403} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={28} letterSpacing={3} fill={K.white}>
            PICKED 1 HR AGO
          </text>
        </g>
      </Svg>
      <Cap g={g} kicker="SHE LOOKS AT THE" big="SANDWICH" at={55.54} bigAt={56.12} />
      <div style={{ position: "absolute", left: 84, top: 470, fontFamily: SERIF, fontStyle: "italic", fontSize: 50, color: K.white, opacity: R(g, 56.42, 56.8) }}>
        she picked out an hour ago.
      </div>
    </>
  );
};

// S19 · 57.90–60.93 · "I don't know. I thought they knew."
const S19: React.FC = () => {
  const g = useG();
  const rows = [1100, 1250, 1400];
  const pos = Array.from({ length: 45 }, (_, i) => {
    const row = Math.floor(i / 15);
    const col = i % 15;
    const x = row === 1 ? 86 + col * 56 : 870 - col * 56;
    return [x, rows[row]] as const;
  });
  const out = R(g, 60.45, 60.9, 1, 0);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Svg>
        {rows.map((y) => (
          <line key={y} x1={50} x2={1030} y1={y} y2={y} stroke={K.dim} strokeWidth={2} />
        ))}
        {pos.map(([x, y], i) => {
          const q = popAt(g, 58.3 + i * 0.022, 0.25, 0.3);
          return (
            <g key={i}>
              <Fig x={x} y={y} s={0.45} pony={i === 0} c={K.white} />
              <text x={x} y={y - 98} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill={i === 0 ? K.white : K.redGlow} opacity={q.o} transform={`translate(${x} ${y - 110}) scale(${q.k}) translate(${-x} ${-(y - 110)})`}>
                ?
              </text>
            </g>
          );
        })}
        <Shop x={990} y={1100} s={0.3} />
      </Svg>
      <div style={{ position: "absolute", top: 420, width: "100%", textAlign: "center", fontFamily: SANS, fontWeight: 900, fontSize: 104, color: K.white, opacity: R(g, 58.02, 58.25) }}>
        “I DON’T KNOW.”
      </div>
      <div style={{ position: "absolute", top: 580, width: "100%", textAlign: "center", fontFamily: SERIF, fontStyle: "italic", fontSize: 74, color: K.white, opacity: R(g, 58.76, 59.0), transform: `translateY(${R(g, 58.76, 59.1, 20, 0)}px)` }}>
        I thought <span style={{ color: K.redGlow, fontWeight: 700 }}>they</span> knew.
      </div>
    </AbsoluteFill>
  );
};

// ---------- persistent HUD -------------------------------------------------
const HUD: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / 30;
  const windows: [number, number][] = [
    [15.7, 25.95],
    [42.9, 46.3],
    [47.7, 55.4],
  ];
  const vis = windows.some(([a, b]) => s >= a && s < b) ? 1 : 0;
  const legend = s > 18.6 ? 1 : 0;
  return (
    <div style={{ position: "absolute", left: 84, top: 1395, opacity: vis, display: "flex", gap: 34, alignItems: "center", fontFamily: SANS, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: K.grey }}>
      <div>
        SOLD <span style={{ color: K.redGlow, fontSize: 40, marginLeft: 8 }}>0</span>
      </div>
      <div style={{ opacity: legend, display: "flex", gap: 24, alignItems: "center" }}>
        <span><span style={{ display: "inline-block", width: 18, height: 18, borderRadius: 9, background: K.red, marginRight: 10 }} />PAID</span>
        <span><span style={{ display: "inline-block", width: 18, height: 18, borderRadius: 9, background: K.white, marginRight: 10 }} />REAL</span>
      </div>
    </div>
  );
};

export const SandwichLine: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: K.bg }}>
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <Defs />
      <rect x={0} y={700} width={W} height={1220} fill="url(#redfloor)" />
    </svg>
    <Scene from={0} to={3.85} first C={S1} />
    <Scene from={3.85} to={6.15} C={S2} />
    <Scene from={6.15} to={8.3} C={S3} />
    <Scene from={8.3} to={11.5} C={S4} />
    <Scene from={11.5} to={15.7} C={S5} />
    <Scene from={15.7} to={19.2} C={S6} />
    <Scene from={19.2} to={25.95} C={S7} push={0.02} />
    <Scene from={25.95} to={30.15} C={S8} />
    <Scene from={30.15} to={35.85} C={S9} push={0.02} />
    <Scene from={35.85} to={38.45} C={S10} />
    <Scene from={38.45} to={39.4} C={S11} push={0.06} />
    <Scene from={39.4} to={42.9} C={S12} />
    <Scene from={42.9} to={46.3} C={S13} />
    <Scene from={46.3} to={47.7} C={S14} push={0.06} />
    <Scene from={47.7} to={50.15} C={S15} />
    <Scene from={50.15} to={51.7} C={S16} />
    <Scene from={51.7} to={55.4} C={S17} />
    <Scene from={55.4} to={57.9} C={S18} />
    <Scene from={57.9} to={SANDWICH_FRAMES / 30} C={S19} push={0.02} />
    <HUD />
  </AbsoluteFill>
);
