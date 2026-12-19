import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { TransitionSeries, springTiming } from '@remotion/transitions';
import { slide } from '@remotion/transitions/slide';
import { fontFamily, loadFont } from '@remotion/google-fonts/NotoSansDevanagari';

import {
  AntsState,
  CrittersState,
  CrowState,
  ElderState,
  FarmerState,
  FishermanState,
  FoxState,
  GoldenFishState,
  GrasshopperState,
  HenState,
  KingState,
  MerchantState,
  MynaState,
  OrphanState,
  ParrotState,
  RabbitState,
  RiverHunterState,
  RiverTurtleState,
  SceneItem,
  ScorpionState,
  ShepherdState,
  SheepState,
  TimelineData,
  TortoiseState,
  VillagersState,
  WifeState,
  WolfState,
} from '../types';
import { Captions } from '../components/Captions';
import { ForestStage } from './ForestStage';
import { BirdPuppet, DeerPuppet, FinishLine, RabbitPuppet, TortoisePuppet } from './Characters';
import { ClayPot, CrowPuppet, RescuedBird } from './CrowProps';
import {
  BerryBush,
  ExpressiveCrowPuppet,
  FoxPuppet,
  HunterWithNet,
  RotiProp,
  TreeBranch,
} from './FoxAndCrowStory';
import { HomeTree, MynaPuppet, ParrotPuppet } from './ParrotAndMyna';
import {
  RiverHunterPuppet,
  RiverRock,
  RiverTurtlePuppet,
  ScorpionPuppet,
} from './TurtleAndScorpion';
import {
  SheepPuppet,
  ShepherdBoyPuppet,
  VillagersGroup,
  WolfPuppet,
} from './ShepherdStory';
import {
  FarmerPuppet,
  GoldenEgg,
  GoldenHenPuppet,
  HenCoop,
  MerchantPuppet,
} from './GoldenHenStory';
import {
  CruelKingPuppet,
  FishermanHut,
  FishingNetProp,
  FishermanPuppet,
  GoldCoinsProp,
  GoldenFishPuppet,
  PalaceProp,
  WifePuppet,
} from './GoldenFishStory';
import {
  ElderPuppet,
  MedicineLedgerProp,
  OrphanPuppet,
  WorkshopProp,
} from './StoneHeartStory';
import {
  AntsGroupPuppet,
  CrittersGroupPuppet,
  FoodPileProp,
  GrasshopperPuppet,
  WinterSnowOverlay,
} from './GrasshopperAntStory';

loadFont('normal', {
  weights: ['400', '700'],
  subsets: ['devanagari', 'latin'],
});

const SpeechBubble: React.FC<{ text: string; x: number; y: number }> = ({ text, x, y }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 12, stiffness: 220 } });

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${s})`,
        backgroundColor: '#FFFFFF',
        color: '#0F172A',
        padding: '16px 28px',
        borderRadius: 24,
        border: '4px solid #0F172A',
        fontSize: 34,
        fontWeight: 700,
        boxShadow: '0 12px 28px rgba(0,0,0,0.35)',
        whiteSpace: 'nowrap',
      }}
    >
      {text}
    </div>
  );
};

const resolveCamera = (camera: string | undefined, frame: number, dur: number) => {
  switch (camera) {
    case 'wide-zoom-in':
      return { scale: interpolate(frame, [0, dur], [1.0, 1.12]), x: 0, y: 0, rotate: 0 };
    case 'wide-zoom-out':
      return { scale: interpolate(frame, [0, dur], [1.14, 1.0]), x: 0, y: 0, rotate: 0 };
    case 'closeup-left':
      return { scale: interpolate(frame, [0, dur], [1.16, 1.28]), x: 135, y: -35, rotate: 0 };
    case 'closeup-right':
      return { scale: interpolate(frame, [0, dur], [1.15, 1.28]), x: -135, y: -30, rotate: 0 };
    case 'low-angle-bush':
      return { scale: interpolate(frame, [0, dur], [1.1, 1.22]), x: -50, y: -65, rotate: 0 };
    case 'branch-high':
      return { scale: interpolate(frame, [0, dur], [1.12, 1.24]), x: 90, y: 180, rotate: -1.2 };
    case 'tree-branch':
      return { scale: interpolate(frame, [0, dur], [1.22, 1.34]), x: 115, y: 145, rotate: 0 };
    case 'parrot-closeup':
      return { scale: interpolate(frame, [0, dur], [1.45, 1.6]), x: 155, y: 120, rotate: 0 };
    case 'myna-closeup':
      return { scale: interpolate(frame, [0, dur], [1.45, 1.6]), x: 40, y: 120, rotate: 0 };
    case 'nest-reveal':
      return { scale: interpolate(frame, [0, dur], [1.25, 1.48]), x: 35, y: 270, rotate: 0 };
    case 'river-fall':
      return { scale: interpolate(frame, [0, dur], [1.02, 1.15]), x: 30, y: interpolate(frame, [0, dur], [40, -140]), rotate: -1 };
    case 'river-solemn':
      return { scale: interpolate(frame, [0, dur], [1.0, 1.1]), x: 0, y: -90, rotate: 0 };
    case 'sky-flight':
      return { scale: interpolate(frame, [0, dur], [1.05, 1.15]), x: interpolate(frame, [0, dur], [30, -45]), y: 160, rotate: 0 };
    case 'river-wide':
      return { scale: interpolate(frame, [0, dur], [1.0, 1.1]), x: 0, y: -110, rotate: 0 };
    case 'turtle-closeup':
      return { scale: interpolate(frame, [0, dur], [1.35, 1.5]), x: 105, y: -290, rotate: 0 };
    case 'scorpion-closeup':
      return { scale: interpolate(frame, [0, dur], [1.35, 1.52]), x: -135, y: -290, rotate: 0 };
    case 'bank-hunter-reveal':
      return { scale: interpolate(frame, [0, dur], [1.06, 1.24]), x: -95, y: -145, rotate: -1 };
    case 'shepherd-wide':
      return { scale: interpolate(frame, [0, dur], [1.0, 1.12]), x: 0, y: -20, rotate: 0 };
    case 'shepherd-closeup':
      return { scale: interpolate(frame, [0, dur], [1.32, 1.5]), x: -30, y: -120, rotate: 0 };
    case 'wolf-prowl':
      return { scale: interpolate(frame, [0, dur], [1.14, 1.3]), x: -140, y: -40, rotate: -1 };
    case 'villagers-run':
      return { scale: interpolate(frame, [0, dur], [1.05, 1.2]), x: 80, y: -30, rotate: 0 };
    case 'village-escape':
      return { scale: interpolate(frame, [0, dur], [1.08, 1.22]), x: -60, y: -30, rotate: 0 };
    case 'suspense-reveal':
      return { scale: interpolate(frame, [0, dur], [1.05, 1.26]), x: -45, y: -40, rotate: interpolate(frame, [0, dur], [0, -1.5]) };
    case 'farmer-closeup':
      return { scale: interpolate(frame, [0, dur], [1.26, 1.44]), x: 85, y: -115, rotate: 0 };
    case 'merchant-closeup':
      return { scale: interpolate(frame, [0, dur], [1.24, 1.4]), x: -110, y: -110, rotate: 0 };
    case 'hen-closeup':
      return { scale: interpolate(frame, [0, dur], [1.28, 1.48]), x: -75, y: -180, rotate: 0 };
    case 'fish-closeup':
      return { scale: interpolate(frame, [0, dur], [1.32, 1.5]), x: -110, y: -290, rotate: 0 };
    case 'fisherman-closeup':
      return { scale: interpolate(frame, [0, dur], [1.26, 1.44]), x: 95, y: -120, rotate: 0 };
    case 'elder-closeup':
      return { scale: interpolate(frame, [0, dur], [1.3, 1.5]), x: 80, y: -125, rotate: 0 };
    case 'orphan-closeup':
      return { scale: interpolate(frame, [0, dur], [1.32, 1.52]), x: -90, y: -200, rotate: 0 };
    case 'grasshopper-closeup':
      return { scale: interpolate(frame, [0, dur], [1.28, 1.46]), x: 90, y: -140, rotate: 0 };
    case 'ants-closeup':
      return { scale: interpolate(frame, [0, dur], [1.28, 1.48]), x: -90, y: -175, rotate: 0 };
    case 'critters-closeup':
      return { scale: interpolate(frame, [0, dur], [1.28, 1.46]), x: -80, y: -165, rotate: 0 };
    case 'crowd-pan':
      return { scale: 1.06, x: interpolate(frame, [0, dur], [-36, 36]), y: 0, rotate: 0 };
    case 'action-pan-right':
      return { scale: 1.08, x: interpolate(frame, [0, dur], [55, -55]), y: 0, rotate: 0 };
    case 'race-track':
      return { scale: 1.08, x: interpolate(frame, [0, dur], [40, -40]), y: 0, rotate: 0 };
    default:
      return { scale: interpolate(frame, [0, dur], [1.02, 1.09]), x: 0, y: 0, rotate: 0 };
  }
};

const StoryScene: React.FC<{
  scene: SceneItem;
  isFirst: boolean;
  storyTitle: string;
  brandHandle: string;
  moralHeading?: string;
  moralText?: string;
  cleanCinema?: boolean;
}> = ({ scene, isFirst, storyTitle, brandHandle, moralHeading, moralText, cleanCinema = false }) => {
  const frame = useCurrentFrame();
  const dur = Math.max(scene.durationInFrames, 30);
  const cam = resolveCamera(scene.camera, frame, dur);

  const rab = scene.rabbit || { x: 340, y: 1160, state: 'quiet' };
  const tor = scene.tortoise || { x: 700, y: 1220, state: 'smiling' };
  const crow = scene.crow;
  const fox = scene.fox;

  const rabbitX = interpolate(frame, [0, dur], [rab.x, rab.toX ?? rab.x]);
  const tortoiseX = interpolate(frame, [0, dur], [tor.x, tor.toX ?? tor.x]);
  const crowX = crow ? interpolate(frame, [0, dur], [crow.x, crow.toX ?? crow.x]) : 360;
  const foxX = fox ? interpolate(frame, [0, dur], [fox.x, fox.toX ?? fox.x]) : 700;
  const rotiX = scene.roti ? interpolate(frame, [0, dur], [scene.roti.x, scene.roti.toX ?? scene.roti.x]) : 0;
  const rotiY = scene.roti ? interpolate(frame, [0, dur], [scene.roti.y, scene.roti.toY ?? scene.roti.y]) : 0;

  const parrot = scene.parrot;
  const myna = scene.myna;
  const parrotX = parrot ? interpolate(frame, [0, dur], [parrot.x, parrot.toX ?? parrot.x]) : 320;
  const parrotY = parrot ? interpolate(frame, [0, dur], [parrot.y, parrot.toY ?? parrot.y]) : 770;
  const mynaX = myna ? interpolate(frame, [0, dur], [myna.x, myna.toX ?? myna.x]) : 460;
  const mynaY = myna ? interpolate(frame, [0, dur], [myna.y, myna.toY ?? myna.y]) : 770;

  const rTurtle = scene.riverTurtle;
  const scorp = scene.scorpion;
  const rHunter = scene.riverHunter;
  const rTurtleX = rTurtle ? interpolate(frame, [0, dur], [rTurtle.x, rTurtle.toX ?? rTurtle.x]) : 420;
  const rTurtleY = rTurtle ? interpolate(frame, [0, dur], [rTurtle.y, rTurtle.toY ?? rTurtle.y]) : 1440;
  const scorpX = scorp ? interpolate(frame, [0, dur], [scorp.x, scorp.toX ?? scorp.x]) : 420;
  const scorpY = scorp ? interpolate(frame, [0, dur], [scorp.y, scorp.toY ?? scorp.y]) : 1355;
  const rHunterX = rHunter ? interpolate(frame, [0, dur], [rHunter.x, rHunter.toX ?? rHunter.x]) : 880;

  const shepherd = scene.shepherd;
  const wolf = scene.wolf;
  const sheepList = scene.sheepList;
  const villagers = scene.villagers;
  const shepherdX = shepherd ? interpolate(frame, [0, dur], [shepherd.x, shepherd.toX ?? shepherd.x]) : 360;
  const shepherdY = shepherd ? interpolate(frame, [0, dur], [shepherd.y, shepherd.toY ?? shepherd.y]) : 1380;
  const villagersX = villagers ? interpolate(frame, [0, dur], [villagers.x, villagers.toX ?? villagers.x]) : 780;

  const farmer = scene.farmer;
  const merchant = scene.merchant;
  const hen = scene.hen;
  const farmerX = farmer ? interpolate(frame, [0, dur], [farmer.x, farmer.toX ?? farmer.x]) : 360;
  const merchantX = merchant ? interpolate(frame, [0, dur], [merchant.x, merchant.toX ?? merchant.x]) : 740;
  const henX = hen ? interpolate(frame, [0, dur], [hen.x, hen.toX ?? hen.x]) : 540;
  const henY = hen ? hen.y : 1425;

  const fisherman = scene.fisherman;
  const goldenFish = scene.goldenFish;
  const wife = scene.wife;
  const king = scene.king;
  const fishermanX = fisherman ? interpolate(frame, [0, dur], [fisherman.x, fisherman.toX ?? fisherman.x]) : 360;
  const goldenFishX = goldenFish ? interpolate(frame, [0, dur], [goldenFish.x, goldenFish.toX ?? goldenFish.x]) : 720;
  const goldenFishY = goldenFish ? interpolate(frame, [0, dur], [goldenFish.y, goldenFish.toY ?? goldenFish.y]) : 1440;
  const wifeX = wife ? interpolate(frame, [0, dur], [wife.x, wife.toX ?? wife.x]) : 720;
  const kingX = king ? interpolate(frame, [0, dur], [king.x, king.toX ?? king.x]) : 750;

  const elder = scene.elder;
  const orphan = scene.orphan;
  const elderX = elder ? interpolate(frame, [0, dur], [elder.x, elder.toX ?? elder.x]) : 360;
  const orphanX = orphan ? interpolate(frame, [0, dur], [orphan.x, orphan.toX ?? orphan.x]) : 720;

  const grasshopper = scene.grasshopper;
  const ants = scene.ants;
  const critters = scene.critters;
  const grasshopperX = grasshopper ? interpolate(frame, [0, dur], [grasshopper.x, grasshopper.toX ?? grasshopper.x]) : 360;
  const antsX = ants ? interpolate(frame, [0, dur], [ants.x, ants.toX ?? ants.x]) : 720;
  const crittersX = critters ? interpolate(frame, [0, dur], [critters.x, critters.toX ?? critters.x]) : 720;

  const isGrasshopperAntStory = Boolean(grasshopper || ants || critters || scene.foodPile || scene.winterSnow);
  const isStoneHeartStory = !isGrasshopperAntStory && Boolean(elder || orphan || scene.medicineLedger || scene.workshop);
  const isGoldenFishStory = !isGrasshopperAntStory && !isStoneHeartStory && Boolean(fisherman || goldenFish || wife || king || scene.fishingNet || scene.goldCoins || scene.hut || scene.palace);
  const isGoldenHenStory = !isGrasshopperAntStory && !isStoneHeartStory && !isGoldenFishStory && Boolean(farmer || merchant || hen || scene.coop || scene.goldenEgg);
  const isShepherdStory = !isGrasshopperAntStory && !isStoneHeartStory && !isGoldenFishStory && !isGoldenHenStory && Boolean(shepherd || wolf || sheepList || villagers);
  const isTurtleScorpionScene = !isGrasshopperAntStory && !isStoneHeartStory && !isGoldenFishStory && !isGoldenHenStory && !isShepherdStory && Boolean(rTurtle || scorp || rHunter);
  const isParrotMynaScene = !isGrasshopperAntStory && !isStoneHeartStory && !isGoldenFishStory && !isGoldenHenStory && !isShepherdStory && !isTurtleScorpionScene && Boolean(parrot || myna || scene.tree);
  const isFoxScene = !isGrasshopperAntStory && !isStoneHeartStory && !isGoldenFishStory && !isGoldenHenStory && !isShepherdStory && !isTurtleScorpionScene && !isParrotMynaScene && Boolean(fox || scene.hunter || scene.bush || scene.branch || scene.roti);
  const isCrowPotScene = !isGoldenFishStory && !isGoldenHenStory && !isShepherdStory && !isTurtleScorpionScene && !isParrotMynaScene && !isFoxScene && Boolean(crow || scene.pot);
  const stickProgress =
    scene.pot?.showStick && scene.pot?.stickProgress === undefined
      ? interpolate(frame, [0, dur], [0.1, 0.95])
      : (scene.pot?.stickProgress ?? 0);

  return (
    <AbsoluteFill style={{ backgroundColor: '#031114', overflow: 'hidden', fontFamily }}>
      {!isFirst && (
        <Sequence from={0} durationInFrames={12}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.28} />
        </Sequence>
      )}
      {(scene.isMoralEnd || (scene.suspense ?? 0) > 0.6) && (
        <Sequence from={2} durationInFrames={20}>
          <Audio src={staticFile('sfx/ding.wav')} volume={0.35} />
        </Sequence>
      )}
      {scene.audioFile ? <Audio src={staticFile(scene.audioFile)} /> : null}

      <ForestStage
        mood={scene.mood || 'sunny'}
        cameraScale={cam.scale}
        cameraX={cam.x}
        cameraY={cam.y}
        cameraRotate={cam.rotate}
        raceTrack={Boolean(scene.raceTrack)}
        showRiver={Boolean(scene.showRiver)}
        storm={Boolean(scene.storm)}
        suspense={scene.suspense || 0}
      >
        {isGrasshopperAntStory ? (
          <>
            {scene.foodPile ? <FoodPileProp x={540} y={1425} scale={1.1} /> : null}
            {critters ? (
              <CrittersGroupPuppet
                x={crittersX}
                y={critters.y}
                flip={critters.flip ?? false}
                state={critters.state as CrittersState}
              />
            ) : null}
            {ants ? (
              <AntsGroupPuppet
                x={antsX}
                y={ants.y}
                flip={ants.flip ?? false}
                state={ants.state as AntsState}
              />
            ) : null}
            {grasshopper ? (
              <GrasshopperPuppet
                x={grasshopperX}
                y={grasshopper.y}
                flip={grasshopper.flip ?? false}
                state={grasshopper.state as GrasshopperState}
              />
            ) : null}
            {scene.winterSnow ? <WinterSnowOverlay /> : null}
          </>
        ) : isStoneHeartStory ? (
          <>
            {scene.workshop ? <WorkshopProp x={540} y={1350} scale={1.1} /> : null}
            {scene.medicineLedger ? <MedicineLedgerProp x={scene.medicineLedger.x} y={scene.medicineLedger.y} scale={1.1} /> : null}
            {orphan ? (
              <OrphanPuppet
                x={orphanX}
                y={orphan.y}
                flip={orphan.flip ?? false}
                state={orphan.state as OrphanState}
              />
            ) : null}
            {elder ? (
              <ElderPuppet
                x={elderX}
                y={elder.y}
                flip={elder.flip ?? false}
                state={elder.state as ElderState}
              />
            ) : null}
            {villagers ? (
              <VillagersGroup
                x={villagersX}
                y={villagers.y}
                state={villagers.state as VillagersState}
              />
            ) : null}
          </>
        ) : isGoldenFishStory ? (
          <>
            {scene.hut ? <FishermanHut x={230} y={1350} /> : null}
            {scene.palace ? <PalaceProp x={540} y={1300} scale={1.05} /> : null}
            {scene.riverRock ? <RiverRock x={785} y={1450} /> : null}
            {scene.goldCoins ? <GoldCoinsProp x={scene.goldCoins.x} y={scene.goldCoins.y} /> : null}
            {scene.fishingNet ? (
              <FishingNetProp
                x={scene.fishingNet.x}
                y={scene.fishingNet.y}
                withTreasure={Boolean(scene.fishingNet.withTreasure)}
              />
            ) : null}
            {merchant ? (
              <MerchantPuppet
                x={merchantX}
                y={merchant.y}
                flip={merchant.flip ?? false}
                state={merchant.state as MerchantState}
              />
            ) : null}
            {king ? (
              <CruelKingPuppet
                x={kingX}
                y={king.y}
                flip={king.flip ?? false}
                state={king.state as KingState}
              />
            ) : null}
            {wife ? (
              <WifePuppet
                x={wifeX}
                y={wife.y}
                flip={wife.flip ?? false}
                state={wife.state as WifeState}
              />
            ) : null}
            {fisherman ? (
              <FishermanPuppet
                x={fishermanX}
                y={fisherman.y}
                flip={fisherman.flip ?? false}
                state={fisherman.state as FishermanState}
              />
            ) : null}
            {goldenFish ? (
              <GoldenFishPuppet
                x={goldenFishX}
                y={goldenFishY}
                flip={goldenFish.flip ?? false}
                state={goldenFish.state as GoldenFishState}
              />
            ) : null}
          </>
        ) : isGoldenHenStory ? (
          <>
            {scene.coop ? <HenCoop x={240} y={1360} /> : null}
            {scene.goldenEgg ? <GoldenEgg x={scene.goldenEgg.x} y={scene.goldenEgg.y} /> : null}
            {hen ? (
              <GoldenHenPuppet
                x={henX}
                y={henY}
                flip={hen.flip ?? false}
                state={hen.state as HenState}
              />
            ) : null}
            {scene.bush ? <BerryBush x={770} y={1405} scale={1.15} /> : null}
            {merchant ? (
              <MerchantPuppet
                x={merchantX}
                y={merchant.y}
                flip={merchant.flip ?? false}
                state={merchant.state as MerchantState}
              />
            ) : null}
            {farmer ? (
              <FarmerPuppet
                x={farmerX}
                y={farmer.y}
                flip={farmer.flip ?? false}
                state={farmer.state as FarmerState}
              />
            ) : null}
          </>
        ) : isShepherdStory ? (
          <>
            {sheepList?.map((s, idx) => (
              <SheepPuppet key={idx} x={s.x} y={s.y} state={(s.state as SheepState) || 'grazing'} />
            ))}
            {wolf ? (
              <WolfPuppet
                x={wolf.x}
                y={wolf.y}
                flip={wolf.flip ?? false}
                state={wolf.state as WolfState}
              />
            ) : null}
            {scene.bush ? <BerryBush x={780} y={1395} scale={1.1} /> : null}
            {villagers ? (
              <VillagersGroup
                x={villagersX}
                y={villagers.y}
                state={villagers.state as VillagersState}
              />
            ) : null}
            {shepherd ? (
              <ShepherdBoyPuppet
                x={shepherdX}
                y={shepherdY}
                flip={shepherd.flip ?? false}
                state={shepherd.state as ShepherdState}
              />
            ) : null}
          </>
        ) : isTurtleScorpionScene ? (
          <>
            {scene.riverRock ? <RiverRock x={785} y={1450} /> : null}
            {rHunter ? (
              <RiverHunterPuppet
                x={rHunterX}
                y={rHunter.y}
                state={rHunter.state as RiverHunterState}
              />
            ) : null}
            {rTurtle ? (
              <RiverTurtlePuppet
                x={rTurtleX}
                y={rTurtleY}
                flip={rTurtle.flip ?? false}
                state={rTurtle.state as RiverTurtleState}
              />
            ) : null}
            {scorp ? (
              <ScorpionPuppet
                x={scorpX}
                y={scorpY}
                flip={scorp.flip ?? false}
                state={scorp.state as ScorpionState}
                stingFlash={Boolean(scene.stingFlash)}
              />
            ) : null}
          </>
        ) : isParrotMynaScene ? (
          <>
            <HomeTree
              storm={Boolean(scene.storm)}
              showNest={scene.tree?.showNest ?? false}
              chicksInNest={scene.tree?.chicksInNest ?? 4}
              safeChicks={scene.tree?.safeChicks ?? 0}
              branchBreaking={Boolean(scene.tree?.branchBreaking)}
              branchBroken={Boolean(scene.tree?.branchBroken)}
              showRipples={Boolean(scene.tree?.showRipples)}
            />
            {scene.showCrowd ? (
              <>
                <DeerPuppet x={850} y={1185} scale={0.92} />
                <BirdPuppet x={260} y={480} color="#38BDF8" />
                <BirdPuppet x={840} y={440} color="#F472B6" />
              </>
            ) : null}
            {parrot ? (
              <ParrotPuppet
                x={parrotX}
                y={parrotY}
                clippedWings={Boolean(parrot.clippedWings)}
                flip={parrot.flip ?? false}
                state={parrot.state as ParrotState}
              />
            ) : null}
            {myna ? (
              <MynaPuppet
                x={mynaX}
                y={mynaY}
                flip={myna.flip ?? false}
                state={myna.state as MynaState}
              />
            ) : null}
          </>
        ) : isFoxScene ? (
          <>
            {scene.branch ? <TreeBranch x={210} y={810} /> : null}
            {scene.hunter ? <HunterWithNet x={620} y={1185} /> : null}
            {fox ? (
              <FoxPuppet
                x={foxX}
                y={fox.y}
                flip={fox.flip ?? false}
                state={fox.state as FoxState}
              />
            ) : null}
            {scene.roti ? <RotiProp x={rotiX} y={rotiY} scale={scene.roti.scale ?? 1} /> : null}
            {scene.bush ? <BerryBush x={715} y={1225} scale={1.15} /> : null}
            {crow ? (
              <ExpressiveCrowPuppet
                x={crowX}
                y={crow.y}
                flip={crow.flip ?? false}
                state={crow.state as CrowState}
              />
            ) : null}
          </>
        ) : isCrowPotScene ? (
          <>
            {scene.pot ? (
              <ClayPot
                x={640}
                y={1210}
                waterLevel={scene.pot.waterLevel}
                pebbles={scene.pot.pebbles}
                showStick={scene.pot.showStick}
                stickProgress={stickProgress}
                birdInside={scene.pot.birdInside}
              />
            ) : null}
            {scene.pot?.birdOutside ? <RescuedBird x={820} y={1180} /> : null}
            {crow ? <CrowPuppet x={crowX} y={crow.y} state={crow.state as CrowState} /> : null}
          </>
        ) : (
          <>
            {scene.showFinish ? <FinishLine x={540} y={1220} /> : null}
            {scene.showCrowd ? (
              <>
                <DeerPuppet x={890} y={1180} scale={0.95} />
                <BirdPuppet x={240} y={760} color="#38BDF8" />
                <BirdPuppet x={820} y={720} color="#F472B6" />
              </>
            ) : null}
            <RabbitPuppet x={rabbitX} y={rab.y} state={rab.state as RabbitState} />
            <TortoisePuppet x={tortoiseX} y={tor.y} state={tor.state as TortoiseState} />
          </>
        )}
      </ForestStage>

      {scene.bubble && !cleanCinema ? (
        <SpeechBubble text={scene.bubble.text} x={scene.bubble.x} y={scene.bubble.y} />
      ) : null}

      {isFirst && !cleanCinema && (
        <div
          style={{
            position: 'absolute',
            top: 110,
            left: 60,
            right: 60,
            backgroundColor: 'rgba(3, 17, 20, 0.78)',
            border: '3px solid #FBBF24',
            borderRadius: 28,
            padding: '20px 28px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{ color: '#FBBF24', fontSize: 26, fontWeight: 700, letterSpacing: 2 }}>
            {brandHandle} कहानियाँ
          </div>
          <div style={{ color: '#FFFFFF', fontSize: 48, fontWeight: 700, marginTop: 6 }}>
            {storyTitle}
          </div>
        </div>
      )}

      {scene.isMoralEnd && !cleanCinema && (
        <div
          style={{
            position: 'absolute',
            top: 120,
            left: 60,
            right: 60,
            backgroundColor: 'rgba(3, 17, 20, 0.86)',
            border: '3px solid #2DD4BF',
            borderRadius: 28,
            padding: '24px 28px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ color: '#2DD4BF', fontSize: 28, fontWeight: 700 }}>
            {brandHandle} कहानियाँ · सीख
          </div>
          <div style={{ color: '#FDE047', fontSize: 40, fontWeight: 700, marginTop: 8 }}>
            {moralHeading || 'कहानी की सीख:'}
          </div>
          <div style={{ color: '#F8FAFC', fontSize: 28, marginTop: 10, lineHeight: 1.4 }}>
            {moralText || 'मंज़िल से ज़्यादा ज़रूरी है समझ।'}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const StoryVideo: React.FC<{ timeline: TimelineData }> = ({ timeline }) => {
  const transitionFrames = timeline.transitionFrames || 8;
  const brandHandle = timeline.meta?.brandHandle || '@OPG';
  const storyTitle = timeline.meta?.title || 'कहानी';
  const moralHeading = timeline.meta?.moralHeading;
  const moralText = timeline.meta?.moralText;
  const cleanCinema = Boolean(timeline.meta?.cleanCinema);

  return (
    <AbsoluteFill style={{ fontFamily }}>
      <Audio src={staticFile('sfx/bgm.wav')} loop volume={0.14} />

      <TransitionSeries>
        {timeline.scenes.map((scene, index) => {
          const isLast = index === timeline.scenes.length - 1;
          return (
            <React.Fragment key={scene.id || index}>
              <TransitionSeries.Sequence durationInFrames={scene.durationInFrames}>
                <StoryScene
                  scene={scene}
                  isFirst={index === 0}
                  storyTitle={storyTitle}
                  brandHandle={brandHandle}
                  moralHeading={moralHeading}
                  moralText={moralText}
                  cleanCinema={cleanCinema}
                />
              </TransitionSeries.Sequence>
              {!isLast && (
                <TransitionSeries.Transition
                  presentation={slide({ direction: 'from-right' })}
                  timing={springTiming({
                    config: { damping: 20, stiffness: 260 },
                    durationInFrames: transitionFrames,
                  })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {!cleanCinema && (
        <div
          style={{
            position: 'absolute',
            top: 40,
            right: 40,
            padding: '8px 20px',
            borderRadius: 999,
            backgroundColor: 'rgba(3, 17, 20, 0.72)',
            border: '1.5px solid #F59E0B',
            color: '#FDE047',
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {brandHandle}
        </div>
      )}

      {!cleanCinema && (
        <TransitionSeries>
          {timeline.scenes.map((scene, index) => {
            const isLast = index === timeline.scenes.length - 1;
            return (
              <React.Fragment key={`cap-${scene.id || index}`}>
                <TransitionSeries.Sequence durationInFrames={scene.durationInFrames}>
                  <Captions words={scene.words || []} theme={timeline.theme} />
                </TransitionSeries.Sequence>
                {!isLast && (
                  <TransitionSeries.Transition
                    presentation={slide({ direction: 'from-right' })}
                    timing={springTiming({
                      config: { damping: 20, stiffness: 260 },
                      durationInFrames: transitionFrames,
                    })}
                  />
                )}
              </React.Fragment>
            );
          })}
        </TransitionSeries>
      )}
    </AbsoluteFill>
  );
};
