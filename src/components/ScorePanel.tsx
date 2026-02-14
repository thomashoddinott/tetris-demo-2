// Score panel component for GRAVEFALL

import type { TetrominoType } from '../game/types';
import { getTetrominoShape } from '../game/tetrominos';
import { COLORS } from '../game/constants';
import './ScorePanel.css';

interface ScorePanelProps {
  score: number;
  level: number;
  lines: number;
  nextPiece: TetrominoType;
}

export function ScorePanel({ score, level, lines, nextPiece }: ScorePanelProps) {
  const nextPieceShape = getTetrominoShape(nextPiece);

  return (
    <div className="score-panel">
      <h1 className="game-title">GRAVEFALL</h1>

      <div className="stat-group">
        <div className="stat">
          <span className="stat-label">SCORE</span>
          <span className="stat-value">{score.toString().padStart(6, '0')}</span>
        </div>

        <div className="stat">
          <span className="stat-label">LEVEL</span>
          <span className="stat-value">{level}</span>
        </div>

        <div className="stat">
          <span className="stat-label">LINES</span>
          <span className="stat-value">{lines}</span>
        </div>
      </div>

      <div className="next-piece-container">
        <span className="stat-label">NEXT</span>
        <div className="next-piece-preview">
          {nextPieceShape.shape.map((row, y) => (
            <div key={y} className="preview-row">
              {row.map((cell, x) => (
                <div
                  key={x}
                  className={`preview-cell ${cell ? 'filled' : 'empty'}`}
                  style={{
                    backgroundColor: cell ? COLORS[nextPiece] : 'transparent',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="controls-hint">
        <p>← → MOVE</p>
        <p>↑ ROTATE</p>
        <p>↓ SOFT DROP</p>
        <p>SPACE HARD DROP</p>
        <p>P PAUSE</p>
      </div>
    </div>
  );
}
