import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Beam, Cap, Clock, Defs, Draw, Fig, GY, H, K, R, Red, SANS, W, inOut, popAt } from "../sandwich/kit";

// "Your Move" — vertical 1080x1920, narration-timed (seconds), shades of dark red.
export const MOVE_FRAMES = 1915; // 63.8 s

const win = (g: number, a: number, b: number, f = 0.25) => Math.min(R(g, a, a + f), R(g, b - f, b, 1, 0, inOut));

const prng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---------------------------------------------------------------- props
const Cash: React.FC<{ x: number; y: number; s?: number; o?: number; r?: number }> = ({ x, y, s = 1, o = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-56} y={-28} width={112} height={56} rx={6} fill={K.redDeep} stroke={K.redGlow} strokeWidth={3} />
    <circle cx={0} cy={0} r={16} fill="none" stroke={K.redGlow} strokeWidth={2.5} />
    <text x={0} y={8} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={22} fill={K.white}>
      $
    </text>
  </g>
);

/** Line-art superyacht, origin = waterline centre. ~860 wide. */
const Yacht: React.FC<{ x: number; y: number; s?: number; p?: number; c?: string; o?: number }> = ({ x, y, s = 1, p = 1, c = K.white, o = 1 }) => {
  const P = (a: number, b: number) => Math.max(0, Math.min(1, (p * 10 - a) / (b - a)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Draw d="M -430 -40 L 400 -40 L 450 -110 L -380 -110 Z" p={P(0, 3)} c={c} w={6} />
      <Draw d="M -430 -40 Q -20 30 400 -40" p={P(0.5, 3)} c={c} w={4} />
      <Draw d="M -330 -110 L -300 -190 L 300 -190 L 370 -110" p={P(2, 5)} c={c} w={6} />
      <Draw d="M -240 -190 L -210 -255 L 180 -255 L 240 -190" p={P(3.5, 6.5)} c={c} w={6} />
      <Draw d="M -150 -255 L -130 -305 L 80 -305 L 120 -255" p={P(5, 8)} c={c} w={6} />
      <Draw d="M -20 -305 L -20 -380 M -20 -360 L 40 -340" p={P(6.5, 9)} c={c} w={5} />
      {[-260, -180, -100, -20, 60, 140, 220].map((wx, i) => (
        <rect key={i} x={wx} y={-168} width={56} height={34} rx={5} fill="none" stroke={c} strokeWidth={3} opacity={P(5 + i * 0.4, 6 + i * 0.4)} />
      ))}
      {[-180, -90, 0, 90].map((wx, i) => (
        <rect key={i} x={wx} y={-236} width={60} height={28} rx={5} fill="none" stroke={c} strokeWidth={3} opacity={P(6.5 + i * 0.4, 7.5 + i * 0.4)} />
      ))}
      {[-300, -220, -140, -60, 20, 100, 180, 260, 340].map((wx, i) => (
        <circle key={i} cx={wx} cy={-75} r={7} fill="none" stroke={c} strokeWidth={3} opacity={P(7 + i * 0.2, 8 + i * 0.2)} />
      ))}
    </g>
  );
};

const Water: React.FC<{ g: number; y: number; o?: number }> = ({ g, y, o = 1 }) => (
  <g opacity={o} stroke={K.red} strokeWidth={4} fill="none" strokeLinecap="round">
    {[0, 1, 2].map((i) => {
      const off = ((g * 2 + i * 70) % 140) - 140;
      let d = `M ${off - 40} ${y + i * 34}`;
      for (let x = off; x < W + 140; x += 140) d += ` q 35 -14 70 0 t 70 0`;
      return <path key={i} d={d} opacity={1 - i * 0.3} />;
    })}
  </g>
);

const Bed: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o} stroke={K.white} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M -330 0 V -170 M -330 -70 H 330 V 0 M 330 -70 V -120" />
    <rect x={-310} y={-110} width={130} height={40} rx={18} />
    <path d="M -170 -72 Q 60 -130 320 -72" fill={K.redDeep} opacity={0.6} stroke="none" />
    <path d="M -170 -72 Q 60 -130 320 -72" />
  </g>
);

/** Figure lying on its back, head left. */
const Lying: React.FC<{ x: number; y: number; c?: string; arm?: number }> = ({ x, y, c = K.white, arm = 0 }) => (
  <g transform={`translate(${x} ${y})`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round">
    <circle cx={-150} cy={-12} r={21} fill={c} stroke="none" />
    <line x1={-125} y1={-8} x2={-40} y2={-6} />
    <polyline points={`-40,-6 40,-14 110,-6`} />
    <polyline points={`-100,-8 -70,${-60 - arm * 6} -110,${-90 - arm * 4}`} />
  </g>
);

const Phone: React.FC<{ x: number; y: number; s?: number; o?: number; children?: React.ReactNode; glow?: number }> = ({ x, y, s = 1, o = 1, children, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-190} y={-360} width={380} height={720} rx={46} fill={K.redGlow} opacity={0.12 * glow} filter="url(#soft)" />
    <rect x={-170} y={-340} width={340} height={680} rx={40} fill={K.panel} stroke={K.white} strokeWidth={6} />
    <clipPath id="screen">
      <rect x={-150} y={-300} width={300} height={600} rx={18} />
    </clipPath>
    <g clipPath="url(#screen)">{children}</g>
    <rect x={-40} y={-325} width={80} height={10} rx={5} fill={K.white} />
  </g>
);

const Stamp: React.FC<{ x: number; y: number; text: string; p: { o: number; k: number }; size?: number }> = ({ x, y, text, p, size = 96 }) => (
  <g transform={`translate(${x} ${y}) rotate(-9) scale(${p.k})`} opacity={p.o}>
    <rect x={-(text.length * size * 0.36 + 40)} y={-size * 0.85} width={text.length * size * 0.72 + 80} height={size * 1.25} rx={14} fill="none" stroke={K.redGlow} strokeWidth={10} />
    <text x={0} y={size * 0.3} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={size} fill={K.redGlow} letterSpacing={6}>
      {text}
    </text>
  </g>
);

const Callout: React.FC<{ g: number; at: number; ax: number; ay: number; lx: number; ly: number; text: string }> = ({ g, at, ax, ay, lx, ly, text }) => {
  const p = popAt(g, at + 0.2, 0.35);
  const w = text.length * 22 + 60;
  return (
    <g>
      <circle cx={ax} cy={ay} r={12 * R(g, at, at + 0.2)} fill={K.redGlow} />
      <Draw d={`M ${ax} ${ay} L ${lx} ${ly}`} p={R(g, at, at + 0.3)} c={K.redGlow} w={4} />
      <g transform={`translate(${lx} ${ly}) scale(${p.k})`} opacity={p.o}>
        <rect x={-w / 2} y={-34} width={w} height={68} rx={34} fill={K.bg} stroke={K.white} strokeWidth={4} />
        <text x={0} y={12} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill={K.white} letterSpacing={2}>
          {text}
        </text>
      </g>
    </g>
  );
};

// feed cards scrolling inside the phone
const Feed: React.FC<{ g: number; speed?: number }> = ({ g, speed = 1 }) => {
  const off = (g * 6 * speed) % 220;
  return (
    <g>
      {Array.from({ length: 6 }).map((_, i) => {
        const y = -300 + i * 220 - off;
        return (
          <g key={i} transform={`translate(0 ${y})`}>
            <rect x={-130} y={10} width={260} height={190} rx={14} fill="#140405" stroke={K.red} strokeWidth={3} />
            {i % 2 === 0 ? (
              <g transform="translate(0 130) scale(0.26)">
                <Yacht x={0} y={0} c={K.white} />
              </g>
            ) : (
              <g>
                <circle cx={-80} cy={70} r={22} fill={K.red} />
                <rect x={-45} y={58} width={140} height={12} rx={6} fill={K.grey} />
                <rect x={-45} y={82} width={90} height={12} rx={6} fill={K.dim} />
                <rect x={-110} y={120} width={220} height={60} rx={8} fill={K.redDeep} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

export const YourMove: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / 30;
  const rnd = prng(3);
  const rain = Array.from({ length: 28 }).map(() => ({ x: 60 + rnd() * 960, sp: 0.5 + rnd() * 0.6, ph: rnd(), r: -30 + rnd() * 60 }));

  // shared bed scene visibility
  const bedA = win(g, 6.1, 10.5);
  const bedB = win(g, 35.2, 44.6);
  const bedC = win(g, 53.7, 56.7);
  const bedO = Math.max(bedA, bedB, bedC);

  return (
    <AbsoluteFill style={{ backgroundColor: K.bg }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        <Defs />
        <defs>
          <radialGradient id="dusk" cx="0.5" cy="0.6" r="0.6">
            <stop offset="0" stopColor={K.redGlow} stopOpacity="0.55" />
            <stop offset="0.5" stopColor={K.redDeep} stopOpacity="0.45" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect y={H * 0.55} width={W} height={H * 0.45} fill="url(#redfloor)" />

        {/* S1–S2: the yacht you've never stood on */}
        {(() => {
          const o = win(g, 0, 6.1);
          if (o <= 0) return null;
          const p = R(g, 0.2, 3.0, 0, 1, (q) => q);
          const bob = Math.sin(g * 0.06) * 6;
          return (
            <g opacity={o}>
              <Yacht x={540} y={1180 + bob} s={1.05} p={p} />
              <Water g={g} y={1205} />
              <Fig x={170} y={1420} s={0.8} arms="down" tilt={-10} o={R(g, 1.2, 1.6)} />
              <line x1={60} y1={1420} x2={330} y2={1420} stroke={K.grey} strokeWidth={3} opacity={R(g, 1.2, 1.6)} />
              <Stamp x={540} y={1010} text="NEVER" p={popAt(g, 4.3, 0.3, 1.8)} />
            </g>
          );
        })()}

        {/* bed scenes */}
        {bedO > 0 && (
          <g opacity={bedO}>
            <Bed x={540} y={1560} />
            {t < 53.9 + 0.01 || t > 56.7 ? (
              <Lying x={540} y={1460} arm={Math.sin(g * 0.3)} c={t > 35 && t < 45 ? K.grey : K.white} />
            ) : null}
            {/* ticking clock on the wall (second visit) */}
            {bedB > 0 && t < 44.7 && (
              <Clock x={880} y={560} r={90} h={2 + R(g, 35.2, 44.6, 0, 9, (q) => q)} m={R(g, 35.2, 44.6, 0, 540, (q) => q) % 60} o={R(g, 35.5, 36)} />
            )}
          </g>
        )}
        {/* phone feed during bed scenes */}
        {(bedA > 0 || (bedB > 0 && t < 41.6)) && (
          <Phone x={540} y={930} s={0.95} o={Math.max(bedA, bedB * (1 - R(g, 41.3, 41.7)))} glow={1}>
            <Feed g={g} speed={t > 35 ? 2.2 : 1} />
          </Phone>
        )}
        {/* excuse */}
        {(() => {
          const p = popAt(g, 41.85, 0.3);
          const o = Math.min(p.o, R(g, 44.4, 44.7, 1, 0));
          if (o <= 0) return null;
          return (
            <g opacity={o}>
              <g transform={`translate(420 1180) scale(${p.k})`}>
                <rect x={-260} y={-90} width={520} height={110} rx={55} fill={K.panel} stroke={K.white} strokeWidth={4} />
                <path d="M -40 20 L -70 70 L 10 20" fill={K.panel} stroke={K.white} strokeWidth={4} />
                <rect x={-50} y={14} width={70} height={10} fill={K.panel} />
                <text x={0} y={-22} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={44} fill={K.white}>
                  “I don&apos;t know how.”
                </text>
              </g>
              <Stamp x={600} y={900} text="EXCUSE" p={popAt(g, 43.0, 0.3, 1.8)} size={110} />
            </g>
          );
        })()}

        {/* S4: what's on board — callouts */}
        {(() => {
          const o = win(g, 10.5, 18.2);
          if (o <= 0) return null;
          const s = 1.12 + R(g, 10.5, 18.2, 0, 0.08, (q) => q);
          return (
            <g opacity={o}>
              <g transform={`translate(540 1100) scale(${s}) translate(-540 -1100)`}>
                <Beam x={540} y={1210} w={900} o={0.5} red />
                <Yacht x={540} y={1180} s={1} p={1} />
                <Water g={g} y={1205} />
              </g>
              <Callout g={g} at={10.7} ax={400} ay={1000} lx={300} ly={720} text="2 POOLS" />
              <Callout g={g} at={13.1} ax={620} ay={1120} lx={760} ly={1420} text="GLASS FLOOR" />
              <Callout g={g} at={14.6} ax={180} ay={1075} lx={260} ly={1520} text="BEACH CLUB" />
              <Callout g={g} at={16.3} ax={560} ay={840} lx={780} ly={620} text="TOP-DECK JACUZZI" />
            </g>
          );
        })()}

        {/* S5: price */}
        {(() => {
          const o = win(g, 18.2, 22.3);
          if (o <= 0) return null;
          const v = R(g, 19.6, 21.3, 0, 100, (q) => 1 - Math.pow(1 - q, 3));
          const done = R(g, 21.3, 21.6);
          const str = `$${Math.round(v * 1_000_000).toLocaleString("en-US")}`;
          return (
            <g opacity={o}>
              <circle cx={540} cy={1000} r={520} fill="url(#dusk)" opacity={0.5 + 0.5 * done} />
              {rain.map((c, i) => {
                const q = (R(g, 19.6, 22.3, 0, 1, (x) => x) * 2 * c.sp + c.ph) % 1;
                return <Cash key={i} x={c.x} y={300 + q * 1500} r={c.r + q * 90} s={0.9} o={R(g, 19.6, 20) * (1 - q * 0.6)} />;
              })}
              <text x={540} y={1030} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={118} fill={done > 0.5 ? K.redGlow : K.white} transform={`translate(540 1000) scale(${1 + 0.08 * done}) translate(-540 -1000)`}>
                {str}
              </text>
              <text x={540} y={1130} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill={K.grey} letterSpacing={10} opacity={done}>
                ONE HUNDRED MILLION
              </text>
            </g>
          );
        })()}

        {/* S6: people are winning */}
        {(() => {
          const o = win(g, 22.3, 25.6);
          if (o <= 0) return null;
          return (
            <g opacity={o}>
              <g transform="translate(540 760) scale(0.5) translate(-540 -1560)" opacity={0.6}>
                <Bed x={540} y={1560} />
                <Lying x={540} y={1460} c={K.grey} />
              </g>
              <text x={540} y={870} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={34} fill={K.grey} letterSpacing={6}>
                YOU
              </text>
              <line x1={80} y1={GY + 120} x2={1000} y2={GY + 120} stroke={K.grey} strokeWidth={3} />
              {[0, 1, 2, 3, 4].map((i) => {
                const p = popAt(g, 22.8 + i * 0.25, 0.35);
                const h = [160, 260, 380, 300, 200][i];
                const x = 170 + i * 185;
                const hop = Math.abs(Math.sin(g * 0.25 + i)) * 18;
                return (
                  <g key={i} opacity={p.o}>
                    <rect x={x - 60} y={GY + 120 - h * R(g, 22.8 + i * 0.25, 23.5 + i * 0.25)} width={120} height={h * R(g, 22.8 + i * 0.25, 23.5 + i * 0.25)} fill={K.redDeep} stroke={K.red} strokeWidth={4} />
                    <Fig x={x} y={GY + 120 - h * R(g, 22.8 + i * 0.25, 23.5 + i * 0.25) - hop} s={0.75} arms="up" c={K.white} glow k={p.k} />
                  </g>
                );
              })}
            </g>
          );
        })()}

        {/* S7: what people your age are doing */}
        {(() => {
          const o = win(g, 25.6, 35.3);
          if (o <= 0) return null;
          const items = [
            { at: 25.75, label: "SHORT-VIDEO PAGES", icon: "phone" },
            { at: 28.85, label: "VIDEO CHANNELS", icon: "screen" },
            { at: 30.7, label: "AI DOES THE WORK", icon: "ai" },
          ];
          const paid = R(g, 33.1, 33.5);
          return (
            <g opacity={o}>
              {items.map((it, i) => {
                const p = popAt(g, it.at, 0.35);
                const y = 700 + i * 250;
                const lift = paid * -40 * (i - 1);
                return (
                  <g key={i} transform={`translate(540 ${y + lift}) scale(${p.k})`} opacity={p.o * (1 - paid * 0.35)}>
                    <rect x={-430} y={-90} width={860} height={180} rx={28} fill="#0E0203" stroke={K.red} strokeWidth={4} />
                    <g transform="translate(-320 0)" stroke={K.white} strokeWidth={5} fill="none" strokeLinejoin="round">
                      {it.icon === "phone" && (
                        <>
                          <rect x={-36} y={-62} width={72} height={124} rx={12} />
                          <path d="M -10 -18 L 18 0 L -10 18 Z" fill={K.redGlow} stroke="none" />
                        </>
                      )}
                      {it.icon === "screen" && (
                        <>
                          <rect x={-66} y={-46} width={132} height={84} rx={10} />
                          <line x1={-30} y1={58} x2={30} y2={58} />
                          <path d="M -12 -20 L 20 -4 L -12 12 Z" fill={K.redGlow} stroke="none" />
                        </>
                      )}
                      {it.icon === "ai" && (
                        <>
                          <rect x={-52} y={-52} width={104} height={104} rx={18} />
                          <text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={40} fill={K.redGlow} stroke="none">
                            AI
                          </text>
                        </>
                      )}
                    </g>
                    <text x={-220} y={-6} fontFamily={SANS} fontWeight={900} fontSize={50} fill={K.white}>
                      {it.label}
                    </text>
                    <text x={-220} y={46} fontFamily={SANS} fontWeight={700} fontSize={30} fill={K.grey}>
                      {["starting pages", "building channels", "letting Claude do the work"][i]}
                    </text>
                  </g>
                );
              })}
              {paid > 0 &&
                rain.slice(0, 18).map((c, i) => {
                  const q = (R(g, 33.2, 35.3, 0, 1, (x) => x) * 1.6 * c.sp + c.ph) % 1;
                  return <Cash key={i} x={c.x} y={400 + q * 1200} r={c.r + q * 80} s={0.85} o={paid * (1 - q)} />;
                })}
            </g>
          );
        })()}

        {/* S10: step by step */}
        {(() => {
          const o = win(g, 44.6, 53.8);
          if (o <= 0) return null;
          const steps = [
            { x: 250, y: 1450 },
            { x: 540, y: 1250 },
            { x: 830, y: 1050 },
          ];
          const at = [45.6, 47.6, 52.2];
          let idx = 0;
          for (let i = 0; i < 3; i++) if (t >= at[i]) idx = i;
          const prevI = Math.max(0, idx - 1);
          const hopP = R(g, at[idx], at[idx] + 0.5, 0, 1, inOut);
          const fx = idx === 0 ? steps[0].x : steps[prevI].x + (steps[idx].x - steps[prevI].x) * hopP;
          const fy = idx === 0 ? steps[0].y : steps[prevI].y + (steps[idx].y - steps[prevI].y) * hopP - Math.sin(Math.PI * hopP) * 80;
          return (
            <g opacity={o}>
              {steps.map((s, i) => {
                const p = R(g, 44.9 + i * 0.3, 45.4 + i * 0.3);
                const lit = t >= at[i];
                return (
                  <g key={i} opacity={p}>
                    <rect x={s.x - 140} y={s.y} width={280} height={H - s.y} fill={lit ? K.redDeep : "#0B0B0B"} stroke={lit ? K.redGlow : K.dim} strokeWidth={4} />
                    <text x={s.x} y={s.y + 90} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={64} fill={lit ? K.white : K.grey}>
                      {i + 1}
                    </text>
                  </g>
                );
              })}
              <Fig x={fx} y={fy} s={0.95} arms={idx === 2 && hopP > 0.9 ? "up" : "down"} glow={idx === 2} />
              <g opacity={R(g, 49.0, 49.4)}>
                <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill={K.grey} letterSpacing={6}>
                  NOT COMPLICATED
                </text>
              </g>
            </g>
          );
        })()}

        {/* S11: get up, then on deck */}
        {(() => {
          const up = R(g, 54.0, 54.6, 0, 1, inOut);
          const run = R(g, 54.6, 56.4, 0, 1, inOut);
          if (!(t > 53.9 && t < 56.8)) return null;
          return (
            <g opacity={win(g, 53.9, 56.8, 0.15)}>
              <Fig x={540 + run * 700} y={1460 - (1 - up) * 0} s={1} lean={(1 - up) * -80} phase={g * 0.5} amt={run > 0 ? 1 : 0} />
            </g>
          );
        })()}
        {(() => {
          const o = win(g, 56.5, 60.3);
          if (o <= 0) return null;
          return (
            <g opacity={o}>
              <circle cx={540} cy={1050} r={620} fill="url(#dusk)" />
              <circle cx={540} cy={1150} r={150} fill={K.redGlow} opacity={0.35} />
              <Yacht x={540} y={1180} s={1.05} p={1} />
              <Water g={g} y={1205} />
              <Fig x={520} y={1180 - 305 * 1.05} s={0.55} arms="up" glow k={popAt(g, 57.0, 0.4).k} o={popAt(g, 57.0, 0.4).o} />
            </g>
          );
        })()}

        {/* S12: your move */}
        {(() => {
          const o = Math.min(R(g, 60.2, 60.5), R(g, 63.3, 63.8, 1, 0));
          if (o <= 0) return null;
          const p = popAt(g, 60.6, 0.4, 1.4);
          return (
            <g opacity={o}>
              <rect width={W} height={H} fill={K.bg} />
              <rect y={H * 0.5} width={W} height={H * 0.5} fill="url(#redfloor)" />
              <g transform={`translate(540 980) scale(${p.k})`} opacity={p.o}>
                <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={150} fill={K.white}>
                  YOUR
                </text>
                <text x={0} y={150} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={150} fill={K.redGlow}>
                  MOVE.
                </text>
              </g>
              <Draw d="M 290 1180 H 790" p={R(g, 61.0, 61.6)} c={K.red} w={12} />
              <text x={540} y={760} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill={K.grey} letterSpacing={10} opacity={R(g, 60.3, 60.7)}>
                DM ME
              </text>
            </g>
          );
        })()}
      </svg>

      {/* captions */}
      <Cap g={g} at={0.2} until={4.1} kicker="BE HONEST" big={<>Ever stepped on a <Red>yacht</Red>?</>} />
      <Cap g={g} at={4.2} until={6.0} big={<>Yeah. I know you <Red>haven&apos;t.</Red></>} />
      <Cap g={g} at={6.2} until={8.3} kicker="RIGHT NOW" big={<>Lying in bed. <Red>Scrolling.</Red></>} />
      <Cap g={g} at={8.34} until={10.5} big={<>Watching <Red>someone else&apos;s</Red> life.</>} />
      <Cap g={g} at={10.6} until={18.1} kicker="ON THIS ONE" big={<>A floating <Red>resort.</Red></>} size={92} />
      <Cap g={g} at={18.3} until={22.2} kicker="GUESS THE PRICE" big={<>What does it <Red>cost</Red>?</>} />
      <Cap g={g} at={22.4} until={25.5} kicker="WHILE YOU LIE THERE" big={<>People are <Red>winning.</Red></>} />
      <Cap g={g} at={25.7} until={35.2} kicker="PEOPLE YOUR AGE" big={<>Building while you <Red>scroll.</Red></>} size={88} />
      <Cap g={g} at={35.3} until={38.8} kicker="AND YOU?" big={<>Still in bed. <Red>Still scrolling.</Red></>} size={92} />
      <Cap g={g} at={38.85} until={41.7} big={<>Why haven&apos;t you <Red>started</Red>?</>} />
      <Cap g={g} at={41.8} until={44.6} kicker="THAT'S YOUR" big={<Red>excuse?</Red>} />
      <Cap g={g} at={44.7} until={48.9} kicker="DM ME" big={<>I&apos;ll guide you <Red>step by step.</Red></>} size={92} />
      <Cap g={g} at={48.95} until={52.1} kicker="CLAUDE DOES MOST OF THE WORK" big={<>You just have to</>} size={92} />
      <Cap g={g} at={52.1} until={53.8} big={<Red>start.</Red>} size={130} />
      <Cap g={g} at={53.8} until={56.5} kicker="GET OUT OF THAT BED" big={<Red>Lock in.</Red>} size={130} />
      <Cap g={g} at={56.6} until={60.1} kicker="ONE DAY" big={<>That could be <Red>you</Red> on that deck.</>} size={92} />
    </AbsoluteFill>
  );
};
