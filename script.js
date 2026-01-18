let display = document.getElementById("display");
let buttons = document.querySelectorAll(".buttons button");

let input = "";

function isOperator(char) {
  return char === "+" || char === "-" || char === "*" || char === "/";
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    let value = buttons[i].innerText;
    let lastChar = input.slice(-1);

    if (value === "C") {
      input = "";
      display.value = "0";
      return;
    }

    if (value === "⌫") {
      input = input.slice(0, -1);
      display.value = input === "" ? "0" : input;
      return;
    }

    if (value === "=") {
      try {
        input = eval(input).toString();
        display.value = input;
      } catch {
        display.value = "Error";
        input = "";
      }
      return;
    }

    if (input === "" && (value === "0" || value === "00")) {
      return;
    }

    if (isOperator(value)) {
      if (input === "") return;

      if (isOperator(lastChar)) {
        input = input.slice(0, -1) + value;
      } else {
        input += value;
      }

      display.value = input;
      return;
    }

    if (value === ".") {
      let parts = input.split(/[\+\-\*\/]/);
      let lastNumber = parts[parts.length - 1];

      if (lastNumber.includes(".")) return;

      if (input === "") {
        input = "0.";
      } else {
        input += ".";
      }

      display.value = input;
      return;
    }

    if (input === "0") {
      input = value;
    } else {
      input += value;
    }

    display.value = input;
  });
}
