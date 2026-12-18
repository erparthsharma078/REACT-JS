import { useState } from "react";

const App = () => {
  const [color, setColor] = useState("red");
  return (
    <>
      <h1 style={{ color: color }}>My Favourite Color : {color}</h1>
      <button onClick={() => { setColor("green") }}>Green</button>
      <button onClick={() => { setColor("blue") }}> Blue</button>
      <button onClick={() => { setColor("yellow") }}>Yellow</button>
      <button onClick={() => { setColor("pink") }}> Pink</button>
      <button onClick={() => { setColor("purple") }}>Purple</button>
      <button onClick={() => { setColor("brown") }}> Brown</button>
    </>
  )
}

export default App;