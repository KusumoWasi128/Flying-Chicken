export type ChickenType =
  | 'rocky'
  | 'speedy'
  | 'bomber'
  | 'heavy'
  | 'splitter'
  | 'quake'
  | 'king_rocky'
  | 'thunder'
  | 'phoenix';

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
  | 'emperor_overlord_pig';

export type MaterialType = 'wood' | 'glass' | 'stone' | 'metal' | 'tnt' | 'energy';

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
  | 'cosmic_citadel';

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
}
