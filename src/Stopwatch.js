import { useState, useEffect } from "react";

export default function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const toggleTimer = () => {
    setRunning((prev) => !prev);
  };

  const resetTimer = () => {
    setRunning(false);
    setTime(0);
  };

  const displayTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div>
      <h1>Stopwatch</h1>
      <p>Time: {displayTime(time)}</p>
      <div>
        <button onClick={toggleTimer}>{running ? "Stop" : "Start"}</button>
        &nbsp;
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}