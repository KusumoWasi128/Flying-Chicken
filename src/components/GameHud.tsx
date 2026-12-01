import React from 'react';
import { Eye, Pause, RotateCcw, Zap } from 'lucide-react';
import { CHICKEN_CATALOG, type HudSnapshot } from '../game/types';
import { ChickenPortrait } from './ChickenBadgeSvg';

interface GameHudProps {
  hud: HudSnapshot | null;
  onPause: () => void;
  onRestart: () => void;
  onToggleOverview: () => void;
  onTriggerAbility: () => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  hud,
  onPause,
  onRestart,
  onToggleOverview,
  onTriggerAbility,
}) => {
  if (!hud) return null;

  const activeInfo = hud.activeChicken ? CHICKEN_CATALOG[hud.activeChicken] : null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between safe-area-inset">
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-3">
        {/* Top-left controls (>=48px touch targets) */}
        <div className="pointer-events-auto flex items-center gap-2.5">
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
            aria-label="Lihat seluruh arena"
            className={`flex h-12 items-center gap-2 rounded-xl border-2 border-slate-900 px-3.5 font-bold shadow-md transition-transform active:scale-95 ${
              hud.cameraMode === 'overview'
                ? 'bg-sky-400 text-slate-950'
                : 'bg-white/95 text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Eye className="h-5 w-5" />
            <span className="hidden sm:inline text-sm whitespace-nowrap">
              {hud.cameraMode === 'overview' ? 'Fokus' : 'Peta'}
            </span>
          </button>

          <div className="hidden md:flex flex-col px-2 py-1 text-white drop-shadow-[0_2px_2px_rgba(15,23,42,0.85)]">
            <span className="text-xs font-bold uppercase tracking-wide text-amber-300">
              Level {hud.levelId}/30 · {hud.chapter}
            </span>
            <span className="font-display text-base font-bold leading-tight">{hud.levelName}</span>
          </div>
        </div>

        {/* Center Boss Bar (Levels 15-30) */}
        {hud.bossHp !== null && hud.bossMaxHp !== null && (
          <div className="pointer-events-none flex flex-col items-center gap-1 rounded-xl border-2 border-slate-900 bg-slate-900/85 px-4 py-1.5 text-white shadow-lg min-w-[200px] sm:min-w-[260px]">
            <div className="flex w-full items-center justify-between text-xs font-bold gap-3">
              <span className="text-amber-300">{hud.bossName ?? 'Boss'}</span>
              <span className="tabular-nums">{hud.bossHp.toLocaleString('id-ID')}/{hud.bossMaxHp.toLocaleString('id-ID')}</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-700 border border-slate-950">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-amber-500 transition-all duration-150"
                style={{ width: `${Math.max(0, Math.min(100, (hud.bossHp / hud.bossMaxHp) * 100))}%` }}
              />
            </div>
          </div>
        )}

        {/* Top-right Score Cluster */}
        <div className="flex flex-col items-end text-right text-white drop-shadow-[0_2px_3px_rgba(15,23,42,0.9)]">
          <div className="text-xs font-bold text-sky-100">
            Musuh tersisa: <span className="tabular-nums text-amber-300">{hud.enemiesRemaining}/{hud.enemiesTotal}</span>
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

      {/* Subtle Tutorial Hint */}
      {hud.tutorialHint && (
        <div className="mx-auto max-w-xl rounded-xl border-2 border-slate-900/80 bg-slate-900/75 px-4 py-1.5 text-center text-xs sm:text-sm font-semibold text-amber-100 shadow-md">
          {hud.tutorialHint}
        </div>
      )}

      {/* Bottom Row: Remaining Chickens + Special Ability Trigger */}
      <div className="flex items-end justify-between gap-3">
        {/* Chicken queue */}
        <div className="flex items-center gap-2 rounded-xl border-2 border-slate-900/85 bg-slate-900/75 px-3 py-1.5 text-white shadow-md">
          <span className="text-xs font-bold text-slate-200 whitespace-nowrap">
            Ayam ({hud.remainingChickens.length}):
          </span>
          <div className="flex items-center gap-1">
            {hud.remainingChickens.length === 0 ? (
              <span className="text-xs text-slate-400">Habis</span>
            ) : (
              hud.remainingChickens.map((c, idx) => (
                <div
                  key={`${c}-${idx}`}
                  className={`flex items-center justify-center rounded-lg p-0.5 ${
                    idx === 0 ? 'bg-amber-400/30 ring-1 ring-amber-300' : 'opacity-85'
                  }`}
                  title={CHICKEN_CATALOG[c].name}
                >
                  <ChickenPortrait type={c} size={28} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Special Ability Action Button / Indicator */}
        {activeInfo && (
          <div className="pointer-events-auto">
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
                  {activeInfo.hasAbility ? (hud.abilityUsed ? 'Kemampuan dipakai' : activeInfo.abilityName) : activeInfo.abilityName}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
