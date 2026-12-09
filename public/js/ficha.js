window.addEventListener("DOMContentLoaded", carregarFicha);

async function carregarFicha() {
    const artigo = document.getElementById("pet");
    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    // Verifica apenas se o ID veio vazio na URL
    if (!id) {
        mostrarErro(artigo, "Animal não informado. Volte à página de adoções e escolha um perfil.");
        return;
    }

    try {
        const resposta = await fetch("/api/animais");
        if (!resposta.ok) {
            throw new Error("Erro ao buscar dados no servidor.");
        }

        const animais = await resposta.json();
        const animal = animais.find(a => String(a.id) === id);

        if (!animal) {
            throw new Error("Animal não encontrado.");
        }

        document.title = `${animal.nome} | Lar de Patas`;
        artigo.replaceChildren();

        // Cria a área da foto
        const divFoto = document.createElement("div");
        divFoto.className = "pet-foto";
        
        const imagem = document.createElement("img");
        imagem.src = animal.imagem;
        imagem.alt = `Foto de ${animal.nome}`;
        divFoto.appendChild(imagem);

        // Cria a área das informações
        const divInfo = document.createElement("div");
        divInfo.className = "pet-nome";

        const titulo = document.createElement("h1");
        titulo.textContent = `Oi, eu sou ${animal.nome}!`;

        const resumo = document.createElement("p");
        resumo.className = "pet-resumo";
        resumo.textContent = `${animal.sexo} | ${animal.raca} | ${animal.idade} | Porte ${animal.porte} | ${animal.cidade}`;

        const botao = document.createElement("a");
        botao.className = "botao";
        botao.href = "/login.html";
        botao.textContent = `Tenho interesse em ${animal.nome} ♡`;

        const subtitulo = document.createElement("h2");
        subtitulo.textContent = "SAIBA MAIS SOBRE O PET!";

        const descricao = document.createElement("p");
        descricao.textContent = animal.descricao;

        const voltar = document.createElement("a");
        voltar.className = "link-voltar";
        voltar.href = "/adocoes.html";
        voltar.textContent = "← Voltar para adoções";

        divInfo.append(titulo, resumo, botao, subtitulo, descricao, voltar);
        artigo.append(divFoto, divInfo);
        
    } catch (erro) {
        mostrarErro(artigo, erro.message || "Não foi possível carregar a ficha do animal.");
    }
}

function mostrarErro(elemento, mensagem) {
    elemento.replaceChildren();
    
    const aviso = document.createElement("p");
    aviso.className = "status erro";
    aviso.textContent = mensagem;
    
    const voltar = document.createElement("a");
    voltar.href = "/adocoes.html";
    voltar.textContent = "Voltar para adoções";
    
    elemento.append(aviso, voltar);
}