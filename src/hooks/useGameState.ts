// Main game state management hook for GRAVEFALL

import { useReducer, useCallback, useMemo } from 'react';
import type { GameState, GameAction, Tetromino } from '../game/types';
import { BOARD_WIDTH, BOARD_HEIGHT } from '../game/constants';
import { getTetrominoShape, getRandomTetrominoType, getNextRotation } from '../game/tetrominos';
import { checkCollision, canMove, lockPieceToBoard } from '../game/collision';
import { clearLines, calculateLevel, getDropSpeed } from '../game/scoring';

const createEmptyBoard = () =>
  Array(BOARD_HEIGHT)
    .fill(null)
    .map(() => Array(BOARD_WIDTH).fill(null));

const initialState: GameState = {
  board: createEmptyBoard(),
  currentPiece: null,
  nextPiece: getRandomTetrominoType(),
  score: 0,
  level: 0,
  lines: 0,
  isGameOver: false,
  isPaused: false,
};

function spawnPiece(type: string): Tetromino {
  const shape = getTetrominoShape(type as any);
  return {
    ...shape,
    position: { x: Math.floor(BOARD_WIDTH / 2) - 1, y: -2 },
    rotation: 0,
  };
}

function gameReducer(state: GameState, action: GameAction): GameState {
  if (state.isGameOver || state.isPaused) {
    if (action.type === 'START_GAME') {
      return {
        ...initialState,
        currentPiece: spawnPiece(initialState.nextPiece),
        nextPiece: getRandomTetrominoType(),
      };
    }
    if (action.type === 'PAUSE_GAME') {
      return { ...state, isPaused: !state.isPaused };
    }
    return state;
  }

  switch (action.type) {
    case 'START_GAME': {
      return {
        ...initialState,
        currentPiece: spawnPiece(initialState.nextPiece),
        nextPiece: getRandomTetrominoType(),
      };
    }

    case 'SPAWN_PIECE': {
      const newPiece = spawnPiece(action.payload);

      // Check if spawn position is blocked (game over)
      if (checkCollision(state.board, newPiece)) {
        return { ...state, isGameOver: true };
      }

      return {
        ...state,
        currentPiece: newPiece,
        nextPiece: getRandomTetrominoType(),
      };
    }

    case 'MOVE_LEFT': {
      if (!state.currentPiece) return state;

      if (canMove(state.board, state.currentPiece, 'left')) {
        return {
          ...state,
          currentPiece: {
            ...state.currentPiece,
            position: {
              ...state.currentPiece.position,
              x: state.currentPiece.position.x - 1,
            },
          },
        };
      }
      return state;
    }

    case 'MOVE_RIGHT': {
      if (!state.currentPiece) return state;

      if (canMove(state.board, state.currentPiece, 'right')) {
        return {
          ...state,
          currentPiece: {
            ...state.currentPiece,
            position: {
              ...state.currentPiece.position,
              x: state.currentPiece.position.x + 1,
            },
          },
        };
      }
      return state;
    }

    case 'MOVE_DOWN': {
      if (!state.currentPiece) return state;

      if (canMove(state.board, state.currentPiece, 'down')) {
        return {
          ...state,
          currentPiece: {
            ...state.currentPiece,
            position: {
              ...state.currentPiece.position,
              y: state.currentPiece.position.y + 1,
            },
          },
        };
      }
      return state;
    }

    case 'ROTATE': {
      if (!state.currentPiece) return state;

      const nextRotation = getNextRotation(
        state.currentPiece.type,
        state.currentPiece.rotation
      );
      const rotatedShape = getTetrominoShape(state.currentPiece.type, nextRotation);

      const rotatedPiece: Tetromino = {
        ...state.currentPiece,
        shape: rotatedShape.shape,
        rotation: nextRotation,
      };

      // Try rotation with wall kicks
      if (!checkCollision(state.board, rotatedPiece)) {
        return { ...state, currentPiece: rotatedPiece };
      }

      // Try wall kicks
      const kicks = [{ x: -1, y: 0 }, { x: 1, y: 0 }, { x: -2, y: 0 }, { x: 2, y: 0 }];
      for (const kick of kicks) {
        const kickedPiece = {
          ...rotatedPiece,
          position: {
            x: rotatedPiece.position.x + kick.x,
            y: rotatedPiece.position.y + kick.y,
          },
        };
        if (!checkCollision(state.board, kickedPiece)) {
          return { ...state, currentPiece: kickedPiece };
        }
      }

      return state;
    }

    case 'HARD_DROP': {
      if (!state.currentPiece) return state;

      let dropDistance = 0;
      let testPiece = { ...state.currentPiece };

      while (canMove(state.board, testPiece, 'down')) {
        testPiece = {
          ...testPiece,
          position: { ...testPiece.position, y: testPiece.position.y + 1 },
        };
        dropDistance++;
      }

      const droppedPiece = {
        ...state.currentPiece,
        position: { ...state.currentPiece.position, y: state.currentPiece.position.y + dropDistance },
      };

      const newBoard = lockPieceToBoard(state.board, droppedPiece);
      const clearResult = clearLines(newBoard, state.level);
      const newLines = state.lines + clearResult.linesCleared;
      const newLevel = calculateLevel(newLines);

      return {
        ...state,
        board: clearResult.board,
        currentPiece: null,
        score: state.score + clearResult.score + dropDistance * 2,
        lines: newLines,
        level: newLevel,
      };
    }

    case 'TICK': {
      if (!state.currentPiece) {
        // Spawn next piece
        const newPiece = spawnPiece(state.nextPiece);
        if (checkCollision(state.board, newPiece)) {
          return { ...state, isGameOver: true };
        }
        return {
          ...state,
          currentPiece: newPiece,
          nextPiece: getRandomTetrominoType(),
        };
      }

      // Try to move down
      if (canMove(state.board, state.currentPiece, 'down')) {
        return {
          ...state,
          currentPiece: {
            ...state.currentPiece,
            position: {
              ...state.currentPiece.position,
              y: state.currentPiece.position.y + 1,
            },
          },
          score: state.score + 1, // Soft drop score
        };
      }

      // Lock piece and clear lines
      const newBoard = lockPieceToBoard(state.board, state.currentPiece);
      const clearResult = clearLines(newBoard, state.level);
      const newLines = state.lines + clearResult.linesCleared;
      const newLevel = calculateLevel(newLines);

      return {
        ...state,
        board: clearResult.board,
        currentPiece: null,
        score: state.score + clearResult.score,
        lines: newLines,
        level: newLevel,
      };
    }

    case 'PAUSE_GAME': {
      return { ...state, isPaused: !state.isPaused };
    }

    case 'GAME_OVER': {
      return { ...state, isGameOver: true };
    }

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const startGame = useCallback(() => {
    dispatch({ type: 'START_GAME' });
  }, []);

  const moveLeft = useCallback(() => {
    dispatch({ type: 'MOVE_LEFT' });
  }, []);

  const moveRight = useCallback(() => {
    dispatch({ type: 'MOVE_RIGHT' });
  }, []);

  const moveDown = useCallback(() => {
    dispatch({ type: 'MOVE_DOWN' });
  }, []);

  const rotate = useCallback(() => {
    dispatch({ type: 'ROTATE' });
  }, []);

  const hardDrop = useCallback(() => {
    dispatch({ type: 'HARD_DROP' });
  }, []);

  const tick = useCallback(() => {
    dispatch({ type: 'TICK' });
  }, []);

  const togglePause = useCallback(() => {
    dispatch({ type: 'PAUSE_GAME' });
  }, []);

  const actions = useMemo(
    () => ({
      startGame,
      moveLeft,
      moveRight,
      moveDown,
      rotate,
      hardDrop,
      tick,
      togglePause,
    }),
    [startGame, moveLeft, moveRight, moveDown, rotate, hardDrop, tick, togglePause]
  );

  return {
    state,
    actions,
    dropSpeed: getDropSpeed(state.level),
  };
}
