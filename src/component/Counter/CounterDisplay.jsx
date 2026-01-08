const CounterDisplay = ({ value }) => {
  return (
    <p className="text-3xl text-center  font-bold text-yellow-600">
      Counter: <span>{value}</span>
    </p>
  );
};

export default CounterDisplay;
