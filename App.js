import React from "./react";
import { render } from "./react-dom";
import { useState } from "./react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(10);
  const [name, setName] = useState("raj");

  const h1Style = {
    textAlign: "center",
    userSelect: "none",
    cursor: "pointer",
  };
  return (
    <div className="App">
      <h1
        style={h1Style}
        onClick={() => {
          setCount(count + 1);
        }}
      >
        {count}
      </h1>

      <h1
        style={h1Style}
        onClick={() => {
          setCount2(count2 + 1);
        }}
      >
        {count2}
      </h1>

      <h1 style={h1Style}>{name}</h1>
      <div style={{ textAlign: "center" }}>
        <input id="input  " type="text"  onChange={(e)=> setName(e.target.value)} value={name}/>
      </div>
    </div>
  );
}

render(<App />, document.getElementById("root"));
