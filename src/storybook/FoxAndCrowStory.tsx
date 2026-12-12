import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CrowState, FoxState } from '../types';

export const TreeBranch: React.FC<{ x?: number; y?: number }> = ({ x = 220, y = 780 }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Main gnarled tree trunk on right/left */}
      <path
        d="M -180 620 C -170 340, -160 80, -150 -260 L -75 -260 C -85 90, -90 340, -70 620 Z"
        fill="#5C2D0C"
        stroke="#0F172A"
        strokeWidth={5}
      />
      {/* Bark grooves */}
      <path d="M -125 -80 Q -110 120 -125 320" fill="none" stroke="#0F172A" strokeWidth={3} opacity={0.45} />
      {/* Sturdy horizontal branch */}
      <path
        d="M -110 -15 C 30 -35, 190 -25, 360 15 C 365 42, 345 55, 310 46 C 170 25, 30 25, -105 55 Z"
        fill="#6D3710"
        stroke="#0F172A"
        strokeWidth={5}
      />
      {/* Branch leaf clusters */}
      <circle cx={290} cy={-30} r={44} fill="#15803D" stroke="#0F172A" strokeWidth={4} />
      <circle cx={340} cy={-5} r={34} fill="#22C55E" stroke="#0F172A" strokeWidth={4} />
      <circle cx={240} cy={-48} r={32} fill="#166534" stroke="#0F172A" strokeWidth={4} />
    </g>
  );
};

export const RotiProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => {
  const frame = useCurrentFrame();
  const hover = Math.sin(frame * 0.14) * 3;
  return (
    <g transform={`translate(${x}, ${y + hover}) scale(${scale})`}>
      <ellipse cx={0} cy={0} rx={36} ry={22} fill="#FCD34D" stroke="#0F172A" strokeWidth={4} />
      <ellipse cx={-10} cy={-4} rx={8} ry={5} fill="#B45309" opacity={0.65} />
      <ellipse cx={14} cy={6} rx={7} ry={4} fill="#92400E" opacity={0.6} />
      <ellipse cx={4} cy={-10} rx={5} ry={3} fill="#B45309" opacity={0.55} />
    </g>
  );
};

export const BerryBush: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const rustle = Math.sin(frame * 0.12) * 2;
  return (
    <g transform={`translate(${x + rustle}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={68} rx={130} ry={20} fill="rgba(0,0,0,0.28)" />
      <circle cx={-68} cy={18} r={54} fill="#14532D" stroke="#0F172A" strokeWidth={4.5} />
      <circle cx={68} cy={18} r={54} fill="#14532D" stroke="#0F172A" strokeWidth={4.5} />
      <circle cx={-34} cy={-18} r={62} fill="#15803D" stroke="#0F172A" strokeWidth={4.5} />
      <circle cx={38} cy={-14} r={58} fill="#16A34A" stroke="#0F172A" strokeWidth={4.5} />
      <circle cx={0} cy={22} r={64} fill="#22C55E" stroke="#0F172A" strokeWidth={4.5} />
      {/* Little red forest berries */}
      <circle cx={-38} cy={6} r={7} fill="#EF4444" stroke="#0F172A" strokeWidth={2} />
      <circle cx={44} cy={-10} r={7} fill="#EF4444" stroke="#0F172A" strokeWidth={2} />
      <circle cx={12} cy={30} r={7} fill="#F59E0B" stroke="#0F172A" strokeWidth={2} />
    </g>
  );
};

export const HunterWithNet: React.FC<{ x?: number; y?: number }> = ({ x = 610, y = 1190 }) => {
  const frame = useCurrentFrame();
  const breath = Math.sin(frame * 0.12) * 3;
  const ropePulse = Math.sin(frame * 0.2) * 3;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Dramatic Red Danger Aura around Net Trap */}
      <ellipse
        cx={-180}
        cy={125}
        rx={195}
        ry={52}
        fill="rgba(220, 38, 38, 0.22)"
        stroke="#EF4444"
        strokeWidth={3}
        strokeDasharray="12 10"
      />

      {/* Rope Net Trap Spread on Ground under the branch */}
      <g transform="translate(-180, 125)">
        <ellipse cx={0} cy={0} rx={165} ry={38} fill="rgba(120, 53, 15, 0.35)" stroke="#D97706" strokeWidth={5} />
        {[-120, -60, 0, 60, 120].map((nx) => (
          <line key={nx} x1={nx} y1={-32} x2={nx + 20} y2={32} stroke="#F59E0B" strokeWidth={3.5} />
        ))}
        <line x1={-155} y1={-12} x2={155} y2={-12} stroke="#F59E0B" strokeWidth={3.5} />
        <line x1={-155} y1={12} x2={155} y2={12} stroke="#F59E0B" strokeWidth={3.5} />
      </g>

      {/* Rope connecting trap to hunter's hands */}
      <path
        d={`M -25 120 Q 45 ${112 + ropePulse} 108 65`}
        fill="none"
        stroke="#F59E0B"
        strokeWidth={5}
      />

      {/* Crouching Hunter Silhouette/Cartoon Figure */}
      <g transform={`translate(135, ${15 + breath})`}>
        <ellipse cx={0} cy={125} rx={78} ry={18} fill="rgba(0,0,0,0.4)" />
        {/* Crouched legs */}
        <path d="M -25 65 L -45 118 L -15 118" fill="none" stroke="#1E293B" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 22 65 L 42 118 L 12 118" fill="none" stroke="#0F172A" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
        {/* Hunter vest/torso */}
        <path d="M -44 -20 C -50 25, -45 75, 0 78 C 45 75, 50 25, 44 -20 Z" fill="#3F6212" stroke="#0F172A" strokeWidth={5} />
        {/* Arms holding rope */}
        <path d="M -32 0 L -50 48 L -25 56" fill="none" stroke="#365314" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        {/* Head in shadow */}
        <circle cx={-4} cy={-48} r={34} fill="#D97706" stroke="#0F172A" strokeWidth={5} />
        {/* Wide Hunter Hat casting dark shadow over eyes */}
        <path d="M -52 -60 Q 0 -78 52 -60 L 32 -65 L 22 -96 L -28 -96 L -38 -65 Z" fill="#451A03" stroke="#0F172A" strokeWidth={4.5} />
        {/* Menacing squinted eyes */}
        <line x1={-22} y1={-46} x2={-8} y2={-42} stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
        <circle cx={-15} cy={-40} r={3.5} fill="#EF4444" />
      </g>
    </g>
  );
};

export const FoxPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: FoxState;
}> = ({ x, y, scale = 1.15, flip = false, state }) => {
  const frame = useCurrentFrame();
  const isRunning = state === 'fleeing' || state === 'snatching';
  const bounce = isRunning ? Math.abs(Math.sin(frame * 0.42)) * -18 : Math.sin(frame * 0.1) * 3;
  const legSwing = isRunning ? Math.sin(frame * 0.45) * 28 : 0;
  const tailWag = Math.sin(frame * (isRunning ? 0.4 : 0.14)) * 12;
  const crouchY = state === 'hiding' ? 24 : 0;
  const blink = frame % 112 > 106;

  return (
    <g transform={`translate(${x}, ${y + bounce + crouchY}) scale(${flip ? -scale : scale}, ${scale})`}>
      <ellipse cx={0} cy={112 - crouchY * 0.5} rx={78} ry={17} fill="rgba(0,0,0,0.3)" />

      {/* Fluffy Bushy Tail */}
      <g transform={`translate(-48, 42) rotate(${-15 + tailWag})`}>
        <path
          d="M 0 0 C -45 -35, -108 -22, -112 18 C -108 54, -45 55, 0 18 Z"
          fill="#EA580C"
          stroke="#0F172A"
          strokeWidth={5}
        />
        <path
          d="M -82 -2 C -106 2, -112 18, -105 34 C -90 36, -78 24, -76 10 Z"
          fill="#FFFBEB"
          stroke="#0F172A"
          strokeWidth={3.5}
        />
      </g>

      {/* Back & Front Legs */}
      <g transform={`rotate(${legSwing}, -18, 60)`}>
        <rect x={-26} y={56} width={18} height={54} rx={9} fill="#C2410C" stroke="#0F172A" strokeWidth={4} />
        <ellipse cx={-17} cy={108} rx={12} ry={7} fill="#1E293B" />
      </g>
      <g transform={`rotate(${-legSwing}, 22, 60)`}>
        <rect x={14} y={56} width={18} height={54} rx={9} fill="#EA580C" stroke="#0F172A" strokeWidth={4} />
        <ellipse cx={23} cy={108} rx={12} ry={7} fill="#1E293B" />
      </g>

      {/* Fox Torso */}
      <ellipse cx={0} cy={28} rx={48} ry={58} fill="#EA580C" stroke="#0F172A" strokeWidth={5} />
      {/* Cream Chest Fur */}
      <path d="M 10 -18 C 36 -5, 42 52, 12 72 C -12 52, -10 -5, 10 -18 Z" fill="#FFFBEB" />

      {/* Pointing / Holding Arm */}
      {state === 'pointing' ? (
        <g transform="translate(26, 2) rotate(-24)">
          <rect x={0} y={-8} width={68} height={18} rx={9} fill="#EA580C" stroke="#0F172A" strokeWidth={4} />
          <circle cx={68} cy={1} r={10} fill="#1E293B" stroke="#0F172A" strokeWidth={3} />
        </g>
      ) : (
        <path d="M 20 8 Q 48 28 38 48" fill="none" stroke="#C2410C" strokeWidth={16} strokeLinecap="round" />
      )}

      {/* Expressive Head */}
      <g transform="translate(12, -50)">
        {/* Pointed Fox Ears */}
        <polygon points="-32,-18 -48,-76 -4,-40" fill="#EA580C" stroke="#0F172A" strokeWidth={5} strokeLinejoin="round" />
        <polygon points="-32,-26 -42,-62 -12,-38" fill="#1E293B" />
        <polygon points="8,-40 38,-78 36,-18" fill="#EA580C" stroke="#0F172A" strokeWidth={5} strokeLinejoin="round" />
        <polygon points="14,-36 33,-64 30,-24" fill="#1E293B" />

        {/* Head Oval */}
        <ellipse cx={0} cy={0} rx={46} ry={40} fill="#EA580C" stroke="#0F172A" strokeWidth={5} />
        {/* White Cheeks */}
        <path d="M -42 6 Q -10 -2 12 24 Q -24 38 -42 6 Z" fill="#FFFBEB" />
        {/* Snout */}
        <path d="M 18 -4 L 68 8 L 22 22 Z" fill="#EA580C" stroke="#0F172A" strokeWidth={4.5} strokeLinejoin="round" />
        <circle cx={68} cy={8} r={7} fill="#0F172A" />

        {/* Roti held in mouth when snatching/fleeing */}
        {(state === 'snatching' || state === 'fleeing') && <RotiProp x={76} y={14} scale={0.75} />}

        {/* Eyes & Eyebrows */}
        {blink ? (
          <line x1={8} y1={-10} x2={24} y2={-10} stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
        ) : (
          <>
            <circle cx={16} cy={-10} r={9} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} />
            <circle cx={19} cy={-10} r={4.5} fill="#0F172A" />
            <circle cx={20} cy={-12} r={1.8} fill="#FFFFFF" />
          </>
        )}
        {/* Eyebrow expression */}
        <line
          x1={6}
          y1={state === 'kind' ? -24 : -22}
          x2={26}
          y2={state === 'snatching' ? -18 : state === 'kind' ? -26 : -21}
          stroke="#0F172A"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Warm smile */}
        <path d="M 22 18 Q 34 26 44 17" fill="none" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
      </g>
    </g>
  );
};

export const ExpressiveCrowPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: CrowState;
}> = ({ x, y, scale = 1.15, flip = false, state }) => {
  const frame = useCurrentFrame();
  const isFlying = state === 'flying';
  const bob = isFlying ? Math.sin(frame * 0.35) * 18 : Math.sin(frame * 0.1) * 3;
  const wingFlap = isFlying
    ? Math.sin(frame * 0.5) * 36
    : state === 'angry-caw' || state === 'confronting'
      ? Math.sin(frame * 0.35) * 18 - 16
      : 0;
  const headRotate =
    state === 'looking-back'
      ? -18
      : state === 'shocked'
        ? -10
        : state === 'angry-caw'
          ? -15 + Math.sin(frame * 0.4) * 6
          : 0;
  const beakOpen = state === 'angry-caw' || state === 'confronting' ? Math.abs(Math.sin(frame * 0.35)) * 12 + 4 : 0;
  const blink = frame % 105 > 99 && state !== 'shocked';

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${flip ? -scale : scale}, ${scale})`}>
      {!isFlying && <ellipse cx={0} cy={112} rx={64} ry={15} fill="rgba(0,0,0,0.28)" />}

      {!isFlying && (
        <>
          <line x1={-16} y1={55} x2={-22} y2={104} stroke="#F59E0B" strokeWidth={7} strokeLinecap="round" />
          <line x1={16} y1={55} x2={22} y2={104} stroke="#F59E0B" strokeWidth={7} strokeLinecap="round" />
        </>
      )}

      {/* Tail */}
      <polygon points="-40,38 -96,62 -78,84 -24,55" fill="#0F172A" stroke="#020617" strokeWidth={4} />

      {/* Body with glossy highlight */}
      <ellipse cx={0} cy={22} rx={52} ry={44} fill="#1E293B" stroke="#020617" strokeWidth={5} />
      <ellipse cx={8} cy={8} rx={28} ry={14} fill="#334155" opacity={0.55} />

      {/* Animated Wing */}
      <g transform={`rotate(${wingFlap}, -10, 10)`}>
        <ellipse cx={-14} cy={24} rx={44} ry={22} fill="#334155" stroke="#020617" strokeWidth={4} />
      </g>

      {/* Head & Expressive Face */}
      <g transform={`translate(34, -30) rotate(${headRotate})`}>
        <circle cx={0} cy={0} r={34} fill="#1E293B" stroke="#020617" strokeWidth={5} />

        {/* Upper & Lower Beak (animated when screaming/speaking) */}
        <polygon points={`28,${-12 - beakOpen * 0.4} 72,-2 28,2`} fill="#F59E0B" stroke="#0F172A" strokeWidth={4} />
        <polygon points={`28,2 66,${4 + beakOpen * 0.6} 28,${14 + beakOpen * 0.6}`} fill="#D97706" stroke="#0F172A" strokeWidth={4} />

        {/* Sound wave lines when cawing angrily */}
        {state === 'angry-caw' && (
          <g stroke="#FDE047" strokeWidth={4} strokeLinecap="round" fill="none">
            <path d="M 80 -12 Q 92 0 80 12" />
            <path d="M 94 -20 Q 110 0 94 20" />
          </g>
        )}

        {/* Shock exclamation lines */}
        {state === 'shocked' && (
          <g stroke="#EF4444" strokeWidth={5} strokeLinecap="round">
            <line x1={-6} y1={-46} x2={-10} y2={-66} />
            <line x1={12} y1={-48} x2={16} y2={-68} />
          </g>
        )}

        {/* Eye */}
        <circle cx={10} cy={-8} r={state === 'shocked' ? 13 : 10.5} fill="#FFFFFF" />
        {blink ? (
          <line x1={3} y1={-8} x2={17} y2={-8} stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <>
            <circle
              cx={state === 'looking-back' ? 7 : 12}
              cy={-8}
              r={state === 'shocked' ? 3.8 : 5.5}
              fill="#0F172A"
            />
            <circle cx={state === 'looking-back' ? 8 : 13} cy={-10} r={2} fill="#FFFFFF" />
          </>
        )}

        {/* Angry / Shocked / Soft Eyebrow */}
        {(state === 'angry-caw' || state === 'confronting') && (
          <line x1={0} y1={-22} x2={20} y2={-14} stroke="#0F172A" strokeWidth={4.5} strokeLinecap="round" />
        )}
        {(state === 'realized' || state === 'grateful') && (
          <path d="M 0 -18 Q 10 -26 20 -18" fill="none" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};
