

import { useState } from "react"

function usTextarea(initial=' ')
{
   const [value,setvalue]=useState(initial)
   function reset()
   {
    setvalue(initial)
   }
   function onChange(e)
   {
     setvalue(e.target.value);

   }

     function reset()
   {
      setvalue(initial)
   }

  return  { value, onChange, setvalue, reset };   
}
export default usTextarea
