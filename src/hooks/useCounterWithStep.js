

import { useState } from "react"

function useCounterWithStep(initial=0,step=2)
{
   const [value,setvalue]=useState(initial)
   function reset()
   {
    setvalue(initial)
   }
   function dec()
   {
      setvalue(prev=>prev-step)
   }

     function inc()
   {
      setvalue(prev=>prev+step)
   }

  return { value, inc, dec, reset };   
}
export default useCounterWithStep
