import usePrevious from '../hooks/usePrevious'
import { useState } from 'react';

function Previous() {
  const [count, setCount] = useState(0);

  const previousValue = usePrevious(count);

  return (
    <div>
      <h1>usePrevious</h1>

      <h2>Current value: {count}</h2>
      <h2>Previous value: {previousValue ?? 'None'}</h2>

      <button onClick={() => setCount(prev => prev + 1)}>
        Increase
      </button>
    </div>
  );
}
export default Previous