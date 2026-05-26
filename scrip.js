function calcularprecio (precioUnitario, cantidad) {
    const precioTotal = precioUnitario * cantidad;
    return precioTotal;
}

function puedeReservar (tazasDisponibles) {
    return tazasDisponibles > 0 ;
}


const botonReservar = document.querySelector('#reserve-btn');
const contadordetazas = document.querySelector('#contador-tazas');


botonReservar.addEventListener('click', function() {
    const tazasDisponibles = Number(contadordetazas.textContent);
    if (puedeReservar(tazasDisponibles)) {
        contadordetazas.textContent = tazasDisponibles - 1;
    } else {
        botonReservar.textContent = 'Agotado';
        botonReservar.disabled = true;
    }
});