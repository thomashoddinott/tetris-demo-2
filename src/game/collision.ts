// Collision detection for GRAVEFALL

import type { Tetromino, CellValue, Position } from './types';
import { BOARD_WIDTH, BOARD_HEIGHT } from './constants';

export function checkCollision(
  board: CellValue[][],
  piece: Tetromino,
  offset: Position = { x: 0, y: 0 }
): boolean {
  const { shape, position } = piece;
  const newX = position.x + offset.x;
  const newY = position.y + offset.y;

  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const boardX = newX + x;
        const boardY = newY + y;

        // Check boundaries
        if (boardX < 0 || boardX >= BOARD_WIDTH) {
          return true; // Wall collision
        }

        if (boardY >= BOARD_HEIGHT) {
          return true; // Floor collision
        }

        // Allow piece to start above the board (negative Y)
        if (boardY < 0) {
          continue;
        }

        // Check collision with placed blocks
        if (board[boardY][boardX] !== null) {
          return true;
        }
      }
    }
  }

  return false;
}

export function canMove(
  board: CellValue[][],
  piece: Tetromino,
  direction: 'left' | 'right' | 'down'
): boolean {
  const offset: Position = {
    x: direction === 'left' ? -1 : direction === 'right' ? 1 : 0,
    y: direction === 'down' ? 1 : 0,
  };

  return !checkCollision(board, piece, offset);
}

export function canRotate(
  board: CellValue[][],
  piece: Tetromino,
  newShape: number[][]
): boolean {
  const rotatedPiece: Tetromino = {
    ...piece,
    shape: newShape,
  };

  // Try basic rotation
  if (!checkCollision(board, rotatedPiece)) {
    return true;
  }

  // Try wall kicks (move left/right if rotation fails)
  const wallKicks: Position[] = [
    { x: -1, y: 0 }, // Try left
    { x: 1, y: 0 },  // Try right
    { x: -2, y: 0 }, // Try further left
    { x: 2, y: 0 },  // Try further right
  ];

  for (const kick of wallKicks) {
    if (!checkCollision(board, rotatedPiece, kick)) {
      return true;
    }
  }

  return false;
}

export function lockPieceToBoard(
  board: CellValue[][],
  piece: Tetromino
): CellValue[][] {
  const newBoard = board.map(row => [...row]);
  const { shape, position, type } = piece;

  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const boardY = position.y + y;
        const boardX = position.x + x;

        if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
          newBoard[boardY][boardX] = type;
        }
      }
    }
  }

  return newBoard;
}
