
import useCounterWithStep from '../hooks/useCounterWithStep'

function CounterWithStep() {

  const { value, inc, dec, reset} = useCounterWithStep();

  return (
    <div>
      <h1>{value}</h1>

      <button onClick={reset}>reset</button>

      <button onClick={dec}> dec+2</button>

      <button onClick={inc}>inc+2</button>
    
    </div>
  );
}

export default CounterWithStep;