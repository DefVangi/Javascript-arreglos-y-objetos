const generarTemplatePropiedad = (propiedad) => {

    let iconoFumar = propiedad.smoke
        ? '<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>'
        : '<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>';

    let iconoMascotas = propiedad.pets
        ? '<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>'
        : '<p class="text-danger"><i class="fa-solid fa-ban"></i> No se permiten mascotas</p>';

    const costoFormateado = propiedad.costo.toLocaleString('es-CL');
    
    return `
        <div class="col-md-4 mb-4">
            <div class="card">
                <img src="${propiedad.src}" class="card-img-top" alt="Imagen de ${propiedad.nombre}"/>
                <div class="card-body">
                    <h5 class="card-title">${propiedad.nombre}</h5>
                    <p class="card-text">${propiedad.descripcion}</p>
                    <p>
                        <i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}
                    </p>
                    <p>
                        <i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
                        <i class="fas fa-bath"></i> 2 Baños
                    </p>
                    <p class="h4"><i class="fas fa-dollar-sign"></i> ${costoFormateado}</p>
                    ${iconoFumar}
                    ${iconoMascotas}
                </div>
            </div>
        </div>
    `;
}

    const pintarPropiedades = (contenedorId, arregloPropiedades, limite = arregloPropiedades.length) => {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return; 

    let html = '';
    for (let i = 0; i < limite && i < arregloPropiedades.length; i++) {
        html += generarTemplatePropiedad(arregloPropiedades[i]);
    }

    contenedor.innerHTML = html;
};