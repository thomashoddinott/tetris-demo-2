// Keyboard input handling for GRAVEFALL

import { useEffect, useRef } from 'react';

interface KeyboardActions {
  onLeft: () => void;
  onRight: () => void;
  onDown: () => void;
  onRotate: () => void;
  onHardDrop: () => void;
  onPause: () => void;
}

export function useKeyboard(actions: KeyboardActions, isActive: boolean) {
  const actionsRef = useRef(actions);
  const pressedKeysRef = useRef(new Set<string>());
  const lastMoveTimeRef = useRef(0);

  // DAS (Delayed Auto Shift) settings
  const DAS_DELAY = 170; // milliseconds before repeat starts
  const DAS_REPEAT = 50; // milliseconds between repeats

  useEffect(() => {
    actionsRef.current = actions;
  }, [actions]);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (pressedKeysRef.current.has(e.key)) {
        return; // Already pressed
      }

      pressedKeysRef.current.add(e.key);

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          actionsRef.current.onLeft();
          lastMoveTimeRef.current = Date.now();
          break;

        case 'ArrowRight':
          e.preventDefault();
          actionsRef.current.onRight();
          lastMoveTimeRef.current = Date.now();
          break;

        case 'ArrowDown':
          e.preventDefault();
          actionsRef.current.onDown();
          break;

        case 'ArrowUp':
        case 'x':
        case 'X':
          e.preventDefault();
          actionsRef.current.onRotate();
          break;

        case ' ':
          e.preventDefault();
          actionsRef.current.onHardDrop();
          break;

        case 'p':
        case 'P':
        case 'Escape':
          e.preventDefault();
          actionsRef.current.onPause();
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      pressedKeysRef.current.delete(e.key);
    };

    // DAS repeat handler
    let dasInterval: number;
    const handleDAS = () => {
      const now = Date.now();
      const timeSinceLastMove = now - lastMoveTimeRef.current;

      if (timeSinceLastMove >= DAS_DELAY) {
        if (pressedKeysRef.current.has('ArrowLeft')) {
          actionsRef.current.onLeft();
        }
        if (pressedKeysRef.current.has('ArrowRight')) {
          actionsRef.current.onRight();
        }
      }
    };

    dasInterval = window.setInterval(handleDAS, DAS_REPEAT);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearInterval(dasInterval);
      pressedKeysRef.current.clear();
    };
  }, [isActive]);
}
