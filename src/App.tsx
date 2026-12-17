import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  Feather,
  Grid3X3,
  Lock,
  Play,
  RefreshCw,
  Settings,
  ShoppingBag,
  Star,
  Trophy,
  WifiOff,
} from 'lucide-react';
import { ChickenPortrait, FlyingChickenLogo } from './components/ChickenBadgeSvg';
import { GameHud } from './components/GameHud';
import { LandscapeGuard } from './components/LandscapeGuard';
import {
  CreditsModal,
  InstallGuideModal,
  PauseModal,
  ResultModal,
  SettingsModal,
  ShopAndMissionsModal,
} from './components/Modals';
import { PhaserGameView, type PhaserGameHandle } from './components/PhaserGameView';
import { soundEngine } from './game/audio/SoundEngine';
import { LEVELS } from './game/levels/levelsData';
import { useOfflineStatus, usePWAInstall } from './game/systems/OfflineManager';
import { saveManager } from './game/systems/SaveManager';
import type { GameSettings, HudSnapshot, LevelResult, PowerUpId, SaveData } from './game/types';
import titleBackdrop from './assets/images/flying_chicken_backdrop_1796090963705.jpg';

type Screen = 'TITLE_MENU' | 'LEVEL_SELECT' | 'PLAYING';

const TITLE_BACKDROP = titleBackdrop;

export default function App() {
  const [screen, setScreen] = useState<Screen>('TITLE_MENU');
  const [saveData, setSaveData] = useState<SaveData>(() => saveManager.loadSync());
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [runKey, setRunKey] = useState<number>(0);

  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [paused, setPaused] = useState(false);
  const [levelResult, setLevelResult] = useState<LevelResult | null>(null);

  const [showSettings, setShowSettings] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [shopTab, setShopTab] = useState<'shop' | 'missions' | null>(null);

  const gameRef = useRef<PhaserGameHandle | null>(null);

  const offline = useOfflineStatus();
  const pwa = usePWAInstall();

  // Initialize IndexedDB save & audio settings on boot
  useEffect(() => {
    saveManager.init().then((loaded) => {
      setSaveData(loaded);
      soundEngine.setSettings(loaded.settings.musicEnabled, loaded.settings.sfxEnabled);
    });
  }, []);

  // Keep menu music classic when outside a themed level
  useEffect(() => {
    if (screen !== 'PLAYING') {
      soundEngine.setMusicTheme('classic');
    }
  }, [screen]);

  const unlockAudioAndStartMusic = useCallback(() => {
    soundEngine.unlock();
    soundEngine.setSettings(saveData.settings.musicEnabled, saveData.settings.sfxEnabled);
  }, [saveData.settings.musicEnabled, saveData.settings.sfxEnabled]);

  const startLevel = useCallback(
    (levelId: number) => {
      unlockAudioAndStartMusic();
      soundEngine.playClick();
      setActiveLevelId(levelId);
      setRunKey((k) => k + 1);
      setPaused(false);
      setLevelResult(null);
      setHud(null);
      setScreen('PLAYING');
    },
    [unlockAudioAndStartMusic]
  );

  const handlePauseToggle = useCallback(() => {
    soundEngine.playClick();
    setPaused((prev) => {
      const next = !prev;
      gameRef.current?.setPaused(next);
      return next;
    });
  }, []);

  const handleRestartLevel = useCallback(() => {
    soundEngine.playClick();
    setPaused(false);
    setLevelResult(null);
    gameRef.current?.setPaused(false);
    gameRef.current?.restart();
  }, []);

  const handleLevelComplete = useCallback((result: LevelResult) => {
    setSaveData(saveManager.get());
    setLevelResult(result);
  }, []);

  const handleUpdateSettings = useCallback(async (patch: Partial<GameSettings>) => {
    soundEngine.playClick();
    const updated = await saveManager.updateSettings(patch);
    setSaveData(updated);
    soundEngine.setSettings(updated.settings.musicEnabled, updated.settings.sfxEnabled);
    gameRef.current?.syncSettings();
  }, []);

  const handleResetProgress = useCallback(async () => {
    const fresh = await saveManager.resetProgress();
    setSaveData(fresh);
  }, []);

  const handleBuyPowerUp = useCallback(async (id: PowerUpId) => {
    const res = await saveManager.buyPowerUp(id);
    if (res.ok) {
      soundEngine.playPowerUp();
      setSaveData(res.save);
    }
  }, []);

  const handleInstallClick = async () => {
    soundEngine.playClick();
    if (pwa.canPromptInstall) {
      await pwa.install();
    } else {
      setShowInstallGuide(true);
    }
  };

  // Keyboard shortcuts (Enter on title, Esc to pause)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && screen === 'PLAYING' && !levelResult) {
        handlePauseToggle();
      } else if (e.key === 'Enter' && screen === 'TITLE_MENU' && !showSettings && !showCredits) {
        startLevel(saveData.unlockedLevel);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, levelResult, showSettings, showCredits, saveData.unlockedLevel, startLevel, handlePauseToggle]);

  const totalStarsEarned = Object.values(saveData.starsByLevel).reduce((sum, s) => sum + s, 0);

  return (
    <div className="relative h-full w-full overflow-hidden bg-sky-950 select-none">
      {/* Landscape orientation guard for portrait phones/tablets */}
      <LandscapeGuard />

      {/* TITLE MENU SCREEN */}
      {screen === 'TITLE_MENU' && (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
          {/* Illustrated key-art backdrop with local fallback gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-500">
            <img
              src={TITLE_BACKDROP}
              alt="Lembah hijau Flying Chicken"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/45 via-slate-950/15 to-transparent" />
          </div>

          {/* Top bar: Offline readiness & PWA install */}
          <div className="relative z-10 flex items-center justify-between gap-3 safe-area-inset">
            <div className="flex items-center gap-2.5 rounded-xl border-2 border-slate-900/80 bg-slate-950/75 px-3 py-1.5 text-xs font-bold text-white shadow-md">
              {!offline.isOnline && <WifiOff className="h-4 w-4 text-amber-300" />}
              {offline.status === 'ready' && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
              {offline.status === 'update-available' && (
                <RefreshCw className="h-4 w-4 text-amber-300" />
              )}
              <span>
                {!offline.isOnline ? 'Mode Offline Aktif' : offline.statusText}
              </span>
              {offline.status === 'update-available' && (
                <button
                  type="button"
                  onClick={() => offline.applyUpdate()}
                  className="ml-1 rounded-lg bg-amber-400 px-2 py-0.5 text-slate-950 font-black"
                >
                  Perbarui
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {!pwa.isInstalled && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="flex min-h-12 items-center gap-2 rounded-xl border-2 border-slate-900 bg-sky-400 px-4 py-2 font-display text-sm font-black text-slate-950 shadow-md hover:bg-sky-300 active:scale-95"
                >
                  <Download className="h-4 w-4" />
                  <span className="whitespace-nowrap">Install Game</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  unlockAudioAndStartMusic();
                  soundEngine.playClick();
                  setShowSettings(true);
                }}
                aria-label="Pengaturan"
                className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-white/95 text-slate-900 shadow-md hover:bg-slate-100 active:scale-95"
              >
                <Settings className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  unlockAudioAndStartMusic();
                  soundEngine.playClick();
                  setShowCredits(true);
                }}
                aria-label="Kredit dan panduan"
                className="flex h-12 items-center gap-1.5 rounded-xl border-2 border-slate-900 bg-white/95 px-3.5 font-bold text-slate-900 shadow-md hover:bg-slate-100 active:scale-95"
              >
                <BookOpen className="h-5 w-5" />
                <span className="hidden sm:inline text-sm">Kredit</span>
              </button>
            </div>
          </div>

          {/* Main hero layout */}
          <div className="relative z-10 flex flex-1 items-center justify-between px-6 sm:px-12">
            <div className="flex flex-col items-start max-w-lg">
              <FlyingChickenLogo className="w-64 sm:w-88 md:w-[410px] drop-shadow-xl" />

              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-white drop-shadow-[0_2px_2px_rgba(15,23,42,0.9)]">
                <span>{LEVELS.length} Level</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{totalStarsEarned}/{LEVELS.length * 3} Bintang</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-amber-300 tabular-nums">
                  <Feather className="h-4 w-4" />
                  {saveData.goldenFeathers.toLocaleString('id-ID')} Bulu Emas
                </span>
              </div>

              {/* Primary CTAs (>=48px) */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => startLevel(saveData.unlockedLevel)}
                  className="flex min-h-14 items-center gap-3 rounded-2xl border-3 border-slate-900 bg-gradient-to-b from-amber-300 to-orange-500 px-8 py-3 font-display text-xl font-black text-slate-950 shadow-xl transition-transform hover:scale-105 active:scale-95"
                >
                  <Play className="h-6 w-6 fill-current" />
                  <span>Main Sekarang</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    unlockAudioAndStartMusic();
                    soundEngine.playClick();
                    setScreen('LEVEL_SELECT');
                  }}
                  className="flex min-h-14 items-center gap-2.5 rounded-2xl border-3 border-slate-900 bg-white/95 px-6 py-3 font-display text-lg font-black text-slate-900 shadow-lg transition-transform hover:bg-amber-50 active:scale-95"
                >
                  <Grid3X3 className="h-5 w-5" />
                  <span>Pilih Level</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    unlockAudioAndStartMusic();
                    soundEngine.playClick();
                    setShopTab('shop');
                  }}
                  className="flex min-h-14 items-center gap-2 rounded-2xl border-3 border-slate-900 bg-amber-100 px-5 py-3 font-display text-base font-black text-slate-900 shadow-lg transition-transform hover:bg-amber-200 active:scale-95"
                >
                  <ShoppingBag className="h-5 w-5 text-amber-700" />
                  <span>Toko & Misi</span>
                </button>
              </div>
            </div>

            {/* Animated Chicken Squad showcase on right */}
            <div className="hidden md:flex items-end gap-3 pr-4">
              {(['rocky', 'speedy', 'bomber', 'heavy'] as const).map((c, idx) => (
                <div
                  key={c}
                  className="animate-float-slow drop-shadow-[0_10px_8px_rgba(15,23,42,0.45)]"
                  style={{ animationDelay: `${idx * 0.35}s` }}
                >
                  <ChickenPortrait type={c} size={c === 'heavy' ? 88 : 72} />
                </div>
              ))}
            </div>
          </div>

          {/* Single flat control hint line */}
          <div className="relative z-10 pb-3 text-center text-xs sm:text-sm font-bold text-white drop-shadow-[0_1px_2px_rgba(15,23,42,0.9)]">
            Tarik Ketapel untuk Membidik · Lepas untuk Meluncur · Ketuk Layar di Udara untuk Kemampuan Khusus
          </div>
        </div>
      )}

      {/* LEVEL SELECT SCREEN */}
      {screen === 'LEVEL_SELECT' && (
        <div className="flex h-full w-full flex-col bg-gradient-to-b from-sky-500 via-sky-300 to-emerald-400 safe-area-inset">
          {/* Header */}
          <div className="flex items-center justify-between gap-4 pb-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setScreen('TITLE_MENU');
                }}
                aria-label="Kembali ke menu utama"
                className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-white text-slate-900 shadow-md hover:bg-slate-100 active:scale-95"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>
              <div>
                <h1 className="font-display text-2xl font-black text-white drop-shadow-[0_2px_2px_rgba(15,23,42,0.75)]">
                  Pilih Level
                </h1>
                <div className="text-xs font-bold text-sky-950">
                  {LEVELS.length} Misi · {saveData.completedLevels.length}/{LEVELS.length} Selesai
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShopTab('shop');
                }}
                className="flex min-h-11 items-center gap-1.5 rounded-2xl border-2 border-slate-900 bg-amber-300 px-3.5 py-2 text-xs sm:text-sm font-black text-slate-950 shadow-md hover:bg-amber-200 active:scale-95"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Toko</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setShopTab('missions');
                }}
                className="flex min-h-11 items-center gap-1.5 rounded-2xl border-2 border-slate-900 bg-emerald-400 px-3.5 py-2 text-xs sm:text-sm font-black text-slate-950 shadow-md hover:bg-emerald-300 active:scale-95"
              >
                <Trophy className="h-4 w-4" />
                <span>Misi</span>
              </button>

              <div className="flex items-center gap-3 rounded-2xl border-2 border-slate-900 bg-white/95 px-3.5 py-2 text-xs sm:text-sm font-black text-slate-900 shadow-md">
                <span className="flex items-center gap-1 tabular-nums">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-600" />
                  {totalStarsEarned}/{LEVELS.length * 3}
                </span>
                <span className="text-slate-300">|</span>
                <span className="flex items-center gap-1 tabular-nums text-amber-700">
                  <Feather className="h-4 w-4" />
                  {saveData.goldenFeathers.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          </div>

          {/* 50 Level Grid */}
          <div className="flex-1 overflow-y-auto pb-4 pr-1">
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {LEVELS.map((lvl) => {
                const unlocked = lvl.id <= saveData.unlockedLevel;
                const stars = saveData.starsByLevel[lvl.id] ?? 0;
                const best = saveData.highScoresByLevel[lvl.id] ?? 0;
                const isFinalBoss = [15, 20, 25, 30, 35, 40, 45, 50].includes(lvl.id);
                const isNgefetArc = lvl.id >= 16 && lvl.id <= 19;
                const isCyberArc = lvl.id >= 21 && lvl.id <= 24;
                const isCosmicArc = lvl.id >= 26 && lvl.id <= 29;
                const isAbyssalArc = lvl.id >= 31 && lvl.id <= 34;
                const isMagmaArc = lvl.id >= 36 && lvl.id <= 39;
                const isFrostArc = lvl.id >= 41 && lvl.id <= 44;
                const isOmegaArc = lvl.id >= 46 && lvl.id <= 49;

                return (
                  <button
                    key={lvl.id}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && startLevel(lvl.id)}
                    className={`flex min-h-[104px] flex-col items-center justify-between rounded-2xl border-3 p-3 text-center shadow-md transition-transform ${
                      unlocked
                        ? lvl.id === 50
                          ? 'border-amber-300 bg-gradient-to-b from-fuchsia-700 via-purple-900 to-slate-950 text-amber-100 ring-2 ring-amber-300/70 hover:scale-[1.03] active:scale-95'
                          : lvl.id === 30
                          ? 'border-amber-300 bg-gradient-to-b from-rose-700 via-red-800 to-slate-950 text-amber-100 hover:scale-[1.03] active:scale-95'
                          : isFinalBoss
                          ? 'border-slate-900 bg-gradient-to-b from-rose-500 to-red-700 text-white hover:scale-[1.03] active:scale-95'
                          : isOmegaArc
                          ? 'border-fuchsia-300 bg-gradient-to-b from-purple-700 to-slate-950 text-fuchsia-50 hover:scale-[1.03] active:scale-95'
                          : isFrostArc
                          ? 'border-sky-200 bg-gradient-to-b from-sky-500 to-blue-900 text-white hover:scale-[1.03] active:scale-95'
                          : isMagmaArc
                          ? 'border-orange-300 bg-gradient-to-b from-orange-600 to-stone-950 text-amber-50 hover:scale-[1.03] active:scale-95'
                          : isAbyssalArc
                          ? 'border-teal-300 bg-gradient-to-b from-cyan-700 to-slate-950 text-cyan-50 hover:scale-[1.03] active:scale-95'
                          : isCosmicArc
                          ? 'border-indigo-300 bg-gradient-to-b from-violet-700 to-slate-950 text-white hover:scale-[1.03] active:scale-95'
                          : isCyberArc
                          ? 'border-cyan-400 bg-gradient-to-b from-slate-700 to-cyan-900 text-cyan-50 hover:scale-[1.03] active:scale-95'
                          : isNgefetArc
                          ? 'border-slate-900 bg-gradient-to-b from-purple-600 to-indigo-800 text-white hover:scale-[1.03] active:scale-95'
                          : 'border-slate-900 bg-amber-50 text-slate-900 hover:scale-[1.03] active:scale-95'
                        : 'border-slate-700/60 bg-slate-800/55 text-slate-300 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between text-[11px] font-bold opacity-85">
                      <span className="truncate">{lvl.chapter}</span>
                      {!unlocked && <Lock className="h-3.5 w-3.5 shrink-0" />}
                    </div>

                    <div className="font-display text-2xl font-black leading-none">
                      {lvl.id}
                    </div>

                    <div className="w-full truncate text-xs font-extrabold">{lvl.name}</div>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${
                            s <= stars
                              ? 'fill-amber-400 text-amber-600'
                              : unlocked
                              ? 'fill-slate-300 text-slate-400'
                              : 'fill-slate-600 text-slate-700'
                          }`}
                        />
                      ))}
                    </div>

                    {best > 0 && (
                      <div className="text-[10px] font-bold tabular-nums opacity-80">
                        {best.toLocaleString('id-ID')}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE GAMEPLAY SCREEN */}
      {screen === 'PLAYING' && (
        <div className="relative h-full w-full overflow-hidden">
          <PhaserGameView
            ref={gameRef}
            levelId={activeLevelId}
            runKey={runKey}
            onHudUpdate={(nextHud) => {
              setHud(nextHud);
              setSaveData(saveManager.get());
            }}
            onLevelComplete={handleLevelComplete}
            onAchievementUnlock={() => setSaveData(saveManager.get())}
          />

          <GameHud
            hud={hud}
            onPause={handlePauseToggle}
            onRestart={handleRestartLevel}
            onToggleOverview={() => {
              soundEngine.playClick();
              gameRef.current?.toggleCameraOverview();
            }}
            onTriggerAbility={() => {
              gameRef.current?.triggerAbility();
            }}
            onSelectChicken={(queueIndex) => {
              gameRef.current?.selectChicken(queueIndex);
            }}
            onActivatePowerUp={(id) => {
              gameRef.current?.activatePowerUp(id);
            }}
          />

          {paused && !levelResult && (
            <PauseModal
              levelId={activeLevelId}
              levelName={hud?.levelName ?? `Level ${activeLevelId}`}
              onResume={handlePauseToggle}
              onRestart={handleRestartLevel}
              onOpenSettings={() => setShowSettings(true)}
              onMainMenu={() => {
                soundEngine.playClick();
                setPaused(false);
                setScreen('TITLE_MENU');
              }}
            />
          )}

          {levelResult && (
            <ResultModal
              result={levelResult}
              hasNextLevel={levelResult.levelId < LEVELS.length}
              onNextLevel={() => startLevel(levelResult.levelId + 1)}
              onReplay={handleRestartLevel}
              onLevelSelect={() => {
                soundEngine.playClick();
                setLevelResult(null);
                setScreen('LEVEL_SELECT');
              }}
              onMainMenu={() => {
                soundEngine.playClick();
                setLevelResult(null);
                setScreen('TITLE_MENU');
              }}
            />
          )}
        </div>
      )}

      {/* GLOBAL MODALS */}
      {showSettings && (
        <SettingsModal
          settings={saveData.settings}
          offlineStatus={offline.status}
          offlineText={offline.statusText}
          cachedCount={offline.cachedCount}
          onUpdate={handleUpdateSettings}
          onVerifyCache={() => offline.verifyCache()}
          onResetProgress={handleResetProgress}
          onClose={() => {
            soundEngine.playClick();
            setShowSettings(false);
          }}
        />
      )}

      {showCredits && (
        <CreditsModal
          unlockedChickens={saveData.unlockedChickens}
          onClose={() => {
            soundEngine.playClick();
            setShowCredits(false);
          }}
        />
      )}

      {showInstallGuide && (
        <InstallGuideModal
          isIOS={pwa.isIOS}
          onClose={() => {
            soundEngine.playClick();
            setShowInstallGuide(false);
          }}
        />
      )}

      {shopTab && (
        <ShopAndMissionsModal
          saveData={saveData}
          initialTab={shopTab}
          onBuyPowerUp={handleBuyPowerUp}
          onClose={() => {
            soundEngine.playClick();
            setShopTab(null);
          }}
        />
      )}
    </div>
  );
}
