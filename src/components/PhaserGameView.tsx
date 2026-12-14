import React, { useEffect, useImperativeHandle, useRef } from 'react';
import Phaser from 'phaser';
import { GameScene } from '../game/scenes/GameScene';
import type { AchievementId, HudSnapshot, LevelResult, PowerUpId } from '../game/types';

export interface PhaserGameHandle {
  restart: () => void;
  setPaused: (paused: boolean) => void;
  triggerAbility: () => void;
  toggleCameraOverview: () => void;
  syncSettings: () => void;
  selectChicken: (queueIndex: number) => void;
  activatePowerUp: (id: PowerUpId) => void;
}

interface PhaserGameViewProps {
  levelId: number;
  runKey: number;
  onHudUpdate: (hud: HudSnapshot) => void;
  onLevelComplete: (result: LevelResult) => void;
  onAchievementUnlock?: (ids: AchievementId[]) => void;
}

export const PhaserGameView = React.forwardRef<PhaserGameHandle, PhaserGameViewProps>(
  ({ levelId, runKey, onHudUpdate, onLevelComplete, onAchievementUnlock }, ref) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const gameRef = useRef<Phaser.Game | null>(null);
    const callbacksRef = useRef({ onHudUpdate, onLevelComplete, onAchievementUnlock });

    callbacksRef.current = { onHudUpdate, onLevelComplete, onAchievementUnlock };

    useImperativeHandle(ref, () => ({
      restart: () => {
        const scene = gameRef.current?.scene.getScene('GameScene') as GameScene | undefined;
        scene?.scene.restart({
          levelId,
          onHudUpdate: (h: HudSnapshot) => callbacksRef.current.onHudUpdate(h),
          onLevelComplete: (r: LevelResult) => callbacksRef.current.onLevelComplete(r),
          onAchievementUnlock: (ids: AchievementId[]) =>
            callbacksRef.current.onAchievementUnlock?.(ids),
        });
      },
      setPaused: (paused: boolean) => {
        const scene = gameRef.current?.scene.getScene('GameScene') as GameScene | undefined;
        scene?.setPaused(paused);
      },
      triggerAbility: () => {
        const scene = gameRef.current?.scene.getScene('GameScene') as GameScene | undefined;
        scene?.triggerSpecialAbility();
      },
      toggleCameraOverview: () => {
        const scene = gameRef.current?.scene.getScene('GameScene') as GameScene | undefined;
        scene?.toggleCameraOverview();
      },
      syncSettings: () => {
        const scene = gameRef.current?.scene.getScene('GameScene') as GameScene | undefined;
        scene?.syncSettings();
      },
      selectChicken: (queueIndex: number) => {
        const scene = gameRef.current?.scene.getScene('GameScene') as GameScene | undefined;
        scene?.selectChicken(queueIndex);
      },
      activatePowerUp: (id: PowerUpId) => {
        const scene = gameRef.current?.scene.getScene('GameScene') as GameScene | undefined;
        scene?.activatePowerUp(id);
      },
    }));

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: container,
        width: container.clientWidth || window.innerWidth,
        height: container.clientHeight || window.innerHeight,
        backgroundColor: '#38bdf8',
        audio: {
          noAudio: true,
        },
        scale: {
          mode: Phaser.Scale.RESIZE,
          autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        physics: {
          default: 'matter',
          matter: {
            gravity: { x: 0, y: 1.0 },
            enableSleeping: false,
            runner: { fps: 60 },
          },
        },
        render: {
          antialias: true,
          pixelArt: false,
        },
        scene: [],
      });

      gameRef.current = game;

      const bridgeData = {
        levelId,
        onHudUpdate: (h: HudSnapshot) => callbacksRef.current.onHudUpdate(h),
        onLevelComplete: (r: LevelResult) => callbacksRef.current.onLevelComplete(r),
        onAchievementUnlock: (ids: AchievementId[]) =>
          callbacksRef.current.onAchievementUnlock?.(ids),
      };
      game.registry.set('gameBridge', bridgeData);

      game.events.once('ready', () => {
        game.scene.add('GameScene', GameScene, true, bridgeData);
      });

      return () => {
        game.destroy(true);
        gameRef.current = null;
      };
    }, [levelId, runKey]);

    return (
      <div
        ref={containerRef}
        className="phaser-container w-full h-full overflow-hidden touch-none"
      />
    );
  }
);

PhaserGameView.displayName = 'PhaserGameView';
