import { useState } from "react"

function State() {
    const [count,setCount]=useState(0)
  return (
    <div>
        <h2>{count}</h2>
        <button onClick={()=>{setCount(count+1)}}>Click to Add</button>
    </div>
  )
}

export default State


// useState --> special function aka Hook