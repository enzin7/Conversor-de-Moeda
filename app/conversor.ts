const valor: HTMLInputElement = document.getElementById(
  "valor"
) as HTMLInputElement;
const paraMoeda: HTMLSelectElement = document.getElementById(
  "paraMoeda"
) as HTMLSelectElement;
const moedaInicial: HTMLSelectElement = document.getElementById(
  "moeda-inicial"
) as HTMLSelectElement;
const resetarBtn: HTMLButtonElement = document.getElementById(
  "resetar"
) as HTMLButtonElement;

const resultado: HTMLElement = document.getElementById("resultado");

function selectInicial() {
  const sigla: HTMLElement = document.getElementById("rs");

  sigla.textContent = moedaInicial.value;
  converter();
}

function converter() {
  const _valor: number = Number.parseFloat(valor.value);
  const _paraMoeda: string = paraMoeda.value;

  if (_valor === 0) {
    resultado.textContent = `Insira um valor válido`;
    return;
  } else if (paraMoeda.value === "") {
    resultado.textContent = `Escolha a moeda`;
    return;
  } else {
    resultado.textContent = `Convertendo...`;
  }

  const apiurl = `https://v6.exchangerate-api.com/v6/2759982764cc197890048b48/latest/${moedaInicial.value}`;

  fetch(apiurl)
    .then((response) => response.json())
    .then((taxa) => {
      const taxaCambio: number = taxa.conversion_rates[_paraMoeda];
      const valorConvertido: number = _valor * taxaCambio;

      resultado.textContent = `${_paraMoeda} ${valorConvertido.toFixed(2)}`;
    });
}

function resetar() {
  resultado.textContent = "";
}

valor.addEventListener("input", converter);
paraMoeda.addEventListener("change", converter);
moedaInicial.addEventListener("change", selectInicial);
resetarBtn.addEventListener("click", resetar);