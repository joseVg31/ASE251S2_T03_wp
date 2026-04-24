/* --- SIDEBAR / MENÚ --- */
function toggleMenu() {
    const sidebar = document.getElementById('menuSidebar');
    const overlay = document.getElementById('menuOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

// Event listener para cerrar el menú al hacer clic fuera (overlay)
const menuOverlay = document.getElementById('menuOverlay');
if (menuOverlay) {
    menuOverlay.addEventListener('click', toggleMenu);
}

/* --- CARRUSEL DE SOCIOS --- */
let socioIndex = 0;
const socioSlides = document.querySelectorAll('.socio-slide');
const totalSocios = socioSlides.length || 3; // Usa el total real de slides

function moveSocio(dir) {
    socioIndex = (socioIndex + dir + totalSocios) % totalSocios;
    updateSocioCarousel();
}

function goToSocio(i) {
    socioIndex = i;
    updateSocioCarousel();
}

function updateSocioCarousel() {
    const track = document.getElementById('socioTrack');
    const dots = document.querySelectorAll('.socio-dot');
    
    if (track) {
        track.style.transform = `translateX(-${socioIndex * 100}%)`;
    }
    
    dots.forEach((dot, i) => {
        dot.style.background = i === socioIndex ? '#374151' : '#c9cdd4';
    });
}

// Auto-play del carrusel cada 4 segundos
let socioInterval = setInterval(() => moveSocio(1), 4000);

// Detener auto-play si el usuario interactúa (opcional, mejora la experiencia)
const carouselWrap = document.querySelector('.socios-carousel-wrap');
if (carouselWrap) {
    carouselWrap.addEventListener('mouseenter', () => clearInterval(socioInterval));
    carouselWrap.addEventListener('mouseleave', () => {
        socioInterval = setInterval(() => moveSocio(1), 4000);
    });
}