import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FishermanState, GoldenFishState } from '../types';

export const GoldCoinsProp: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const shine = 0.7 + Math.sin(frame * 0.25) * 0.3;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={22} rx={42} ry={10} fill="rgba(0,0,0,0.25)" />
      {/* Coin pouch */}
      <path
        d="M -28 20 C -34 -6, -18 -20, -10 -24 L -16 -34 L 16 -34 L 10 -24 C 18 -20, 34 -6, 28 20 Z"
        fill="#B45309"
        stroke="#0F172A"
        strokeWidth={3.5}
      />
      <rect x={-12} y={-26} width={24} height={6} rx={3} fill="#FACC15" stroke="#0F172A" strokeWidth={2} />
      {/* Spilling Gold Coins */}
      <ellipse cx={-18} cy={20} rx={12} ry={6} fill="#FACC15" stroke="#0F172A" strokeWidth={2.5} />
      <ellipse cx={0} cy={22} rx={13} ry={6.5} fill="#FDE047" stroke="#0F172A" strokeWidth={2.5} />
      <ellipse cx={19} cy={19} rx={12} ry={6} fill="#FACC15" stroke="#0F172A" strokeWidth={2.5} />
      <ellipse cx={10} cy={13} rx={11} ry={5.5} fill="#FEF08A" stroke="#0F172A" strokeWidth={2.5} />
      {/* Sparkle */}
      <circle cx={14} cy={-6} r={5 * shine} fill="#FEF08A" opacity={shine} />
    </g>
  );
};

export const FishingNetProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  withTreasure?: boolean;
}> = ({ x, y, scale = 1, withTreasure = false }) => {
  const frame = useCurrentFrame();
  const sparkle = 0.75 + Math.sin(frame * 0.3) * 0.25;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Handle */}
      <line
        x1={-75}
        y1={-40}
        x2={25}
        y2={18}
        stroke="#78350F"
        strokeWidth={10}
        strokeLinecap="round"
      />
      {/* Net Bag */}
      <path
        d="M 10 10 C 16 62, 86 68, 96 14 Z"
        fill="rgba(226, 232, 240, 0.38)"
        stroke="#475569"
        strokeWidth={3.5}
      />
      {/* Net Mesh Lines */}
      <path d="M 28 14 L 40 50 M 52 14 L 58 54 M 76 14 L 72 48" stroke="#64748B" strokeWidth={2} />
      <path d="M 16 28 Q 54 38 92 28 M 24 44 Q 54 52 82 42" fill="none" stroke="#64748B" strokeWidth={2} />
      {/* Hoop */}
      <ellipse cx={53} cy={14} rx={44} ry={12} fill="none" stroke="#92400E" strokeWidth={6} />

      {/* Diamonds, Pearls & Gold inside net */}
      {withTreasure && (
        <g>
          <polygon
            points="36,12 46,2 56,12 46,24"
            fill="#38BDF8"
            stroke="#0F172A"
            strokeWidth={2.5}
          />
          <polygon
            points="60,14 70,4 80,14 70,26"
            fill="#A855F7"
            stroke="#0F172A"
            strokeWidth={2.5}
          />
          <circle cx={52} cy={26} r={8} fill="#F8FAFC" stroke="#0F172A" strokeWidth={2.5} />
          <circle cx={38} cy={26} r={7} fill="#FACC15" stroke="#0F172A" strokeWidth={2.5} />
          <circle cx={68} cy={27} r={7} fill="#FDE047" stroke="#0F172A" strokeWidth={2.5} />
          {/* Sparkle */}
          <g transform={`translate(54, -4) scale(${sparkle})`}>
            <path d="M 0 -10 L 2.5 -2.5 L 10 0 L 2.5 2.5 L 0 10 L -2.5 2.5 L -10 0 L -2.5 -2.5 Z" fill="#FEF08A" />
          </g>
        </g>
      )}
    </g>
  );
};

export const GoldenFishPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: GoldenFishState;
}> = ({ x, y, scale = 1.15, flip = false, state }) => {
  const frame = useCurrentFrame();
  const tailWag = Math.sin(frame * 0.35) * (state === 'swimming' ? 18 : 10);
  const floatY =
    state === 'gifting'
      ? Math.sin(frame * 0.2) * 8 - 18
      : Math.sin(frame * 0.16) * 5;
  const mouthOpen = state === 'pleading' ? Math.abs(Math.sin(frame * 0.35)) * 5 + 2 : 0;
  const blink = frame % 110 > 104 && state !== 'trapped';

  return (
    <g
      transform={`translate(${x}, ${y + floatY}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <defs>
        <linearGradient id="goldenFishBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Golden Aura */}
      <ellipse cx={0} cy={0} rx={68} ry={42} fill="rgba(250, 204, 21, 0.25)" />

      {/* Water Ripples */}
      {(state === 'swimming' || state === 'pleading' || state === 'gifting') && (
        <ellipse
          cx={0}
          cy={32}
          rx={66 + Math.sin(frame * 0.2) * 8}
          ry={12}
          fill="none"
          stroke="#BAE6FD"
          strokeWidth={3.5}
          opacity={0.75}
        />
      )}

      {/* Tail Fin */}
      <g transform={`translate(-38, 0) rotate(${tailWag})`}>
        <path
          d="M 0 0 L -34 -24 C -24 -8, -24 8, -34 24 Z"
          fill="#F59E0B"
          stroke="#0F172A"
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
      </g>

      {/* Top Dorsal Fin */}
      <path
        d="M -14 -24 C -8 -44, 16 -42, 22 -22 Z"
        fill="#FDE047"
        stroke="#0F172A"
        strokeWidth={3.5}
      />

      {/* Body */}
      <ellipse
        cx={4}
        cy={0}
        rx={46}
        ry={28}
        fill="url(#goldenFishBody)"
        stroke="#0F172A"
        strokeWidth={4}
      />

      {/* Scale details */}
      <path
        d="M -12 -10 Q -4 0 -12 10 M 2 -12 Q 10 0 2 12"
        fill="none"
        stroke="#B45309"
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.55}
      />

      {/* Side Fin */}
      <path
        d="M 2 6 C -8 18, 10 26, 18 12 Z"
        fill="#FEF08A"
        stroke="#0F172A"
        strokeWidth={3}
      />

      {/* Eye */}
      <circle cx={28} cy={-6} r={7.5} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.2} />
      {blink ? (
        <line x1={23} y1={-6} x2={33} y2={-6} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
      ) : (
        <circle cx={30} cy={-6} r={4} fill="#0F172A" />
      )}

      {/* Mouth */}
      {mouthOpen > 0 ? (
        <ellipse cx={44} cy={6} rx={4.5} ry={mouthOpen} fill="#991B1B" stroke="#0F172A" strokeWidth={2} />
      ) : (
        <path d="M 38 7 Q 44 11 49 6" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
      )}

      {/* Gift Pearl/Gem when gifting */}
      {state === 'gifting' && (
        <g transform="translate(56, 4)">
          <polygon points="0,-12 10,0 0,12 -10,0" fill="#38BDF8" stroke="#0F172A" strokeWidth={2.5} />
        </g>
      )}

      {/* Net lines if trapped */}
      {state === 'trapped' && (
        <g opacity={0.65}>
          <path d="M -32 -20 L 36 20 M -10 -26 L 44 8 M -36 10 L 26 -24" stroke="#334155" strokeWidth={2.5} />
        </g>
      )}
    </g>
  );
};

export const FishermanPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: FishermanState;
}> = ({ x, y, scale = 1.2, flip = false, state }) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.11) * 2.5;
  const blink = frame % 112 > 106 && state !== 'surprised';

  return (
    <g
      transform={`translate(${x}, ${y + breathe}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <ellipse cx={0} cy={126} rx={50} ry={13} fill="rgba(0,0,0,0.3)" />

      {/* Rolled-up Dhoti & Bare Feet */}
      <path
        d="M -24 54 L -22 96 L -4 96 L 0 70 L 4 96 L 22 96 L 24 54 Z"
        fill="#E2E8F0"
        stroke="#0F172A"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <rect x={-18} y={96} width={10} height={22} rx={4} fill="#FDBA74" stroke="#0F172A" strokeWidth={3} />
      <rect x={8} y={96} width={10} height={22} rx={4} fill="#FDBA74" stroke="#0F172A" strokeWidth={3} />

      {/* Humble Teal/Blue Shirt */}
      <path
        d="M -30 -12 C -36 22, -30 58, 0 60 C 30 58, 36 22, 30 -12 Z"
        fill="#0284C7"
        stroke="#0F172A"
        strokeWidth={4.5}
      />

      {/* Arms */}
      {state === 'releasing' ? (
        <path
          d="M 22 4 L 54 14 L 72 24"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : state === 'grateful' || state === 'happy' ? (
        <path
          d="M 20 8 L 36 -8 L 28 -22"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={13}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M -22 6 Q -28 28 -22 46"
          fill="none"
          stroke="#0369A1"
          strokeWidth={14}
          strokeLinecap="round"
        />
      )}

      {/* Head */}
      <g transform="translate(0, -44)">
        <circle cx={0} cy={0} r={28} fill="#FDBA74" stroke="#0F172A" strokeWidth={4.5} />

        {/* Straw Fisherman Hat */}
        <path
          d="M -42 -12 L 42 -12 L 22 -36 L -22 -36 Z"
          fill="#F59E0B"
          stroke="#0F172A"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <line x1={-46} y1={-12} x2={46} y2={-12} stroke="#78350F" strokeWidth={5} strokeLinecap="round" />

        {/* Eyes */}
        <circle cx={9} cy={-2} r={state === 'surprised' ? 7.5 : 6} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2} />
        {blink ? (
          <line x1={4} y1={-2} x2={14} y2={-2} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <circle cx={10.5} cy={-2} r={state === 'surprised' ? 3 : 3.5} fill="#0F172A" />
        )}

        {/* Eyebrows */}
        {state === 'sad' || state === 'tempted' ? (
          <path d="M 2 -11 Q 10 -16 17 -10" fill="none" stroke="#1E293B" strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <path d="M 2 -11 Q 10 -15 17 -11" fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Mouth */}
        {state === 'happy' || state === 'grateful' || state === 'releasing' ? (
          <path d="M 3 15 Q 10 21 17 14" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : state === 'surprised' ? (
          <circle cx={10} cy={16} r={5} fill="#991B1B" stroke="#0F172A" strokeWidth={2.5} />
        ) : (
          <path d="M 4 16 Q 10 12 16 16" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Tear of joy when grateful */}
        {state === 'grateful' && (
          <path d="M 6 5 Q 3 13 6 16 Q 9 13 6 5 Z" fill="#38BDF8" />
        )}
      </g>
    </g>
  );
};
