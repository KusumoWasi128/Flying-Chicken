import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Crosshair,
  Feather,
  Flame,
  Home,
  Lock,
  Play,
  PlusCircle,
  RefreshCw,
  RotateCcw,
  Share,
  ShoppingBag,
  Sliders,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS_CATALOG,
  CHICKEN_CATALOG,
  POWERUP_CATALOG,
  type ChickenType,
  type GameSettings,
  type LevelResult,
  type OfflineStatus,
  type PowerUpId,
  type SaveData,
} from '../game/types';
import { ChickenPortrait } from './ChickenBadgeSvg';

interface PauseModalProps {
  levelId: number;
  levelName: string;
  onResume: () => void;
  onRestart: () => void;
  onOpenSettings: () => void;
  onMainMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  levelId,
  levelName,
  onResume,
  onRestart,
  onOpenSettings,
  onMainMenu,
}) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 p-4">
    <div className="w-full max-w-sm rounded-3xl border-4 border-slate-900 bg-amber-50 p-6 text-slate-900 shadow-2xl">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
          Level {levelId} · Jeda
        </p>
        <h2 className="font-display text-2xl font-black text-slate-900">{levelName}</h2>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <button
          type="button"
          onClick={onResume}
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-emerald-500 px-5 py-3 font-display text-base font-black text-white shadow-md hover:bg-emerald-400 active:scale-95"
        >
          <Play className="h-5 w-5 fill-current" />
          <span>Lanjutkan</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-amber-400 px-5 py-3 font-display text-base font-black text-slate-950 shadow-md hover:bg-amber-300 active:scale-95"
        >
          <RotateCcw className="h-5 w-5" />
          <span>Ulangi Level</span>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-white px-5 py-3 font-bold text-slate-900 shadow-sm hover:bg-slate-100 active:scale-95"
        >
          <Sliders className="h-5 w-5" />
          <span>Pengaturan</span>
        </button>

        <button
          type="button"
          onClick={onMainMenu}
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-rose-500 px-5 py-3 font-display text-base font-black text-white shadow-md hover:bg-rose-400 active:scale-95"
        >
          <Home className="h-5 w-5" />
          <span>Menu Utama</span>
        </button>
      </div>
    </div>
  </div>
);

interface ResultModalProps {
  result: LevelResult;
  hasNextLevel: boolean;
  onNextLevel: () => void;
  onReplay: () => void;
  onLevelSelect: () => void;
  onMainMenu: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  result,
  hasNextLevel,
  onNextLevel,
  onReplay,
  onLevelSelect,
  onMainMenu,
}) => {
  const [shownStars, setShownStars] = useState(0);

  useEffect(() => {
    setShownStars(0);
    if (!result.won) return;
    const timers: number[] = [];
    for (let i = 1; i <= result.stars; i++) {
      timers.push(window.setTimeout(() => setShownStars(i), i * 260));
    }
    return () => timers.forEach(clearTimeout);
  }, [result]);

  const unlockedInfo = result.newlyUnlockedChicken
    ? CHICKEN_CATALOG[result.newlyUnlockedChicken]
    : null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 p-4">
      <div className="w-full max-w-md rounded-3xl border-4 border-slate-900 bg-amber-50 p-5 sm:p-6 text-slate-900 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
            Level {result.levelId}
          </p>
          <h2
            className={`font-display text-3xl font-black ${
              result.won ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {result.won
              ? result.levelId === 50
                ? 'Legenda Agung Level 50!'
                : result.levelId === 45
                ? 'Glacier Emperor Boar Tumbang!'
                : result.levelId === 40
                ? 'Molten Titan PIG Tumbang!'
                : result.levelId === 35
                ? 'Kraken Boar Admiral Tumbang!'
                : result.levelId === 30
                ? 'Kemenangan Agung!'
                : result.levelId === 25
                ? 'Cyber General PIG Tumbang!'
                : result.levelId === 20
                ? 'King Ngefet PIG Tumbang!'
                : result.levelId === 15
                ? 'Raja Babi Hutan Tumbang!'
                : 'Level Selesai!'
              : 'Belum Berhasil!'}
          </h2>
        </div>

        {/* Stars animation */}
        {result.won ? (
          <div className="my-4 flex items-center justify-center gap-3">
            {[1, 2, 3].map((idx) => {
              const earned = idx <= shownStars;
              return (
                <div
                  key={idx}
                  className={`transition-all duration-200 ${
                    earned ? 'scale-110 opacity-100' : 'scale-90 opacity-30'
                  } ${idx === 2 ? '-translate-y-2' : ''}`}
                >
                  <Star
                    className={`h-12 w-12 ${
                      earned
                        ? 'fill-amber-400 text-amber-600 drop-shadow-md'
                        : 'fill-slate-300 text-slate-400'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="my-3 text-center text-sm font-medium text-slate-700">
            Masih ada {result.enemiesTotal - result.enemiesDefeated} musuh bertahan. Atur sudut ketapel dan coba lagi!
          </div>
        )}

        {/* Score breakdown */}
        <div className="rounded-2xl border-2 border-slate-300 bg-white p-3.5 text-sm">
          <div className="flex items-center justify-between font-bold text-slate-900">
            <span>Skor Total</span>
            <span className="font-display text-xl tabular-nums text-amber-600">
              {result.score.toLocaleString('id-ID')}
            </span>
          </div>
          {result.isNewBest && result.won && (
            <div className="mt-1 text-right text-xs font-extrabold text-emerald-600">
              Rekor Baru!
            </div>
          )}
          <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-slate-200 pt-2.5 text-center text-xs text-slate-600">
            <div>
              <div className="font-bold text-slate-900 tabular-nums">
                {result.enemiesDefeated}/{result.enemiesTotal}
              </div>
              <div>Musuh Kalah</div>
            </div>
            <div>
              <div className="font-bold text-slate-900 tabular-nums">{result.blocksDestroyed}</div>
              <div>Bangunan Hancur</div>
            </div>
            <div>
              <div className="font-bold text-slate-900 tabular-nums">
                +{result.unusedChickenBonus.toLocaleString('id-ID')}
              </div>
              <div>Bonus {result.chickensLeft} Ayam</div>
            </div>
          </div>
        </div>

        {/* Earned Golden Feathers & Unlock notifications */}
        {result.won && result.earnedFeathers > 0 && (
          <div className="mt-3 flex items-center justify-between rounded-2xl border-2 border-amber-500 bg-amber-100/90 px-3.5 py-2 text-xs font-extrabold text-amber-900">
            <span className="flex items-center gap-1.5">
              <Feather className="h-4 w-4 text-amber-600" />
              Hadiah Bulu Emas
            </span>
            <span className="font-display text-base font-black text-amber-700 tabular-nums">
              +{result.earnedFeathers}
            </span>
          </div>
        )}

        {result.newlyUnlockedAchievements && result.newlyUnlockedAchievements.length > 0 && (
          <div className="mt-2.5 flex flex-col gap-1.5 rounded-2xl border-2 border-emerald-600 bg-emerald-50 p-3">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
              <Trophy className="h-4 w-4 text-emerald-600" />
              <span>Misi Prestasi Baru Terbuka!</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {result.newlyUnlockedAchievements.map((aid) => {
                const info = ACHIEVEMENTS_CATALOG.find((a) => a.id === aid);
                if (!info) return null;
                return (
                  <span
                    key={aid}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white"
                  >
                    <Award className="h-3 w-3" />
                    {info.title} (+{info.rewardFeathers})
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Unlock notification */}
        {unlockedInfo && (
          <div className="mt-3 flex items-center gap-3 rounded-2xl border-2 border-sky-700 bg-sky-100 p-3">
            <ChickenPortrait type={unlockedInfo.id} size={44} />
            <div className="text-left">
              <div className="flex items-center gap-1 text-xs font-extrabold text-sky-800">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ayam Baru Terbuka!</span>
              </div>
              <div className="font-display text-sm font-black text-slate-900">
                {unlockedInfo.name}
              </div>
              <div className="text-xs text-slate-700">{unlockedInfo.abilityName}</div>
            </div>
          </div>
        )}

        {/* Action buttons >=48px */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {result.won && hasNextLevel && (
            <button
              type="button"
              onClick={onNextLevel}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-emerald-500 px-4 py-3 font-display text-base font-black text-white shadow-md hover:bg-emerald-400 active:scale-95"
            >
              <span>Level Berikutnya</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          )}

          <button
            type="button"
            onClick={onReplay}
            className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-amber-400 px-4 py-3 font-display text-base font-black text-slate-950 shadow-md hover:bg-amber-300 active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
            <span>{result.won ? 'Main Ulang' : 'Coba Lagi'}</span>
          </button>

          <button
            type="button"
            onClick={onLevelSelect}
            className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-white px-4 py-3 font-bold text-slate-900 shadow-sm hover:bg-slate-100 active:scale-95"
          >
            <span>Pilih Level</span>
          </button>

          <button
            type="button"
            onClick={onMainMenu}
            aria-label="Menu Utama"
            className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-slate-900 bg-white text-slate-900 shadow-sm hover:bg-slate-100 active:scale-95"
          >
            <Home className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface SettingsModalProps {
  settings: GameSettings;
  offlineStatus: OfflineStatus;
  offlineText: string;
  cachedCount: number;
  onUpdate: (patch: Partial<GameSettings>) => void;
  onVerifyCache: () => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  offlineStatus,
  offlineText,
  cachedCount,
  onUpdate,
  onVerifyCache,
  onResetProgress,
  onClose,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 p-4">
      <div className="w-full max-w-md rounded-3xl border-4 border-slate-900 bg-amber-50 p-5 sm:p-6 text-slate-900 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-black">Pengaturan</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan"
            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 active:scale-95"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onUpdate({ musicEnabled: !settings.musicEnabled })}
            className="flex min-h-12 items-center justify-between rounded-2xl border-2 border-slate-300 bg-white px-4 py-2.5 font-bold"
          >
            <span className="flex items-center gap-2.5">
              {settings.musicEnabled ? <Volume2 className="h-5 w-5 text-emerald-600" /> : <VolumeX className="h-5 w-5 text-slate-400" />}
              Musik Latar
            </span>
            <span
              className={`rounded-lg px-3 py-1 text-xs font-black ${
                settings.musicEnabled ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {settings.musicEnabled ? 'AKTIF' : 'MATI'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onUpdate({ sfxEnabled: !settings.sfxEnabled })}
            className="flex min-h-12 items-center justify-between rounded-2xl border-2 border-slate-300 bg-white px-4 py-2.5 font-bold"
          >
            <span className="flex items-center gap-2.5">
              {settings.sfxEnabled ? <Volume2 className="h-5 w-5 text-emerald-600" /> : <VolumeX className="h-5 w-5 text-slate-400" />}
              Efek Suara
            </span>
            <span
              className={`rounded-lg px-3 py-1 text-xs font-black ${
                settings.sfxEnabled ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {settings.sfxEnabled ? 'AKTIF' : 'MATI'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onUpdate({ trajectoryPreview: !settings.trajectoryPreview })}
            className="flex min-h-12 items-center justify-between rounded-2xl border-2 border-slate-300 bg-white px-4 py-2.5 font-bold"
          >
            <span>Garis Prediksi Lintasan</span>
            <span
              className={`rounded-lg px-3 py-1 text-xs font-black ${
                settings.trajectoryPreview ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {settings.trajectoryPreview ? 'AKTIF' : 'MATI'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onUpdate({ cameraFollow: !settings.cameraFollow })}
            className="flex min-h-12 items-center justify-between rounded-2xl border-2 border-slate-300 bg-white px-4 py-2.5 font-bold"
          >
            <span>Kamera Ikuti Ayam</span>
            <span
              className={`rounded-lg px-3 py-1 text-xs font-black ${
                settings.cameraFollow ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              {settings.cameraFollow ? 'AKTIF' : 'MATI'}
            </span>
          </button>
        </div>

        {/* Offline verification block */}
        <div className="mt-4 rounded-2xl border-2 border-slate-300 bg-white p-3.5 text-sm">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800">Status Penyimpanan Offline</span>
            <button
              type="button"
              onClick={onVerifyCache}
              className="flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800 hover:bg-slate-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Cek</span>
            </button>
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-xs font-semibold text-slate-700">
            <CheckCircle2
              className={`h-4 w-4 ${
                offlineStatus === 'ready'
                  ? 'text-emerald-600'
                  : offlineStatus === 'failed'
                  ? 'text-rose-600'
                  : 'text-amber-600'
              }`}
            />
            <span>
              {offlineText}
              {cachedCount > 0 ? ` (${cachedCount} aset lokal tersimpan)` : ''}
            </span>
          </div>
        </div>

        {/* Reset Progress */}
        <div className="mt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-rose-300 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-100"
            >
              <Trash2 className="h-4 w-4" />
              <span>Hapus Progres Permainan</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-12 flex-1 rounded-2xl border-2 border-slate-900 bg-rose-600 px-3 py-2 text-sm font-black text-white"
              >
                Ya, Reset Semua
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-12 flex-1 rounded-2xl border-2 border-slate-900 bg-white px-3 py-2 text-sm font-bold text-slate-900"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface CreditsModalProps {
  unlockedChickens: ChickenType[];
  onClose: () => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({ unlockedChickens, onClose }) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 p-4">
    <div className="w-full max-w-2xl rounded-3xl border-4 border-slate-900 bg-amber-50 p-5 sm:p-6 text-slate-900 shadow-2xl max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-black">Ensiklopedia & Kredit</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup kredit"
          className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 active:scale-95"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <h3 className="mt-4 font-display text-lg font-black text-slate-800">Pasukan Ayam</h3>
      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {Object.values(CHICKEN_CATALOG).map((c) => {
          const unlocked = unlockedChickens.includes(c.id);
          return (
            <div
              key={c.id}
              className={`flex items-start gap-3 rounded-2xl border-2 p-3 ${
                unlocked ? 'border-slate-300 bg-white' : 'border-slate-200 bg-slate-100 opacity-75'
              }`}
            >
              <ChickenPortrait type={c.id} size={42} className="shrink-0" />
              <div className="min-w-0">
                <div className="font-display text-sm font-black text-slate-900">
                  {c.name} {!unlocked && `(Buka di Level ${c.unlockLevel})`}
                </div>
                <div className="text-xs font-bold text-amber-700">{c.abilityName}</div>
                <p className="mt-0.5 text-xs text-slate-600">{c.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <h3 className="mt-4 font-display text-lg font-black text-slate-800">Kelompok Musuh</h3>
      <p className="mt-1 text-xs sm:text-sm text-slate-700">
        Lawan Babi Biasa, Babi Berhelm, Babi Penjaga, Babi Pekerja, Babi Hutan, Babi Hutan Lapis Baja, Babi Hutan Raksasa, Raja Babi Hutan (Lv. 15), babak &quot;The Next Transform of PIG&quot; melawan Ngefet PIG, Hybrid Ngefet PIG, &amp; King Ngefet PIG (Lv. 16–20), Cyber Mecha PIG &amp; Cyber General PIG (Lv. 21–25), Void Ngefet PIG &amp; Dark Emperor Overlord PIG (Lv. 30), Kraken Boar Admiral di Abyssal Reef (Lv. 35), Molten Titan PIG di Magma Foundry (Lv. 40), Glacier Emperor Boar di Frost Peak (Lv. 45), hingga True Final Boss Omega Singularity PIG di Level 50!
      </p>

      <div className="mt-4 rounded-2xl border-2 border-slate-300 bg-white p-3.5 text-xs sm:text-sm text-slate-700">
        <div className="font-display font-black text-slate-900">Flying Chicken — Edisi PWA Offline</div>
        <p className="mt-1">
          Dibangun dengan mesin fisika 2D Phaser & Matter.js, sintesis audio Web Audio lokal, dan penyimpanan progres IndexedDB + Service Worker sehingga dapat dimainkan penuh tanpa koneksi internet.
        </p>
      </div>
    </div>
  </div>
);

interface InstallGuideModalProps {
  isIOS: boolean;
  onClose: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({ isIOS, onClose }) => (
  <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 p-4">
    <div className="w-full max-w-md rounded-3xl border-4 border-slate-900 bg-amber-50 p-6 text-slate-900 shadow-2xl">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-black">Instal Flying Chicken</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup panduan instalasi"
          className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {isIOS ? (
        <div className="mt-3 space-y-2.5 text-sm text-slate-700">
          <p className="font-semibold">Untuk menginstal di iPhone / iPad (Safari):</p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li className="flex items-center gap-1.5">
              Ketuk tombol <Share className="inline h-4 w-4 text-sky-600" /> <strong>Bagikan (Share)</strong> pada bilah Safari.
            </li>
            <li>
              Gulir ke bawah dan pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.
            </li>
            <li>
              Ketuk <strong>Tambah</strong> untuk memainkan Flying Chicken layar penuh dan offline!
            </li>
          </ol>
        </div>
      ) : (
        <div className="mt-3 space-y-2 text-sm text-slate-700">
          <p className="font-semibold">Cara menginstal sebagai aplikasi PWA:</p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>Buka menu browser (ikon titik tiga di pojok kanan atas Chrome/Edge).</li>
            <li>Pilih <strong>Instal Aplikasi / Tambahkan ke Layar Utama</strong>.</li>
            <li>Setelah terinstal, buka dari layar utama untuk bermain penuh secara offline!</li>
          </ol>
        </div>
      )}

      <button
        type="button"
        onClick={onClose}
        className="mt-5 min-h-12 w-full rounded-2xl border-2 border-slate-900 bg-amber-400 py-3 font-display font-black text-slate-950"
      >
        Mengerti
      </button>
    </div>
  </div>
);

interface ShopAndMissionsModalProps {
  saveData: SaveData;
  initialTab?: 'shop' | 'missions';
  onBuyPowerUp: (id: PowerUpId) => void;
  onClose: () => void;
}

export const ShopAndMissionsModal: React.FC<ShopAndMissionsModalProps> = ({
  saveData,
  initialTab = 'shop',
  onBuyPowerUp,
  onClose,
}) => {
  const [tab, setTab] = useState<'shop' | 'missions'>(initialTab);
  const totalStars = Object.values(saveData.starsByLevel).reduce((sum, s) => sum + s, 0);

  const renderPowerUpIcon = (id: PowerUpId) => {
    if (id === 'full_aim') return <Crosshair className="h-7 w-7 text-sky-600" />;
    if (id === 'arena_quake') return <Flame className="h-7 w-7 text-amber-600" />;
    return <PlusCircle className="h-7 w-7 text-emerald-600" />;
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 p-4">
      <div className="w-full max-w-2xl rounded-3xl border-4 border-slate-900 bg-amber-50 p-5 sm:p-6 text-slate-900 shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-black">Toko & Misi</h2>
            <div className="flex items-center gap-1.5 rounded-xl border-2 border-amber-500 bg-amber-200/80 px-3 py-1 text-sm font-black text-amber-950 tabular-nums">
              <Feather className="h-4 w-4 text-amber-700" />
              <span>{saveData.goldenFeathers.toLocaleString('id-ID')} Bulu Emas</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup toko dan misi"
            className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-100 active:scale-95"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTab('shop')}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-2xl border-2 font-display text-sm sm:text-base font-black transition-colors ${
              tab === 'shop'
                ? 'border-slate-900 bg-amber-400 text-slate-950 shadow-sm'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Toko Power-Up</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('missions')}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-2xl border-2 font-display text-sm sm:text-base font-black transition-colors ${
              tab === 'missions'
                ? 'border-slate-900 bg-emerald-500 text-white shadow-sm'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Trophy className="h-4 w-4" />
            <span>
              Misi Prestasi ({saveData.unlockedAchievements.length}/{ACHIEVEMENTS_CATALOG.length})
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="mt-4 flex-1 overflow-y-auto pr-1">
          {tab === 'shop' ? (
            <div className="flex flex-col gap-3">
              <div className="rounded-2xl border-2 border-amber-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                Dapatkan Bulu Emas dari Bintang Level (+15/bintang baru) dan Misi Prestasi. Aktifkan Power-Up langsung saat membidik di dalam level!
              </div>

              {(Object.keys(POWERUP_CATALOG) as PowerUpId[]).map((pid) => {
                const item = POWERUP_CATALOG[pid];
                const owned = saveData.powerUpInventory[pid] ?? 0;
                const affordable = saveData.goldenFeathers >= item.cost;

                return (
                  <div
                    key={pid}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-2 border-slate-300 bg-white p-3.5 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-slate-200 bg-slate-50">
                        {renderPowerUpIcon(pid)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-base font-black text-slate-900">
                            {item.name}
                          </span>
                          <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-extrabold text-slate-700 tabular-nums">
                            Dimiliki: {owned}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">{item.description}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!affordable}
                      onClick={() => onBuyPowerUp(pid)}
                      className={`flex min-h-12 shrink-0 items-center justify-center gap-1.5 rounded-2xl border-2 px-4 py-2 font-display text-sm font-black transition-transform ${
                        affordable
                          ? 'border-slate-900 bg-amber-400 text-slate-950 hover:bg-amber-300 active:scale-95'
                          : 'border-slate-300 bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <Feather className="h-4 w-4" />
                      <span>Beli · {item.cost}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ACHIEVEMENTS_CATALOG.map((ach) => {
                const unlocked = saveData.unlockedAchievements.includes(ach.id);
                let progressLabel: string | null = null;
                if (!unlocked) {
                  if (ach.id === 'ice_breaker') {
                    progressLabel = `${Math.min(15, saveData.achievementStats.iceDestroyed)}/15 Es`;
                  } else if (ach.id === 'weak_spot_hunter') {
                    progressLabel = `${Math.min(3, saveData.achievementStats.weakSpotHits)}/3 Kena`;
                  } else if (ach.id === 'star_collector_30') {
                    progressLabel = `${Math.min(30, totalStars)}/30 Bintang`;
                  } else if (ach.id === 'lava_burn') {
                    progressLabel = `${Math.min(5, saveData.achievementStats.lavaMelted)}/5 Lebur`;
                  } else if (ach.id === 'frost_master') {
                    progressLabel = `${Math.min(10, saveData.achievementStats.blocksFrozen)}/10 Beku`;
                  }
                }

                return (
                  <div
                    key={ach.id}
                    className={`flex items-start gap-3 rounded-2xl border-2 p-3 transition-colors ${
                      unlocked
                        ? 'border-emerald-500 bg-emerald-50/90'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 ${
                        unlocked
                          ? 'border-emerald-700 bg-emerald-500 text-white'
                          : 'border-slate-300 bg-slate-100 text-slate-400'
                      }`}
                    >
                      {unlocked ? <Award className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-sm font-black text-slate-900 truncate">
                          {ach.title}
                        </span>
                        <span
                          className={`shrink-0 rounded-lg px-2 py-0.5 text-[11px] font-black tabular-nums ${
                            unlocked
                              ? 'bg-emerald-600 text-white'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          +{ach.rewardFeathers}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">{ach.description}</p>
                      {progressLabel && (
                        <div className="mt-1 text-[11px] font-bold text-sky-700 tabular-nums">
                          Progres: {progressLabel}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

