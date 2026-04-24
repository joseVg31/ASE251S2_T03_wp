/**
 * Lógica para la página Trabaja con Nosotros (ADCAL)
 */

// 1. Control del Menú Lateral (Sidebar)
function toggleMenu() {
    const sidebar = document.getElementById('menuSidebar');
    const overlay = document.getElementById('menuOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

// Cerrar menú al hacer clic en el overlay
document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('menuOverlay');
    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }
});

// 2. Base de datos geográfica de Perú (Ejemplo simplificado)
const geoData = {
    'Lima': {
        'Cañete': ['Imperial', 'Cañete', 'Lunahuaná', 'San Vicente'],
        'Lima': ['Miraflores', 'San Isidro', 'Barranco', 'La Molina'],
        'Callao': ['Callao', 'Bellavista', 'La Punta']
    },
    'Ica': {
        'Ica': ['Ica', 'La Tinguiña', 'Los Aquijes'],
        'Nazca': ['Nazca', 'El Ingenio']
    },
    'Arequipa': {
        'Arequipa': ['Arequipa', 'Cayma', 'Cerro Colorado'],
        'Camaná': ['Camaná', 'José María Quimper']
    }
};

// 3. Lógica de selectores dependientes (Dep -> Prov -> Dist)
const selectDep = document.getElementById('selectDep');
const selectProv = document.getElementById('selectProv');
const selectDist = document.getElementById('selectDist');

if (selectDep) {
    selectDep.addEventListener('change', function() {
        const depValue = this.value;
        
        // Resetear hijos
        selectProv.innerHTML = '<option value="">Seleccionar</option>';
        selectDist.innerHTML = '<option value="">Seleccionar</option>';
        
        if (geoData[depValue]) {
            Object.keys(geoData[depValue]).forEach(prov => {
                const opt = document.createElement('option');
                opt.value = prov;
                opt.textContent = prov;
                selectProv.appendChild(opt);
            });
        }
    });
}

if (selectProv) {
    selectProv.addEventListener('change', function() {
        const depValue = selectDep.value;
        const provValue = this.value;
        
        // Resetear distrito
        selectDist.innerHTML = '<option value="">Seleccionar</option>';
        
        if (geoData[depValue] && geoData[depValue][provValue]) {
            geoData[depValue][provValue].forEach(dist => {
                const opt = document.createElement('option');
                opt.value = dist;
                opt.textContent = dist;
                selectDist.appendChild(opt);
            });
        }
    });
}

// 4. Manejo del envío del formulario (Toast Notification)
function handleEnviar() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.add('show');
        
        // Ocultar después de 3.5 segundos
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }
}