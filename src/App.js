import React,{useState} from "react";
import './App.css'

function App() {
  const [count,setCount] = useState(0);
  return ( 
    <div className="container">
      <h2>Count: <b>{count}</b></h2>
      <br/>
      <button onClick={()=>setCount(count+1)}>Increment Count</button>
      <br/>
      <button onClick={()=>setCount(0)}>Reset</button>
    </div>
  );
}

export default App;