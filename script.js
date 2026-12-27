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

function calculateExpression(expression) {
  let operatorIndex = findOperatorIndex(expression);
  if (operatorIndex === -1) {
    return null;
  }

  const leftText = expression.slice(0, operatorIndex);
  if (leftText === "") {
    return null;
  }

  leftOperand = Number(leftText);
  if (!Number.isFinite(leftOperand)) {
    return null;
  }

  let remainingExpression = expression.slice(operatorIndex);
  while (remainingExpression !== "") {
    operator = remainingExpression[0];
    if (!["+", "-", "*", "÷"].includes(operator)) {
      return null;
    }

    remainingExpression = remainingExpression.slice(1);
    operatorIndex = findOperatorIndex(remainingExpression);
    const rightText =
      operatorIndex === -1
        ? remainingExpression
        : remainingExpression.slice(0, operatorIndex);

    if (rightText === "" || "+-*÷".includes(rightText[0])) {
      return null;
    }

    rightOperand = Number(rightText);
    if (!Number.isFinite(rightOperand)) {
      return null;
    }

    leftOperand = operate(leftOperand, operator, rightOperand);
    remainingExpression = remainingExpression.slice(rightText.length);
  }

  return leftOperand;
}

const output = document.getElementById("output");
const buttons = document.querySelectorAll("button");

let calc = ""

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.id !== "equals") {
      output.textContent += button.textContent;

      const currentOperator = button.textContent;
      if (["+", "-", "*", "÷"].includes(currentOperator)) {
        const operatorCount = (output.textContent.match(/[+\-*÷]/g) || []).length;
        if (operatorCount === 2) {
          const result = calculateExpression(output.textContent.slice(0, -1));
          if (result !== null) {
            output.textContent = `${result}${currentOperator}`;
          }
        }
      }
    }
  });
});

const acButton = document.getElementById("ac");
acButton.addEventListener("click", () => {
  output.textContent = "";
});

const equalsButton = document.getElementById("equals");
equalsButton.addEventListener("click", () => {
  const result = calculateExpression(output.textContent);
  output.textContent = result === null ? "Invalid expression" : String(result);
});



