import { dbPromise } from "./db.js";

const usuarios = [
    { nome: "Admin", email: "admin@lardepatas.com", senha: "12345" },
    { nome: "Pedro", email: "pedro@gmail.com", senha: "pedro" },
    { nome: "Lucas", email: "lucas@gmail.com", senha: "lucas" }
];

const animais = [
    { nome: "Mel", especie: "Cachorro", porte: "Pequeno", idade: "Adulto", sexo: "Fêmea", imagem: "/imagens/animais/mel.png" },
    { nome: "Frajola", especie: "Gato", porte: "Pequeno", idade: "Adulto", sexo: "Macho", imagem: "/imagens/animais/frajola.png" },
    { nome: "Lucky", especie: "Cachorro", porte: "Grande", idade: "Adulto", sexo: "Macho", imagem: "/imagens/animais/lucky.png" },
    { nome: "Luna", especie: "Gato", porte: "Pequeno", idade: "Filhote", sexo: "Fêmea", imagem: "/imagens/animais/luna.webp" },
    { nome: "Thor", especie: "Cachorro", porte: "Médio", idade: "Filhote", sexo: "Macho", imagem: "/imagens/animais/thor.jpg" },
    { nome: "Mingau", especie: "Gato", porte: "Médio", idade: "Idoso", sexo: "Macho", imagem: "/imagens/animais/mingau.webp" },
    { nome: "Bella", especie: "Cachorro", porte: "Médio", idade: "Idoso", sexo: "Fêmea", imagem: "/imagens/animais/bella.jpg" },
    { nome: "Nina", especie: "Gato", porte: "Pequeno", idade: "Adulto", sexo: "Fêmea", imagem: "/imagens/animais/nina.jpg" }
];

async function criar_tabelas() {
    const db = await dbPromise;

    await db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id    INTEGER PRIMARY KEY AUTOINCREMENT,
        nome  TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha TEXT NOT NULL)`
    );

    await db.run(`CREATE TABLE IF NOT EXISTS animais (
        id      INTEGER PRIMARY KEY AUTOINCREMENT,
        nome    TEXT NOT NULL,
        especie TEXT NOT NULL,
        porte   TEXT NOT NULL,
        idade   TEXT NOT NULL,
        sexo    TEXT NOT NULL,
        imagem  TEXT NOT NULL)`
    );
}

async function popular_tabelas() {
    const db = await dbPromise;

    for (const u of usuarios) {
        await db.run(
            "INSERT OR IGNORE INTO usuarios (nome, email, senha) VALUES (?,?,?)",
            [u.nome, u.email, u.senha]
        );
    }

    const resultado = await db.get("SELECT COUNT(*) AS total FROM animais");
    if (resultado.total === 0) {
        for (const a of animais) {
            await db.run(
                "INSERT INTO animais (nome, especie, porte, idade, sexo, imagem) VALUES (?,?,?,?,?,?)",
                [a.nome, a.especie, a.porte, a.idade, a.sexo, a.imagem]
            );
        }
    }
}

await criar_tabelas();
await popular_tabelas();
console.log("Banco populado com sucesso!");