tabla.addEventListener("click", evento => {
  const celda = evento.target.closest("td[data-fecha]");
  if (!celda) return;

  const fecha = celda.dataset.fecha;
  const motivo = obtenerEstado(fecha).motivo;

  if (motivo) {
    mostrarMensaje(`No se puede reservar el ${fechaEnTexto(fecha)}: ${motivo}.`);
    return;
  }

  fechaSeleccionada = fecha;
  campoFecha.value = fecha;
  console.log(`Día seleccionado: ${fechaEnTexto(fecha)}`);
  mostrarMensaje("");
  mostrarFranjas(fecha);
  dibujarCalendario();
});

tabla.addEventListener("mouseover", evento => {
  const celda = evento.target.closest(".disponible:not(.seleccionado)");
  if (celda) celda.classList.add("resaltado");
});

tabla.addEventListener("mouseout", evento => {
  const celda = evento.target.closest(".resaltado");
  if (celda) celda.classList.remove("resaltado");
});