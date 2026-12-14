import Phaser from 'phaser';
import { soundEngine } from '../audio/SoundEngine';

export interface SlingshotConfig {
  anchorX: number;
  anchorY: number;
  maxPull: number;
  maxDownPull?: number;
  launchPower: number;
  gravityPerTick: number;
  showTrajectory: boolean;
}

export class SlingshotSystem {
  private scene: Phaser.Scene;
  private cfg: SlingshotConfig;
  private backBand: Phaser.GameObjects.Graphics;
  private frontBand: Phaser.GameObjects.Graphics;
  private trajectoryG: Phaser.GameObjects.Graphics;
  private isDragging = false;
  private pullX = 0;
  private pullY = 0;
  private targetPullX = 0;
  private targetPullY = 0;
  private lastRenderedX = NaN;
  private lastRenderedY = NaN;
  private activeSprite: Phaser.Physics.Matter.Image | null = null;
  private onLaunchCb: ((vx: number, vy: number) => void) | null = null;
  private onPullStartCb: (() => void) | null = null;
  private lastStretchSound = 0;
  private fullAim = false;

  constructor(scene: Phaser.Scene, cfg: SlingshotConfig) {
    this.scene = scene;
    this.cfg = cfg;
    this.pullX = cfg.anchorX;
    this.pullY = cfg.anchorY;
    this.targetPullX = cfg.anchorX;
    this.targetPullY = cfg.anchorY;

    // Split Y-slingshot: back branch behind chicken (depth 4), front branch in front (depth 13)
    const forkCenterY = cfg.anchorY + 66;
    scene.add.image(cfg.anchorX, forkCenterY, 'slingshot_back').setDepth(4).setOrigin(0.5, 0.5);
    scene.add.image(cfg.anchorX, forkCenterY, 'slingshot_front').setDepth(13).setOrigin(0.5, 0.5);

    this.backBand = scene.add.graphics().setDepth(5);
    this.frontBand = scene.add.graphics().setDepth(12);
    this.trajectoryG = scene.add.graphics().setDepth(11);

    this.drawBands(cfg.anchorX, cfg.anchorY, false);
  }

  public setShowTrajectory(show: boolean) {
    this.cfg.showTrajectory = show;
    if (!show && !this.fullAim) {
      this.trajectoryG.clear();
    } else if (this.isDragging) {
      this.lastRenderedX = NaN;
    }
  }

  public setFullAim(enabled: boolean) {
    this.fullAim = enabled;
    if (this.isDragging) {
      this.lastRenderedX = NaN;
    }
  }

  public attachChicken(
    chicken: Phaser.Physics.Matter.Image,
    onLaunch: (vx: number, vy: number) => void,
    onPullStart?: () => void
  ) {
    this.activeSprite = chicken;
    this.onLaunchCb = onLaunch;
    this.onPullStartCb = onPullStart ?? null;
    this.pullX = this.cfg.anchorX;
    this.pullY = this.cfg.anchorY;
    this.targetPullX = this.cfg.anchorX;
    this.targetPullY = this.cfg.anchorY;
    this.lastRenderedX = NaN;
    this.lastRenderedY = NaN;
    this.isDragging = false;
    chicken.setPosition(this.cfg.anchorX, this.cfg.anchorY);
    chicken.setRotation(0);
    this.drawBands(this.cfg.anchorX, this.cfg.anchorY, false);
    this.trajectoryG.clear();
  }

  public detach() {
    this.activeSprite = null;
    this.isDragging = false;
    this.lastRenderedX = NaN;
    this.lastRenderedY = NaN;
    this.trajectoryG.clear();
    this.drawBands(this.cfg.anchorX, this.cfg.anchorY, false);
  }

  public getIsDragging(): boolean {
    return this.isDragging;
  }

  public handlePointerDown(worldX: number, worldY: number): boolean {
    if (!this.activeSprite) return false;
    const dist = Phaser.Math.Distance.Between(worldX, worldY, this.cfg.anchorX, this.cfg.anchorY);
    if (dist <= 138) {
      this.isDragging = true;
      this.onPullStartCb?.();
      const initial = this.computeConstrainedPull(worldX, worldY);
      this.targetPullX = initial.x;
      this.targetPullY = initial.y;
      this.pullX = initial.x;
      this.pullY = initial.y;
      this.renderAimState();
      soundEngine.playStretch();
      return true;
    }
    return false;
  }

  public handlePointerMove(worldX: number, worldY: number) {
    if (!this.isDragging || !this.activeSprite) return;
    const next = this.computeConstrainedPull(worldX, worldY);

    // Weighted pointer-move smoothing/lerp with extra vertical stabilization
    // so fine up/down aiming is steady and free of pixel-stepping jitter.
    const moveDist = Math.hypot(next.x - this.targetPullX, next.y - this.targetPullY);
    const lerpX = moveDist < 7 ? 0.42 : 0.76;
    const lerpY = moveDist < 7 ? 0.30 : 0.68;

    this.targetPullX = Phaser.Math.Linear(this.targetPullX, next.x, lerpX);
    this.targetPullY = Phaser.Math.Linear(this.targetPullY, next.y, lerpY);

    const pullDist = Math.hypot(
      this.targetPullX - this.cfg.anchorX,
      this.targetPullY - this.cfg.anchorY
    );
    const now = this.scene.time.now;
    if (pullDist > 35 && now - this.lastStretchSound > 260) {
      this.lastStretchSound = now;
      soundEngine.playStretch();
    }
  }

  public update(dtSec: number) {
    if (!this.isDragging || !this.activeSprite) return;

    // Frame-synced exponential lerp keeps visual pull & trajectory rock-steady every frame
    const alphaX = 1 - Math.exp(-28 * Math.max(0.001, dtSec));
    const alphaY = 1 - Math.exp(-22 * Math.max(0.001, dtSec));
    this.pullX = Phaser.Math.Linear(this.pullX, this.targetPullX, alphaX);
    this.pullY = Phaser.Math.Linear(this.pullY, this.targetPullY, alphaY);

    if (
      Math.abs(this.pullX - this.lastRenderedX) > 0.03 ||
      Math.abs(this.pullY - this.lastRenderedY) > 0.03
    ) {
      this.renderAimState();
    }
  }

  public handlePointerUp(): boolean {
    if (!this.isDragging || !this.activeSprite) return false;
    this.isDragging = false;

    // Launch along the exact smoothed state shown by the trajectory curve
    const dx = this.cfg.anchorX - this.pullX;
    const dy = this.cfg.anchorY - this.pullY;
    const pullDist = Math.hypot(dx, dy);

    if (pullDist < 22) {
      this.pullX = this.cfg.anchorX;
      this.pullY = this.cfg.anchorY;
      this.targetPullX = this.cfg.anchorX;
      this.targetPullY = this.cfg.anchorY;
      this.activeSprite.setPosition(this.cfg.anchorX, this.cfg.anchorY);
      this.activeSprite.setRotation(0);
      this.drawBands(this.cfg.anchorX, this.cfg.anchorY, false);
      this.trajectoryG.clear();
      return false;
    }

    const vx = dx * this.cfg.launchPower;
    const vy = dy * this.cfg.launchPower;
    const cb = this.onLaunchCb;
    this.detach();
    cb?.(vx, vy);
    return true;
  }

  private computeConstrainedPull(worldX: number, worldY: number): { x: number; y: number } {
    let dx = worldX - this.cfg.anchorX;
    let dy = worldY - this.cfg.anchorY;

    const maxDown = this.cfg.maxDownPull ?? 114;
    if (dy > maxDown) {
      dy = maxDown;
    }

    const dist = Math.hypot(dx, dy);
    if (dist > this.cfg.maxPull) {
      const ratio = this.cfg.maxPull / dist;
      dx *= ratio;
      dy *= ratio;
    }

    return {
      x: this.cfg.anchorX + dx,
      y: this.cfg.anchorY + dy,
    };
  }

  private renderAimState() {
    if (!this.activeSprite) return;
    this.lastRenderedX = this.pullX;
    this.lastRenderedY = this.pullY;

    this.activeSprite.setPosition(this.pullX, this.pullY);

    // Smooth non-wrapping pitch angle so aiming straight up/down never flips 180 deg
    const aimDx = this.cfg.anchorX - this.pullX;
    const aimDy = this.cfg.anchorY - this.pullY;
    const forwardX = Math.max(24, Math.abs(aimDx));
    const smoothAngle = Phaser.Math.Clamp(Math.atan2(aimDy, forwardX) * 0.42, -0.65, 0.65);
    this.activeSprite.setRotation(aimDx < 0 ? -smoothAngle : smoothAngle);

    this.drawBands(this.pullX, this.pullY, true);

    const pullDist = Math.hypot(aimDx, aimDy);
    if ((this.cfg.showTrajectory || this.fullAim) && pullDist > 22) {
      const vx = aimDx * this.cfg.launchPower;
      const vy = aimDy * this.cfg.launchPower;
      this.drawTrajectory(this.pullX, this.pullY, vx, vy);
    } else {
      this.trajectoryG.clear();
    }
  }

  private drawBands(px: number, py: number, taut: boolean) {
    this.backBand.clear();
    this.frontBand.clear();

    // Exact fork tip positions matching slingshot_back & slingshot_front (110x195 centered at anchorY + 66)
    const leftTipX = this.cfg.anchorX - 24;
    const leftTipY = this.cfg.anchorY - 9;
    const rightTipX = this.cfg.anchorX + 22;
    const rightTipY = this.cfg.anchorY - 9;

    const thickness = taut ? 8 : 9;
    // Back band
    this.backBand.lineStyle(thickness, 0x29150a, 1);
    this.backBand.beginPath();
    this.backBand.moveTo(rightTipX, rightTipY);
    this.backBand.lineTo(px, py);
    this.backBand.strokePath();

    // Front band
    this.frontBand.lineStyle(thickness, 0x451a03, 1);
    this.frontBand.beginPath();
    this.frontBand.moveTo(leftTipX, leftTipY);
    this.frontBand.lineTo(px, py);
    this.frontBand.strokePath();

    // Leather pouch behind chicken when idle, wrapping pulled point when dragging
    if (taut) {
      this.frontBand.fillStyle(0x451a03, 1);
      this.frontBand.lineStyle(2, 0x1c1917, 1);
      this.frontBand.fillCircle(px - 6, py + 2, 10);
      this.frontBand.strokeCircle(px - 6, py + 2, 10);
    }
  }

  private drawTrajectory(startX: number, startY: number, vx: number, vy: number) {
    this.trajectoryG.clear();
    let x = startX;
    let y = startY;
    let curVx = vx;
    let curVy = vy;
    const airDamping = 1 - 0.004;
    const maxSteps = this.fullAim ? 140 : 54;

    // Smooth continuous guide curve underneath uniform arc-length dot markers
    this.trajectoryG.lineStyle(
      this.fullAim ? 3.5 : 2.5,
      this.fullAim ? 0xfacc15 : 0xffffff,
      this.fullAim ? 0.55 : 0.35
    );
    this.trajectoryG.beginPath();
    this.trajectoryG.moveTo(startX, startY);

    const dots: Array<{ x: number; y: number; progress: number }> = [];
    let arcAccum = 0;
    const dotSpacing = this.fullAim ? 32 : 28;
    let groundHitX: number | null = null;

    for (let step = 1; step <= maxSteps; step++) {
      const prevX = x;
      const prevY = y;
      curVy += this.cfg.gravityPerTick;
      curVx *= airDamping;
      curVy *= airDamping;
      x += curVx;
      y += curVy;

      if (y > 690) {
        groundHitX = x;
        this.trajectoryG.lineTo(x, 690);
        break;
      }

      this.trajectoryG.lineTo(x, y);
      arcAccum += Math.hypot(x - prevX, y - prevY);
      if (arcAccum >= dotSpacing) {
        arcAccum -= dotSpacing;
        dots.push({ x, y, progress: step / maxSteps });
      }
    }
    this.trajectoryG.strokePath();

    if (this.fullAim && groundHitX !== null) {
      this.trajectoryG.lineStyle(3, 0xfacc15, 0.9);
      this.trajectoryG.strokeCircle(groundHitX, 686, 12);
    }

    for (const d of dots) {
      const alpha = this.fullAim
        ? Math.max(0.35, 0.96 - d.progress * 0.65)
        : Math.max(0.24, 0.94 - d.progress * 0.72);
      const radius = this.fullAim
        ? Math.max(3.6, 6.2 - d.progress * 2.4)
        : Math.max(3.2, 6.0 - d.progress * 2.6);
      this.trajectoryG.fillStyle(this.fullAim ? 0xfef08a : 0xffffff, alpha);
      this.trajectoryG.fillCircle(d.x, d.y, radius);
    }
  }
}
