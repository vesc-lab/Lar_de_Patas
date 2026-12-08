window.addEventListener("load", main);

let form_filtros;
let campo_busca;
let filtro_especie;
let filtro_porte;
let filtro_idade;
let filtro_sexo;
let lista_animais;
let botoes_pagina;
let botao_proxima;

const total_paginas = 3;
let pagina_atual = 1;

function main() {
    form_filtros = document.getElementById("form_filtros");
    campo_busca = document.getElementById("busca");
    filtro_especie = document.getElementById("filtro_especie");
    filtro_porte = document.getElementById("filtro_porte");
    filtro_idade = document.getElementById("filtro_idade");
    filtro_sexo = document.getElementById("filtro_sexo");
    lista_animais = document.getElementById("lista_animais");
    botoes_pagina = document.getElementsByClassName("pagina");
    botao_proxima = document.getElementById("proxima");

    campo_busca.addEventListener("input", buscarAnimais);
    filtro_especie.addEventListener("change", buscarAnimais);
    filtro_porte.addEventListener("change", buscarAnimais);
    filtro_idade.addEventListener("change", buscarAnimais);
    filtro_sexo.addEventListener("change", buscarAnimais);
    form_filtros.addEventListener("submit", function (evento) {
        evento.preventDefault();
    });

    for (let i = 0; i < total_paginas; i++) {
        botoes_pagina[i].addEventListener("click", function (evento) {
            pagina_atual = +(evento.target.textContent);
            atualizarPaginacao();
        });
    }

    botao_proxima.addEventListener("click", function () {
        if (pagina_atual < total_paginas) {
            pagina_atual = pagina_atual + 1;
        }
        atualizarPaginacao();
    });

    buscarAnimais();
}

// Pede ao servidor os animais que combinam com os filtros escolhidos.
// O servidor consulta o banco de dados e devolve a lista.
async function buscarAnimais() {
    // Monta algo como: /api/animais?busca=mel&especie=Gato
    const filtros = new URLSearchParams();
    filtros.set("busca", campo_busca.value);
    filtros.set("especie", filtro_especie.value);
    filtros.set("porte", filtro_porte.value);
    filtros.set("idade", filtro_idade.value);
    filtros.set("sexo", filtro_sexo.value);

    try {
        const resposta = await fetch("/api/animais?" + filtros.toString());
        const animais = await resposta.json();
        mostrarAnimais(animais);
    } catch (erro) {
        lista_animais.textContent = "Não foi possível carregar os animais.";
    }
}

function mostrarAnimais(lista) {
    lista_animais.textContent = "";

    if (lista.length === 0) {
        const mensagem = document.createElement("p");
        mensagem.className = "sem_resultado";
        mensagem.textContent = "Nenhum animal encontrado.";
        lista_animais.appendChild(mensagem);
        return;
    }

    for (const animal of lista) {
        const card = document.createElement("article");
        card.className = "card";

        const foto = document.createElement("img");
        foto.src = animal.imagem;
        foto.alt = animal.nome;

        const nome = document.createElement("h2");
        nome.textContent = animal.nome;

        const info = document.createElement("p");
        info.textContent = animal.especie + " | " + animal.idade + " | " + animal.sexo;

        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = "Ver detalhes";
        botao.addEventListener("click", function () {
            window.location.href = "/ficha.html?id=" + animal.id;
        });

        card.appendChild(foto);
        card.appendChild(nome);
        card.appendChild(info);
        card.appendChild(botao);
        lista_animais.appendChild(card);
    }
}

function atualizarPaginacao() {
    for (let i = 0; i < total_paginas; i++) {
        botoes_pagina[i].classList.remove("ativa");
    }
    botoes_pagina[pagina_atual - 1].classList.add("ativa");
}