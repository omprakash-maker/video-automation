import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { RiverHunterState, RiverTurtleState, ScorpionState } from '../types';

export const RiverRock: React.FC<{ x?: number; y?: number }> = ({ x = 785, y = 1435 }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={38} rx={115} ry={22} fill="rgba(12, 74, 110, 0.45)" />
      <path
        d="M -105 32 C -112 -18, -55 -48, 8 -42 C 72 -38, 110 -8, 102 32 Z"
        fill="#64748B"
        stroke="#0F172A"
        strokeWidth={5}
      />
      <path d="M -68 12 Q -25 -22 36 -18" fill="none" stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" opacity={0.65} />
      <path d="M -85 24 Q -55 10 -30 22" fill="none" stroke="#15803D" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

export const RiverTurtlePuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: RiverTurtleState;
}> = ({ x, y, scale = 1.25, flip = false, state }) => {
  const frame = useCurrentFrame();
  const isStill = state === 'motionless' || state === 'peeking';
  const bob = isStill ? 0 : Math.sin(frame * 0.14) * 5;
  const flipperMove = isStill ? 0 : Math.sin(frame * 0.28) * 14;
  const mouthOpen = state === 'wise-talking' ? Math.abs(Math.sin(frame * 0.32)) * 6 : 0;
  const blink = !isStill && state !== 'shocked' && frame % 115 > 109;

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* Waterline Ripples around Turtle */}
      {!isStill && (
        <ellipse
          cx={0}
          cy={36}
          rx={118 + Math.sin(frame * 0.16) * 8}
          ry={22}
          fill="none"
          stroke="#BAE6FD"
          strokeWidth={4}
          opacity={0.7}
        />
      )}
      {isStill && (
        <ellipse
          cx={0}
          cy={36}
          rx={106}
          ry={18}
          fill="none"
          stroke="#7DD3FC"
          strokeWidth={2.5}
          opacity={0.35}
        />
      )}

      {/* Swimming Flippers */}
      <g transform={`rotate(${flipperMove}, -48, 22)`}>
        <ellipse cx={-56} cy={34} rx={26} ry={13} fill="#22C55E" stroke="#0F172A" strokeWidth={4} />
      </g>
      <g transform={`rotate(${-flipperMove}, 48, 22)`}>
        <ellipse cx={56} cy={34} rx={28} ry={14} fill="#4ADE80" stroke="#0F172A" strokeWidth={4} />
      </g>

      {/* Tail */}
      <polygon points="-84,18 -110,24 -84,32" fill="#22C55E" stroke="#0F172A" strokeWidth={3.5} />

      {/* Consistent Detailed Green Shell */}
      <path
        d="M -92 26 C -92 -64, 92 -64, 92 26 Z"
        fill="#15803D"
        stroke="#0F172A"
        strokeWidth={5}
      />
      {/* Shell Rim */}
      <path d="M -96 26 Q 0 38 96 26" fill="none" stroke="#86EFAC" strokeWidth={7} strokeLinecap="round" />
      {/* Consistent Hexagon Shell Pattern */}
      <path d="M -52 24 L -32 -24 L 32 -24 L 52 24" fill="none" stroke="#86EFAC" strokeWidth={4} />
      <line x1={0} y1={-40} x2={0} y2={28} stroke="#86EFAC" strokeWidth={4} />
      <line x1={-32} y1={-24} x2={-64} y2={-6} stroke="#86EFAC" strokeWidth={3.5} />
      <line x1={32} y1={-24} x2={64} y2={-6} stroke="#86EFAC" strokeWidth={3.5} />

      {/* Expressive Turtle Head (Facing Right) */}
      <g transform={`translate(102, ${isStill ? 6 : -4})`}>
        <path d="M -22 14 Q -4 14 4 8" fill="none" stroke="#4ADE80" strokeWidth={24} strokeLinecap="round" />
        <circle cx={10} cy={-4} r={34} fill="#4ADE80" stroke="#0F172A" strokeWidth={5} />

        {/* Eyes */}
        {state === 'motionless' || blink ? (
          <path d="M 8 -10 Q 18 -4 28 -10" fill="none" stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
        ) : state === 'peeking' ? (
          <>
            <ellipse cx={18} cy={-10} rx={8} ry={4.5} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} />
            <circle cx={20} cy={-10} r={3} fill="#0F172A" />
          </>
        ) : (
          <>
            <circle cx={18} cy={-12} r={state === 'shocked' ? 11 : 9} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} />
            <circle cx={20} cy={-12} r={state === 'shocked' ? 3.5 : 5} fill="#0F172A" />
            <circle cx={21} cy={-14} r={1.8} fill="#FFFFFF" />
          </>
        )}

        {/* Eyebrow Expression */}
        {state === 'shocked' && (
          <path d="M 8 -26 Q 18 -32 28 -24" fill="none" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        )}
        {state === 'wise-talking' && (
          <path d="M 10 -24 Q 18 -29 27 -24" fill="none" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        )}

        {/* Mouth */}
        {state === 'shocked' ? (
          <circle cx={24} cy={12} r={6} fill="#991B1B" stroke="#0F172A" strokeWidth={2.5} />
        ) : state === 'motionless' ? (
          <line x1={12} y1={12} x2={30} y2={12} stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <path
            d={`M 10 10 Q 22 ${18 + mouthOpen} 34 10`}
            fill="none"
            stroke="#0F172A"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
};

export const ScorpionPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: ScorpionState;
  stingFlash?: boolean;
}> = ({ x, y, scale = 0.9, flip = false, state, stingFlash = false }) => {
  const frame = useCurrentFrame();
  const scuttle = state === 'panicked' ? Math.abs(Math.sin(frame * 0.45)) * -8 : Math.sin(frame * 0.12) * 2;
  const tailAngle =
    state === 'stinging'
      ? interpolate(Math.sin(frame * 0.35), [-1, 1], [-18, 28])
      : state === 'regretful' || state === 'humble'
        ? -22
        : Math.sin(frame * 0.12) * 6;
  const clawSnap = state === 'panicked' || state === 'stinging' ? Math.sin(frame * 0.4) * 10 : 0;
  const blink = frame % 102 > 96 && state !== 'shocked' && state !== 'panicked';

  return (
    <g transform={`translate(${x}, ${y + scuttle}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* Curved Segmented Stinger Tail */}
      <g transform={`translate(-22, -6) rotate(${tailAngle})`}>
        <path
          d="M 0 0 C -34 -18, -42 -68, -10 -84 C 12 -94, 30 -76, 18 -60"
          fill="none"
          stroke="#1E1B4B"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <path
          d="M 0 0 C -34 -18, -42 -68, -10 -84 C 12 -94, 30 -76, 18 -60"
          fill="none"
          stroke="#4338CA"
          strokeWidth={6}
          strokeLinecap="round"
        />
        {/* Sharp Venom Stinger Tip */}
        <polygon points="16,-66 32,-52 12,-52" fill="#EF4444" stroke="#0F172A" strokeWidth={3} />
        {stingFlash && (
          <circle cx={28} cy={-50} r={22 + Math.sin(frame * 0.6) * 6} fill="rgba(239, 68, 68, 0.55)" />
        )}
      </g>

      {/* Scorpion Legs */}
      {[-14, 0, 14].map((lx, i) => (
        <g key={i}>
          <path d={`M ${lx} 10 L ${lx - 10} 26 L ${lx - 4} 32`} fill="none" stroke="#1E1B4B" strokeWidth={6} strokeLinecap="round" />
          <path d={`M ${lx + 6} 10 L ${lx + 18} 26 L ${lx + 22} 32`} fill="none" stroke="#312E81" strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}

      {/* Segmented Dark Body */}
      <ellipse cx={0} cy={4} rx={36} ry={20} fill="#1E1B4B" stroke="#0F172A" strokeWidth={4.5} />
      <ellipse cx={-6} cy={0} rx={20} ry={10} fill="#312E81" />

      {/* Front Pincer Claws */}
      <g transform={`translate(30, 4) rotate(${clawSnap})`}>
        <path d="M 0 0 L 24 -8 C 36 -18, 42 -4, 32 0 C 42 4, 36 16, 24 8 Z" fill="#312E81" stroke="#0F172A" strokeWidth={3.5} />
      </g>

      {/* Expressive Face */}
      <g transform="translate(22, -12)">
        <circle cx={0} cy={0} r={9} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} />
        {blink ? (
          <line x1={-4} y1={0} x2={4} y2={0} stroke="#0F172A" strokeWidth={3} />
        ) : (
          <circle cx={2} cy={0} r={state === 'shocked' || state === 'panicked' ? 3 : 4.5} fill="#0F172A" />
        )}
        {(state === 'regretful' || state === 'panicked') && (
          <path d="M -8 -11 Q 0 -17 8 -10" fill="none" stroke="#EF4444" strokeWidth={3.5} strokeLinecap="round" />
        )}
        {state === 'regretful' && (
          <path d="M 2 10 Q -2 17 2 20 Q 6 17 2 10 Z" fill="#38BDF8" />
        )}
      </g>
    </g>
  );
};

export const RiverHunterPuppet: React.FC<{
  x: number;
  y: number;
  state: RiverHunterState;
}> = ({ x, y, state }) => {
  const frame = useCurrentFrame();
  const breath = Math.sin(frame * 0.12) * 3;
  const walkBob = state === 'leaving' ? Math.abs(Math.sin(frame * 0.35)) * -10 : 0;
  const isAiming = state === 'aiming';

  return (
    <g transform={`translate(${x}, ${y + breath + walkBob})`}>
      <ellipse cx={0} cy={135} rx={72} ry={16} fill="rgba(0,0,0,0.38)" />

      {/* Danger Glow when aiming at the river */}
      {isAiming && (
        <circle cx={-30} cy={10} r={120} fill="rgba(220, 38, 38, 0.18)" />
      )}

      {/* Legs */}
      <rect x={-26} y={62} width={20} height={68} rx={9} fill="#1E293B" stroke="#0F172A" strokeWidth={4} />
      <rect x={10} y={62} width={20} height={68} rx={9} fill="#0F172A" stroke="#0F172A" strokeWidth={4} />

      {/* Hunter Cloak & Tunic */}
      <path
        d="M -46 -22 C -54 24, -48 76, 0 80 C 48 76, 54 24, 46 -22 Z"
        fill="#3F6212"
        stroke="#0F172A"
        strokeWidth={5}
      />

      {/* Spear / Weapon */}
      <g transform={`rotate(${isAiming ? -28 : 42}, -10, 15)`}>
        <rect x={-110} y={8} width={190} height={11} rx={5} fill="#78350F" stroke="#0F172A" strokeWidth={3.5} />
        <polygon points="-110,4 -148,13 -110,22" fill="#CBD5E1" stroke="#0F172A" strokeWidth={3.5} />
      </g>

      {/* Head & Shadowed Hat */}
      <g transform="translate(-4, -52)">
        <circle cx={0} cy={0} r={34} fill="#D97706" stroke="#0F172A" strokeWidth={5} />
        <path d="M -52 -12 Q 0 -30 52 -12 L 32 -18 L 22 -48 L -28 -48 L -38 -18 Z" fill="#451A03" stroke="#0F172A" strokeWidth={4.5} />
        {isAiming && (
          <>
            <line x1={-22} y1={-2} x2={-8} y2={2} stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
            <circle cx={-15} cy={4} r={3.5} fill="#EF4444" />
          </>
        )}
      </g>
    </g>
  );
};
