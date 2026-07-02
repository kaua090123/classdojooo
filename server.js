const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Banco de dados temporário na memória para testar rápido
let alunos = [
    { id: 1, nome: "Lucas Silva", medalhas: 5, avatar: "🚀" },
    { id: 2, nome: "Beatriz Santos", medalhas: 8, avatar: "🌍" },
    { id: 3, nome: "Gabriel Costa", medalhas: 3, avatar: "⭐" }
];

// 1. Rota para listar todos os alunos (Painel do Professor / Aluno)
app.get('/api/alunos', (req, res) => {
    res.json(alunos);
});

// 2. Rota para adicionar um novo aluno
app.post('/api/alunos', (req, res) => {
    const { nome, avatar } = req.body;
    if (!nome) {
        return res.status(400).json({ error: "O nome do aluno é obrigatório." });
    }
    const novoAluno = {
        id: alunos.length + 1,
        nome: nome,
        medalhas: 0,
        avatar: avatar || "🧑‍🚀"
    };
    alunos.push(novoAluno);
    res.status(201).json(novoAluno);
});

// 3. Rota para dar ou tirar medalhas (pontuação)
app.patch('/api/alunos/:id/pontuar', (req, res) => {
    const id = parseInt(req.params.id);
    const { quantidade } = req.body; // Pode ser positivo (ex: 1) ou negativo (ex: -1)

    const aluno = alunos.find(a => a.id === id);
    if (!aluno) {
        return res.status(404).json({ error: "Aluno não encontrado." });
    }

    aluno.medalhas += quantidade;
    // Impede que as medalhas fiquem negativas
    if (aluno.medalhas < 0) aluno.medalhas = 0; 

    res.json({ message: `Pontuação atualizada!`, aluno });
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
    console.log(`Acesse http://localhost:${PORT}/api/alunos para ver os dados.`);
});