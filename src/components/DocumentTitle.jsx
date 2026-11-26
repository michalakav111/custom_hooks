
import { useState } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";

function DocumentTitle() {
  const [count, setCount] = useState(0);

  useDocumentTitle(`You clicked ${count} times`);

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(prev => prev + 1)}>
        Click me
      </button>
    </div>
  );
}

export default DocumentTitle;
