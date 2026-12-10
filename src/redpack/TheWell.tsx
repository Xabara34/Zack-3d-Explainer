import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Defs, Draw, Fig, K, R, SANS, back, inOut, popAt } from "../sandwich/kit";

// "The Well" — horizontal 1920x1080, narration-timed (seconds), dark-red earth cross-section.
export const WELL_FRAMES = 1861; // 62.0 s
const W = 1920;
const H = 1080;
const SURF = 360; // world surface line
const SX = 1100; // shaft centre (world)
const SW = 64; // shaft half-width
const TUN_Y = 1110; // tunnel / root level
const TREE_X = 1700;
const WATER = "#8FD3E8";
const EARTH = ["#160305", "#21050A", "#2C070C", "#3A0A10", "#4A0D14"];

const prng = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const grain = (() => {
  const r = prng(31);
  return Array.from({ length: 520 }).map(() => ({ x: -900 + r() * 3800, y: SURF + 20 + r() * 1500, s: 1 + r() * 2.5 }));
})();

// ---------------------------------------------------------------- caption (screen space)
const Caption: React.FC<{ g: number; at: number; until: number; kicker?: string; text: React.ReactNode; size?: number }> = ({
  g,
  at,
  until,
  kicker,
  text,
  size = 58,
}) => {
  const o = Math.min(R(g, at, at + 0.3), R(g, until - 0.25, until, 1, 0));
  if (o <= 0) return null;
  const k = R(g, at, at + 0.35, 1.15, 1, back);
  const n = kicker ? Math.floor(R(g, at, at + 0.4, 0, kicker.length, (t) => t)) : 0;
  return (
    <div style={{ position: "absolute", left: 110, top: 70, width: 760, opacity: o }}>
      <div style={{ position: "absolute", left: -30, top: 4, width: 8, height: R(g, at, at + 0.35, 0, kicker ? size * 2.2 + 50 : size * 1.1), background: K.red }} />
      {kicker ? (
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: K.redGlow, height: 40 }}>{kicker.slice(0, n)}</div>
      ) : null}
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: size, lineHeight: 1.05, color: K.white, transform: `scale(${k})`, transformOrigin: "left center" }}>
        {text}
      </div>
    </div>
  );
};
const Rd: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: K.redGlow }}>{children}</span>;
const Wt: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: WATER }}>{children}</span>;

// speech bubble in world space
const Bubble: React.FC<{ x: number; y: number; text: string; o: number; k: number; inv: number; red?: boolean }> = ({ x, y, text, o, k, inv, red }) => {
  const fs = 30 * inv;
  const w = text.length * fs * 0.56 + 50 * inv;
  const h = 70 * inv;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={h / 2.4} fill={K.panel} stroke={red ? K.redGlow : K.white} strokeWidth={3 * inv} />
      <path d={`M ${-14 * inv} 0 L 0 ${22 * inv} L ${14 * inv} 0`} fill={K.panel} stroke={red ? K.redGlow : K.white} strokeWidth={3 * inv} />
      <rect x={-16 * inv} y={-4 * inv} width={32 * inv} height={6 * inv} fill={K.panel} />
      <text x={0} y={-h / 2 + fs * 0.36} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={fs} fill={K.white}>
        {text}
      </text>
    </g>
  );
};

const Bucket: React.FC<{ x: number; y: number; fill: string; s?: number; full?: number }> = ({ x, y, fill, s = 1, full = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -22 -30 L -17 0 L 17 0 L 22 -30" fill="none" stroke={K.white} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -22 -30 Q 0 -60 22 -30" fill="none" stroke={K.white} strokeWidth={3} />
    {full > 0 && <path d={`M ${-17 - 5 * full} ${-30 * full} L -17 0 L 17 0 L ${17 + 5 * full} ${-30 * full} Z`} fill={fill} opacity={0.9} />}
  </g>
);

const Pick: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o} stroke={K.white} strokeWidth={5} strokeLinecap="round" fill="none">
    <line x1={0} y1={0} x2={0} y2={-70} />
    <path d="M -30 -62 Q 0 -82 30 -62" />
  </g>
);

export const TheWell: React.FC = () => {
  const g = useCurrentFrame();
  const t = g / 30;

  // ---- world state from narration time
  const depth =
    SURF +
    R(g, 0.2, 3.4, 60, 400, inOut) +
    R(g, 16.5, 23.5, 0, 700, inOut); // bottom of shaft (relative add)
  const bottom = depth;
  const tunnel = R(g, 34.2, 44.9, 0, TREE_X - (SX + SW) - 70, inOut); // tunnel length
  const breakT = R(g, 44.9, 45.4);
  const flood = R(g, 45.3, 47.6, 0, 1, inOut); // tunnel floods
  const rise = R(g, 46.6, 50.4, 0, 1, inOut); // water rises up shaft
  const waterTop = bottom - rise * (bottom - (SURF + 70));
  const night = Math.min(R(g, 21.2, 22.2), R(g, 24.4, 25.0, 1, 0));
  const evening = R(g, 48.0, 49.0) * (1 - R(g, 51.0, 51.6));
  const wetDark = R(g, 41.8, 44.3);
  const rootsP = R(g, 27.5, 30.3, 0, 1, (x) => x);

  // camera: zoom out as the well deepens, keep (SX, SURF) fixed
  const s = R(g, 15.8, 23.5, 1, 0.62, inOut) * (1 - R(g, 51.0, 52.0, 0, 0.06, inOut));
  const P = { x: 1100, y: 330 };
  const cam = `translate(${P.x * (1 - s)} ${P.y * (1 - s)}) scale(${s})`;
  const inv = 1 / s;

  // man state
  const digging = t < 3.6 || (t > 16.5 && t < 24.9) || (t > 34.2 && t < 45.2);
  const swing = digging ? Math.sin(g * 0.45) : 0;
  const inTunnel = t > 33.3;
  const manX = inTunnel ? SX + SW + Math.max(0, tunnel - 40) + 10 : SX;
  const manY = inTunnel ? TUN_Y + 40 : bottom;
  const manO = 1 - R(g, 45.2, 45.6) + R(g, 47.6, 48.0) * 0; // he is swept out of view by the water
  const manSurf = R(g, 47.8, 48.3); // back on the surface by evening

  // bucket going up 4.2 -> 6.7
  const bucketUp = R(g, 4.4, 6.6, 0, 1, inOut);
  const bucketY = bottom - 20 - bucketUp * (bottom - SURF - 10);
  const bucketY2 = bottom - 20 - R(g, 18.8, 20.9, 0, 1, inOut) * (bottom - SURF - 10);

  // collapse
  const fall = R(g, 25.1, 26.0, 0, 1, (x) => x * x);

  const rr = prng(5);
  const rubble = Array.from({ length: 26 }).map(() => ({ dx: -SW + 8 + rr() * (SW * 2 - 16), sy: bottom - 300 - rr() * 260, r: 6 + rr() * 9 }));

  return (
    <AbsoluteFill style={{ backgroundColor: K.bg }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute" }}>
        <Defs />
        <defs>
          <radialGradient id="wet" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#090102" />
            <stop offset="0.6" stopColor="#1A0306" />
            <stop offset="1" stopColor="#1A0306" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor={K.redGlow} stopOpacity="0.55" />
            <stop offset="1" stopColor={K.redGlow} stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={cam}>
          {/* sky details */}
          <g opacity={night}>
            <circle cx={2300} cy={130} r={44} fill="none" stroke={K.white} strokeWidth={4} />
            <circle cx={2322} cy={118} r={40} fill={K.bg} />
          </g>
          <g opacity={evening}>
            <circle cx={300} cy={SURF} r={420} fill="url(#sun)" />
          </g>

          {/* earth strata — shades of dark red */}
          {EARTH.map((c, i) => (
            <rect key={i} x={-1200} y={SURF + i * 300} width={4400} height={300} fill={c} />
          ))}
          {grain.map((p, i) => (
            <rect key={i} x={p.x} y={p.y} width={p.s} height={p.s} fill="#000" opacity={0.45} />
          ))}
          {/* wet pocket under the tree */}
          <ellipse cx={TREE_X + 40} cy={TUN_Y} rx={260} ry={170} fill="url(#wet)" opacity={0.35 + 0.65 * wetDark} />
          {rootsP > 0 &&
            [0, 1, 2, 3].map((i) => (
              <circle key={i} cx={TREE_X - 120 + i * 70} cy={TUN_Y - 30 + (i % 2) * 40} r={5} fill={WATER} opacity={0.5 * rootsP} />
            ))}
          {/* surface */}
          <line x1={-1200} y1={SURF} x2={3200} y2={SURF} stroke={K.grey} strokeWidth={4} />

          {/* tree + roots */}
          <g stroke={K.white} strokeWidth={5} fill="none" strokeLinecap="round">
            <path d={`M ${TREE_X} ${SURF} V ${SURF - 150} M ${TREE_X} ${SURF - 90} L ${TREE_X - 50} ${SURF - 150} M ${TREE_X} ${SURF - 110} L ${TREE_X + 55} ${SURF - 170}`} />
            <circle cx={TREE_X} cy={SURF - 200} r={70} />
          </g>
          <Draw d={`M ${TREE_X} ${SURF} C ${TREE_X - 20} ${SURF + 300} ${TREE_X - 120} ${TUN_Y - 260} ${SX + SW} ${TUN_Y - 30}`} p={R(g, 26.8, 30.0)} c="#C9A79B" w={4} />
          <Draw d={`M ${TREE_X} ${SURF} C ${TREE_X + 30} ${SURF + 380} ${TREE_X + 20} ${TUN_Y - 180} ${TREE_X + 10} ${TUN_Y - 10}`} p={R(g, 26.8, 29.6)} c="#C9A79B" w={4} />
          <Draw d={`M ${TREE_X - 60} ${SURF + 260} C ${TREE_X - 240} ${SURF + 420} ${SX + 200} ${TUN_Y + 10} ${SX + SW} ${TUN_Y + 20}`} p={R(g, 27.2, 30.3)} c="#C9A79B" w={3} />

          {/* small wells of other villagers */}
          {[300, 1450].map((x) => (
            <g key={x}>
              <rect x={x - 30} y={SURF} width={60} height={110} fill="#070101" />
              <rect x={x - 30} y={SURF + 70} width={60} height={40} fill={WATER} opacity={0.85} />
              <line x1={x - 40} y1={SURF} x2={x + 40} y2={SURF} stroke={K.white} strokeWidth={4} />
            </g>
          ))}

          {/* the shaft */}
          <rect x={SX - SW} y={SURF} width={SW * 2} height={bottom - SURF} fill="#050101" />
          <line x1={SX - SW} y1={SURF} x2={SX - SW} y2={bottom} stroke={K.red} strokeWidth={4} />
          <line x1={SX + SW} y1={SURF} x2={SX + SW} y2={bottom} stroke={K.red} strokeWidth={4} />
          {/* rope */}
          <line x1={SX - 20} y1={SURF - 70} x2={SX - 20} y2={bottom - 10} stroke="#9A9A9A" strokeWidth={2.5} strokeDasharray="10 7" />
          {/* windlass */}
          <g stroke={K.white} strokeWidth={5} fill="none">
            <line x1={SX - SW - 20} y1={SURF} x2={SX - SW - 20} y2={SURF - 80} />
            <line x1={SX + SW + 20} y1={SURF} x2={SX + SW + 20} y2={SURF - 80} />
            <line x1={SX - SW - 30} y1={SURF - 80} x2={SX + SW + 30} y2={SURF - 80} />
          </g>
          {/* tunnel */}
          {tunnel > 0 && <rect x={SX + SW - 4} y={TUN_Y - 20} width={tunnel + 4} height={110} fill="#050101" />}
          {tunnel > 0 && <line x1={SX + SW} y1={TUN_Y - 20} x2={SX + SW + tunnel} y2={TUN_Y - 20} stroke={K.red} strokeWidth={4} />}
          {/* water */}
          {breakT > 0 && (
            <g>
              <rect x={SX + SW + tunnel - 30} y={TUN_Y - 20} width={(TREE_X - (SX + SW + tunnel)) + 30} height={110 * breakT} fill={WATER} opacity={0.9} />
              <rect x={SX + SW + tunnel * (1 - flood)} y={TUN_Y + 90 - 110 * flood} width={tunnel * flood} height={110 * flood} fill={WATER} opacity={0.9} />
              {flood > 0.95 && <rect x={SX - SW} y={waterTop} width={SW * 2} height={bottom - waterTop} fill={WATER} opacity={0.9} />}
            </g>
          )}
          {/* collapse rubble + buried tools */}
          {t > 25.0 && t < 33.8 && (
            <g>
              <Pick x={SX + 30} y={bottom} r={30} o={1 - fall} />
              {rubble.map((r, i) => (
                <circle key={i} cx={SX + r.dx} cy={r.sy + (bottom - 10 - r.sy) * fall} r={r.r} fill="#6A1A20" />
              ))}
            </g>
          )}
          {/* buckets */}
          {t > 4.0 && t < 7.4 && <Bucket x={SX - 20} y={bucketY} fill="#7A2A2A" full={R(g, 3.9, 4.4)} />}
          {t > 18.5 && t < 21.4 && <Bucket x={SX - 20} y={bucketY2} fill="#5A4A48" full={R(g, 18.5, 18.9)} />}

          {/* the man */}
          {t < 47.6 && (
            <g opacity={manO}>
              <Fig x={manX} y={manY} s={0.8} hat arms={t > 13.0 && t < 15.9 ? "point" : digging ? "hold" : "down"} lean={swing * 8} />
              {digging && <Pick x={manX + 28} y={manY - 70} r={40 + swing * 50} />}
            </g>
          )}
          {/* villagers: pass with water and laugh */}
          {[0, 1].map((i) => {
            const x = R(g, 7.0 + i * 0.4, 10.2 + i * 0.4, 120 + i * 40, 760 + i * 60, (q) => q);
            const o = Math.min(R(g, 7.0 + i * 0.4, 7.4 + i * 0.4), R(g, 9.9, 10.3, 1, 0));
            return o > 0 ? (
              <g key={i} opacity={o}>
                <Fig x={x} y={SURF} s={0.75} arms="hold" phase={g * 0.35 + i} amt={1} />
                <Bucket x={x + 34} y={SURF - 60} fill={WATER} s={0.7} />
              </g>
            ) : null;
          })}
          {[0, 1].map((i) => {
            const p = popAt(g, 7.8 + i * 0.6, 0.3);
            const o = Math.min(p.o, R(g, 9.6, 9.9, 1, 0));
            return o > 0 ? (
              <text key={i} x={760 + i * 180} y={SURF - 240 + i * 30} fontFamily={SANS} fontWeight={900} fontSize={40} fill={K.redGlow} opacity={o} transform={`rotate(${-8 + i * 12} ${760 + i * 180} ${SURF - 240})`}>
                HA HA
              </text>
            ) : null;
          })}
          {/* traveler */}
          {(() => {
            const o = Math.max(
              Math.min(R(g, 9.7, 10.1), R(g, 15.9, 16.3, 1, 0)),
              Math.min(R(g, 16.4, 16.8), R(g, 24.6, 25.0, 1, 0)),
              Math.min(R(g, 37.3, 37.7), R(g, 47.6, 48.0, 1, 0)),
            );
            return o > 0 ? <Fig x={880} y={SURF} s={0.8} pony arms={t > 9.8 && t < 12.8 ? "point" : "down"} o={o} /> : null;
          })()}
          {(() => {
            const p = popAt(g, 11.8, 0.3);
            const o = Math.min(p.o, R(g, 13.2, 13.5, 1, 0));
            return o > 0 ? <Bubble x={880} y={SURF - 180} text="Did you find water?" o={o} k={p.k} inv={1} /> : null;
          })()}
          {(() => {
            const p = popAt(g, 14.5, 0.3);
            const o = Math.min(p.o, R(g, 15.8, 16.1, 1, 0));
            return o > 0 ? <Bubble x={SX + 260} y={bottom - 150} text="I only need to dig deeper." o={o} k={p.k} inv={1} red /> : null;
          })()}
          {/* evening: town filling buckets */}
          {evening > 0 &&
            [-3, -2, -1, 1, 2, 3, 4].map((i, n) => {
              const p = popAt(g, 48.2 + n * 0.12, 0.3);
              const x = SX + i * 150;
              return (
                <g key={i} opacity={p.o * evening}>
                  <Fig x={x} y={SURF} s={0.75} k={p.k} arms="hold" />
                  <Bucket x={x + 34} y={SURF - 60} fill={WATER} s={0.7} />
                </g>
              );
            })}
          {manSurf > 0 && evening > 0 && <Fig x={SX - 40} y={SURF} s={0.8} hat arms="up" o={manSurf * evening} />}
          {/* lesson labels */}
          {(() => {
            const a = popAt(g, 51.2, 0.35);
            const b = popAt(g, 53.1, 0.35);
            const o = 1 - R(g, 54.3, 54.7);
            return (
              <g opacity={o}>
                <g opacity={a.o}>
                  <Draw d={`M ${SX - SW - 30} ${SURF + 40} V ${bottom}`} p={R(g, 51.2, 51.8)} c={K.redGlow} w={6 * inv} />
                  <text x={SX - SW - 60} y={(SURF + bottom) / 2 + 160} textAnchor="end" fontFamily={SANS} fontWeight={900} fontSize={42 * inv} fill={K.redGlow}>
                    DEEPEST → NOTHING
                  </text>
                </g>
                <g opacity={b.o}>
                  <Draw d={`M ${SX + SW} ${TUN_Y + 130} H ${TREE_X}`} p={R(g, 53.1, 53.7)} c={WATER} w={6 * inv} />
                   <text x={SX + SW + 40} y={TUN_Y + 220} textAnchor="start" fontFamily={SANS} fontWeight={900} fontSize={42 * inv} fill={WATER}>
                    SHORTEST → WATER
                  </text>
                </g>
              </g>
            );
          })()}
        </g>

        {/* finale: direction */}
        {(() => {
          const o = R(g, 54.6, 55.2);
          if (o <= 0) return null;
          const down = R(g, 55.0, 56.6, 0, 1, inOut);
          const side = R(g, 59.0, 59.8, 0, 1, inOut);
          const p = popAt(g, 59.6, 0.4);
          return (
            <g opacity={o}>
              <rect width={W} height={H} fill={K.bg} />
              <rect y={H * 0.55} width={W} height={H * 0.45} fill="url(#redfloor)" />
              <Draw d="M 620 300 V 900" p={down} c={K.red} w={14} />
              <path d={`M 590 ${300 + 600 * down - 10} l 30 40 l 30 -40`} fill="none" stroke={K.red} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={down} />
              <text x={620} y={250} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={40} fill={K.grey} opacity={R(g, 57.4, 57.9)}>
                MORE EFFORT
              </text>
              <Draw d="M 1000 560 H 1460" p={side} c={WATER} w={14} />
              <path d={`M ${1000 + 460 * side - 10} 530 l 40 30 l -40 30`} fill="none" stroke={WATER} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={side} />
              <g transform={`translate(1230 470) scale(${p.k})`} opacity={p.o}>
                <text textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={64} fill={K.white}>
                  BETTER DIRECTION
                </text>
              </g>
            </g>
          );
        })()}
      </svg>

      <Caption g={g} at={0.15} until={3.7} kicker="THE DEEPEST WELL IN TOWN" text={<>…and <Rd>no water.</Rd></>} />
      <Caption g={g} at={3.95} until={6.9} kicker="EVERY MORNING" text={<>A bucket of <Rd>dry dirt.</Rd></>} />
      <Caption g={g} at={7.2} until={9.6} kicker="EVERYONE ELSE" text={<>Small wells. <Wt>Water.</Wt></>} />
      <Caption g={g} at={16.3} until={20.9} kicker="ONE MONTH LATER" text={<>Deeper. <Rd>Only dust.</Rd></>} />
      <Caption g={g} at={21.4} until={25.0} kicker="MORE ROPE. ALL NIGHT." text={<Rd>Still no water.</Rd>} />
      <Caption g={g} at={25.1} until={27.3} kicker="ONE MORNING" text={<>The wall <Rd>falls in.</Rd></>} />
      <Caption g={g} at={27.4} until={33.2} kicker="IN THE WALL" text={<>Roots: <Wt>wet.</Wt><br />Below: <Rd>dry.</Rd></>} />
      <Caption g={g} at={33.3} until={37.3} kicker="FOR THE FIRST TIME" text={<>He stops digging <Rd>down.</Rd></>} />
      <Caption g={g} at={38.8} until={44.6} kicker="SAME DEPTH" text={<>Moving <Wt>sideways.</Wt></>} />
      <Caption g={g} at={44.7} until={48.0} kicker="ONE FINAL HIT" text={<Wt>Water pours in.</Wt>} />
      <Caption g={g} at={48.0} until={51.0} kicker="BY EVENING" text={<>The whole town <Wt>drinks.</Wt></>} />
      <Caption g={g} at={54.6} until={57.4} kicker="HARD WORK" text={<>…can take you far in the <Rd>wrong direction.</Rd></>} size={50} />
    </AbsoluteFill>
  );
};
