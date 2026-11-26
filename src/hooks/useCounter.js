

import { useState } from "react"

function useCounter(initial=0)
{
   const [value,setvalue]=useState(initial)
   function reset()
   {
    setvalue(initial)
   }
   function dec()
   {
      setvalue(prev=>prev-1)
   }

     function inc()
   {
      setvalue(prev=>prev+1)
   }

  return { value, inc, dec, reset };   
}
export default useCounter
