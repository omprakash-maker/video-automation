import React from 'react';
import { useCurrentFrame } from 'remotion';
import { AntsState, CrittersState, GrasshopperState } from '../types';

export const WinterSnowOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const flakes = Array.from({ length: 28 }).map((_, i) => {
    const startX = (i * 137) % 1080;
    const speed = 2.2 + (i % 4) * 0.8;
    const y = ((frame * speed + i * 95) % 1920);
    const drift = Math.sin(frame * 0.05 + i) * 18;
    const r = 4 + (i % 4) * 2;
    return { x: startX + drift, y, r, opacity: 0.55 + (i % 3) * 0.15 };
  });

  return (
    <g>
      {flakes.map((f, idx) => (
        <circle key={idx} cx={f.x} cy={f.y} r={f.r} fill="#F8FAFC" opacity={f.opacity} />
      ))}
    </g>
  );
};

export const FoodPileProp: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={28} rx={78} ry={14} fill="rgba(0,0,0,0.24)" />
      {/* Golden Grain Mound */}
      <path
        d="M -68 24 C -54 -22, 54 -22, 68 24 Z"
        fill="#F59E0B"
        stroke="#0F172A"
        strokeWidth={3.5}
      />
      <path d="M -38 14 Q 0 -6 38 14" fill="none" stroke="#FDE047" strokeWidth={3} strokeLinecap="round" />
      {/* Red Apples & Mango */}
      <circle cx={-26} cy={14} r={14} fill="#EF4444" stroke="#0F172A" strokeWidth={3} />
      <circle cx={-22} cy={9} r={3.5} fill="#FCA5A5" />
      <circle cx={26} cy={16} r={13} fill="#EF4444" stroke="#0F172A" strokeWidth={3} />
      <ellipse cx={2} cy={18} rx={15} ry={11} fill="#FACC15" stroke="#0F172A" strokeWidth={3} />
      {/* Leaf */}
      <path d="M -26 0 Q -18 -10 -12 -2" fill="#22C55E" stroke="#0F172A" strokeWidth={2} />
    </g>
  );
};

export const GrasshopperPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: GrasshopperState;
}> = ({ x, y, scale = 1.2, flip = false, state }) => {
  const frame = useCurrentFrame();
  const isCold = state === 'cold' || state === 'pleading';
  const shiver = isCold ? Math.sin(frame * 1.2) * 3.5 : 0;
  const bob = state === 'singing' || state === 'happy' ? Math.sin(frame * 0.2) * 5 : Math.sin(frame * 0.1) * 2;
  const noteFloat = (frame * 1.5) % 45;
  const blink = frame % 112 > 106 && state !== 'surprised' && state !== 'cold';

  return (
    <g
      transform={`translate(${x + shiver}, ${y + bob}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <ellipse cx={0} cy={88} rx={56} ry={14} fill="rgba(0,0,0,0.28)" />

      {/* Hind Jumping Legs */}
      <path
        d="M -24 30 L -54 -14 L -40 76 L -50 82"
        fill="none"
        stroke="#15803D"
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M -24 30 L -54 -14 L -40 76"
        fill="none"
        stroke="#4ADE80"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Front & Mid Legs */}
      <path d="M 10 42 L 16 82 L 24 84" fill="none" stroke="#166534" strokeWidth={8} strokeLinecap="round" />
      <path d="M -4 44 L -6 84 L 2 86" fill="none" stroke="#166534" strokeWidth={8} strokeLinecap="round" />

      {/* Grasshopper Body / Thorax & Abdomen */}
      <ellipse
        cx={-18}
        cy={26}
        rx={42}
        ry={18}
        transform="rotate(-18, -18, 26)"
        fill={isCold ? '#4ADE80' : '#22C55E'}
        stroke="#0F172A"
        strokeWidth={4}
      />
      {/* Leaf Wing */}
      <path
        d="M -52 38 C -30 8, 8 4, 16 20 C 4 36, -32 46, -52 38 Z"
        fill="#86EFAC"
        stroke="#0F172A"
        strokeWidth={3.5}
      />

      {/* Arms */}
      {state === 'singing' ? (
        <g>
          <path d="M 12 10 L 34 22 L 48 8" fill="none" stroke="#22C55E" strokeWidth={9} strokeLinecap="round" />
          {/* Little Leaf Guitar / Flute */}
          <ellipse cx={46} cy={12} rx={16} ry={9} transform="rotate(-25, 46, 12)" fill="#D97706" stroke="#0F172A" strokeWidth={2.5} />
          <line x1={32} y1={20} x2={60} y2={4} stroke="#78350F" strokeWidth={4} strokeLinecap="round" />
          {/* Floating Musical Notes */}
          <g transform={`translate(56, ${-26 - noteFloat * 0.6})`} opacity={1 - noteFloat / 45}>
            <circle cx={0} cy={0} r={5} fill="#FACC15" stroke="#0F172A" strokeWidth={2} />
            <path d="M 4 0 L 4 -16 L 14 -12" fill="none" stroke="#FACC15" strokeWidth={3} strokeLinecap="round" />
          </g>
        </g>
      ) : state === 'sharing' ? (
        <g>
          <path d="M 12 10 L 44 12" fill="none" stroke="#22C55E" strokeWidth={9} strokeLinecap="round" />
          {/* Holding Red Apple / Grain to share */}
          <circle cx={54} cy={12} r={12} fill="#EF4444" stroke="#0F172A" strokeWidth={2.8} />
          <circle cx={58} cy={8} r={3} fill="#FCA5A5" />
        </g>
      ) : state === 'pleading' || state === 'grateful' ? (
        <path d="M 12 12 L 36 2 L 44 -8" fill="none" stroke="#22C55E" strokeWidth={9} strokeLinecap="round" />
      ) : (
        <path d="M 12 14 Q 24 28 18 40" fill="none" stroke="#16A34A" strokeWidth={9} strokeLinecap="round" />
      )}

      {/* Head */}
      <g transform="translate(18, -16)">
        {/* Antennae */}
        <path d="M -2 -22 Q -12 -52 -28 -58" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        <path d="M 8 -22 Q 16 -52 32 -54" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />

        <circle cx={0} cy={0} r={24} fill="#4ADE80" stroke="#0F172A" strokeWidth={4} />

        {/* Eyes */}
        <circle cx={9} cy={-4} r={state === 'surprised' ? 8 : 6.5} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.2} />
        {blink ? (
          <line x1={4} y1={-4} x2={14} y2={-4} stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <circle cx={11} cy={-4} r={state === 'surprised' ? 3 : 3.8} fill="#0F172A" />
        )}

        {/* Eyebrows */}
        {isCold ? (
          <path d="M 2 -14 Q 9 -19 16 -12" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <path d="M 2 -13 Q 9 -17 16 -13" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Mouth */}
        {state === 'singing' || state === 'happy' || state === 'kind' || state === 'sharing' ? (
          <path d="M 4 10 Q 11 17 18 10" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : state === 'surprised' ? (
          <circle cx={12} cy={11} r={4.5} fill="#991B1B" stroke="#0F172A" strokeWidth={2} />
        ) : (
          <path d="M 4 12 Q 10 8 16 12" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Tear when grateful */}
        {state === 'grateful' && (
          <path d="M 6 4 Q 3 11 6 14 Q 9 11 6 4 Z" fill="#38BDF8" />
        )}
      </g>
    </g>
  );
};

const SingleAnt: React.FC<{
  dx: number;
  dy: number;
  scale?: number;
  state: AntsState;
}> = ({ dx, dy, scale = 1, state }) => {
  const frame = useCurrentFrame();
  const walk = state === 'working' ? Math.abs(Math.sin(frame * 0.35 + dx)) * -6 : 0;

  return (
    <g transform={`translate(${dx}, ${dy + walk}) scale(${scale})`}>
      <ellipse cx={0} cy={38} rx={30} ry={8} fill="rgba(0,0,0,0.22)" />
      {/* 3 Segmented Ant Body */}
      <ellipse cx={-20} cy={16} rx={15} ry={12} fill="#7F1D1D" stroke="#0F172A" strokeWidth={3} />
      <ellipse cx={0} cy={10} rx={11} ry={9} fill="#991B1B" stroke="#0F172A" strokeWidth={3} />
      {/* Legs */}
      <path d="M -14 20 L -20 36 M 0 18 L 0 36 M 12 18 L 18 36" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
      {/* Head */}
      <g transform="translate(18, 2)">
        <path d="M 0 -10 L -6 -22 M 6 -10 L 12 -22" stroke="#0F172A" strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={0} cy={0} r={13} fill="#B91C1C" stroke="#0F172A" strokeWidth={3} />
        <circle cx={4} cy={-3} r={3.8} fill="#FFFFFF" stroke="#0F172A" strokeWidth={1.5} />
        <circle cx={5} cy={-3} r={2} fill="#0F172A" />
        {state === 'mocking' ? (
          <path d="M 2 5 Q 6 9 10 5" fill="none" stroke="#0F172A" strokeWidth={2} strokeLinecap="round" />
        ) : state === 'refusing' ? (
          <path d="M 2 7 Q 6 3 10 7" fill="none" stroke="#0F172A" strokeWidth={2} strokeLinecap="round" />
        ) : (
          <path d="M 2 5 L 9 5" stroke="#0F172A" strokeWidth={2} strokeLinecap="round" />
        )}
      </g>
      {/* Carrying golden grain when working */}
      {state === 'working' && (
        <ellipse cx={4} cy={-12} rx={14} ry={8} fill="#FACC15" stroke="#0F172A" strokeWidth={2.5} />
      )}
    </g>
  );
};

export const AntsGroupPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: AntsState;
}> = ({ x, y, scale = 1.25, flip = false, state }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      <SingleAnt dx={-38} dy={10} scale={0.9} state={state} />
      <SingleAnt dx={18} dy={0} scale={1.05} state={state} />
      <SingleAnt dx={68} dy={14} scale={0.88} state={state} />
    </g>
  );
};

export const CrittersGroupPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: CrittersState;
}> = ({ x, y, scale = 1.15, flip = false, state }) => {
  const frame = useCurrentFrame();
  const hop = state === 'bringing' || state === 'happy' ? Math.abs(Math.sin(frame * 0.3)) * -8 : 0;

  return (
    <g transform={`translate(${x}, ${y + hop}) scale(${flip ? -scale : scale}, ${scale})`}>
      {/* Cute Little Squirrel */}
      <g transform="translate(-32, 0)">
        <ellipse cx={0} cy={46} rx={32} ry={8} fill="rgba(0,0,0,0.22)" />
        {/* Fluffy Tail */}
        <path
          d="M -14 26 C -48 18, -50 -28, -22 -24 C -10 -22, -16 6, -8 18 Z"
          fill="#D97706"
          stroke="#0F172A"
          strokeWidth={3.5}
        />
        <ellipse cx={0} cy={18} rx={18} ry={22} fill="#F59E0B" stroke="#0F172A" strokeWidth={3.5} />
        <circle cx={6} cy={-12} r={16} fill="#F59E0B" stroke="#0F172A" strokeWidth={3.5} />
        {/* Ear */}
        <polygon points="-4,-24 2,-36 8,-24" fill="#B45309" stroke="#0F172A" strokeWidth={2.5} />
        <circle cx={12} cy={-14} r={4.5} fill="#FFFFFF" stroke="#0F172A" strokeWidth={1.8} />
        <circle cx={13} cy={-14} r={2.4} fill="#0F172A" />
        {/* Gift Apple when gifting/bringing */}
        {(state === 'bringing' || state === 'gifting') && (
          <circle cx={28} cy={8} r={11} fill="#EF4444" stroke="#0F172A" strokeWidth={2.5} />
        )}
      </g>

      {/* Cute Little Mouse */}
      <g transform="translate(46, 14)">
        <ellipse cx={0} cy={32} rx={24} ry={7} fill="rgba(0,0,0,0.22)" />
        <ellipse cx={0} cy={14} rx={18} ry={14} fill="#94A3B8" stroke="#0F172A" strokeWidth={3.5} />
        <circle cx={12} cy={0} r={13} fill="#CBD5E1" stroke="#0F172A" strokeWidth={3.5} />
        <circle cx={2} cy={-12} r={8} fill="#F472B6" stroke="#0F172A" strokeWidth={2.5} />
        <circle cx={16} cy={-3} r={3.5} fill="#0F172A" />
        {(state === 'bringing' || state === 'gifting') && (
          <ellipse cx={30} cy={6} rx={10} ry={7} fill="#FACC15" stroke="#0F172A" strokeWidth={2.5} />
        )}
      </g>
    </g>
  );
};
