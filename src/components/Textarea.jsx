


import useTextarea from '../hooks/useTextarea'

function Textarea() {

  const { value, onChange, setValue, reset } = useTextarea();

  return (
    <div>
         
      <h1>{value}</h1>

      <input
        type="textarea"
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

export default Textarea;