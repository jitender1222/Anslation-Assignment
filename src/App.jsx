import "./App.css";
import Counter from "./component/Counter/Counter";

function App() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <div className="text-xl md:text-4xl">Counter Application Using Hooks</div>
      <Counter />
    </div>
  );
}

export default App;
