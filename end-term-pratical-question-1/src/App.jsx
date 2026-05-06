import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <h1 className="count">{count}</h1>

      <div className="buttons">
        <button className="increment" onClick={increment}>
          Increment
        </button>

        <button className="decrement" onClick={decrement}>
          Decrement
        </button>

        <button className="reset" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;