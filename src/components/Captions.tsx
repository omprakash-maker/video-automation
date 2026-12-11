import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { ThemeConfig, WordTiming } from '../types';

interface CaptionsProps {
  words: WordTiming[];
  theme?: ThemeConfig;
}

const WORDS_PER_CHUNK = 5;

export const Captions: React.FC<CaptionsProps> = ({ words, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!words || words.length === 0) {
    return null;
  }

  const currentMs = (frame / fps) * 1000;
  let activeIdx = words.findIndex((w) => currentMs >= w.startMs && currentMs <= w.endMs);
  if (activeIdx === -1) {
    for (let i = words.length - 1; i >= 0; i--) {
      if (currentMs >= words[i].startMs) {
        activeIdx = i;
        break;
      }
    }
  }
  if (activeIdx === -1) {
    activeIdx = 0;
  }

  const chunkIndex = Math.floor(activeIdx / WORDS_PER_CHUNK);
  const start = chunkIndex * WORDS_PER_CHUNK;
  const visibleWords = words.slice(start, start + WORDS_PER_CHUNK);
  const highlightColor = theme?.captionHighlightColor || '#FDE047';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 145,
        left: 48,
        right: 48,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px 14px',
          backgroundColor: 'rgba(3, 17, 20, 0.82)',
          border: '2px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 24,
          padding: '18px 28px',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
          maxWidth: 960,
        }}
      >
        {visibleWords.map((w, i) => {
          const globalIdx = start + i;
          const isActive = globalIdx === activeIdx;
          return (
            <span
              key={`${globalIdx}-${w.word}`}
              style={{
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.32,
                color: isActive ? '#0F172A' : '#F8FAFC',
                backgroundColor: isActive ? highlightColor : 'transparent',
                padding: isActive ? '2px 14px' : '2px 4px',
                borderRadius: 12,
                transform: isActive ? 'scale(1.06)' : 'scale(1)',
                textShadow: isActive ? 'none' : '0 2px 6px rgba(0,0,0,0.6)',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
