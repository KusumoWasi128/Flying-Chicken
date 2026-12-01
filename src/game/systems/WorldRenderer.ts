import Phaser from 'phaser';
import type { WorldTheme } from '../types';

export const WORLD_WIDTH = 2000;
export const WORLD_HEIGHT = 860;
export const GROUND_Y = 720;

interface ThemePalette {
  skyTop: number;
  skyBottom: number;
  sunColor: number;
  farHill: number;
  midHill: number;
  nearHill: number;
  groundDirt: number;
  groundTurf: number;
  turfHighlight: number;
  accentProp: 'trees' | 'pine' | 'banners' | 'rocks' | 'steel' | 'volcano' | 'crystals' | 'cyber' | 'cosmic';
}

const THEMES: Record<WorldTheme, ThemePalette> = {
  hills: {
    skyTop: 0x0284c7,
    skyBottom: 0xbae6fd,
    sunColor: 0xfef08a,
    farHill: 0x86efac,
    midHill: 0x4ade80,
    nearHill: 0x22c55e,
    groundDirt: 0x78350f,
    groundTurf: 0x16a34a,
    turfHighlight: 0x4ade80,
    accentProp: 'trees',
  },
  meadow: {
    skyTop: 0x0ea5e9,
    skyBottom: 0xe0f2fe,
    sunColor: 0xfde047,
    farHill: 0xa7f3d0,
    midHill: 0x34d399,
    nearHill: 0x10b981,
    groundDirt: 0x78350f,
    groundTurf: 0x15803d,
    turfHighlight: 0x86efac,
    accentProp: 'trees',
  },
  forest: {
    skyTop: 0x0369a1,
    skyBottom: 0xbaf2ef,
    sunColor: 0xfef9c3,
    farHill: 0x6ee7b7,
    midHill: 0x059669,
    nearHill: 0x047857,
    groundDirt: 0x713f12,
    groundTurf: 0x166534,
    turfHighlight: 0x4ade80,
    accentProp: 'pine',
  },
  pig_fortress: {
    skyTop: 0xea580c,
    skyBottom: 0xfed7aa,
    sunColor: 0xfef08a,
    farHill: 0xfdba74,
    midHill: 0x84cc16,
    nearHill: 0x4d7c0f,
    groundDirt: 0x7c2d12,
    groundTurf: 0x3f6212,
    turfHighlight: 0x84cc16,
    accentProp: 'banners',
  },
  boar_territory: {
    skyTop: 0xb45309,
    skyBottom: 0xfde68a,
    sunColor: 0xfbbf24,
    farHill: 0xd97706,
    midHill: 0x78350f,
    nearHill: 0x3f6212,
    groundDirt: 0x5c2d16,
    groundTurf: 0x4d7c0f,
    turfHighlight: 0xa3e635,
    accentProp: 'rocks',
  },
  iron_fortress: {
    skyTop: 0x334155,
    skyBottom: 0x94a3b8,
    sunColor: 0xe2e8f0,
    farHill: 0x64748b,
    midHill: 0x475569,
    nearHill: 0x334155,
    groundDirt: 0x1e293b,
    groundTurf: 0x475569,
    turfHighlight: 0x94a3b8,
    accentProp: 'steel',
  },
  boss_arena: {
    skyTop: 0x7f1d1d,
    skyBottom: 0xfb923c,
    sunColor: 0xfef08a,
    farHill: 0x991b1b,
    midHill: 0x450a0a,
    nearHill: 0x292524,
    groundDirt: 0x292524,
    groundTurf: 0x57534e,
    turfHighlight: 0xa8a29e,
    accentProp: 'volcano',
  },
  pig_transform: {
    skyTop: 0x2e1065,
    skyBottom: 0xa855f7,
    sunColor: 0xf0abfc,
    farHill: 0x581c87,
    midHill: 0x3b0764,
    nearHill: 0x1e1b4b,
    groundDirt: 0x1e1b4b,
    groundTurf: 0x4c1d95,
    turfHighlight: 0x4ade80,
    accentProp: 'crystals',
  },
  cyber_mecha: {
    skyTop: 0x090d1a,
    skyBottom: 0x0369a1,
    sunColor: 0x38bdf8,
    farHill: 0x1e293b,
    midHill: 0x0f172a,
    nearHill: 0x020617,
    groundDirt: 0x0f172a,
    groundTurf: 0x1e293b,
    turfHighlight: 0x22d3ee,
    accentProp: 'cyber',
  },
  cosmic_citadel: {
    skyTop: 0x050314,
    skyBottom: 0x4c1d95,
    sunColor: 0xfde047,
    farHill: 0x31105f,
    midHill: 0x1e1b4b,
    nearHill: 0x0f0a24,
    groundDirt: 0x0f0a24,
    groundTurf: 0x3b0764,
    turfHighlight: 0xf472b6,
    accentProp: 'cosmic',
  },
};

export function renderThemedWorld(scene: Phaser.Scene, theme: WorldTheme): Phaser.GameObjects.Container[] {
  const pal = THEMES[theme];

  // Sky gradient
  const sky = scene.add.graphics().setDepth(-50);
  sky.fillGradientStyle(pal.skyTop, pal.skyTop, pal.skyBottom, pal.skyBottom, 1);
  sky.fillRect(-400, -400, WORLD_WIDTH + 800, GROUND_Y + 420);

  // Sun / Moon / Cosmic Planet glow
  if (theme === 'cosmic_citadel') {
    // Starfield
    for (let sx = -200; sx < WORLD_WIDTH + 300; sx += 95) {
      const sy = 35 + ((Math.abs(sx) * 29) % 340);
      sky.fillStyle(0xffffff, 0.75);
      sky.fillCircle(sx, sy, (Math.abs(sx) % 3) + 1.2);
    }
    sky.fillStyle(0xa855f7, 0.25);
    sky.fillCircle(1480, 175, 132);
    sky.fillStyle(pal.sunColor, 0.92);
    sky.fillCircle(1480, 175, 58);
    sky.lineStyle(7, 0xf472b6, 0.65);
    sky.strokeEllipse(1480, 175, 195, 42);
  } else {
    sky.fillStyle(pal.sunColor, 0.25);
    sky.fillCircle(1480, 175, 118);
    sky.fillStyle(pal.sunColor, 0.92);
    sky.fillCircle(1480, 175, 58);
  }

  // Drifting clouds / cyber haze
  const clouds: Phaser.GameObjects.Container[] = [];
  for (let i = 0; i < 7; i++) {
    const c = scene.add.container(140 + i * 290, 105 + (i % 3) * 52).setDepth(-45);
    const cg = scene.add.graphics();
    cg.fillStyle(
      theme === 'boss_arena' || theme === 'iron_fortress'
        ? 0xe2e8f0
        : theme === 'pig_transform'
        ? 0xe9d5ff
        : theme === 'cyber_mecha'
        ? 0x7dd3fc
        : theme === 'cosmic_citadel'
        ? 0xc084fc
        : 0xffffff,
      theme === 'cosmic_citadel' ? 0.35 : 0.85
    );
    cg.fillCircle(0, 0, 28);
    cg.fillCircle(26, -8, 34);
    cg.fillCircle(56, 2, 24);
    cg.fillRoundedRect(-22, 0, 100, 26, 13);
    c.add(cg);
    clouds.push(c);
  }

  // Far parallax hills
  const farG = scene.add.graphics().setDepth(-40).setScrollFactor(0.45, 1);
  farG.fillStyle(pal.farHill, 1);
  farG.beginPath();
  farG.moveTo(-400, GROUND_Y);
  for (let x = -400; x <= WORLD_WIDTH + 600; x += 220) {
    farG.lineTo(x + 110, GROUND_Y - 190 - ((Math.abs(x) * 13) % 70));
    farG.lineTo(x + 220, GROUND_Y - 110);
  }
  farG.lineTo(WORLD_WIDTH + 600, GROUND_Y + 200);
  farG.closePath();
  farG.fillPath();

  // Mid hills
  const midG = scene.add.graphics().setDepth(-30).setScrollFactor(0.7, 1);
  midG.fillStyle(pal.midHill, 1);
  midG.beginPath();
  midG.moveTo(-400, GROUND_Y);
  for (let x = -400; x <= WORLD_WIDTH + 600; x += 260) {
    midG.lineTo(x + 130, GROUND_Y - 125 - ((Math.abs(x) * 7) % 45));
    midG.lineTo(x + 260, GROUND_Y - 55);
  }
  midG.lineTo(WORLD_WIDTH + 600, GROUND_Y + 200);
  midG.closePath();
  midG.fillPath();

  // Theme props on near landscape
  const propG = scene.add.graphics().setDepth(-20).setScrollFactor(0.88, 1);
  if (pal.accentProp === 'trees' || pal.accentProp === 'pine') {
    for (let x = 70; x < WORLD_WIDTH; x += 210) {
      if (x > 760 && x < 1420) continue;
      const trunkH = 44;
      propG.fillStyle(0x78350f, 1);
      propG.fillRect(x - 6, GROUND_Y - trunkH, 12, trunkH);
      if (pal.accentProp === 'pine') {
        propG.fillStyle(0x065f46, 1);
        propG.fillTriangle(x - 28, GROUND_Y - 32, x, GROUND_Y - 115, x + 28, GROUND_Y - 32);
        propG.fillTriangle(x - 22, GROUND_Y - 62, x, GROUND_Y - 135, x + 22, GROUND_Y - 62);
      } else {
        propG.fillStyle(0x16a34a, 1);
        propG.fillCircle(x, GROUND_Y - 58, 30);
        propG.fillCircle(x - 18, GROUND_Y - 46, 22);
        propG.fillCircle(x + 18, GROUND_Y - 46, 22);
      }
    }
  } else if (pal.accentProp === 'banners') {
    for (let x = 580; x <= 1680; x += 260) {
      propG.fillStyle(0x451a03, 1);
      propG.fillRect(x, GROUND_Y - 120, 6, 120);
      propG.fillStyle(0xef4444, 1);
      propG.fillTriangle(x + 6, GROUND_Y - 118, x + 52, GROUND_Y - 100, x + 6, GROUND_Y - 82);
    }
  } else if (pal.accentProp === 'steel') {
    for (let x = 600; x <= 1750; x += 300) {
      propG.fillStyle(0x1e293b, 0.65);
      propG.fillRect(x, GROUND_Y - 140, 22, 140);
      propG.fillRect(x - 12, GROUND_Y - 140, 46, 14);
    }
  } else if (pal.accentProp === 'volcano') {
    for (let x = 650; x <= 1750; x += 320) {
      propG.fillStyle(0x1c1917, 0.85);
      propG.fillTriangle(x - 90, GROUND_Y, x, GROUND_Y - 190, x + 90, GROUND_Y);
      propG.fillStyle(0xf97316, 0.45);
      propG.fillCircle(x, GROUND_Y - 185, 18);
    }
  } else if (pal.accentProp === 'crystals') {
    for (let x = 540; x <= 1800; x += 250) {
      propG.fillStyle(0x312e81, 0.9);
      propG.fillTriangle(x - 24, GROUND_Y, x, GROUND_Y - 140, x + 24, GROUND_Y);
      propG.fillStyle(0xc084fc, 0.65);
      propG.fillTriangle(x - 10, GROUND_Y - 10, x + 4, GROUND_Y - 120, x + 16, GROUND_Y - 10);
      propG.fillStyle(0x4ade80, 0.45);
      propG.fillCircle(x + 2, GROUND_Y - 128, 12);
    }
  } else if (pal.accentProp === 'cyber') {
    for (let x = 480; x <= 1820; x += 260) {
      propG.fillStyle(0x0f172a, 0.9);
      propG.fillRect(x - 18, GROUND_Y - 175, 36, 175);
      propG.fillStyle(0x22d3ee, 0.75);
      propG.fillRect(x - 12, GROUND_Y - 155, 24, 6);
      propG.fillRect(x - 12, GROUND_Y - 120, 24, 6);
      propG.fillRect(x - 12, GROUND_Y - 85, 24, 6);
      propG.fillCircle(x, GROUND_Y - 183, 8);
    }
  } else if (pal.accentProp === 'cosmic') {
    for (let x = 490; x <= 1850; x += 280) {
      propG.fillStyle(0x31105f, 0.85);
      propG.fillTriangle(x - 32, GROUND_Y, x, GROUND_Y - 165, x + 32, GROUND_Y);
      propG.fillStyle(0xf472b6, 0.7);
      propG.fillCircle(x, GROUND_Y - 210, 16);
      propG.lineStyle(2.5, 0xfef08a, 0.65);
      propG.strokeCircle(x, GROUND_Y - 210, 24);
    }
  }

  // Ground soil & lush turf
  const groundG = scene.add.graphics().setDepth(-5);
  groundG.fillStyle(pal.groundDirt, 1);
  groundG.fillRect(-400, GROUND_Y, WORLD_WIDTH + 800, 360);

  groundG.fillStyle(0x000000, 0.14);
  for (let x = -200; x < WORLD_WIDTH + 300; x += 90) {
    groundG.fillCircle(x + 20, GROUND_Y + 46 + ((Math.abs(x) * 3) % 40), 11);
    groundG.fillCircle(x + 62, GROUND_Y + 86 + ((Math.abs(x) * 5) % 45), 8);
  }

  groundG.fillStyle(pal.groundTurf, 1);
  groundG.fillRect(-400, GROUND_Y - 5, WORLD_WIDTH + 800, 26);
  groundG.fillStyle(pal.turfHighlight, 1);
  groundG.fillRect(-400, GROUND_Y - 5, WORLD_WIDTH + 800, 7);

  // Subtle grass tufts along ground
  groundG.fillStyle(pal.turfHighlight, 1);
  for (let x = 40; x < WORLD_WIDTH; x += 56) {
    groundG.fillTriangle(x, GROUND_Y - 4, x + 5, GROUND_Y - 13, x + 10, GROUND_Y - 4);
  }

  // Slingshot platform mound
  groundG.fillStyle(0x78350f, 1);
  groundG.fillRoundedRect(180, GROUND_Y - 22, 140, 30, 8);
  groundG.fillStyle(pal.groundTurf, 1);
  groundG.fillRoundedRect(170, GROUND_Y - 12, 160, 18, 6);

  return clouds;
}
