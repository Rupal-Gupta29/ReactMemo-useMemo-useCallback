import React from "react";

const ExpensiveComponent = React.memo(() => {
  console.log("Expensive component rendered");
  let sum = 0;
  for (let i = 0; i <= 100000000; i++) {
    sum += i;
  }
  return <div>Expensive Component: {sum}</div>;
});

export default ExpensiveComponent;
