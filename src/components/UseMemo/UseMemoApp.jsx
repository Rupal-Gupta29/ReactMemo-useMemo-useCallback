import React, { useMemo, useState } from "react";

const UseMemoApp = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(100000000);

  const sum = useMemo(() => {
    let sum = 0;
    console.log("Calculate sum executed");
    for (let i = 0; i <= number; i++) {
      sum += i;
    }
    return sum;
  }, [number]);

  return (
    <div>
      <h1>useMemo Demostration</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Increment Count
      </button>
      <hr />
      <p>Number: {number}</p>
      <button onClick={() => setNumber((prevNum) => prevNum + 1)}>
        Increment Number
      </button>
      <p>Sum: {sum}</p>
    </div>
  );
};

export default UseMemoApp;
