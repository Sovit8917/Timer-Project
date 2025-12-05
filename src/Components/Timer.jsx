import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

function Timer(props) {
    const [second, setSecond] = useState(0)
    useEffect(()=>{
        console.log(`Timer ${props.id} started`);
        const Interval = setInterval(() => {
            setSecond((prev)=>prev+1)
        }, 1000);
       return()=>{
        clearInterval(Interval)
        console.log(`Timer ${props.id} cleared`);
        
       } 
    },[props.id])
  return (
    <div style={{display:'flex',justifyContent:'center', alignItems:'center', border: '1px solid', padding:'8px 30px', margin:'8px', borderRadius:'4px'}}>
        <h2>Timer {props.id} : {second}seconds</h2>
        <button onClick={()=>{
            props.fxn(props.id)
        }}>Remove Timer</button>
    </div>
  )
}

export default Timer