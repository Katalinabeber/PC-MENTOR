// Manejo del formulario
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById('componentForm');
    const successMessage = document.getElementById('successMessage');
    const detailsDiv = document.getElementById('componentDetails');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Obtener valores del formulario
        const formData = {
            id: document.getElementById('componentId').value,
            nombre: document.getElementById('componentName').value,
            tipo: document.getElementById('componentType').value,
            descripcion: document.getElementById('description').value,
            precio: document.getElementById('price').value,
            moneda: document.getElementById('currency').value,
            marca: document.getElementById('brand').value,
            enlace: document.getElementById('referenceLink').value,
            imagen: document.getElementById('imageUrl').value
        };

        // Mostrar datos dentro del mensaje de éxito
        detailsDiv.innerHTML = `
            <div class="component-summary">
                <p><strong>ID:</strong> ${formData.id}</p>
                <p><strong>Nombre:</strong> ${formData.nombre}</p>
                <p><strong>Tipo:</strong> ${formData.tipo}</p>
                <p><strong>Descripción:</strong> ${formData.descripcion}</p>
                <p><strong>Precio:</strong> ${formData.precio} ${formData.moneda}</p>
                <p><strong>Marca/Modelo:</strong> ${formData.marca}</p>
                ${formData.enlace ? <p><strong>Enlace:</strong> <a href="${formData.enlace}" target="_blank">${formData.enlace}</a></p> : ''}
                ${formData.imagen ? <p><strong>Imagen:</strong> <a href="${formData.imagen}" target="_blank">Ver imagen</a></p> : ''}
            </div>
        `;

        // Ocultar form y mostrar éxito
        form.style.display = 'none';
        successMessage.classList.remove('hidden');

        successMessage.scrollIntoView({ behavior: 'smooth' });
    });
});

// Función para cerrar el mensaje y reiniciar
function closeSuccessMessage() {
    document.getElementById('successMessage').classList.add('hidden');
    const form = document.getElementById('componentForm');
    form.style.display = 'block';
    form.reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}