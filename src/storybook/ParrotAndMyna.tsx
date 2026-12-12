import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { MynaState, ParrotState } from '../types';

const BabyChick: React.FC<{ x: number; y: number; color?: string; delay?: number }> = ({
  x,
  y,
  color = '#86EFAC',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.28 + delay) * 3;
  const openBeak = Math.sin(frame * 0.35 + delay) > 0.25;
  return (
    <g transform={`translate(${x}, ${y + bob})`}>
      <circle cx={0} cy={0} r={16} fill={color} stroke="#0F172A" strokeWidth={3} />
      <circle cx={-5} cy={-4} r={3} fill="#0F172A" />
      <circle cx={5} cy={-4} r={3} fill="#0F172A" />
      {openBeak ? (
        <polygon points="-4,1 4,1 0,9" fill="#EA580C" stroke="#0F172A" strokeWidth={1.5} />
      ) : (
        <polygon points="-3,2 3,2 0,6" fill="#F59E0B" />
      )}
    </g>
  );
};

export const NestBasket: React.FC<{ x: number; y: number; chicksCount: number }> = ({
  x,
  y,
  chicksCount,
}) => {
  const chickOffsets = [-32, -11, 11, 32];
  const chickColors = ['#86EFAC', '#FDE047', '#4ADE80', '#FDBA74'];

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Baby chicks inside nest */}
      {chickOffsets.slice(0, chicksCount).map((cx, i) => (
        <BabyChick key={i} x={cx} y={-14} color={chickColors[i]} delay={i * 1.1} />
      ))}

      {/* Woven Twig Nest Bowl */}
      <path
        d="M -62 -6 C -64 34, 64 34, 62 -6 C 42 4, -42 4, -62 -6 Z"
        fill="#92400E"
        stroke="#0F172A"
        strokeWidth={4}
      />
      <ellipse cx={0} cy={-6} rx={62} ry={13} fill="#78350F" stroke="#0F172A" strokeWidth={3.5} />
      {/* Twig texture lines */}
      <path d="M -48 6 Q 0 18 48 6" fill="none" stroke="#B45309" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M -36 16 Q 0 26 36 16" fill="none" stroke="#451A03" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

export const HomeTree: React.FC<{
  storm?: boolean;
  showNest?: boolean;
  chicksInNest?: number;
  safeChicks?: number;
  branchBreaking?: boolean;
  branchBroken?: boolean;
  showRipples?: boolean;
}> = ({
  storm = false,
  showNest = true,
  chicksInNest = 4,
  safeChicks = 0,
  branchBreaking = false,
  branchBroken = false,
  showRipples = false,
}) => {
  const frame = useCurrentFrame();
  const branchShake = storm ? Math.sin(frame * 0.45) * 3.5 : Math.sin(frame * 0.05) * 0.8;
  const snapAngle = branchBreaking
    ? interpolate(Math.min(frame, 36), [0, 36], [4, 42])
    : branchBroken
      ? 48
      : branchShake;

  return (
    <g>
      {/* Consistent Great Tree on the Left */}
      <g transform="translate(150, 820)">
        {/* Massive Trunk */}
        <path
          d="M -110 540 C -95 300, -90 60, -85 -340 L 15 -340 C 10 60, 20 300, 48 540 Z"
          fill="#5C2D0C"
          stroke="#0F172A"
          strokeWidth={5}
        />
        <path d="M -40 -140 Q -25 120 -42 360" fill="none" stroke="#0F172A" strokeWidth={3.5} opacity={0.45} />
        <path d="M -12 -220 Q 2 40 -10 260" fill="none" stroke="#0F172A" strokeWidth={3} opacity={0.4} />

        {/* Upper Second Branch (Holds Nest & Chicks consistently at y ~ -220 relative -> 600 abs) */}
        <g transform={`translate(-10, -210) rotate(${branchShake * 0.7})`}>
          <path
            d="M 0 0 C 150 -35, 320 -25, 520 12 C 524 34, 508 46, 482 40 C 310 14, 150 18, 0 46 Z"
            fill="#6D3710"
            stroke="#0F172A"
            strokeWidth={5}
          />
          <circle cx={430} cy={-44} r={54} fill="#15803D" stroke="#0F172A" strokeWidth={4} />
          <circle cx={495} cy={-16} r={42} fill="#22C55E" stroke="#0F172A" strokeWidth={4} />
          <circle cx={360} cy={-56} r={40} fill="#166534" stroke="#0F172A" strokeWidth={4} />

          {showNest && <NestBasket x={365} y={-8} chicksCount={chicksInNest} />}
        </g>

        {/* Main Lower Branch (Parrot & Myna perch at y ~ 0 relative -> 820 abs) */}
        <g transform={`translate(-8, 10) rotate(${snapAngle})`}>
          <path
            d="M 0 0 C 130 -24, 270 -16, 420 16 C 425 40, 405 52, 376 44 C 250 22, 125 22, 0 48 Z"
            fill="#6D3710"
            stroke="#0F172A"
            strokeWidth={5}
          />
          {(branchBreaking || branchBroken) && (
            <path d="M 18 -4 L 32 18 L 12 36" fill="none" stroke="#FDE047" strokeWidth={5} strokeLinecap="round" />
          )}
          <circle cx={355} cy={-24} r={38} fill="#15803D" stroke="#0F172A" strokeWidth={4} />
          <circle cx={402} cy={4} r={28} fill="#22C55E" stroke="#0F172A" strokeWidth={4} />
        </g>

        {/* High Canopy */}
        <circle cx={40} cy={-360} r={115} fill="#15803D" stroke="#0F172A" strokeWidth={5} />
        <circle cx={-60} cy={-310} r={85} fill="#14532D" stroke="#0F172A" strokeWidth={5} />
        <circle cx={155} cy={-320} r={80} fill="#22C55E" stroke="#0F172A" strokeWidth={5} />
      </g>

      {/* Safe Sunlit Sanctuary Branch on Right for Morning Scenes (s12-s13) */}
      {safeChicks > 0 && (
        <g transform="translate(740, 740)">
          <path
            d="M 360 -20 C 200 -24, 90 -10, -40 16 C -42 36, -26 46, 0 40 C 110 18, 220 16, 360 28 Z"
            fill="#6D3710"
            stroke="#0F172A"
            strokeWidth={5}
          />
          <circle cx={-10} cy={-26} r={34} fill="#22C55E" stroke="#0F172A" strokeWidth={4} />
          <NestBasket x={105} y={-12} chicksCount={safeChicks} />
        </g>
      )}

      {/* River Ripples where Parrot fell */}
      {showRipples && (
        <g transform="translate(460, 1445)">
          {[0, 1, 2].map((i) => {
            const prog = ((frame * 0.03 + i * 0.33) % 1);
            const rx = interpolate(prog, [0, 1], [18, 125]);
            const ry = interpolate(prog, [0, 1], [6, 32]);
            const alpha = interpolate(prog, [0, 1], [0.85, 0]);
            return (
              <ellipse
                key={i}
                cx={0}
                cy={0}
                rx={rx}
                ry={ry}
                fill="none"
                stroke="#E0F2FE"
                strokeWidth={4}
                opacity={alpha}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

export const ParrotPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  clippedWings?: boolean;
  state: ParrotState;
}> = ({ x, y, scale = 1.05, flip = false, clippedWings = false, state }) => {
  const frame = useCurrentFrame();
  const breath = state === 'falling' ? 0 : Math.sin(frame * 0.12) * 3;
  const rot = state === 'falling' ? Math.sin(frame * 0.3) * 28 - 30 : 0;
  const mouthOpen = state === 'shouting' || state === 'devoted' ? Math.abs(Math.sin(frame * 0.35)) * 7 : 0;
  const blink = frame % 110 > 104 && state !== 'shocked' && state !== 'falling';
  const featherDrop = state === 'clipping' ? (frame * 3.5) % 160 : 0;

  return (
    <g transform={`translate(${x}, ${y + breath}) rotate(${rot}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* Long Emerald Parrot Tail */}
      <polygon points="-14,44 -54,132 -28,136 -2,52" fill="#15803D" stroke="#0F172A" strokeWidth={4} />
      <polygon points="-4,48 -28,122 -12,126 8,52" fill="#22C55E" stroke="#0F172A" strokeWidth={3.5} />

      {/* Feet gripping branch */}
      {state !== 'falling' && (
        <>
          <path d="M -12 50 L -14 68 M -20 68 L -6 68" stroke="#F59E0B" strokeWidth={6} strokeLinecap="round" />
          <path d="M 14 50 L 12 68 M 6 68 L 20 68" stroke="#F59E0B" strokeWidth={6} strokeLinecap="round" />
        </>
      )}

      {/* Green Parrot Body */}
      <ellipse cx={0} cy={12} rx={36} ry={44} fill="#22C55E" stroke="#0F172A" strokeWidth={4.5} />
      <ellipse cx={12} cy={16} rx={20} ry={30} fill="#4ADE80" opacity={0.65} />

      {/* Wing: Full vs Consistently Clipped */}
      {clippedWings ? (
        <g>
          <path
            d="M -24 -6 C -42 6, -38 26, -12 24 C -4 14, -8 -2, -24 -6 Z"
            fill="#15803D"
            stroke="#0F172A"
            strokeWidth={4}
          />
          {/* Short zig-zag cut edge */}
          <path d="M -34 18 L -26 24 L -18 19 L -12 24" fill="none" stroke="#86EFAC" strokeWidth={3} />
        </g>
      ) : (
        <ellipse cx={-18} cy={14} rx={22} ry={38} transform="rotate(14, -18, 14)" fill="#15803D" stroke="#0F172A" strokeWidth={4} />
      )}

      {/* Falling feathers during clipping scene */}
      {state === 'clipping' && (
        <g opacity={0.85}>
          <ellipse cx={-35} cy={35 + featherDrop} rx={12} ry={5} transform={`rotate(25, -35, ${35 + featherDrop})`} fill="#22C55E" stroke="#0F172A" strokeWidth={2} />
          <ellipse cx={-55} cy={15 + featherDrop * 0.8} rx={10} ry={4} transform={`rotate(-18, -55, ${15 + featherDrop * 0.8})`} fill="#4ADE80" stroke="#0F172A" strokeWidth={2} />
        </g>
      )}

      {/* Signature Red Collar Ring */}
      <path d="M -24 -22 Q 0 -12 26 -24" fill="none" stroke="#DC2626" strokeWidth={8} strokeLinecap="round" />

      {/* Head */}
      <g transform="translate(8, -42)">
        <circle cx={0} cy={0} r={30} fill="#22C55E" stroke="#0F172A" strokeWidth={4.5} />

        {/* Curved Coral-Red Parrot Beak */}
        <path
          d={`M 24 -10 C 48 -12, 54 6, 44 18 C 36 10, 30 6, 22 4 Z`}
          fill="#EF4444"
          stroke="#0F172A"
          strokeWidth={4}
        />
        <path
          d={`M 22 4 Q 32 ${14 + mouthOpen} 38 ${8 + mouthOpen} Q 30 4 22 4 Z`}
          fill="#991B1B"
          stroke="#0F172A"
          strokeWidth={3}
        />

        {/* Expressive Eye */}
        <circle cx={10} cy={-8} r={state === 'shocked' || state === 'falling' ? 11 : 9} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} />
        {blink ? (
          <line x1={4} y1={-8} x2={16} y2={-8} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <>
            <circle cx={12} cy={-8} r={state === 'shocked' || state === 'falling' ? 3.5 : 4.8} fill="#0F172A" />
            <circle cx={13} cy={-10} r={1.6} fill="#FFFFFF" />
          </>
        )}

        {/* Emotional Eyebrows */}
        {(state === 'shocked' || state === 'shouting' || state === 'falling') && (
          <path d="M 1 -18 Q 10 -24 19 -17" fill="none" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        )}
        {state === 'devoted' && (
          <path d="M 1 -18 Q 10 -22 19 -18" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Tear drop in emotional / shouting moments */}
        {(state === 'shouting' || state === 'shocked') && (
          <path d="M 8 4 Q 4 12 8 15 Q 12 12 8 4 Z" fill="#38BDF8" />
        )}
      </g>
    </g>
  );
};

export const MynaPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: MynaState;
}> = ({ x, y, scale = 1.0, flip = false, state }) => {
  const frame = useCurrentFrame();
  const isFlying = state === 'flying' || state === 'carrying';
  const bob = isFlying ? Math.sin(frame * 0.34) * 14 : Math.sin(frame * 0.12 + 1) * 3;
  const wingFlap = isFlying ? Math.sin(frame * 0.5) * 34 : state === 'motherly' ? -18 : 0;
  const mouthOpen = state === 'worried' ? Math.abs(Math.sin(frame * 0.3)) * 6 : 0;
  const blink = frame % 98 > 92;

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* Tail */}
      <polygon points="-20,32 -64,74 -44,86 -6,42" fill="#1C1917" stroke="#0F172A" strokeWidth={4} />
      <polygon points="-58,70 -64,74 -44,86 -40,78" fill="#F8FAFC" />

      {!isFlying && (
        <>
          <path d="M -10 46 L -12 66 M -18 66 L -4 66" stroke="#FACC15" strokeWidth={5.5} strokeLinecap="round" />
          <path d="M 12 46 L 10 66 M 4 66 L 18 66" stroke="#FACC15" strokeWidth={5.5} strokeLinecap="round" />
        </>
      )}

      {/* Rich Chocolate-Brown Body */}
      <ellipse cx={0} cy={12} rx={34} ry={40} fill="#78350F" stroke="#0F172A" strokeWidth={4.5} />
      <ellipse cx={10} cy={18} rx={18} ry={25} fill="#92400E" />

      {/* Wing with Signature White Myna Patch */}
      <g transform={`rotate(${wingFlap}, -10, -4)`}>
        <ellipse cx={-16} cy={14} rx={22} ry={34} transform="rotate(14, -16, 14)" fill="#451A03" stroke="#0F172A" strokeWidth={4} />
        <ellipse cx={-18} cy={22} rx={10} ry={14} transform="rotate(14, -18, 22)" fill="#F8FAFC" />
      </g>

      {/* Dark Charcoal Head */}
      <g transform="translate(8, -38)">
        <circle cx={0} cy={0} r={27} fill="#1C1917" stroke="#0F172A" strokeWidth={4.5} />

        {/* Bright Yellow Beak */}
        <polygon points={`22,-7 52,0 22,4`} fill="#FACC15" stroke="#0F172A" strokeWidth={3.5} />
        <polygon points={`22,4 46,${6 + mouthOpen} 22,${10 + mouthOpen}`} fill="#EAB308" stroke="#0F172A" strokeWidth={3} />

        {/* Signature Yellow Eye Patch */}
        <ellipse cx={11} cy={-6} rx={12} ry={9} fill="#FACC15" />

        {/* Eye */}
        <circle cx={10} cy={-6} r={6.5} fill="#FFFFFF" />
        {blink ? (
          <line x1={5} y1={-6} x2={15} y2={-6} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <>
            <circle cx={11} cy={-6} r={3.6} fill="#0F172A" />
            <circle cx={12} cy={-7.5} r={1.4} fill="#FFFFFF" />
          </>
        )}

        {/* Worried / Determined / Motherly Eyebrows */}
        {state === 'worried' && (
          <line x1={2} y1={-15} x2={18} y2={-19} stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        )}
        {state === 'solemn' && (
          <path d="M 3 -15 Q 10 -18 18 -14" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}
      </g>

      {/* Carrying Woven Nest with 4 Chicks Safely in Flight */}
      {state === 'carrying' && (
        <g transform="translate(18, 76) scale(0.75)">
          <line x1={-18} y1={-28} x2={-35} y2={-4} stroke="#92400E" strokeWidth={4} />
          <line x1={18} y1={-28} x2={35} y2={-4} stroke="#92400E" strokeWidth={4} />
          <NestBasket x={0} y={0} chicksCount={4} />
        </g>
      )}
    </g>
  );
};
