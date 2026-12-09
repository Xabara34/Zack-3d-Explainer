import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import {
  bezier,
  C,
  Defs,
  DrawPath,
  inOut,
  Pill,
  pop,
  ramp,
  SANS,
  SegmentBar,
  SERIF,
  Spotlight,
  StickFigure,
  windowOpacity,
} from "./primitives";

/**
 * Freestyle test preview — "Claude vs ChatGPT vs Gemini".
 * 1920x1080 · 30fps · 750 frames (25s). No audio, no claims or stats:
 * the piece is about comparing answers to the same prompt, not ranking.
 */

const GROUND = 820;
const FIG_S = 1.3;
const MODELS = [
  { name: "CLAUDE", x: 480 },
  { name: "CHATGPT", x: 960 },
  { name: "GEMINI", x: 1440 },
];
const HEAD_Y = GROUND - 152 * FIG_S;

// Scene boundaries (frames)
const S1_END = 160; // title + line-up
const S3_END = 455; // prompt + answers
const END = 750;

// ---- Kinetic HTML text --------------------------------------------------
const Word: React.FC<{
  children: React.ReactNode;
  start: number;
  frame: number;
  serif?: boolean;
  color?: string;
}> = ({ children, start, frame, serif, color = C.white }) => {
  const o = ramp(frame, start, start + 5);
  const s = ramp(frame, start, start + 9, 1.7, 1);
  const blur = ramp(frame, start, start + 7, 14, 0);
  return (
    <span
      style={{
        display: "inline-block",
        opacity: o,
        transform: `scale(${s})`,
        filter: `blur(${blur}px)`,
        fontFamily: serif ? SERIF : SANS,
        fontStyle: serif ? "italic" : "normal",
        fontWeight: serif ? 400 : 900,
        color,
        margin: "0 22px",
      }}
    >
      {children}
    </span>
  );
};

const Headline: React.FC<{
  top: number;
  opacity: number;
  size?: number;
  children: React.ReactNode;
  y?: number;
}> = ({ top, opacity, size = 66, children, y = 0 }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 0,
      width: "100%",
      textAlign: "center",
      fontFamily: SANS,
      fontWeight: 900,
      fontSize: size,
      letterSpacing: 3,
      color: C.white,
      opacity,
      transform: `translateY(${y}px)`,
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

// ---- Pre-computed randomness (deterministic) -----------------------------
const segTimes = MODELS.map((_, m) => {
  const gaps = Array.from({ length: 10 }, (_, i) =>
    0.35 + random(`seg-${m}-${i}`) * 1.3,
  );
  const sum = gaps.reduce((a, b) => a + b, 0);
  let acc = 0;
  return gaps.map((g) => {
    acc += g;
    return 335 + (acc / sum) * 80; // all bars complete by frame 415
  });
});
const lineWidths = MODELS.map((_, m) =>
  Array.from({ length: 6 }, (_, i) =>
    i === 5 ? 0.35 + random(`lw-${m}-${i}`) * 0.2 : 0.6 + random(`lw-${m}-${i}`) * 0.4,
  ),
);

const PROMPT = "Explain black holes to a five-year-old.";

export const FreestylePreview: React.FC = () => {
  const f = useCurrentFrame();

  // ---------- Scene 1–3 container ----------
  const s13Opacity = ramp(f, S3_END - 18, S3_END, 1, 0, inOut);
  const push13 = ramp(f, 0, S3_END, 1, 1.045, (t) => t);

  // Title: words slam in, then shrink to the top
  const titleMove = ramp(f, 78, 104, 0, 1, inOut);
  const titleY = 470 - titleMove * 390;
  const titleScale = 1 - titleMove * 0.52;
  const titleOpacity = ramp(f, S1_END, S1_END + 14, 1, 0, inOut);

  // Prompt card
  const cardIn = ramp(f, 166, 186);
  const cardOut = ramp(f, 296, 312, 0, 1, inOut);
  const typed = Math.floor(ramp(f, 182, 222, 0, PROMPT.length, (t) => t));
  const caret = f < 230 && Math.floor(f / 8) % 2 === 0;

  // Connectors
  const connDraw = ramp(f, 224, 248, 0, 1, inOut);
  const connOpacity = ramp(f, 292, 306, 1, 0);
  const cardBottom: [number, number] = [960, 212];

  // Thinking
  const thinkOpacity = windowOpacity(f, 252, 312, 8);

  // Headline scene 3
  const h3a = pop(f, 312, 12);
  const h3b = pop(f, 324, 12);

  // ---------- Scene 4–5 ----------
  const s45In = ramp(f, S3_END + 2, S3_END + 16);
  const s45Out = ramp(f, END - 16, END, 1, 0, inOut);
  const push45 = ramp(f, S3_END, END, 1, 1.06, (t) => t);

  const STEPS = [
    { x0: 760, x1: 1060, top: 710, label: "ASK", n: "1", at: 512 },
    { x0: 1060, x1: 1360, top: 600, label: "COMPARE", n: "2", at: 552 },
    { x0: 1360, x1: 1660, top: 490, label: "CHOOSE", n: "3", at: 592 },
  ];
  const stairD =
    "M 760 820 V 710 H 1060 V 600 H 1360 V 490 H 1660 V 820";
  const stairDraw = ramp(f, 470, 508, 0, 1, inOut);

  // Protagonist path: ground → step1 → step2 → step3
  const stops: [number, number][] = [
    [560, GROUND],
    [910, 710],
    [1210, 600],
    [1510, 490],
  ];
  const hopStarts = [508, 548, 588];
  let px = stops[0][0];
  let py = stops[0][1];
  let stride = 0;
  hopStarts.forEach((h, i) => {
    const t = ramp(f, h, h + 18, 0, 1, inOut);
    if (t > 0) {
      const [ax, ay] = stops[i];
      const [bx, by] = stops[i + 1];
      px = ax + (bx - ax) * t;
      py = ay + (by - ay) * t - Math.sin(Math.PI * t) * 90;
      if (t < 1) stride = Math.sin(Math.PI * t);
    }
  });
  const youPop = pop(f, 478, 12);
  const armUp = ramp(f, 610, 622, 0, 1, inOut);
  const finale = ramp(f, 650, 680, 0, 1, inOut);
  const spotW = 320 - finale * 90;

  const h4 = windowOpacity(f, 462, 646, 10);
  const h5a = pop(f, 648, 12);
  const h5b = ramp(f, 668, 686);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      {/* ================= SCENES 1–3 ================= */}
      <AbsoluteFill
        style={{
          opacity: s13Opacity,
          transform: `scale(${push13})`,
          display: f < S3_END ? "flex" : "none",
        }}
      >
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <Defs />
          <rect width={1920} height={1080} fill="url(#vignette)" />

          {/* Spotlights */}
          {MODELS.map((m, i) => {
            const st = 96 + i * 10;
            return (
              <Spotlight
                key={m.name}
                x={m.x}
                groundY={GROUND}
                width={ramp(f, st, st + 16, 60, 320)}
                intensity={ramp(f, st, st + 10)}
              />
            );
          })}

          {/* Ground */}
          <DrawPath
            d={`M 160 ${GROUND} H 1760`}
            progress={ramp(f, 90, 118, 0, 1, inOut)}
            color={C.grey}
            width={3}
          />

          {/* Connectors + travelling pulses */}
          {MODELS.map((m, i) => {
            const p0 = cardBottom;
            const p3: [number, number] = [m.x, HEAD_Y - 60];
            const p1: [number, number] = [960, 360];
            const p2: [number, number] = [m.x, 360];
            const d = `M ${p0[0]} ${p0[1]} C ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`;
            const pulseT = ramp(f, 236 + i * 4, 262 + i * 4, 0, 1, inOut);
            const [qx, qy] = bezier(pulseT, p0, p1, p2, p3);
            const pulseO =
              f >= 236 + i * 4 && f <= 266 + i * 4
                ? Math.sin(Math.PI * pulseT)
                : 0;
            return (
              <g key={m.name} opacity={connOpacity}>
                <DrawPath d={d} progress={connDraw} color={C.grey} width={2.5} />
                <circle cx={qx} cy={qy} r={9} fill={C.yellow} opacity={pulseO} />
                <circle
                  cx={qx}
                  cy={qy}
                  r={20}
                  fill={C.yellow}
                  opacity={pulseO * 0.2}
                />
              </g>
            );
          })}

          {/* Figures, name pills, thinking dots, answers, bars */}
          {MODELS.map((m, i) => {
            const fp = pop(f, 104 + i * 10, 12, 0.4);
            const np = pop(f, 118 + i * 10, 10);
            const tilt =
              f > 252 && f < 312 ? Math.sin((f - 252) / 7 + i) * 7 : 0;
            const cardP = pop(f, 316 + i * 5, 12, 0.9);
            const cardX = m.x - 185;
            const cardY = 212;
            const done = pop(f, 420 + i * 4, 10, 0.3);
            return (
              <g key={m.name}>
                <StickFigure
                  x={m.x}
                  y={GROUND}
                  s={FIG_S}
                  opacity={fp.opacity}
                  popScale={fp.scale}
                  tilt={tilt}
                />
                <Pill
                  x={m.x}
                  y={GROUND + 58}
                  text={m.name}
                  size={26}
                  opacity={np.opacity}
                  scale={np.scale}
                />

                {/* thinking dots */}
                <g opacity={thinkOpacity}>
                  {[0, 1, 2].map((k) => (
                    <circle
                      key={k}
                      cx={m.x - 26 + k * 26}
                      cy={HEAD_Y - 62 - Math.max(0, Math.sin((f - 252) / 4 - k * 0.9 - i)) * 14}
                      r={7}
                      fill={C.white}
                    />
                  ))}
                </g>

                {/* answer card */}
                <g
                  opacity={cardP.opacity}
                  transform={`translate(${m.x} ${cardY + 140}) scale(${cardP.scale}) translate(${-m.x} ${-(cardY + 140)})`}
                >
                  <rect
                    x={cardX}
                    y={cardY}
                    width={370}
                    height={280}
                    rx={18}
                    fill="#0A0A0A"
                    stroke={C.white}
                    strokeWidth={3}
                  />
                  {/* tail */}
                  <path
                    d={`M ${m.x - 18} ${cardY + 280} L ${m.x} ${cardY + 304} L ${m.x + 18} ${cardY + 280}`}
                    fill="#0A0A0A"
                    stroke={C.white}
                    strokeWidth={3}
                    strokeLinejoin="round"
                  />
                  <rect
                    x={m.x - 16}
                    y={cardY + 276}
                    width={32}
                    height={6}
                    fill="#0A0A0A"
                  />
                  {lineWidths[i].map((w, k) => {
                    const st = 330 + k * 9 + i * 4;
                    const y = cardY + 52 + k * 38;
                    return (
                      <DrawPath
                        key={k}
                        d={`M ${cardX + 32} ${y} H ${cardX + 32 + w * 300}`}
                        progress={ramp(f, st, st + 14, 0, 1, inOut)}
                        color={k === 0 ? C.white : "#9A9A9A"}
                        width={k === 0 ? 10 : 7}
                      />
                    );
                  })}
                  {/* done badge */}
                  <g
                    opacity={done.opacity}
                    transform={`translate(${cardX + 370} ${cardY}) scale(${done.scale})`}
                  >
                    <circle r={24} fill={C.yellow} />
                    <path
                      d="M -10 0 L -3 8 L 11 -8"
                      stroke={C.bg}
                      strokeWidth={5}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>

                <SegmentBar
                  x={m.x}
                  y={GROUND + 130}
                  cells={10}
                  fillTimes={segTimes[i]}
                  frame={f}
                  opacity={ramp(f, 320, 332)}
                />
              </g>
            );
          })}

          {/* Prompt card */}
          <g
            opacity={cardIn * (1 - cardOut)}
            transform={`translate(0 ${(1 - cardIn) * -40 - cardOut * 60})`}
          >
            <rect
              x={960 - 500}
              y={112}
              width={1000}
              height={100}
              rx={50}
              fill="#0A0A0A"
              stroke={C.white}
              strokeWidth={3}
            />
            <circle cx={960 - 440} cy={162} r={30} fill={C.yellow} />
            <text
              x={960 - 440}
              y={176}
              textAnchor="middle"
              fontFamily={SANS}
              fontWeight={900}
              fontSize={40}
              fill={C.bg}
            >
              ?
            </text>
            <text
              x={960 - 384}
              y={176}
              fontFamily={SANS}
              fontWeight={600}
              fontSize={40}
              fill={C.white}
            >
              {PROMPT.slice(0, typed)}
              {caret ? "|" : ""}
            </text>
          </g>
        </svg>

        {/* Title */}
        <div
          style={{
            position: "absolute",
            top: titleY,
            left: 0,
            width: "100%",
            textAlign: "center",
            fontSize: 104,
            letterSpacing: 2,
            transform: `scale(${titleScale})`,
            opacity: titleOpacity,
            whiteSpace: "nowrap",
          }}
        >
          <Word frame={f} start={4}>CLAUDE</Word>
          <Word frame={f} start={20} serif color={C.yellow}>
            vs
          </Word>
          <Word frame={f} start={32}>CHATGPT</Word>
          <Word frame={f} start={48} serif color={C.yellow}>
            vs
          </Word>
          <Word frame={f} start={60}>GEMINI</Word>
        </div>

        {/* Scene 3 headline */}
        <Headline top={60} opacity={Math.min(h3a.opacity, 1)} size={58}>
          <span style={{ display: "inline-block", transform: `scale(${h3a.scale})` }}>
            SAME PROMPT.
          </span>{" "}
          <span
            style={{
              display: "inline-block",
              opacity: h3b.opacity,
              transform: `scale(${h3b.scale})`,
            }}
          >
            <span style={{ color: C.yellow }}>DIFFERENT</span> ANSWERS.
          </span>
        </Headline>
      </AbsoluteFill>

      {/* ================= SCENES 4–5 ================= */}
      {f >= S3_END ? (
        <AbsoluteFill
          style={{
            opacity: s45In * s45Out,
            transform: `scale(${push45})`,
            transformOrigin: "1300px 600px",
          }}
        >
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            <Defs />
            <rect width={1920} height={1080} fill="url(#vignette)" />

            <Spotlight
              x={px}
              groundY={py}
              width={spotW}
              intensity={youPop.opacity * (1 + finale * 0.4)}
            />

            <g opacity={1 - finale * 0.55}>
              <DrawPath
                d={`M 160 ${GROUND} H 1760`}
                progress={ramp(f, 458, 480, 0, 1, inOut)}
                color={C.grey}
                width={3}
              />
              {/* step 3 highlight */}
              <rect
                x={1360}
                y={490}
                width={300}
                height={330}
                fill={C.yellow}
                opacity={ramp(f, 596, 610) * 0.14}
              />
              <DrawPath d={stairD} progress={stairDraw} color={C.white} width={4} />
              <DrawPath
                d="M 1360 490 H 1660"
                progress={ramp(f, 592, 606, 0, 1, inOut)}
                color={C.yellow}
                width={8}
              />
              {STEPS.map((s, i) => {
                const p = pop(f, s.at, 10);
                const cx = (s.x0 + s.x1) / 2;
                const col = i === 2 ? C.yellow : C.white;
                return (
                  <g
                    key={s.label}
                    opacity={p.opacity}
                    transform={`translate(${cx} ${s.top + 62}) scale(${p.scale})`}
                  >
                    <text
                      textAnchor="middle"
                      y={0}
                      fontFamily={SANS}
                      fontWeight={900}
                      fontSize={50}
                      fill={col}
                    >
                      {s.n}
                    </text>
                    <text
                      textAnchor="middle"
                      y={36}
                      fontFamily={SANS}
                      fontWeight={800}
                      fontSize={24}
                      letterSpacing={4}
                      fill={col}
                    >
                      {s.label}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* The three models, small and grey, waiting on the ground */}
            {MODELS.map((m, i) => {
              const p = pop(f, 688 + i * 7, 10, 0.5);
              const x = 230 + i * 150;
              return (
                <g key={m.name}>
                  <StickFigure
                    x={x}
                    y={GROUND}
                    s={0.75}
                    color={C.grey}
                    opacity={p.opacity}
                    popScale={p.scale}
                  />
                  <Pill
                    x={x}
                    y={GROUND + 40}
                    text={m.name}
                    size={16}
                    color={C.grey}
                    opacity={p.opacity}
                  />
                </g>
              );
            })}

            <StickFigure
              x={px}
              y={py}
              s={FIG_S}
              opacity={youPop.opacity}
              popScale={youPop.scale}
              armUp={armUp}
              stride={stride}
            />
            <Pill
              x={px}
              y={py - 250}
              text="YOU"
              size={24}
              filled
              opacity={youPop.opacity}
              scale={youPop.scale}
            />
          </svg>

          <Headline top={70} opacity={h4} size={64}>
            SO… WHICH ONE <span style={{ color: C.yellow }}>WINS?</span>
          </Headline>

          <Headline
            top={60}
            opacity={h5a.opacity}
            size={64}
            y={(1 - h5a.scale) * 40}
          >
            THE BEST MODEL?
          </Headline>
          <div
            style={{
              position: "absolute",
              top: 150,
              width: "100%",
              textAlign: "center",
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 58,
              color: C.white,
              opacity: h5b,
              transform: `translateY(${(1 - h5b) * 16}px)`,
            }}
          >
            the one that fits <span style={{ color: C.yellow }}>your task.</span>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
