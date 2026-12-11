import React from 'react';
import { useCurrentFrame } from 'remotion';
import { RabbitState, TortoiseState } from '../types';

export const FinishLine: React.FC<{ x?: number; y?: number }> = ({ x = 540, y = 1230 }) => {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-260} y={-230} width={16} height={240} rx={6} fill="#78350F" stroke="#0F172A" strokeWidth={4} />
      <rect x={244} y={-230} width={16} height={240} rx={6} fill="#78350F" stroke="#0F172A" strokeWidth={4} />
      <rect x={-260} y={-220} width={520} height={44} rx={8} fill="#FFFFFF" stroke="#0F172A" strokeWidth={4} />
      {Array.from({ length: 13 }).map((_, i) => (
        <rect
          key={i}
          x={-258 + i * 40}
          y={i % 2 === 0 ? -218 : -198}
          width={38}
          height={20}
          fill="#0F172A"
        />
      ))}
      <line x1={-250} y1={18} x2={250} y2={18} stroke="#F8FAFC" strokeWidth={10} strokeDasharray="18 14" />
    </g>
  );
};

export const RabbitPuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  state: RabbitState;
}> = ({ x, y, scale = 1.22, state }) => {
  const frame = useCurrentFrame();
  const isRunning = state === 'running';
  const hop = isRunning ? Math.abs(Math.sin(frame * 0.45)) * -42 : Math.sin(frame * 0.1) * 4;
  const earTwitch = isRunning
    ? -20 + Math.sin(frame * 0.45) * 10
    : state === 'asking'
      ? Math.sin(frame * 0.25) * 6
      : Math.sin(frame * 0.08) * 2;
  const nodY = state === 'nodding' ? Math.sin(frame * 0.35) * 8 : 0;
  const mouthOpen = state === 'asking' || state === 'nodding' ? Math.abs(Math.sin(frame * 0.3)) * 8 : 0;
  const blink = frame % 110 > 104;

  return (
    <g transform={`translate(${x}, ${y + hop}) scale(${scale})`}>
      <ellipse cx={0} cy={132 - hop * 0.4} rx={75} ry={18} fill="rgba(0,0,0,0.28)" />
      {/* Tail */}
      <circle cx={-56} cy={72} r={20} fill="#FFFFFF" stroke="#0F172A" strokeWidth={4} />
      {/* Body */}
      <ellipse cx={0} cy={45} rx={56} ry={76} fill="#F8FAFC" stroke="#0F172A" strokeWidth={5} />
      <ellipse cx={0} cy={55} rx={34} ry={50} fill="#E2E8F0" />
      {/* Feet */}
      <ellipse cx={-28} cy={118} rx={26} ry={14} fill="#F8FAFC" stroke="#0F172A" strokeWidth={4} />
      <ellipse cx={28} cy={118} rx={26} ry={14} fill="#F8FAFC" stroke="#0F172A" strokeWidth={4} />

      <g transform={`translate(0, ${-55 + nodY})`}>
        <g transform={`rotate(${-12 + earTwitch}, -22, -35)`}>
          <ellipse cx={-24} cy={-85} rx={16} ry={52} fill="#F8FAFC" stroke="#0F172A" strokeWidth={5} />
          <ellipse cx={-24} cy={-82} rx={8} ry={34} fill="#FDA4AF" />
        </g>
        <g transform={`rotate(${12 - earTwitch}, 22, -35)`}>
          <ellipse cx={24} cy={-85} rx={16} ry={52} fill="#F8FAFC" stroke="#0F172A" strokeWidth={5} />
          <ellipse cx={24} cy={-82} rx={8} ry={34} fill="#FDA4AF" />
        </g>

        <circle cx={0} cy={0} r={48} fill="#F8FAFC" stroke="#0F172A" strokeWidth={5} />

        {state === 'reflective' || blink ? (
          <>
            <path d="M -26 -8 Q -16 -2 -6 -8" fill="none" stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
            <path d="M 6 -8 Q 16 -2 26 -8" fill="none" stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={-18} cy={-10} r={7} fill="#0F172A" />
            <circle cx={18} cy={-10} r={7} fill="#0F172A" />
            <circle cx={-16} cy={-12} r={2.5} fill="#FFFFFF" />
            <circle cx={20} cy={-12} r={2.5} fill="#FFFFFF" />
          </>
        )}

        <polygon points="-7,4 7,4 0,12" fill="#FB7185" />

        {mouthOpen > 1 ? (
          <ellipse cx={0} cy={20} rx={8} ry={4 + mouthOpen * 0.5} fill="#9F1239" />
        ) : (
          <path d="M -10 18 Q 0 22 10 18" fill="none" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};

export const TortoisePuppet: React.FC<{
  x: number;
  y: number;
  scale?: number;
  state: TortoiseState;
}> = ({ x, y, scale = 1.22, state }) => {
  const frame = useCurrentFrame();
  const bounce =
    state === 'celebrating'
      ? Math.abs(Math.sin(frame * 0.22)) * -18
      : state === 'walking'
        ? Math.abs(Math.sin(frame * 0.25)) * -6
        : Math.sin(frame * 0.1) * 3;
  const legSwing = state === 'walking' ? Math.sin(frame * 0.35) * 10 : 0;
  const mouthOpen = state === 'smiling' ? Math.abs(Math.sin(frame * 0.25)) * 5 : 0;
  const blink = frame % 125 > 119;

  return (
    <g transform={`translate(${x}, ${y + bounce}) scale(${scale})`}>
      <ellipse cx={0} cy={78} rx={86} ry={18} fill="rgba(0,0,0,0.28)" />
      <rect x={-55 + legSwing} y={32} width={26} height={38} rx={12} fill="#4ADE80" stroke="#0F172A" strokeWidth={4} />
      <rect x={28 - legSwing} y={32} width={26} height={38} rx={12} fill="#4ADE80" stroke="#0F172A" strokeWidth={4} />

      <path d="M -78 35 C -78 -48, 78 -48, 78 35 Z" fill="#15803D" stroke="#0F172A" strokeWidth={5} />
      <path d="M -45 35 L -28 -18 L 28 -18 L 45 35" fill="none" stroke="#86EFAC" strokeWidth={4} />
      <line x1={0} y1={-28} x2={0} y2={35} stroke="#86EFAC" strokeWidth={4} />

      <circle cx={68} cy={12} r={18} fill="#FACC15" stroke="#0F172A" strokeWidth={4} />
      <text x={68} y={19} textAnchor="middle" fontSize={18} fontWeight={700} fill="#0F172A">
        1
      </text>

      <g transform="translate(-88, -6)">
        <circle cx={0} cy={0} r={34} fill="#4ADE80" stroke="#0F172A" strokeWidth={5} />
        {blink ? (
          <path d="M -16 -8 Q -10 -4 -4 -8" fill="none" stroke="#0F172A" strokeWidth={3.5} strokeLinecap="round" />
        ) : (
          <>
            <circle cx={-10} cy={-8} r={6} fill="#0F172A" />
            <circle cx={-8} cy={-10} r={2} fill="#FFFFFF" />
          </>
        )}
        {state === 'surprised' || state === 'listening' ? (
          <circle cx={-10} cy={12} r={5} fill="#0F172A" />
        ) : (
          <path
            d={`M -20 10 Q -8 ${18 + mouthOpen} 6 10`}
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

export const DeerPuppet: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 0.95,
}) => {
  const frame = useCurrentFrame();
  const bounce = Math.abs(Math.sin(frame * 0.2 + 1)) * -12;
  return (
    <g transform={`translate(${x}, ${y + bounce}) scale(${scale})`}>
      <ellipse cx={0} cy={95} rx={50} ry={12} fill="rgba(0,0,0,0.22)" />
      <rect x={-26} y={40} width={14} height={50} rx={6} fill="#D97706" stroke="#0F172A" strokeWidth={3.5} />
      <rect x={12} y={40} width={14} height={50} rx={6} fill="#D97706" stroke="#0F172A" strokeWidth={3.5} />
      <ellipse cx={0} cy={30} rx={42} ry={28} fill="#F59E0B" stroke="#0F172A" strokeWidth={4} />
      <g transform="translate(-25, -25)">
        <circle cx={0} cy={0} r={26} fill="#F59E0B" stroke="#0F172A" strokeWidth={4} />
        <path d="M -8 -24 L -16 -46 M -12 -36 L -24 -40" stroke="#78350F" strokeWidth={4} strokeLinecap="round" />
        <path d="M 8 -24 L 16 -46 M 12 -36 L 24 -40" stroke="#78350F" strokeWidth={4} strokeLinecap="round" />
        <circle cx={-8} cy={-4} r={4.5} fill="#0F172A" />
        <path d="M -12 10 Q -4 16 4 10" fill="none" stroke="#0F172A" strokeWidth={3} strokeLinecap="round" />
      </g>
    </g>
  );
};

export const BirdPuppet: React.FC<{ x: number; y: number; color?: string }> = ({
  x,
  y,
  color = '#38BDF8',
}) => {
  const frame = useCurrentFrame();
  const flap = Math.sin(frame * 0.45) * 18;
  const hover = Math.sin(frame * 0.15) * 10;
  return (
    <g transform={`translate(${x}, ${y + hover})`}>
      <ellipse cx={0} cy={0} rx={22} ry={16} fill={color} stroke="#0F172A" strokeWidth={3.5} />
      <path d={`M -6 -6 Q -24 ${-26 + flap} -34 ${-8 + flap}`} fill={color} stroke="#0F172A" strokeWidth={3.5} />
      <polygon points="18,-4 30,0 18,5" fill="#FACC15" stroke="#0F172A" strokeWidth={2.5} />
      <circle cx={8} cy={-4} r={3.5} fill="#0F172A" />
    </g>
  );
};
