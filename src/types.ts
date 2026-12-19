export interface WordTiming {
  word: string;
  startMs: number;
  endMs: number;
}

export type MoodKind = 'sunny' | 'golden' | 'tense' | 'night' | 'drought' | 'storm' | 'dawn';
export type RabbitState = 'quiet' | 'asking' | 'nodding' | 'reflective' | 'running';
export type TortoiseState = 'celebrating' | 'smiling' | 'listening' | 'surprised' | 'walking';
export type ParrotState = 'happy' | 'clipping' | 'devoted' | 'shocked' | 'falling' | 'shouting';
export type MynaState = 'calm' | 'worried' | 'flying' | 'carrying' | 'motherly' | 'solemn';
export type RiverTurtleState = 'swimming' | 'shocked' | 'motionless' | 'peeking' | 'wise-talking';
export type ScorpionState = 'riding' | 'stinging' | 'panicked' | 'regretful' | 'shocked' | 'humble';
export type RiverHunterState = 'aiming' | 'leaving';
export type ShepherdState = 'standing' | 'shouting' | 'pleading' | 'panicked' | 'running' | 'emotional';
export type WolfState = 'hidden' | 'prowling' | 'snarling' | 'fleeing';
export type SheepState = 'grazing' | 'alert' | 'running';
export type VillagersState = 'running-in' | 'angry' | 'ignoring' | 'realizing';
export type FarmerState = 'happy' | 'worried' | 'suspicious' | 'pretend-cry' | 'peeking' | 'relieved' | 'kind';
export type MerchantState = 'greedy' | 'threatening' | 'angry' | 'leaving' | 'tempting' | 'mocking';
export type HenState = 'laying' | 'happy' | 'scared' | 'hidden';
export type FishermanState = 'sad' | 'surprised' | 'tempted' | 'releasing' | 'grateful' | 'happy' | 'questioning' | 'shocked';
export type GoldenFishState = 'trapped' | 'pleading' | 'swimming' | 'gifting' | 'disappearing';
export type WifeState = 'poor' | 'demanding' | 'queen' | 'emotional';
export type KingState = 'cruel' | 'commanding';
export type ElderState = 'stern' | 'working' | 'crying' | 'kind' | 'peeking';
export type OrphanState = 'sick' | 'sad' | 'healed' | 'grateful';
export type GrasshopperState = 'singing' | 'calm' | 'kind' | 'sharing' | 'cold' | 'pleading' | 'surprised' | 'grateful' | 'happy';
export type AntsState = 'working' | 'mocking' | 'refusing' | 'surprised' | 'realizing';
export type CrittersState = 'hungry' | 'bringing' | 'gifting' | 'happy';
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
  showRiver?: boolean;
  storm?: boolean;
  parrot?: {
    x: number;
    toX?: number;
    y: number;
    toY?: number;
    state: string;
    clippedWings?: boolean;
    flip?: boolean;
  };
  myna?: {
    x: number;
    toX?: number;
    y: number;
    toY?: number;
    state: string;
    flip?: boolean;
  };
  tree?: {
    showNest?: boolean;
    chicksInNest?: number;
    safeChicks?: number;
    branchBreaking?: boolean;
    branchBroken?: boolean;
    showRipples?: boolean;
  };
  riverTurtle?: {
    x: number;
    toX?: number;
    y: number;
    toY?: number;
    state: string;
    flip?: boolean;
  };
  scorpion?: {
    x: number;
    toX?: number;
    y: number;
    toY?: number;
    state: string;
    flip?: boolean;
  };
  riverHunter?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
  };
  riverRock?: boolean;
  stingFlash?: boolean;
  shepherd?: {
    x: number;
    toX?: number;
    y: number;
    toY?: number;
    state: string;
    flip?: boolean;
  };
  wolf?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  sheepList?: Array<{ x: number; y: number; state?: string }>;
  villagers?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
  };
  farmer?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  merchant?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  hen?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  coop?: boolean;
  goldenEgg?: { x: number; y: number };
  fisherman?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  goldenFish?: {
    x: number;
    toX?: number;
    y: number;
    toY?: number;
    state: string;
    flip?: boolean;
  };
  fishingNet?: {
    x: number;
    y: number;
    withTreasure?: boolean;
  };
  goldCoins?: { x: number; y: number };
  elder?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  orphan?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  medicineLedger?: { x: number; y: number };
  workshop?: boolean;
  grasshopper?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  ants?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  critters?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  foodPile?: boolean;
  winterSnow?: boolean;
  wife?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  king?: {
    x: number;
    toX?: number;
    y: number;
    state: string;
    flip?: boolean;
  };
  hut?: boolean;
  mansion?: boolean;
  palace?: boolean;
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
    cleanCinema?: boolean;
  };
  theme?: ThemeConfig;
  transitionFrames: number;
  scenes: SceneItem[];
}
