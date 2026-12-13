import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FarmerState, HenState, MerchantState } from '../types';

export const HenCoop: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={90} rx={125} ry={18} fill="rgba(0,0,0,0.28)" />
      {/* Wooden coop walls */}
      <rect
        x={-96}
        y={-28}
        width={192}
        height={114}
        rx={12}
        fill="#92400E"
        stroke="#0F172A"
        strokeWidth={4.5}
      />
      {/* Plank lines */}
      <line x1={-96} y1={10} x2={96} y2={10} stroke="#451A03" strokeWidth={3} />
      <line x1={-96} y1={48} x2={96} y2={48} stroke="#451A03" strokeWidth={3} />
      {/* Doorway */}
      <path
        d="M -34 86 L -34 22 C -34 -4, 34 -4, 34 22 L 34 86 Z"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth={4}
      />
      {/* Straw nest inside doorway */}
      <ellipse cx={0} cy={80} rx={26} ry={9} fill="#F59E0B" stroke="#78350F" strokeWidth={2.5} />
      {/* Thatched golden-brown roof */}
      <path
        d="M -122 -20 L 0 -98 L 122 -20 Z"
        fill="#D97706"
        stroke="#0F172A"
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <path
        d="M -100 -24 L 0 -84 L 100 -24"
        fill="none"
        stroke="#FBBF24"
        strokeWidth={4}
        strokeLinecap="round"
      />
    </g>
  );
};

export const GoldenEgg: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const glow = 0.55 + Math.sin(frame * 0.2) * 0.25;
  const sparkleScale = 0.8 + Math.sin(frame * 0.3) * 0.25;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id="goldEggGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>
      </defs>
      {/* Aura */}
      <ellipse cx={0} cy={0} rx={36} ry={44} fill={`rgba(250, 204, 21, ${glow * 0.45})`} />
      {/* Egg */}
      <path
        d="M 0 -28 C 18 -28, 24 0, 22 14 C 20 28, 10 34, 0 34 C -10 34, -20 28, -22 14 C -24 0, -18 -28, 0 -28 Z"
        fill="url(#goldEggGrad)"
        stroke="#0F172A"
        strokeWidth={3.5}
      />
      {/* Shine */}
      <ellipse
        cx={-7}
        cy={-9}
        rx={4.5}
        ry={10}
        transform="rotate(-18, -7, -9)"
        fill="rgba(255,255,255,0.75)"
      />
      {/* Sparkles */}
      <g transform={`translate(24, -22) scale(${sparkleScale})`}>
        <path d="M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z" fill="#FEF08A" />
      </g>
      <g transform={`translate(-26, -12) scale(${sparkleScale * 0.75})`}>
        <path d="M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z" fill="#FDE047" />
      </g>
    </g>
  );
};

export const GoldenHenPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: HenState;
}> = ({ x, y, scale = 1.1, flip = false, state }) => {
  const frame = useCurrentFrame();
  const bob = state === 'happy' ? Math.abs(Math.sin(frame * 0.25)) * -6 : Math.sin(frame * 0.14) * 2.5;
  const shiver = state === 'scared' ? Math.sin(frame * 1.4) * 3 : 0;
  const wingFlap = state === 'happy' || state === 'laying' ? Math.sin(frame * 0.35) * 10 : 0;
  const crouchY = state === 'hidden' || state === 'laying' ? 10 : 0;
  const blink = frame % 105 > 99 && state !== 'scared';

  return (
    <g
      transform={`translate(${x + shiver}, ${y + bob + crouchY}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <ellipse cx={0} cy={46} rx={42} ry={10} fill="rgba(0,0,0,0.28)" />

      {/* Legs */}
      {state !== 'laying' && (
        <>
          <path d="M -10 24 L -12 44 M -12 44 L -20 46 M -12 44 L -6 46" stroke="#EA580C" strokeWidth={4.5} strokeLinecap="round" />
          <path d="M 10 24 L 12 44 M 12 44 L 4 46 M 12 44 L 18 46" stroke="#EA580C" strokeWidth={4.5} strokeLinecap="round" />
        </>
      )}

      {/* Tail feathers */}
      <path
        d="M -28 2 C -54 -14, -58 -36, -40 -28 C -48 -44, -28 -44, -22 -24 C -24 -12, -24 0, -28 2 Z"
        fill="#F59E0B"
        stroke="#0F172A"
        strokeWidth={3.5}
      />

      {/* Plump golden body */}
      <ellipse cx={0} cy={4} rx={36} ry={28} fill="#FACC15" stroke="#0F172A" strokeWidth={4} />

      {/* Wing */}
      <g transform={`rotate(${wingFlap}, -6, 0)`}>
        <path
          d="M -20 -4 C -24 18, 6 26, 18 8 C 12 -8, -8 -10, -20 -4 Z"
          fill="#FDE047"
          stroke="#0F172A"
          strokeWidth={3.5}
        />
      </g>

      {/* Head & Neck */}
      <g transform="translate(24, -22)">
        {/* Red Comb */}
        <path
          d="M -8 -16 C -10 -30, 0 -30, 2 -20 C 6 -32, 16 -28, 12 -16 C 18 -24, 24 -16, 14 -8 Z"
          fill="#EF4444"
          stroke="#0F172A"
          strokeWidth={3}
        />
        <circle cx={4} cy={-2} r={17} fill="#FACC15" stroke="#0F172A" strokeWidth={4} />
        {/* Wattle */}
        <ellipse cx={12} cy={12} rx={5} ry={7} fill="#EF4444" stroke="#0F172A" strokeWidth={2.5} />
        {/* Beak */}
        <polygon
          points="19,-4 33,2 19,7"
          fill="#F97316"
          stroke="#0F172A"
          strokeWidth={3}
          strokeLinejoin="round"
        />
        {/* Eye */}
        <circle cx={9} cy={-5} r={state === 'scared' ? 6.5 : 5.5} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2} />
        {blink ? (
          <line x1={5} y1={-5} x2={13} y2={-5} stroke="#0F172A" strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <circle cx={10.5} cy={-5} r={state === 'scared' ? 2.5 : 3.2} fill="#0F172A" />
        )}
      </g>
    </g>
  );
};

export const FarmerPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: FarmerState;
}> = ({ x, y, scale = 1.2, flip = false, state }) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.1) * 2.5;
  const blink = frame % 115 > 109;
  const cryShake = state === 'pretend-cry' ? Math.sin(frame * 0.45) * 2 : 0;

  return (
    <g
      transform={`translate(${x + cryShake}, ${y + breathe}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <ellipse cx={0} cy={128} rx={52} ry={14} fill="rgba(0,0,0,0.3)" />

      {/* Dhoti / Legs */}
      <path
        d="M -26 56 L -22 114 L -4 114 L 0 74 L 4 114 L 22 114 L 26 56 Z"
        fill="#F8FAFC"
        stroke="#0F172A"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <ellipse cx={-13} cy={118} rx={12} ry={7} fill="#78350F" />
      <ellipse cx={13} cy={118} rx={12} ry={7} fill="#78350F" />

      {/* Simple Green/Earth Kurta */}
      <path
        d="M -32 -12 C -38 22, -32 62, 0 64 C 32 62, 38 22, 32 -12 Z"
        fill="#15803D"
        stroke="#0F172A"
        strokeWidth={4.5}
      />
      {/* Shoulder cloth (Gamcha) */}
      <path
        d="M -26 -12 L -14 34 L -4 34 L -12 -12 Z"
        fill="#F59E0B"
        stroke="#0F172A"
        strokeWidth={3}
      />

      {/* Arms */}
      {state === 'suspicious' ? (
        <g>
          {/* Raised arm holding silver knife */}
          <path
            d="M 24 0 L 44 -22 L 50 -46"
            fill="none"
            stroke="#FDBA74"
            strokeWidth={14}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g transform="translate(52, -52) rotate(-25)">
            <rect x={-4} y={0} width={8} height={20} rx={3} fill="#78350F" stroke="#0F172A" strokeWidth={2.5} />
            <path d="M -3 0 L 0 -38 L 6 -6 L 4 0 Z" fill="#E2E8F0" stroke="#0F172A" strokeWidth={2.5} />
          </g>
        </g>
      ) : state === 'pretend-cry' ? (
        <path
          d="M -22 6 L -12 -22 L 4 -30"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : state === 'relieved' || state === 'kind' ? (
        <path
          d="M 24 4 L 46 18 L 54 6"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M -24 6 Q -30 30 -24 48"
          fill="none"
          stroke="#166534"
          strokeWidth={14}
          strokeLinecap="round"
        />
      )}

      {/* Head */}
      <g transform="translate(0, -44)">
        <circle cx={0} cy={0} r={29} fill="#FDBA74" stroke="#0F172A" strokeWidth={4.5} />

        {/* Farmer Turban (Pagri) */}
        <path
          d="M -32 -10 C -36 -42, 36 -42, 32 -10 C 16 -18, -16 -18, -32 -10 Z"
          fill="#FEF3C7"
          stroke="#0F172A"
          strokeWidth={4}
        />
        <path d="M -26 -20 Q 0 -32 26 -20" fill="none" stroke="#D97706" strokeWidth={3.5} />

        {/* Mustache */}
        <path
          d="M -10 10 Q 0 3 14 10"
          fill="none"
          stroke="#1E293B"
          strokeWidth={4.5}
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle cx={9} cy={-2} r={6} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2} />
        {blink || state === 'pretend-cry' ? (
          <path d="M 3 -2 Q 9 3 15 -2" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <circle cx={10.5} cy={-2} r={3.5} fill="#0F172A" />
        )}

        {/* Eyebrows */}
        {state === 'worried' || state === 'pretend-cry' ? (
          <path d="M 2 -12 Q 10 -17 17 -10" fill="none" stroke="#1E293B" strokeWidth={3.5} strokeLinecap="round" />
        ) : state === 'suspicious' ? (
          <path d="M 2 -14 L 17 -9" fill="none" stroke="#1E293B" strokeWidth={4} strokeLinecap="round" />
        ) : (
          <path d="M 2 -11 Q 10 -15 17 -11" fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Mouth */}
        {state === 'happy' || state === 'relieved' || state === 'kind' ? (
          <path d="M 3 16 Q 10 22 17 15" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : state === 'pretend-cry' ? (
          <ellipse cx={10} cy={18} rx={6} ry={5} fill="#991B1B" stroke="#0F172A" strokeWidth={2.5} />
        ) : (
          <path d="M 4 17 Q 10 14 16 17" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Tears during pretend-cry */}
        {state === 'pretend-cry' && (
          <>
            <path d="M 6 4 Q 3 12 6 15 Q 9 12 6 4 Z" fill="#38BDF8" />
            <path d="M 13 5 Q 10 13 13 16 Q 16 13 13 5 Z" fill="#38BDF8" />
          </>
        )}
      </g>
    </g>
  );
};

export const MerchantPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: MerchantState;
}> = ({ x, y, scale = 1.24, flip = false, state }) => {
  const frame = useCurrentFrame();
  const walkBob = state === 'leaving' ? Math.abs(Math.sin(frame * 0.35)) * -10 : Math.sin(frame * 0.12) * 2;
  const blink = frame % 120 > 114;

  return (
    <g
      transform={`translate(${x}, ${y + walkBob}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <ellipse cx={0} cy={128} rx={56} ry={14} fill="rgba(0,0,0,0.32)" />

      {/* Legs */}
      <rect x={-20} y={64} width={16} height={52} rx={6} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3.5} />
      <rect x={4} y={64} width={16} height={52} rx={6} fill="#F1F5F9" stroke="#0F172A" strokeWidth={3.5} />
      <ellipse cx={-12} cy={118} rx={13} ry={7} fill="#7C2D12" />
      <ellipse cx={12} cy={118} rx={13} ry={7} fill="#7C2D12" />

      {/* Rotund Rich Purple Coat */}
      <path
        d="M -42 -12 C -50 28, -44 68, 0 70 C 44 68, 50 28, 42 -12 Z"
        fill="#6D28D9"
        stroke="#0F172A"
        strokeWidth={4.5}
      />
      {/* Gold Sash / Belt */}
      <rect x={-38} y={32} width={76} height={12} rx={4} fill="#F59E0B" stroke="#0F172A" strokeWidth={2.5} />

      {/* Pointing threatening arm */}
      {state === 'threatening' || state === 'angry' ? (
        <path
          d="M 28 0 L 58 -10"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={14}
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M -28 8 Q -34 32 -24 44"
          fill="none"
          stroke="#5B21B6"
          strokeWidth={14}
          strokeLinecap="round"
        />
      )}

      {/* Head */}
      <g transform="translate(0, -44)">
        <circle cx={0} cy={0} r={30} fill="#FDBA74" stroke="#0F172A" strokeWidth={4.5} />

        {/* Rich Maroon/Gold Turban */}
        <path
          d="M -32 -10 C -36 -44, 36 -44, 32 -10 C 16 -18, -16 -18, -32 -10 Z"
          fill="#991B1B"
          stroke="#0F172A"
          strokeWidth={4}
        />
        <circle cx={6} cy={-26} r={6} fill="#FACC15" stroke="#0F172A" strokeWidth={2} />

        {/* Thick Curled Mustache */}
        <path
          d="M -12 10 Q 0 2 16 10"
          fill="none"
          stroke="#0F172A"
          strokeWidth={5}
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle cx={10} cy={-2} r={6} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2} />
        {blink ? (
          <line x1={5} y1={-2} x2={15} y2={-2} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <circle cx={12} cy={-2} r={3.5} fill="#0F172A" />
        )}

        {/* Greedy/Angry Eyebrows */}
        <path d="M 2 -14 L 18 -8" fill="none" stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />

        {/* Mouth */}
        {state === 'greedy' ? (
          <path d="M 3 16 Q 10 22 18 14" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <path d="M 3 18 Q 10 12 17 18" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};
