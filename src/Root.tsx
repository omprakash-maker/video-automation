import React from 'react';
import { Composition } from 'remotion';
import { StoryVideo } from './storybook/StoryVideo';
import rawTimeline from './generated/timeline.json';
import { TimelineData } from './types';

const timeline = rawTimeline as TimelineData;

const computeTotalFrames = (data: TimelineData): number => {
  const sum = data.scenes.reduce((acc, s) => acc + s.durationInFrames, 0);
  const overlaps = Math.max(0, data.scenes.length - 1) * (data.transitionFrames || 8);
  return Math.max(sum - overlaps, 60);
};

export const RemotionRoot: React.FC = () => {
  const fps = timeline.meta?.fps || 30;
  const width = timeline.meta?.width || 1080;
  const height = timeline.meta?.height || 1920;
  const durationInFrames = computeTotalFrames(timeline);

  return (
    <Composition
      id="StoryVideo"
      component={StoryVideo}
      durationInFrames={durationInFrames}
      fps={fps}
      width={width}
      height={height}
      defaultProps={{
        timeline,
      }}
    />
  );
};
