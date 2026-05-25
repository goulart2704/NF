// Função para aplicar o tema baseado na preferência do sistema
function applyTheme() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = prefersDark ? 'dark' : 'light';

    if (theme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
}

// Função para lidar com mudanças na preferência do sistema
function handleSystemThemeChange(e) {
    const theme = e.matches ? 'dark' : 'light';
    if (theme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
}

// Aplica o tema ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    applyTheme();

    // Escuta mudanças na preferência do sistema
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', handleSystemThemeChange);
});