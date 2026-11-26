import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
 
import Toggle from './components/toggle'
import CounterWithStep  from './components/CounterWithStep'
import Input from './components/Input'
import Textarea from './components/Textarea'
import Previous from './components/Previous'
import Counter from './components/Counter'
import Timeout from './components/Timeout'
import DocumentTitle from './components/DocumentTitle'
import WindowSize from './components/WindowSize'
import KeyPress from'./components/KeyPress'
function App() {

  return (
    <>
    {/* 1 */}
    <Toggle/>
    {/* 2 */}
    <Counter/>
    {/* 3 */}
    <CounterWithStep/>
    {/* 4 */}
    <Input/>
    {/* 5 */}
<Textarea/>
{/* 6 */}
<Previous/>
{/* 7 */}
<Counter/>
{/* 8 */}
<Timeout/>
{/* 9 */}
<DocumentTitle/>
{/* 10 */}
<WindowSize/>
{/* 11 */}
<KeyPress/>

    </>
  )
    
     
          
}

export default App
