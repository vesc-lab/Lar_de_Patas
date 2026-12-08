window.addEventListener("load", main)

function main(){
    let form = document.getElementById("form_registro")
    form.addEventListener("submit", enviar)
}

async function enviar(evento){
    evento.preventDefault()

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const senha = document.getElementById("senha")
    const senha_repetida = document.getElementById("repetir_senha");

    if (nome.value.length < 3 || email.value === "" || senha.value.length < 5 || senha_repetida.value.length < 5){
        alert("Valores com tamanhos incompatíveis aos campos foram inseridos\n\nNome: 3 ou mais caracteres\nSenha: 5 ou mais caracteres\nEmail: não pode estar vazio e deve seguir o formato correto")
        evento.target.reset();
        return;
    }

    if (senha.value !== senha_repetida.value){
        senha.value = "";
        senha_repetida.value = "";
        alert("Digite nos campos 'senha' e 'repetir senha' valores iguais")
        return;
    }

    try {
        const resposta = await fetch("/api/registro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nome: nome.value,
                email: email.value,
                senha: senha.value
            })
        });
        const dados = await resposta.json();

        evento.target.reset();

        if (resposta.ok) {
            alert("Registro concluído");
            window.location.href = "/inicio.html";
        } else {
            alert(dados.erro);
        }
    } catch (erro) {
        alert("Não foi possível falar com o servidor. Ele está rodando?");
    }
}