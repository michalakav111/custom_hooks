
import useKeyPress from "../hooks/useKeyPress";

function KeyPress() {
  const isEscapePressed = useKeyPress("Escape");

  return (
    <div>
      <h1>Keyboard Detection</h1>

      {isEscapePressed ? (
        <p>Escape is pressed!</p>
      ) : (
        <p>Press Escape on your keyboard</p>
      )}
    </div>
  );
}

export default KeyPress;
