import express from "express";
import { dbPromise } from "./database/db.js";

const PORTA = process.env.PORT || 3000;
const app = express();

const db = await dbPromise;

app.use(express.json());

app.use(express.static(import.meta.dirname + "/public"));

app.get("/", (req, res) => {
    res.redirect("/login.html");
});

const paginas = ["login", "registro", "adocoes", "sobre", "inicio", "duvidas", "ficha"];

for (const pagina of paginas) {
    app.get("/" + pagina + ".html", (req, res) => {
        res.sendFile(import.meta.dirname + "/public/html/" + pagina + ".html");
    });
}


app.post("/api/login", async (req, res) => {
    const dados = req.body || {};
    const email = String(dados.email || "").trim().toLowerCase();
    const senha = String(dados.senha || "");

    if (email === "" || senha.length < 5) {
        return res.status(400).json({ erro: "Preencha o email e uma senha com 5 ou mais caracteres." });
    }

    const usuario = await db.get("SELECT * FROM usuarios WHERE email = ?", [email]);

    if (!usuario || senha !== usuario.senha) {
        return res.status(401).json({ erro: "Email ou senha errados" });
    }

    res.json({ mensagem: "Login concluído", nome: usuario.nome });
});

app.post("/api/registro", async (req, res) => {
    const dados = req.body || {};
    const nome = String(dados.nome || "").trim();
    const email = String(dados.email || "").trim().toLowerCase();
    const senha = String(dados.senha || "");

    if (nome.length < 3 || !email.includes("@") || senha.length < 5) {
        return res.status(400).json({ erro: "Dados inválidos. Nome: 3+ caracteres, senha: 5+ caracteres, email válido." });
    }

    const jaExiste = await db.get("SELECT id FROM usuarios WHERE email = ?", [email]);
    if (jaExiste) {
        return res.status(409).json({ erro: "Usuário já cadastrado." });
    }

    await db.run(
        "INSERT INTO usuarios (nome, email, senha) VALUES (?,?,?)",
        [nome, email, senha]
    );

    res.status(201).json({ mensagem: "Registro concluído" });
});

app.get("/api/animais", async (req, res) => {
    const { busca, especie, porte, idade, sexo } = req.query;

    let sql = "SELECT * FROM animais WHERE 1 = 1";
    const valores = [];

    if (busca) {
        sql += " AND nome LIKE ?";
        valores.push("%" + busca + "%");
    }
    if (especie) {
        sql += " AND especie = ?";
        valores.push(especie);
    }
    if (porte) {
        sql += " AND porte = ?";
        valores.push(porte);
    }
    if (idade) {
        sql += " AND idade = ?";
        valores.push(idade);
    }
    if (sexo) {
        sql += " AND sexo = ?";
        valores.push(sexo);
    }

    sql += " ORDER BY id";

    const animais = await db.all(sql, valores);
    res.json(animais);
});


app.listen(PORTA, () => {
    console.log("Servidor rodando em http://localhost:" + PORTA);
});