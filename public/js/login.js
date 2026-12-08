window.addEventListener("load", main)

function main(){
    let form = document.getElementById("form_login")
    form.addEventListener("submit", enviar)
}

async function enviar(evento){
    evento.preventDefault()

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    evento.target.reset();

    if (senha.length < 5 || email == ""){
        alert("Valores com tamanhos incompatíveis aos campos foram inseridos\n\nSenha: 5 ou mais caracteres\nEmail: não pode estar vazio e deve seguir o formato correto")
        return;
    }

    try {
        const resposta = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, senha: senha })
        });
        const dados = await resposta.json();

        if (resposta.ok) {
            alert("Login concluído");
            window.location.href = "/inicio.html";
        } else {
            alert(dados.erro);
        }
    } catch (erro) {
        alert("Não foi possível falar com o servidor. Ele está rodando?");
    }
}