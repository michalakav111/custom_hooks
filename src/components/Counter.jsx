
import useCounter from '../hooks/useCounter'

function Counter() {

  const { value, inc, dec, reset } = useCounter();

  return (
    <div>
      <h1>{value}</h1>

      <button onClick={reset}>reset</button>

      <button onClick={dec}> dec</button>

      <button onClick={inc}>inc</button>
    </div>
  );
}

export default Counter;