
import { useState } from "react";
import useTimeout from "../hooks/useTimeout";

function Timeout() {
  const [message, setMessage] = useState("");

  const { start, cancel, isScheduled } = useTimeout(
    () => setMessage("Time is up!"),
    3000,
    false
  );

  return (
    <div>
      <button onClick={start}>Start Timer</button>
      <button onClick={cancel}>Cancel Timer</button>

      <p>{message}</p>
      <p>{isScheduled ? "Scheduled" : "Not scheduled"}</p>
    </div>
  );
}

export default Timeout;
