import { useState } from "react";
import Child from "./child";

function App() {
  const [count ,setcount] = useState(0)
  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          setcount(count + 1);
        }}
      >
        +
      </button>
      <Child title="this is my first react websete"/>
      <Child title="I want to join the company"/>
    </div>
  );
}

export default App;
