// Core game types for GRAVEFALL

export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L';

export interface Position {
  x: number;
  y: number;
}

export interface TetrominoShape {
  shape: number[][];
  type: TetrominoType;
  color: string;
}

export interface Tetromino extends TetrominoShape {
  position: Position;
  rotation: number;
}

export type CellValue = TetrominoType | null;

export interface GameState {
  board: CellValue[][];
  currentPiece: Tetromino | null;
  nextPiece: TetrominoType;
  score: number;
  level: number;
  lines: number;
  isGameOver: boolean;
  isPaused: boolean;
}

export type GameAction =
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'MOVE_DOWN' }
  | { type: 'ROTATE' }
  | { type: 'HARD_DROP' }
  | { type: 'TICK' }
  | { type: 'START_GAME' }
  | { type: 'PAUSE_GAME' }
  | { type: 'GAME_OVER' }
  | { type: 'SPAWN_PIECE'; payload: TetrominoType };
