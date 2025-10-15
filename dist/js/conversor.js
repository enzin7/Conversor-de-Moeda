const valor = document.getElementById("valor");
const paraMoeda = document.getElementById("paraMoeda");
const moedaInicial = document.getElementById("moeda-inicial");
const resetarBtn = document.getElementById("resetar");
const resultado = document.getElementById("resultado");
function selectInicial() {
    const sigla = document.getElementById("rs");
    sigla.textContent = moedaInicial.value;
    converter();
}
function converter() {
    const _valor = Number.parseFloat(valor.value);
    const _paraMoeda = paraMoeda.value;
    if (_valor === 0) {
        resultado.textContent = `Insira um valor válido`;
        return;
    }
    else if (paraMoeda.value === "") {
        resultado.textContent = `Escolha a moeda`;
        return;
    }
    else {
        resultado.textContent = `Convertendo...`;
    }
    const apiurl = `https://v6.exchangerate-api.com/v6/2759982764cc197890048b48/latest/${moedaInicial.value}`;
    fetch(apiurl)
        .then((response) => response.json())
        .then((taxa) => {
        const taxaCambio = taxa.conversion_rates[_paraMoeda];
        const valorConvertido = _valor * taxaCambio;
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
