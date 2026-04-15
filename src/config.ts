// ── All tunable game constants ──────────────────────────

export const OFFER_URL = 'https://gravypass.com/offer';

// Grid
export const COLS = 3;
export const COL_MARGIN = 0.08;   // fraction of canvas width
export const COL_USABLE = 0.84;

// Tile sizing
export const TILE_SIZE_RATIO = 0.115;   // fraction of canvas width (smaller plates)
export const HIT_PADDING = 1.4;         // tap forgiveness multiplier (slightly larger to compensate)

// Lives
export const MAX_LIVES = 3;
export const INVINCIBILITY_MS = 1800;

// Scoring
export const BASE_WIN = 0.10;
export const WIN_PER_STREAK = 0.015;
export const MAX_WIN_PER_TAP = 0.20;
export const MULTIPLIER_PER_STREAK = 0.15;
export const BONUS_MULTIPLIER = 2;

// Combo
export const COMBO_WINDOW_MS = 400;
export const COMBO_TIERS = [
  { min: 2, max: 4, bonus: 1.2 },
  { min: 5, max: 9, bonus: 1.5 },
  { min: 10, max: Infinity, bonus: 2.0 },
];

// Physics (per second, not per frame)
export const TILE_BASE_SPEED = 0.22;    // fraction of canvas height / sec (faster!)
export const TILE_STREAK_SPEED = 0.006;  // extra speed per streak point
export const TILE_MAX_SPEED = 0.50;
export const PARTICLE_GRAVITY = 10.8;
export const PARTICLE_DECAY = 2.28;

// Danger zone
export const DANGER_Y = 0.88;
export const WARNING_Y = 0.62;

// Levels
export const LEVEL_DURATION_S = 8;

export interface LevelConfig {
  label: string;
  speedMul: number;
  interval: number;   // frames at 60fps equivalent
  bombChance: number;
  doubleSpawn: boolean;
}

export const LEVELS: LevelConfig[] = [
  { label: 'Warming Up',    speedMul: 1.00, interval: 65, bombChance: 0.10, doubleSpawn: false },
  { label: 'Getting Saucy',  speedMul: 1.20, interval: 52, bombChance: 0.13, doubleSpawn: false },
  { label: 'Heating Up',    speedMul: 1.45, interval: 42, bombChance: 0.17, doubleSpawn: false },
  { label: 'On Fire',       speedMul: 1.75, interval: 35, bombChance: 0.22, doubleSpawn: true },
  { label: 'Blazing',       speedMul: 2.10, interval: 28, bombChance: 0.26, doubleSpawn: true },
  { label: 'INSANE',        speedMul: 2.60, interval: 22, bombChance: 0.30, doubleSpawn: true },
];

export const ENDLESS_LABELS = ['LEGENDARY', 'GODLIKE', 'TRANSCENDENT', '???'];

// Endless mode scaling (post level 5)
export function getEndlessConfig(level: number): LevelConfig {
  const extra = level - 5;
  return {
    label: ENDLESS_LABELS[Math.min(extra - 1, ENDLESS_LABELS.length - 1)] || '???',
    speedMul: Math.min(2.80 + extra * 0.15, 4.0),
    interval: Math.max(34 - extra * 2, 20),
    bombChance: Math.min(0.32 + extra * 0.01, 0.40),
    doubleSpawn: true,
  };
}

// Power-ups
export const POWERUP_CHANCE = 0.03;
export const POWERUP_MIN_STREAK = 5;

export const POWERUP_DURATIONS: Record<string, number> = {
  freeze: 3,
  magnet: 5,
  shield: Infinity,
  doubleScore: 8,
  golden: 0,
};

// Milestones
export const MILESTONES = [1, 5, 10, 20, 50];

// Casino mechanics
export const JACKPOT_CHANCE_PER_TAP = 0.02;      // 2% chance per good tap
export const JACKPOT_MIN_STREAK = 8;               // only triggers after streak 8+
export const JACKPOT_AMOUNTS = [0.50, 0.75, 1.00, 1.50, 2.00, 5.00];
export const JACKPOT_WEIGHTS = [30, 25, 20, 15, 8, 2]; // weighted probability

export const HOT_STREAK_THRESHOLD = 5;             // streak count to trigger "HOT" mode
export const FIRE_STREAK_THRESHOLD = 10;            // "ON FIRE" mode
export const MEGA_STREAK_THRESHOLD = 20;            // "MEGA" mode

export const LUCKY_SPIN_STREAK = 15;                // every 15th streak triggers a lucky spin
export const NEAR_WIN_CHANCE = 0.15;                // 15% chance of "almost jackpot" tease

// Casino ticker messages
export const JACKPOT_MESSAGES = [
  'JACKPOT!', 'BIG WIN!', 'LUCKY!', 'BONUS!', 'CA-CHING!',
  'MEGA WIN!', 'PAYDAY!',
];

// Colors
export const COLORS = {
  bg1: '#0D0030',
  bg2: '#1a0050',
  purple: '#7C3AED',
  violet: '#A855F7',
  pink: '#EC4899',
  hot: '#FF0090',
  cyan: '#06B6D4',
  lime: '#84CC16',
  yellow: '#FBBF24',
  orange: '#F97316',
  red: '#EF4444',
  white: '#FFFFFF',
  dim: '#8B7CAE',
};

export const TILE_COLORS = ['#7C3AED', '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#FBBF24'];
export const BOMB_COLORS = ['#EF4444', '#F97316'];
export const BONUS_COLOR = '#FBBF24';

export const GOOD_EMOJIS = ['🍝', '🥩', '🍖', '🍗', '🧆', '🥘', '🍲', '🫕'];
export const BOMB_EMOJIS = ['💣', '🍴', '😾', '🚫'];

// Ticker fake data
export const TICKER_NAMES = [
  'saucequeen', 'gravylord', 'meatballking', 'pourmaster',
  'tiktokchef', 'foodiefan', 'pastapro', 'steakmaster',
  'grillboss', 'spicequeen', 'noodleking', 'soupchef',
  'wokstar', 'flavortown', 'burgerboss', 'tacoqueen',
];

export const TICKER_ACTIONS = [
  (name: string, amt: string) => `@${name} cashed out $${amt}`,
  (name: string, _: string, streak: number) => `@${name} ${streak}x streak`,
  (name: string, amt: string) => `@${name} added $${amt}`,
  (name: string, amt: string) => `@${name} won $${amt}`,
  (name: string, _: string, taps: number) => `@${name} ${taps} taps in a row`,
];
