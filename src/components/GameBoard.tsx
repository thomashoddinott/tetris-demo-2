// Main game board component for GRAVEFALL

import type { CellValue, Tetromino } from '../game/types';
import { BOARD_WIDTH, BOARD_HEIGHT, COLORS } from '../game/constants';
import './GameBoard.css';

interface GameBoardProps {
  board: CellValue[][];
  currentPiece: Tetromino | null;
}

export function GameBoard({ board, currentPiece }: GameBoardProps) {
  // Create a merged board with current piece
  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);

    // Add current piece to display board
    if (currentPiece) {
      const { shape, position, type } = currentPiece;
      for (let y = 0; y < shape.length; y++) {
        for (let x = 0; x < shape[y].length; x++) {
          if (shape[y][x]) {
            const boardY = position.y + y;
            const boardX = position.x + x;
            if (
              boardY >= 0 &&
              boardY < BOARD_HEIGHT &&
              boardX >= 0 &&
              boardX < BOARD_WIDTH
            ) {
              displayBoard[boardY][boardX] = type;
            }
          }
        }
      }
    }

    return displayBoard;
  };

  const displayBoard = renderBoard();

  return (
    <div className="game-board-container">
      <div className="game-board">
        {displayBoard.map((row, y) =>
          row.map((cell, x) => (
            <div
              key={`${y}-${x}`}
              className={`cell ${cell ? 'filled' : 'empty'}`}
              style={{
                backgroundColor: cell ? COLORS[cell] : 'transparent',
              }}
            >
              {cell && <div className="block-inner" />}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
