
import { useEffect, useRef, useState } from "react";

function useInterval(callback, intervalMs, enabled = true) {
  const [isRunning, setIsRunning] = useState(enabled);
  const callbackRef = useRef(callback);

  // שומר תמיד את הגרסה העדכנית של callback
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // מפעיל או עוצר את ה-interval
  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      callbackRef.current();
    }, intervalMs);

    return () => clearInterval(id);
  }, [isRunning, intervalMs]);

  function start() {
    setIsRunning(true);
  }

  function stop() {
    setIsRunning(false);
  }

  return { start, stop, isRunning };
}

export default useInterval;
