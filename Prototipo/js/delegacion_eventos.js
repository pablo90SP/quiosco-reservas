function obtenerCelda(evento) {
    return evento.target.closest("td[data-fecha]");
}

tabla.addEventListener("click", evento => {
    const celda = obtenerCelda(evento);
    if (!celda) {
        return;
    }

    const fecha = celda.dataset.fecha;
    const estado = obtenerEstado(fecha);

    if (estado.motivo !== "") {
        mostrarMensaje(`No se puede reservar el ${fechaEnTexto(fecha)}: ${estado.motivo}.`);
        return;
    }

    const anterior = tabla.querySelector(".seleccionado");
    if (anterior) {
        anterior.classList.remove("seleccionado");
    }

    celda.classList.remove("resaltado");
    celda.classList.add("seleccionado");
    fechaSeleccionada = fecha;
    campoFecha.value = fecha;
    console.log(`Día seleccionado: ${fechaEnTexto(fecha)}`);
    mostrarMensaje("");
    mostrarFranjas(fecha);
});

tabla.addEventListener("mouseover", evento => {
    const celda = obtenerCelda(evento);
    if (!celda) {
        return;
    }

    const reservable = obtenerEstado(celda.dataset.fecha).motivo === "";
    if (reservable && celda.dataset.fecha !== fechaSeleccionada) {
        celda.classList.add("resaltado");
    }
});

tabla.addEventListener("mouseout", evento => {
    const celda = obtenerCelda(evento);
    if (celda) {
        celda.classList.remove("resaltado");
    }
});