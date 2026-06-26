import { useRef, useState } from "react";

function App() {
  const [secondsPassed, setSecondsPassed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  // const [interval, setIntervalVariable] = useState(0);
  const interval = useRef(0);

  const startClock = () => {
    if (!isRunning) {
      setIsRunning(true);
      let i = setInterval(() => {
        setSecondsPassed((prevSeconds) => prevSeconds + 1);
      }, 1000);
      interval.current = i;
    }
  };
  const stopClock = () => {
    setIsRunning(false);
    clearInterval(interval.current);
  };
  const resetClock = () => {
    setSecondsPassed(0);
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-600  text-black">
      <div className="mb-5">
        <button
          onClick={startClock}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-4"
        >
          Start Clock
        </button>
        <button
          onClick={stopClock}
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded mr-4"
        >
          Stop Clock
        </button>
        <button
          onClick={resetClock}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        >
          Reset Clock
        </button>
      </div>
      <div className="text-9xl">{secondsPassed}</div>
    </div>
  );
}

export default App;
