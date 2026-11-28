# Registro de pruebas

Estados: Pendiente, Superada o Fallida. Si falla, se abre una incidencia y se indica su número.

| ID | Funcionalidad | Procedimiento | Resultado esperado | Resultado obtenido | Estado | Fecha | Evidencia / incidencia |
|---|---|---|---|---|---|---|---|
| PR01 | Crear reserva | Con sesión de cliente, reservar 2 unidades de un producto con 5 disponibles para una franja de mañana. | Reserva guardada como «pendiente», quedan 3 unidades y aparece en «Mis reservas». | — | Pendiente | | |
| PR02 | Reservar sin existencias | Reservar 4 unidades de un producto con 3 disponibles. | Se rechaza con «Solo quedan 3 unidades»; no se guarda nada. | — | Pendiente | | |
| PR03 | Reservas simultáneas | Con 1 unidad, enviar a la vez dos reservas de clientes distintos. | Solo una se acepta; las existencias quedan en 0, nunca negativas. | — | Pendiente | | |
| PR04 | Modificar reserva | Cambiar una reserva pendiente de 2 a 3 unidades y a otra franja. | La reserva se actualiza y las unidades disponibles se recalculan. | — | Pendiente | | |
| PR05 | Cancelar reserva | Cancelar una reserva pendiente desde «Mis reservas». | Estado «cancelada» y las unidades vuelven a estar disponibles. | — | Pendiente | | |
| PR06 | Liberación automática | Crear una reserva cuya franja ya ha pasado y esperar 2 minutos. | Pasa a «no recogida» y sus unidades vuelven al catálogo. | — | Pendiente | | |
| PR07 | Franja no válida | Enviar con Postman una reserva para ayer y otra a las 23:00. | Respuesta 422 con el motivo en ambos casos. | — | Pendiente | | |
| PR08 | Ver una reserva ajena | Con la sesión del cliente A, pedir por la API una reserva del cliente B. | Respuesta 403 y no se muestra ningún dato. | — | Pendiente | | |
| PR09 | Marcar entrega | Con sesión de empleado, marcar como entregada una reserva de hoy. | La reserva pasa a «entregada» y desaparece de las pendientes del día. | — | Pendiente | | |
