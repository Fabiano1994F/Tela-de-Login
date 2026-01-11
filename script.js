document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const messageDiv = document.getElementById('message');
    const btnLogin = document.querySelector('.btn-login');
    const togglePassword = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');

    // Função de mostrar/esconder senha
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
        });
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Bloqueia o erro de conexão real

        // Feedback visual de carregamento
        btnLogin.innerText = "Verificando...";
        btnLogin.disabled = true;
        messageDiv.classList.add('hidden');

        // Simula uma resposta do servidor após 1.5 segundos
        setTimeout(() => {
            messageDiv.innerText = "✅ Login realizado! Entrando no sistema...";
            messageDiv.style.color = "#2ecc71";
            messageDiv.classList.remove('hidden');

            // Simula redirecionamento para uma página principal (ex: dashboard)
            // window.location.href = "home.html"; 
            
            btnLogin.innerText = "Entrar";
            btnLogin.disabled = false;
        }, 1500);
    });
});