
import { useEffect, useRef, useState } from "react";

function useTimeout(callback, delayMs, enabled = true) {
  const [isScheduled, setIsScheduled] = useState(enabled);
  const callbackRef = useRef(callback);
  const timeoutRef = useRef(null);

  // שומר את הגרסה העדכנית של הפונקציה
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  function cancel() {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    setIsScheduled(false);
  }

  function start() {
    clearTimeout(timeoutRef.current);

    setIsScheduled(true);

    timeoutRef.current = setTimeout(() => {
      callbackRef.current();
      timeoutRef.current = null;
      setIsScheduled(false);
    }, delayMs);
  }

  useEffect(() => {
    if (enabled) {
      start();
    }

    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, [enabled, delayMs]);

  return { start, cancel, isScheduled };
}

export default useTimeout;
