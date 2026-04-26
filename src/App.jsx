import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
//import './App.css'
import Button from './components/Button.jsx';
import Count from './components/Count.jsx';

function App() {
 const [count, setCount] = useState(0)

 function incrementcount(){
  setCount(previous => previous+1)
}
function decrementcount(){
  setCount(previous => previous-1)
}
function reset(){
  setCount(0)
}
  return (
    <>
    <div className="flex flex-col h-screen gap-3 items-center justify-center ">
     <div className="bg-emerald-50 p-4 ">
      <Count count={count}/>
      </div>
     <div className="flex gap-3">
      <Button keyword="INCREMENT" onClick={incrementcount} className="bg-green-600 p-2 active:bg-green-300"/>
      <Button keyword="DECREMENT" onClick={decrementcount} className="bg-red-600 p-2 active:bg-red-300"/>
      <Button keyword="RESET" onClick={reset} className="bg-cyan-500 p-2 active:bg-blue-300"/>
     </div></div>
    </>
  )
}

export default App
