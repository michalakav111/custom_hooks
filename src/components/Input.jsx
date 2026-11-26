

import useInput from '../hooks/useInput'

function Input() {

  const { value, onChange, setValue, reset } = useInput();

  return (
    <div>
         
      <h1>{value}</h1>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Enter your name..."
      />
     <button onClick={reset}>
        Reset
      </button>

      
    </div>
  );
}

export default Input;