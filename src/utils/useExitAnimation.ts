import { useCallback, useEffect, useRef, useState } from "react";

type ExitAnimationOptions = {
  fallbackDuration?: number;
  onExitComplete: () => void;
};

/**
 * Keeps an element present through its CSS exit transition, with a timeout
 * fallback for browsers that do not dispatch `transitionend`.
 */
export function useExitAnimation({ fallbackDuration = 260, onExitComplete }: ExitAnimationOptions) {
  const [isExiting, setIsExiting] = useState(false);
  const isExitingRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const onExitCompleteRef = useRef(onExitComplete);
  onExitCompleteRef.current = onExitComplete;

  const completeExit = useCallback(() => {
    if (!isExitingRef.current) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    onExitCompleteRef.current();
  }, []);

  const requestExit = useCallback(() => {
    if (isExitingRef.current) return;

    isExitingRef.current = true;
    setIsExiting(true);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      completeExit();
      return;
    }

    timerRef.current = window.setTimeout(completeExit, fallbackDuration);
  }, [completeExit, fallbackDuration]);

  const resetExit = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    isExitingRef.current = false;
    setIsExiting(false);
  }, []);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  return { isExiting, requestExit, completeExit, resetExit };
}
