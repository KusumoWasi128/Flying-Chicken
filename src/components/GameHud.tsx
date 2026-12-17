import React from 'react';
import {
  Crosshair,
  Eye,
  Feather,
  Flame,
  Pause,
  PlusCircle,
  RotateCcw,
  Zap,
} from 'lucide-react';
import {
  CHICKEN_CATALOG,
  POWERUP_CATALOG,
  type HudSnapshot,
  type PowerUpId,
} from '../game/types';
import { ChickenPortrait } from './ChickenBadgeSvg';

interface GameHudProps {
  hud: HudSnapshot | null;
  onPause: () => void;
  onRestart: () => void;
  onToggleOverview: () => void;
  onTriggerAbility: () => void;
  onSelectChicken: (queueIndex: number) => void;
  onActivatePowerUp: (id: PowerUpId) => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  hud,
  onPause,
  onRestart,
  onToggleOverview,
  onTriggerAbility,
  onSelectChicken,
  onActivatePowerUp,
}) => {
  if (!hud) return null;

  const activeInfo = hud.activeChicken ? CHICKEN_CATALOG[hud.activeChicken] : null;
  const powerUpIds: PowerUpId[] = ['full_aim', 'arena_quake', 'extra_chicken'];

  const renderPowerUpIcon = (id: PowerUpId) => {
    if (id === 'full_aim') return <Crosshair className="h-4 w-4 text-sky-300" />;
    if (id === 'arena_quake') return <Flame className="h-4 w-4 text-amber-300" />;
    return <PlusCircle className="h-4 w-4 text-emerald-300" />;
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between safe-area-inset">
      {/* Top Stack: Top Bar + Temporary 7-second Level Explanation */}
      <div className="flex flex-col gap-1.5">
        {/* Top Bar */}
        <div className="flex flex-wrap items-start justify-between gap-2.5">
        {/* Top-left controls + Chicken Selection beside Map icon */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onPause}
            aria-label="Jeda permainan"
            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-amber-400 text-slate-900 shadow-md transition-transform active:scale-95 hover:bg-amber-300"
          >
            <Pause className="h-6 w-6 fill-current" />
          </button>

          <button
            type="button"
            onClick={onRestart}
            aria-label="Ulangi level"
            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-white/95 text-slate-900 shadow-md transition-transform active:scale-95 hover:bg-slate-100"
          >
            <RotateCcw className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onToggleOverview}
            aria-label="Lihat seluruh arena atau reset zoom"
            title="Ketuk untuk Peta / Fokus · Cubit layar untuk Zoom & Geser bebas"
            className={`flex h-12 items-center gap-2 rounded-xl border-2 border-slate-900 px-3.5 font-bold shadow-md transition-transform active:scale-95 ${
              hud.cameraMode === 'overview' || hud.cameraZoom !== 1
                ? 'bg-sky-400 text-slate-950'
                : 'bg-white/95 text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Eye className="h-5 w-5" />
            <span className="hidden sm:inline text-sm whitespace-nowrap">
              {hud.cameraMode === 'overview'
                ? 'Fokus'
                : hud.cameraZoom !== 1
                ? `Reset ${hud.cameraZoom.toFixed(1)}x`
                : 'Peta'}
            </span>
          </button>

          {/* Chicken selection / swap bar beside Map icon */}
          <div className="flex h-12 items-center gap-1.5 rounded-xl border-2 border-slate-900 bg-slate-900/85 px-2.5 text-white shadow-md">
            <span className="hidden sm:inline text-[11px] font-bold text-slate-200 whitespace-nowrap">
              Ayam ({hud.remainingChickens.length}):
            </span>
            <div className="flex items-center gap-1">
              {hud.remainingChickens.length === 0 ? (
                <span className="text-xs text-slate-400">Habis</span>
              ) : (
                hud.remainingChickens.map((c, idx) =>
                  idx === 0 ? (
                    <div
                      key={`${c}-${idx}`}
                      className="flex items-center justify-center rounded-lg p-0.5 bg-amber-400/30 ring-2 ring-amber-300"
                      title={`${CHICKEN_CATALOG[c].name} (Di Ketapel)`}
                    >
                      <ChickenPortrait type={c} size={28} />
                    </div>
                  ) : (
                    <button
                      key={`${c}-${idx}`}
                      type="button"
                      disabled={!hud.canSwapChicken}
                      onClick={() => onSelectChicken(idx - 1)}
                      aria-label={`Tukar ke ${CHICKEN_CATALOG[c].name}`}
                      title={
                        hud.canSwapChicken
                          ? `Tukar ke ${CHICKEN_CATALOG[c].name}`
                          : CHICKEN_CATALOG[c].name
                      }
                      className={`flex items-center justify-center rounded-lg p-0.5 transition-transform ${
                        hud.canSwapChicken
                          ? 'bg-white/10 ring-1 ring-white/30 hover:bg-amber-300/25 hover:ring-amber-300 hover:scale-110 active:scale-95 cursor-pointer'
                          : 'opacity-55 cursor-default'
                      }`}
                    >
                      <ChickenPortrait type={c} size={26} />
                    </button>
                  )
                )
              )}
            </div>
          </div>

          <div className="hidden xl:flex flex-col px-1.5 py-0.5 text-white drop-shadow-[0_2px_2px_rgba(15,23,42,0.85)]">
            <span className="text-xs font-bold uppercase tracking-wide text-amber-300">
              Level {hud.levelId}/50 · {hud.chapter}
            </span>
            <span className="font-display text-base font-bold leading-tight">{hud.levelName}</span>
          </div>
        </div>

        {/* Center Boss Bar (Levels 15-50) */}
        {hud.bossHp !== null && hud.bossMaxHp !== null && (
          <div className="pointer-events-none order-3 lg:order-2 mx-auto flex flex-col items-center gap-1 rounded-xl border-2 border-slate-900 bg-slate-900/85 px-4 py-1.5 text-white shadow-lg min-w-[210px] sm:min-w-[260px]">
            <div className="flex w-full items-center justify-between text-xs font-bold gap-3">
              <span className="text-amber-300">{hud.bossName ?? 'Boss'}</span>
              <span className="tabular-nums">
                {hud.bossHp.toLocaleString('id-ID')}/{hud.bossMaxHp.toLocaleString('id-ID')}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-700 border border-slate-950">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-amber-500 transition-all duration-150"
                style={{
                  width: `${Math.max(0, Math.min(100, (hud.bossHp / hud.bossMaxHp) * 100))}%`,
                }}
              />
            </div>
            {(hud.bossShieldHp ?? 0) > 0 && (hud.bossShieldMaxHp ?? 0) > 0 && (
              <div className="w-full flex flex-col gap-0.5 mt-0.5">
                <div className="flex items-center justify-between text-[10px] font-bold text-cyan-300">
                  <span>Perisai Energi</span>
                  <span className="tabular-nums">
                    {(hud.bossShieldHp ?? 0).toLocaleString('id-ID')}/
                    {(hud.bossShieldMaxHp ?? 0).toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800 border border-cyan-950">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-sky-300 transition-all duration-150"
                    style={{
                      width: `${Math.max(
                        0,
                        Math.min(100, ((hud.bossShieldHp ?? 0) / (hud.bossShieldMaxHp ?? 1)) * 100)
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}
            {hud.bossMechanicHint && (
              <div className="text-[10px] font-semibold text-amber-200/90 text-center leading-tight">
                {hud.bossMechanicHint}
              </div>
            )}
          </div>
        )}

        {/* Top-right Score & Golden Feathers Cluster */}
        <div className="order-2 lg:order-3 ml-auto flex flex-col items-end text-right text-white drop-shadow-[0_2px_3px_rgba(15,23,42,0.9)]">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-100">
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900/75 px-2 py-0.5 text-amber-300 tabular-nums">
              <Feather className="h-3.5 w-3.5" />
              {hud.goldenFeathers.toLocaleString('id-ID')}
            </span>
            <span>
              Musuh: <span className="tabular-nums text-amber-300">{hud.enemiesRemaining}/{hud.enemiesTotal}</span>
            </span>
          </div>
          <div className="font-display text-2xl sm:text-3xl font-black tabular-nums leading-none mt-0.5">
            {hud.score.toLocaleString('id-ID')}
          </div>
          {hud.highScore > 0 && (
            <div className="text-xs font-semibold text-amber-200 tabular-nums">
              Terbaik: {hud.highScore.toLocaleString('id-ID')}
            </div>
          )}
        </div>
      </div>

        {/* Temporary 7-second Level Explanation Popup (stays just under top bar so arena stays clear) */}
        {hud.tutorialHint && (
          <div className="mx-auto max-w-lg rounded-xl border border-slate-900/75 bg-slate-900/80 px-3.5 py-1 text-center text-xs font-semibold text-amber-100 shadow-md">
            {hud.tutorialHint}
          </div>
        )}
      </div>

      {/* Bottom Row: Power-Ups + Special Ability Trigger */}
      <div className="flex flex-wrap items-end justify-between gap-2.5">
        {/* In-Level Power-Up Quick Bar */}
        {hud.canUsePowerUps ? (
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-xl border-2 border-slate-900/85 bg-slate-900/80 px-2.5 py-1.5 text-white shadow-md">
            {powerUpIds.map((pid) => {
              const info = POWERUP_CATALOG[pid];
              const count = hud.powerUpInventory[pid] ?? 0;
              const isActive = hud.activePowerUps.includes(pid);
              const usable = count > 0 && !isActive;

              return (
                <button
                  key={pid}
                  type="button"
                  disabled={!usable}
                  onClick={() => onActivatePowerUp(pid)}
                  title={info.description}
                  className={`flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-extrabold transition-transform ${
                    isActive
                      ? 'border-amber-300 bg-amber-400/25 text-amber-200'
                      : usable
                      ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 active:scale-95 cursor-pointer'
                      : 'border-slate-700 bg-slate-800/60 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {renderPowerUpIcon(pid)}
                  <span className="hidden sm:inline whitespace-nowrap">{info.shortName}</span>
                  <span className="rounded bg-slate-950/70 px-1 text-[10px] tabular-nums">
                    {isActive ? 'ON' : `x${count}`}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div />
        )}

        {/* Special Ability Action Button / Indicator */}
        {activeInfo && (
          <div className="pointer-events-auto ml-auto">
            {hud.abilityAvailable ? (
              <button
                type="button"
                onClick={onTriggerAbility}
                className="flex min-h-12 items-center gap-2 rounded-xl border-2 border-slate-900 bg-gradient-to-b from-amber-300 to-orange-500 px-4 py-2 font-display text-sm sm:text-base font-black text-slate-950 shadow-lg animate-bounce active:scale-95"
              >
                <Zap className="h-5 w-5 fill-current" />
                <span className="whitespace-nowrap">
                  Aktifkan: {activeInfo.abilityName}
                  {activeInfo.id === 'king_rocky' && (hud.kingRockyPowerScale ?? 1) > 1
                    ? ` (${hud.kingRockyPowerScale}X)`
                    : ''}
                  !
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-slate-900/70 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-100">
                <ChickenPortrait type={activeInfo.id} size={24} />
                <span className="whitespace-nowrap">
                  {activeInfo.name}
                  {activeInfo.id === 'king_rocky' && (hud.kingRockyPowerScale ?? 1) > 1
                    ? ` (${hud.kingRockyPowerScale}X)`
                    : ''}
                  {' · '}
                  {activeInfo.hasAbility
                    ? hud.abilityUsed
                      ? 'Kemampuan dipakai'
                      : activeInfo.abilityName
                    : activeInfo.abilityName}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
