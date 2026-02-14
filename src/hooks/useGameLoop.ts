// Game loop using requestAnimationFrame for GRAVEFALL

import { useEffect, useRef } from 'react';

interface UseGameLoopOptions {
  callback: () => void;
  interval: number; // milliseconds
  isActive: boolean;
}

export function useGameLoop({ callback, interval, isActive }: UseGameLoopOptions) {
  const callbackRef = useRef(callback);
  const lastTickRef = useRef(0);

  // Update callback ref when it changes
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isActive) {
      return;
    }

    let animationFrameId: number;

    const tick = (timestamp: number) => {
      if (timestamp - lastTickRef.current >= interval) {
        callbackRef.current();
        lastTickRef.current = timestamp;
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [interval, isActive]);
}
