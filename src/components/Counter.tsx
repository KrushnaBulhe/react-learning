
import { useState } from "react"

const Counter = () => {
  
  const [count , setCount] = useState<number>(0);

  const Increament = ()=>{setCount((prevCount)=>prevCount+1)}
  const Decreament = ()=>{setCount((prevCount)=>prevCount-1)}

  return (
    <div>
        <h1>Counter application</h1>
        <p>count : {count}</p>
        <button onClick={Increament}>Increament</button>
        <button onClick={Decreament}>Increament</button>
    </div>
  )
}

export default Counter