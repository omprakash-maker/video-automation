import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CrowState } from '../types';

export const ClayPot: React.FC<{
  x: number;
  y: number;
  waterLevel: number;
  pebbles?: number;
  showStick?: boolean;
  stickProgress?: number;
  birdInside?: boolean;
}> = ({
  x,
  y,
  waterLevel,
  pebbles = 0,
  showStick = false,
  stickProgress = 0,
  birdInside = false,
}) => {
  const frame = useCurrentFrame();
  const waterY = interpolate(waterLevel, [0, 1], [62, -68]);
  const wave = Math.sin(frame * 0.14) * 3;
  const stickLift = interpolate(stickProgress, [0, 1], [30, -95]);
  const birdBob = Math.sin(frame * 0.25) * 4;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={104} rx={95} ry={20} fill="rgba(0,0,0,0.3)" />

      <defs>
        <clipPath id="pot-belly-clip">
          <path d="M -68 -65 C -115 -10, -105 90, 0 96 C 105 90, 115 -10, 68 -65 Z" />
        </clipPath>
      </defs>

      {/* Outer Clay Pot */}
      <path
        d="M -68 -65 C -122 -5, -110 96, 0 100 C 110 96, 122 -5, 68 -65 Z"
        fill="#B45309"
        stroke="#0F172A"
        strokeWidth={5}
      />

      {/* Cutaway Interior Window to see Water & Bird clearly */}
      <g clipPath="url(#pot-belly-clip)">
        <rect x={-120} y={-80} width={240} height={190} fill="#451A03" opacity={0.55} />

        {/* Water Level */}
        <path
          d={`M -120 ${waterY + wave} Q -40 ${waterY - 6} 0 ${waterY + wave} T 120 ${waterY - wave} L 120 120 L -120 120 Z`}
          fill="#38BDF8"
          opacity={0.85}
        />

        {/* Pebbles at bottom */}
        {Array.from({ length: Math.min(pebbles, 12) }).map((_, i) => {
          const px = -52 + (i % 5) * 26;
          const py = 78 - Math.floor(i / 5) * 18;
          return (
            <ellipse
              key={i}
              cx={px}
              cy={py}
              rx={13}
              ry={9}
              fill={i % 2 === 0 ? '#94A3B8' : '#64748B'}
              stroke="#0F172A"
              strokeWidth={2.5}
            />
          );
        })}

        {/* Trapped little bird peeking from water */}
        {birdInside && (
          <g transform={`translate(0, ${waterY - 12 + birdBob})`}>
            <circle cx={0} cy={0} r={22} fill="#FACC15" stroke="#0F172A" strokeWidth={3.5} />
            <circle cx={-8} cy={-4} r={4} fill="#0F172A" />
            <circle cx={8} cy={-4} r={4} fill="#0F172A" />
            <polygon points="-4,2 4,2 0,10" fill="#EA580C" />
            <path d="M -22 -4 Q -36 -18 -26 -24" fill="none" stroke="#FACC15" strokeWidth={5} strokeLinecap="round" />
            <path d="M 22 -4 Q 36 -18 26 -24" fill="none" stroke="#FACC15" strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
      </g>

      {/* Long Wooden Stick being dipped/lifted */}
      {showStick && (
        <g transform={`translate(-14, ${stickLift}) rotate(-14)`}>
          <rect x={-7} y={-150} width={14} height={240} rx={6} fill="#78350F" stroke="#0F172A" strokeWidth={3.5} />
          {birdInside && stickProgress > 0.35 && (
            <g transform="translate(8, 65)">
              <circle cx={0} cy={0} r={20} fill="#FACC15" stroke="#0F172A" strokeWidth={3.5} />
              <circle cx={6} cy={-4} r={3.5} fill="#0F172A" />
              <polygon points="16,-2 26,2 16,6" fill="#EA580C" />
            </g>
          )}
        </g>
      )}

      {/* Pot Neck & Rim */}
      <rect x={-74} y={-88} width={148} height={28} rx={14} fill="#D97706" stroke="#0F172A" strokeWidth={5} />
      <ellipse cx={0} cy={-86} rx={62} ry={10} fill="#451A03" />
    </g>
  );
};

export const RescuedBird: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const hover = Math.sin(frame * 0.22) * 8;
  const flap = Math.sin(frame * 0.5) * 14;
  return (
    <g transform={`translate(${x}, ${y + hover})`}>
      <ellipse cx={0} cy={48} rx={26} ry={7} fill="rgba(0,0,0,0.22)" />
      <circle cx={0} cy={0} r={28} fill="#FACC15" stroke="#0F172A" strokeWidth={4} />
      <path d={`M -10 -4 Q -32 ${-22 + flap} -38 ${-2 + flap}`} fill="#FDE047" stroke="#0F172A" strokeWidth={3.5} />
      <circle cx={10} cy={-6} r={5} fill="#0F172A" />
      <circle cx={11} cy={-8} r={1.8} fill="#FFFFFF" />
      <polygon points="24,-4 36,0 24,5" fill="#EA580C" stroke="#0F172A" strokeWidth={2.5} />
    </g>
  );
};

export const CrowPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  state: CrowState;
}> = ({ x, y, scale = 1.15, state }) => {
  const frame = useCurrentFrame();
  const isFlying = state === 'flying' || (state === 'stick' && y < 1050);
  const flyBob = isFlying ? Math.sin(frame * 0.35) * 18 : Math.sin(frame * 0.1) * 3;
  const wingFlap = isFlying ? Math.sin(frame * 0.5) * 32 : 0;
  const headTilt =
    state === 'peering'
      ? 24 + Math.sin(frame * 0.15) * 5
      : state === 'pebble'
        ? Math.sin(frame * 0.3) * 18
        : state === 'thirsty'
          ? 12
          : 0;
  const blink = frame % 105 > 99;

  return (
    <g transform={`translate(${x}, ${y + flyBob}) scale(${scale})`}>
      {!isFlying && <ellipse cx={0} cy={112} rx={64} ry={15} fill="rgba(0,0,0,0.28)" />}

      {/* Legs (when standing) */}
      {!isFlying && (
        <>
          <line x1={-16} y1={55} x2={-22} y2={104} stroke="#F59E0B" strokeWidth={7} strokeLinecap="round" />
          <line x1={16} y1={55} x2={22} y2={104} stroke="#F59E0B" strokeWidth={7} strokeLinecap="round" />
        </>
      )}

      {/* Tail feathers */}
      <polygon points="-40,38 -92,64 -76,82 -26,55" fill="#0F172A" stroke="#020617" strokeWidth={4} />

      {/* Body */}
      <ellipse cx={0} cy={22} rx={52} ry={44} fill="#1E293B" stroke="#020617" strokeWidth={5} />

      {/* Wing */}
      <g transform={`rotate(${wingFlap}, -10, 10)`}>
        <ellipse cx={-12} cy={24} rx={42} ry={22} fill="#334155" stroke="#020617" strokeWidth={4} />
      </g>

      {/* Head & Beak */}
      <g transform={`translate(34, -30) rotate(${headTilt})`}>
        <circle cx={0} cy={0} r={34} fill="#1E293B" stroke="#020617" strokeWidth={5} />

        {/* Beak */}
        <polygon points="28,-10 68,2 28,12" fill="#F59E0B" stroke="#0F172A" strokeWidth={4} />

        {/* Pebble in beak */}
        {state === 'pebble' && (
          <circle cx={64} cy={6} r={9} fill="#94A3B8" stroke="#0F172A" strokeWidth={3} />
        )}

        {/* Stick in beak */}
        {state === 'stick' && (
          <rect x={44} y={2} width={110} height={11} rx={5} fill="#78350F" stroke="#0F172A" strokeWidth={3} />
        )}

        {/* Eye */}
        <circle cx={10} cy={-8} r={10} fill="#FFFFFF" />
        {blink ? (
          <line x1={4} y1={-8} x2={16} y2={-8} stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <circle cx={12} cy={-8} r={5} fill="#0F172A" />
        )}

        {/* Sweat drop when thirsty */}
        {state === 'thirsty' && (
          <path d="M -14 -24 Q -20 -12 -14 -8 Q -8 -12 -14 -24 Z" fill="#38BDF8" />
        )}
      </g>
    </g>
  );
};
