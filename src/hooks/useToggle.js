import { useState } from "react"

function useToggle()
{
   const [value,setvalue]=useState(false)
   function toggle()
   {
    setvalue(prev=> !prev)
   }
   function setTrue()
   {
      setvalue(true)
   }

     function setFalse ()
   {
      setvalue(false)
   }

  return { value, toggle, setTrue, setFalse };   
}
export default useToggle
