import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ShepherdState, SheepState, VillagersState, WolfState } from '../types';

export const SheepPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  state?: SheepState;
}> = ({ x, y, scale = 1, state = 'grazing' }) => {
  const frame = useCurrentFrame();
  const chew = state === 'grazing' ? Math.sin(frame * 0.25) * 3 : 0;
  const runHop = state === 'running' ? Math.abs(Math.sin(frame * 0.45)) * -12 : 0;

  return (
    <g transform={`translate(${x}, ${y + runHop}) scale(${scale})`}>
      <ellipse cx={0} cy={34} rx={42} ry={10} fill="rgba(0,0,0,0.25)" />
      {/* Black legs */}
      <rect x={-22} y={12} width={7} height={26} rx={3} fill="#0F172A" />
      <rect x={-10} y={12} width={7} height={26} rx={3} fill="#1E293B" />
      <rect x={10} y={12} width={7} height={26} rx={3} fill="#0F172A" />
      <rect x={20} y={12} width={7} height={26} rx={3} fill="#1E293B" />

      {/* Fluffy wool cloud body */}
      <circle cx={-18} cy={-2} r={22} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3.5} />
      <circle cx={18} cy={-2} r={22} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3.5} />
      <circle cx={0} cy={-12} r={24} fill="#FFFFFF" stroke="#0F172A" strokeWidth={3.5} />
      <circle cx={0} cy={4} r={22} fill="#F1F5F9" stroke="#0F172A" strokeWidth={3.5} />

      {/* Cute Head */}
      <g transform={`translate(28, ${state === 'grazing' ? 6 + chew : -8})`}>
        <ellipse cx={0} cy={0} rx={14} ry={11} fill="#1E293B" stroke="#0F172A" strokeWidth={3} />
        {/* Droopy ears */}
        <ellipse cx={-6} cy={-6} rx={10} ry={4} transform="rotate(-28, -6, -6)" fill="#0F172A" />
        <ellipse cx={6} cy={-6} rx={10} ry={4} transform="rotate(28, 6, -6)" fill="#0F172A" />
        {/* Eye */}
        <circle cx={4} cy={-2} r={3} fill="#FFFFFF" />
        <circle cx={5} cy={-2} r={1.5} fill="#0F172A" />
      </g>
    </g>
  );
};

export const ShepherdBoyPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: ShepherdState;
}> = ({ x, y, scale = 1.18, flip = false, state }) => {
  const frame = useCurrentFrame();
  const isRunning = state === 'running';
  const runBounce = isRunning ? Math.abs(Math.sin(frame * 0.45)) * -18 : Math.sin(frame * 0.12) * 3;
  const legSwing = isRunning ? Math.sin(frame * 0.45) * 26 : 0;
  const mouthOpen = state === 'shouting' || state === 'pleading' ? Math.abs(Math.sin(frame * 0.35)) * 9 + 4 : 0;
  const blink = frame % 110 > 104 && state !== 'panicked';

  return (
    <g transform={`translate(${x}, ${y + runBounce}) scale(${flip ? -scale : scale}, ${scale})`}>
      <ellipse cx={0} cy={124} rx={48} ry={13} fill="rgba(0,0,0,0.3)" />

      {/* Shepherd Crook / Stick */}
      <g transform={`translate(${state === 'shouting' ? 36 : -28}, 20) rotate(${state === 'shouting' ? 24 : -12})`}>
        <path
          d="M 0 100 L 0 -45 C 0 -75, 26 -75, 26 -55 C 26 -40, 10 -40, 10 -50"
          fill="none"
          stroke="#78350F"
          strokeWidth={6.5}
          strokeLinecap="round"
        />
      </g>

      {/* Legs & Boots */}
      <g transform={`rotate(${legSwing}, -12, 60)`}>
        <rect x={-18} y={58} width={15} height={58} rx={6} fill="#475569" stroke="#0F172A" strokeWidth={3.5} />
        <ellipse cx={-10} cy={116} rx={11} ry={7} fill="#451A03" />
      </g>
      <g transform={`rotate(${-legSwing}, 12, 60)`}>
        <rect x={4} y={58} width={15} height={58} rx={6} fill="#334155" stroke="#0F172A" strokeWidth={3.5} />
        <ellipse cx={12} cy={116} rx={11} ry={7} fill="#451A03" />
      </g>

      {/* Rural Vest / Tunic */}
      <path
        d="M -28 -10 C -34 26, -30 64, 0 68 C 30 64, 34 26, 28 -10 Z"
        fill="#D97706"
        stroke="#0F172A"
        strokeWidth={4.5}
      />
      {/* Belt */}
      <rect x={-24} y={38} width={48} height={10} rx={3} fill="#451A03" />
      <rect x={-6} y={36} width={12} height={14} fill="#FACC15" />

      {/* Arms (Calling out / Pleading) */}
      {state === 'shouting' ? (
        <path d="M -16 6 L -2 14 L 28 8" fill="none" stroke="#FDE68A" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      ) : state === 'pleading' ? (
        <path d="M -16 10 L 14 6 L 24 -10" fill="none" stroke="#FDE68A" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M -16 6 Q -22 28 -18 45" fill="none" stroke="#B45309" strokeWidth={13} strokeLinecap="round" />
      )}

      {/* Head */}
      <g transform="translate(0, -42)">
        <circle cx={0} cy={0} r={28} fill="#FDE68A" stroke="#0F172A" strokeWidth={4.5} />

        {/* Brown messy boy hair */}
        <path
          d="M -28 -8 C -32 -34, 32 -34, 28 -8 C 22 -14, 14 -10, 8 -18 C -2 -10, -14 -16, -28 -8 Z"
          fill="#451A03"
          stroke="#0F172A"
          strokeWidth={4}
        />

        {/* Eyes */}
        <circle cx={state === 'running' ? 12 : 8} cy={-2} r={state === 'panicked' ? 8 : 6.5} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2} />
        {blink ? (
          <line x1={4} y1={-2} x2={14} y2={-2} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <circle cx={state === 'running' ? 14 : 9.5} cy={-2} r={state === 'panicked' ? 3.2 : 4} fill="#0F172A" />
        )}

        {/* Eyebrows */}
        {state === 'panicked' || state === 'pleading' ? (
          <path d="M 2 -12 Q 10 -17 18 -10" fill="none" stroke="#451A03" strokeWidth={3.5} strokeLinecap="round" />
        ) : state === 'shouting' ? (
          <path d="M 2 -10 Q 10 -16 18 -12" fill="none" stroke="#451A03" strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <path d="M 2 -10 Q 10 -14 17 -10" fill="none" stroke="#451A03" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Mouth */}
        {mouthOpen > 0 ? (
          <ellipse cx={8} cy={14} rx={6} ry={mouthOpen} fill="#991B1B" stroke="#0F172A" strokeWidth={2.5} />
        ) : state === 'emotional' ? (
          <path d="M 3 14 Q 9 9 15 14" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <path d="M 4 12 Q 9 16 15 12" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Tear drops in emotional / pleading moments */}
        {(state === 'pleading' || state === 'emotional') && (
          <path d="M 6 6 Q 3 14 6 17 Q 9 14 6 6 Z" fill="#38BDF8" />
        )}
      </g>
    </g>
  );
};

export const WolfPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: WolfState;
}> = ({ x, y, scale = 1.25, flip = false, state }) => {
  const frame = useCurrentFrame();
  const stalk = state === 'prowling' ? Math.sin(frame * 0.18) * 4 : 0;
  const eyeGlow = 0.75 + Math.sin(frame * 0.25) * 0.25;

  return (
    <g transform={`translate(${x}, ${y + stalk}) scale(${flip ? -scale : scale}, ${scale})`}>
      <ellipse cx={0} cy={108} rx={68} ry={15} fill="rgba(0,0,0,0.45)" />

      {/* Bushy Dark Tail */}
      <path
        d="M -54 28 C -95 10, -108 52, -125 78 C -98 84, -68 64, -42 42 Z"
        fill="#1E293B"
        stroke="#020617"
        strokeWidth={4.5}
      />

      {/* Muscular Predatory Legs */}
      <rect x={-32} y={42} width={16} height={64} rx={8} fill="#0F172A" stroke="#020617" strokeWidth={4} />
      <rect x={18} y={42} width={16} height={64} rx={8} fill="#1E293B" stroke="#020617" strokeWidth={4} />

      {/* Charcoal Gray Body */}
      <ellipse cx={-12} cy={22} rx={54} ry={38} fill="#1E293B" stroke="#020617" strokeWidth={5} />
      <ellipse cx={8} cy={16} rx={38} ry={30} fill="#334155" />

      {/* Menacing Head */}
      <g transform="translate(36, -26)">
        {/* Pointed Wolf Ears */}
        <polygon points="-12,-16 -24,-58 2,-28" fill="#0F172A" stroke="#020617" strokeWidth={4} />
        <polygon points="12,-26 28,-62 30,-14" fill="#0F172A" stroke="#020617" strokeWidth={4} />

        {/* Head */}
        <circle cx={0} cy={0} r={32} fill="#1E293B" stroke="#020617" strokeWidth={5} />

        {/* Long Fierce Snout */}
        <polygon points="18,-10 68,4 20,18" fill="#0F172A" stroke="#020617" strokeWidth={4.5} />
        <circle cx={68} cy={4} r={6} fill="#020617" />

        {/* Sharp White Fangs */}
        {state === 'snarling' && (
          <g fill="#FFFFFF" stroke="#020617" strokeWidth={2}>
            <polygon points="34,8 39,22 43,8" />
            <polygon points="46,8 51,20 54,8" />
          </g>
        )}

        {/* Glowing Amber / Golden Eyes */}
        <polygon points="6,-12 24,-6 10,-2" fill="#FACC15" opacity={eyeGlow} />
        <circle cx={14} cy={-7} r={2.5} fill="#78350F" />
      </g>
    </g>
  );
};

export const VillagersGroup: React.FC<{
  x: number;
  y: number;
  state: VillagersState;
}> = ({ x, y, state }) => {
  const frame = useCurrentFrame();
  const runCycle = state === 'running-in' ? Math.sin(frame * 0.35) * 6 : 0;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Villager 1 (Elder with stick) */}
      <g transform={`translate(-60, ${runCycle})`}>
        <ellipse cx={0} cy={118} rx={34} ry={10} fill="rgba(0,0,0,0.3)" />
        <rect x={-14} y={54} width={12} height={60} rx={5} fill="#475569" />
        <rect x={2} y={54} width={12} height={60} rx={5} fill="#334155" />
        <path d="M -20 -4 C -24 28, -20 62, 0 65 C 20 62, 24 28, 20 -4 Z" fill="#991B1B" stroke="#0F172A" strokeWidth={3.5} />
        <line x1={22} y1={-2} x2={26} y2={110} stroke="#78350F" strokeWidth={6} strokeLinecap="round" />
        <circle cx={0} cy={-28} r={22} fill="#FDE68A" stroke="#0F172A" strokeWidth={3.5} />
        {/* Turban */}
        <ellipse cx={0} cy={-40} rx={22} ry={10} fill="#F97316" />
        <circle cx={-4} cy={-28} r={3} fill="#0F172A" />
      </g>

      {/* Villager 2 (Farmer with sickle/scythe) */}
      <g transform={`translate(20, ${-runCycle})`}>
        <ellipse cx={0} cy={118} rx={34} ry={10} fill="rgba(0,0,0,0.3)" />
        <rect x={-12} y={54} width={12} height={60} rx={5} fill="#334155" />
        <rect x={4} y={54} width={12} height={60} rx={5} fill="#1E293B" />
        <path d="M -18 -4 C -22 28, -18 62, 0 65 C 18 62, 22 28, 18 -4 Z" fill="#0D9488" stroke="#0F172A" strokeWidth={3.5} />
        <circle cx={0} cy={-28} r={22} fill="#FDE68A" stroke="#0F172A" strokeWidth={3.5} />
        <ellipse cx={0} cy={-40} rx={20} ry={9} fill="#EAB308" />
        <circle cx={-4} cy={-28} r={3} fill="#0F172A" />
      </g>
    </g>
  );
};
