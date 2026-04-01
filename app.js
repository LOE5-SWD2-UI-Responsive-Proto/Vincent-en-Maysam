document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openNav');
    const closeBtn = document.getElementById('closeNav');
    const sideNav = document.getElementById('sideNav');
    const darkModeBtn = document.getElementById('darkModeBtn');
    const textResizeBtn = document.getElementById('textResizeBtn');
    const phoneContainer = document.querySelector('.phone');
    const body = document.body;

    // 1. Navigatie
    if (openBtn && sideNav) {
        openBtn.addEventListener('click', () => sideNav.style.width = "250px");
    }
    if (closeBtn && sideNav) {
        closeBtn.addEventListener('click', () => sideNav.style.width = "0");
    }

    // 2. Dark Mode
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', () => {
            body.classList.toggle('dark');
            darkModeBtn.textContent = body.classList.contains('dark') ? "☀️" : "🌙";
        });
    }

    // 3. Tekstgrootte
    let size = 0;
    if (textResizeBtn) {
        textResizeBtn.addEventListener('click', () => {
            size = (size + 1) % 3;
            phoneContainer.classList.remove('text-medium', 'text-large');
            if (size === 1) phoneContainer.classList.add('text-medium');
            if (size === 2) phoneContainer.classList.add('text-large');
        });
    }

    // 4. MEER INFO CHECK
    const infoBtn = document.querySelector('.more-info');
    if (infoBtn) {
        infoBtn.addEventListener('click', () => {
            alert(':P');
        });
    }
});