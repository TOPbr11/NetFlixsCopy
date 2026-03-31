// Seleciona o botão de toggle e o body
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Verifica se há um tema salvo no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.classList.add(savedTheme);
    updateButtonIcon(savedTheme);
}

// Função para alternar o tema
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

// Função para atualizar o ícone do botão
function updateButtonIcon(theme) {
    if (theme === 'light-mode') {
        themeToggle.textContent = '☀️'; // Sol para light mode
    } else {
        themeToggle.textContent = '🌙'; // Lua para dark mode
    }
}