// Script para alternar entre dark e light mode
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Carrega o tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
        updateButtonIcon(savedTheme);
    } else {
        updateButtonIcon(''); // dark mode por padrão
    }

    // Função para atualizar o ícone do botão
    function updateButtonIcon(theme) {
        themeToggle.textContent = theme === 'light-mode' ? '🌙' : '☀️'; // lua para light, sol para dark
    }

    // Event listener para o botão
    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.remove('light-mode');
            localStorage.setItem('theme', '');
            updateButtonIcon('');
        } else {
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode');
            updateButtonIcon('light-mode');
        }
    });
});