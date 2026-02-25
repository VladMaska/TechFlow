// Theme Switcher Logic
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

// Check localStorage
if (localStorage.getItem('dark-mode') === 'true') {
    body.setAttribute('data-theme', 'dark');
    themeBtn.textContent = '☀️';
}

themeBtn.addEventListener('click', () => {
    if (body.hasAttribute('data-theme')) {
        body.removeAttribute('data-theme');
        themeBtn.textContent = '🌙';
        localStorage.setItem('dark-mode', 'false');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeBtn.textContent = '☀️';
        localStorage.setItem('dark-mode', 'true');
    }
});

// Smooth entry animation for cards
const cards = document.querySelectorAll('.post-card');
cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});