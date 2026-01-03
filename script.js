// ============================================
// SCRIPT PARA ASAMBLEA PARQUE SAAVEDRA
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // MENÚ HAMBURGUESA
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menú hamburguesa
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Cerrar menú al hacer click fuera de él
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // ============================================
    // SMOOTH SCROLL
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navbarHeight = 70;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Console log
    console.log('%c🌱 Asamblea Interbarrial Parque Saavedra',
        'color: #2d5016; font-size: 18px; font-weight: bold; font-family: "Montserrat", sans-serif;');
    console.log('%cOrganización vecinal y participación popular',
        'color: #4a7c2c; font-size: 14px; font-family: "Open Sans", sans-serif;');
});
