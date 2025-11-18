(function () {
  const displayEl = document.getElementById("display");
  const historyEl = document.getElementById("history");

  let current = "0";
  let stored = null; // número armazenado
  let operator = null; // operação selecionada
  let waitingForSecond = false;

  function updateDisplay() {
    displayEl.textContent = current;
    historyEl.textContent = operator
      ? stored !== null
        ? `${stored} ${formatOp(operator)}`
        : ""
      : "";
  }

  function formatOp(op) {
    if (op === "+") return "+";
    if (op === "-") return "-";
    if (op === "*") return "×";
    if (op === "/") return "÷";
    if (op === "^") return "^";
    if (op === "root") return "√";
    return op;
  }

  function inputDigit(d) {
    if (waitingForSecond) {
      current = d;
      waitingForSecond = false;
    } else {
      if (current === "0" && d !== ".") current = d;
      else if (d === "." && current.includes(".")) return;
      else current = current + d;
    }
    updateDisplay();
  }

  function handleOperator(nextOp) {
    const inputValue = parseFloat(current);
    if (operator && waitingForSecond) {
      operator = nextOp;
      updateDisplay();
      return;
    }

    if (stored === null) {
      stored = inputValue;
    } else if (operator) {
      const result = performCalculation(operator, stored, inputValue);
      stored = result;
      current = String(result);
    }

    operator = nextOp;
    waitingForSecond = true;
    updateDisplay();
  }

  function performCalculation(op, a, b) {
    if (Number.isNaN(a) || Number.isNaN(b)) return 0;
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b === 0 ? (alert("Divisão por zero"), a) : a / b;
      case "^":
        return Math.pow(a, b);
      case "root":
        return Math.pow(a, 1 / b); // b-ésima raiz de a
      default:
        return b;
    }
  }

  function handleEquals() {
    if (operator == null || stored == null) return;
    const inputValue = parseFloat(current);
    const result = performCalculation(operator, stored, inputValue);
    current = String(result);
    stored = null;
    operator = null;
    waitingForSecond = false;
    updateDisplay();
  }

  function clearAll() {
    current = "0";
    stored = null;
    operator = null;
    waitingForSecond = false;
    updateDisplay();
  }
  function backspace() {
    if (current.length <= 1) current = "0";
    else current = current.slice(0, -1);
    updateDisplay();
  }
  function toggleNeg() {
    if (current === "0") return;
    current = (parseFloat(current) * -1).toString();
    updateDisplay();
  }
  function percent() {
    current = (parseFloat(current) / 100).toString();
    updateDisplay();
  }

  document.querySelectorAll(".btn-num").forEach(b =>
    b.addEventListener("click", e => {
      inputDigit(e.target.textContent);
    })
  );

  document.querySelectorAll("[data-action]").forEach(b =>
    b.addEventListener("click", e => {
      const action = e.target.getAttribute("data-action");
      if (["+", "-", "*", "/", "^", "root"].includes(action))
        handleOperator(action);
      else if (action === "=") handleEquals();
      else if (action === "clear") clearAll();
      else if (action === "back") backspace();
      else if (action === "neg") toggleNeg();
      else if (action === "percent") percent();
    })
  );

  // teclado
  window.addEventListener("keydown", e => {
    if (/^[0-9]$/.test(e.key)) {
      inputDigit(e.key);
      e.preventDefault();
    } else if (e.key === ".") {
      inputDigit(".");
      e.preventDefault();
    } else if (e.key === "Enter" || e.key === "=") {
      handleEquals();
      e.preventDefault();
    } else if (e.key === "Backspace") {
      backspace();
      e.preventDefault();
    } else if (e.key === "Escape") {
      clearAll();
    } else if (e.key === "+") handleOperator("+");
    else if (e.key === "-") handleOperator("-");
    else if (e.key === "*") handleOperator("*");
    else if (e.key === "/") handleOperator("/");
  });

  // inicial
  updateDisplay();
})();
