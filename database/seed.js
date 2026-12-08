import { dbPromise } from "./db.js";

const usuarios = [
    { nome: "Admin", email: "admin@lardepatas.com", senha: "12345" },
    { nome: "Pedro", email: "pedro@gmail.com", senha: "pedro" },
    { nome: "Lucas", email: "lucas@gmail.com", senha: "lucas" }
];

const animais = [
    {
        nome: "Mel", especie: "Cachorro", raca: "Dachshund", porte: "Pequeno", idade: "Adulto", sexo: "Fêmea",
        imagem: "/imagens/animais/mel.png", cidade: "Garanhuns-PE",
        descricao: "Mel foi acolhida por uma protetora depois de ser encontrada sozinha na rua. Com cuidado e muita paciência, voltou a confiar nas pessoas. Ela adora passeios tranquilos, cochilos perto de quem ama e brinquedos de corda. É uma companheira doce para a rotina."
    },
    {
        nome: "Frajola", especie: "Gato", raca: "Sem raça definida", porte: "Pequeno", idade: "Adulto", sexo: "Macho",
        imagem: "/imagens/animais/Frajola.png", cidade: "Garanhuns-PE",
        descricao: "Frajola é um gatinho curioso e tranquilo. Gosta de observar o movimento da casa, brincar e receber carinho quando se sente à vontade."
    },
    {
        nome: "Lucky", especie: "Cachorro", raca: "Sem raça definida", porte: "Grande", idade: "Adulto", sexo: "Macho",
        imagem: "/imagens/animais/Lucky.png", cidade: "Garanhuns-PE",
        descricao: "Lucky é um cão companheiro que gosta de atividades ao ar livre e de estar perto das pessoas. Precisa de espaço e de uma família disposta a oferecer passeios e atenção."
    },
    {
        nome: "Luna", especie: "Gato", raca: "Sem raça definida", porte: "Pequeno", idade: "Filhote", sexo: "Fêmea",
        imagem: "/imagens/animais/luna.webp", cidade: "Garanhuns-PE",
        descricao: "Luna é uma gatinha filhote, brincalhona e cheia de curiosidade. Está na fase de descobrir o mundo e precisa de um lar seguro e acolhedor."
    },
    {
        nome: "Thor", especie: "Cachorro", raca: "Sem raça definida", porte: "Médio", idade: "Filhote", sexo: "Macho",
        imagem: "/imagens/animais/thor.jpg", cidade: "Garanhuns-PE",
        descricao: "Thor é um filhote cheio de energia. Gosta de brincar e aprender coisas novas. Uma família paciente poderá acompanhá-lo em cada etapa do crescimento."
    },
    {
        nome: "Mingau", especie: "Gato", raca: "Sem raça definida", porte: "Médio", idade: "Idoso", sexo: "Macho",
        imagem: "/imagens/animais/mingau.webp", cidade: "Garanhuns-PE",
        descricao: "Mingau é um gato mais velho, de jeito tranquilo. Procura um ambiente confortável, carinho e uma família que respeite seu ritmo."
    },
    {
        nome: "Bella", especie: "Cachorro", raca: "Sem raça definida", porte: "Médio", idade: "Idoso", sexo: "Fêmea",
        imagem: "/imagens/animais/bella.jpg", cidade: "Garanhuns-PE",
        descricao: "Bella é uma cadela idosa que merece viver com tranquilidade. Gosta de companhia e de momentos de descanso em um cantinho confortável."
    },
    {
        nome: "Nina", especie: "Gato", raca: "Sem raça definida", porte: "Pequeno", idade: "Adulto", sexo: "Fêmea",
        imagem: "/imagens/animais/nina.jpg", cidade: "Garanhuns-PE",
        descricao: "Nina é uma gata adulta que procura um lar responsável. Com tempo, cuidado e carinho, poderá construir uma relação de confiança com sua nova família."
    }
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
        raca    TEXT NOT NULL,
        porte   TEXT NOT NULL,
        idade   TEXT NOT NULL,
        sexo    TEXT NOT NULL,
        imagem  TEXT NOT NULL,
        cidade  TEXT NOT NULL,
        descricao TEXT NOT NULL)`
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
                "INSERT INTO animais (nome, especie, raca, porte, idade, sexo, imagem, cidade, descricao) VALUES (?,?,?,?,?,?,?,?,?)",
                [a.nome, a.especie, a.raca, a.porte, a.idade, a.sexo, a.imagem, a.cidade, a.descricao]
            );
        }
    }
}

await criar_tabelas();
await popular_tabelas();
console.log("Banco populado com sucesso");