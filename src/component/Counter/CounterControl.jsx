const CounterControls = ({ onIncrease, onDecrease, onReset }) => {
  return (
    <div className="mt-4 flex flex-col gap-4 justify-center md:flex-row">
      <button onClick={onIncrease}>Increase</button>
      <button onClick={onDecrease}>Decrease</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
};

export default CounterControls;
