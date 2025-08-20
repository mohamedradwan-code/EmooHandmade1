import { useState } from "react";

export function useCalculator() {
  const [currentInput, setCurrentInput] = useState("");
  const [operator, setOperator] = useState("");
  const [previousInput, setPreviousInput] = useState("");
  const [display, setDisplay] = useState("0");

  const handleButtonClick = (value: string) => {
    if (value === "C") {
      setCurrentInput("");
      setOperator("");
      setPreviousInput("");
      setDisplay("0");
    } else if (["+", "-", "×", "÷", "%"].includes(value)) {
      if (currentInput !== "") {
        setPreviousInput(currentInput);
        setOperator(value);
        setCurrentInput("");
      }
    } else if (value === "±") {
      if (currentInput !== "") {
        const newValue = currentInput.startsWith("-") 
          ? currentInput.slice(1) 
          : "-" + currentInput;
        setCurrentInput(newValue);
        setDisplay(newValue);
      }
    } else if (value === "=") {
      if (previousInput !== "" && currentInput !== "" && operator !== "") {
        const prev = parseFloat(previousInput);
        const curr = parseFloat(currentInput);
        let result = 0;

        switch (operator) {
          case "+":
            result = prev + curr;
            break;
          case "-":
            result = prev - curr;
            break;
          case "×":
            result = prev * curr;
            break;
          case "÷":
            result = curr !== 0 ? prev / curr : 0;
            break;
          case "%":
            result = prev % curr;
            break;
        }

        const resultString = result.toString();
        setDisplay(resultString);
        setCurrentInput(resultString);
        setOperator("");
        setPreviousInput("");
      }
    } else if (value === ".") {
      if (currentInput === "") {
        setCurrentInput("0.");
        setDisplay("0.");
      } else if (!currentInput.includes(".")) {
        const newValue = currentInput + ".";
        setCurrentInput(newValue);
        setDisplay(newValue);
      }
    } else {
      // Number input
      const newValue = currentInput === "0" ? value : currentInput + value;
      setCurrentInput(newValue);
      setDisplay(newValue);
    }
  };

  return {
    display,
    handleButtonClick,
  };
}
