import {
  ACHIEVEMENTS_CATALOG,
  POWERUP_CATALOG,
  type AchievementId,
  type AchievementStats,
  type ChickenType,
  type GameSettings,
  type PowerUpId,
  type SaveData,
} from '../types';

const STORAGE_KEY = 'flying_chicken_save_v1';
const DB_NAME = 'flying_chicken_db';
const STORE_NAME = 'progress';
const RECORD_KEY = 'player_save';

const DEFAULT_SAVE: SaveData = {
  unlockedLevel: 1,
  completedLevels: [],
  starsByLevel: {},
  highScoresByLevel: {},
  totalScore: 0,
  unlockedChickens: ['rocky', 'speedy', 'bomber', 'heavy'],
  goldenFeathers: 45,
  powerUpInventory: {
    full_aim: 1,
    arena_quake: 1,
    extra_chicken: 1,
  },
  unlockedAchievements: [],
  achievementStats: {
    iceDestroyed: 0,
    weakSpotHits: 0,
    portalWins: 0,
    lavaMelted: 0,
    blocksFrozen: 0,
  },
  settings: {
    musicEnabled: true,
    sfxEnabled: true,
    trajectoryPreview: true,
    cameraFollow: true,
  },
};

function openIDB(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function normalizeSave(raw: Partial<SaveData> | null | undefined): SaveData {
  if (!raw) return structuredClone(DEFAULT_SAVE);
  const completedLevels = Array.isArray(raw.completedLevels) ? raw.completedLevels : [];
  let unlockedLevel = Math.max(1, Math.min(50, Number(raw.unlockedLevel) || 1));
  if (completedLevels.includes(20) && unlockedLevel < 21) {
    unlockedLevel = 21;
  }
  if (completedLevels.includes(30) && unlockedLevel < 31) {
    unlockedLevel = 31;
  }
  const unlockedChickensSet = new Set<ChickenType>(
    Array.isArray(raw.unlockedChickens)
      ? ['rocky', 'speedy', 'bomber', 'heavy', ...raw.unlockedChickens]
      : DEFAULT_SAVE.unlockedChickens
  );
  if (unlockedLevel >= 6) unlockedChickensSet.add('splitter');
  if (unlockedLevel >= 11) unlockedChickensSet.add('quake');
  if (unlockedLevel >= 13) unlockedChickensSet.add('king_rocky');
  if (unlockedLevel >= 21 || completedLevels.includes(20)) unlockedChickensSet.add('thunder');
  if (unlockedLevel >= 26 || completedLevels.includes(25)) unlockedChickensSet.add('phoenix');
  if (unlockedLevel >= 31 || completedLevels.includes(30)) unlockedChickensSet.add('aqua');
  if (unlockedLevel >= 41 || completedLevels.includes(40)) unlockedChickensSet.add('frost');
  const unlockedChickens = Array.from(unlockedChickensSet);

  const starsByLevel = raw.starsByLevel ?? {};
  const highScoresByLevel = raw.highScoresByLevel ?? {};
  const totalScore = Object.values(highScoresByLevel).reduce((sum, v) => sum + (Number(v) || 0), 0);
  const totalStars = Object.values(starsByLevel).reduce((sum, v) => sum + (Number(v) || 0), 0);

  const goldenFeathers =
    typeof raw.goldenFeathers === 'number' && !Number.isNaN(raw.goldenFeathers)
      ? Math.max(0, Math.floor(raw.goldenFeathers))
      : 45 + totalStars * 15;

  const powerUpInventory: Record<PowerUpId, number> = {
    full_aim: Math.max(0, Math.floor(raw.powerUpInventory?.full_aim ?? 1)),
    arena_quake: Math.max(0, Math.floor(raw.powerUpInventory?.arena_quake ?? 1)),
    extra_chicken: Math.max(0, Math.floor(raw.powerUpInventory?.extra_chicken ?? 1)),
  };

  const unlockedAchievements = Array.isArray(raw.unlockedAchievements)
    ? Array.from(new Set(raw.unlockedAchievements))
    : [];

  const achievementStats: AchievementStats = {
    iceDestroyed: Math.max(0, Number(raw.achievementStats?.iceDestroyed) || 0),
    weakSpotHits: Math.max(0, Number(raw.achievementStats?.weakSpotHits) || 0),
    portalWins: Math.max(0, Number(raw.achievementStats?.portalWins) || 0),
    lavaMelted: Math.max(0, Number(raw.achievementStats?.lavaMelted) || 0),
    blocksFrozen: Math.max(0, Number(raw.achievementStats?.blocksFrozen) || 0),
  };

  return {
    unlockedLevel,
    completedLevels,
    starsByLevel,
    highScoresByLevel,
    totalScore,
    unlockedChickens,
    goldenFeathers,
    powerUpInventory,
    unlockedAchievements,
    achievementStats,
    settings: {
      musicEnabled: raw.settings?.musicEnabled ?? true,
      sfxEnabled: raw.settings?.sfxEnabled ?? true,
      trajectoryPreview: raw.settings?.trajectoryPreview ?? true,
      cameraFollow: raw.settings?.cameraFollow ?? true,
    },
  };
}

class SaveManagerClass {
  private cache: SaveData = this.loadSync();

  public loadSync(): SaveData {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return normalizeSave(JSON.parse(raw));
      }
    } catch {
      // Ignore parse errors
    }
    return structuredClone(DEFAULT_SAVE);
  }

  public async init(): Promise<SaveData> {
    const db = await openIDB();
    if (db) {
      try {
        const idbData = await new Promise<SaveData | null>((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const req = store.get(RECORD_KEY);
          req.onsuccess = () => resolve(req.result ? normalizeSave(req.result) : null);
          req.onerror = () => resolve(null);
        });
        if (
          idbData &&
          (idbData.totalScore > this.cache.totalScore ||
            idbData.unlockedLevel > this.cache.unlockedLevel ||
            idbData.unlockedAchievements.length > this.cache.unlockedAchievements.length)
        ) {
          this.cache = idbData;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cache));
        } else {
          await this.writeIDB(db, this.cache);
        }
      } catch {
        // Fallback to localStorage cache
      } finally {
        db.close();
      }
    }
    return this.get();
  }

  private async writeIDB(db: IDBDatabase, data: SaveData): Promise<void> {
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(data, RECORD_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  public get(): SaveData {
    return this.cache;
  }

  public async save(next: SaveData): Promise<void> {
    this.cache = normalizeSave(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cache));
    } catch {
      // Ignore quota errors
    }
    const db = await openIDB();
    if (db) {
      await this.writeIDB(db, this.cache);
      db.close();
    }
  }

  public async recordLevelWin(
    levelId: number,
    score: number,
    stars: number
  ): Promise<{
    save: SaveData;
    isNewBest: boolean;
    newlyUnlockedChicken?: ChickenType;
    earnedFeathers: number;
  }> {
    const prev = this.cache;
    const prevBest = prev.highScoresByLevel[levelId] ?? 0;
    const prevStars = prev.starsByLevel[levelId] ?? 0;
    const isNewBest = score > prevBest;

    const bestStars = Math.max(prevStars, stars);
    const newStarsGained = Math.max(0, bestStars - prevStars);
    const earnedFeathers = newStarsGained * 15 + 5;

    const highScoresByLevel = {
      ...prev.highScoresByLevel,
      [levelId]: Math.max(prevBest, score),
    };
    const starsByLevel = {
      ...prev.starsByLevel,
      [levelId]: bestStars,
    };
    const completedLevels = Array.from(new Set([...prev.completedLevels, levelId])).sort((a, b) => a - b);
    const unlockedLevel = Math.min(50, Math.max(prev.unlockedLevel, levelId + 1));

    let newlyUnlockedChicken: ChickenType | undefined;
    const unlockedChickens = new Set<ChickenType>(prev.unlockedChickens);
    if (levelId >= 5 && !unlockedChickens.has('splitter')) {
      unlockedChickens.add('splitter');
      newlyUnlockedChicken = 'splitter';
    }
    if (levelId >= 10 && !unlockedChickens.has('quake')) {
      unlockedChickens.add('quake');
      newlyUnlockedChicken = 'quake';
    }
    if (levelId >= 12 && !unlockedChickens.has('king_rocky')) {
      unlockedChickens.add('king_rocky');
      newlyUnlockedChicken = 'king_rocky';
    }
    if (levelId >= 20 && !unlockedChickens.has('thunder')) {
      unlockedChickens.add('thunder');
      newlyUnlockedChicken = 'thunder';
    }
    if (levelId >= 25 && !unlockedChickens.has('phoenix')) {
      unlockedChickens.add('phoenix');
      newlyUnlockedChicken = 'phoenix';
    }
    if (levelId >= 30 && !unlockedChickens.has('aqua')) {
      unlockedChickens.add('aqua');
      newlyUnlockedChicken = 'aqua';
    }
    if (levelId >= 40 && !unlockedChickens.has('frost')) {
      unlockedChickens.add('frost');
      newlyUnlockedChicken = 'frost';
    }

    const totalScore = Object.values(highScoresByLevel).reduce((s, v) => s + v, 0);

    const updated: SaveData = {
      ...prev,
      unlockedLevel,
      completedLevels,
      starsByLevel,
      highScoresByLevel,
      totalScore,
      goldenFeathers: prev.goldenFeathers + earnedFeathers,
      unlockedChickens: Array.from(unlockedChickens),
    };

    await this.save(updated);
    return { save: this.cache, isNewBest, newlyUnlockedChicken, earnedFeathers };
  }

  public async buyPowerUp(id: PowerUpId): Promise<{ ok: boolean; save: SaveData }> {
    const info = POWERUP_CATALOG[id];
    const prev = this.cache;
    if (prev.goldenFeathers < info.cost) {
      return { ok: false, save: prev };
    }
    const updated: SaveData = {
      ...prev,
      goldenFeathers: prev.goldenFeathers - info.cost,
      powerUpInventory: {
        ...prev.powerUpInventory,
        [id]: (prev.powerUpInventory[id] ?? 0) + 1,
      },
    };
    await this.save(updated);
    return { ok: true, save: this.cache };
  }

  public async consumePowerUp(id: PowerUpId): Promise<boolean> {
    const prev = this.cache;
    const count = prev.powerUpInventory[id] ?? 0;
    if (count <= 0) return false;
    const updated: SaveData = {
      ...prev,
      powerUpInventory: {
        ...prev.powerUpInventory,
        [id]: count - 1,
      },
    };
    await this.save(updated);
    return true;
  }

  public async incrementAchievementStat(
    stat: keyof AchievementStats,
    delta = 1
  ): Promise<SaveData> {
    const prev = this.cache;
    const updated: SaveData = {
      ...prev,
      achievementStats: {
        ...prev.achievementStats,
        [stat]: (prev.achievementStats[stat] ?? 0) + delta,
      },
    };
    await this.save(updated);
    return this.cache;
  }

  public async unlockAchievements(
    candidateIds: AchievementId[]
  ): Promise<{ newlyUnlocked: AchievementId[]; rewardFeathers: number; save: SaveData }> {
    const prev = this.cache;
    const unlocked = new Set<AchievementId>(prev.unlockedAchievements);
    const newlyUnlocked: AchievementId[] = [];
    let rewardFeathers = 0;

    for (const id of candidateIds) {
      if (!unlocked.has(id)) {
        unlocked.add(id);
        newlyUnlocked.push(id);
        const info = ACHIEVEMENTS_CATALOG.find((a) => a.id === id);
        if (info) rewardFeathers += info.rewardFeathers;
      }
    }

    if (newlyUnlocked.length === 0) {
      return { newlyUnlocked: [], rewardFeathers: 0, save: prev };
    }

    const updated: SaveData = {
      ...prev,
      goldenFeathers: prev.goldenFeathers + rewardFeathers,
      unlockedAchievements: Array.from(unlocked),
    };
    await this.save(updated);
    return { newlyUnlocked, rewardFeathers, save: this.cache };
  }

  public async updateSettings(patch: Partial<GameSettings>): Promise<SaveData> {
    const updated: SaveData = {
      ...this.cache,
      settings: {
        ...this.cache.settings,
        ...patch,
      },
    };
    await this.save(updated);
    return this.cache;
  }

  public async resetProgress(): Promise<SaveData> {
    const fresh: SaveData = {
      ...structuredClone(DEFAULT_SAVE),
      settings: { ...this.cache.settings },
    };
    await this.save(fresh);
    return this.cache;
  }
}

export const saveManager = new SaveManagerClass();
