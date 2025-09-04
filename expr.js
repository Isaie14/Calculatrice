import { Parser } from "./node_modules/expr-eval/dist/index.mjs";
const grid = document.querySelector(".grid");
const screen = document.getElementById("screen");
const deleteButton = document.getElementById("delete");
const clearButton = document.getElementById("clear");
const equalButton = document.getElementById("equal");
const parser = new Parser();
const resultDisplay = document.querySelector(".result");
const historiqueDisplay = document.querySelector(".list-hist");
const listResult = document.getElementById("list-result");
const historiqueBtn = document.getElementById("historique");
const close = document.getElementById("close-historique");
grid.addEventListener("click", function (e) {
  if (e.target.classList.contains("input")) {
    if (screen.textContent === "0") {
      screen.textContent = ""; // Clear the initial zero
    }
    screen.textContent += e.target.textContent;
  }
});

function deleteInput() {
  screen.textContent = screen.textContent.slice(0, -1);
  if (screen.textContent === "") {
    screen.textContent = "0";
  }
}

function clearScreen() {
  screen.textContent = "0";
}
function result() {
  let expr = screen.textContent.replaceAll("x", "*");
  expr = expr.trim();
  try {
    const res = parser.evaluate(expr);
    screen.textContent = res;
    resultDisplay.textContent = res;
    addIntoHistorique(expr + " = " + res);
  } catch (error) {
    screen.textContent = "Erreur";
    console.error("Erreur d'évaluation de l'expression :", error);
  }
}
function addIntoHistorique(hist) {
  const data = JSON.parse(localStorage.getItem("data")) || [];
  data.push(hist);
  localStorage.setItem("data", JSON.stringify(data));
  loadHistorique();
}

function loadHistorique() {
  const data = JSON.parse(localStorage.getItem("data")) || [];
  listResult.innerHTML = "";
  data.forEach((h) => {
    listResult.innerHTML += `<li>${h}</li>`;
  });
}

// Charger l’historique au démarrage
loadHistorique();

document.addEventListener("keydown", function (e) {
  const key = e.key;
  if (key === " ") {
    e.preventDefault();
    return;
  }
  if (
    !isNaN(key) ||
    key === "." ||
    ["/", "*", "-", "+", "%", "(", ")"].includes(key)
  ) {
    if (screen.textContent === "0") {
      screen.textContent = ""; // Clear the initial zero
    }
    screen.textContent += e.key;
  } else if (key === "Backspace") {
    deleteInput();
  } else if (key === "Enter") {
    result();
  } else if (key === "Escape") {
    clearScreen();
  }
});

deleteButton.addEventListener("click", deleteInput);
clearButton.addEventListener("click", clearScreen);
equalButton.addEventListener("click", result);
historiqueBtn.addEventListener("click", () =>
  historiqueDisplay.classList.toggle("hidden")
);
close.addEventListener("click", () =>
  historiqueDisplay.classList.toggle("hidden")
);
