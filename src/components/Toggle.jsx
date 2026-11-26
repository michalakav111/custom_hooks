import useToggle from '../hooks/useToggle'

function Toggle() {

  const { value, toggle, setTrue, setFalse } = useToggle();

  return (
    <div>
      <h1>{value ? 'ON' : 'OFF'}</h1>

      <button onClick={toggle}>Toggle</button>

      <button onClick={setTrue}>Set True</button>

      <button onClick={setFalse}>Set False</button>
    </div>
  );
}

export default Toggle;