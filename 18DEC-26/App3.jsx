import { useState } from "react";

const App = () => {
    const [count, setCount] = useState(0);
    const multi = count * 2;

    return (
        <>
            <h1>my Count : {count}</h1>
            <h2>My Multiplication : {multi}</h2>
            <button onClick={() => setCount((currentCount) => currentCount + 1)}>
                Click here!
            </button>
        </>
    );
};

export default App;
