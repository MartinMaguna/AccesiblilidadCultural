// Inicialización del mapa
let map;

document.addEventListener('DOMContentLoaded', function() {
    initMap();
    initChecklist();
});

function initMap() {
    // Inicializar el mapa de Leaflet
    map = L.map('map').setView([-34.6037, -58.3816], 13); // Coordenadas de ejemplo

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Ejemplo de marcadores de salas culturales
    const salas = [
        {
            nombre: "Teatro Nacional",
            coordenadas: [-34.6037, -58.3816],
            accesibilidad: ["Rampa de acceso", "Baños adaptados", "Señalización en Braille"]
        },
        {
            nombre: "Centro Cultural Recoleta",
            coordenadas: [-34.5884, -58.3875],
            accesibilidad: ["Elevador", "Estacionamiento accesible", "Intérprete de señas"]
        }
    ];

    // Agregar marcadores al mapa
    salas.forEach(sala => {
        const marker = L.marker(sala.coordenadas)
            .bindPopup(`
                <h3>${sala.nombre}</h3>
                <p><strong>Facilidades de accesibilidad:</strong></p>
                <ul>
                    ${sala.accesibilidad.map(item => `<li>${item}</li>`).join('')}
                </ul>
                <button class="btn btn-primary btn-sm mt-2" onclick="seleccionarSala('${sala.nombre}')">
                    Seleccionar Sala
                </button>
            `);
        marker.addTo(map);
    });
}

function initChecklist() {
    const checklist = document.getElementById('accessibility-checklist');
    const items = [
        {
            id: 'rampas',
            texto: 'Rampas de acceso en todas las entradas',
            categoria: 'Movilidad'
        },
        {
            id: 'elevador',
            texto: 'Elevador accesible',
            categoria: 'Movilidad'
        },
        {
            id: 'banos',
            texto: 'Baños adaptados',
            categoria: 'Instalaciones'
        },
        {
            id: 'senalizacion',
            texto: 'Señalización clara y visible',
            categoria: 'Comunicación'
        },
        {
            id: 'interprete',
            texto: 'Intérprete de lengua de señas disponible',
            categoria: 'Comunicación'
        },
        {
            id: 'estacionamiento',
            texto: 'Estacionamiento accesible',
            categoria: 'Movilidad'
        },
        {
            id: 'iluminacion',
            texto: 'Iluminación adecuada',
            categoria: 'Ambiente'
        },
        {
            id: 'braille',
            texto: 'Información en Braille',
            categoria: 'Comunicación'
        }
    ];

    // Agrupar items por categoría
    const categorias = items.reduce((acc, item) => {
        if (!acc[item.categoria]) {
            acc[item.categoria] = [];
        }
        acc[item.categoria].push(item);
        return acc;
    }, {});

    // Crear el formulario del checklist
    Object.entries(categorias).forEach(([categoria, items]) => {
        const categoriaDiv = document.createElement('div');
        categoriaDiv.className = 'mb-4';
        
        categoriaDiv.innerHTML = `
            <h4 class="mb-3">${categoria}</h4>
            ${items.map(item => `
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="${item.id}">
                    <label class="form-check-label" for="${item.id}">
                        ${item.texto}
                    </label>
                </div>
            `).join('')}
        `;
        
        checklist.appendChild(categoriaDiv);
    });

    // Agregar botón de verificación
    const submitButton = document.createElement('button');
    submitButton.className = 'btn btn-primary mt-3';
    submitButton.textContent = 'Verificar Accesibilidad';
    submitButton.onclick = verificarAccesibilidad;
    checklist.appendChild(submitButton);
}

function verificarAccesibilidad(e) {
    e.preventDefault();
    const checkboxes = document.querySelectorAll('#accessibility-checklist input[type="checkbox"]');
    const total = checkboxes.length;
    const marcados = Array.from(checkboxes).filter(cb => cb.checked).length;
    const porcentaje = (marcados / total) * 100;

    let mensaje = '';
    let clase = '';

    if (porcentaje >= 80) {
        mensaje = '¡Excelente! Tu evento cumple con altos estándares de accesibilidad.';
        clase = 'alert-success';
    } else if (porcentaje >= 60) {
        mensaje = 'Tu evento cumple con los requisitos básicos de accesibilidad, pero hay espacio para mejoras.';
        clase = 'alert-warning';
    } else {
        mensaje = 'Tu evento necesita mejorar en términos de accesibilidad. Revisa los puntos no marcados.';
        clase = 'alert-danger';
    }

    // Mostrar resultado
    const resultadoDiv = document.createElement('div');
    resultadoDiv.className = `alert ${clase} mt-3`;
    resultadoDiv.innerHTML = `
        <h5>Resultado de la Verificación</h5>
        <p>${mensaje}</p>
        <p>Puntuación: ${porcentaje.toFixed(1)}% (${marcados}/${total} criterios cumplidos)</p>
    `;

    // Eliminar resultado anterior si existe
    const resultadoAnterior = document.querySelector('.alert');
    if (resultadoAnterior) {
        resultadoAnterior.remove();
    }

    checklist.appendChild(resultadoDiv);
}

function seleccionarSala(nombreSala) {
    // Aquí se puede agregar la lógica para seleccionar una sala
    alert(`Has seleccionado: ${nombreSala}`);
    // Implementar la lógica para guardar la selección o redirigir al formulario de evento
} 