import express from "express";

const app = express()
app.use(express.static('public'))

const porta = 3000;

app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`)
})