import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { MoodKind } from '../types';

interface ForestStageProps {
  mood: MoodKind;
  cameraScale?: number;
  cameraX?: number;
  cameraY?: number;
  cameraRotate?: number;
  raceTrack?: boolean;
  showRiver?: boolean;
  storm?: boolean;
  suspense?: number;
  children?: React.ReactNode;
}

const PALETTES: Record<
  MoodKind,
  {
    skyTop: string;
    skyMid: string;
    skyBottom: string;
    sun: string;
    hillFar: string;
    hillMid: string;
    hillNear: string;
    trunk: string;
    leafLight: string;
    leafDark: string;
    ground: string;
    groundDark: string;
    path: string;
  }
> = {
  sunny: {
    skyTop: '#0369A1',
    skyMid: '#38BDF8',
    skyBottom: '#E0F2FE',
    sun: '#FEF08A',
    hillFar: '#0284C7',
    hillMid: '#0F766E',
    hillNear: '#15803D',
    trunk: '#78350F',
    leafLight: '#22C55E',
    leafDark: '#14532D',
    ground: '#16A34A',
    groundDark: '#14532D',
    path: '#D97706',
  },
  golden: {
    skyTop: '#7C2D12',
    skyMid: '#EA580C',
    skyBottom: '#FDE68A',
    sun: '#FEF9C3',
    hillFar: '#9A3412',
    hillMid: '#78350F',
    hillNear: '#166534',
    trunk: '#451A03',
    leafLight: '#65A30D',
    leafDark: '#14532D',
    ground: '#15803D',
    groundDark: '#052E16',
    path: '#B45309',
  },
  tense: {
    skyTop: '#0F172A',
    skyMid: '#1E293B',
    skyBottom: '#475569',
    sun: '#CBD5E1',
    hillFar: '#1E293B',
    hillMid: '#0F172A',
    hillNear: '#064E3B',
    trunk: '#292524',
    leafLight: '#115E59',
    leafDark: '#022C22',
    ground: '#064E3B',
    groundDark: '#022C22',
    path: '#78350F',
  },
  night: {
    skyTop: '#020617',
    skyMid: '#0F172A',
    skyBottom: '#312E81',
    sun: '#F8FAFC',
    hillFar: '#1E1B4B',
    hillMid: '#0F172A',
    hillNear: '#064E3B',
    trunk: '#1C1917',
    leafLight: '#0F766E',
    leafDark: '#022C22',
    ground: '#065F46',
    groundDark: '#022C22',
    path: '#78350F',
  },
  drought: {
    skyTop: '#9A3412',
    skyMid: '#D97706',
    skyBottom: '#FDE68A',
    sun: '#FEF08A',
    hillFar: '#92400E',
    hillMid: '#78350F',
    hillNear: '#713F12',
    trunk: '#451A03',
    leafLight: '#CA8A04',
    leafDark: '#713F12',
    ground: '#A16207',
    groundDark: '#713F12',
    path: '#CA8A04',
  },
  storm: {
    skyTop: '#020617',
    skyMid: '#0F172A',
    skyBottom: '#334155',
    sun: '#94A3B8',
    hillFar: '#0F172A',
    hillMid: '#1E293B',
    hillNear: '#064E3B',
    trunk: '#1C1917',
    leafLight: '#0F766E',
    leafDark: '#022C22',
    ground: '#064E3B',
    groundDark: '#022C22',
    path: '#451A03',
  },
  dawn: {
    skyTop: '#7C2D12',
    skyMid: '#FB923C',
    skyBottom: '#FEF3C7',
    sun: '#FEF08A',
    hillFar: '#9A3412',
    hillMid: '#115E59',
    hillNear: '#15803D',
    trunk: '#5C2D0C',
    leafLight: '#22C55E',
    leafDark: '#14532D',
    ground: '#16A34A',
    groundDark: '#052E16',
    path: '#D97706',
  },
};

export const ForestStage: React.FC<ForestStageProps> = ({
  mood,
  cameraScale = 1,
  cameraX = 0,
  cameraY = 0,
  cameraRotate = 0,
  raceTrack = false,
  showRiver = false,
  storm = false,
  suspense = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const pal = PALETTES[mood] || PALETTES.sunny;
  const cloudDrift = (frame * (storm ? 2.4 : 0.65)) % 1400;
  const sway = Math.sin(frame * (storm ? 0.22 : 0.045)) * (storm ? 14 : 5);
  const grassSway = Math.sin(frame * (storm ? 0.28 : 0.07)) * (storm ? 14 : 6);
  const lightningAlpha = storm && (frame % 75 === 12 || frame % 75 === 14) ? 0.55 : 0;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: pal.skyTop }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${cameraScale}) translate(${cameraX}px, ${cameraY}px) rotate(${cameraRotate}deg)`,
          transformOrigin: 'center center',
        }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <defs>
            <linearGradient id={`sky-${mood}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={pal.skyTop} />
              <stop offset="55%" stopColor={pal.skyMid} />
              <stop offset="100%" stopColor={pal.skyBottom} />
            </linearGradient>
            <linearGradient id={`ground-${mood}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={pal.ground} />
              <stop offset="100%" stopColor={pal.groundDark} />
            </linearGradient>
            <linearGradient id="godray" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor={pal.sun} stopOpacity={0.28} />
              <stop offset="100%" stopColor={pal.sun} stopOpacity={0} />
            </linearGradient>
          </defs>

          {/* Painterly Sky */}
          <rect width={1080} height={1920} fill={`url(#sky-${mood})`} />

          {/* Sun / Moon Halo + Volumetric God-Rays */}
          {!storm && (
            <>
              <circle cx={820} cy={300} r={145} fill={pal.sun} opacity={0.18} />
              <circle cx={820} cy={300} r={82} fill={pal.sun} opacity={0.95} />
            </>
          )}
          {mood !== 'tense' && !storm && (
            <g opacity={mood === 'golden' || mood === 'dawn' ? 0.75 : 0.45}>
              <polygon points="820,300 220,1260 440,1260" fill="url(#godray)" />
              <polygon points="820,300 560,1260 800,1260" fill="url(#godray)" />
            </g>
          )}

          {/* Storm Lightning Bolt */}
          {storm && lightningAlpha > 0 && (
            <path
              d="M 780 60 L 710 340 L 790 360 L 680 720"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.95}
            />
          )}

          {/* Soft Drifting Clouds */}
          <g transform={`translate(${cloudDrift - 260}, 230)`} opacity={mood === 'night' || mood === 'tense' ? 0.2 : 0.82}>
            <ellipse cx={120} cy={42} rx={95} ry={34} fill="#FFFFFF" />
            <ellipse cx={185} cy={28} rx={68} ry={32} fill="#FFFFFF" />
            <ellipse cx={68} cy={46} rx={58} ry={26} fill="#FFFFFF" />
          </g>
          <g transform={`translate(${(cloudDrift + 580) % 1400 - 260}, 400)`} opacity={mood === 'night' || mood === 'tense' ? 0.16 : 0.65}>
            <ellipse cx={100} cy={35} rx={78} ry={28} fill="#FFFFFF" />
            <ellipse cx={155} cy={25} rx={58} ry={25} fill="#FFFFFF" />
          </g>

          {/* Far & Mid Mountain Layers */}
          <path
            d="M -60 1060 L 180 740 L 420 960 L 720 690 L 1140 1020 L 1140 1240 L -60 1240 Z"
            fill={pal.hillFar}
            opacity={0.65}
          />
          <path
            d="M -60 1100 Q 260 950 560 1070 T 1140 1030 L 1140 1300 L -60 1300 Z"
            fill={pal.hillMid}
            opacity={0.75}
          />

          {/* Distant Silhouette Trees */}
          {[70, 230, 420, 620, 860, 1020].map((tx, idx) => (
            <g key={`far-${tx}`} transform={`translate(${tx}, 1035)`} opacity={0.55}>
              <rect x={-10} y={20} width={20} height={110} fill={pal.trunk} />
              <circle cx={0} cy={12} r={54} fill={pal.leafDark} />
              <circle cx={-30} cy={36} r={36} fill={pal.leafDark} />
              <circle cx={30} cy={36} r={36} fill={pal.leafDark} />
            </g>
          ))}

          {/* Rolling Forest Hills */}
          <path d="M -60 1160 Q 260 1050 540 1150 T 1140 1130 L 1140 1920 L -60 1920 Z" fill={pal.hillNear} />

          {/* Hand-Drawn Midground Forest Trees with Bark Details */}
          {[
            { x: 115, y: 940, s: 1.05 },
            { x: 310, y: 970, s: 0.9 },
            { x: 780, y: 950, s: 1.0 },
            { x: 970, y: 930, s: 1.1 },
          ].map((tree, idx) => (
            <g
              key={tree.x}
              transform={`translate(${tree.x + (idx % 2 === 0 ? sway * 0.35 : -sway * 0.35)}, ${tree.y}) scale(${tree.s})`}
            >
              {/* Tapered hand-drawn trunk & roots */}
              <path
                d="M -22 250 C -18 160, -16 90, -14 40 L 14 40 C 16 90, 20 160, 28 250 C 12 246, -10 246, -22 250 Z"
                fill={pal.trunk}
                stroke="#0F172A"
                strokeWidth={3.5}
              />
              {/* Bark texture lines */}
              <path d="M -4 110 Q -8 155 -4 200" fill="none" stroke="#0F172A" strokeWidth={2.5} opacity={0.45} />
              <path d="M 8 85 Q 11 135 6 175" fill="none" stroke="#0F172A" strokeWidth={2.5} opacity={0.45} />
              {/* Layered foliage */}
              <circle cx={-48} cy={52} r={58} fill={pal.leafDark} stroke="#0F172A" strokeWidth={3.5} />
              <circle cx={48} cy={52} r={58} fill={pal.leafDark} stroke="#0F172A" strokeWidth={3.5} />
              <circle cx={0} cy={12} r={82} fill={pal.leafLight} stroke="#0F172A" strokeWidth={3.5} />
              <ellipse cx={-20} cy={-16} rx={36} ry={20} fill="#FFFFFF" opacity={0.1} />
            </g>
          ))}

          {/* Rich Forest Floor & Dirt Trail or River */}
          <rect x={-60} y={1230} width={1200} height={740} fill={`url(#ground-${mood})`} />
          {showRiver ? (
            <g>
              {/* River Banks */}
              <path d="M -60 1310 Q 540 1280 1140 1310 L 1140 1660 L -60 1660 Z" fill="#0C4A6E" />
              <path
                d="M -60 1330 Q 540 1300 1140 1330 L 1140 1630 Q 540 1600 -60 1630 Z"
                fill={storm ? '#0369A1' : '#0EA5E9'}
                opacity={0.9}
              />
              {/* Animated River Currents */}
              {Array.from({ length: 9 }).map((_, i) => {
                const rx = (((i * 150 + frame * (storm ? 14 : 5)) % 1260) + 1260) % 1260 - 90;
                const ry = 1365 + (i % 3) * 72;
                return (
                  <path
                    key={`wave-${i}`}
                    d={`M ${rx} ${ry} Q ${rx + 45} ${ry - (storm ? 12 : 6)} ${rx + 90} ${ry}`}
                    fill="none"
                    stroke="#BAE6FD"
                    strokeWidth={storm ? 6 : 4}
                    strokeLinecap="round"
                    opacity={0.75}
                  />
                );
              })}
            </g>
          ) : (
            <>
              <path
                d="M -60 1285 Q 540 1235 1140 1285 L 1140 1475 Q 540 1410 -60 1475 Z"
                fill={pal.path}
                opacity={0.92}
              />
              {[180, 390, 610, 840].map((px, i) => (
                <ellipse key={px} cx={px} cy={1360 + (i % 2) * 28} rx={18} ry={8} fill="#78350F" opacity={0.35} />
              ))}
            </>
          )}

          {raceTrack && (
            <g>
              {Array.from({ length: 12 }).map((_, i) => {
                const offset = (((i * 110 - frame * 18) % 1320) + 1320) % 1320 - 120;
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

          {/* Fireflies / Atmospheric Forest Motes */}
          {[130, 290, 480, 680, 850, 980].map((px, i) => {
            const py = 560 + ((i * 135 + frame * (1.1 + i * 0.18)) % 640);
            const alpha = 0.25 + 0.45 * Math.abs(Math.sin(frame * 0.08 + i));
            return (
              <circle
                key={px}
                cx={px + Math.sin(frame * 0.04 + i) * 22}
                cy={py}
                r={mood === 'tense' ? 4 : 6}
                fill={mood === 'tense' ? '#94A3B8' : '#FDE047'}
                opacity={alpha}
              />
            );
          })}

          {children}

          {/* Driving Storm Rain & Wind Gusts */}
          {storm && (
            <g opacity={0.65}>
              {Array.from({ length: 28 }).map((_, i) => {
                const rx = ((i * 83 - frame * 26) % 1200 + 1200) % 1200 - 60;
                const ry = ((i * 137 + frame * 42) % 1920 + 1920) % 1920;
                return (
                  <line
                    key={`rain-${i}`}
                    x1={rx}
                    y1={ry}
                    x2={rx - 36}
                    y2={ry + 78}
                    stroke="#BAE6FD"
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          )}

          {/* Foreground Swaying Grass Tufts for Depth */}
          {[60, 210, 450, 740, 960].map((gx, i) => (
            <g key={`grass-${gx}`} transform={`translate(${gx}, 1480)`}>
              <path
                d={`M 0 0 Q ${-14 + grassSway} -36 -18 -54 Q -4 -28 6 0 Z`}
                fill={pal.leafDark}
              />
              <path
                d={`M 10 0 Q ${22 + grassSway} -42 28 -60 Q 22 -24 18 0 Z`}
                fill={pal.leafLight}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Lightning Flash & Suspense Dark Vignette Overlay */}
      {lightningAlpha > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: `rgba(224, 242, 254, ${lightningAlpha})`,
            pointerEvents: 'none',
          }}
        />
      )}
      {suspense > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 54% 58%, rgba(0,0,0,0) 24%, rgba(2,6,23,${0.72 * suspense}) 92%)`,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
