// Configurar redirecionamentos dos perfis
const profiles = document.querySelectorAll('.profile');

profiles.forEach((profile, index) => {
    // Define a página para cada perfil
    const pages = ['rayke.html', 'matheus.html', 'maria.html'];
    
    profile.addEventListener('click', () => {
        window.location.href = pages[index];
    });
    
    // Também permitir navegação com Enter (acessibilidade)
    profile.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            window.location.href = pages[index];
        }
    });
});
