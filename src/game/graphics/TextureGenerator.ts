import Phaser from 'phaser';
import type { ChickenType, EnemyType, MaterialType } from '../types';

type ChickenExpression = 'idle' | 'pulled' | 'flying' | 'ability' | 'impact' | 'win' | 'lose';
type EnemyMood = 'healthy' | 'hurt';

function createDrawnTexture(
  scene: Phaser.Scene,
  key: string,
  w: number,
  h: number,
  draw: (ctx: CanvasRenderingContext2D) => void
): string {
  if (scene.textures.exists(key)) return key;
  const tex = scene.textures.createCanvas(key, w, h);
  if (!tex) return key;
  const ctx = tex.getContext();
  ctx.clearRect(0, 0, w, h);
  draw(ctx);
  tex.refresh();
  return key;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawChickenTexture(
  scene: Phaser.Scene,
  type: ChickenType,
  expr: ChickenExpression
) {
  const size = type === 'king_rocky' ? 136 : 112;
  const key = `chicken_${type}_${expr}`;

  createDrawnTexture(scene, key, size, size, (ctx) => {
    const cx = size / 2 + (type === 'king_rocky' ? 4 : 0);
    const cy = size / 2 + (type === 'king_rocky' ? 10 : 6);

    const palette: Record<
      ChickenType,
      {
        top: string;
        bottom: string;
        dark: string;
        belly: string;
        comb: string;
        radiusX: number;
        radiusY: number;
      }
    > = {
      rocky: {
        top: '#FB7185',
        bottom: '#DC2626',
        dark: '#7F1D1D',
        belly: '#FFE4E6',
        comb: '#EF4444',
        radiusX: 31,
        radiusY: 30,
      },
      speedy: {
        top: '#FEF08A',
        bottom: '#EAB308',
        dark: '#854D0E',
        belly: '#FEFCE8',
        comb: '#F97316',
        radiusX: 30,
        radiusY: 26,
      },
      bomber: {
        top: '#334155',
        bottom: '#0F172A',
        dark: '#020617',
        belly: '#64748B',
        comb: '#F97316',
        radiusX: 32,
        radiusY: 32,
      },
      heavy: {
        top: '#FFFFFF',
        bottom: '#CBD5E1',
        dark: '#475569',
        belly: '#F1F5F9',
        comb: '#EF4444',
        radiusX: 38,
        radiusY: 36,
      },
      splitter: {
        top: '#7DD3FC',
        bottom: '#0284C7',
        dark: '#075985',
        belly: '#E0F2FE',
        comb: '#0EA5E9',
        radiusX: 26,
        radiusY: 25,
      },
      quake: {
        top: '#C084FC',
        bottom: '#7E22CE',
        dark: '#4C1D95',
        belly: '#F3E8FF',
        comb: '#F59E0B',
        radiusX: 38,
        radiusY: 36,
      },
      king_rocky: {
        top: '#FF4D6D',
        bottom: '#B91C1C',
        dark: '#7F1D1D',
        belly: '#FFE4E6',
        comb: '#FBBF24',
        radiusX: 38,
        radiusY: 36,
      },
      thunder: {
        top: '#67E8F9',
        bottom: '#0284C7',
        dark: '#164E63',
        belly: '#ECFEFF',
        comb: '#FDE047',
        radiusX: 31,
        radiusY: 29,
      },
      phoenix: {
        top: '#FDE047',
        bottom: '#EA580C',
        dark: '#9A3412',
        belly: '#FFFBEB',
        comb: '#FEF08A',
        radiusX: 33,
        radiusY: 30,
      },
      aqua: {
        top: '#67E8F9',
        bottom: '#0284C7',
        dark: '#0369A1',
        belly: '#ECFEFF',
        comb: '#22D3EE',
        radiusX: 31,
        radiusY: 29,
      },
      frost: {
        top: '#F0F9FF',
        bottom: '#38BDF8',
        dark: '#0369A1',
        belly: '#FFFFFF',
        comb: '#BAE6FD',
        radiusX: 32,
        radiusY: 31,
      },
    };

    const p = palette[type];

    ctx.save();
    if (expr === 'pulled') {
      ctx.translate(cx, cy);
      ctx.scale(1.08, 0.92);
      ctx.translate(-cx, -cy);
    } else if (expr === 'flying' || expr === 'ability') {
      ctx.translate(cx, cy);
      ctx.scale(1.1, 0.91);
      ctx.translate(-cx, -cy);
    } else if (expr === 'impact') {
      ctx.translate(cx, cy);
      ctx.scale(0.88, 1.12);
      ctx.translate(-cx, -cy);
    }

    // Soft drop shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + p.radiusY + 2, p.radiusX * 0.78, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Billowing superhero cape behind KING Rocky Chicken (like Superman/Batman cape)
    if (type === 'king_rocky') {
      const capeGrad = ctx.createLinearGradient(cx - 58, cy - 16, cx - 10, cy + 38);
      capeGrad.addColorStop(0, '#991B1B');
      capeGrad.addColorStop(0.6, '#DC2626');
      capeGrad.addColorStop(1, '#450A0A');
      ctx.fillStyle = capeGrad;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy - p.radiusY + 8);
      ctx.quadraticCurveTo(cx - 48, cy - 10, cx - 64, cy + 16);
      ctx.lineTo(cx - 54, cy + 28);
      ctx.lineTo(cx - 60, cy + 38);
      ctx.quadraticCurveTo(cx - 28, cy + 32, cx - 6, cy + 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Golden cape trim & clasp
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - p.radiusY + 10);
      ctx.quadraticCurveTo(cx - 44, cy - 8, cx - 61, cy + 15);
      ctx.stroke();
    }

    // Tail feathers
    ctx.fillStyle = p.dark;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - p.radiusX + 5, cy - 4);
    ctx.lineTo(cx - p.radiusX - 16, cy - 14);
    ctx.lineTo(cx - p.radiusX - 7, cy - 2);
    ctx.lineTo(cx - p.radiusX - 18, cy + 5);
    ctx.lineTo(cx - p.radiusX - 6, cy + 9);
    ctx.lineTo(cx - p.radiusX - 12, cy + 16);
    ctx.lineTo(cx - p.radiusX + 6, cy + 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crest / Comb / Fuse / Crown
    if (type === 'king_rocky') {
      // Golden royal crown on top of head
      const crownGrad = ctx.createLinearGradient(cx, cy - p.radiusY - 24, cx, cy - p.radiusY + 6);
      crownGrad.addColorStop(0, '#FEF08A');
      crownGrad.addColorStop(0.5, '#FACC15');
      crownGrad.addColorStop(1, '#D97706');
      ctx.fillStyle = crownGrad;
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3;
      const crownBaseY = cy - p.radiusY + 4;
      ctx.beginPath();
      ctx.moveTo(cx - 21, crownBaseY);
      ctx.lineTo(cx - 24, crownBaseY - 19);
      ctx.lineTo(cx - 9, crownBaseY - 8);
      ctx.lineTo(cx, crownBaseY - 25);
      ctx.lineTo(cx + 9, crownBaseY - 8);
      ctx.lineTo(cx + 24, crownBaseY - 19);
      ctx.lineTo(cx + 21, crownBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ruby & sapphire crown gems
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(cx, crownBaseY - 7, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(cx - 12, crownBaseY - 5, 2.8, 0, Math.PI * 2);
      ctx.arc(cx + 12, crownBaseY - 5, 2.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'thunder') {
      // Jagged lightning bolt crest
      ctx.fillStyle = '#FDE047';
      ctx.strokeStyle = '#164E63';
      ctx.lineWidth = 2.6;
      const topY = cy - p.radiusY + 3;
      ctx.beginPath();
      ctx.moveTo(cx - 10, topY);
      ctx.lineTo(cx - 18, topY - 19);
      ctx.lineTo(cx - 2, topY - 12);
      ctx.lineTo(cx + 5, topY - 25);
      ctx.lineTo(cx + 8, topY - 9);
      ctx.lineTo(cx + 20, topY - 14);
      ctx.lineTo(cx + 10, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type === 'phoenix') {
      // Blazing fiery crown plume
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = '#9A3412';
      ctx.lineWidth = 2.6;
      const topY = cy - p.radiusY + 4;
      ctx.beginPath();
      ctx.moveTo(cx - 12, topY);
      ctx.quadraticCurveTo(cx - 20, topY - 22, cx - 2, topY - 15);
      ctx.quadraticCurveTo(cx + 6, topY - 28, cx + 12, topY - 13);
      ctx.quadraticCurveTo(cx + 22, topY - 20, cx + 14, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type === 'aqua') {
      // Sleek ocean dorsal fin crest + snorkel goggles band
      ctx.fillStyle = '#22D3EE';
      ctx.strokeStyle = '#075985';
      ctx.lineWidth = 2.6;
      const topY = cy - p.radiusY + 4;
      ctx.beginPath();
      ctx.moveTo(cx - 12, topY);
      ctx.quadraticCurveTo(cx - 6, topY - 22, cx + 14, topY - 14);
      ctx.lineTo(cx + 8, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type === 'frost') {
      // Crystalline triple ice-crown shard
      ctx.fillStyle = '#E0F2FE';
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.4;
      const topY = cy - p.radiusY + 4;
      ctx.beginPath();
      ctx.moveTo(cx - 14, topY);
      ctx.lineTo(cx - 16, topY - 17);
      ctx.lineTo(cx - 5, topY - 8);
      ctx.lineTo(cx + 2, topY - 24);
      ctx.lineTo(cx + 8, topY - 8);
      ctx.lineTo(cx + 18, topY - 16);
      ctx.lineTo(cx + 14, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = p.comb;
      ctx.beginPath();
      if (type === 'bomber') {
        ctx.moveTo(cx - 5, cy - p.radiusY + 3);
        ctx.quadraticCurveTo(cx - 1, cy - p.radiusY - 18, cx + 8, cy - p.radiusY - 12);
        ctx.lineTo(cx + 8, cy - p.radiusY + 3);
      } else if (type === 'speedy') {
        ctx.moveTo(cx - 10, cy - p.radiusY + 4);
        ctx.lineTo(cx - 16, cy - p.radiusY - 14);
        ctx.lineTo(cx + 2, cy - p.radiusY - 7);
        ctx.lineTo(cx + 11, cy - p.radiusY + 2);
      } else {
        ctx.arc(cx - 5, cy - p.radiusY - 2, 8, 0, Math.PI * 2);
        ctx.arc(cx + 6, cy - p.radiusY - 5, 9.5, 0, Math.PI * 2);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    if (type === 'bomber' && (expr === 'ability' || expr === 'flying' || expr === 'pulled')) {
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx + 9, cy - p.radiusY - 14, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(cx + 9, cy - p.radiusY - 14, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main body gradient
    const grad = ctx.createRadialGradient(cx - 6, cy - 10, 4, cx, cy, p.radiusX + 8);
    grad.addColorStop(0, p.top);
    grad.addColorStop(1, p.bottom);

    ctx.fillStyle = grad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    if (type === 'speedy') {
      ctx.moveTo(cx - p.radiusX, cy + 14);
      ctx.quadraticCurveTo(cx - 8, cy - p.radiusY - 10, cx + p.radiusX + 2, cy + 4);
      ctx.quadraticCurveTo(cx + 14, cy + p.radiusY + 6, cx - p.radiusX, cy + 14);
    } else {
      ctx.ellipse(cx, cy, p.radiusX, p.radiusY, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Specular highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.beginPath();
    ctx.ellipse(cx - 9, cy - p.radiusY * 0.45, p.radiusX * 0.42, p.radiusY * 0.22, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Belly patch
    ctx.fillStyle = p.belly;
    ctx.beginPath();
    ctx.ellipse(cx + 3, cy + p.radiusY * 0.44, p.radiusX * 0.56, p.radiusY * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wing
    ctx.save();
    const wingAngle =
      expr === 'flying' || expr === 'win' ? -0.58 : expr === 'ability' ? -0.85 : 0.16;
    ctx.translate(cx - 14, cy + 4);
    ctx.rotate(wingAngle);
    ctx.fillStyle = p.dark;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      type === 'heavy' || type === 'quake' || type === 'king_rocky' ? 15 : 11,
      type === 'heavy' || type === 'quake' || type === 'king_rocky' ? 10 : 7.5,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Eyes
    const eyeY = cy - 5;
    const eyeL = cx + 2;
    const eyeR = cx + 17;

    if (expr === 'impact' || expr === 'lose') {
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3;
      [eyeL, eyeR].forEach((ex) => {
        ctx.beginPath();
        ctx.moveTo(ex - 5, eyeY - 5);
        ctx.lineTo(ex + 5, eyeY + 5);
        ctx.moveTo(ex + 5, eyeY - 5);
        ctx.lineTo(ex - 5, eyeY + 5);
        ctx.stroke();
      });
    } else if (expr === 'win') {
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.2;
      [eyeL, eyeR].forEach((ex) => {
        ctx.beginPath();
        ctx.arc(ex, eyeY + 2, 6, Math.PI, 0);
        ctx.stroke();
      });
    } else {
      [eyeL, eyeR].forEach((ex) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ex, eyeY, 7.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(ex + 2, eyeY, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex + 3, eyeY - 1.8, 1.3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Determined eyebrows
      ctx.strokeStyle = type === 'bomber' ? '#F97316' : '#0F172A';
      ctx.lineWidth = 3.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(eyeL - 7, eyeY - 10);
      ctx.lineTo(eyeL + 6, eyeY - 6);
      ctx.moveTo(eyeR + 7, eyeY - 10);
      ctx.lineTo(eyeR - 6, eyeY - 6);
      ctx.stroke();
    }

    // Beak
    ctx.fillStyle = '#FBBF24';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (expr === 'pulled' || expr === 'ability' || expr === 'win') {
      ctx.moveTo(cx + 9, cy + 1);
      ctx.lineTo(cx + 30, cy + 4);
      ctx.lineTo(cx + 11, cy + 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(cx + 11, cy + 9);
      ctx.lineTo(cx + 25, cy + 15);
      ctx.lineTo(cx + 10, cy + 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.moveTo(cx + 9, cy + 1);
      ctx.lineTo(cx + 29, cy + 8);
      ctx.lineTo(cx + 10, cy + 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Aura glow for ability active
    if (expr === 'ability') {
      ctx.strokeStyle =
        type === 'speedy'
          ? '#FEF08A'
          : type === 'bomber'
          ? '#FB923C'
          : type === 'king_rocky'
          ? '#FACC15'
          : type === 'thunder'
          ? '#22D3EE'
          : type === 'phoenix'
          ? '#F97316'
          : type === 'aqua'
          ? '#22D3EE'
          : type === 'frost'
          ? '#E0F2FE'
          : '#E9D5FF';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, cy, p.radiusX + 8, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  });
}

function drawNgefetEnemyTexture(
  scene: Phaser.Scene,
  type: 'ngefet_pig' | 'hybrid_ngefet_pig' | 'king_ngefet_pig',
  mood: EnemyMood
) {
  const size = type === 'king_ngefet_pig' ? 220 : type === 'ngefet_pig' ? 210 : 196;
  const radius = type === 'king_ngefet_pig' ? 78 : type === 'ngefet_pig' ? 74 : 66;
  const key = `enemy_${type}_${mood}`;

  createDrawnTexture(scene, key, size, size, (ctx) => {
    const cx = size / 2;
    const cy = size / 2 + 4;
    const footY = cy + radius - 2;

    // Mystical transformation aura
    const auraGrad = ctx.createRadialGradient(cx, cy, radius * 0.35, cx, cy, radius + 22);
    auraGrad.addColorStop(
      0,
      type === 'king_ngefet_pig'
        ? 'rgba(239, 68, 68, 0.42)'
        : type === 'hybrid_ngefet_pig'
        ? 'rgba(168, 85, 247, 0.4)'
        : 'rgba(139, 92, 246, 0.32)'
    );
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 22, 0, Math.PI * 2);
    ctx.fill();

    // Ground shadow at base
    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(cx, footY, radius * 0.72, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (type === 'ngefet_pig') {
      // Ngefet PIG: Human transforming into giant wild boar (2x King Boar size)
      // Hulking arms/claws gripping ground & mid-transformation shoulders
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.6;
      [-1, 1].forEach((dir) => {
        // Muscular human-boar arm
        ctx.fillStyle = '#9A3412';
        ctx.beginPath();
        ctx.ellipse(cx + dir * 56, cy + 16, 20, 34, dir * -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Torn sleeve cuff (human remnant)
        ctx.fillStyle = '#312E81';
        ctx.beginPath();
        ctx.ellipse(cx + dir * 52, cy - 2, 18, 11, dir * -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Short powerful legs at footY
        ctx.fillStyle = '#78350F';
        drawRoundedRect(ctx, cx + dir * 28 - 14, footY - 26, 28, 26, 8);
        ctx.fill();
        ctx.stroke();
      });

      // Ears
      ctx.fillStyle = '#78350F';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.ellipse(cx + dir * 48, cy - 48, 16, 20, dir * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Massive boar-human body
      const bodyGrad = ctx.createRadialGradient(cx - 16, cy - 20, 10, cx, cy, 66);
      bodyGrad.addColorStop(0, '#B45309');
      bodyGrad.addColorStop(0.65, '#7C2D12');
      bodyGrad.addColorStop(1, '#451A03');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 62, 58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Torn villager shirt/vest across chest
      ctx.fillStyle = '#1E1B4B';
      ctx.beginPath();
      ctx.moveTo(cx - 48, cy + 10);
      ctx.lineTo(cx - 34, cy + 52);
      ctx.lineTo(cx - 12, cy + 36);
      ctx.lineTo(cx, cy + 56);
      ctx.lineTo(cx + 12, cy + 36);
      ctx.lineTo(cx + 34, cy + 52);
      ctx.lineTo(cx + 48, cy + 10);
      ctx.lineTo(cx + 34, cy + 6);
      ctx.lineTo(cx + 18, cy + 28);
      ctx.lineTo(cx - 18, cy + 28);
      ctx.lineTo(cx - 34, cy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Wild boar bristly mohawk
      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy - 45);
      ctx.lineTo(cx - 14, cy - 72);
      ctx.lineTo(cx, cy - 56);
      ctx.lineTo(cx + 14, cy - 74);
      ctx.lineTo(cx + 28, cy - 45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing mystical eyes
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * 24;
        const ey = cy - 16;
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(ex, ey, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (mood === 'hurt') {
          ctx.beginPath();
          ctx.moveTo(ex - 5, ey - 5);
          ctx.lineTo(ex + 5, ey + 5);
          ctx.moveTo(ex + 5, ey - 5);
          ctx.lineTo(ex - 5, ey + 5);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(ex, ey, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Angry brow
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(cx - 38, cy - 31);
      ctx.lineTo(cx - 11, cy - 23);
      ctx.moveTo(cx + 38, cy - 31);
      ctx.lineTo(cx + 11, cy - 23);
      ctx.stroke();

      // Snout & tusks
      ctx.lineWidth = 3.2;
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 24, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(cx - 9, cy + 4, 5, 7.5, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 9, cy + 4, 5, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEFCE8';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 23, cy + 16);
        ctx.lineTo(cx + dir * 41, cy - 9);
        ctx.lineTo(cx + dir * 16, cy + 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    } else if (type === 'hybrid_ngefet_pig') {
      // Hybrid Ngefet PIG: Wild Boar with muscular human legs!
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.4;

      // Muscular human legs standing down to footY
      [-1, 1].forEach((dir) => {
        const legX = cx + dir * 22;
        // Thigh + calf (human skin tone)
        ctx.fillStyle = '#FDBA74';
        ctx.beginPath();
        ctx.moveTo(legX - 13, cy + 18);
        ctx.lineTo(legX + 13, cy + 18);
        ctx.lineTo(legX + 11, footY - 12);
        ctx.lineTo(legX - 11, footY - 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Human knee line & muscle definition
        ctx.beginPath();
        ctx.arc(legX, cy + 40, 6, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Human foot / sandal-boot
        ctx.fillStyle = '#EA580C';
        ctx.beginPath();
        ctx.ellipse(legX + dir * 4, footY - 6, 15, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Torn shorts waist around top of human legs
      ctx.fillStyle = '#4C1D95';
      drawRoundedRect(ctx, cx - 38, cy + 8, 76, 22, 7);
      ctx.fill();
      ctx.stroke();

      // Ears
      ctx.fillStyle = '#6D28D9';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.ellipse(cx + dir * 42, cy - 48, 13, 17, dir * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Boar body perched on human legs
      const grad = ctx.createRadialGradient(cx - 12, cy - 28, 8, cx, cy - 16, 52);
      grad.addColorStop(0, '#A855F7');
      grad.addColorStop(0.55, '#6B21A8');
      grad.addColorStop(1, '#3B0764');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 16, 48, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glowing magenta mohawk
      ctx.fillStyle = '#F0ABFC';
      ctx.beginPath();
      ctx.moveTo(cx - 22, cy - 52);
      ctx.lineTo(cx - 10, cy - 72);
      ctx.lineTo(cx, cy - 58);
      ctx.lineTo(cx + 10, cy - 72);
      ctx.lineTo(cx + 22, cy - 52);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Eyes
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * 19;
        const ey = cy - 26;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex, ey, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (mood === 'hurt') {
          ctx.beginPath();
          ctx.moveTo(ex - 4, ey - 4);
          ctx.lineTo(ex + 4, ey + 4);
          ctx.moveTo(ex + 4, ey - 4);
          ctx.lineTo(ex - 4, ey + 4);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#E11D48';
          ctx.beginPath();
          ctx.arc(ex, ey, 4.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Snout & large tusks
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.ellipse(cx, cy - 8, 21, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(cx - 7, cy - 8, 4.5, 6.5, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 7, cy - 8, 4.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEFCE8';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 19, cy + 2);
        ctx.lineTo(cx + dir * 36, cy - 20);
        ctx.lineTo(cx + dir * 13, cy - 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    } else {
      // King Ngefet PIG: Perfect Hybrid — buff muscular human body with crowned pig/boar head!
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.4;

      // Royal purple-crimson cape behind muscular body
      ctx.fillStyle = '#7F1D1D';
      ctx.beginPath();
      ctx.moveTo(cx - 46, cy - 22);
      ctx.lineTo(cx - 72, footY - 8);
      ctx.lineTo(cx + 72, footY - 8);
      ctx.lineTo(cx + 46, cy - 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Buff muscular human legs
      [-1, 1].forEach((dir) => {
        const legX = cx + dir * 21;
        ctx.fillStyle = '#312E81';
        drawRoundedRect(ctx, legX - 13, cy + 32, 26, footY - cy - 42, 8);
        ctx.fill();
        ctx.stroke();

        // Gold-trimmed royal boots
        ctx.fillStyle = '#F59E0B';
        drawRoundedRect(ctx, legX - 15, footY - 18, 30, 16, 6);
        ctx.fill();
        ctx.stroke();
      });

      // Buff muscular human arms & clenched fists
      [-1, 1].forEach((dir) => {
        // Bicep & forearm
        ctx.fillStyle = '#FDBA74';
        ctx.beginPath();
        ctx.ellipse(cx + dir * 52, cy - 2, 16, 26, dir * -0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Golden gauntlet fist
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(cx + dir * 56, cy + 22, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Muscular human torso (chest + abs)
      const torsoGrad = ctx.createLinearGradient(cx, cy - 28, cx, cy + 38);
      torsoGrad.addColorStop(0, '#FED7AA');
      torsoGrad.addColorStop(1, '#EA580C');
      ctx.fillStyle = torsoGrad;
      ctx.beginPath();
      ctx.moveTo(cx - 44, cy - 22);
      ctx.lineTo(cx + 44, cy - 22);
      ctx.lineTo(cx + 30, cy + 36);
      ctx.lineTo(cx - 30, cy + 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Pectoral & six-pack muscle lines
      ctx.strokeStyle = '#9A3412';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 32, cy - 2);
      ctx.quadraticCurveTo(cx - 16, cy + 4, cx, cy - 2);
      ctx.quadraticCurveTo(cx + 16, cy + 4, cx + 32, cy - 2);
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx, cy + 24);
      ctx.moveTo(cx - 14, cy + 10);
      ctx.lineTo(cx + 14, cy + 10);
      ctx.moveTo(cx - 13, cy + 20);
      ctx.lineTo(cx + 13, cy + 20);
      ctx.stroke();

      // Royal champion belt
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3;
      ctx.fillStyle = '#FACC15';
      drawRoundedRect(ctx, cx - 32, cy + 26, 64, 14, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#A855F7';
      ctx.beginPath();
      ctx.arc(cx, cy + 33, 6, 0, Math.PI * 2);
      ctx.fill();

      // Pig / Boar Head atop the buff human shoulders
      const headY = cy - 42;
      ctx.fillStyle = '#F472B6';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.ellipse(cx + dir * 32, headY - 24, 11, 14, dir * 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      const headGrad = ctx.createRadialGradient(cx - 10, headY - 10, 5, cx, headY, 36);
      headGrad.addColorStop(0, '#F9A8D4');
      headGrad.addColorStop(0.65, '#DB2777');
      headGrad.addColorStop(1, '#831843');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.arc(cx, headY, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Royal spiked golden crown on the pig head
      const crownY = headY - 30;
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 24, crownY + 6);
      ctx.lineTo(cx - 27, crownY - 18);
      ctx.lineTo(cx - 11, crownY - 4);
      ctx.lineTo(cx, crownY - 26);
      ctx.lineTo(cx + 11, crownY - 4);
      ctx.lineTo(cx + 27, crownY - 18);
      ctx.lineTo(cx + 24, crownY + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#A855F7';
      ctx.beginPath();
      ctx.arc(cx, crownY - 4, 4.8, 0, Math.PI * 2);
      ctx.fill();

      // Fierce eyes
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.4;
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * 14;
        const ey = headY - 6;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex, ey, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (mood === 'hurt') {
          ctx.beginPath();
          ctx.moveTo(ex - 3.5, ey - 3.5);
          ctx.lineTo(ex + 3.5, ey + 3.5);
          ctx.moveTo(ex + 3.5, ey - 3.5);
          ctx.lineTo(ex - 3.5, ey + 3.5);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(ex, ey, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Snout & golden-rimmed tusks
      ctx.fillStyle = '#FBCFE8';
      ctx.beginPath();
      ctx.ellipse(cx, headY + 9, 17, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(cx - 6, headY + 9, 3.5, 5.2, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 6, headY + 9, 3.5, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEFCE8';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 15, headY + 17);
        ctx.lineTo(cx + dir * 28, headY - 2);
        ctx.lineTo(cx + dir * 10, headY + 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    }
  });
}

function drawCyberCosmicEnemyTexture(
  scene: Phaser.Scene,
  type: 'mecha_ngefet_pig' | 'cyber_general_pig' | 'void_ngefet_pig' | 'emperor_overlord_pig',
  mood: EnemyMood
) {
  const size =
    type === 'emperor_overlord_pig'
      ? 236
      : type === 'cyber_general_pig'
      ? 216
      : 204;
  const radius =
    type === 'emperor_overlord_pig'
      ? 84
      : type === 'cyber_general_pig'
      ? 76
      : type === 'void_ngefet_pig'
      ? 72
      : 70;
  const key = `enemy_${type}_${mood}`;

  createDrawnTexture(scene, key, size, size, (ctx) => {
    const cx = size / 2;
    const cy = size / 2 + 4;
    const footY = cy + radius - 2;

    // Aura glow
    const aura = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius + 24);
    aura.addColorStop(
      0,
      type === 'emperor_overlord_pig'
        ? 'rgba(250, 204, 21, 0.38)'
        : type === 'void_ngefet_pig'
        ? 'rgba(192, 132, 252, 0.42)'
        : 'rgba(34, 211, 238, 0.36)'
    );
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.4;

    if (type === 'mecha_ngefet_pig' || type === 'cyber_general_pig') {
      const isGen = type === 'cyber_general_pig';
      // Cyber legs / treads
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = '#334155';
        drawRoundedRect(ctx, cx + dir * 24 - 14, footY - 26, 28, 24, 6);
        ctx.fill();
        ctx.stroke();

        // Shoulder armor / cannons for general
        ctx.fillStyle = isGen ? '#DC2626' : '#475569';
        drawRoundedRect(ctx, cx + dir * (radius - 16) - 12, cy - 26, 24, 42, 8);
        ctx.fill();
        ctx.stroke();
        if (isGen) {
          ctx.fillStyle = '#22D3EE';
          ctx.fillRect(cx + dir * (radius - 16) - 6, cy - 34, 12, 10);
        }
      });

      // Armored torso-head
      const bodyGrad = ctx.createLinearGradient(cx, cy - radius, cx, cy + radius);
      bodyGrad.addColorStop(0, isGen ? '#991B1B' : '#64748B');
      bodyGrad.addColorStop(1, isGen ? '#450A0A' : '#1E293B');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 0.84, radius * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cyber core chest plate
      ctx.fillStyle = '#0F172A';
      drawRoundedRect(ctx, cx - 28, cy + 12, 56, 26, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(cx, cy + 25, 8, 0, Math.PI * 2);
      ctx.fill();

      // Ears / Antennas
      ctx.fillStyle = '#94A3B8';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 32, cy - 42);
        ctx.lineTo(cx + dir * 48, cy - 68);
        ctx.lineTo(cx + dir * 18, cy - 52);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // General officer crest
      if (isGen) {
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.moveTo(cx - 20, cy - 54);
        ctx.lineTo(cx, cy - 78);
        ctx.lineTo(cx + 20, cy - 54);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Glowing laser visor across eyes
      ctx.fillStyle = '#0F172A';
      drawRoundedRect(ctx, cx - 40, cy - 28, 80, 20, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = mood === 'hurt' ? '#FACC15' : isGen ? '#EF4444' : '#22D3EE';
      drawRoundedRect(ctx, cx - 34, cy - 23, 68, 10, 5);
      ctx.fill();

      // Metallic snout & steel tusks
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 24, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(cx - 8, cy + 2, 4.5, 6.5, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 8, cy + 2, 4.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#E2E8F0';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 22, cy + 12);
        ctx.lineTo(cx + dir * 40, cy - 12);
        ctx.lineTo(cx + dir * 15, cy + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    } else if (type === 'void_ngefet_pig') {
      // Cosmic void silhouette with glowing violet horns & star chest
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = '#4C1D95';
        ctx.beginPath();
        ctx.moveTo(cx + dir * 30, cy - 42);
        ctx.quadraticCurveTo(cx + dir * 56, cy - 76, cx + dir * 24, cy - 78);
        ctx.quadraticCurveTo(cx + dir * 34, cy - 58, cx + dir * 14, cy - 48);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      const voidGrad = ctx.createRadialGradient(cx - 12, cy - 16, 8, cx, cy, 62);
      voidGrad.addColorStop(0, '#9333EA');
      voidGrad.addColorStop(0.65, '#3B0764');
      voidGrad.addColorStop(1, '#0F0A24');
      ctx.fillStyle = voidGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 58, 56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cosmic rune ring on chest
      ctx.strokeStyle = '#F0ABFC';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy + 32, 13, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(cx, cy + 32, 5, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.strokeStyle = '#0F172A';
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * 22;
        const ey = cy - 18;
        ctx.fillStyle = mood === 'hurt' ? '#F87171' : '#FDE047';
        ctx.beginPath();
        ctx.arc(ex, ey, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      ctx.fillStyle = '#E879F9';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 2, 22, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(cx - 8, cy + 2, 4.5, 6.5, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 8, cy + 2, 4.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEF08A';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 21, cy + 12);
        ctx.lineTo(cx + dir * 38, cy - 10);
        ctx.lineTo(cx + dir * 15, cy + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    } else {
      // Dark Emperor Overlord PIG: Towering obsidian-gold armored overlord with horned imperial crown!
      // Imperial cosmic cape
      ctx.fillStyle = '#4C1D95';
      ctx.beginPath();
      ctx.moveTo(cx - 54, cy - 22);
      ctx.lineTo(cx - 82, footY - 8);
      ctx.lineTo(cx + 82, footY - 8);
      ctx.lineTo(cx + 54, cy - 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Heavy legs
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = '#1E1B4B';
        drawRoundedRect(ctx, cx + dir * 23 - 15, cy + 30, 30, footY - cy - 42, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FACC15';
        drawRoundedRect(ctx, cx + dir * 23 - 17, footY - 18, 34, 16, 6);
        ctx.fill();
        ctx.stroke();

        // Spiked shoulder pauldrons & gauntlets
        ctx.fillStyle = '#312E81';
        ctx.beginPath();
        ctx.ellipse(cx + dir * 56, cy - 6, 20, 26, dir * -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(cx + dir * 60, cy + 22, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Obsidian & gold armor torso
      const armorGrad = ctx.createLinearGradient(cx, cy - 30, cx, cy + 44);
      armorGrad.addColorStop(0, '#4338CA');
      armorGrad.addColorStop(1, '#0F172A');
      ctx.fillStyle = armorGrad;
      ctx.beginPath();
      ctx.moveTo(cx - 48, cy - 24);
      ctx.lineTo(cx + 48, cy - 24);
      ctx.lineTo(cx + 34, cy + 40);
      ctx.lineTo(cx - 34, cy + 40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing core emblem
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(cx, cy + 6, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Overlord boar head
      const headY = cy - 44;
      const headGrad = ctx.createRadialGradient(cx - 8, headY - 8, 5, cx, headY, 38);
      headGrad.addColorStop(0, '#9333EA');
      headGrad.addColorStop(1, '#1E1B4B');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.arc(cx, headY, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Giant Emperor Crown
      const crownY = headY - 32;
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx - 28, crownY + 6);
      ctx.lineTo(cx - 32, crownY - 22);
      ctx.lineTo(cx - 13, crownY - 6);
      ctx.lineTo(cx, crownY - 30);
      ctx.lineTo(cx + 13, crownY - 6);
      ctx.lineTo(cx + 32, crownY - 22);
      ctx.lineTo(cx + 28, crownY + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Blazing crimson eyes
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.4;
      [-1, 1].forEach((dir) => {
        const ex = cx + dir * 14;
        const ey = headY - 6;
        ctx.fillStyle = mood === 'hurt' ? '#FACC15' : '#EF4444';
        ctx.beginPath();
        ctx.arc(ex, ey, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Snout & golden tusks
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.ellipse(cx, headY + 10, 18, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FACC15';
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * 16, headY + 18);
        ctx.lineTo(cx + dir * 34, headY - 4);
        ctx.lineTo(cx + dir * 11, headY + 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    }
  });
}

function drawExpansionBossTexture(
  scene: Phaser.Scene,
  type: 'kraken_boar' | 'molten_titan_pig' | 'glacier_emperor_boar' | 'omega_singularity_pig',
  mood: EnemyMood
) {
  const size = type === 'omega_singularity_pig' ? 248 : 226;
  const radius = type === 'omega_singularity_pig' ? 88 : 78;
  const key = `enemy_${type}_${mood}`;

  createDrawnTexture(scene, key, size, size, (ctx) => {
    const cx = size / 2;
    const cy = size / 2 + 4;
    const footY = cy + radius - 4;

    // Aura glow
    const aura = ctx.createRadialGradient(cx, cy, radius * 0.3, cx, cy, radius + 24);
    aura.addColorStop(
      0,
      type === 'omega_singularity_pig'
        ? 'rgba(250, 204, 21, 0.45)'
        : type === 'molten_titan_pig'
        ? 'rgba(249, 115, 22, 0.45)'
        : type === 'glacier_emperor_boar'
        ? 'rgba(125, 211, 252, 0.45)'
        : 'rgba(20, 184, 166, 0.4)'
    );
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.4;

    if (type === 'kraken_boar') {
      // Deep-sea tentacles behind body
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = '#0F766E';
        ctx.beginPath();
        ctx.moveTo(cx + dir * 24, cy + 28);
        ctx.quadraticCurveTo(cx + dir * 74, cy + 38, cx + dir * 68, footY);
        ctx.quadraticCurveTo(cx + dir * 44, footY - 8, cx + dir * 18, cy + 44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx + dir * 36, cy + 4);
        ctx.quadraticCurveTo(cx + dir * 78, cy - 16, cx + dir * 72, cy + 26);
        ctx.quadraticCurveTo(cx + dir * 52, cy + 22, cx + dir * 32, cy + 16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      const grad = ctx.createRadialGradient(cx - 14, cy - 16, 10, cx, cy, 66);
      grad.addColorStop(0, '#2DD4BF');
      grad.addColorStop(1, '#115E59');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy + 2, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pirate Admiral Tricorn Hat
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy - 36);
      ctx.quadraticCurveTo(cx, cy - 92, cx + 56, cy - 36);
      ctx.quadraticCurveTo(cx, cy - 26, cx - 56, cy - 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(cx, cy - 52, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'molten_titan_pig') {
      // Obsidian & glowing magma golem shoulders
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = '#292524';
        ctx.beginPath();
        ctx.ellipse(cx + dir * 54, cy + 4, 20, 32, dir * -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      const grad = ctx.createRadialGradient(cx - 12, cy - 14, 10, cx, cy, 66);
      grad.addColorStop(0, '#F97316');
      grad.addColorStop(0.5, '#7C2D12');
      grad.addColorStop(1, '#1C1917');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Magma crack crown
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy - 50);
      ctx.lineTo(cx - 14, cy - 78);
      ctx.lineTo(cx, cy - 58);
      ctx.lineTo(cx + 14, cy - 78);
      ctx.lineTo(cx + 28, cy - 50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type === 'glacier_emperor_boar') {
      // Jagged frost crystal horns & icy body
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = '#BAE6FD';
        ctx.beginPath();
        ctx.moveTo(cx + dir * 24, cy - 42);
        ctx.lineTo(cx + dir * 58, cy - 82);
        ctx.lineTo(cx + dir * 40, cy - 26);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      const grad = ctx.createRadialGradient(cx - 12, cy - 16, 8, cx, cy, 64);
      grad.addColorStop(0, '#E0F2FE');
      grad.addColorStop(0.55, '#0284C7');
      grad.addColorStop(1, '#1E3A8A');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Omega Singularity PIG: Cosmic gold-violet deity with floating orbital rings
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 86, 26, -0.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#E879F9';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 82, 26, 0.25, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3.6;
      const grad = ctx.createRadialGradient(cx - 12, cy - 18, 10, cx, cy, 70);
      grad.addColorStop(0, '#FACC15');
      grad.addColorStop(0.45, '#7E22CE');
      grad.addColorStop(1, '#090418');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 66, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Singularity Crown Halo
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.moveTo(cx - 32, cy - 54);
      ctx.lineTo(cx - 36, cy - 84);
      ctx.lineTo(cx - 14, cy - 66);
      ctx.lineTo(cx, cy - 94);
      ctx.lineTo(cx + 14, cy - 66);
      ctx.lineTo(cx + 36, cy - 84);
      ctx.lineTo(cx + 32, cy - 54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Shared Boss Eyes + Snout + Tusks
    [-1, 1].forEach((dir) => {
      const ex = cx + dir * 22;
      const ey = cy - 14;
      ctx.fillStyle = mood === 'hurt' ? '#FDE047' : type === 'glacier_emperor_boar' ? '#38BDF8' : '#EF4444';
      ctx.beginPath();
      ctx.arc(ex, ey, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.fillStyle =
      type === 'molten_titan_pig'
        ? '#FB923C'
        : type === 'glacier_emperor_boar'
        ? '#7DD3FC'
        : type === 'omega_singularity_pig'
        ? '#F472B6'
        : '#5EEAD4';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 8, 22, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.ellipse(cx - 7, cy + 8, 4.5, 6.5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 7, cy + 8, 4.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = type === 'omega_singularity_pig' ? '#FACC15' : '#FEFCE8';
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(cx + dir * 20, cy + 16);
      ctx.lineTo(cx + dir * 38, cy - 8);
      ctx.lineTo(cx + dir * 14, cy + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
  });
}

function drawEnemyTexture(
  scene: Phaser.Scene,
  type: EnemyType,
  mood: EnemyMood,
  armorLost = false
) {
  if (type === 'ngefet_pig' || type === 'hybrid_ngefet_pig' || type === 'king_ngefet_pig') {
    drawNgefetEnemyTexture(scene, type, mood);
    return;
  }
  if (
    type === 'mecha_ngefet_pig' ||
    type === 'cyber_general_pig' ||
    type === 'void_ngefet_pig' ||
    type === 'emperor_overlord_pig'
  ) {
    drawCyberCosmicEnemyTexture(scene, type, mood);
    return;
  }
  if (
    type === 'kraken_boar' ||
    type === 'molten_titan_pig' ||
    type === 'glacier_emperor_boar' ||
    type === 'omega_singularity_pig'
  ) {
    drawExpansionBossTexture(scene, type, mood);
    return;
  }
  const isBoss = type === 'boar_king';
  const isGiant = type === 'boar_giant';
  const size = isBoss ? 160 : isGiant ? 124 : 100;
  const key = `enemy_${type}_${mood}${armorLost ? '_noarmor' : ''}`;

  createDrawnTexture(scene, key, size, size, (ctx) => {
    const cx = size / 2;
    const cy = size / 2 + 6;
    const isBoar = type.startsWith('boar_');

    const radius = isBoss
      ? 54
      : isGiant
      ? 42
      : type === 'boar_normal' || type === 'boar_armored'
      ? 33
      : 27;

    // Ears
    ctx.fillStyle = isBoar ? '#78350F' : '#4ADE80';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(
        cx + dir * (radius * 0.68),
        cy - radius * 0.72,
        radius * 0.25,
        radius * 0.3,
        dir * 0.42,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.stroke();
    });

    // Main head gradient
    const headGrad = ctx.createRadialGradient(
      cx - radius * 0.25,
      cy - radius * 0.25,
      4,
      cx,
      cy,
      radius
    );
    if (isBoar) {
      headGrad.addColorStop(0, isBoss ? '#9A3412' : '#B45309');
      headGrad.addColorStop(1, isBoss ? '#451A03' : '#78350F');
    } else {
      headGrad.addColorStop(0, '#BBF7D0');
      headGrad.addColorStop(1, '#22C55E');
    }

    ctx.fillStyle = headGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Specular highlight
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.ellipse(cx - radius * 0.25, cy - radius * 0.45, radius * 0.36, radius * 0.18, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Boar bristly mohawk
    if (isBoar) {
      ctx.fillStyle = isBoss ? '#1C1917' : '#451A03';
      ctx.beginPath();
      ctx.moveTo(cx - radius * 0.45, cy - radius * 0.75);
      ctx.lineTo(cx - radius * 0.2, cy - radius - 11);
      ctx.lineTo(cx, cy - radius * 0.85);
      ctx.lineTo(cx + radius * 0.2, cy - radius - 11);
      ctx.lineTo(cx + radius * 0.45, cy - radius * 0.75);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Headgear
    if ((type === 'pig_helmet' || type === 'boar_armored') && !armorLost) {
      const steelGrad = ctx.createLinearGradient(cx, cy - radius - 6, cx, cy);
      steelGrad.addColorStop(0, '#CBD5E1');
      steelGrad.addColorStop(1, '#475569');
      ctx.fillStyle = steelGrad;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy - 3, radius + 3, Math.PI * 1.04, Math.PI * 1.96);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F1F5F9';
      ctx.beginPath();
      ctx.arc(cx - radius * 0.42, cy - radius * 0.42, 3.2, 0, Math.PI * 2);
      ctx.arc(cx + radius * 0.42, cy - radius * 0.42, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'pig_worker') {
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#854D0E';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(cx, cy - 4, radius + 2, Math.PI * 1.04, Math.PI * 1.96);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillRect(cx - radius - 5, cy - 7, (radius + 5) * 2, 7);
      ctx.strokeRect(cx - radius - 5, cy - 7, (radius + 5) * 2, 7);
    } else if (type === 'pig_guard') {
      ctx.fillStyle = '#DC2626';
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 2;
      ctx.fillRect(cx - radius + 2, cy - radius * 0.5, (radius - 2) * 2, 10);
      ctx.strokeRect(cx - radius + 2, cy - radius * 0.5, (radius - 2) * 2, 10);
    } else if (isBoss) {
      ctx.fillStyle = '#FBBF24';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      const crownY = cy - radius + 3;
      ctx.moveTo(cx - 28, crownY + 8);
      ctx.lineTo(cx - 30, crownY - 16);
      ctx.lineTo(cx - 13, crownY - 2);
      ctx.lineTo(cx, crownY - 23);
      ctx.lineTo(cx + 13, crownY - 2);
      ctx.lineTo(cx + 30, crownY - 16);
      ctx.lineTo(cx + 28, crownY + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(cx, crownY, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Eyes
    const eyeOffX = radius * 0.42;
    const eyeY = cy - radius * 0.12;
    [-1, 1].forEach((dir) => {
      const ex = cx + dir * eyeOffX;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(ex, eyeY, radius * 0.23, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (mood === 'hurt') {
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(ex - 4.5, eyeY - 3);
        ctx.lineTo(ex + 4.5, eyeY + 3);
        ctx.moveTo(ex + 4.5, eyeY - 3);
        ctx.lineTo(ex - 4.5, eyeY + 3);
        ctx.stroke();
      } else {
        ctx.fillStyle = isBoss ? '#DC2626' : '#0F172A';
        ctx.beginPath();
        ctx.arc(ex, eyeY, radius * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex + 1.5, eyeY - 1.5, radius * 0.04, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    if (mood === 'hurt') {
      ctx.fillStyle = 'rgba(248, 113, 113, 0.7)';
      ctx.beginPath();
      ctx.arc(cx - radius * 0.46, cy + radius * 0.25, radius * 0.21, 0, Math.PI * 2);
      ctx.fill();
    }

    // Snout
    ctx.fillStyle = isBoar ? '#F59E0B' : '#86EFAC';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy + radius * 0.18, radius * 0.37, radius * 0.27, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nostrils
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.ellipse(cx - radius * 0.14, cy + radius * 0.18, radius * 0.085, radius * 0.125, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + radius * 0.14, cy + radius * 0.18, radius * 0.085, radius * 0.125, 0, 0, Math.PI * 2);
    ctx.fill();

    // Boar tusks
    if (isBoar) {
      ctx.fillStyle = '#FEFCE8';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2.2;
      [-1, 1].forEach((dir) => {
        ctx.beginPath();
        ctx.moveTo(cx + dir * (radius * 0.36), cy + radius * 0.34);
        ctx.lineTo(cx + dir * (radius * 0.6), cy + radius * 0.03);
        ctx.lineTo(cx + dir * (radius * 0.26), cy + radius * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    }
  });
}

function drawMaterialBlock(
  scene: Phaser.Scene,
  material: MaterialType,
  w: number,
  h: number,
  damageLevel: 0 | 1 | 2
): string {
  const key = `block_${material}_${w}x${h}_d${damageLevel}`;

  return createDrawnTexture(scene, key, w, h, (ctx) => {
    const colors: Record<
      MaterialType,
      { top: string; bottom: string; border: string; highlight: string; grain: string }
    > = {
      wood: {
        top: '#F59E0B',
        bottom: '#B45309',
        border: '#451A03',
        highlight: '#FDE68A',
        grain: '#92400E',
      },
      glass: {
        top: 'rgba(186, 230, 253, 0.86)',
        bottom: 'rgba(56, 189, 248, 0.72)',
        border: '#0369A1',
        highlight: '#FFFFFF',
        grain: '#7DD3FC',
      },
      stone: {
        top: '#CBD5E1',
        bottom: '#64748B',
        border: '#1E293B',
        highlight: '#F1F5F9',
        grain: '#475569',
      },
      metal: {
        top: '#94A3B8',
        bottom: '#334155',
        border: '#0F172A',
        highlight: '#E2E8F0',
        grain: '#1E293B',
      },
      tnt: {
        top: '#EF4444',
        bottom: '#991B1B',
        border: '#450A0A',
        highlight: '#FDE047',
        grain: '#FACC15',
      },
      energy: {
        top: 'rgba(103, 232, 249, 0.85)',
        bottom: 'rgba(6, 182, 212, 0.68)',
        border: '#164E63',
        highlight: '#ECFEFF',
        grain: '#22D3EE',
      },
      ice: {
        top: 'rgba(224, 242, 254, 0.94)',
        bottom: 'rgba(125, 211, 252, 0.88)',
        border: '#0284C7',
        highlight: '#FFFFFF',
        grain: '#BAE6FD',
      },
    };

    const c = colors[material];
    const grad = ctx.createLinearGradient(0, 0, w >= h ? 0 : w, w >= h ? h : 0);
    grad.addColorStop(0, c.top);
    grad.addColorStop(1, c.bottom);

    drawRoundedRect(ctx, 1.5, 1.5, w - 3, h - 3, Math.min(6, w * 0.16, h * 0.16));
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = c.border;
    ctx.stroke();

    // Top/left bevel highlight
    ctx.strokeStyle = c.highlight;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(4.5, h - 5);
    ctx.lineTo(4.5, 4.5);
    ctx.lineTo(w - 5, 4.5);
    ctx.stroke();

    if (material === 'wood') {
      ctx.strokeStyle = c.grain;
      ctx.lineWidth = 1.6;
      const horizontal = w >= h;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        if (horizontal) {
          const y = (h / 4) * i;
          ctx.moveTo(5, y);
          ctx.lineTo(w - 5, y);
        } else {
          const x = (w / 4) * i;
          ctx.moveTo(x, 5);
          ctx.lineTo(x, h - 5);
        }
        ctx.stroke();
      }
      // Corner nails
      ctx.fillStyle = '#451A03';
      [
        [7, 7],
        [w - 7, 7],
        [7, h - 7],
        [w - 7, h - 7],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (material === 'glass') {
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath();
      ctx.moveTo(5, 5);
      ctx.lineTo(Math.min(w - 5, 24), 5);
      ctx.lineTo(5, Math.min(h - 5, 24));
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(w - 5, h - 5);
      ctx.lineTo(Math.max(5, w - 18), h - 5);
      ctx.lineTo(w - 5, Math.max(5, h - 18));
      ctx.closePath();
      ctx.fill();
    } else if (material === 'metal') {
      ctx.fillStyle = '#E2E8F0';
      [
        [7, 7],
        [w - 7, 7],
        [7, h - 7],
        [w - 7, h - 7],
      ].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (material === 'stone') {
      ctx.fillStyle = c.grain;
      ctx.fillRect(w * 0.22, h * 0.28, Math.max(5, w * 0.18), 3);
      ctx.fillRect(w * 0.56, h * 0.66, Math.max(5, w * 0.2), 3);
    } else if (material === 'tnt') {
      // Bright TNT warning band & bold label
      ctx.fillStyle = '#FEF08A';
      ctx.fillRect(4, h * 0.28, w - 8, h * 0.44);
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 2;
      ctx.strokeRect(4, h * 0.28, w - 8, h * 0.44);
      ctx.fillStyle = '#7F1D1D';
      ctx.font = `900 ${Math.max(11, Math.min(18, Math.floor(Math.min(w, h) * 0.34)))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TNT', w / 2, h / 2 + 1);
    } else if (material === 'energy') {
      // Glowing cyber forcefield lattice
      ctx.strokeStyle = '#ECFEFF';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(6, h / 2);
      ctx.lineTo(w - 6, h / 2);
      ctx.moveTo(w / 2, 6);
      ctx.lineTo(w / 2, h - 6);
      ctx.stroke();
      ctx.fillStyle = 'rgba(236, 254, 255, 0.7)';
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.18, 0, Math.PI * 2);
      ctx.fill();
    } else if (material === 'ice') {
      // Glossy icy facets & frost sparkles
      ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.beginPath();
      ctx.moveTo(5, 5);
      ctx.lineTo(w * 0.55, 5);
      ctx.lineTo(w * 0.22, h - 5);
      ctx.lineTo(5, h - 5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#E0F2FE';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(w * 0.65, h * 0.25);
      ctx.lineTo(w * 0.82, h * 0.55);
      ctx.stroke();
    }

    // Cracks for damage
    if (damageLevel >= 1) {
      ctx.strokeStyle = material === 'glass' || material === 'energy' || material === 'ice' ? '#FFFFFF' : '#0F172A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.25, 2);
      ctx.lineTo(w * 0.48, h * 0.46);
      ctx.lineTo(w * 0.28, h * 0.8);
      ctx.stroke();
    }
    if (damageLevel === 2) {
      ctx.strokeStyle = material === 'glass' || material === 'energy' || material === 'ice' ? '#FFFFFF' : '#0F172A';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(w * 0.78, h - 2);
      ctx.lineTo(w * 0.52, h * 0.42);
      ctx.lineTo(w * 0.82, h * 0.18);
      ctx.stroke();
    }
  });
}

function drawParticlesAndProps(scene: Phaser.Scene) {
  const particleDefs: Array<{ key: string; color: string; size: number; circle?: boolean }> = [
    { key: 'p_wood', color: '#D97706', size: 16 },
    { key: 'p_glass', color: '#BAE6FD', size: 14 },
    { key: 'p_ice', color: '#E0F2FE', size: 14 },
    { key: 'p_stone', color: '#64748B', size: 15 },
    { key: 'p_metal', color: '#CBD5E1', size: 13 },
    { key: 'p_tnt', color: '#EF4444', size: 15 },
    { key: 'p_energy', color: '#22D3EE', size: 14 },
    { key: 'p_dust', color: '#F8FAFC', size: 26, circle: true },
    { key: 'p_fire', color: '#F97316', size: 28, circle: true },
    { key: 'p_fireball', color: '#FDE047', size: 32, circle: true },
    { key: 'p_feather_red', color: '#EF4444', size: 14 },
    { key: 'p_feather_yellow', color: '#FACC15', size: 14 },
    { key: 'p_feather_black', color: '#1E293B', size: 14 },
    { key: 'p_feather_white', color: '#F8FAFC', size: 16 },
    { key: 'p_feather_blue', color: '#38BDF8', size: 14 },
    { key: 'p_feather_purple', color: '#A855F7', size: 14 },
    { key: 'p_feather_gold', color: '#FACC15', size: 15 },
    { key: 'p_feather_cyan', color: '#22D3EE', size: 14 },
    { key: 'p_feather_flame', color: '#FB923C', size: 15 },
    { key: 'p_feather_aqua', color: '#38BDF8', size: 14 },
    { key: 'p_feather_frost', color: '#E0F2FE', size: 15 },
    { key: 'p_water', color: '#38BDF8', size: 22, circle: true },
    { key: 'p_frost', color: '#E0F2FE', size: 20, circle: true },
  ];

  particleDefs.forEach(({ key, color, size, circle }) => {
    createDrawnTexture(scene, key, size, size, (ctx) => {
      ctx.fillStyle = color;
      if (circle) {
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
        ctx.fill();
      } else if (key.startsWith('p_feather')) {
        ctx.beginPath();
        ctx.ellipse(size / 2, size / 2, size * 0.45, size * 0.22, 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.5;
        ctx.fillRect(1, 3, size - 2, size - 6);
        ctx.strokeRect(1, 3, size - 2, size - 6);
      }
    });
  });

  // Back Y-branch of wooden slingshot (trunk + right branch)
  createDrawnTexture(scene, 'slingshot_back', 110, 195, (ctx) => {
    const woodGrad = ctx.createLinearGradient(30, 0, 80, 0);
    woodGrad.addColorStop(0, '#B45309');
    woodGrad.addColorStop(0.5, '#D97706');
    woodGrad.addColorStop(1, '#78350F');

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 4.5;
    ctx.fillStyle = woodGrad;

    // Trunk
    drawRoundedRect(ctx, 43, 88, 24, 102, 8);
    ctx.fill();
    ctx.stroke();

    // Right fork branch (behind chicken)
    ctx.beginPath();
    ctx.moveTo(54, 96);
    ctx.quadraticCurveTo(86, 56, 86, 14);
    ctx.lineTo(68, 12);
    ctx.quadraticCurveTo(68, 52, 46, 88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Leather wrap on right tip
    ctx.fillStyle = '#451A03';
    drawRoundedRect(ctx, 66, 14, 22, 16, 4);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(68, 22);
    ctx.lineTo(86, 22);
    ctx.stroke();
  });

  // Front Y-branch of wooden slingshot (left branch in front of chicken)
  createDrawnTexture(scene, 'slingshot_front', 110, 195, (ctx) => {
    const woodGrad = ctx.createLinearGradient(15, 0, 55, 0);
    woodGrad.addColorStop(0, '#D97706');
    woodGrad.addColorStop(0.6, '#F59E0B');
    woodGrad.addColorStop(1, '#92400E');

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 4.5;
    ctx.fillStyle = woodGrad;

    // Left fork branch (in front of chicken)
    ctx.beginPath();
    ctx.moveTo(46, 98);
    ctx.quadraticCurveTo(18, 58, 20, 14);
    ctx.lineTo(38, 12);
    ctx.quadraticCurveTo(36, 52, 58, 90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Leather wrap on left tip
    ctx.fillStyle = '#451A03';
    drawRoundedRect(ctx, 18, 14, 22, 16, 4);
    ctx.fill();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 22);
    ctx.lineTo(38, 22);
    ctx.stroke();
  });

  // Spring Bumper Pad (Trampoline)
  createDrawnTexture(scene, 'bumper_pad', 92, 92, (ctx) => {
    const cx = 46;
    const cy = 46;
    const outerGrad = ctx.createRadialGradient(cx - 8, cy - 8, 6, cx, cy, 40);
    outerGrad.addColorStop(0, '#FDE047');
    outerGrad.addColorStop(0.55, '#F97316');
    outerGrad.addColorStop(1, '#DC2626');
    ctx.fillStyle = outerGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner spring ring
    ctx.fillStyle = '#FEF08A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Upward bounce chevron icon
    ctx.strokeStyle = '#9A3412';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 11, cy + 5);
    ctx.lineTo(cx, cy - 7);
    ctx.lineTo(cx + 11, cy + 5);
    ctx.stroke();
  });

  // Wind Fan Unit
  createDrawnTexture(scene, 'fan_unit', 84, 84, (ctx) => {
    const cx = 42;
    const cy = 42;
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(cx, cy, 28, 0, Math.PI * 2);
    ctx.fill();

    // 4 cyan turbine blades
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((Math.PI / 2) * i);
      ctx.beginPath();
      ctx.ellipse(14, 0, 12, 6, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  // Cosmic Teleport Portal Ring
  createDrawnTexture(scene, 'portal_ring', 96, 96, (ctx) => {
    const cx = 48;
    const cy = 48;
    const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 44);
    glow.addColorStop(0, '#F0ABFC');
    glow.addColorStop(0.5, '#7E22CE');
    glow.addColorStop(0.85, '#22D3EE');
    glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ECFEFF';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(cx, cy, 31, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.stroke();
  });
}

export const TextureGenerator = {
  ensureAllCoreTextures(scene: Phaser.Scene) {
    const chickens: ChickenType[] = [
      'rocky',
      'speedy',
      'bomber',
      'heavy',
      'splitter',
      'quake',
      'king_rocky',
      'thunder',
      'phoenix',
      'aqua',
      'frost',
    ];
    const exprs: ChickenExpression[] = ['idle', 'pulled', 'flying', 'ability', 'impact', 'win', 'lose'];
    for (const c of chickens) {
      for (const e of exprs) {
        drawChickenTexture(scene, c, e);
      }
    }

    const enemies: EnemyType[] = [
      'pig_normal',
      'pig_helmet',
      'pig_guard',
      'pig_worker',
      'boar_normal',
      'boar_armored',
      'boar_giant',
      'boar_king',
      'ngefet_pig',
      'hybrid_ngefet_pig',
      'king_ngefet_pig',
      'mecha_ngefet_pig',
      'cyber_general_pig',
      'void_ngefet_pig',
      'emperor_overlord_pig',
      'kraken_boar',
      'molten_titan_pig',
      'glacier_emperor_boar',
      'omega_singularity_pig',
    ];
    for (const en of enemies) {
      drawEnemyTexture(scene, en, 'healthy', false);
      drawEnemyTexture(scene, en, 'hurt', false);
      if (en === 'pig_helmet' || en === 'boar_armored') {
        drawEnemyTexture(scene, en, 'healthy', true);
        drawEnemyTexture(scene, en, 'hurt', true);
      }
    }

    drawParticlesAndProps(scene);
  },

  ensureBlockTexture(
    scene: Phaser.Scene,
    material: MaterialType,
    w: number,
    h: number,
    damage: 0 | 1 | 2
  ): string {
    return drawMaterialBlock(scene, material, w, h, damage);
  },
};
