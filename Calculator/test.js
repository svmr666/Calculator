let display = document.getElementById("display");
let current = "";
let saved = 0;
let operator = "";
function clickNumber(param) {
  current += param;
  display.textContent = current;
}

function add(param) {
  saved = Number(current);
  current = "";
  operator = param;
}

function result() {
  if (operator == "+") {
    sum = saved + Number(current);
    display.textContent = sum;
  } else if (operator == "*") {
    sum = saved * Number(current);
    display.textContent = sum;
  } else if (operator == "/") {
    sum = saved / Number(current);
    display.textContent = sum;
  } else if (operator == "-") {
    sum = saved - Number(current);
    display.textContent = sum;
  }
}

function clearDisplay() {
  display.textContent = 0;
  saved = 0;
  current = "";
}
