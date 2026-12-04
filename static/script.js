async function searchData(nome) {
    const resposta = await fetch(`/api/${nome}`);
    const dados = await resposta.json();
    return dados;
}

function destacar(indice) {
    baseNavigation[indice].style.backgroundColor='white';
    baseNavigation[indice].style.color='purple';
}

function fillData(dados) {
    nome.textContent = dados.nome;
    imagem.src=`/static/imagens/${dados.imagem}`;
    resumo.textContent = dados.resumo;
    tituloSecao.textContent = dados.secoes[0].titulo;
    descricacaoSecao.textContent = dados.secoes[0].descricao;
    habilidade1.textContent = dados.secoes[0].habilidades[0].titulo + ": " + dados.secoes[0].habilidades[0].descricao;
    habilidade2.textContent = dados.secoes[0].habilidades[1].titulo + ": " + dados.secoes[0].habilidades[1].descricao;
    habilidade3.textContent = dados.secoes[0].habilidades[2].titulo + ": " + dados.secoes[0].habilidades[2].descricao;
    habilidade4.textContent = dados.secoes[0].habilidades[3].titulo + ": " + dados.secoes[0].habilidades[3].descricao;
}

function registerButtons(inicio, fim, lista, radical) {
    for (let i = inicio; i < fim; i++) {
        let botao = document.getElementById(`${radical}${i}`);
        lista.push(botao);
    }
}

function collectData() {

    const dados = {
        nome: formulario.elements["nome"].value,

        imagem: formulario.elements["imagem"].value,

        descricao_imagem: formulario.elements["descricao_imagem"].value,

        resumo: formulario.elements["descricao"].value,

        secoes: [
            {
                titulo: formulario.elements["tituloSecao"].value,

                descricao: formulario.elements["descricaoSecao"].value,

                tipo_lista: formulario.elements["tipoLista"].value,

                habilidades: []
            }
        ]
    };

    for (let i = 0; i < 4; i++) {

        dados.secoes[0].habilidades.push({

            titulo: formulario.elements[`habilidades[${i}][titulo]`].value,

            descricao: formulario.elements[`habilidades[${i}][descricao]`].value

        });

    }

    return dados;
}

async function editar(protagonista) {

    let dados = await searchData(protagonista);

    tituloPainel.textContent = `Painel de Edição - ${dados.nome}`;

    formulario.elements["nome"].value = dados.nome;
    formulario.elements["imagem"].value = dados.imagem;
    formulario.elements["descricao_imagem"].value = dados["descrição_imagem"];;

    formulario.elements["descricao"].value = dados.resumo;

    formulario.elements["tituloSecao"].value = dados.secoes[0].titulo;
    formulario.elements["descricaoSecao"].value = dados.secoes[0].descricao;

    formulario.elements["tipoLista"].value = dados.secoes[0].tipo_lista;

    for (let i = 0; i < 4; i++) {

        formulario.elements[`habilidades[${i}][titulo]`].value =
            dados.secoes[0].habilidades[i].titulo;

        formulario.elements[`habilidades[${i}][descricao]`].value =
            dados.secoes[0].habilidades[i].descricao;

        protagonistaAtual = protagonista;
    }

    painelEdicao.style.display = "block";
}

async function saveData() {
    const dados = collectData();

    const resposta = await fetch(`/api/editar/${protagonistaAtual}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });
}

const caminho = window.location.pathname
const indexNavigation = new Array();
const baseNavigation = new Array();
const navigation = document.getElementById("navigation");

let formulario = document.getElementById("formEdicao");
let tituloPainel = document.getElementById("titulo-painel");
let painelEdicao = document.getElementById("painel");
let nome = document.getElementById("nome");
let imagem = document.getElementById("imagem");
let resumo = document.getElementById("resumo");
let tituloSecao = document.getElementById("tituloSecao");
let descricacaoSecao = document.getElementById("descricaoSecao");
let habilidade1 = document.getElementById("habilidade1");
let habilidade2 = document.getElementById("habilidade2");
let habilidade3 = document.getElementById("habilidade3");
let habilidade4 = document.getElementById("habilidade4");

const protagonistas = [
    "jonathan",
    "joseph",
    "jotaro",
    "josuke",
    "giorno",
    "jolyne"
];

registerButtons(2, 8, baseNavigation, "link");

if (caminho != "/" && caminho != "/editor") {
    destacar(protagonistas.indexOf(caminho.slice(1)));
}


for (let i = 0; i < 6; i++) {
    if (caminho === "/") {
        indexNavigation[i].addEventListener("click", () => searchData(protagonistas[i]));
    } else if (caminho != "/editor") {
        baseNavigation[i].addEventListener("click", () => searchData(protagonistas[i]));
    }
}

if (protagonistas.includes(caminho.slice(1))) {
    searchData(caminho.slice(1)).then(dados => {
        fillData(dados);
    });
}

if (caminho === "/editor") {
    let protagonistaAtual = null;
    const editores = new Array();

    for (let i = 1; i < 7; i++) {
        editores.push(document.getElementById(`editar${i}`));
    }

    for (let i = 0; i < 6; i++) {
        editores[i].addEventListener("click", () => editar(protagonistas[i]));
    }

    document.getElementById('enviar').addEventListener('click', () => saveData())
}