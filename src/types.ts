export interface WordTiming {
  word: string;
  startMs: number;
  endMs: number;
}

export type MoodKind = 'sunny' | 'golden' | 'tense' | 'night';
export type RabbitState = 'quiet' | 'asking' | 'nodding' | 'reflective' | 'running';
export type TortoiseState = 'celebrating' | 'smiling' | 'listening' | 'surprised' | 'walking';

export interface CharacterPlacement {
  x: number;
  toX?: number;
  y: number;
  state: string;
}

export interface SceneItem {
  id: string;
  title: string;
  narration: string;
  audioFile: string;
  durationMs: number;
  durationInFrames: number;
  words: WordTiming[];
  mood?: MoodKind;
  camera?: string;
  showFinish?: boolean;
  showCrowd?: boolean;
  raceTrack?: boolean;
  isMoralEnd?: boolean;
  rabbit?: CharacterPlacement;
  tortoise?: CharacterPlacement;
  bubble?: {
    text: string;
    x: number;
    y: number;
  };
}

export interface ThemeConfig {
  accentColor?: string;
  secondaryColor?: string;
  captionHighlightColor?: string;
}

export interface TimelineData {
  meta: {
    title: string;
    brandHandle: string;
    fps: number;
    width: number;
    height: number;
  };
  theme?: ThemeConfig;
  transitionFrames: number;
  scenes: SceneItem[];
}
