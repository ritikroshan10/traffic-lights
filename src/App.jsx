import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [activeGreen, setActiveGreen] = useState(0);
  const [timer, setTimer] = useState(20);


  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (timer === 0) {
      setActiveGreen((prev) => (prev + 1) % 4);
      setTimer(20);
    }
  }, [timer]);

  const getLightClass = (index) => {
    
    if (index === activeGreen) {
      return {
        red: "off",
        yellow: timer <= 5 ? "on" : "off",
        green: timer > 5 ? "on" : "off",
      };
    }

    const nextGreen = (activeGreen + 1) % 4;

    if (index === nextGreen && timer <= 5) {

      return {
        red: "off",
        yellow: "on",
        green: "off",
      };
    }

    return {
      red: "on",
      yellow: "off",
      green: "off",
    };
  };

  const getTimer = (index) => {
    if (index === activeGreen) {
      return `${timer}s`;
    } else {
      const waitTurns = (index - activeGreen + 4) % 4;
      const totalWait = waitTurns * 20;
      const remaining = totalWait - (20 - timer);
      return `${remaining}s`;
    }
  };

  return (
    <>
      <h2>Traffic Signals</h2>
      <div className="container">
        {[0, 1, 2, 3].map((index) => {
          const light = getLightClass(index);
          return (
            <div key={index} className="signal-box">
              <div className={`light red ${light.red}`}></div>
              <div className={`light yellow ${light.yellow}`}></div>
              <div className={`light green ${light.green}`}></div>
              <p className="timer">{getTimer(index)}</p>
              <p className="label">Direction {index + 1}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
