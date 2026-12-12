export interface WordTiming {
  word: string;
  startMs: number;
  endMs: number;
}

export type MoodKind = 'sunny' | 'golden' | 'tense' | 'night' | 'drought';
export type RabbitState = 'quiet' | 'asking' | 'nodding' | 'reflective' | 'running';
export type TortoiseState = 'celebrating' | 'smiling' | 'listening' | 'surprised' | 'walking';
export type CrowState =
  | 'thirsty'
  | 'flying'
  | 'pebble'
  | 'peering'
  | 'stick'
  | 'wise'
  | 'angry-caw'
  | 'confronting'
  | 'looking-back'
  | 'shocked'
  | 'realized'
  | 'grateful';
export type FoxState = 'snatching' | 'fleeing' | 'hiding' | 'calm' | 'pointing' | 'kind';

export interface CharacterPlacement {
  x: number;
  toX?: number;
  y: number;
  state: string;
  flip?: boolean;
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
  crow?: CharacterPlacement;
  fox?: CharacterPlacement;
  roti?: { x: number; toX?: number; y: number; toY?: number; scale?: number };
  bush?: boolean;
  branch?: boolean;
  hunter?: boolean;
  suspense?: number;
  pot?: {
    waterLevel: number;
    pebbles?: number;
    showStick?: boolean;
    stickProgress?: number;
    birdInside?: boolean;
    birdOutside?: boolean;
  };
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
    moralHeading?: string;
    moralText?: string;
    fps: number;
    width: number;
    height: number;
  };
  theme?: ThemeConfig;
  transitionFrames: number;
  scenes: SceneItem[];
}
