const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
  "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();
const mesActual = fechaActual.getMonth();
const diaActual = fechaActual.getDate();
const hoy = crearFecha(anioActual, mesActual, diaActual);

const primerAnio = anioActual - 1;
const ultimoAnio = anioActual + 2;

let anioVisible = anioActual;
let mesVisible = mesActual;
let fechaSeleccionada = "";

const tabla = document.getElementById("tabla-calendario");
const cuerpo = document.getElementById("dias-calendario");
const titulo = document.getElementById("titulo-calendario");
const selectMes = document.getElementById("select-mes");
const selectAnio = document.getElementById("select-anio");
const botonAnterior = document.getElementById("mes-anterior");
const botonSiguiente = document.getElementById("mes-siguiente");
const mensaje = document.getElementById("mensaje-calendario");
const detalleDia = document.getElementById("detalle-dia");
const campoFecha = document.getElementById("fecha");

function crearFecha(anio, mes, dia) {
  const mesTexto = String(mes + 1).padStart(2, "0");
  const diaTexto = String(dia).padStart(2, "0");
  return `${anio}-${mesTexto}-${diaTexto}`;
}

function fechaEnTexto(fecha) {
  const [anio, mes, dia] = fecha.split("-");
  return `${dia} de ${MESES[mes - 1]} de ${anio}`;
}

function obtenerFranjasLibres(fecha) {
  return FRANJAS.filter(franja => !reservas.some(reserva =>
    reserva.recurso === RECURSO && reserva.fecha === fecha && reserva.franja === franja));
}

function obtenerEstado(fecha) {
  const cierre = diasCerrados.find(dia => dia.fecha === fecha);

  if (fecha < hoy) {
    return { clase: "no-disponible", simbolo: "–", motivo: "la fecha ya ha pasado" };
  }
  if (cierre) {
    return { clase: "no-disponible", simbolo: "–", motivo: `el quiosco está cerrado (${cierre.motivo})` };
  }
  if (obtenerFranjasLibres(fecha).length === 0) {
    return { clase: "completo", simbolo: "✕", motivo: "todas las franjas están reservadas" };
  }
  return { clase: "disponible", simbolo: "✓", motivo: "" };
}

function dibujarCalendario() {
  const huecosIniciales = (new Date(anioVisible, mesVisible, 1).getDay() + 6) % 7;
  const ultimoDia = new Date(anioVisible, mesVisible + 1, 0).getDate();

  titulo.textContent = `${MESES[mesVisible]} ${anioVisible}`;
  selectMes.value = mesVisible;
  selectAnio.value = anioVisible;
  cuerpo.innerHTML = "";

  let fila = cuerpo.insertRow();
  for (let i = 0; i < huecosIniciales; i++) {
    fila.insertCell();
  }

  for (let dia = 1; dia <= ultimoDia; dia++) {
    if (fila.cells.length === 7) {
      fila = cuerpo.insertRow();
    }
    dibujarDia(fila.insertCell(), dia);
  }
}

function dibujarDia(celda, dia) {
  const fecha = crearFecha(anioVisible, mesVisible, dia);
  const estado = obtenerEstado(fecha);

  celda.dataset.fecha = fecha;
  celda.innerHTML = `${dia}<span class="d-block small">${estado.simbolo}</span>`;
  celda.classList.add(estado.clase);
  celda.classList.toggle("hoy", fecha === hoy);
  celda.classList.toggle("seleccionado", fecha === fechaSeleccionada);
}

function cambiarMes(cantidad) {
  const nuevaFecha = new Date(anioVisible, mesVisible + cantidad, 1);
  if (nuevaFecha.getFullYear() < primerAnio || nuevaFecha.getFullYear() > ultimoAnio) return;
  anioVisible = nuevaFecha.getFullYear();
  mesVisible = nuevaFecha.getMonth();
  dibujarCalendario();
}

function mostrarMensaje(texto) {
  mensaje.textContent = texto;
  mensaje.classList.toggle("d-none", texto === "");
}

function mostrarFranjas(fecha) {
  const libres = obtenerFranjasLibres(fecha);
  detalleDia.textContent = `Franjas libres el ${fechaEnTexto(fecha)}: ${libres.join(", ")}`;
}

function rellenarDesplegables() {
  MESES.forEach((mes, i) => selectMes.add(new Option(mes, i)));
  for (let anio = primerAnio; anio <= ultimoAnio; anio++) {
    selectAnio.add(new Option(anio, anio));
  }
}

botonAnterior.addEventListener("click", () => cambiarMes(-1));
botonSiguiente.addEventListener("click", () => cambiarMes(1));

function cambiarDesplegable() {
  mesVisible = Number(selectMes.value);
  anioVisible = Number(selectAnio.value);
  dibujarCalendario();
}

selectMes.addEventListener("change", cambiarDesplegable);
selectAnio.addEventListener("change", cambiarDesplegable);

rellenarDesplegables();
dibujarCalendario();