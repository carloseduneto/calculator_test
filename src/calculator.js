// src/calculator.js
function calculate(op, a, b) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? null : a / b;
    case "^":
      return Math.pow(a, b);
    case "root":
      return Math.pow(a, 1 / b);
    default:
      return null;
  }
}

module.exports = { calculate };
