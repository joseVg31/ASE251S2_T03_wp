/* Sidebar / Menú Lateral */
function toggleMenu() {
    const sidebar = document.getElementById('menuSidebar');
    const overlay = document.getElementById('menuOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

// Cerrar menú al hacer clic en el overlay
const menuOverlay = document.getElementById('menuOverlay');
if (menuOverlay) {
    menuOverlay.addEventListener('click', toggleMenu);
}

/* Carrusel de Frases de Productos */
const frases = [
    'Leche Fresca — directo del campo',
    'Queso Artesanal — tradición local',
    'Manzana Imperial — cosecha propia',
    'Papa Nativa — sabor auténtico',
    'Yogurt Natural — sin conservantes',
];

let fIdx = 0;

function cambiarProducto(dir) {
    const el = document.getElementById('prod-frase');
    if (!el) return;

    fIdx = (fIdx + dir + frases.length) % frases.length;
    
    // Efecto de transición simple
    el.style.opacity = '0';
    setTimeout(() => {
        el.textContent = frases[fIdx];
        el.style.opacity = '1';
    }, 180);
}

// Inicializar la transición en el elemento si existe
const prodFraseEl = document.getElementById('prod-frase');
if (prodFraseEl) {
    prodFraseEl.style.transition = 'opacity 0.18s';
}