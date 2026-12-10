import Phaser from 'phaser';
import { soundEngine } from '../audio/SoundEngine';

export interface SlingshotConfig {
  anchorX: number;
  anchorY: number;
  maxPull: number;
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
    if (!show && !this.fullAim) this.trajectoryG.clear();
  }

  public setFullAim(enabled: boolean) {
    this.fullAim = enabled;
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
    this.isDragging = false;
    chicken.setPosition(this.cfg.anchorX, this.cfg.anchorY);
    chicken.setRotation(0);
    this.drawBands(this.cfg.anchorX, this.cfg.anchorY, false);
    this.trajectoryG.clear();
  }

  public detach() {
    this.activeSprite = null;
    this.isDragging = false;
    this.trajectoryG.clear();
    this.drawBands(this.cfg.anchorX, this.cfg.anchorY, false);
  }

  public getIsDragging(): boolean {
    return this.isDragging;
  }

  public handlePointerDown(worldX: number, worldY: number): boolean {
    if (!this.activeSprite) return false;
    const dist = Phaser.Math.Distance.Between(worldX, worldY, this.cfg.anchorX, this.cfg.anchorY);
    if (dist <= 125) {
      this.isDragging = true;
      this.onPullStartCb?.();
      this.updatePull(worldX, worldY);
      soundEngine.playStretch();
      return true;
    }
    return false;
  }

  public handlePointerMove(worldX: number, worldY: number) {
    if (!this.isDragging || !this.activeSprite) return;
    this.updatePull(worldX, worldY);
  }

  public handlePointerUp(): boolean {
    if (!this.isDragging || !this.activeSprite) return false;
    this.isDragging = false;

    const dx = this.cfg.anchorX - this.pullX;
    const dy = this.cfg.anchorY - this.pullY;
    const pullDist = Math.hypot(dx, dy);

    if (pullDist < 22) {
      this.pullX = this.cfg.anchorX;
      this.pullY = this.cfg.anchorY;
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

  private updatePull(worldX: number, worldY: number) {
    if (!this.activeSprite) return;
    let dx = worldX - this.cfg.anchorX;
    let dy = worldY - this.cfg.anchorY;
    const dist = Math.hypot(dx, dy);

    if (dist > this.cfg.maxPull) {
      const ratio = this.cfg.maxPull / dist;
      dx *= ratio;
      dy *= ratio;
    }

    if (dy > 95) dy = 95;

    this.pullX = this.cfg.anchorX + dx;
    this.pullY = this.cfg.anchorY + dy;

    this.activeSprite.setPosition(this.pullX, this.pullY);
    const angle = Math.atan2(this.cfg.anchorY - this.pullY, this.cfg.anchorX - this.pullX);
    this.activeSprite.setRotation(angle * 0.32);

    this.drawBands(this.pullX, this.pullY, true);

    if ((this.cfg.showTrajectory || this.fullAim) && dist > 22) {
      const vx = (this.cfg.anchorX - this.pullX) * this.cfg.launchPower;
      const vy = (this.cfg.anchorY - this.pullY) * this.cfg.launchPower;
      this.drawTrajectory(this.pullX, this.pullY, vx, vy);
    } else {
      this.trajectoryG.clear();
    }

    const now = this.scene.time.now;
    if (dist > 35 && now - this.lastStretchSound > 260) {
      this.lastStretchSound = now;
      soundEngine.playStretch();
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
    const maxSteps = this.fullAim ? 140 : 48;

    for (let step = 1; step <= maxSteps; step++) {
      curVy += this.cfg.gravityPerTick;
      curVx *= airDamping;
      curVy *= airDamping;
      x += curVx;
      y += curVy;

      if (y > 670) {
        if (this.fullAim) {
          this.trajectoryG.lineStyle(3, 0xfacc15, 0.9);
          this.trajectoryG.strokeCircle(x, 666, 13);
        }
        break;
      }
      if (step % 3 === 0) {
        const alpha = this.fullAim
          ? Math.max(0.32, 0.96 - step / 160)
          : Math.max(0.2, 0.94 - step / 55);
        const radius = this.fullAim
          ? Math.max(4, 7.2 - step * 0.022)
          : Math.max(3.5, 7 - step * 0.06);
        this.trajectoryG.fillStyle(this.fullAim ? 0xfef08a : 0xffffff, alpha);
        this.trajectoryG.lineStyle(2, this.fullAim ? 0xb45309 : 0x0f172a, alpha * 0.8);
        this.trajectoryG.fillCircle(x, y, radius);
        this.trajectoryG.strokeCircle(x, y, radius);
      }
    }
  }
}
