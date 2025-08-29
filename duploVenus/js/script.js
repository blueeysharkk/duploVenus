document.addEventListener('DOMContentLoaded', () => {

    // Lógica para o menu de navegação responsivo
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Lógica para o aviso de cookies (LGPD)
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptButton = document.getElementById('accept-cookies');
    
    // Verifica se o usuário já aceitou os cookies
    if (localStorage.getItem('cookieAccepted') === 'true') {
        cookieBanner.style.display = 'none';
    } else {
        cookieBanner.style.display = 'flex';
    }

    // Salva a preferência do usuário quando ele clica em "Aceitar"
    if (acceptButton) {
        acceptButton.addEventListener('click', () => {
            localStorage.setItem('cookieAccepted', 'true');
            cookieBanner.style.display = 'none';
        });
    }

});

// ... código já existente para o menu e cookies ...

// Lógica para o filtro do catálogo
const filtroSelect = document.getElementById('filtro-tipo');
const cardsCatalogo = document.querySelectorAll('.catalogo-grid .catalogo-card');

if (filtroSelect) {
    filtroSelect.addEventListener('change', (event) => {
        const filtroSelecionado = event.target.value;

        cardsCatalogo.forEach(card => {
            const ehFilme = card.classList.contains('filme'); // Adicione essas classes aos cards no HTML
            const ehSerie = card.classList.contains('serie');
            const ehGL = card.classList.contains('gl-tailandes');

            card.style.display = 'block'; // Mostra todos inicialmente

            if (filtroSelecionado === 'filmes' && !ehFilme) {
                card.style.display = 'none';
            } else if (filtroSelecionado === 'series' && !ehSerie) {
                card.style.display = 'none';
            } else if (filtroSelecionado === 'gl-tailandes' && !ehGL) {
                card.style.display = 'none';
            }
        });
    });
}