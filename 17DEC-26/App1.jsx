import { useState } from "react";

const App = () => {
  const [color, setColor] = useState("red");

  return (
    <>
      <h1>My Favorite Color : {color}</h1>
      <button onClick={() => setColor("yellow")}>Click here!</button>
    </>
  );
};

export default App;