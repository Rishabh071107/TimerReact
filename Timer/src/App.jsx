import React, { useState, useEffect } from 'react';
import './App.css'
function App() {
  const [count, setCount] = useState(0);
  const[delay,setDelay]=useState(1000);
  const[isRunning,setIsRunning]=useState(true);
  useEffect(() => {
    if(!isRunning){
      return;
    }
    const timer = setInterval(() => {
      setCount(prev => prev + 1);
    }, delay);

  
    return () => clearInterval(timer);
}, [delay, isRunning]);




  return (
    <>
  <h1 className='hea'>Timer ⏲️</h1>
  
  <h1 className='timer'>Time: {count}</h1>
  <input type='number' value={delay} placeholder='enter the number' onChange={(e)=>{setDelay(e.target.value)}}></input>
  <button onClick={() => setIsRunning(!isRunning)}>{isRunning ? "pause" : "resume"}</button>

</>
);
}

export default App;