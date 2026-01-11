# 🔐 Sistema de Autenticação Full Stack (JWT + Node.js)

Este é um projeto de sistema de login completo, desenvolvido para demonstrar habilidades em integração entre Frontend e Backend, segurança de dados e experiência do usuário (UX).

## 🚀 Funcionalidades

* **Cadastro de Usuários**: Interface para criação de novas contas.
* **Autenticação Segura**: Login com validação de credenciais no servidor.
* **Hashing de Senhas**: Utilização da biblioteca `bcryptjs` para nunca salvar senhas em texto puro no banco de dados.
* **Tokens JWT (JSON Web Tokens)**: Geração de tokens para manter a sessão do usuário segura e persistente.
* **Feedback em Tempo Real**: Mensagens de erro/sucesso dinâmicas e animação de carregamento (spinner) no botão.
* **Área Protegida**: Dashboard acessível apenas para usuários autenticados via conferência de token no `localStorage`.
* **UX Moderna**: Funcionalidade de "mostrar/esconder" senha e design responsivo.

## 🛠️ Tecnologias Utilizadas

### Frontend:
* HTML5 & CSS3 (Custom Properties e Animações)
* JavaScript (ES6+, Fetch API, LocalStorage)

### Backend:
* Node.js
* Express.js (Framework web)
* Bcryptjs (Segurança/Criptografia)
* jsonwebtoken (Autenticação JWT)
* CORS (Configuração de segurança para requisições)

## 📦 Como rodar o projeto

1.  **Clone o repositório**:
    ```bash
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    ```

2.  **Configure o Backend**:
    ```bash
    cd server
    npm install
    node server.js
    ```

3.  **Acesse o Frontend**:
    * Basta abrir o arquivo `index.html` na pasta `client` usando o navegador ou uma extensão como o *Live Server* do VS Code.

## 🛡️ Conceitos de Segurança Implementados

* **Prevenção de Injeção**: Validação de dados no lado do servidor.
* **Proteção de Rotas**: O Dashboard verifica a presença do token antes de liberar o conteúdo.
* **Criptografia**: Mesmo que o banco de dados fosse exposto, as senhas estão protegidas por algoritmos de hash.

---
Desenvolvido por [Seu Nome] - [Seu LinkedIn](https://linkedin.com/in/seu-perfil)