document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    const messageDiv = document.getElementById('message');
    const btnRegister = document.querySelector('.btn-login'); // Seleciona o botão de cadastrar

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio real para o servidor

        // Feedback visual
        btnRegister.innerText = "Criando conta...";
        btnRegister.disabled = true;
        messageDiv.classList.add('hidden');

        // Simula a criação da conta
        setTimeout(() => {
            messageDiv.innerText = "🎉 Conta criada com sucesso! Redirecionando para o login...";
            messageDiv.style.color = "#2ecc71";
            messageDiv.classList.remove('hidden');

            // Redireciona para o login após o sucesso
            setTimeout(() => {
                window.location.href = "index.html";
            }, 2000);

        }, 1800);
    });
});