import Phaser from 'phaser';
import { soundEngine } from '../audio/SoundEngine';
import { SlingshotSystem } from '../entities/SlingshotSystem';
import { TextureGenerator } from '../graphics/TextureGenerator';
import { LEVELS } from '../levels/levelsData';
import { saveManager } from '../systems/SaveManager';
import { GROUND_Y, renderThemedWorld, WORLD_HEIGHT, WORLD_WIDTH } from '../systems/WorldRenderer';
import type {
  BlockDefinition,
  ChickenType,
  EnemyDefinition,
  EnemyType,
  HudSnapshot,
  LevelDefinition,
  LevelResult,
  MaterialType,
} from '../types';

interface BlockEntity {
  kind: 'block';
  sprite: Phaser.Physics.Matter.Image;
  material: MaterialType;
  w: number;
  h: number;
  hp: number;
  maxHp: number;
  damageStage: 0 | 1 | 2;
  destroyed: boolean;
}

interface EnemyEntity {
  kind: 'enemy';
  sprite: Phaser.Physics.Matter.Image;
  type: EnemyType;
  hp: number;
  maxHp: number;
  hasArmor: boolean;
  isBoss: boolean;
  isBoar: boolean;
  defeated: boolean;
  radius: number;
  scoreValue: number;
}

interface ChickenEntity {
  kind: 'chicken';
  sprite: Phaser.Physics.Matter.Image;
  type: ChickenType;
  abilityUsed: boolean;
  hasCollided: boolean;
  quakePrimed: boolean;
  isMini?: boolean;
}

type EntityRef = BlockEntity | EnemyEntity | ChickenEntity;

export interface GameSceneBridge {
  levelId: number;
  onHudUpdate: (hud: HudSnapshot) => void;
  onLevelComplete: (result: LevelResult) => void;
}

const SLINGSHOT_X = 250;
const SLINGSHOT_Y = 582;
const FORTRESS_ORIGIN_X = 1040;
const ARENA_CENTER_X = 670;
const ARENA_CENTER_Y = 470;
const GRAVITY_Y = 1.0;
// Approximate per-tick gravity delta at 60Hz Matter step (gravity.y * gravity.scale * 16.6667^2)
const GRAVITY_PER_TICK = 0.2778;

const MATERIAL_PROPS: Record<
  MaterialType,
  { hp: number; density: number; friction: number; restitution: number; score: number }
> = {
  glass: { hp: 24, density: 0.0014, friction: 0.35, restitution: 0.14, score: 500 },
  wood: { hp: 52, density: 0.0022, friction: 0.65, restitution: 0.1, score: 650 },
  stone: { hp: 118, density: 0.0044, friction: 0.8, restitution: 0.05, score: 900 },
  metal: { hp: 215, density: 0.0068, friction: 0.7, restitution: 0.08, score: 1200 },
  tnt: { hp: 14, density: 0.002, friction: 0.6, restitution: 0.12, score: 1500 },
  energy: { hp: 260, density: 0.0042, friction: 0.5, restitution: 0.18, score: 1400 },
};

const ENEMY_PROPS: Record<
  EnemyType,
  { hp: number; radius: number; score: number; armor: boolean; isBoar: boolean; isBoss: boolean }
> = {
  pig_normal: { hp: 22, radius: 26, score: 5000, armor: false, isBoar: false, isBoss: false },
  pig_worker: { hp: 28, radius: 26, score: 5500, armor: false, isBoar: false, isBoss: false },
  pig_helmet: { hp: 52, radius: 27, score: 6500, armor: true, isBoar: false, isBoss: false },
  pig_guard: { hp: 64, radius: 27, score: 7000, armor: false, isBoar: false, isBoss: false },
  boar_normal: { hp: 78, radius: 32, score: 8500, armor: false, isBoar: true, isBoss: false },
  boar_armored: { hp: 125, radius: 33, score: 10500, armor: true, isBoar: true, isBoss: false },
  boar_giant: { hp: 170, radius: 41, score: 15000, armor: false, isBoar: true, isBoss: false },
  boar_king: { hp: 340, radius: 53, score: 35000, armor: true, isBoar: true, isBoss: true },
  ngefet_pig: { hp: 680, radius: 74, score: 65000, armor: false, isBoar: true, isBoss: true },
  hybrid_ngefet_pig: { hp: 3400, radius: 66, score: 150000, armor: false, isBoar: true, isBoss: true },
  king_ngefet_pig: { hp: 34000, radius: 78, score: 500000, armor: true, isBoar: true, isBoss: true },
  mecha_ngefet_pig: { hp: 4200, radius: 70, score: 180000, armor: true, isBoar: true, isBoss: true },
  cyber_general_pig: { hp: 12000, radius: 76, score: 320000, armor: true, isBoar: true, isBoss: true },
  void_ngefet_pig: { hp: 18000, radius: 72, score: 420000, armor: false, isBoar: true, isBoss: true },
  emperor_overlord_pig: { hp: 85000, radius: 84, score: 1200000, armor: true, isBoar: true, isBoss: true },
};

const CHICKEN_PROPS: Record<ChickenType, { radius: number; density: number; power: number }> = {
  rocky: { radius: 28, density: 0.0042, power: 1.05 },
  speedy: { radius: 25, density: 0.0036, power: 1.0 },
  bomber: { radius: 29, density: 0.0046, power: 1.15 },
  heavy: { radius: 34, density: 0.0095, power: 1.65 },
  splitter: { radius: 23, density: 0.0034, power: 0.95 },
  quake: { radius: 34, density: 0.0095, power: 1.65 },
  king_rocky: { radius: 34, density: 0.0095, power: 16.5 },
  thunder: { radius: 29, density: 0.0044, power: 1.35 },
  phoenix: { radius: 30, density: 0.0048, power: 1.5 },
};

export class GameScene extends Phaser.Scene {
  private bridge!: GameSceneBridge;
  private level!: LevelDefinition;
  private slingshot!: SlingshotSystem;
  private clouds: Phaser.GameObjects.Container[] = [];

  private bodyMap = new Map<number, EntityRef>();
  private blocks: BlockEntity[] = [];
  private enemies: EnemyEntity[] = [];
  private activeChickens: ChickenEntity[] = [];
  private queueSprites: Phaser.GameObjects.Image[] = [];

  private remainingQueue: ChickenType[] = [];
  private loadedChicken: ChickenEntity | null = null;

  private phase: 'intro' | 'aiming' | 'flying' | 'settling' | 'ended' = 'intro';
  private cameraMode: 'auto' | 'overview' = 'auto';
  private score = 0;
  private blocksDestroyed = 0;
  private enemiesTotal = 0;
  private settleGraceUntil = 0;
  private flightStartAt = 0;
  private lowSpeedSince = 0;
  private camTargetX = FORTRESS_ORIGIN_X;
  private panDragStart: { x: number; scrollX: number } | null = null;
  private baseZoom = 1;

  constructor() {
    super({ key: 'GameScene' });
  }

  private getKingRockyScale(): number {
    if (this.level?.id === 30) return 25;
    if (this.level?.id === 20) return 10;
    if (this.level?.id === 19) return 2;
    return 1;
  }

  public init(data?: Partial<GameSceneBridge>) {
    const regBridge = this.game?.registry?.get('gameBridge') as GameSceneBridge | undefined;
    const resolved: GameSceneBridge = {
      levelId: data?.levelId ?? regBridge?.levelId ?? 1,
      onHudUpdate: data?.onHudUpdate ?? regBridge?.onHudUpdate ?? (() => {}),
      onLevelComplete: data?.onLevelComplete ?? regBridge?.onLevelComplete ?? (() => {}),
    };
    this.bridge = resolved;
    const found = LEVELS.find((l) => l.id === resolved.levelId) ?? LEVELS[0];
    this.level = found;
  }

  public create() {
    TextureGenerator.ensureAllCoreTextures(this);

    // Reset state
    this.bodyMap.clear();
    this.blocks = [];
    this.enemies = [];
    this.activeChickens = [];
    this.queueSprites = [];
    this.remainingQueue = [...this.level.chickens];
    this.loadedChicken = null;
    this.phase = 'intro';
    this.cameraMode = 'auto';
    this.score = 0;
    this.blocksDestroyed = 0;
    this.enemiesTotal = this.level.enemies.length;
    this.settleGraceUntil = this.time.now + 900;

    // Physics world setup
    const gravScale = this.level.gravityScale ?? 1;
    this.matter.world.setBounds(-120, -600, WORLD_WIDTH + 300, WORLD_HEIGHT + 700, 64, true, true, false, false);
    this.matter.world.setGravity(0, GRAVITY_Y * gravScale, 0.001);
    this.matter.world.engine.positionIterations = 10;
    this.matter.world.engine.velocityIterations = 8;

    // Ground collider
    this.matter.add.rectangle(WORLD_WIDTH / 2, GROUND_Y + 80, WORLD_WIDTH + 800, 160, {
      isStatic: true,
      friction: 0.9,
      restitution: 0.05,
      label: 'ground',
    });

    // Render themed world
    this.clouds = renderThemedWorld(this, this.level.theme);

    // Build slingshot
    const settings = saveManager.get().settings;
    this.slingshot = new SlingshotSystem(this, {
      anchorX: SLINGSHOT_X,
      anchorY: SLINGSHOT_Y,
      maxPull: 128,
      launchPower: 0.215,
      gravityPerTick: GRAVITY_PER_TICK * gravScale,
      showTrajectory: settings.trajectoryPreview,
    });

    // Spawn blocks & enemies
    this.level.blocks.forEach((b) => this.spawnBlock(b));
    this.level.enemies.forEach((e) => this.spawnEnemy(e));

    // Collision listener
    this.matter.world.on('collisionstart', this.handleCollisionStart, this);

    // Input handling
    this.input.on('pointerdown', this.onPointerDown, this);
    this.input.on('pointermove', this.onPointerMove, this);
    this.input.on('pointerup', this.onPointerUp, this);
    this.input.on('pointerupoutside', this.onPointerUp, this);

    // Camera setup & responsive resize
    this.cameras.main.setBounds(-100, -250, WORLD_WIDTH + 200, WORLD_HEIGHT + 300);
    this.updateCameraZoom();
    this.scale.on('resize', this.updateCameraZoom, this);

    // Start showing fortress briefly, then frame both slingshot and fortress cleanly
    this.camTargetX = FORTRESS_ORIGIN_X - 40;
    this.cameras.main.centerOn(this.camTargetX, ARENA_CENTER_Y);
    this.loadNextChicken();

    this.time.delayedCall(750, () => {
      if (this.phase === 'intro') {
        this.phase = 'aiming';
        this.camTargetX = ARENA_CENTER_X;
      }
    });

    this.emitHud();
  }

  private updateCameraZoom() {
    if (!this.cameras || !this.cameras.main) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    if (vw <= 0 || vh <= 0) return;

    // Uniform zoom fitting 1280x660 arena so slingshot + fortress are both big and crisp
    const fitW = vw / 1280;
    const fitH = vh / 660;
    this.baseZoom = Math.max(0.45, Math.min(1.35, Math.min(fitW, fitH)));
    this.applyCameraModeZoom();
  }

  private applyCameraModeZoom() {
    const cam = this.cameras.main;
    if (this.cameraMode === 'overview') {
      const overviewZoom = Math.max(
        0.4,
        Math.min(this.baseZoom * 0.88, this.scale.width / 1520)
      );
      cam.setZoom(overviewZoom);
      cam.centerOn(ARENA_CENTER_X + 60, ARENA_CENTER_Y - 15);
    } else {
      cam.setZoom(this.baseZoom);
      cam.centerOn(this.camTargetX, ARENA_CENTER_Y);
    }
  }

  public toggleCameraOverview() {
    if (this.phase === 'ended') return;
    this.cameraMode = this.cameraMode === 'auto' ? 'overview' : 'auto';
    this.applyCameraModeZoom();
    this.emitHud();
  }

  public setPaused(paused: boolean) {
    if (paused) {
      this.matter.world.pause();
    } else {
      this.matter.world.resume();
    }
  }

  public syncSettings() {
    const settings = saveManager.get().settings;
    this.slingshot?.setShowTrajectory(settings.trajectoryPreview);
  }

  private spawnBlock(def: BlockDefinition) {
    const props = MATERIAL_PROPS[def.material];
    const worldX = FORTRESS_ORIGIN_X + def.x;
    const worldY = GROUND_Y - def.y;
    const texKey = TextureGenerator.ensureBlockTexture(this, def.material, def.w, def.h, 0);

    const sprite = this.matter.add.image(worldX, worldY, texKey, undefined, {
      density: props.density,
      friction: props.friction,
      restitution: props.restitution,
      frictionAir: 0.012,
    });
    sprite.setDepth(6);
    if (def.angle) {
      sprite.setAngle(def.angle);
    }

    const body = sprite.body as MatterJS.BodyType;
    const entity: BlockEntity = {
      kind: 'block',
      sprite,
      material: def.material,
      w: def.w,
      h: def.h,
      hp: props.hp,
      maxHp: props.hp,
      damageStage: 0,
      destroyed: false,
    };
    this.bodyMap.set(body.id, entity);
    this.blocks.push(entity);
  }

  private spawnEnemy(def: EnemyDefinition) {
    const props = ENEMY_PROPS[def.type];
    const worldX = FORTRESS_ORIGIN_X + def.x;
    const worldY = GROUND_Y - def.y;
    const texKey = `enemy_${def.type}_healthy`;

    const sprite = this.matter.add.image(worldX, worldY, texKey, undefined, {
      shape: { type: 'circle', radius: props.radius },
      density: props.isBoss ? 0.005 : 0.0025,
      friction: 0.55,
      restitution: 0.22,
      frictionAir: 0.01,
    });
    sprite.setDepth(7);

    const body = sprite.body as MatterJS.BodyType;
    const entity: EnemyEntity = {
      kind: 'enemy',
      sprite,
      type: def.type,
      hp: props.hp,
      maxHp: props.hp,
      hasArmor: props.armor,
      isBoss: props.isBoss,
      isBoar: props.isBoar,
      defeated: false,
      radius: props.radius,
      scoreValue: props.score,
    };
    this.bodyMap.set(body.id, entity);
    this.enemies.push(entity);
  }

  private loadNextChicken() {
    this.clearQueueSprites();
    const nextType = this.remainingQueue.shift();
    if (!nextType) {
      this.loadedChicken = null;
      this.emitHud();
      return;
    }

    const props = CHICKEN_PROPS[nextType];
    const sprite = this.matter.add.image(SLINGSHOT_X, SLINGSHOT_Y, `chicken_${nextType}_idle`, undefined, {
      shape: { type: 'circle', radius: props.radius },
      density: props.density,
      friction: 0.45,
      restitution: 0.35,
      frictionAir: 0.004,
    });
    sprite.setDepth(10);
    sprite.setStatic(true);
    sprite.setSensor(true);

    const body = sprite.body as MatterJS.BodyType;
    const entity: ChickenEntity = {
      kind: 'chicken',
      sprite,
      type: nextType,
      abilityUsed: false,
      hasCollided: false,
      quakePrimed: false,
    };
    this.bodyMap.set(body.id, entity);
    this.loadedChicken = entity;

    this.slingshot.attachChicken(
      sprite,
      (vx, vy) => this.launchLoadedChicken(vx, vy),
      () => {
        if (this.loadedChicken) {
          this.loadedChicken.sprite.setTexture(`chicken_${this.loadedChicken.type}_pulled`);
        }
      }
    );

    // Draw waiting chickens behind slingshot
    this.remainingQueue.forEach((cType, idx) => {
      const qx = SLINGSHOT_X - 78 - idx * 54;
      const qy = GROUND_Y - 26;
      const qImg = this.add.image(qx, qy, `chicken_${cType}_idle`).setScale(0.58).setDepth(5);
      this.tweens.add({
        targets: qImg,
        y: qy - 6,
        duration: 600 + idx * 90,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
      this.queueSprites.push(qImg);
    });

    this.emitHud();
  }

  private clearQueueSprites() {
    this.queueSprites.forEach((s) => s.destroy());
    this.queueSprites = [];
  }

  private launchLoadedChicken(vx: number, vy: number) {
    if (!this.loadedChicken) return;
    const ch = this.loadedChicken;
    this.loadedChicken = null;

    if (this.cameraMode === 'overview') {
      this.cameraMode = 'auto';
      this.applyCameraModeZoom();
    }

    ch.sprite.setStatic(false);
    ch.sprite.setSensor(false);
    ch.sprite.setVelocity(vx, vy);
    ch.sprite.setAngularVelocity(0.04);
    ch.sprite.setTexture(`chicken_${ch.type}_flying`);
    this.activeChickens = [ch];
    this.phase = 'flying';
    this.flightStartAt = this.time.now;
    this.lowSpeedSince = 0;

    soundEngine.playLaunch(ch.type);
    this.spawnFeathers(ch.sprite.x, ch.sprite.y, ch.type, 7);
    this.emitHud();
  }

  public triggerSpecialAbility(): boolean {
    if (this.phase !== 'flying' || this.activeChickens.length === 0) return false;
    const primary = this.activeChickens[0];
    const info = CHICKEN_PROPS[primary.type];
    if (!info || primary.abilityUsed) return false;
    if (primary.type === 'rocky' || primary.type === 'heavy') return false;

    primary.abilityUsed = true;
    primary.sprite.setTexture(`chicken_${primary.type}_ability`);
    soundEngine.playAbility(primary.type);

    const body = primary.sprite.body as MatterJS.BodyType;
    const vx = body.velocity.x;
    const vy = body.velocity.y;

    if (primary.type === 'speedy') {
      const mag = Math.hypot(vx, vy) || 1;
      const boost = Math.min(34, Math.max(22, mag * 2.15));
      primary.sprite.setVelocity((vx / mag) * boost, (vy / mag) * boost);
      this.spawnFeathers(primary.sprite.x, primary.sprite.y, 'speedy', 12);
      this.spawnPopup(primary.sprite.x, primary.sprite.y - 36, 'TURBO!', '#FACC15');
    } else if (primary.type === 'bomber') {
      this.detonateExplosion(primary.sprite.x, primary.sprite.y, 190, 155);
      this.spawnPopup(primary.sprite.x, primary.sprite.y - 44, 'BOOM!', '#F97316');
      // Remove bomber body cleanly after explosion
      this.bodyMap.delete(body.id);
      primary.sprite.destroy();
      this.activeChickens = [];
      this.phase = 'settling';
      this.lowSpeedSince = this.time.now;
    } else if (primary.type === 'splitter') {
      const baseAngle = Math.atan2(vy, vx);
      const speed = Math.max(12, Math.hypot(vx, vy));
      [-0.32, 0.32].forEach((offset) => {
        const angle = baseAngle + offset;
        const cloneSprite = this.matter.add.image(
          primary.sprite.x,
          primary.sprite.y + offset * 28,
          'chicken_splitter_ability',
          undefined,
          {
            shape: { type: 'circle', radius: 15 },
            density: 0.0032,
            friction: 0.45,
            restitution: 0.35,
            frictionAir: 0.004,
          }
        );
        cloneSprite.setScale(0.84).setDepth(10);
        cloneSprite.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
        const cloneBody = cloneSprite.body as MatterJS.BodyType;
        const cloneEntity: ChickenEntity = {
          kind: 'chicken',
          sprite: cloneSprite,
          type: 'splitter',
          abilityUsed: true,
          hasCollided: false,
          quakePrimed: false,
          isMini: true,
        };
        this.bodyMap.set(cloneBody.id, cloneEntity);
        this.activeChickens.push(cloneEntity);
      });
      this.spawnFeathers(primary.sprite.x, primary.sprite.y, 'splitter', 10);
      this.spawnPopup(primary.sprite.x, primary.sprite.y - 34, 'TRIPLE!', '#38BDF8');
    } else if (primary.type === 'quake') {
      primary.quakePrimed = true;
      primary.sprite.setVelocity(vx * 0.14, 30);
      this.spawnFeathers(primary.sprite.x, primary.sprite.y, 'quake', 16);
      this.spawnPopup(primary.sprite.x, primary.sprite.y - 42, 'METEOR 3X!', '#C084FC');
    } else if (primary.type === 'king_rocky') {
      primary.quakePrimed = true;
      const baseAngle = Math.atan2(vy, vx);
      const speed = Math.max(16, Math.hypot(vx, vy) * 1.15);
      // Primary dives with meteor power; 4 clones fan out so total = 5 KING Rocky Chickens, all with 10x Meteor power!
      primary.sprite.setVelocity(Math.cos(baseAngle) * speed, Math.sin(baseAngle) * speed + 4);
      [-0.3, -0.15, 0.15, 0.3].forEach((offset) => {
        const angle = baseAngle + offset;
        const cloneSprite = this.matter.add.image(
          primary.sprite.x,
          primary.sprite.y + offset * 38,
          'chicken_king_rocky_ability',
          undefined,
          {
            shape: { type: 'circle', radius: CHICKEN_PROPS.king_rocky.radius },
            density: CHICKEN_PROPS.king_rocky.density,
            friction: 0.45,
            restitution: 0.35,
            frictionAir: 0.004,
          }
        );
        cloneSprite.setDepth(10);
        cloneSprite.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed + 4);
        const cloneBody = cloneSprite.body as MatterJS.BodyType;
        const cloneEntity: ChickenEntity = {
          kind: 'chicken',
          sprite: cloneSprite,
          type: 'king_rocky',
          abilityUsed: true,
          hasCollided: false,
          quakePrimed: true,
        };
        this.bodyMap.set(cloneBody.id, cloneEntity);
        this.activeChickens.push(cloneEntity);
      });
      const krScale = this.getKingRockyScale();
      this.spawnFeathers(primary.sprite.x, primary.sprite.y, 'king_rocky', 18);
      const label =
        krScale > 1 ? `5x KING ROCKY ${krScale}X!` : '5x KING METEOR!';
      this.spawnPopup(primary.sprite.x, primary.sprite.y - 48, label, '#FACC15');
    } else if (primary.type === 'thunder') {
      // Chain Lightning: zaps up to 5 nearby enemies or metal/energy/TNT blocks
      const cx = primary.sprite.x;
      const cy = primary.sprite.y;
      const targets: Array<{ x: number; y: number; dist: number; enemy?: EnemyEntity; block?: BlockEntity }> = [];
      for (const e of this.enemies) {
        if (e.defeated) continue;
        const d = Phaser.Math.Distance.Between(cx, cy, e.sprite.x, e.sprite.y);
        if (d <= 560) targets.push({ x: e.sprite.x, y: e.sprite.y, dist: d, enemy: e });
      }
      for (const b of this.blocks) {
        if (b.destroyed) continue;
        if (b.material !== 'energy' && b.material !== 'metal' && b.material !== 'tnt') continue;
        const d = Phaser.Math.Distance.Between(cx, cy, b.sprite.x, b.sprite.y);
        if (d <= 560) targets.push({ x: b.sprite.x, y: b.sprite.y, dist: d, block: b });
      }
      targets.sort((a, b) => a.dist - b.dist);
      const struck = targets.slice(0, 5);

      const boltG = this.add.graphics().setDepth(23);
      boltG.lineStyle(5, 0x22d3ee, 1);
      struck.forEach((t) => {
        const midX = (cx + t.x) / 2 + (Math.random() - 0.5) * 44;
        const midY = (cy + t.y) / 2 + (Math.random() - 0.5) * 44;
        boltG.beginPath();
        boltG.moveTo(cx, cy);
        boltG.lineTo(midX, midY);
        boltG.lineTo(t.x, t.y);
        boltG.strokePath();

        if (t.enemy) {
          t.enemy.hasArmor = false;
          this.damageEnemy(t.enemy, 720);
        } else if (t.block) {
          this.damageBlock(t.block, 480);
        }
      });
      this.tweens.add({
        targets: boltG,
        alpha: 0,
        duration: 320,
        onComplete: () => boltG.destroy(),
      });
      primary.sprite.setVelocity(vx * 1.35, Math.max(vy, 6));
      this.spawnFeathers(cx, cy, 'thunder', 12);
      this.spawnPopup(cx, cy - 42, 'PETIR BERANTAI!', '#22D3EE');
    } else if (primary.type === 'phoenix') {
      // Solar Firestorm: dashes ahead and drops 4 explosive fireballs!
      const baseAngle = Math.atan2(vy, vx);
      const speed = Math.max(15, Math.hypot(vx, vy) * 1.35);
      primary.sprite.setVelocity(Math.cos(baseAngle) * speed, Math.sin(baseAngle) * speed - 2);
      [-1.5, -0.5, 0.5, 1.5].forEach((spread) => {
        const fbSprite = this.matter.add.image(
          primary.sprite.x + spread * 28,
          primary.sprite.y + 18,
          'p_fireball',
          undefined,
          {
            shape: { type: 'circle', radius: 14 },
            density: 0.004,
            friction: 0.2,
            restitution: 0.2,
            frictionAir: 0.002,
          }
        );
        fbSprite.setDepth(12);
        fbSprite.setVelocity(vx * 0.45 + spread * 4.5, 11 + Math.abs(spread) * 2);
        const fbBody = fbSprite.body as MatterJS.BodyType;
        const fbEntity: ChickenEntity = {
          kind: 'chicken',
          sprite: fbSprite,
          type: 'phoenix',
          abilityUsed: true,
          hasCollided: false,
          quakePrimed: true,
          isMini: true,
        };
        this.bodyMap.set(fbBody.id, fbEntity);
        this.activeChickens.push(fbEntity);
      });
      this.spawnFeathers(primary.sprite.x, primary.sprite.y, 'phoenix', 14);
      this.spawnPopup(primary.sprite.x, primary.sprite.y - 44, 'HUJAN BOLA API!', '#FB923C');
    }

    this.emitHud();
    return true;
  }

  private detonateExplosion(cx: number, cy: number, radius: number, maxDamage: number) {
    soundEngine.playExplosion();
    this.cameras.main.shake(260, 0.015);

    // Visual explosion ring & fireball
    const ring = this.add.circle(cx, cy, 24, 0xf97316, 0.75).setDepth(20);
    ring.setStrokeStyle(6, 0xfef08a, 1);
    this.tweens.add({
      targets: ring,
      radius: radius,
      alpha: 0,
      duration: 340,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });

    const emitter = this.add.particles(cx, cy, 'p_fire', {
      speed: { min: 110, max: 360 },
      scale: { start: 1.4, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: 460,
      quantity: 24,
      emitting: false,
    }).setDepth(21);
    emitter.explode(24);
    this.time.delayedCall(600, () => emitter.destroy());

    // Apply radial damage and clamped impulse
    for (const block of [...this.blocks]) {
      if (block.destroyed) continue;
      const dist = Phaser.Math.Distance.Between(cx, cy, block.sprite.x, block.sprite.y);
      if (dist <= radius) {
        const falloff = 1 - dist / radius;
        const matFactor =
          block.material === 'tnt'
            ? 2.6
            : block.material === 'energy'
            ? 2.2
            : block.material === 'glass'
            ? 1.6
            : block.material === 'wood'
            ? 1.25
            : block.material === 'stone'
            ? 0.75
            : 0.55;
        this.damageBlock(block, maxDamage * falloff * matFactor);

        if (!block.destroyed && block.sprite.body) {
          const angle = Math.atan2(block.sprite.y - cy, block.sprite.x - cx);
          const force = Math.min(0.18, 0.14 * falloff);
          block.sprite.applyForce(new Phaser.Math.Vector2(Math.cos(angle) * force, Math.sin(angle) * force - 0.03));
        }
      }
    }

    for (const enemy of [...this.enemies]) {
      if (enemy.defeated) continue;
      const dist = Phaser.Math.Distance.Between(cx, cy, enemy.sprite.x, enemy.sprite.y);
      if (dist <= radius) {
        const falloff = 1 - dist / radius;
        this.damageEnemy(enemy, maxDamage * falloff * 1.15);
      }
    }
  }

  private onPointerDown(pointer: Phaser.Input.Pointer) {
    if (this.phase === 'ended' || !this.matter.world.enabled) return;
    soundEngine.unlock();

    const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);

    if (this.phase === 'aiming' && this.loadedChicken) {
      const grabbed = this.slingshot.handlePointerDown(worldPt.x, worldPt.y);
      if (grabbed) return;
    }

    if (this.phase === 'flying') {
      const activated = this.triggerSpecialAbility();
      if (activated) return;
    }

    // Allow dragging camera horizontally when aiming/intro to inspect the fortress
    if (this.phase === 'aiming' || this.phase === 'intro') {
      this.panDragStart = { x: pointer.x, scrollX: this.cameras.main.scrollX };
    }
  }

  private onPointerMove(pointer: Phaser.Input.Pointer) {
    if (this.slingshot.getIsDragging()) {
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      this.slingshot.handlePointerMove(worldPt.x, worldPt.y);
      return;
    }

    if (this.panDragStart && pointer.isDown && this.cameraMode === 'auto') {
      const dx = (this.panDragStart.x - pointer.x) / this.cameras.main.zoom;
      this.cameras.main.scrollX = Phaser.Math.Clamp(
        this.panDragStart.scrollX + dx,
        0,
        WORLD_WIDTH - this.scale.width / this.cameras.main.zoom
      );
      this.camTargetX = this.cameras.main.scrollX + (this.scale.width / this.cameras.main.zoom) * 0.5;
    }
  }

  private onPointerUp() {
    this.panDragStart = null;
    if (this.slingshot.getIsDragging()) {
      const launched = this.slingshot.handlePointerUp();
      if (!launched && this.loadedChicken) {
        this.loadedChicken.sprite.setTexture(`chicken_${this.loadedChicken.type}_idle`);
      }
    }
  }

  private handleCollisionStart(event: Phaser.Physics.Matter.Events.CollisionStartEvent) {
    if (this.time.now < this.settleGraceUntil) return;

    for (const pair of event.pairs) {
      const bodyA = pair.bodyA as MatterJS.BodyType;
      const bodyB = pair.bodyB as MatterJS.BodyType;

      const refA = this.bodyMap.get(bodyA.id);
      const refB = this.bodyMap.get(bodyB.id);

      const relVx = bodyA.velocity.x - bodyB.velocity.x;
      const relVy = bodyA.velocity.y - bodyB.velocity.y;
      const impactSpeed = Math.hypot(relVx, relVy);

      if (impactSpeed < 1.35) continue;

      this.processImpactPair(refA, refB, bodyA, bodyB, impactSpeed);
      this.processImpactPair(refB, refA, bodyB, bodyA, impactSpeed);
    }
  }

  private processImpactPair(
    target: EntityRef | undefined,
    other: EntityRef | undefined,
    targetBody: MatterJS.BodyType,
    otherBody: MatterJS.BodyType,
    impactSpeed: number
  ) {
    if (!target) return;

    // Handle chicken collision expression + meteor quake trigger
    if (target.kind === 'chicken') {
      if (!target.hasCollided && impactSpeed > 2.2) {
        target.hasCollided = true;
        target.sprite.setTexture(`chicken_${target.type}_impact`);
        this.spawnFeathers(target.sprite.x, target.sprite.y, target.type, 5);
      }
      if (target.quakePrimed) {
        target.quakePrimed = false;
        if (target.type === 'king_rocky') {
          const krScale = this.getKingRockyScale();
          const blastRadius =
            krScale >= 25 ? 980 : krScale >= 10 ? 880 : krScale >= 2 ? 760 : 680;
          this.detonateExplosion(target.sprite.x, target.sprite.y, blastRadius, 4650 * krScale);
          this.spawnPopup(
            target.sprite.x,
            target.sprite.y - 46,
            krScale > 1 ? `KING BOOM ${krScale}X!` : 'KING BOOM!',
            '#FACC15'
          );
        } else if (target.type === 'phoenix') {
          this.detonateExplosion(target.sprite.x, target.sprite.y, 230, 960);
          const fBody = target.sprite.body as MatterJS.BodyType;
          if (fBody) this.bodyMap.delete(fBody.id);
          target.sprite.destroy();
        } else {
          // Repaired Meteor Chicken: 3x Bomber Chicken scale (radius 190*3 = 570, damage 155*3 = 465)
          this.detonateExplosion(target.sprite.x, target.sprite.y, 570, 465);
          this.spawnPopup(target.sprite.x, target.sprite.y - 44, 'MEGA METEOR!', '#C084FC');
        }
      }
      return;
    }

    // Calculate effective kinetic impact energy
    const otherMass = otherBody.isStatic ? targetBody.mass * 1.15 : Math.min(18, otherBody.mass);
    let baseDamage = impactSpeed * (0.95 + otherMass * 0.35);

    if (other?.kind === 'chicken') {
      const cProp = CHICKEN_PROPS[other.type];
      const krScale = other.type === 'king_rocky' ? this.getKingRockyScale() : 1;
      baseDamage *= cProp.power * krScale * 1.35;

      if (target.kind === 'block') {
        if (other.type === 'speedy' && (target.material === 'glass' || target.material === 'wood')) {
          baseDamage *= 1.9;
        } else if (
          (other.type === 'heavy' || other.type === 'quake' || other.type === 'king_rocky') &&
          (target.material === 'stone' || target.material === 'metal')
        ) {
          baseDamage *= 1.85;
        } else if (other.type === 'thunder' && (target.material === 'energy' || target.material === 'metal')) {
          baseDamage *= 2.8;
        } else if (other.type === 'rocky' && target.material === 'wood') {
          baseDamage *= 1.45;
        }
      }
    }

    if (target.kind === 'block') {
      if (baseDamage > 3.5) {
        soundEngine.playMaterialImpact(target.material, impactSpeed);
        this.damageBlock(target, baseDamage);
      }
    } else if (target.kind === 'enemy') {
      if (baseDamage > 2.6) {
        this.damageEnemy(target, baseDamage);
      }
    }
  }

  private damageBlock(block: BlockEntity, amount: number) {
    if (block.destroyed) return;
    block.hp -= amount;

    if (block.hp <= 0) {
      block.destroyed = true;
      const bx = block.sprite.x;
      const by = block.sprite.y;
      const mat = block.material;
      this.blocksDestroyed++;
      const pts = MATERIAL_PROPS[mat].score;
      this.addScore(pts, bx, by, '#FDE047');
      soundEngine.playDestroy(mat);
      this.spawnDebris(bx, by, mat);

      const body = block.sprite.body as MatterJS.BodyType;
      if (body) this.bodyMap.delete(body.id);
      block.sprite.destroy();

      if (mat === 'tnt') {
        this.detonateExplosion(bx, by, 250, 440);
        this.spawnPopup(bx, by - 36, 'KABOOM!', '#EF4444');
      }
      return;
    }

    const ratio = block.hp / block.maxHp;
    const nextStage: 0 | 1 | 2 = ratio < 0.38 ? 2 : ratio < 0.72 ? 1 : 0;
    if (nextStage !== block.damageStage) {
      block.damageStage = nextStage;
      const texKey = TextureGenerator.ensureBlockTexture(
        this,
        block.material,
        block.w,
        block.h,
        nextStage
      );
      block.sprite.setTexture(texKey);
    }
  }

  private damageEnemy(enemy: EnemyEntity, amount: number) {
    if (enemy.defeated) return;

    // Armored enemies absorb 35% damage until armor breaks
    let effectiveDamage = amount;
    if (enemy.hasArmor && !enemy.isBoss) {
      effectiveDamage *= 0.65;
    }

    enemy.hp -= effectiveDamage;

    // Helmet / armor knock-off visual
    if (enemy.hasArmor && !enemy.isBoss && enemy.hp < enemy.maxHp * 0.55) {
      enemy.hasArmor = false;
      this.spawnPopup(enemy.sprite.x, enemy.sprite.y - 34, 'PELINDUNG PECAH!', '#E2E8F0');
    }

    if (enemy.hp <= 0) {
      this.defeatEnemy(enemy);
      return;
    }

    // Hurt expression & boss hit reaction
    const armorSuffix = (enemy.type === 'pig_helmet' || enemy.type === 'boar_armored') && !enemy.hasArmor ? '_noarmor' : '';
    enemy.sprite.setTexture(`enemy_${enemy.type}_hurt${armorSuffix}`);

    if (enemy.isBoss) {
      this.cameras.main.shake(150, 0.008);
      this.tweens.add({
        targets: enemy.sprite,
        scaleX: 1.12,
        scaleY: 0.88,
        duration: 90,
        yoyo: true,
      });
      this.emitHud();
    }
  }

  private defeatEnemy(enemy: EnemyEntity) {
    if (enemy.defeated) return;
    enemy.defeated = true;
    soundEngine.playEnemyDefeat(enemy.isBoar, enemy.isBoss);
    this.addScore(enemy.scoreValue, enemy.sprite.x, enemy.sprite.y, enemy.isBoss ? '#FBBF24' : '#4ADE80');

    // Dust & pop puff
    const puff = this.add.particles(enemy.sprite.x, enemy.sprite.y, 'p_dust', {
      speed: { min: 40, max: 190 },
      scale: { start: 1.1, end: 0 },
      alpha: { start: 0.9, end: 0 },
      lifespan: 420,
      quantity: enemy.isBoss ? 28 : 12,
      emitting: false,
    }).setDepth(18);
    puff.explode(enemy.isBoss ? 28 : 12);
    this.time.delayedCall(550, () => puff.destroy());

    if (enemy.isBoss) {
      this.cameras.main.shake(380, 0.02);
      this.spawnPopup(enemy.sprite.x, enemy.sprite.y - 60, 'RAJA DIKALAHKAN!', '#FACC15');
    }

    const body = enemy.sprite.body as MatterJS.BodyType;
    if (body) this.bodyMap.delete(body.id);
    enemy.sprite.destroy();
    this.emitHud();
  }

  private spawnDebris(x: number, y: number, material: MaterialType) {
    const texMap: Record<MaterialType, string> = {
      wood: 'p_wood',
      glass: 'p_glass',
      stone: 'p_stone',
      metal: 'p_metal',
      tnt: 'p_tnt',
      energy: 'p_energy',
    };
    const emitter = this.add.particles(x, y, texMap[material], {
      speed: { min: 60, max: 240 },
      angle: { min: 180, max: 360 },
      gravityY: 520,
      rotate: { min: 0, max: 360 },
      scale: { start: 1, end: 0.3 },
      alpha: { start: 1, end: 0 },
      lifespan: 520,
      quantity: material === 'glass' || material === 'energy' ? 14 : 9,
      emitting: false,
    }).setDepth(16);
    emitter.explode(material === 'glass' || material === 'energy' ? 14 : 9);
    this.time.delayedCall(600, () => emitter.destroy());
  }

  private spawnFeathers(x: number, y: number, type: ChickenType, qty: number) {
    const map: Record<ChickenType, string> = {
      rocky: 'p_feather_red',
      speedy: 'p_feather_yellow',
      bomber: 'p_feather_black',
      heavy: 'p_feather_white',
      splitter: 'p_feather_blue',
      quake: 'p_feather_purple',
      king_rocky: 'p_feather_gold',
      thunder: 'p_feather_cyan',
      phoenix: 'p_feather_flame',
    };
    const emitter = this.add.particles(x, y, map[type], {
      speed: { min: 40, max: 170 },
      gravityY: 220,
      rotate: { min: 0, max: 360 },
      alpha: { start: 1, end: 0 },
      lifespan: 550,
      quantity: qty,
      emitting: false,
    }).setDepth(15);
    emitter.explode(qty);
    this.time.delayedCall(650, () => emitter.destroy());
  }

  private addScore(points: number, x: number, y: number, color: string) {
    this.score += points;
    this.spawnPopup(x, y - 16, `+${points}`, color);
    this.emitHud();
  }

  private spawnPopup(x: number, y: number, label: string, color: string) {
    const txt = this.add
      .text(x, y, label, {
        fontFamily: 'Arial Rounded MT Bold, Trebuchet MS, sans-serif',
        fontSize: '24px',
        fontStyle: 'bold',
        color,
        stroke: '#0F172A',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: txt,
      y: y - 48,
      alpha: 0,
      duration: 820,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public update(_time: number, delta: number) {
    // Animate clouds gently
    const dtSec = Math.min(delta, 50) / 1000;
    for (const c of this.clouds) {
      c.x += 12 * dtSec;
      if (c.x > WORLD_WIDTH + 180) c.x = -180;
    }

    if (this.phase === 'ended' || !this.matter.world.enabled) return;

    // Out-of-bounds enemy defeat check
    for (const enemy of this.enemies) {
      if (enemy.defeated) continue;
      if (enemy.sprite.x < -120 || enemy.sprite.x > WORLD_WIDTH + 150 || enemy.sprite.y > WORLD_HEIGHT + 80) {
        this.defeatEnemy(enemy);
      }
    }

    // Check immediate victory when all enemies are defeated and debris is slowing
    const aliveEnemies = this.enemies.filter((e) => !e.defeated).length;

    // Camera follow logic
    const settings = saveManager.get().settings;
    if (this.cameraMode === 'auto' && !this.panDragStart) {
      if (this.phase === 'flying' && this.activeChickens.length > 0 && settings.cameraFollow) {
        this.camTargetX = Phaser.Math.Clamp(
          this.activeChickens[0].sprite.x + 80,
          ARENA_CENTER_X - 40,
          FORTRESS_ORIGIN_X + 120
        );
      }

      const cam = this.cameras.main;
      const curCenterX = cam.scrollX + cam.width * 0.5;
      const nextCenterX = Phaser.Math.Linear(curCenterX, this.camTargetX, 0.08);
      cam.centerOn(nextCenterX, ARENA_CENTER_Y);
    }

    // Turn / settle detection
    if (this.phase === 'flying' || this.phase === 'settling') {
      const elapsed = this.time.now - this.flightStartAt;
      let maxSpeed = 0;

      for (const ch of this.activeChickens) {
        if (!ch.sprite.active || !ch.sprite.body) continue;
        const body = ch.sprite.body as MatterJS.BodyType;
        const spd = Math.hypot(body.velocity.x, body.velocity.y);
        maxSpeed = Math.max(maxSpeed, spd);

        if (ch.sprite.x < -140 || ch.sprite.x > WORLD_WIDTH + 160 || ch.sprite.y > WORLD_HEIGHT + 120) {
          this.bodyMap.delete(body.id);
          ch.sprite.destroy();
        }
      }

      this.activeChickens = this.activeChickens.filter((c) => c.sprite.active);

      for (const b of this.blocks) {
        if (b.destroyed || !b.sprite.body) continue;
        const spd = Math.hypot(b.sprite.body.velocity.x, b.sprite.body.velocity.y);
        if (spd > maxSpeed) maxSpeed = spd;
      }
      for (const e of this.enemies) {
        if (e.defeated || !e.sprite.body) continue;
        const spd = Math.hypot(e.sprite.body.velocity.x, e.sprite.body.velocity.y);
        if (spd > maxSpeed) maxSpeed = spd;
      }

      if (this.activeChickens.length === 0 || (maxSpeed < 0.48 && elapsed > 900)) {
        if (this.lowSpeedSince === 0) {
          this.lowSpeedSince = this.time.now;
        }
      } else {
        this.lowSpeedSince = 0;
      }

      const settledLongEnough = this.lowSpeedSince > 0 && this.time.now - this.lowSpeedSince > 850;
      const timedOut = elapsed > 6800;

      if (settledLongEnough || timedOut) {
        this.finishTurn(aliveEnemies);
      }
    }
  }

  private finishTurn(aliveEnemies: number) {
    // Cleanup spent chickens
    for (const ch of this.activeChickens) {
      if (ch.sprite.active) {
        const body = ch.sprite.body as MatterJS.BodyType;
        if (body) this.bodyMap.delete(body.id);
        this.spawnFeathers(ch.sprite.x, ch.sprite.y, ch.type, 5);
        ch.sprite.destroy();
      }
    }
    this.activeChickens = [];

    if (aliveEnemies === 0) {
      this.resolveLevelEnd(true);
      return;
    }

    if (this.remainingQueue.length > 0) {
      this.phase = 'aiming';
      this.camTargetX = ARENA_CENTER_X;
      this.loadNextChicken();
      this.emitHud();
    } else {
      this.resolveLevelEnd(false);
    }
  }

  private async resolveLevelEnd(won: boolean) {
    if (this.phase === 'ended') return;
    this.phase = 'ended';

    const chickensLeft = this.remainingQueue.length + (this.loadedChicken ? 1 : 0);
    const unusedChickenBonus = won ? chickensLeft * 10000 : 0;
    const finalScore = this.score + unusedChickenBonus;

    let stars = 0;
    if (won) {
      const [s1, s2, s3] = this.level.starThresholds;
      stars = finalScore >= s3 ? 3 : finalScore >= s2 ? 2 : finalScore >= s1 ? 1 : 1;
      soundEngine.playVictory();
      // Victory hop for waiting chickens
      this.queueSprites.forEach((qs, idx) => {
        const cType = this.remainingQueue[idx];
        if (cType) qs.setTexture(`chicken_${cType}_win`);
      });
    } else {
      soundEngine.playDefeat();
    }

    let isNewBest = false;
    let newlyUnlockedChicken: ChickenType | undefined;
    if (won) {
      const res = await saveManager.recordLevelWin(this.level.id, finalScore, stars);
      isNewBest = res.isNewBest;
      newlyUnlockedChicken = res.newlyUnlockedChicken;
    }

    const enemiesDefeated = this.enemies.filter((e) => e.defeated).length;

    this.time.delayedCall(650, () => {
      this.bridge?.onLevelComplete?.({
        levelId: this.level.id,
        won,
        score: finalScore,
        stars,
        enemiesDefeated,
        enemiesTotal: this.enemiesTotal,
        blocksDestroyed: this.blocksDestroyed,
        chickensLeft,
        unusedChickenBonus,
        isNewBest,
        newlyUnlockedChicken,
      });
    });
  }

  private emitHud() {
    const aliveBosses = this.enemies.filter((e) => e.isBoss && !e.defeated);
    const bossPriority: EnemyType[] = [
      'emperor_overlord_pig',
      'cyber_general_pig',
      'void_ngefet_pig',
      'mecha_ngefet_pig',
      'king_ngefet_pig',
      'hybrid_ngefet_pig',
      'ngefet_pig',
      'boar_king',
    ];
    const bossNameMap: Partial<Record<EnemyType, string>> = {
      emperor_overlord_pig: 'Dark Emperor Overlord PIG',
      cyber_general_pig: 'Cyber General PIG',
      void_ngefet_pig: 'Void Ngefet PIG',
      mecha_ngefet_pig: 'Mecha Ngefet PIG',
      king_ngefet_pig: 'King Ngefet PIG',
      hybrid_ngefet_pig: 'Hybrid Ngefet PIG',
      ngefet_pig: 'Ngefet PIG',
      boar_king: 'Raja Babi Hutan',
    };
    const primaryBossType = bossPriority.find((t) => aliveBosses.some((b) => b.type === t)) ?? null;
    const sameTypeBosses = primaryBossType
      ? this.enemies.filter((e) => e.type === primaryBossType)
      : [];
    const bossHp =
      sameTypeBosses.length > 0
        ? sameTypeBosses.reduce((sum, b) => sum + (b.defeated ? 0 : Math.max(0, Math.ceil(b.hp))), 0)
        : null;
    const bossMaxHp =
      sameTypeBosses.length > 0
        ? sameTypeBosses.reduce((sum, b) => sum + b.maxHp, 0)
        : null;
    const bossName = primaryBossType ? bossNameMap[primaryBossType] ?? 'Boss' : null;

    const active = this.activeChickens[0] ?? this.loadedChicken;
    const activeType = active ? active.type : null;
    const abilityAvailable =
      this.phase === 'flying' &&
      this.activeChickens.length > 0 &&
      !this.activeChickens[0].abilityUsed &&
      (this.activeChickens[0].type === 'speedy' ||
        this.activeChickens[0].type === 'bomber' ||
        this.activeChickens[0].type === 'splitter' ||
        this.activeChickens[0].type === 'quake' ||
        this.activeChickens[0].type === 'king_rocky' ||
        this.activeChickens[0].type === 'thunder' ||
        this.activeChickens[0].type === 'phoenix');

    const save = saveManager.get();

    this.bridge?.onHudUpdate?.({
      levelId: this.level.id,
      levelName: this.level.name,
      chapter: this.level.chapter,
      score: this.score,
      highScore: save.highScoresByLevel[this.level.id] ?? 0,
      remainingChickens: [
        ...(this.loadedChicken ? [this.loadedChicken.type] : []),
        ...this.remainingQueue,
      ],
      activeChicken: activeType,
      abilityAvailable,
      abilityUsed: this.activeChickens[0]?.abilityUsed ?? false,
      enemiesRemaining: this.enemies.filter((e) => !e.defeated).length,
      enemiesTotal: this.enemiesTotal,
      bossHp,
      bossMaxHp,
      bossName,
      kingRockyPowerScale: this.getKingRockyScale(),
      tutorialHint: this.level.tutorialHint,
      cameraMode: this.cameraMode,
    });
  }
}
