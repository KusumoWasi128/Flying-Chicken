import type { LevelDefinition } from '../types';

// Coordinate convention for blocks & enemies:
// x = offset from FORTRESS_ORIGIN_X (1120)
// y = center elevation above ground surface (y = 0 is ground line; bottom edge = y - h/2)
export const LEVELS: LevelDefinition[] = [
  // LEVEL 1: Chicken Training I
  {
    id: 1,
    chapter: 'Pelatihan Ayam',
    name: 'Langkah Pertama',
    subtitle: 'Tarik ketapel dan jatuhkan menara kayu pertama!',
    theme: 'hills',
    tutorialHint: 'Tarik ayam di ketapel ke belakang, arahkan garis titik-titik ke menara, lalu lepaskan!',
    chickens: ['rocky', 'rocky', 'rocky'],
    blocks: [
      { x: -55, y: 45, w: 22, h: 90, material: 'wood' },
      { x: 55, y: 45, w: 22, h: 90, material: 'wood' },
      { x: 0, y: 101, w: 148, h: 22, material: 'wood' },
      { x: 0, y: 132, w: 40, h: 40, material: 'wood' },
    ],
    enemies: [{ x: 0, y: 26, type: 'pig_normal' }],
    starThresholds: [12000, 22000, 30000],
  },

  // LEVEL 2: Chicken Training II
  {
    id: 2,
    chapter: 'Pelatihan Ayam',
    name: 'Menara Kembar',
    subtitle: 'Dua babi bersembunyi di balik menara kayu bertingkat.',
    theme: 'meadow',
    tutorialHint: 'Bidik tiang penyangga bawah agar seluruh menara runtuh menimpa musuh.',
    chickens: ['rocky', 'rocky', 'rocky', 'rocky'],
    blocks: [
      { x: -80, y: 45, w: 22, h: 90, material: 'wood' },
      { x: 0, y: 45, w: 22, h: 90, material: 'wood' },
      { x: 80, y: 45, w: 22, h: 90, material: 'wood' },
      { x: -40, y: 101, w: 108, h: 22, material: 'wood' },
      { x: 40, y: 101, w: 108, h: 22, material: 'wood' },
      { x: -35, y: 157, w: 22, h: 90, material: 'wood' },
      { x: 35, y: 157, w: 22, h: 90, material: 'wood' },
      { x: 0, y: 213, w: 112, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -40, y: 26, type: 'pig_normal' },
      { x: 40, y: 26, type: 'pig_normal' },
    ],
    starThresholds: [18000, 28000, 38000],
  },

  // LEVEL 3: Chicken Training III
  {
    id: 3,
    chapter: 'Pelatihan Ayam',
    name: 'Rumah Kaca',
    subtitle: 'Kenali Speedy Chicken! Ketuk layar saat terbang untuk melesat!',
    theme: 'forest',
    tutorialHint: 'Speedy Chicken (kuning): Ketuk layar saat berada di udara untuk Turbo Dash!',
    chickens: ['speedy', 'speedy', 'rocky', 'rocky'],
    blocks: [
      { x: -90, y: 45, w: 22, h: 90, material: 'glass' },
      { x: -10, y: 45, w: 22, h: 90, material: 'wood' },
      { x: 70, y: 45, w: 22, h: 90, material: 'glass' },
      { x: -50, y: 101, w: 108, h: 22, material: 'glass' },
      { x: 30, y: 101, w: 108, h: 22, material: 'wood' },
      { x: -40, y: 147, w: 20, h: 70, material: 'glass' },
      { x: 25, y: 147, w: 20, h: 70, material: 'glass' },
      { x: -8, y: 193, w: 105, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -50, y: 26, type: 'pig_normal' },
      { x: 30, y: 26, type: 'pig_normal' },
      { x: -8, y: 138, type: 'pig_normal' },
    ],
    starThresholds: [20000, 32000, 42000],
  },

  // LEVEL 4: Pig Fortress I
  {
    id: 4,
    chapter: 'Benteng Babi',
    name: 'Topi Baja',
    subtitle: 'Babi Berhelm muncul! Gunakan ledakan Bomber Chicken.',
    theme: 'pig_fortress',
    tutorialHint: 'Bomber Chicken (hitam): Ketuk layar saat di udara untuk meledakkan area sekitar!',
    chickens: ['bomber', 'rocky', 'speedy', 'rocky'],
    blocks: [
      { x: -100, y: 50, w: 24, h: 100, material: 'wood' },
      { x: -10, y: 50, w: 24, h: 100, material: 'wood' },
      { x: 80, y: 50, w: 24, h: 100, material: 'wood' },
      { x: -55, y: 111, w: 118, h: 22, material: 'wood' },
      { x: 35, y: 111, w: 118, h: 22, material: 'wood' },
      { x: -50, y: 162, w: 22, h: 80, material: 'glass' },
      { x: 30, y: 162, w: 22, h: 80, material: 'glass' },
      { x: -10, y: 213, w: 112, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -55, y: 26, type: 'pig_normal' },
      { x: 35, y: 26, type: 'pig_helmet' },
      { x: -10, y: 148, type: 'pig_normal' },
    ],
    starThresholds: [22000, 34000, 45000],
  },

  // LEVEL 5: Pig Fortress II (Unlocks Triple Chicken!)
  {
    id: 5,
    chapter: 'Benteng Babi',
    name: 'Gerbang Batu',
    subtitle: 'Tembok batu kokoh menjaga Babi Penjaga. Selesaikan untuk membuka ayam baru!',
    theme: 'pig_fortress',
    chickens: ['heavy', 'bomber', 'speedy', 'rocky'],
    blocks: [
      { x: -110, y: 55, w: 26, h: 110, material: 'stone' },
      { x: -15, y: 55, w: 26, h: 110, material: 'stone' },
      { x: 95, y: 55, w: 24, h: 110, material: 'wood' },
      { x: -62, y: 122, w: 130, h: 24, material: 'stone' },
      { x: 40, y: 122, w: 136, h: 24, material: 'wood' },
      { x: -85, y: 174, w: 22, h: 80, material: 'wood' },
      { x: -35, y: 174, w: 22, h: 80, material: 'wood' },
      { x: -60, y: 225, w: 96, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -62, y: 26, type: 'pig_guard' },
      { x: 40, y: 26, type: 'pig_helmet' },
      { x: -60, y: 160, type: 'pig_normal' },
    ],
    starThresholds: [24000, 36000, 46000],
  },

  // LEVEL 6: Pig Fortress III
  {
    id: 6,
    chapter: 'Benteng Babi',
    name: 'Markas Pekerja',
    subtitle: 'Para Babi Pekerja berlindung di dalam ruangan bertingkat.',
    theme: 'forest',
    chickens: ['splitter', 'bomber', 'speedy', 'heavy'],
    blocks: [
      { x: -130, y: 45, w: 24, h: 90, material: 'wood' },
      { x: -35, y: 45, w: 24, h: 90, material: 'stone' },
      { x: 60, y: 45, w: 24, h: 90, material: 'stone' },
      { x: 155, y: 45, w: 24, h: 90, material: 'wood' },
      { x: -82, y: 101, w: 124, h: 22, material: 'wood' },
      { x: 12, y: 101, w: 120, h: 22, material: 'stone' },
      { x: 108, y: 101, w: 124, h: 22, material: 'wood' },
      { x: -60, y: 152, w: 22, h: 80, material: 'ice' },
      { x: 35, y: 152, w: 22, h: 80, material: 'ice' },
      { x: 95, y: 152, w: 22, h: 80, material: 'wood' },
      { x: -12, y: 203, w: 126, h: 22, material: 'ice' },
      { x: 75, y: 203, w: 80, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -82, y: 26, type: 'pig_worker' },
      { x: 12, y: 26, type: 'pig_worker' },
      { x: 108, y: 26, type: 'pig_helmet' },
      { x: -12, y: 138, type: 'pig_normal' },
    ],
    starThresholds: [26000, 38000, 50000],
  },

  // LEVEL 7: Wild Boar Territory I
  {
    id: 7,
    chapter: 'Wilayah Babi Hutan',
    name: 'Taring Rimba',
    subtitle: 'Babi Hutan pertama! Ketahanannya jauh lebih kuat dari Babi biasa.',
    theme: 'boar_territory',
    tutorialHint: 'Heavy Chicken (putih besar) memiliki massa raksasa untuk menembus pertahanan Babi Hutan.',
    chickens: ['heavy', 'bomber', 'speedy', 'rocky'],
    blocks: [
      { x: -120, y: 50, w: 26, h: 100, material: 'stone' },
      { x: -20, y: 50, w: 26, h: 100, material: 'wood' },
      { x: 80, y: 50, w: 26, h: 100, material: 'stone' },
      { x: -70, y: 112, w: 128, h: 24, material: 'wood' },
      { x: 30, y: 112, w: 128, h: 24, material: 'stone' },
      { x: -15, y: 164, w: 22, h: 80, material: 'wood' },
      { x: 65, y: 164, w: 22, h: 80, material: 'wood' },
      { x: 25, y: 215, w: 118, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -70, y: 26, type: 'pig_guard' },
      { x: 30, y: 32, type: 'boar_normal' },
      { x: 25, y: 150, type: 'pig_normal' },
    ],
    starThresholds: [26000, 39000, 52000],
  },

  // LEVEL 8: Wild Boar Territory II
  {
    id: 8,
    chapter: 'Wilayah Babi Hutan',
    name: 'Kubu Ganda',
    subtitle: 'Pasukan Babi dan Babi Hutan menjaga dua menara terpisah.',
    theme: 'boar_territory',
    chickens: ['splitter', 'heavy', 'bomber', 'speedy'],
    blocks: [
      // Left tower
      { x: -150, y: 45, w: 24, h: 90, material: 'wood' },
      { x: -60, y: 45, w: 24, h: 90, material: 'wood' },
      { x: -105, y: 101, w: 120, h: 22, material: 'wood' },
      { x: -135, y: 152, w: 20, h: 80, material: 'ice' },
      { x: -75, y: 152, w: 20, h: 80, material: 'ice' },
      { x: -105, y: 203, w: 100, h: 22, material: 'wood' },
      // Right stone bunker
      { x: 45, y: 55, w: 28, h: 110, material: 'stone' },
      { x: 145, y: 55, w: 28, h: 110, material: 'stone' },
      { x: 95, y: 122, w: 136, h: 24, material: 'stone' },
      { x: 95, y: 158, w: 48, h: 48, material: 'wood' },
    ],
    elements: [
      { type: 'fan', x: -355, y: 175, w: 190, h: 240, dirX: 0.45, dirY: -1, strength: 22 },
    ],
    enemies: [
      { x: -105, y: 26, type: 'pig_helmet' },
      { x: -105, y: 138, type: 'pig_normal' },
      { x: 95, y: 32, type: 'boar_normal' },
    ],
    starThresholds: [28000, 40000, 54000],
  },

  // LEVEL 9: Wild Boar Territory III
  {
    id: 9,
    chapter: 'Wilayah Babi Hutan',
    name: 'Piramida Rimba',
    subtitle: 'Struktur campuran besar! Gabungkan kecepatan dan ledakan.',
    theme: 'meadow',
    chickens: ['speedy', 'bomber', 'splitter', 'heavy', 'rocky'],
    blocks: [
      { x: -155, y: 45, w: 24, h: 90, material: 'stone' },
      { x: -55, y: 45, w: 24, h: 90, material: 'wood' },
      { x: 45, y: 45, w: 24, h: 90, material: 'wood' },
      { x: 145, y: 45, w: 24, h: 90, material: 'stone' },
      { x: -105, y: 101, w: 126, h: 22, material: 'wood' },
      { x: -5, y: 101, w: 126, h: 22, material: 'stone' },
      { x: 95, y: 101, w: 126, h: 22, material: 'wood' },
      { x: -85, y: 152, w: 22, h: 80, material: 'glass' },
      { x: -5, y: 152, w: 22, h: 80, material: 'wood' },
      { x: 75, y: 152, w: 22, h: 80, material: 'glass' },
      { x: -45, y: 203, w: 112, h: 22, material: 'wood' },
      { x: 35, y: 203, w: 112, h: 22, material: 'wood' },
      { x: -30, y: 244, w: 20, h: 60, material: 'glass' },
      { x: 25, y: 244, w: 20, h: 60, material: 'glass' },
      { x: -2, y: 285, w: 92, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -105, y: 26, type: 'pig_worker' },
      { x: -5, y: 32, type: 'boar_normal' },
      { x: 95, y: 26, type: 'pig_helmet' },
      { x: -45, y: 138, type: 'pig_normal' },
      { x: 35, y: 138, type: 'pig_normal' },
    ],
    starThresholds: [32000, 46000, 62000],
  },

  // LEVEL 10: The Iron Fortress I (Unlocks Meteor Chicken!)
  {
    id: 10,
    chapter: 'Benteng Logam',
    name: 'Dinding Baja',
    subtitle: 'Logam sangat keras! Cari celah kaca atau gunakan daya ledak. Selesaikan untuk membuka ayam kosmik!',
    theme: 'iron_fortress',
    chickens: ['bomber', 'heavy', 'splitter', 'speedy', 'bomber'],
    blocks: [
      { x: -125, y: 55, w: 26, h: 110, material: 'metal' },
      { x: -25, y: 55, w: 24, h: 110, material: 'stone' },
      { x: 75, y: 55, w: 24, h: 110, material: 'stone' },
      { x: 165, y: 55, w: 26, h: 110, material: 'metal' },
      { x: -75, y: 122, w: 132, h: 24, material: 'metal' },
      { x: 25, y: 122, w: 124, h: 24, material: 'wood' },
      { x: 120, y: 122, w: 122, h: 24, material: 'metal' },
      { x: -40, y: 174, w: 22, h: 80, material: 'glass' },
      { x: 60, y: 174, w: 22, h: 80, material: 'glass' },
      { x: 10, y: 225, w: 134, h: 22, material: 'stone' },
    ],
    elements: [
      { type: 'bumper', x: -345, y: 38, radius: 38 },
    ],
    enemies: [
      { x: -75, y: 26, type: 'pig_guard' },
      { x: 25, y: 32, type: 'boar_normal' },
      { x: 120, y: 26, type: 'pig_helmet' },
      { x: 10, y: 160, type: 'pig_worker' },
    ],
    starThresholds: [32000, 46000, 60000],
  },

  // LEVEL 11: The Iron Fortress II
  {
    id: 11,
    chapter: 'Benteng Logam',
    name: 'Babi Hutan Baja',
    subtitle: 'Babi Hutan Lapis Baja melindungi benteng logam!',
    theme: 'iron_fortress',
    tutorialHint: 'Meteor Chicken (ungu): Ketuk di udara tepat di atas target untuk hantaman vertikal!',
    chickens: ['quake', 'bomber', 'heavy', 'speedy', 'quake'],
    blocks: [
      { x: -135, y: 55, w: 26, h: 110, material: 'metal' },
      { x: -30, y: 55, w: 26, h: 110, material: 'metal' },
      { x: 75, y: 55, w: 26, h: 110, material: 'stone' },
      { x: 175, y: 55, w: 26, h: 110, material: 'metal' },
      { x: -82, y: 122, w: 134, h: 24, material: 'stone' },
      { x: 22, y: 122, w: 134, h: 24, material: 'wood' },
      { x: 125, y: 122, w: 130, h: 24, material: 'stone' },
      { x: -95, y: 174, w: 20, h: 80, material: 'glass' },
      { x: -15, y: 174, w: 22, h: 80, material: 'wood' },
      { x: 65, y: 174, w: 22, h: 80, material: 'wood' },
      { x: -55, y: 225, w: 110, h: 22, material: 'wood' },
      { x: 25, y: 225, w: 110, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -82, y: 32, type: 'boar_armored' },
      { x: 22, y: 26, type: 'pig_guard' },
      { x: 125, y: 32, type: 'boar_normal' },
      { x: -55, y: 160, type: 'pig_helmet' },
    ],
    starThresholds: [34000, 48000, 64000],
  },

  // LEVEL 12: The Iron Fortress III
  {
    id: 12,
    chapter: 'Benteng Logam',
    name: 'Citadel Besi',
    subtitle: 'Benteng besar dengan beberapa regu musuh dan pilar berantai.',
    theme: 'iron_fortress',
    chickens: ['bomber', 'quake', 'heavy', 'splitter', 'speedy'],
    blocks: [
      { x: -170, y: 50, w: 24, h: 100, material: 'stone' },
      { x: -75, y: 50, w: 24, h: 100, material: 'wood' },
      { x: 20, y: 50, w: 26, h: 100, material: 'metal' },
      { x: 115, y: 50, w: 24, h: 100, material: 'wood' },
      { x: 210, y: 50, w: 24, h: 100, material: 'stone' },
      { x: -122, y: 111, w: 124, h: 22, material: 'wood' },
      { x: -27, y: 111, w: 124, h: 22, material: 'stone' },
      { x: 67, y: 111, w: 124, h: 22, material: 'stone' },
      { x: 162, y: 111, w: 124, h: 22, material: 'wood' },
      { x: -100, y: 162, w: 22, h: 80, material: 'glass' },
      { x: -10, y: 162, w: 22, h: 80, material: 'wood' },
      { x: 80, y: 162, w: 22, h: 80, material: 'wood' },
      { x: 165, y: 162, w: 22, h: 80, material: 'glass' },
      { x: -55, y: 213, w: 118, h: 22, material: 'metal' },
      { x: 122, y: 213, w: 118, h: 22, material: 'metal' },
    ],
    elements: [
      { type: 'fan', x: -380, y: 200, w: 200, h: 250, dirX: 0.55, dirY: -0.9, strength: 24 },
    ],
    enemies: [
      { x: -122, y: 26, type: 'pig_worker' },
      { x: -27, y: 32, type: 'boar_armored' },
      { x: 67, y: 26, type: 'pig_guard' },
      { x: 162, y: 32, type: 'boar_normal' },
      { x: -55, y: 148, type: 'pig_normal' },
      { x: 122, y: 148, type: 'pig_helmet' },
    ],
    starThresholds: [38000, 54000, 72000],
  },

  // LEVEL 13: The Wild Kingdom I
  {
    id: 13,
    chapter: 'Kerajaan Liar',
    name: 'Menara Labirin',
    subtitle: 'Teka-teki bertingkat! Atur sudut ketapel untuk menembus celah tersembunyi.',
    theme: 'boar_territory',
    tutorialHint: 'KING Rocky Chicken hadir! Ketuk di udara untuk membelah jadi 5 dengan ledakan 10x Meteor!',
    chickens: ['king_rocky', 'splitter', 'quake', 'speedy', 'bomber'],
    blocks: [
      { x: -165, y: 60, w: 28, h: 120, material: 'metal' },
      { x: -165, y: 160, w: 28, h: 80, material: 'stone' },
      { x: -70, y: 50, w: 24, h: 100, material: 'stone' },
      { x: 30, y: 50, w: 24, h: 100, material: 'wood' },
      { x: 135, y: 50, w: 26, h: 100, material: 'stone' },
      { x: -20, y: 111, w: 128, h: 22, material: 'stone' },
      { x: 82, y: 111, w: 132, h: 22, material: 'wood' },
      { x: -45, y: 162, w: 22, h: 80, material: 'glass' },
      { x: 45, y: 162, w: 22, h: 80, material: 'wood' },
      { x: 120, y: 162, w: 22, h: 80, material: 'glass' },
      { x: 0, y: 213, w: 118, h: 22, material: 'wood' },
      { x: 82, y: 213, w: 102, h: 22, material: 'stone' },
      { x: 40, y: 254, w: 46, h: 60, material: 'wood' },
    ],
    elements: [
      { type: 'bumper', x: -340, y: 38, radius: 38 },
    ],
    enemies: [
      { x: -115, y: 26, type: 'pig_guard' },
      { x: -20, y: 32, type: 'boar_armored' },
      { x: 82, y: 40, type: 'boar_giant' },
      { x: 0, y: 148, type: 'pig_helmet' },
      { x: 82, y: 148, type: 'pig_worker' },
    ],
    starThresholds: [40000, 56000, 74000],
  },

  // LEVEL 14: The Wild Kingdom II
  {
    id: 14,
    chapter: 'Kerajaan Liar',
    name: 'Garda Kerajaan',
    subtitle: 'Babi Hutan Raksasa menjaga gerbang terakhir sebelum sang Raja.',
    theme: 'pig_fortress',
    chickens: ['king_rocky', 'heavy', 'quake', 'splitter', 'speedy', 'bomber'],
    blocks: [
      { x: -180, y: 55, w: 26, h: 110, material: 'stone' },
      { x: -80, y: 55, w: 26, h: 110, material: 'metal' },
      { x: 20, y: 55, w: 26, h: 110, material: 'metal' },
      { x: 125, y: 55, w: 26, h: 110, material: 'stone' },
      { x: 220, y: 55, w: 26, h: 110, material: 'stone' },
      { x: -130, y: 122, w: 132, h: 24, material: 'stone' },
      { x: -30, y: 122, w: 130, h: 24, material: 'metal' },
      { x: 72, y: 122, w: 132, h: 24, material: 'stone' },
      { x: 172, y: 122, w: 128, h: 24, material: 'wood' },
      { x: -110, y: 174, w: 22, h: 80, material: 'wood' },
      { x: -25, y: 174, w: 22, h: 80, material: 'glass' },
      { x: 60, y: 174, w: 22, h: 80, material: 'wood' },
      { x: 145, y: 174, w: 22, h: 80, material: 'glass' },
      { x: -67, y: 225, w: 115, h: 22, material: 'wood' },
      { x: 102, y: 225, w: 115, h: 22, material: 'stone' },
    ],
    enemies: [
      { x: -130, y: 32, type: 'boar_armored' },
      { x: -30, y: 40, type: 'boar_giant' },
      { x: 72, y: 32, type: 'boar_armored' },
      { x: 172, y: 26, type: 'pig_guard' },
      { x: -67, y: 160, type: 'pig_helmet' },
      { x: 102, y: 160, type: 'pig_worker' },
    ],
    starThresholds: [44000, 62000, 82000],
  },

  // LEVEL 15: Final Boss - King Wild Boar
  {
    id: 15,
    chapter: 'Pertarungan Terakhir',
    name: 'Raja Babi Hutan',
    subtitle: 'Runtuhkan singgasana Raja Babi Hutan untuk membebaskan lembah!',
    theme: 'boss_arena',
    tutorialHint: 'Gunakan KING Rocky Chicken, Meteor Chicken, dan Bomber untuk meruntuhkan singgasana Raja Babi Hutan!',
    chickens: ['king_rocky', 'quake', 'bomber', 'heavy', 'splitter', 'speedy'],
    blocks: [
      // Front protective gate
      { x: -200, y: 55, w: 26, h: 110, material: 'stone' },
      { x: -120, y: 55, w: 24, h: 110, material: 'wood' },
      { x: -160, y: 122, w: 110, h: 24, material: 'stone' },
      { x: -160, y: 162, w: 42, h: 56, material: 'glass' },
      // Throne room pillars
      { x: -45, y: 70, w: 28, h: 140, material: 'metal' },
      { x: 135, y: 70, w: 28, h: 140, material: 'metal' },
      { x: 45, y: 153, w: 215, h: 26, material: 'metal' },
      // Upper crown roof above boss (drops heavy stone/metal onto boss when pillars break!)
      { x: -20, y: 206, w: 24, h: 80, material: 'wood' },
      { x: 110, y: 206, w: 24, h: 80, material: 'wood' },
      { x: 45, y: 257, w: 170, h: 22, material: 'stone' },
      { x: 45, y: 288, w: 50, h: 40, material: 'stone' },
      // Rear guard tower
      { x: 225, y: 55, w: 26, h: 110, material: 'stone' },
      { x: 225, y: 130, w: 50, h: 40, material: 'wood' },
    ],
    enemies: [
      { x: -160, y: 26, type: 'pig_guard' },
      { x: 45, y: 52, type: 'boar_king' },
      { x: 45, y: 192, type: 'boar_armored' },
      { x: 180, y: 32, type: 'boar_normal' },
    ],
    starThresholds: [50000, 72000, 95000],
  },

  // LEVEL 16: The Next Transform of PIG I - Ngefet PIG
  {
    id: 16,
    chapter: 'The Next Transform of PIG',
    name: 'Kutukan Ngefet',
    subtitle: 'Manusia terkutuk berubah menjadi Ngefet PIG berukuran dan berkekuatan 2x Raja Babi!',
    theme: 'pig_transform',
    tutorialHint: 'Ngefet PIG (2x Raja Babi) muncul! Manfaatkan KING Rocky Chicken untuk menghancurkan kuilnya!',
    chickens: ['king_rocky', 'quake', 'heavy', 'bomber', 'speedy'],
    blocks: [
      // Front vanguard gate
      { x: -210, y: 55, w: 24, h: 110, material: 'metal' },
      { x: -125, y: 55, w: 24, h: 110, material: 'stone' },
      { x: -167, y: 122, w: 115, h: 24, material: 'stone' },
      { x: -167, y: 154, w: 42, h: 40, material: 'glass' },
      // Main Ngefet Shrine
      { x: -45, y: 85, w: 26, h: 170, material: 'stone' },
      { x: 165, y: 85, w: 26, h: 170, material: 'stone' },
      { x: 60, y: 183, w: 240, h: 26, material: 'metal' },
      // Upper altar
      { x: 0, y: 236, w: 22, h: 80, material: 'wood' },
      { x: 120, y: 236, w: 22, h: 80, material: 'wood' },
      { x: 60, y: 287, w: 150, h: 22, material: 'stone' },
    ],
    enemies: [
      { x: -167, y: 26, type: 'pig_guard' },
      { x: 60, y: 74, type: 'ngefet_pig' },
      { x: 60, y: 229, type: 'boar_armored' },
      { x: 235, y: 32, type: 'boar_normal' },
    ],
    starThresholds: [62000, 88000, 115000],
  },

  // LEVEL 17: The Next Transform of PIG II - Twin Ngefet PIG
  {
    id: 17,
    chapter: 'The Next Transform of PIG',
    name: 'Malam Siluman Babi',
    subtitle: 'Dua Ngefet PIG berjaga di balik gerbang kristal ungu bertingkat.',
    theme: 'pig_transform',
    chickens: ['king_rocky', 'quake', 'bomber', 'splitter', 'heavy', 'speedy'],
    blocks: [
      // Left Ngefet chamber
      { x: -215, y: 85, w: 26, h: 170, material: 'metal' },
      { x: -15, y: 85, w: 26, h: 170, material: 'stone' },
      { x: -115, y: 183, w: 230, h: 26, material: 'stone' },
      // Right Ngefet chamber
      { x: 15, y: 85, w: 26, h: 170, material: 'stone' },
      { x: 215, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 115, y: 183, w: 230, h: 26, material: 'metal' },
      // Center bridge tower
      { x: -45, y: 236, w: 22, h: 80, material: 'glass' },
      { x: 45, y: 236, w: 22, h: 80, material: 'glass' },
      { x: 0, y: 287, w: 120, h: 22, material: 'wood' },
    ],
    enemies: [
      { x: -115, y: 74, type: 'ngefet_pig' },
      { x: 115, y: 74, type: 'ngefet_pig' },
      { x: 0, y: 223, type: 'pig_helmet' },
      { x: 115, y: 229, type: 'boar_armored' },
    ],
    starThresholds: [78000, 110000, 145000],
  },

  // LEVEL 18: The Next Transform of PIG III - Ritual Fort
  {
    id: 18,
    chapter: 'The Next Transform of PIG',
    name: 'Ritual Babi Hutan',
    subtitle: 'Benteng ritual berlapis baja tempat kekuatan Ngefet memuncak.',
    theme: 'pig_transform',
    chickens: ['king_rocky', 'king_rocky', 'quake', 'bomber', 'heavy', 'speedy'],
    blocks: [
      // Outer steel shield
      { x: -240, y: 55, w: 24, h: 110, material: 'metal' },
      { x: -240, y: 140, w: 24, h: 60, material: 'glass' },
      // Chamber 1
      { x: -195, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 5, y: 85, w: 26, h: 170, material: 'metal' },
      { x: -95, y: 183, w: 230, h: 26, material: 'metal' },
      // Chamber 2
      { x: 35, y: 85, w: 26, h: 170, material: 'stone' },
      { x: 235, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 135, y: 183, w: 230, h: 26, material: 'stone' },
      // Upper altar on Chamber 1
      { x: -160, y: 236, w: 22, h: 80, material: 'wood' },
      { x: -30, y: 236, w: 22, h: 80, material: 'wood' },
      { x: -95, y: 287, w: 158, h: 22, material: 'stone' },
      // Upper guard blocks on Chamber 2
      { x: 80, y: 226, w: 24, h: 60, material: 'wood' },
      { x: 190, y: 226, w: 24, h: 60, material: 'wood' },
    ],
    elements: [
      { type: 'bumper', x: -365, y: 38, radius: 38 },
    ],
    enemies: [
      { x: -95, y: 74, type: 'ngefet_pig' },
      { x: 135, y: 74, type: 'ngefet_pig' },
      { x: -95, y: 237, type: 'boar_giant' },
      { x: 135, y: 229, type: 'boar_armored' },
    ],
    starThresholds: [92000, 130000, 170000],
  },

  // LEVEL 19: The Next Transform of PIG IV - Hybrid Ngefet PIG
  {
    id: 19,
    chapter: 'The Next Transform of PIG',
    name: 'Kebangkitan Hybrid Ngefet',
    subtitle: 'Babi berkaki manusia berkekuatan 5x Ngefet PIG! KING Rocky Chicken kini 2x lebih kuat!',
    theme: 'pig_transform',
    tutorialHint: 'Hybrid Ngefet PIG (5x Ngefet PIG) muncul! Kekuatan KING Rocky Chicken meningkat 2X di level ini!',
    chickens: ['king_rocky', 'king_rocky', 'quake', 'bomber', 'heavy', 'speedy'],
    blocks: [
      // Front barricade
      { x: -205, y: 50, w: 24, h: 100, material: 'stone' },
      { x: -135, y: 50, w: 22, h: 100, material: 'wood' },
      { x: -170, y: 112, w: 102, h: 22, material: 'stone' },
      // Hybrid Citadel
      { x: -95, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 125, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 15, y: 193, w: 256, h: 26, material: 'metal' },
      // Upper cupola
      { x: -35, y: 246, w: 22, h: 80, material: 'stone' },
      { x: 65, y: 246, w: 22, h: 80, material: 'stone' },
      { x: 15, y: 297, w: 132, h: 22, material: 'metal' },
      // Rear flank wall
      { x: 300, y: 60, w: 24, h: 120, material: 'stone' },
    ],
    enemies: [
      { x: -170, y: 33, type: 'boar_armored' },
      { x: 15, y: 66, type: 'hybrid_ngefet_pig' },
      { x: 15, y: 233, type: 'pig_guard' },
      { x: 218, y: 74, type: 'ngefet_pig' },
    ],
    starThresholds: [115000, 160000, 210000],
  },

  // LEVEL 20: Final Level - King Ngefet PIG
  {
    id: 20,
    chapter: 'The Next Transform of PIG',
    name: 'Final Boss: King Ngefet PIG',
    subtitle: 'Bentuk sempurna berbadan kekar berkepala babi bermahkota (10x Hybrid Ngefet)!',
    theme: 'pig_transform',
    tutorialHint: 'FINAL LEVEL! KING Rocky Chicken berevolusi dengan kekuatan 10X untuk menumbangkan King Ngefet PIG!',
    chickens: ['king_rocky', 'king_rocky', 'king_rocky', 'quake', 'bomber', 'heavy'],
    blocks: [
      // Outer steel vanguard gate
      { x: -225, y: 60, w: 26, h: 120, material: 'metal' },
      { x: -135, y: 60, w: 24, h: 120, material: 'stone' },
      { x: -180, y: 132, w: 120, h: 24, material: 'metal' },
      { x: -180, y: 164, w: 42, h: 40, material: 'glass' },
      // Grand Throne Citadel
      { x: -85, y: 95, w: 30, h: 190, material: 'metal' },
      { x: 155, y: 95, w: 30, h: 190, material: 'metal' },
      { x: 35, y: 204, w: 276, h: 28, material: 'metal' },
      // Crown spire above throne
      { x: -20, y: 263, w: 24, h: 90, material: 'stone' },
      { x: 90, y: 263, w: 24, h: 90, material: 'stone' },
      { x: 35, y: 320, w: 144, h: 24, material: 'metal' },
      { x: 35, y: 352, w: 50, h: 40, material: 'stone' },
      // Rear bastion wall
      { x: 330, y: 65, w: 26, h: 130, material: 'metal' },
    ],
    enemies: [
      { x: -180, y: 33, type: 'boar_armored' },
      { x: 35, y: 78, type: 'king_ngefet_pig' },
      { x: 35, y: 259, type: 'boar_giant' },
      { x: 248, y: 74, type: 'ngefet_pig' },
    ],
    starThresholds: [145000, 200000, 260000],
  },

  // LEVEL 21: Cyber Mecha PIG I (Unlocks Thunder Chicken!)
  {
    id: 21,
    chapter: 'Cyber Mecha PIG',
    name: 'Gerbang Sibernetik',
    subtitle: 'Babi bermutasi dengan baja dan perisai energi! Sambar dengan Thunder Chicken!',
    theme: 'cyber_mecha',
    tutorialHint: 'Thunder Chicken hadir! Ketuk di udara untuk menyambar logam, perisai energi, dan memicu TNT!',
    chickens: ['thunder', 'king_rocky', 'quake', 'bomber', 'heavy'],
    blocks: [
      // Front energy barrier + TNT
      { x: -200, y: 55, w: 24, h: 110, material: 'energy' },
      { x: -155, y: 24, w: 46, h: 48, material: 'tnt' },
      // Main Cyber Bunker
      { x: -55, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 145, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 45, y: 183, w: 232, h: 26, material: 'energy' },
      // Upper reactor tower
      { x: -10, y: 236, w: 22, h: 80, material: 'metal' },
      { x: 100, y: 236, w: 22, h: 80, material: 'metal' },
      { x: 45, y: 287, w: 144, h: 22, material: 'stone' },
      { x: 45, y: 220, w: 46, h: 48, material: 'tnt' },
    ],
    enemies: [
      { x: -115, y: 26, type: 'pig_guard' },
      { x: 45, y: 70, type: 'mecha_ngefet_pig' },
      { x: 225, y: 33, type: 'boar_armored' },
    ],
    starThresholds: [175000, 240000, 320000],
  },

  // LEVEL 22: Cyber Mecha PIG II
  {
    id: 22,
    chapter: 'Cyber Mecha PIG',
    name: 'Reaktor Mecha',
    subtitle: 'Dua inti reaktor TNT tersembunyi di balik dinding energi.',
    theme: 'cyber_mecha',
    chickens: ['thunder', 'king_rocky', 'bomber', 'quake', 'speedy'],
    blocks: [
      { x: -205, y: 85, w: 24, h: 170, material: 'energy' },
      { x: -10, y: 85, w: 26, h: 170, material: 'metal' },
      { x: -107, y: 183, w: 224, h: 26, material: 'metal' },
      { x: -18, y: 24, w: 46, h: 48, material: 'tnt' },
      // Right chamber
      { x: 30, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 225, y: 85, w: 24, h: 170, material: 'energy' },
      { x: 127, y: 183, w: 224, h: 26, material: 'energy' },
      { x: 127, y: 220, w: 48, h: 48, material: 'tnt' },
      // Upper bridge
      { x: -40, y: 236, w: 22, h: 80, material: 'glass' },
      { x: 45, y: 236, w: 22, h: 80, material: 'glass' },
      { x: 2, y: 287, w: 118, h: 22, material: 'metal' },
    ],
    elements: [
      { type: 'fan', x: -380, y: 190, w: 200, h: 240, dirX: 0.5, dirY: -0.9, strength: 25 },
    ],
    enemies: [
      { x: -107, y: 70, type: 'mecha_ngefet_pig' },
      { x: 127, y: 70, type: 'mecha_ngefet_pig' },
      { x: 2, y: 223, type: 'pig_helmet' },
    ],
    starThresholds: [210000, 290000, 380000],
  },

  // LEVEL 23: Cyber Mecha PIG III
  {
    id: 23,
    chapter: 'Cyber Mecha PIG',
    name: 'Menara Laser Babi',
    subtitle: 'Perisai energi bertingkat menjaga Mecha Ngefet PIG dan pasukan bajanya.',
    theme: 'cyber_mecha',
    chickens: ['thunder', 'thunder', 'king_rocky', 'quake', 'heavy', 'bomber'],
    blocks: [
      { x: -230, y: 60, w: 24, h: 120, material: 'energy' },
      { x: -145, y: 60, w: 24, h: 120, material: 'metal' },
      { x: -187, y: 132, w: 115, h: 24, material: 'energy' },
      { x: -187, y: 168, w: 46, h: 48, material: 'tnt' },
      // Center
      { x: -75, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 115, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 20, y: 183, w: 224, h: 26, material: 'metal' },
      // Rear
      { x: 155, y: 85, w: 24, h: 170, material: 'energy' },
      { x: 335, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 245, y: 183, w: 212, h: 26, material: 'energy' },
      { x: 245, y: 220, w: 46, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'bumper', x: -360, y: 38, radius: 38 },
    ],
    enemies: [
      { x: -187, y: 33, type: 'boar_armored' },
      { x: 20, y: 70, type: 'mecha_ngefet_pig' },
      { x: 245, y: 70, type: 'mecha_ngefet_pig' },
      { x: 20, y: 237, type: 'boar_giant' },
    ],
    starThresholds: [260000, 360000, 460000],
  },

  // LEVEL 24: Cyber Mecha PIG IV
  {
    id: 24,
    chapter: 'Cyber Mecha PIG',
    name: 'Benteng Sirkuit Baja',
    subtitle: 'Kubu pertahanan sibernetik berlapis ganda sebelum menghadapi sang Jenderal.',
    theme: 'cyber_mecha',
    chickens: ['thunder', 'king_rocky', 'king_rocky', 'quake', 'bomber', 'heavy'],
    blocks: [
      { x: -235, y: 75, w: 26, h: 150, material: 'energy' },
      { x: -145, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -190, y: 163, w: 120, h: 24, material: 'metal' },
      { x: -110, y: 24, w: 46, h: 48, material: 'tnt' },
      // Main hall
      { x: -65, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 145, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 40, y: 193, w: 244, h: 26, material: 'energy' },
      // Upper stronghold
      { x: -20, y: 246, w: 24, h: 80, material: 'stone' },
      { x: 100, y: 246, w: 24, h: 80, material: 'stone' },
      { x: 40, y: 297, w: 154, h: 22, material: 'metal' },
      { x: 40, y: 230, w: 48, h: 48, material: 'tnt' },
      // Rear barrier
      { x: 295, y: 75, w: 26, h: 150, material: 'energy' },
    ],
    enemies: [
      { x: -190, y: 41, type: 'boar_giant' },
      { x: 40, y: 70, type: 'mecha_ngefet_pig' },
      { x: 220, y: 70, type: 'mecha_ngefet_pig' },
      { x: -20, y: 334, type: 'boar_armored' },
    ],
    starThresholds: [300000, 410000, 520000],
  },

  // LEVEL 25: Mini-Boss - Cyber General PIG (Unlocks Solar Phoenix!)
  {
    id: 25,
    chapter: 'Cyber Mecha PIG',
    name: 'Mini-Boss: Cyber General PIG',
    subtitle: 'Jenderal mesin raksasa! Selesaikan untuk membuka ayam api kosmik!',
    theme: 'cyber_mecha',
    tutorialHint: 'Cyber General PIG muncul! Sambar perisai energi dengan Thunder Chicken lalu hancurkan dengan KING Rocky!',
    chickens: ['thunder', 'king_rocky', 'king_rocky', 'quake', 'bomber', 'heavy'],
    blocks: [
      // Energy gate
      { x: -225, y: 70, w: 26, h: 140, material: 'energy' },
      { x: -135, y: 70, w: 26, h: 140, material: 'metal' },
      { x: -180, y: 153, w: 120, h: 24, material: 'energy' },
      { x: -180, y: 189, w: 46, h: 48, material: 'tnt' },
      // General Command Core
      { x: -80, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 150, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 35, y: 204, w: 266, h: 28, material: 'metal' },
      // Roof warheads
      { x: -25, y: 263, w: 24, h: 90, material: 'energy' },
      { x: 95, y: 263, w: 24, h: 90, material: 'energy' },
      { x: 35, y: 320, w: 152, h: 24, material: 'metal' },
      { x: 35, y: 242, w: 48, h: 48, material: 'tnt' },
      // Rear guard wall
      { x: 320, y: 70, w: 26, h: 140, material: 'metal' },
    ],
    enemies: [
      { x: -180, y: 33, type: 'boar_armored' },
      { x: 35, y: 76, type: 'cyber_general_pig' },
      { x: 235, y: 70, type: 'mecha_ngefet_pig' },
      { x: -80, y: 222, type: 'pig_guard' },
    ],
    starThresholds: [380000, 520000, 680000],
  },

  // LEVEL 26: Cosmic Pig Citadel I - Low Gravity + Solar Phoenix!
  {
    id: 26,
    chapter: 'Cosmic Pig Citadel',
    name: 'Gravitasi Angkasa',
    subtitle: 'Zona Gravitasi Rendah! Solar Phoenix Chicken menjatuhkan Hujan Bola Api!',
    theme: 'cosmic_citadel',
    gravityScale: 0.65,
    tutorialHint: 'Solar Phoenix Chicken terbuka! Di Gravitasi Rendah, ayam melayang lebih jauh — ketuk di udara untuk Hujan Bola Api!',
    chickens: ['phoenix', 'thunder', 'king_rocky', 'quake', 'splitter'],
    blocks: [
      { x: -200, y: 65, w: 24, h: 130, material: 'energy' },
      { x: -115, y: 65, w: 24, h: 130, material: 'stone' },
      { x: -157, y: 142, w: 112, h: 24, material: 'energy' },
      { x: -157, y: 178, w: 46, h: 48, material: 'tnt' },
      // Void Chamber
      { x: -55, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 165, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 55, y: 193, w: 256, h: 26, material: 'energy' },
      // Sky crystal cap
      { x: 5, y: 246, w: 22, h: 80, material: 'ice' },
      { x: 105, y: 246, w: 22, h: 80, material: 'ice' },
      { x: 55, y: 297, w: 130, h: 22, material: 'stone' },
      { x: 55, y: 230, w: 46, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'portal', x: -340, y: 220, radius: 40, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 55, y: 390, radius: 40, pairId: 'A', color: '#E879F9' },
    ],
    enemies: [
      { x: -157, y: 26, type: 'pig_guard' },
      { x: 55, y: 72, type: 'void_ngefet_pig' },
      { x: 245, y: 41, type: 'boar_giant' },
    ],
    starThresholds: [420000, 580000, 740000],
  },

  // LEVEL 27: Cosmic Pig Citadel II
  {
    id: 27,
    chapter: 'Cosmic Pig Citadel',
    name: 'Kawah Bintang Ungu',
    subtitle: 'Dua benteng kosmik berantai TNT di tengah medan gravitasi rendah.',
    theme: 'cosmic_citadel',
    gravityScale: 0.65,
    chickens: ['phoenix', 'phoenix', 'thunder', 'king_rocky', 'quake', 'bomber'],
    blocks: [
      { x: -210, y: 90, w: 26, h: 180, material: 'metal' },
      { x: -15, y: 90, w: 26, h: 180, material: 'energy' },
      { x: -112, y: 193, w: 228, h: 26, material: 'ice' },
      { x: -112, y: 230, w: 48, h: 48, material: 'tnt' },
      // Second Citadel
      { x: 25, y: 90, w: 26, h: 180, material: 'energy' },
      { x: 225, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 125, y: 193, w: 232, h: 26, material: 'ice' },
      { x: 125, y: 230, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'portal', x: -330, y: 210, radius: 40, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 125, y: 380, radius: 40, pairId: 'A', color: '#E879F9' },
    ],
    enemies: [
      { x: -112, y: 72, type: 'void_ngefet_pig' },
      { x: 125, y: 70, type: 'mecha_ngefet_pig' },
      { x: -112, y: 287, type: 'boar_armored' },
      { x: 125, y: 287, type: 'boar_armored' },
    ],
    starThresholds: [480000, 650000, 840000],
  },

  // LEVEL 28: Cosmic Pig Citadel III
  {
    id: 28,
    chapter: 'Cosmic Pig Citadel',
    name: 'Obsidian Kosmik',
    subtitle: 'Dinding baja kosmik menjaga dua Void Ngefet PIG raksasa.',
    theme: 'cosmic_citadel',
    gravityScale: 0.65,
    chickens: ['phoenix', 'thunder', 'king_rocky', 'king_rocky', 'quake', 'heavy'],
    blocks: [
      { x: -235, y: 65, w: 26, h: 130, material: 'energy' },
      { x: -195, y: 24, w: 46, h: 48, material: 'tnt' },
      // Hall 1
      { x: -155, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 35, y: 90, w: 26, h: 180, material: 'metal' },
      { x: -60, y: 193, w: 222, h: 26, material: 'metal' },
      // Hall 2
      { x: 70, y: 90, w: 26, h: 180, material: 'energy' },
      { x: 265, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 167, y: 193, w: 226, h: 26, material: 'energy' },
      // Roof towers
      { x: -105, y: 246, w: 22, h: 80, material: 'stone' },
      { x: -15, y: 246, w: 22, h: 80, material: 'stone' },
      { x: -60, y: 297, w: 124, h: 22, material: 'metal' },
      { x: 167, y: 230, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'bumper', x: -355, y: 38, radius: 38 },
      { type: 'portal', x: -350, y: 260, radius: 40, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 167, y: 350, radius: 40, pairId: 'A', color: '#E879F9' },
    ],
    enemies: [
      { x: -60, y: 72, type: 'void_ngefet_pig' },
      { x: 167, y: 72, type: 'void_ngefet_pig' },
      { x: -60, y: 247, type: 'boar_giant' },
    ],
    starThresholds: [560000, 760000, 960000],
  },

  // LEVEL 29: Cosmic Pig Citadel IV
  {
    id: 29,
    chapter: 'Cosmic Pig Citadel',
    name: 'Garda Kaisar Kegelapan',
    subtitle: 'Barisan komandan elit sebelum menghadapi Dark Emperor Overlord PIG.',
    theme: 'cosmic_citadel',
    gravityScale: 0.65,
    chickens: ['phoenix', 'thunder', 'king_rocky', 'king_rocky', 'quake', 'bomber'],
    blocks: [
      { x: -235, y: 75, w: 26, h: 150, material: 'energy' },
      { x: -145, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -190, y: 163, w: 120, h: 24, material: 'energy' },
      // Central Sanctuary
      { x: -80, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 145, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 32, y: 204, w: 260, h: 28, material: 'metal' },
      { x: 32, y: 242, w: 48, h: 48, material: 'tnt' },
      // Rear Void Chamber
      { x: 185, y: 90, w: 26, h: 180, material: 'energy' },
      { x: 365, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 275, y: 193, w: 212, h: 26, material: 'energy' },
      { x: 275, y: 230, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'fan', x: -390, y: 185, w: 200, h: 250, dirX: 0.6, dirY: -0.85, strength: 26 },
      { type: 'portal', x: -320, y: 280, radius: 40, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 275, y: 340, radius: 40, pairId: 'A', color: '#E879F9' },
    ],
    enemies: [
      { x: -190, y: 33, type: 'boar_armored' },
      { x: 32, y: 76, type: 'cyber_general_pig' },
      { x: 275, y: 72, type: 'void_ngefet_pig' },
      { x: 32, y: 300, type: 'boar_giant' },
    ],
    starThresholds: [660000, 880000, 1120000],
  },

  // LEVEL 30: GRAND FINALE - Dark Emperor Overlord PIG
  {
    id: 30,
    chapter: 'Cosmic Pig Citadel',
    name: 'Final Boss: Dark Emperor Overlord PIG',
    subtitle: 'Puncak petualangan! Runtuhkan singgasana Kaisar Kegelapan di Gravitasi Rendah!',
    theme: 'cosmic_citadel',
    gravityScale: 0.65,
    tutorialHint: 'GRAND FINALE! KING Rocky berevolusi dengan kekuatan 25X! Gunakan Portal & incar Titik Lemah Kaisar!',
    chickens: ['king_rocky', 'phoenix', 'thunder', 'king_rocky', 'king_rocky', 'bomber'],
    blocks: [
      // Vanguard Energy Bastion
      { x: -245, y: 75, w: 26, h: 150, material: 'energy' },
      { x: -155, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -200, y: 163, w: 124, h: 24, material: 'energy' },
      { x: -200, y: 199, w: 48, h: 48, material: 'tnt' },
      // Emperor's Colossal Obsidian Throne
      { x: -95, y: 105, w: 32, h: 210, material: 'metal' },
      { x: 175, y: 105, w: 32, h: 210, material: 'metal' },
      { x: 40, y: 224, w: 308, h: 28, material: 'metal' },
      // Upper Imperial Crown Spire
      { x: -30, y: 283, w: 24, h: 90, material: 'energy' },
      { x: 110, y: 283, w: 24, h: 90, material: 'energy' },
      { x: 40, y: 340, w: 170, h: 24, material: 'metal' },
      { x: 40, y: 262, w: 50, h: 48, material: 'tnt' },
      // Rear Void Guard Chamber
      { x: 355, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 265, y: 210, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'bumper', x: -380, y: 38, radius: 38 },
      { type: 'portal', x: -330, y: 250, radius: 40, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 40, y: 455, radius: 42, pairId: 'A', color: '#FACC15' },
    ],
    enemies: [
      { x: -200, y: 41, type: 'boar_giant' },
      { x: 40, y: 84, type: 'emperor_overlord_pig' },
      { x: 40, y: 385, type: 'boar_armored' },
      { x: 265, y: 72, type: 'void_ngefet_pig' },
    ],
    starThresholds: [900000, 1250000, 1650000],
  },

  // ============================================================
  // CHAPTER 7 (Levels 31-35): Abyssal Reef PIG (Underwater Buoyancy)
  // ============================================================

  // LEVEL 31: Gerbang Karang Dalam
  {
    id: 31,
    chapter: 'Abyssal Reef PIG',
    name: 'Gerbang Karang Dalam',
    subtitle: 'Selamat datang di Kerajaan Bawah Laut! Buka kekuatan Aqua Jet Chicken!',
    theme: 'abyssal_reef',
    gravityScale: 0.48,
    tutorialHint: 'Ayam Baru: Aqua Jet! Ketuk di udara untuk menembakkan Semburan Hydro bertekanan tinggi!',
    chickens: ['aqua', 'aqua', 'thunder', 'bomber', 'king_rocky'],
    blocks: [
      { x: -160, y: 70, w: 24, h: 140, material: 'wood' },
      { x: -10, y: 70, w: 24, h: 140, material: 'wood' },
      { x: -85, y: 152, w: 180, h: 24, material: 'wood' },
      { x: -85, y: 188, w: 46, h: 46, material: 'tnt' },
      { x: 90, y: 70, w: 24, h: 140, material: 'glass' },
      { x: 230, y: 70, w: 24, h: 140, material: 'stone' },
      { x: 160, y: 152, w: 170, h: 24, material: 'wood' },
      { x: 160, y: 204, w: 22, h: 80, material: 'glass' },
    ],
    elements: [
      { type: 'fan', x: -320, y: 145, w: 180, h: 220, dirX: 0.45, dirY: -0.9, strength: 22 },
    ],
    enemies: [
      { x: -85, y: 27, type: 'pig_helmet' },
      { x: 160, y: 33, type: 'boar_normal' },
      { x: 160, y: 270, type: 'pig_guard' },
    ],
    starThresholds: [65000, 95000, 125000],
  },

  // LEVEL 32: Terumbu Gelembung
  {
    id: 32,
    chapter: 'Abyssal Reef PIG',
    name: 'Terumbu Gelembung',
    subtitle: 'Manfaatkan arus gelembung naik untuk menjatuhkan struktur kayu apung!',
    theme: 'abyssal_reef',
    gravityScale: 0.48,
    chickens: ['aqua', 'phoenix', 'splitter', 'aqua', 'king_rocky'],
    blocks: [
      { x: -200, y: 80, w: 24, h: 160, material: 'energy' },
      { x: -155, y: 24, w: 46, h: 46, material: 'tnt' },
      { x: -80, y: 80, w: 24, h: 160, material: 'wood' },
      { x: 80, y: 80, w: 24, h: 160, material: 'wood' },
      { x: 0, y: 172, w: 192, h: 24, material: 'wood' },
      { x: -45, y: 224, w: 22, h: 80, material: 'glass' },
      { x: 45, y: 224, w: 22, h: 80, material: 'glass' },
      { x: 0, y: 275, w: 120, h: 22, material: 'stone' },
      { x: 200, y: 65, w: 24, h: 130, material: 'stone' },
      { x: 310, y: 65, w: 24, h: 130, material: 'stone' },
      { x: 255, y: 142, w: 140, h: 22, material: 'wood' },
    ],
    elements: [
      { type: 'fan', x: -340, y: 150, w: 200, h: 250, dirX: 0.4, dirY: -0.92, strength: 25 },
      { type: 'bumper', x: -290, y: 38, radius: 36 },
    ],
    enemies: [
      { x: 0, y: 33, type: 'boar_armored' },
      { x: 0, y: 210, type: 'pig_worker' },
      { x: 255, y: 41, type: 'boar_giant' },
    ],
    starThresholds: [85000, 120000, 155000],
  },

  // LEVEL 33: Palung Palu Karang
  {
    id: 33,
    chapter: 'Abyssal Reef PIG',
    name: 'Palung Mutiara',
    subtitle: 'Babi Hutan lapis baja bersembunyi di balik menara kaca laut dalam.',
    theme: 'abyssal_reef',
    gravityScale: 0.46,
    chickens: ['aqua', 'thunder', 'quake', 'aqua', 'king_rocky'],
    blocks: [
      { x: -170, y: 75, w: 24, h: 150, material: 'glass' },
      { x: -30, y: 75, w: 24, h: 150, material: 'glass' },
      { x: -100, y: 162, w: 170, h: 24, material: 'wood' },
      { x: 40, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 210, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 125, y: 182, w: 200, h: 24, material: 'energy' },
      { x: 125, y: 218, w: 48, h: 48, material: 'tnt' },
      { x: 290, y: 70, w: 24, h: 140, material: 'wood' },
    ],
    elements: [
      { type: 'portal', x: -310, y: 225, radius: 38, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 125, y: 315, radius: 38, pairId: 'A', color: '#2DD4BF' },
    ],
    enemies: [
      { x: -100, y: 33, type: 'boar_normal' },
      { x: 125, y: 66, type: 'hybrid_ngefet_pig' },
      { x: 290, y: 27, type: 'pig_guard' },
    ],
    starThresholds: [220000, 310000, 410000],
  },

  // LEVEL 34: Benteng Kapal Karam
  {
    id: 34,
    chapter: 'Abyssal Reef PIG',
    name: 'Benteng Kapal Karam',
    subtitle: 'Pasukan kapal selam babi bersiap mempertahankan Laksamana Kraken!',
    theme: 'abyssal_reef',
    gravityScale: 0.48,
    chickens: ['aqua', 'phoenix', 'thunder', 'king_rocky', 'king_rocky', 'quake'],
    blocks: [
      { x: -220, y: 75, w: 26, h: 150, material: 'wood' },
      { x: -120, y: 75, w: 26, h: 150, material: 'stone' },
      { x: -170, y: 162, w: 132, h: 24, material: 'metal' },
      { x: -45, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 145, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 50, y: 192, w: 220, h: 24, material: 'wood' },
      { x: 50, y: 228, w: 48, h: 48, material: 'tnt' },
      { x: 205, y: 80, w: 26, h: 160, material: 'energy' },
      { x: 345, y: 80, w: 26, h: 160, material: 'stone' },
      { x: 275, y: 172, w: 170, h: 24, material: 'wood' },
    ],
    elements: [
      { type: 'fan', x: -370, y: 170, w: 200, h: 240, dirX: 0.55, dirY: -0.84, strength: 25 },
      { type: 'bumper', x: 50, y: 315, radius: 34 },
    ],
    enemies: [
      { x: -170, y: 33, type: 'boar_armored' },
      { x: 50, y: 70, type: 'mecha_ngefet_pig' },
      { x: 275, y: 72, type: 'void_ngefet_pig' },
    ],
    starThresholds: [620000, 840000, 1080000],
  },

  // LEVEL 35: Boss Abyssal - Kraken Boar Admiral
  {
    id: 35,
    chapter: 'Abyssal Reef PIG',
    name: 'Bos Samudra: Kraken Boar Admiral',
    subtitle: 'Tumbangkan Laksamana Kraken di balik pilar karang energi!',
    theme: 'abyssal_reef',
    gravityScale: 0.48,
    tutorialHint: 'BOS LV. 35! Gunakan Aqua Jet menembus celah pilar & incar Titik Lemah Kraken Boar!',
    chickens: ['aqua', 'king_rocky', 'thunder', 'phoenix', 'king_rocky', 'quake'],
    blocks: [
      { x: -230, y: 75, w: 26, h: 150, material: 'energy' },
      { x: -145, y: 75, w: 26, h: 150, material: 'stone' },
      { x: -187, y: 162, w: 118, h: 24, material: 'wood' },
      { x: -187, y: 198, w: 48, h: 48, material: 'tnt' },
      { x: -75, y: 100, w: 28, h: 200, material: 'metal' },
      { x: 175, y: 100, w: 28, h: 200, material: 'metal' },
      { x: 50, y: 214, w: 286, h: 28, material: 'energy' },
      { x: 50, y: 252, w: 50, h: 48, material: 'tnt' },
      { x: 260, y: 75, w: 26, h: 150, material: 'wood' },
    ],
    elements: [
      { type: 'bumper', x: -345, y: 38, radius: 38 },
      { type: 'fan', x: -310, y: 220, w: 190, h: 230, dirX: 0.65, dirY: -0.75, strength: 24 },
      { type: 'portal', x: -260, y: 300, radius: 38, pairId: 'A', color: '#2DD4BF' },
      { type: 'portal', x: 50, y: 365, radius: 38, pairId: 'A', color: '#FACC15' },
    ],
    enemies: [
      { x: -187, y: 33, type: 'boar_armored' },
      { x: 50, y: 78, type: 'kraken_boar' },
      { x: 260, y: 41, type: 'boar_giant' },
    ],
    starThresholds: [680000, 920000, 1200000],
  },

  // ============================================================
  // CHAPTER 8 (Levels 36-40): Magma Foundry PIG (Lava Pools & Steam Vents)
  // ============================================================

  // LEVEL 36: Jembatan Magma
  {
    id: 36,
    chapter: 'Magma Foundry PIG',
    name: 'Jembatan Magma',
    subtitle: 'Runtuhkan jembatan kayu agar babi jatuh langsung ke Kolam Lava!',
    theme: 'magma_foundry',
    tutorialHint: 'Kolam Lava aktif! Jatuhkan blok & babi ke lava panas untuk melenyapkan mereka seketika!',
    chickens: ['rocky', 'speedy', 'aqua', 'bomber', 'king_rocky'],
    blocks: [
      { x: -165, y: 65, w: 26, h: 130, material: 'stone' },
      { x: 85, y: 65, w: 26, h: 130, material: 'stone' },
      { x: -40, y: 142, w: 280, h: 24, material: 'wood' },
      { x: -40, y: 194, w: 22, h: 80, material: 'glass' },
      { x: 35, y: 194, w: 22, h: 80, material: 'glass' },
      { x: 0, y: 245, w: 120, h: 22, material: 'wood' },
      { x: 215, y: 60, w: 24, h: 120, material: 'wood' },
      { x: 325, y: 60, w: 24, h: 120, material: 'stone' },
      { x: 270, y: 132, w: 140, h: 22, material: 'wood' },
    ],
    elements: [
      { type: 'lava', x: -40, y: 14, w: 185, h: 28 },
    ],
    enemies: [
      { x: -40, y: 180, type: 'pig_helmet' },
      { x: 45, y: 180, type: 'boar_normal' },
      { x: 270, y: 33, type: 'boar_armored' },
    ],
    starThresholds: [65000, 95000, 130000],
  },

  // LEVEL 37: Ventilasi Uap Panas
  {
    id: 37,
    chapter: 'Magma Foundry PIG',
    name: 'Ventilasi Uap Panas',
    subtitle: 'Menunggangi uap panas vertikal untuk menghancurkan atap benteng baja.',
    theme: 'magma_foundry',
    chickens: ['phoenix', 'quake', 'aqua', 'thunder', 'king_rocky'],
    blocks: [
      { x: -160, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -50, y: 75, w: 26, h: 150, material: 'stone' },
      { x: -105, y: 162, w: 140, h: 24, material: 'wood' },
      { x: 60, y: 80, w: 26, h: 160, material: 'stone' },
      { x: 230, y: 80, w: 26, h: 160, material: 'metal' },
      { x: 145, y: 172, w: 200, h: 24, material: 'wood' },
      { x: 145, y: 208, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'fan', x: -330, y: 150, w: 180, h: 260, dirX: 0.25, dirY: -0.97, strength: 34 },
      { type: 'lava', x: 5, y: 14, w: 80, h: 28 },
      { type: 'lava', x: 145, y: 14, w: 120, h: 28 },
    ],
    enemies: [
      { x: -105, y: 33, type: 'boar_normal' },
      { x: 145, y: 265, type: 'boar_giant' },
      { x: 280, y: 27, type: 'pig_guard' },
    ],
    starThresholds: [95000, 135000, 175000],
  },

  // LEVEL 38: Pabrik Peleburan Babi
  {
    id: 38,
    chapter: 'Magma Foundry PIG',
    name: 'Pabrik Peleburan Babi',
    subtitle: 'Dua kolam magma mengapit ruang penjagaan Ngefet Mecha!',
    theme: 'magma_foundry',
    chickens: ['thunder', 'aqua', 'phoenix', 'king_rocky', 'quake'],
    blocks: [
      { x: -230, y: 75, w: 24, h: 150, material: 'stone' },
      { x: -65, y: 75, w: 24, h: 150, material: 'stone' },
      { x: -147, y: 162, w: 192, h: 24, material: 'metal' },
      { x: 40, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 220, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 130, y: 182, w: 210, h: 24, material: 'energy' },
      { x: 130, y: 218, w: 48, h: 48, material: 'tnt' },
      { x: -147, y: 198, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'lava', x: -147, y: 14, w: 115, h: 28 },
      { type: 'lava', x: 130, y: 14, w: 120, h: 28 },
      { type: 'bumper', x: -345, y: 40, radius: 36 },
    ],
    enemies: [
      { x: -147, y: 255, type: 'boar_armored' },
      { x: 130, y: 70, type: 'mecha_ngefet_pig' },
      { x: 295, y: 33, type: 'boar_giant' },
    ],
    starThresholds: [250000, 350000, 460000],
  },

  // LEVEL 39: Kawah Obsidian
  {
    id: 39,
    chapter: 'Magma Foundry PIG',
    name: 'Kawah Obsidian',
    subtitle: 'Benteng pertahanan terakhir sebelum berhadapan dengan Titan Magma!',
    theme: 'magma_foundry',
    chickens: ['phoenix', 'thunder', 'king_rocky', 'aqua', 'king_rocky', 'quake'],
    blocks: [
      { x: -220, y: 80, w: 26, h: 160, material: 'metal' },
      { x: -115, y: 80, w: 26, h: 160, material: 'metal' },
      { x: -167, y: 172, w: 136, h: 24, material: 'stone' },
      { x: -45, y: 95, w: 26, h: 190, material: 'energy' },
      { x: 140, y: 95, w: 26, h: 190, material: 'metal' },
      { x: 47, y: 202, w: 218, h: 26, material: 'metal' },
      { x: 47, y: 238, w: 48, h: 48, material: 'tnt' },
      { x: 200, y: 85, w: 26, h: 170, material: 'stone' },
      { x: 350, y: 85, w: 26, h: 170, material: 'metal' },
      { x: 275, y: 182, w: 182, h: 24, material: 'wood' },
    ],
    elements: [
      { type: 'lava', x: -167, y: 14, w: 68, h: 28 },
      { type: 'lava', x: 275, y: 14, w: 105, h: 28 },
      { type: 'portal', x: -335, y: 230, radius: 38, pairId: 'A', color: '#F97316' },
      { type: 'portal', x: 47, y: 345, radius: 38, pairId: 'A', color: '#FACC15' },
    ],
    enemies: [
      { x: -167, y: 215, type: 'boar_armored' },
      { x: 47, y: 76, type: 'cyber_general_pig' },
      { x: 275, y: 72, type: 'void_ngefet_pig' },
    ],
    starThresholds: [740000, 980000, 1280000],
  },

  // LEVEL 40: Boss Vulkanik - Molten Titan PIG
  {
    id: 40,
    chapter: 'Magma Foundry PIG',
    name: 'Bos Vulkanik: Molten Titan PIG',
    subtitle: 'Raksasa magma bangkit dari kawah! Manfaatkan semburan uap dan lava!',
    theme: 'magma_foundry',
    tutorialHint: 'BOS LV. 40! Molten Titan terlindungi perisai energi tiap 2 giliran—bidik Titik Lemah di atas kepalanya!',
    chickens: ['king_rocky', 'aqua', 'thunder', 'phoenix', 'king_rocky', 'quake'],
    blocks: [
      { x: -245, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -155, y: 75, w: 26, h: 150, material: 'stone' },
      { x: -200, y: 162, w: 124, h: 24, material: 'energy' },
      { x: -200, y: 198, w: 48, h: 48, material: 'tnt' },
      { x: -85, y: 100, w: 28, h: 200, material: 'metal' },
      { x: 185, y: 100, w: 28, h: 200, material: 'metal' },
      { x: 50, y: 214, w: 300, h: 28, material: 'metal' },
      { x: 50, y: 252, w: 50, h: 48, material: 'tnt' },
      { x: 280, y: 80, w: 26, h: 160, material: 'stone' },
    ],
    elements: [
      { type: 'fan', x: -375, y: 170, w: 190, h: 250, dirX: 0.45, dirY: -0.9, strength: 28 },
      { type: 'lava', x: -200, y: 14, w: 54, h: 28 },
      { type: 'lava', x: 235, y: 14, w: 68, h: 28 },
      { type: 'bumper', x: 50, y: 345, radius: 36 },
    ],
    enemies: [
      { x: -200, y: 255, type: 'boar_giant' },
      { x: 50, y: 78, type: 'molten_titan_pig' },
      { x: 330, y: 33, type: 'boar_armored' },
    ],
    starThresholds: [850000, 1150000, 1500000],
  },

  // ============================================================
  // CHAPTER 9 (Levels 41-45): Frost Peak Citadel (Frost Chicken & Snowstorms)
  // ============================================================

  // LEVEL 41: Puncak Aurora
  {
    id: 41,
    chapter: 'Frost Peak Citadel',
    name: 'Puncak Aurora',
    subtitle: 'Buka kekuatan Frost Chicken! Bekukan benteng baja menjadi es rapuh!',
    theme: 'frost_peak',
    tutorialHint: 'Ayam Baru: Frost Chicken! Ketuk di udara untuk membekukan batu & logam menjadi Es rapuh!',
    chickens: ['frost', 'frost', 'speedy', 'king_rocky', 'bomber'],
    blocks: [
      { x: -165, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -15, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -90, y: 162, w: 180, h: 24, material: 'stone' },
      { x: -90, y: 198, w: 46, h: 46, material: 'tnt' },
      { x: 75, y: 70, w: 24, h: 140, material: 'ice' },
      { x: 225, y: 70, w: 24, h: 140, material: 'ice' },
      { x: 150, y: 152, w: 180, h: 24, material: 'ice' },
    ],
    enemies: [
      { x: -90, y: 33, type: 'boar_armored' },
      { x: 150, y: 33, type: 'boar_normal' },
      { x: 150, y: 192, type: 'pig_helmet' },
    ],
    starThresholds: [85000, 120000, 155000],
  },

  // LEVEL 42: Domino Gletser
  {
    id: 42,
    chapter: 'Frost Peak Citadel',
    name: 'Domino Gletser',
    subtitle: 'Angin badai salju berganti arah tiap giliran! Geser menara es menuju TNT!',
    theme: 'frost_peak',
    tutorialHint: 'Perhatikan arah Kipas Badai—arah tiupannya berubah otomatis setiap berganti giliran!',
    chickens: ['frost', 'aqua', 'splitter', 'speedy', 'king_rocky'],
    blocks: [
      { x: -210, y: 80, w: 22, h: 160, material: 'ice' },
      { x: -140, y: 80, w: 22, h: 160, material: 'ice' },
      { x: -70, y: 80, w: 22, h: 160, material: 'ice' },
      { x: -140, y: 172, w: 170, h: 22, material: 'wood' },
      { x: 10, y: 24, w: 48, h: 48, material: 'tnt' },
      { x: 95, y: 80, w: 26, h: 160, material: 'stone' },
      { x: 255, y: 80, w: 26, h: 160, material: 'metal' },
      { x: 175, y: 172, w: 192, h: 24, material: 'ice' },
      { x: 175, y: 208, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      {
        type: 'fan',
        x: -345,
        y: 160,
        w: 210,
        h: 240,
        dirX: 0.92,
        dirY: -0.35,
        strength: 26,
        alternatePerTurn: true,
      },
    ],
    enemies: [
      { x: -105, y: 27, type: 'pig_guard' },
      { x: 175, y: 41, type: 'boar_giant' },
      { x: 315, y: 33, type: 'boar_armored' },
    ],
    starThresholds: [110000, 150000, 195000],
  },

  // LEVEL 43: Benteng Kristal Salju
  {
    id: 43,
    chapter: 'Frost Peak Citadel',
    name: 'Benteng Kristal Salju',
    subtitle: 'Bekukan perisai energi dan dinding baja di puncak badai.',
    theme: 'frost_peak',
    chickens: ['frost', 'thunder', 'phoenix', 'frost', 'king_rocky'],
    blocks: [
      { x: -200, y: 80, w: 26, h: 160, material: 'energy' },
      { x: -55, y: 80, w: 26, h: 160, material: 'metal' },
      { x: -127, y: 172, w: 176, h: 24, material: 'ice' },
      { x: 35, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 225, y: 90, w: 26, h: 180, material: 'energy' },
      { x: 130, y: 192, w: 220, h: 24, material: 'stone' },
      { x: 130, y: 228, w: 48, h: 48, material: 'tnt' },
      { x: 280, y: 65, w: 24, h: 130, material: 'ice' },
    ],
    elements: [
      {
        type: 'fan',
        x: -360,
        y: 165,
        w: 200,
        h: 250,
        dirX: 0.35,
        dirY: -0.94,
        strength: 27,
        alternatePerTurn: true,
      },
      { type: 'portal', x: -290, y: 280, radius: 38, pairId: 'A', color: '#38BDF8' },
      { type: 'portal', x: 130, y: 345, radius: 38, pairId: 'A', color: '#E0F2FE' },
    ],
    enemies: [
      { x: -127, y: 33, type: 'boar_armored' },
      { x: 130, y: 70, type: 'mecha_ngefet_pig' },
      { x: 335, y: 33, type: 'boar_normal' },
    ],
    starThresholds: [260000, 360000, 480000],
  },

  // LEVEL 44: Garda Kaisar Salju
  {
    id: 44,
    chapter: 'Frost Peak Citadel',
    name: 'Garda Kaisar Salju',
    subtitle: 'Jenderal Sibernetik & Void Ngefet bersekutu di benteng es abadi.',
    theme: 'frost_peak',
    chickens: ['frost', 'thunder', 'phoenix', 'king_rocky', 'aqua', 'king_rocky'],
    blocks: [
      { x: -230, y: 75, w: 26, h: 150, material: 'ice' },
      { x: -135, y: 75, w: 26, h: 150, material: 'metal' },
      { x: -182, y: 162, w: 126, h: 24, material: 'energy' },
      { x: -65, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 135, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 35, y: 202, w: 230, h: 26, material: 'ice' },
      { x: 35, y: 238, w: 48, h: 48, material: 'tnt' },
      { x: 195, y: 90, w: 26, h: 180, material: 'energy' },
      { x: 365, y: 90, w: 26, h: 180, material: 'metal' },
      { x: 280, y: 192, w: 200, h: 24, material: 'stone' },
      { x: 280, y: 228, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'bumper', x: -355, y: 40, radius: 38 },
      {
        type: 'fan',
        x: -350,
        y: 205,
        w: 200,
        h: 240,
        dirX: 0.75,
        dirY: -0.66,
        strength: 26,
        alternatePerTurn: true,
      },
    ],
    enemies: [
      { x: -182, y: 41, type: 'boar_giant' },
      { x: 35, y: 76, type: 'cyber_general_pig' },
      { x: 280, y: 72, type: 'void_ngefet_pig' },
    ],
    starThresholds: [780000, 1050000, 1360000],
  },

  // LEVEL 45: Boss Gletser - Glacier Emperor Boar
  {
    id: 45,
    chapter: 'Frost Peak Citadel',
    name: 'Bos Es: Glacier Emperor Boar',
    subtitle: 'Bekukan baju baja & tembus tahta kristal Kaisar Gletser! KING Rocky 35X!',
    theme: 'frost_peak',
    tutorialHint: 'BOS LV. 45! Bekukan pilar baja dengan Frost Chicken lalu lepaskan KING Rocky 35X!',
    chickens: ['frost', 'king_rocky', 'thunder', 'phoenix', 'aqua', 'king_rocky'],
    blocks: [
      { x: -245, y: 80, w: 26, h: 160, material: 'ice' },
      { x: -155, y: 80, w: 26, h: 160, material: 'energy' },
      { x: -200, y: 172, w: 124, h: 24, material: 'metal' },
      { x: -200, y: 208, w: 48, h: 48, material: 'tnt' },
      { x: -85, y: 105, w: 30, h: 210, material: 'metal' },
      { x: 185, y: 105, w: 30, h: 210, material: 'metal' },
      { x: 50, y: 224, w: 300, h: 28, material: 'ice' },
      { x: 50, y: 262, w: 50, h: 48, material: 'tnt' },
      { x: 280, y: 80, w: 26, h: 160, material: 'energy' },
    ],
    elements: [
      {
        type: 'fan',
        x: -380,
        y: 175,
        w: 200,
        h: 250,
        dirX: 0.6,
        dirY: -0.8,
        strength: 28,
        alternatePerTurn: true,
      },
      { type: 'portal', x: -330, y: 270, radius: 40, pairId: 'A', color: '#38BDF8' },
      { type: 'portal', x: 50, y: 390, radius: 40, pairId: 'A', color: '#FACC15' },
    ],
    enemies: [
      { x: -200, y: 33, type: 'boar_armored' },
      { x: 50, y: 78, type: 'glacier_emperor_boar' },
      { x: 335, y: 41, type: 'boar_giant' },
    ],
    starThresholds: [1100000, 1500000, 1950000],
  },

  // ============================================================
  // CHAPTER 10 (Levels 46-50): Omega Singularity (All Mechanics Combined)
  // ============================================================

  // LEVEL 46: Gerbang Dual Portal
  {
    id: 46,
    chapter: 'Omega Singularity',
    name: 'Gerbang Dual Portal',
    subtitle: 'Dua pasangan portal ruang-waktu menuntut bidikan berantai presisi!',
    theme: 'omega_singularity',
    gravityScale: 0.62,
    tutorialHint: 'Portal Ganda! Portal Biru (A) & Portal Emas (B) mengarah ke ruang berbeda di benteng!',
    chickens: ['aqua', 'frost', 'thunder', 'phoenix', 'king_rocky'],
    blocks: [
      { x: -220, y: 85, w: 28, h: 170, material: 'energy' },
      { x: -60, y: 85, w: 28, h: 170, material: 'metal' },
      { x: -140, y: 182, w: 192, h: 24, material: 'energy' },
      { x: -140, y: 218, w: 48, h: 48, material: 'tnt' },
      { x: 60, y: 85, w: 28, h: 170, material: 'metal' },
      { x: 240, y: 85, w: 28, h: 170, material: 'metal' },
      { x: 150, y: 182, w: 212, h: 24, material: 'ice' },
      { x: 150, y: 218, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'portal', x: -350, y: 220, radius: 38, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: -140, y: 330, radius: 38, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: -350, y: 95, radius: 38, pairId: 'B', color: '#FACC15' },
      { type: 'portal', x: 150, y: 330, radius: 38, pairId: 'B', color: '#FACC15' },
    ],
    enemies: [
      { x: -140, y: 72, type: 'void_ngefet_pig' },
      { x: 150, y: 76, type: 'cyber_general_pig' },
      { x: 315, y: 33, type: 'boar_armored' },
    ],
    starThresholds: [780000, 1050000, 1380000],
  },

  // LEVEL 47: Labirin Magma & Es
  {
    id: 47,
    chapter: 'Omega Singularity',
    name: 'Labirin Magma & Es',
    subtitle: 'Bekukan menara penjaga di atas kolam lava lalu hancurkan penahannya!',
    theme: 'omega_singularity',
    gravityScale: 0.65,
    chickens: ['frost', 'aqua', 'phoenix', 'thunder', 'king_rocky', 'quake'],
    blocks: [
      { x: -200, y: 75, w: 26, h: 150, material: 'stone' },
      { x: 10, y: 75, w: 26, h: 150, material: 'stone' },
      { x: -95, y: 162, w: 240, h: 24, material: 'metal' },
      { x: -95, y: 215, w: 24, h: 80, material: 'ice' },
      { x: -95, y: 270, w: 120, h: 22, material: 'wood' },
      { x: 110, y: 80, w: 26, h: 160, material: 'energy' },
      { x: 300, y: 80, w: 26, h: 160, material: 'metal' },
      { x: 205, y: 172, w: 220, h: 24, material: 'energy' },
      { x: 205, y: 208, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'lava', x: -95, y: 14, w: 145, h: 28 },
      { type: 'lava', x: 205, y: 14, w: 120, h: 28 },
      { type: 'bumper', x: -335, y: 40, radius: 38 },
    ],
    enemies: [
      { x: -95, y: 225, type: 'boar_giant' },
      { x: 205, y: 275, type: 'void_ngefet_pig' },
      { x: 365, y: 33, type: 'boar_armored' },
    ],
    starThresholds: [620000, 860000, 1140000],
  },

  // LEVEL 48: Menara Badai Dimensi
  {
    id: 48,
    chapter: 'Omega Singularity',
    name: 'Menara Badai Dimensi',
    subtitle: 'Menara bertingkat tiga di tengah pusaran angin & pantulan pegas.',
    theme: 'omega_singularity',
    gravityScale: 0.58,
    chickens: ['phoenix', 'thunder', 'frost', 'aqua', 'king_rocky', 'king_rocky'],
    blocks: [
      { x: -195, y: 80, w: 26, h: 160, material: 'metal' },
      { x: 15, y: 80, w: 26, h: 160, material: 'metal' },
      { x: -90, y: 172, w: 240, h: 24, material: 'energy' },
      { x: -155, y: 235, w: 24, h: 100, material: 'ice' },
      { x: -25, y: 235, w: 24, h: 100, material: 'ice' },
      { x: -90, y: 296, w: 160, h: 22, material: 'stone' },
      { x: -90, y: 332, w: 48, h: 48, material: 'tnt' },
      { x: 105, y: 90, w: 28, h: 180, material: 'energy' },
      { x: 310, y: 90, w: 28, h: 180, material: 'metal' },
      { x: 207, y: 192, w: 236, h: 24, material: 'metal' },
      { x: 207, y: 228, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      {
        type: 'fan',
        x: -365,
        y: 180,
        w: 210,
        h: 260,
        dirX: 0.5,
        dirY: -0.86,
        strength: 28,
        alternatePerTurn: true,
      },
      { type: 'bumper', x: -90, y: 405, radius: 36 },
      { type: 'portal', x: -280, y: 310, radius: 38, pairId: 'A', color: '#E879F9' },
      { type: 'portal', x: 207, y: 345, radius: 38, pairId: 'A', color: '#FACC15' },
    ],
    enemies: [
      { x: -90, y: 76, type: 'cyber_general_pig' },
      { x: -90, y: 220, type: 'boar_armored' },
      { x: 207, y: 72, type: 'void_ngefet_pig' },
    ],
    starThresholds: [880000, 1180000, 1520000],
  },

  // LEVEL 49: Pengawal Omega
  {
    id: 49,
    chapter: 'Omega Singularity',
    name: 'Pengawal Omega',
    subtitle: 'Pasukan elit gabungan dari seluruh dimensi menjaga gerbang Kaisar Omega!',
    theme: 'omega_singularity',
    gravityScale: 0.6,
    chickens: ['king_rocky', 'phoenix', 'thunder', 'king_rocky', 'frost', 'king_rocky', 'king_rocky'],
    blocks: [
      { x: -245, y: 80, w: 28, h: 160, material: 'energy' },
      { x: -135, y: 80, w: 28, h: 160, material: 'metal' },
      { x: -190, y: 172, w: 140, h: 24, material: 'energy' },
      { x: -190, y: 208, w: 48, h: 48, material: 'tnt' },
      { x: -55, y: 100, w: 30, h: 200, material: 'metal' },
      { x: 155, y: 100, w: 30, h: 200, material: 'metal' },
      { x: 50, y: 214, w: 242, h: 28, material: 'metal' },
      { x: 50, y: 252, w: 50, h: 48, material: 'tnt' },
      { x: 215, y: 95, w: 28, h: 190, material: 'energy' },
      { x: 385, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 300, y: 202, w: 200, h: 26, material: 'ice' },
      { x: 300, y: 238, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'lava', x: -190, y: 14, w: 60, h: 28 },
      { type: 'bumper', x: -375, y: 40, radius: 38 },
      { type: 'portal', x: -335, y: 245, radius: 40, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 50, y: 375, radius: 40, pairId: 'A', color: '#FACC15' },
    ],
    enemies: [
      { x: -190, y: 255, type: 'boar_giant' },
      { x: 50, y: 84, type: 'emperor_overlord_pig' },
      { x: 300, y: 76, type: 'cyber_general_pig' },
    ],
    starThresholds: [1450000, 1950000, 2450000],
  },

  // LEVEL 50: TRUE FINAL BOSS - OMEGA SINGULARITY PIG
  {
    id: 50,
    chapter: 'Omega Singularity',
    name: 'True Final Boss: Omega Singularity PIG',
    subtitle: 'Pertarungan pamungkas 2 Fase! Kalahkan Dewa Singularitas dengan KING Rocky 50X!',
    theme: 'omega_singularity',
    gravityScale: 0.62,
    tutorialHint: 'LEVEL 50 PAMUNGKAS! KING Rocky berevolusi 50X! Di bawah 50% HP, Bos memicu Fase 2 Gravitasi Singularitas!',
    chickens: ['king_rocky', 'phoenix', 'king_rocky', 'thunder', 'king_rocky', 'frost', 'aqua', 'king_rocky', 'king_rocky'],
    blocks: [
      // Outer Energy Bastion
      { x: -255, y: 80, w: 28, h: 160, material: 'energy' },
      { x: -155, y: 80, w: 28, h: 160, material: 'metal' },
      { x: -205, y: 172, w: 132, h: 24, material: 'energy' },
      { x: -205, y: 208, w: 48, h: 48, material: 'tnt' },
      // Omega Singularity Citadel Core
      { x: -95, y: 110, w: 32, h: 220, material: 'metal' },
      { x: 185, y: 110, w: 32, h: 220, material: 'metal' },
      { x: 45, y: 234, w: 316, h: 28, material: 'metal' },
      { x: -30, y: 295, w: 24, h: 95, material: 'energy' },
      { x: 120, y: 295, w: 24, h: 95, material: 'energy' },
      { x: 45, y: 354, w: 182, h: 24, material: 'ice' },
      { x: 45, y: 272, w: 50, h: 48, material: 'tnt' },
      // Rear Void Chamber
      { x: 375, y: 95, w: 28, h: 190, material: 'metal' },
      { x: 280, y: 215, w: 48, h: 48, material: 'tnt' },
    ],
    elements: [
      { type: 'bumper', x: -385, y: 40, radius: 38 },
      { type: 'lava', x: -205, y: 14, w: 54, h: 28 },
      { type: 'portal', x: -340, y: 255, radius: 40, pairId: 'A', color: '#22D3EE' },
      { type: 'portal', x: 45, y: 465, radius: 42, pairId: 'A', color: '#FACC15' },
      { type: 'portal', x: -340, y: 125, radius: 36, pairId: 'B', color: '#E879F9' },
      { type: 'portal', x: 280, y: 345, radius: 38, pairId: 'B', color: '#E879F9' },
    ],
    enemies: [
      { x: -205, y: 255, type: 'boar_giant' },
      { x: 45, y: 88, type: 'omega_singularity_pig' },
      { x: 45, y: 398, type: 'boar_armored' },
      { x: 280, y: 72, type: 'void_ngefet_pig' },
    ],
    starThresholds: [2200000, 3100000, 4200000],
  },
];
