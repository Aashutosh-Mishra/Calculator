import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [input, setInput] = useState("121");
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const calculateResult = (input) => {
    try {
      const operators = ["+", "-", "*", "/", "%"];
      let operator = null;
      for (let i = 0; i < input.length; i++) {
        if (operators.includes(input[i])) {
          operator = input[i];
          break;
        }
      }
      if (!operator) {
        setInput(parseFloat(input).toString());
        return;
      }
      const [operand1, operand2] = input.split(operator).map(parseFloat);
      let result;
      switch (operator) {
        case "+":
          result = operand1 + operand2;
          break;
        case "-":
          result = operand1 - operand2;
          break;
        case "*":
          result = operand1 * operand2;
          break;
        case "/":
          result = operand1 / operand2;
          break;
        case "%":
          result = operand1 % operand2;
          break;
        default:
          throw new Error("Invalid operator");
      }
      setInput(result.toString());
    } catch (error) {
      setInput("Invalid Input");
      return;
    }
  };
  const handleButtonClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "<") {
      setInput(input.slice(0, -1));
    } else if (value === "=") {
      calculateResult(input);
      // try{
      // setInput(eval(input).toString());
      // }catch(error){
      //   setInput("Invalid Input");
      // }
    } else {
      setInput((preValue) => preValue + value);
    }
  };

  return (
    <>
      <h2 className="main-heading">Calculator</h2>
      <div className="theme-toggle">
        <label className="switch">
          <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} />
          <span className="slider round"></span>
        </label>
        <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
      </div>

      <div className={`container ${darkMode ? "dark-mode" : ""}`}>
        <div className="calc">
          <h1 id="input">{input}</h1>
          <div>
            <button className="clear" onClick={() => handleButtonClick("C")}>
              C
            </button>
            <button className="clear" onClick={() => handleButtonClick("<")}>
              &lt;
            </button>
            <button className="operator" onClick={() => handleButtonClick("%")}>
              %
            </button>
            <button className="operator" onClick={() => handleButtonClick("/")}>
              /
            </button>
          </div>
          <div>
            <button className="number"onClick={() => handleButtonClick("7")}>7</button>
            <button className="number"onClick={() => handleButtonClick("8")}>8</button>
            <button className="number"onClick={() => handleButtonClick("9")}>9</button>
            <button className="operator" onClick={() => handleButtonClick("*")}>
              *
            </button>
          </div>
          <div>
            <button className="number"onClick={() => handleButtonClick("4")}>4</button>
            <button className="number"onClick={() => handleButtonClick("5")}>5</button>
            <button className="number"onClick={() => handleButtonClick("6")}>6</button>
            <button className="operator" onClick={() => handleButtonClick("-")}>
              -
            </button>
          </div>
          <div>
            <button className="number"onClick={() => handleButtonClick("1")}>1</button>
            <button className="number"onClick={() => handleButtonClick("2")}>2</button>
            <button className="number"onClick={() => handleButtonClick("3")}>3</button>
            <button className="operator" onClick={() => handleButtonClick("+")}>
              +
            </button>
          </div>
          <div>
            <button className="number"onClick={() => handleButtonClick("0")}>0</button>
            <button className="number"onClick={() => handleButtonClick("00")}>00</button>
            <button className="number"onClick={() => handleButtonClick(".")}>.</button>
            <button className="equal" onClick={() => handleButtonClick("=")}>=</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
