import React, { useCallback, useState } from "react";
import ChangeThemeBtn from "./ChangeThemeBtn";

const UseCallbackApp = () => {
  const [theme, setTheme] = useState("light");
  const [count, setCount] = useState(0);

  const handleChangeTheme = useCallback(() => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, [theme]);

  return (
    <div>
      <h1>useCallback Demonstration</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <h3>Theme: {theme}</h3>
      <ChangeThemeBtn handleChangeTheme={handleChangeTheme} />
    </div>
  );
};

export default UseCallbackApp;
