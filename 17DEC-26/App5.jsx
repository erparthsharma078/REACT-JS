import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const handleDecrement = () => {
    if (count <= 0) {
      alert("You can not less than zero");
    } else {
      setCount((prevCount) => prevCount - 1);
    }
  };

  return (
    <>
      <h1>
        <u>Counter App</u>
      </h1>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Increment
      </button>
      <h1>{count}</h1>
      <button onClick={handleDecrement}>Decrement</button>
    </>
  );
}

export default App;