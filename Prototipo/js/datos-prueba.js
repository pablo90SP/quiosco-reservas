const RECURSO = "Mostrador de recogida";

const FRANJAS = [
  "07:00-08:00", "08:00-09:00", "09:00-10:00", "10:00-11:00", "11:00-12:00",
  "12:00-13:00", "13:00-14:00", "17:00-18:00", "18:00-19:00", "19:00-20:00"
];

const diasCompletos = ["2026-12-30", "2027-01-28", "2027-02-24", "2027-04-21"];

const reservas = [
  { recurso: RECURSO, fecha: "2026-12-29", franja: "09:00-10:00", usuario: "mgarcia" },
  { recurso: RECURSO, fecha: "2027-01-14", franja: "11:00-12:00", usuario: "aruiz" },
  { recurso: RECURSO, fecha: "2027-02-17", franja: "17:00-18:00", usuario: "jlopez" },
  { recurso: RECURSO, fecha: "2027-04-14", franja: "07:00-08:00", usuario: "aruiz" },
  { recurso: RECURSO, fecha: "2027-04-14", franja: "19:00-20:00", usuario: "lperez" }
];

for (const fecha of diasCompletos) {
  for (const franja of FRANJAS) {
    reservas.push({ recurso: RECURSO, fecha: fecha, franja: franja, usuario: "mgarcia" });
  }
}

const diasCerrados = [
  { fecha: "2026-12-25", motivo: "Navidad" },
  { fecha: "2027-01-01", motivo: "Año Nuevo" },
  { fecha: "2027-01-06", motivo: "Reyes" },
  { fecha: "2027-02-15", motivo: "Cierre por inventario" },
  { fecha: "2027-03-19", motivo: "San José" },
  { fecha: "2027-03-26", motivo: "Viernes Santo" },
  { fecha: "2027-05-01", motivo: "Día del Trabajo" }
];