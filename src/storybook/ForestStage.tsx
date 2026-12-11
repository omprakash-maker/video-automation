import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { MoodKind } from '../types';

interface ForestStageProps {
  mood: MoodKind;
  cameraScale?: number;
  cameraX?: number;
  cameraY?: number;
  raceTrack?: boolean;
  children?: React.ReactNode;
}

const PALETTES: Record<
  MoodKind,
  { skyTop: string; skyBottom: string; sun: string; hillFar: string; hillNear: string; ground: string; path: string }
> = {
  sunny: {
    skyTop: '#0284C7',
    skyBottom: '#BAE6FD',
    sun: '#FDE047',
    hillFar: '#0EA5E9',
    hillNear: '#15803D',
    ground: '#22C55E',
    path: '#EAB308',
  },
  golden: {
    skyTop: '#7C2D12',
    skyBottom: '#FDBA74',
    sun: '#FEF08A',
    hillFar: '#9A3412',
    hillNear: '#166534',
    ground: '#15803D',
    path: '#D97706',
  },
  tense: {
    skyTop: '#1E293B',
    skyBottom: '#475569',
    sun: '#CBD5E1',
    hillFar: '#334155',
    hillNear: '#14532D',
    ground: '#166534',
    path: '#A16207',
  },
  night: {
    skyTop: '#020617',
    skyBottom: '#1E1B4B',
    sun: '#F8FAFC',
    hillFar: '#1E293B',
    hillNear: '#064E3B',
    ground: '#065F46',
    path: '#78350F',
  },
  drought: {
    skyTop: '#B45309',
    skyBottom: '#FDE68A',
    sun: '#FEF08A',
    hillFar: '#92400E',
    hillNear: '#78350F',
    ground: '#A16207',
    path: '#CA8A04',
  },
};

export const ForestStage: React.FC<ForestStageProps> = ({
  mood,
  cameraScale = 1,
  cameraX = 0,
  cameraY = 0,
  raceTrack = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const pal = PALETTES[mood] || PALETTES.sunny;
  const cloudDrift = (frame * 0.7) % 1300;
  const sway = Math.sin(frame * 0.05) * 6;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: pal.skyTop }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${cameraScale}) translate(${cameraX}px, ${cameraY}px)`,
          transformOrigin: 'center center',
        }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs>
            <linearGradient id={`sky-${mood}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={pal.skyTop} />
              <stop offset="100%" stopColor={pal.skyBottom} />
            </linearGradient>
          </defs>

          {/* Sky */}
          <rect width={1080} height={1920} fill={`url(#sky-${mood})`} />

          {/* Sun or Moon */}
          <circle cx={840} cy={320} r={110} fill={pal.sun} opacity={0.22} />
          <circle cx={840} cy={320} r={74} fill={pal.sun} opacity={0.95} />

          {/* Drifting Clouds */}
          <g transform={`translate(${cloudDrift - 220}, 240)`} opacity={mood === 'night' ? 0.25 : 0.85}>
            <ellipse cx={120} cy={40} rx={90} ry={38} fill="#FFFFFF" />
            <ellipse cx={180} cy={28} rx={65} ry={34} fill="#FFFFFF" />
            <ellipse cx={70} cy={46} rx={55} ry={28} fill="#FFFFFF" />
          </g>
          <g transform={`translate(${(cloudDrift + 560) % 1300 - 220}, 410)`} opacity={mood === 'night' ? 0.2 : 0.7}>
            <ellipse cx={100} cy={35} rx={75} ry={30} fill="#FFFFFF" />
            <ellipse cx={155} cy={26} rx={55} ry={26} fill="#FFFFFF" />
          </g>

          {/* Distant Mountains */}
          <path d="M 0 1040 L 220 760 L 480 990 L 760 720 L 1080 1010 L 1080 1200 L 0 1200 Z" fill={pal.hillFar} opacity={0.75} />

          {/* Rolling Forest Hills */}
          <path d="M 0 1120 Q 270 980 540 1110 T 1080 1090 L 1080 1920 L 0 1920 Z" fill={pal.hillNear} />

          {/* Stylized Forest Trees */}
          {[110, 320, 770, 960].map((tx, idx) => (
            <g key={tx} transform={`translate(${tx + (idx % 2 === 0 ? sway * 0.4 : -sway * 0.4)}, 960)`}>
              <rect x={-18} y={60} width={36} height={160} rx={8} fill="#78350F" />
              <circle cx={0} cy={30} r={84} fill={idx % 2 === 0 ? '#15803D' : '#166534'} />
              <circle cx={-48} cy={70} r={58} fill="#14532D" />
              <circle cx={48} cy={70} r={58} fill="#14532D" />
            </g>
          ))}

          {/* Foreground Ground */}
          <rect x={0} y={1220} width={1080} height={700} fill={pal.ground} />

          {/* Dirt/Race Path */}
          <path d="M 0 1280 Q 540 1240 1080 1280 L 1080 1440 Q 540 1390 0 1440 Z" fill={pal.path} opacity={0.92} />

          {/* Animated Race Track Lanes when in race flashback */}
          {raceTrack && (
            <g>
              {Array.from({ length: 12 }).map((_, i) => {
                const offset = ((i * 110 - frame * 18) % 1320 + 1320) % 1320 - 120;
                return (
                  <rect
                    key={i}
                    x={offset}
                    y={1335}
                    width={56}
                    height={14}
                    rx={7}
                    fill="#FEF08A"
                    opacity={0.85}
                  />
                );
              })}
            </g>
          )}

          {/* Fireflies / Golden Dust Particles */}
          {[140, 310, 490, 670, 860, 970].map((px, i) => {
            const py = 580 + ((i * 130 + frame * (1.2 + i * 0.2)) % 620);
            const alpha = 0.35 + 0.45 * Math.abs(Math.sin(frame * 0.08 + i));
            return <circle key={px} cx={px + Math.sin(frame * 0.04 + i) * 20} cy={py} r={6} fill="#FDE047" opacity={alpha} />;
          })}

          {children}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
