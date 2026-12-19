import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ElderState, OrphanState } from '../types';

export const WorkshopProp: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const lanternGlow = 0.65 + Math.sin(frame * 0.15) * 0.25;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={75} rx={110} ry={16} fill="rgba(0,0,0,0.3)" />
      {/* Workbench Table */}
      <rect x={-95} y={0} width={190} height={70} rx={6} fill="#78350F" stroke="#0F172A" strokeWidth={4} />
      {/* Legs */}
      <rect x={-85} y={70} width={18} height={40} fill="#451A03" stroke="#0F172A" strokeWidth={3} />
      <rect x={67} y={70} width={18} height={40} fill="#451A03" stroke="#0F172A" strokeWidth={3} />
      {/* Anvil / Tools on table */}
      <path d="M -60 0 L -30 0 L -25 -25 L -70 -25 Z" fill="#334155" stroke="#0F172A" strokeWidth={3} />
      <rect x={0} y={-18} width={30} height={18} fill="#94A3B8" stroke="#0F172A" strokeWidth={2.5} />
      {/* Lantern */}
      <g transform="translate(50, -40)">
        <circle cx={0} cy={10} r={28} fill={`rgba(245, 158, 11, ${lanternGlow * 0.45})`} />
        <rect x={-12} y={-10} width={24} height={35} rx={4} fill="#F59E0B" stroke="#0F172A" strokeWidth={3} />
        <path d="M -8 -10 L 0 -22 L 8 -10" fill="none" stroke="#78350F" strokeWidth={3} />
      </g>
    </g>
  );
};

export const MedicineLedgerProp: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const shine = 0.7 + Math.sin(frame * 0.2) * 0.3;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={20} rx={45} ry={10} fill="rgba(0,0,0,0.25)" />
      {/* Open Leather Ledger */}
      <path d="M -40 -20 L 0 -15 L 40 -20 L 38 18 L 0 22 L -38 18 Z" fill="#78350F" stroke="#0F172A" strokeWidth={3.5} />
      {/* Pages */}
      <path d="M -36 -17 L -2 -13 L -2 19 L -34 15 Z" fill="#FEF3C7" stroke="#0F172A" strokeWidth={2} />
      <path d="M 36 -17 L 2 -13 L 2 19 L 34 15 Z" fill="#FEF3C7" stroke="#0F172A" strokeWidth={2} />
      {/* Red Cross Medical Stamp */}
      <rect x={12} y={-4} width={12} height={4} fill="#DC2626" />
      <rect x={16} y={-8} width={4} height={12} fill="#DC2626" />
      {/* Text lines */}
      <line x1={-30} y1={-8} x2={-8} y2={-8} stroke="#451A03" strokeWidth={2} />
      <line x1={-30} y1={0} x2={-12} y2={0} stroke="#451A03" strokeWidth={2} />
      <line x1={-30} y1={8} x2={-6} y2={8} stroke="#451A03" strokeWidth={2} />
      {/* Sparkle */}
      <circle cx={-18} cy={-12} r={4 * shine} fill="#FACC15" />
    </g>
  );
};

export const ElderPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: ElderState;
}> = ({ x, y, scale = 1.2, flip = false, state }) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.1) * 2;
  const cryShake = state === 'crying' ? Math.sin(frame * 0.45) * 2.5 : 0;
  const blink = frame % 115 > 109 && state !== 'crying';

  return (
    <g
      transform={`translate(${x + cryShake}, ${y + breathe}) scale(${flip ? -scale : scale}, ${scale})`}
    >
      <ellipse cx={0} cy={128} rx={52} ry={14} fill="rgba(0,0,0,0.3)" />

      {/* Dark Trouser / Dhoti */}
      <rect x={-22} y={64} width={18} height={56} rx={5} fill="#1E293B" stroke="#0F172A" strokeWidth={3.5} />
      <rect x={4} y={64} width={18} height={56} rx={5} fill="#0F172A" stroke="#0F172A" strokeWidth={3.5} />
      <ellipse cx={-13} cy={120} rx={13} ry={7} fill="#451A03" />
      <ellipse cx={13} cy={120} rx={13} ry={7} fill="#451A03" />

      {/* Rough Craftsman Vest & Shirt */}
      <path
        d="M -34 -12 C -40 24, -34 66, 0 68 C 34 66, 40 24, 34 -12 Z"
        fill="#78350F"
        stroke="#0F172A"
        strokeWidth={4.5}
      />
      {/* Leather Apron */}
      <path
        d="M -22 10 L 22 10 L 26 66 L -26 66 Z"
        fill="#451A03"
        stroke="#0F172A"
        strokeWidth={3}
      />

      {/* Arms */}
      {state === 'stern' ? (
        <path
          d="M -26 6 L -10 26 L 10 26 L 26 6"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={13}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : state === 'crying' ? (
        <g>
          {/* Hands covering face / holding book */}
          <path
            d="M -22 8 L -8 -18 L 10 -18 L 22 8"
            fill="none"
            stroke="#FDBA74"
            strokeWidth={13}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Small ledger in hand */}
          <rect x={-16} y={-32} width={32} height={20} rx={3} fill="#9A3412" stroke="#0F172A" strokeWidth={2.5} />
        </g>
      ) : state === 'working' ? (
        <path
          d="M 22 4 L 46 18 L 54 35"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={13}
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M 22 4 L 44 14 L 38 32"
          fill="none"
          stroke="#FDBA74"
          strokeWidth={13}
          strokeLinecap="round"
        />
      )}

      {/* Head */}
      <g transform="translate(0, -44)">
        <circle cx={0} cy={0} r={29} fill="#FDBA74" stroke="#0F172A" strokeWidth={4.5} />

        {/* Grey Hair and Beard */}
        <path
          d="M -29 -8 C -33 -38, 33 -38, 29 -8 C 22 -14, 14 -10, 8 -18 C -2 -10, -14 -16, -29 -8 Z"
          fill="#94A3B8"
          stroke="#0F172A"
          strokeWidth={3.5}
        />
        {/* Long Grey Beard */}
        <path
          d="M -26 10 C -28 36, 0 46, 0 46 C 0 46, 28 36, 26 10 Z"
          fill="#CBD5E1"
          stroke="#0F172A"
          strokeWidth={3.5}
        />

        {/* Wrinkles */}
        <path d="M -12 -16 Q 0 -22 12 -16 M -10 -12 Q 0 -17 10 -12" fill="none" stroke="#EA580C" strokeWidth={2} opacity={0.7} />

        {/* Eyes */}
        <circle cx={9} cy={-2} r={state === 'crying' ? 5 : 6} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2} />
        {blink || state === 'crying' ? (
          <path d="M 4 -2 Q 9 3 14 -2" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : (
          <circle cx={10.5} cy={-2} r={3.5} fill="#0F172A" />
        )}

        {/* Eyebrows */}
        {state === 'stern' ? (
          <path d="M 2 -14 L 17 -8" fill="none" stroke="#1E293B" strokeWidth={4} strokeLinecap="round" />
        ) : state === 'crying' ? (
          <path d="M 2 -10 Q 9 -17 17 -10" fill="none" stroke="#1E293B" strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <path d="M 2 -11 Q 9 -15 16 -11" fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Mouth */}
        {state === 'kind' ? (
          <path d="M 4 16 Q 10 22 16 16" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        ) : state === 'crying' ? (
          <ellipse cx={10} cy={18} rx={5} ry={4} fill="#991B1B" stroke="#0F172A" strokeWidth={2} />
        ) : (
          <path d="M 4 17 Q 10 13 16 17" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
        )}

        {/* Tear drops when crying */}
        {state === 'crying' && (
          <>
            <path d="M 5 4 Q 2 12 5 16 Q 8 12 5 4 Z" fill="#38BDF8" />
            <path d="M 14 5 Q 11 13 14 17 Q 17 13 14 5 Z" fill="#38BDF8" />
          </>
        )}
      </g>
    </g>
  );
};

export const OrphanPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  state: OrphanState;
}> = ({ x, y, scale = 1.0, flip = false, state }) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.12) * 2;
  const blink = frame % 110 > 104;

  return (
    <g transform={`translate(${x}, ${y + breathe}) scale(${flip ? -scale : scale}, ${scale})`}>
      <ellipse cx={0} cy={110} rx={38} ry={10} fill="rgba(0,0,0,0.25)" />

      {/* Legs */}
      <rect x={-14} y={50} width={12} height={52} rx={4} fill="#475569" stroke="#0F172A" strokeWidth={3} />
      <rect x={4} y={50} width={12} height={52} rx={4} fill="#334155" stroke="#0F172A" strokeWidth={3} />
      <ellipse cx={-8} cy={102} rx={10} ry={6} fill="#451A03" />
      <ellipse cx={10} cy={102} rx={10} ry={6} fill="#451A03" />

      {/* Simple Tunic */}
      <path
        d="M -24 -6 C -28 20, -24 54, 0 56 C 24 54, 28 20, 24 -6 Z"
        fill="#0284C7"
        stroke="#0F172A"
        strokeWidth={4}
      />

      {/* Arms */}
      {state === 'sick' || state === 'sad' ? (
        <path d="M -16 6 L 4 22 L 18 16" fill="none" stroke="#FDBA74" strokeWidth={11} strokeLinecap="round" />
      ) : (
        <path d="M 14 8 L 32 -6 L 24 -20" fill="none" stroke="#FDBA74" strokeWidth={11} strokeLinecap="round" />
      )}

      {/* Head */}
      <g transform="translate(0, -36)">
        <circle cx={0} cy={0} r={24} fill="#FDBA74" stroke="#0F172A" strokeWidth={4} />

        {/* Messy Boy Hair */}
        <path
          d="M -24 -6 C -28 -28, 28 -28, 24 -6 C 18 -12, 10 -8, 4 -15 C -4 -8, -12 -12, -24 -6 Z"
          fill="#451A03"
          stroke="#0F172A"
          strokeWidth={3}
        />

        {/* Eyes */}
        <circle cx={7} cy={-2} r={5} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2} />
        {blink ? (
          <line x1={3} y1={-2} x2={11} y2={-2} stroke="#0F172A" strokeWidth={2.5} strokeLinecap="round" />
        ) : (
          <circle cx={8.5} cy={-2} r={3} fill="#0F172A" />
        )}

        {/* Eyebrows */}
        {state === 'sad' || state === 'sick' ? (
          <path d="M 1 -9 Q 7 -14 14 -8" fill="none" stroke="#451A03" strokeWidth={2.8} strokeLinecap="round" />
        ) : (
          <path d="M 1 -9 Q 7 -12 13 -9" fill="none" stroke="#451A03" strokeWidth={2.8} strokeLinecap="round" />
        )}

        {/* Mouth */}
        {state === 'healed' || state === 'grateful' ? (
          <path d="M 3 12 Q 8 17 13 12" fill="none" stroke="#0F172A" strokeWidth={2.5} strokeLinecap="round" />
        ) : (
          <path d="M 3 13 Q 8 9 13 13" fill="none" stroke="#0F172A" strokeWidth={2.5} strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};
