const cepInput = document.getElementById("cepUsuario");
const logrInput = document.getElementById("logrUsuario");
const bairroInput = document.getElementById("bairroUsuario");
const cidadeInput = document.getElementById("cidadeUsuario");
const estadoInput = document.getElementById("estadoUsuario");
const numInput = document.getElementById("numUsuario");

cepInput.addEventListener("blur", buscarCep);

function buscarCep() {
    const cep = cepInput.value;

    if (cep.length !== 8) return;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(resposta => resposta.json())
        .then(dados => {
            logrInput.value = dados.logradouro;
            bairroInput.value = dados.bairro;
            cidadeInput.value = dados.localidade;
            estadoInput.value = dados.uf;

            salvarDados();
        })
}

function salvarDados() {
    const dadosUsuario = {
        cep: cepInput.value,
        logr: logrInput.value,
        bairro: bairroInput.value,
        cidade: cidadeInput.value,
        estado: estadoInput.value,
        numero: numInput.value,
    };

    localStorage.setItem("dadosUsuario", JSON.stringify(dadosUsuario));
}

document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", salvarDados);
});

window.addEventListener("load", restaurarDados);

function restaurarDados() {
    const dadosSalvos = localStorage.getItem("dadosUsuario");

    if (!dadosSalvos) return;

    const dados = JSON.parse(dadosSalvos);

    cepInput.value = dados.cep || "";
    logrInput.value = dados.logr || "";
    bairroInput.value = dados.bairro || "";
    cidadeInput.value = dados.cidade || "";
    estadoInput.value = dados.estado || "";
    numInput.value = dados.numero || "";
}

const form = document.getElementById("dadosUsuario");

form.addEventListener("submit", function (event) {
    event.preventDefault();
});

const cep = cepInput.value.replace(/\D/g, "");