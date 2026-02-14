// Game constants for GRAVEFALL

// Grid dimensions (standard Tetris)
export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

// Game speeds (milliseconds per tick)
export const INITIAL_SPEED = 1000;
export const SPEED_INCREASE = 50; // Speed increase per level
export const MIN_SPEED = 100;

// Scoring (classic Tetris scoring system)
export const SCORE_VALUES = {
  SINGLE: 40,
  DOUBLE: 100,
  TRIPLE: 300,
  TETRIS: 1200,
  SOFT_DROP: 1,
  HARD_DROP: 2,
} as const;

// Lines needed to level up
export const LINES_PER_LEVEL = 10;

// Horror theme color palette
export const COLORS = {
  // Tetromino colors (neon horror theme)
  I: '#39FF14', // Neon green - Coffin
  O: '#FF6B35', // Blood orange - Tombstone block
  T: '#B026FF', // Purple - Tombstone
  S: '#00F0FF', // Cyan - Bones
  Z: '#FF1744', // Red - Blood/meat
  J: '#FFD700', // Gold - Cursed artifact
  L: '#FF10F0', // Magenta - Ghost

  // UI colors
  BACKGROUND: '#0A0A0A',
  GRID: '#2D1B4E',
  TEXT_PRIMARY: '#39FF14',
  TEXT_SECONDARY: '#FF6B35',
  SHADOW: 'rgba(0, 0, 0, 0.5)',
} as const;

// Block size for rendering (pixels)
export const BLOCK_SIZE = 30;
