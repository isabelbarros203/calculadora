const atual = document.getElementById("current");
const anterior = document.getElementById("previous");
const botoes = document.querySelector(".buttons");

let expressao = "";

botoes.addEventListener("click", (e) => {
  const botao = e.target.closest("button");
  if (!botao) return;

  const { number, operation, action } = botao.dataset;

  if (number !== undefined) {
    expressao += number;
  } else if (operation) {
    expressao += operation === "*" ? "×" : operation === "/" ? "÷" : operation;
  } else if (action === "decimal") {
    expressao += ".";
  } else if (action === "clear") {
    expressao = "";
  } else if (action === "delete") {
    expressao = expressao.slice(0, -1);
  } else if (action === "percent") {
    expressao = String(Number(expressao) / 100);
  } else if (action === "calculate") {
    try {
      const conta = expressao.replaceAll("×", "*").replaceAll("÷", "/");

      expressao = String(Function("return " + conta)());
    } catch {
      expressao = "Erro";
    }
  }

  atual.textContent = expressao || "0";
  anterior.textContent = "";
});
