let display = document.querySelector("#display");
let current = "";
let saved = 0;
let symbol = "";

function appendToDisplay(param) {
  current += param;
  display.textContent = current;
}

function operator(param) {
  saved = Number(current);
  current = "";
  symbol = param;
}
function result() {
  if (symbol == "+") {
    sum = saved + Number(current);
    display.textContent = sum;
  } else if (symbol == "x") {
    sum = saved * Number(current);
    display.textContent = sum;
  } else if (symbol == "÷") {
    sum = saved / Number(current);
    display.textContent = sum;
  } else if (symbol == "-") {
    sum = saved - Number(current);
    display.textContent = sum;
  } else if (symbol == "%") {
    sum = Number(current) / 100;
    display.textContent = sum;
  }
}
function clearDisplay() {
  display.textContent = 0;
  saved = 0;
  current = "";
}

let clock = document.querySelector(".clock");

function clockNow() {
  let now = new Date();
  let hours = String(now.getHours()).padStart(2, "0");
  let minutes = String(now.getMinutes()).padStart(2, "0");
  clock.textContent = `${hours}:${minutes}`;
}

clockNow();
setInterval(clockNow, 1000);
