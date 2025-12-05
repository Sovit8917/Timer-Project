import React from "react";
import { useState } from "react";
import Timer from "./Components/Timer";

function App() {
  const [timer, setTimer] = useState([]);
  const [nextId, setNextId] = useState(1);
  const addTimer = () => {
    setTimer((prev) => [...prev, nextId]);
    setNextId((prev) => prev + 1);
  };

  const removeTimer = (id) => {
    setTimer((prev) => prev.filter((timerid) => timerid !== id));
  };
  return (
    <div className="flex">
      <button onClick={addTimer}>Start Timer</button>

      {timer.map((id) => (
        <Timer key={id} id={id} fxn={removeTimer} />
      ))}
    </div>
  );
}

export default App;
