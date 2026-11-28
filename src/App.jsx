import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);

  const inputNumber = (number) => {
    if (waitingForNumber) {
      setDisplay(number);
      setWaitingForNumber(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  const inputDecimal = () => {
    if (waitingForNumber) {
      setDisplay("0.");
      setWaitingForNumber(false);
      return;
    }

    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const clearCalculator = () => {
    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForNumber(false);
  };

  const deleteNumber = () => {
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const percentage = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "×":
        return a * b;
      case "÷":
        return b === 0 ? "Error" : a / b;
      default:
        return b;
    }
  };

  const chooseOperator = (op) => {
    const currentNumber = parseFloat(display);

    if (firstNumber === null) {
      setFirstNumber(currentNumber);
    } else if (operator) {
      const result = calculate(firstNumber, currentNumber, operator);

      if (result === "Error") {
        setDisplay("Error");
        setFirstNumber(null);
        setOperator(null);
        return;
      }

      setDisplay(String(result));
      setFirstNumber(result);
    }

    setOperator(op);
    setWaitingForNumber(true);
  };

  const handleEquals = () => {
    if (firstNumber === null || operator === null) {
      return;
    }

    const secondNumber = parseFloat(display);
    const result = calculate(firstNumber, secondNumber, operator);

    setDisplay(String(result));
    setFirstNumber(null);
    setOperator(null);
    setWaitingForNumber(true);
  };

  return (
    <div className="calculator">
      <div className="display">
        {display}
      </div>

      <div className="buttons">
        <button className="function" onClick={clearCalculator}>AC</button>
        <button className="function" onClick={deleteNumber}>DEL</button>
        <button className="function" onClick={percentage}>%</button>
        <button className="operator" onClick={() => chooseOperator("÷")}>÷</button>

        <button onClick={() => inputNumber("7")}>7</button>
        <button onClick={() => inputNumber("8")}>8</button>
        <button onClick={() => inputNumber("9")}>9</button>
        <button className="operator" onClick={() => chooseOperator("×")}>×</button>

        <button onClick={() => inputNumber("4")}>4</button>
        <button onClick={() => inputNumber("5")}>5</button>
        <button onClick={() => inputNumber("6")}>6</button>
        <button className="operator" onClick={() => chooseOperator("-")}>−</button>

        <button onClick={() => inputNumber("1")}>1</button>
        <button onClick={() => inputNumber("2")}>2</button>
        <button onClick={() => inputNumber("3")}>3</button>
        <button className="operator" onClick={() => chooseOperator("+")}>+</button>

        <button className="zero" onClick={() => inputNumber("0")}>0</button>
        <button onClick={inputDecimal}>.</button>
        <button className="equals" onClick={handleEquals}>=</button>
      </div>
    </div>
  );
}

export default App;