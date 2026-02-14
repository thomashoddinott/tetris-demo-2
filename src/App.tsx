// GRAVEFALL - 80s Horror Halloween Tetris

import { useEffect } from 'react';
import { useGameState } from './hooks/useGameState';
import { useGameLoop } from './hooks/useGameLoop';
import { useKeyboard } from './hooks/useKeyboard';
import { GameBoard } from './components/GameBoard';
import { ScorePanel } from './components/ScorePanel';
import { VHSFilter } from './components/VHSFilter';
import './App.css';

function App() {
  const { state, actions, dropSpeed } = useGameState();

  // Game loop - gravity makes pieces fall
  useGameLoop({
    callback: actions.tick,
    interval: dropSpeed,
    isActive: !state.isGameOver && !state.isPaused && state.currentPiece !== null,
  });

  // Keyboard controls
  useKeyboard(
    {
      onLeft: actions.moveLeft,
      onRight: actions.moveRight,
      onDown: actions.moveDown,
      onRotate: actions.rotate,
      onHardDrop: actions.hardDrop,
      onPause: actions.togglePause,
    },
    !state.isGameOver
  );

  // Auto-start game on mount
  useEffect(() => {
    actions.startGame();
  }, [actions]);

  return (
    <div className="app">
      <VHSFilter />

      <div className="game-container">
        <ScorePanel
          score={state.score}
          level={state.level}
          lines={state.lines}
          nextPiece={state.nextPiece}
        />

        <div className="game-area">
          <GameBoard board={state.board} currentPiece={state.currentPiece} />

          {state.isGameOver && (
            <div className="game-over-overlay">
              <h2 className="game-over-title">GAME OVER</h2>
              <p className="final-score">FINAL SCORE: {state.score}</p>
              <button className="restart-button" onClick={actions.startGame}>
                RISE AGAIN
              </button>
            </div>
          )}

          {state.isPaused && !state.isGameOver && (
            <div className="pause-overlay">
              <h2 className="pause-title">PAUSED</h2>
              <p>Press P to continue</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
