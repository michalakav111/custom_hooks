
import { useEffect, useState } from "react";

function useKeyPress(key) {
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === key) {
        setIsPressed(true);
      }
    }

    function handleKeyUp(event) {
      if (event.key === key) {
        setIsPressed(false);
      }
    }

    // האזנה ללחיצה על מקש
    window.addEventListener("keydown", handleKeyDown);

    // האזנה לשחרור המקש
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [key]);

  return isPressed;
}

export default useKeyPress;
