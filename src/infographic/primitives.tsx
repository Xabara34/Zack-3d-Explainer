import React from "react";
import { Easing, interpolate } from "remotion";

// ---- Design tokens -------------------------------------------------------
export const C = {
  bg: "#000000",
  white: "#F4F4F0",
  grey: "#7A7A7A",
  dim: "#3A3A3A",
  yellow: "#F5C542",
  green: "#3DDC84",
  red: "#FF4D4D",
};
export const SANS = "Inter, 'Inter Display', Arial, sans-serif";
export const SERIF = "FreeSerif, 'DejaVu Serif', Georgia, serif";
export const STROKE = 6;

// ---- Timing helpers ------------------------------------------------------
export const ramp = (
  f: number,
  a: number,
  b: number,
  from = 0,
  to = 1,
  easing: (t: number) => number = Easing.out(Easing.cubic),
) =>
  interpolate(f, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export const inOut = Easing.inOut(Easing.cubic);
export const backOut = Easing.out(Easing.back(1.6));

/** Opacity + scale for a pop-in starting at `start`. */
export const pop = (f: number, start: number, dur = 10, fromScale = 0.85) => ({
  opacity: ramp(f, start, start + dur * 0.6),
  scale: ramp(f, start, start + dur, fromScale, 1, backOut),
});

/** Visible window: fade in at a, fade out at b. */
export const windowOpacity = (f: number, a: number, b: number, fade = 10) =>
  Math.min(ramp(f, a, a + fade), ramp(f, b - fade, b, 1, 0, inOut));

export const bezier = (
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
): [number, number] => {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ];
};

// ---- SVG defs shared by every scene -------------------------------------
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.30" />
      <stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0.10" />
      <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.05" />
    </linearGradient>
    <radialGradient id="pool" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
      <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0" stopColor="#0B0B0B" />
      <stop offset="1" stopColor="#000000" />
    </radialGradient>
    <filter id="soft" x="-30%" y="-10%" width="160%" height="120%">
      <feGaussianBlur stdDeviation="8" />
    </filter>
  </defs>
);

// ---- Stick figure --------------------------------------------------------
export const StickFigure: React.FC<{
  x: number;
  y: number; // feet position
  s?: number;
  color?: string;
  opacity?: number;
  popScale?: number;
  armUp?: number; // 0..1 raise both arms
  tilt?: number; // head tilt degrees
  stride?: number; // -1..1 leg spread modifier while hopping
}> = ({
  x,
  y,
  s = 1,
  color = C.white,
  opacity = 1,
  popScale = 1,
  armUp = 0,
  tilt = 0,
  stride = 0,
}) => {
  const handY = interpolate(armUp, [0, 1], [-78, -158]);
  const handX = interpolate(armUp, [0, 1], [28, 40]);
  const leg = 18 + stride * 10;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s * popScale})`}
      opacity={opacity}
      stroke={color}
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <g transform={`rotate(${tilt} 0 -150)`}>
        <circle cx={0} cy={-152} r={21} fill={color} stroke="none" />
      </g>
      <line x1={0} y1={-126} x2={0} y2={-68} />
      <polyline points={`${-handX},${handY} 0,-114 ${handX},${handY}`} />
      <polyline points={`${-leg},0 0,-68 ${leg},0`} />
    </g>
  );
};

// ---- Spotlight -----------------------------------------------------------
export const Spotlight: React.FC<{
  x: number;
  groundY: number;
  width?: number;
  intensity?: number;
}> = ({ x, groundY, width = 320, intensity = 1 }) => {
  const top = -60;
  const tw = 46;
  return (
    <g opacity={intensity}>
      <polygon
        points={`${x - tw / 2},${top} ${x + tw / 2},${top} ${x + width / 2},${groundY} ${x - width / 2},${groundY}`}
        fill="url(#beam)"
        filter="url(#soft)"
      />
      <ellipse
        cx={x}
        cy={groundY}
        rx={width / 2 + 20}
        ry={26}
        fill="url(#pool)"
      />
    </g>
  );
};

// ---- Pill label ----------------------------------------------------------
export const Pill: React.FC<{
  x: number;
  y: number;
  text: string;
  size?: number;
  color?: string;
  filled?: boolean;
  opacity?: number;
  scale?: number;
}> = ({
  x,
  y,
  text,
  size = 28,
  color = C.white,
  filled = false,
  opacity = 1,
  scale = 1,
}) => {
  const w = text.length * size * 0.74 + size * 1.6;
  const h = size * 1.75;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={filled ? color : "none"}
        stroke={color}
        strokeWidth={3}
      />
      <text
        x={0}
        y={size * 0.36}
        textAnchor="middle"
        fontFamily={SANS}
        fontWeight={800}
        fontSize={size}
        letterSpacing={size * 0.14}
        fill={filled ? C.bg : color}
      >
        {text}
      </text>
    </g>
  );
};

// ---- Draw-on path --------------------------------------------------------
export const DrawPath: React.FC<{
  d: string;
  progress: number;
  color?: string;
  width?: number;
  opacity?: number;
  fill?: string;
}> = ({ d, progress, color = C.white, width = 4, opacity = 1, fill = "none" }) => (
  <path
    d={d}
    pathLength={1}
    strokeDasharray={1}
    strokeDashoffset={1 - progress}
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    fill={fill}
    opacity={opacity}
  />
);

// ---- Segmented bar -------------------------------------------------------
export const SegmentBar: React.FC<{
  x: number; // centre
  y: number;
  cells: number;
  fillTimes: number[]; // frame each cell fills
  frame: number;
  cellW?: number;
  cellH?: number;
  gap?: number;
  opacity?: number;
  color?: string;
}> = ({
  x,
  y,
  cells,
  fillTimes,
  frame,
  cellW = 26,
  cellH = 30,
  gap = 7,
  opacity = 1,
  color = C.white,
}) => {
  const total = cells * cellW + (cells - 1) * gap;
  return (
    <g opacity={opacity}>
      {Array.from({ length: cells }).map((_, i) => {
        const t = ramp(frame, fillTimes[i], fillTimes[i] + 4);
        const cx = x - total / 2 + i * (cellW + gap);
        return (
          <g key={i}>
            <rect
              x={cx}
              y={y - cellH / 2}
              width={cellW}
              height={cellH}
              rx={4}
              fill="none"
              stroke={C.dim}
              strokeWidth={2.5}
            />
            <rect
              x={cx}
              y={y - cellH / 2}
              width={cellW}
              height={cellH}
              rx={4}
              fill={color}
              opacity={t}
              transform={`translate(${cx + cellW / 2} ${y}) scale(${0.6 + 0.4 * t}) translate(${-(cx + cellW / 2)} ${-y})`}
            />
          </g>
        );
      })}
    </g>
  );
};
