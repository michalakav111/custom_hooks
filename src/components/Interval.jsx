
import { useState } from "react";
import useInterval from "../hooks/useInterval";

function Counter() {
  const [count, setCount] = useState(0);

  const { start, stop, isRunning } = useInterval(
    () => setCount(prev => prev + 1),
    1000,
    true
  );

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>

      <p>{isRunning ? "Running" : "Stopped"}</p>
    </div>
  );
}
export default Counter