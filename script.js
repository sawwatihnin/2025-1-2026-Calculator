let expression = "";

const display = document.getElementById("display");
const message = document.getElementById("message");

function append(value) {
  // Reset if display was showing 0 or Error
  if (display.textContent === "0" || display.textContent === "Error") {
    expression = value;
  } else {
    expression += value;
  }

  display.textContent = expression;
  message.style.opacity = 0;
}

function calculate() {
  try {
    const result = eval(expression);
    display.textContent = result;
    expression = result.toString();

    if (Number(result) === 2026) {
      message.textContent = "Happy New Year 🎉";
      message.style.opacity = 1;
    }
  } catch {
    display.textContent = "Error";
    expression = "";
    message.style.opacity = 0;
  }
}

function clearAll() {
  expression = "";
  display.textContent = "0";
  message.style.opacity = 0;
}
