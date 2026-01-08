import { useState } from "react";
import CounterDisplay from "./CounterDisplay";
import CounterControls from "./CounterControl";

const Counter = () => {
  const [value, setValue] = useState(0);

  const increase = () => setValue((prev) => prev + 1);
  const decrease = () =>
    value > 0
      ? setValue((prev) => prev - 1)
      : alert(`Value can't go below  ${value}`);
  const reset = () =>
    value > 0 ? setValue(0) : alert("value is already reset");

  return (
    <div className="mt-10 flex flex-col items-center">
      <CounterDisplay value={value} />
      <CounterControls
        value={value}
        onIncrease={increase}
        onDecrease={decrease}
        onReset={reset}
      />
    </div>
  );
};

export default Counter;
