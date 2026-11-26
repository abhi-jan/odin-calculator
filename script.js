let leftOperand = null;
let operator = null;
let rightOperand = null;

function add(left, right) {
  return left + right;
}

function subtract(left, right) {
  return left - right;
}

function multiply(left, right) {
  return left * right;
}

function divide(left, right) {
  return left / right;
}

function operate(left,operator, right) {
  if (operator === "+") {
    return add(left, right);
  } else if (operator === "-") {
    return subtract(left, right);
  } else if (operator === "*") {
    return multiply(left, right);
  } else if (operator === "÷") {
    return divide(left, right);
  } else {
    throw new Error(`Unsupported operator: ${operator}`);
  }
}

function findOperatorIndex(expression) {
  for (let index = 1; index < expression.length; index += 1) {
    const character = expression[index];
    if (character === "+" || character === "-" || character === "*" || character === "÷") {
      return index;
    }
  }
  return -1;
}

const output = document.getElementById("output");
const buttons = document.querySelectorAll("button");

let calc = ""

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.id !== "equals") {
      output.textContent += button.textContent;
    }
  });
});

const acButton = document.getElementById("ac");
acButton.addEventListener("click", () => {
  output.textContent = "";
});

const equalsButton = document.getElementById("equals");
equalsButton.addEventListener("click", () => {
  const expression = output.textContent;
  const operatorIndex = findOperatorIndex(expression);

  if (operatorIndex === -1) {
    output.textContent = "Invalid expression";
    return;
  }

  const leftText = expression.slice(0, operatorIndex);
  const rightText = expression.slice(operatorIndex + 1);
  leftOperand = Number(leftText);
  operator = expression[operatorIndex];
  rightOperand = Number(rightText);

  if ( leftText === "" || rightText === "" || !Number.isFinite(leftOperand) ||!Number.isFinite(rightOperand)) {
    output.textContent = "Invalid expression";
    return;
  }

  output.textContent = operate(leftOperand, operator, rightOperand);
});



