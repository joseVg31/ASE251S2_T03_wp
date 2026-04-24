/* ── Sidebar ── */
function toggleMenu() {
    const sidebar = document.getElementById('menuSidebar');
    const overlay = document.getElementById('menuOverlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

/* ── Tabs ── */
function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    const targetTab = document.getElementById('tab-' + tab);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

/* ── Carrusel fan ── */
const productoNames = {
    lacteos: [
        'Leche Fresca',
        'Queso Fresco',
        'Yogurt Natural',
        'Mantequilla',
        'Crema de Leche'
    ],
    agricolas: [
        'Manzana Imperial',
        'Maíz Amiláceo',
        'Papa Nativa',
        'Ají Amarillo',
        'Camote Amarillo'
    ]
};

const carouselState = {
    lacteos:   { index: 2 },
    agricolas: { index: 2 }
};

function moveCarousel(cat, dir) {
    const state = carouselState[cat];
    const cards = document.querySelectorAll(`#track-${cat} .prod-card`);
    const names = productoNames[cat];
    const total = cards.length;

    state.index = (state.index + dir + total) % total;

    const posMap = [];
    for (let i = 0; i < total; i++) {
        const offset = (i - state.index + total) % total;
        if (offset === 0) posMap[i] = 'pos-center';
        else if (offset === 1) posMap[i] = 'pos-right';
        else if (offset === 2) posMap[i] = 'pos-far-right';
        else if (offset === total - 1) posMap[i] = 'pos-left';
        else posMap[i] = 'pos-far-left';
    }

    cards.forEach((card, i) => {
        card.className = 'prod-card ' + posMap[i];
    });

    // Actualizar nombre
    const nameDisplay = document.getElementById('name-' + cat);
    if (nameDisplay) {
        nameDisplay.textContent = names[state.index];
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Escuchar el click en el overlay para cerrar menú
    const overlay = document.getElementById('menuOverlay');
    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }

    // Inicializar nombres por defecto
    const nameLact = document.getElementById('name-lacteos');
    const nameAgri = document.getElementById('name-agricolas');
    
    if (nameLact) nameLact.textContent = productoNames.lacteos[2];
    if (nameAgri) nameAgri.textContent = productoNames.agricolas[2];

    // Configurar clics en las tarjetas laterales
    ['lacteos', 'agricolas'].forEach(cat => {
        const track = document.getElementById(`track-${cat}`);
        if (track) {
            const cards = track.querySelectorAll('.prod-card');
            cards.forEach((card) => {
                card.addEventListener('click', function() {
                    if (this.classList.contains('pos-left') || this.classList.contains('pos-far-left')) {
                        moveCarousel(cat, -1);
                    } else if (this.classList.contains('pos-right') || this.classList.contains('pos-far-right')) {
                        moveCarousel(cat, 1);
                    }
                });
            });
        }
    });
});