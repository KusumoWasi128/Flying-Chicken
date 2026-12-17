export type ChickenType =
  | 'rocky'
  | 'speedy'
  | 'bomber'
  | 'heavy'
  | 'splitter'
  | 'quake'
  | 'king_rocky'
  | 'thunder'
  | 'phoenix'
  | 'aqua'
  | 'frost';

export type EnemyType =
  | 'pig_normal'
  | 'pig_helmet'
  | 'pig_guard'
  | 'pig_worker'
  | 'boar_normal'
  | 'boar_armored'
  | 'boar_giant'
  | 'boar_king'
  | 'ngefet_pig'
  | 'hybrid_ngefet_pig'
  | 'king_ngefet_pig'
  | 'mecha_ngefet_pig'
  | 'cyber_general_pig'
  | 'void_ngefet_pig'
  | 'emperor_overlord_pig'
  | 'kraken_boar'
  | 'molten_titan_pig'
  | 'glacier_emperor_boar'
  | 'omega_singularity_pig';

export type MaterialType = 'wood' | 'glass' | 'stone' | 'metal' | 'tnt' | 'energy' | 'ice';

export type ArenaElementType = 'bumper' | 'fan' | 'portal' | 'lava';

export interface ArenaElementDefinition {
  type: ArenaElementType;
  x: number; // Relative to fortress origin
  y: number; // Height above ground
  w?: number;
  h?: number;
  radius?: number;
  dirX?: number;
  dirY?: number;
  strength?: number;
  alternatePerTurn?: boolean;
  pairId?: string;
  color?: string;
}

export type BlockShape = 'rect' | 'triangle' | 'circle';

export type WorldTheme =
  | 'hills'
  | 'forest'
  | 'meadow'
  | 'pig_fortress'
  | 'boar_territory'
  | 'iron_fortress'
  | 'boss_arena'
  | 'pig_transform'
  | 'cyber_mecha'
  | 'cosmic_citadel'
  | 'abyssal_reef'
  | 'magma_foundry'
  | 'frost_peak'
  | 'omega_singularity';

export type MusicTheme = 'classic' | 'tense' | 'cyber' | 'cosmic' | 'abyssal' | 'volcanic';

export function getMusicThemeForWorld(theme: WorldTheme): MusicTheme {
  if (theme === 'cyber_mecha') return 'cyber';
  if (theme === 'cosmic_citadel' || theme === 'omega_singularity') return 'cosmic';
  if (theme === 'abyssal_reef' || theme === 'frost_peak') return 'abyssal';
  if (theme === 'magma_foundry') return 'volcanic';
  if (
    theme === 'boar_territory' ||
    theme === 'iron_fortress' ||
    theme === 'boss_arena' ||
    theme === 'pig_transform'
  ) {
    return 'tense';
  }
  return 'classic';
}

export type PowerUpId = 'full_aim' | 'arena_quake' | 'extra_chicken';

export interface PowerUpInfo {
  id: PowerUpId;
  name: string;
  shortName: string;
  description: string;
  cost: number;
  color: string;
}

export const POWERUP_CATALOG: Record<PowerUpId, PowerUpInfo> = {
  full_aim: {
    id: 'full_aim',
    name: 'Garis Bidik Penuh',
    shortName: 'Bidik Penuh',
    description: 'Menampilkan garis lintasan penuh hingga menembus benteng selama 1 level untuk bidikan super akurat.',
    cost: 25,
    color: '#0EA5E9',
  },
  arena_quake: {
    id: 'arena_quake',
    name: 'Gempa Arena',
    shortName: 'Gempa',
    description: 'Mengguncang seluruh arena secara dahsyat, merusak seluruh blok dan menggoyahkan babi di benteng!',
    cost: 40,
    color: '#F59E0B',
  },
  extra_chicken: {
    id: 'extra_chicken',
    name: 'Ayam Cadangan Ekstra',
    shortName: '+1 Ayam',
    description: 'Menambahkan 1 ayam tempur ekstra ke antrean ketapel saat level berjalan untuk membalikkan keadaan.',
    cost: 35,
    color: '#10B981',
  },
};

export type AchievementId =
  | 'first_win'
  | 'triple_tnt'
  | 'king_slayer_2'
  | 'weak_spot_hunter'
  | 'ice_breaker'
  | 'portal_trick'
  | 'star_collector_30'
  | 'emperor_down'
  | 'lava_burn'
  | 'frost_master'
  | 'omega_legend';

export interface AchievementInfo {
  id: AchievementId;
  title: string;
  description: string;
  rewardFeathers: number;
  badgeColor: string;
}

export const ACHIEVEMENTS_CATALOG: AchievementInfo[] = [
  {
    id: 'first_win',
    title: 'Penerbangan Pertama',
    description: 'Selesaikan 1 level pertama kali.',
    rewardFeathers: 20,
    badgeColor: '#10B981',
  },
  {
    id: 'triple_tnt',
    title: 'Ledakan Berantai',
    description: 'Hancurkan minimal 3 peti TNT dalam 1 lemparan.',
    rewardFeathers: 35,
    badgeColor: '#EF4444',
  },
  {
    id: 'king_slayer_2',
    title: 'Pembunuh Raja Kilat',
    description: 'Menangkan level Bos (15, 20, 25, 30, 35, 40, 45, atau 50) dalam maksimal 2 lemparan.',
    rewardFeathers: 60,
    badgeColor: '#F59E0B',
  },
  {
    id: 'weak_spot_hunter',
    title: 'Penembak Jitu Bos',
    description: 'Hantam Titik Lemah Bos sebanyak 3 kali.',
    rewardFeathers: 35,
    badgeColor: '#EAB308',
  },
  {
    id: 'ice_breaker',
    title: 'Pemecah Es',
    description: 'Hancurkan total 15 balok es licin.',
    rewardFeathers: 25,
    badgeColor: '#38BDF8',
  },
  {
    id: 'portal_trick',
    title: 'Pelintas Dimensi',
    description: 'Masuki Portal Teleport lalu kalahkan musuh di lemparan yang sama.',
    rewardFeathers: 35,
    badgeColor: '#A855F7',
  },
  {
    id: 'star_collector_30',
    title: 'Kolektor 30 Bintang',
    description: 'Kumpulkan total 30 bintang dari seluruh level.',
    rewardFeathers: 45,
    badgeColor: '#FBBF24',
  },
  {
    id: 'emperor_down',
    title: 'Penakluk Galaksi',
    description: 'Kalahkan Dark Emperor Overlord PIG di Level 30.',
    rewardFeathers: 100,
    badgeColor: '#EC4899',
  },
  {
    id: 'lava_burn',
    title: 'Jatuh ke Magma',
    description: 'Leburkan total 5 blok atau musuh ke Kolam Lava.',
    rewardFeathers: 40,
    badgeColor: '#F97316',
  },
  {
    id: 'frost_master',
    title: 'Pembeku Benteng',
    description: 'Bekukan total 10 balok keras menjadi es dengan Frost Chicken.',
    rewardFeathers: 45,
    badgeColor: '#67E8F9',
  },
  {
    id: 'omega_legend',
    title: 'Legenda Level 50',
    description: 'Kalahkan Omega Singularity PIG di Level 50.',
    rewardFeathers: 250,
    badgeColor: '#FACC15',
  },
];

export interface AchievementStats {
  iceDestroyed: number;
  weakSpotHits: number;
  portalWins: number;
  lavaMelted: number;
  blocksFrozen: number;
}

export interface BlockDefinition {
  x: number; // Relative to fortress origin (x = 920)
  y: number; // Height above ground (y = 0 is ground surface, positive goes UP)
  w: number;
  h: number;
  material: MaterialType;
  shape?: BlockShape;
  angle?: number; // degrees
}

export interface EnemyDefinition {
  x: number; // Relative to fortress origin (x = 920)
  y: number; // Height above ground (center of enemy above ground)
  type: EnemyType;
}

export interface LevelDefinition {
  id: number;
  chapter: string;
  name: string;
  subtitle: string;
  theme: WorldTheme;
  gravityScale?: number;
  tutorialHint?: string;
  chickens: ChickenType[];
  blocks: BlockDefinition[];
  enemies: EnemyDefinition[];
  elements?: ArenaElementDefinition[];
  starThresholds: [number, number, number]; // 1-star, 2-star, 3-star scores
}

export interface GameSettings {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  trajectoryPreview: boolean;
  cameraFollow: boolean;
}

export interface SaveData {
  unlockedLevel: number;
  completedLevels: number[];
  starsByLevel: Record<number, number>;
  highScoresByLevel: Record<number, number>;
  totalScore: number;
  unlockedChickens: ChickenType[];
  goldenFeathers: number;
  powerUpInventory: Record<PowerUpId, number>;
  unlockedAchievements: AchievementId[];
  achievementStats: AchievementStats;
  settings: GameSettings;
}

export type OfflineStatus =
  | 'downloading'
  | 'preparing'
  | 'ready'
  | 'update-available'
  | 'failed';

export interface ChickenInfo {
  id: ChickenType;
  name: string;
  role: string;
  description: string;
  abilityName: string;
  hasAbility: boolean;
  color: string;
  accentColor: string;
  unlockLevel: number; // 1 for starter 4, 5 for splitter, 10 for quake
}

export const CHICKEN_CATALOG: Record<ChickenType, ChickenInfo> = {
  rocky: {
    id: 'rocky',
    name: 'Rocky Chicken',
    role: 'Penyerang Standar',
    description: 'Ayam jantan merah pemberani. Seimbang dan efektif menghancurkan kayu.',
    abilityName: 'Benturan Klasik',
    hasAbility: false,
    color: '#EF4444',
    accentColor: '#FECDD3',
    unlockLevel: 1,
  },
  speedy: {
    id: 'speedy',
    name: 'Speedy Chicken',
    role: 'Penyerang Cepat',
    description: 'Ayam kuning gesit. Ketuk layar di udara untuk melesat secepat kilat!',
    abilityName: 'Turbo Dash',
    hasAbility: true,
    color: '#FACC15',
    accentColor: '#FEF08A',
    unlockLevel: 1,
  },
  bomber: {
    id: 'bomber',
    name: 'Bomber Chicken',
    role: 'Penghancur Area',
    description: 'Ayam hitam peledak. Ketuk layar di udara untuk meledakkan benteng musuh!',
    abilityName: 'Ledakan Area',
    hasAbility: true,
    color: '#1E293B',
    accentColor: '#F97316',
    unlockLevel: 1,
  },
  heavy: {
    id: 'heavy',
    name: 'Heavy Chicken',
    role: 'Penghancur Struktur Berat',
    description: 'Ayam putih raksasa bermassa berat. Kuat merobohkan batu dan logam!',
    abilityName: 'Bobot Raksasa',
    hasAbility: false,
    color: '#F8FAFC',
    accentColor: '#CBD5E1',
    unlockLevel: 1,
  },
  splitter: {
    id: 'splitter',
    name: 'Triple Chicken',
    role: 'Ayam Kembar Tiga',
    description: 'Ayam biru lincah. Ketuk layar di udara untuk membelah diri menjadi 3 ayam!',
    abilityName: 'Belah Tiga',
    hasAbility: true,
    color: '#38BDF8',
    accentColor: '#BAE6FD',
    unlockLevel: 5,
  },
  quake: {
    id: 'quake',
    name: 'Meteor Chicken',
    role: 'Penghancur Meteor',
    description: 'Ayam ungu bermassa seberat Heavy Chicken. Ketuk di udara untuk menghujam dengan ledakan 3x lebih besar dari Bomber!',
    abilityName: 'Ledakan Meteor 3x',
    hasAbility: true,
    color: '#A855F7',
    accentColor: '#E9D5FF',
    unlockLevel: 10,
  },
  king_rocky: {
    id: 'king_rocky',
    name: 'KING Rocky Chicken',
    role: 'Pahlawan Raja Legendaris',
    description: 'Raja berjubah dan bermahkota setara Heavy Chicken. Ketuk di udara untuk membelah menjadi 5 dengan daya ledak 10x Meteor Chicken!',
    abilityName: '5x Meteor Raja',
    hasAbility: true,
    color: '#DC2626',
    accentColor: '#FBBF24',
    unlockLevel: 13,
  },
  thunder: {
    id: 'thunder',
    name: 'Thunder Chicken',
    role: 'Penghancur Baja & Perisai',
    description: 'Ayam petir biru elektrik. Ketuk di udara untuk menyambar logam, perisai energi, dan musuh sekitar dengan Petir Berantai!',
    abilityName: 'Petir Berantai',
    hasAbility: true,
    color: '#06B6D4',
    accentColor: '#FDE047',
    unlockLevel: 21,
  },
  phoenix: {
    id: 'phoenix',
    name: 'Solar Phoenix Chicken',
    role: 'Penguasa Api Kosmik',
    description: 'Ayam api legendaris dari angkasa. Ketuk di udara untuk melesat sambil menjatuhkan hujan 4 bola api peledak!',
    abilityName: 'Hujan Bola Api',
    hasAbility: true,
    color: '#F97316',
    accentColor: '#FEF08A',
    unlockLevel: 26,
  },
  aqua: {
    id: 'aqua',
    name: 'Aqua Jet Chicken',
    role: 'Penembus Terumbu Dalam',
    description: 'Ayam penyelam samudra. Ketuk di udara untuk menembakkan semburan air bertekanan tinggi yang mendorong dan merusak benteng di jalur depan!',
    abilityName: 'Semburan Hydro',
    hasAbility: true,
    color: '#0EA5E9',
    accentColor: '#A5F3FC',
    unlockLevel: 31,
  },
  frost: {
    id: 'frost',
    name: 'Frost Chicken',
    role: 'Pembeku Struktur Baja',
    description: 'Ayam kristal es dari puncak salju. Ketuk di udara untuk membekukan batu, logam, dan energi di sekitarnya menjadi balok es rapuh!',
    abilityName: 'Beku Kristal',
    hasAbility: true,
    color: '#BAE6FD',
    accentColor: '#FFFFFF',
    unlockLevel: 41,
  },
};

export interface HudSnapshot {
  levelId: number;
  levelName: string;
  chapter: string;
  score: number;
  highScore: number;
  remainingChickens: ChickenType[];
  activeChicken: ChickenType | null;
  abilityAvailable: boolean;
  abilityUsed: boolean;
  enemiesRemaining: number;
  enemiesTotal: number;
  bossHp: number | null;
  bossMaxHp: number | null;
  bossName?: string | null;
  bossShieldHp?: number | null;
  bossShieldMaxHp?: number | null;
  bossMechanicHint?: string | null;
  canSwapChicken?: boolean;
  goldenFeathers: number;
  powerUpInventory: Record<PowerUpId, number>;
  activePowerUps: PowerUpId[];
  canUsePowerUps: boolean;
  cameraZoom: number;
  kingRockyPowerScale?: number;
  tutorialHint?: string;
  cameraMode: 'auto' | 'overview';
}

export interface LevelResult {
  levelId: number;
  won: boolean;
  score: number;
  stars: number;
  enemiesDefeated: number;
  enemiesTotal: number;
  blocksDestroyed: number;
  chickensLeft: number;
  unusedChickenBonus: number;
  isNewBest: boolean;
  newlyUnlockedChicken?: ChickenType;
  earnedFeathers: number;
  newlyUnlockedAchievements: AchievementId[];
}
