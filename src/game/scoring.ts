// Scoring and line clearing for GRAVEFALL

import type { CellValue } from './types';
import { BOARD_WIDTH, SCORE_VALUES, LINES_PER_LEVEL } from './constants';

export interface ClearResult {
  board: CellValue[][];
  linesCleared: number;
  score: number;
}

export function clearLines(board: CellValue[][], level: number): ClearResult {
  const newBoard: CellValue[][] = [];
  let linesCleared = 0;

  // Check each row from bottom to top
  for (let y = board.length - 1; y >= 0; y--) {
    const row = board[y];
    const isComplete = row.every(cell => cell !== null);

    if (!isComplete) {
      newBoard.unshift([...row]);
    } else {
      linesCleared++;
    }
  }

  // Add empty rows at top to maintain board height
  while (newBoard.length < board.length) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(null));
  }

  // Calculate score based on lines cleared
  const score = calculateScore(linesCleared, level);

  return {
    board: newBoard,
    linesCleared,
    score,
  };
}

export function calculateScore(linesCleared: number, level: number): number {
  let baseScore = 0;

  switch (linesCleared) {
    case 1:
      baseScore = SCORE_VALUES.SINGLE;
      break;
    case 2:
      baseScore = SCORE_VALUES.DOUBLE;
      break;
    case 3:
      baseScore = SCORE_VALUES.TRIPLE;
      break;
    case 4:
      baseScore = SCORE_VALUES.TETRIS;
      break;
    default:
      return 0;
  }

  // Multiply by level for higher scores at higher levels
  return baseScore * (level + 1);
}

export function calculateLevel(totalLines: number): number {
  return Math.floor(totalLines / LINES_PER_LEVEL);
}

export function getDropSpeed(level: number): number {
  const baseSpeed = 1000;
  const speedDecrease = 50;
  const minSpeed = 100;

  return Math.max(minSpeed, baseSpeed - level * speedDecrease);
}
