# Ex04 Simple Calculator - React Project
## Date:27-11-2026
## Name : Aathishwaran K
## Reg No :212225040006

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

App.jsx
```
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
```
App.css
```* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Arial, sans-serif;
  background: #1a1a1a;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calculator {
  width: 360px;
  padding: 20px;
  background: #222;
  border-radius: 25px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.display {
  width: 100%;
  height: 100px;
  background: #111;
  color: white;
  border-radius: 15px;
  margin-bottom: 20px;
  padding: 20px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  font-size: 40px;
  font-weight: bold;
  overflow: hidden;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

button {
  height: 65px;
  border: none;
  border-radius: 15px;
  background: #333;
  color: white;
  font-size: 22px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.15s;
}

button:hover {
  background: #444;
  transform: scale(1.03);
}

button:active {
  transform: scale(0.95);
}

.function {
  background: #555;
}

.function:hover {
  background: #666;
}

.operator {
  background: #ff9500;
}

.operator:hover {
  background: #ffaa33;
}

.equals {
  background: #2196f3;
}

.equals:hover {
  background: #42a5f5;
}

.zero {
  grid-column: span 2;
}
```
index.css
```
html,
body,
#root {
  width: 100%;
  height: 100%;
}
```

## OUTPUT

![alt text](<Screenshot 2026-11-27 160735.png>)
## RESULT
The program for developing a simple calculator in React.js is executed successfully.
