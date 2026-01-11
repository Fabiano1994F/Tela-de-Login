const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors());

// Simulação de Banco de Dados (Em um projeto real, isso viria do MongoDB/PostgreSQL)
const users = []; 
const SECRET_KEY = "sua_chave_secreta_aqui"; // Use algo complexo na vida real

// Rota de Cadastro (Para você poder criar um usuário primeiro)
app.post('/register', async (req, res) => {
    const { email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ email, password: hashedPassword });
    res.status(201).send({ message: "Usuário criado com sucesso!" });
});

// Rota de Login
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    
    // 1. Procurar o usuário
    const user = users.find(u => u.email === email);
    if (!user) return res.status(400).send("Usuário não encontrado.");

    // 2. Verificar a senha
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(400).send("Senha incorreta.");

    // 3. Gerar Token de Acesso
    const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: '1h' });
    
    res.json({ message: "Login realizado!", token });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));