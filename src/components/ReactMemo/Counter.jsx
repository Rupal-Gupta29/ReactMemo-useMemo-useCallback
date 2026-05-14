import { useState } from "react";
import ExpensiveComponent from "./ExpensiveComponent";

const Counter = () => {
  const [count, setCount] = useState(0);
  // let obj = { name: "John" };
  console.log("counter rendered");
  return (
    <div>
      <h1>React.memo Demonstration</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Increment
      </button>
      <ExpensiveComponent count={count}></ExpensiveComponent>
    </div>
  );
};

export default Counter;

/*
 IMPORTANT NOTE:
 React.memo() performs SHALLOW COMPARISON on props.

------------------------------------------------------------

1. If we pass `count` as a prop:

   <ExpensiveComponent count={count} />

   - `count` is a primitive value (number)
   - Primitive values are compared by value
   - On every button click, count changes:
     
       oldCount !== newCount

   - Therefore:
     ExpensiveComponent WILL re-render

------------------------------------------------------------

2. If we pass a hard-coded value:

   <ExpensiveComponent count={6} />

   - Value never changes
   - React compares:

       6 === 6  // true

   - Therefore:
     ExpensiveComponent will NOT re-render

------------------------------------------------------------

3. If we pass an object:

   <ExpensiveComponent data={{ value: count }} />

   - A NEW object is created on every render
   - Objects are compared by reference
   - Even if object content looks same,
     references are different:

       oldObject !== newObject

   - Therefore:
     ExpensiveComponent WILL re-render

-----------------------------------------------------------

*/
