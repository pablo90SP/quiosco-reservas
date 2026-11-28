# Matriz de requisitos

Referencia: requisitos y alcance aprobados del proyecto. Estados: Pendiente, Cumplido, Con correcciones. Se actualiza en cada hito.

| Requisito | Criterio de aceptación | Prueba prevista | Evidencia | Estado |
|---|---|---|---|---|
| RF01 Catálogo | Se ve por categorías con nombre, precio y unidades. | Revisión de la pantalla; U1 | Captura | Pendiente |
| RF02 Franjas libres | Solo franjas dentro del horario y no pasadas. | 3 horarios de prueba | Captura y respuesta de la API | Pendiente |
| RF03 Crear reserva | Se guarda con producto, cantidad y franja. | PR01 | Registro de pruebas | Pendiente |
| RF04 Consultar reservas | El cliente ve sus reservas con su estado. | PR01; U3 | Captura | Pendiente |
| RF05 Modificar o cancelar | Solo mientras está pendiente; se recalculan unidades. | PR04, PR05 | Registro de pruebas | Pendiente |
| RF06 Gestión del administrador | CRUD de productos, categorías, existencias y paquetería. | Postman y U7 | Colección de Postman | Pendiente |
| RF07 Horario | Horario por día, partido y de verano. | U7 y prueba de franjas | Captura | Pendiente |
| RF08 Entregas | El empleado marca entregada o no recogida. | PR09; U6 | Registro de pruebas | Pendiente |
| RF09 Reserva en nombre de un cliente | Mismas validaciones con rol empleado/admin. | PR01 y PR02 con rol empleado | Registro de pruebas | Pendiente |
| RF10 Liberación | Vencida → «no recogida» en < 2 min. | PR06; IC04 | Registro e indicadores | Pendiente |
| RF11 Cantidad válida | Entero > 0 y no mayor que lo disponible. | PR02; IC02 | Test y Postman | Pendiente |
| RF12 Franja válida | Futura y dentro del horario. | PR07 | Postman | Pendiente |
| RF13 Simultaneidad | Nunca dos reservas sobre la última unidad. | PR03; IC03 | Salida de npm test | Pendiente |
| RF14 No disponibles | No se reservan no disponibles ni bajan existencias bajo lo reservado. | PR02; IC02 | Test | Pendiente |
| RF15 Formularios | Validan en cliente y servidor con el motivo junto al campo. | IC05 | Capturas | Pendiente |
| RF16 Permisos por rol | Cada rol accede solo a lo suyo. | PR08; IC06 | Test de permisos | Pendiente |
| RF17 Cuentas y acceso | Solo el admin crea empleados; catálogo y paquetería públicos. | IC06; U5 | Test y captura | Pendiente |
| RNF02 Adaptabilidad | Sin scroll horizontal de 360 px a escritorio. | IC10 | Capturas | Pendiente |
| RNF03 Usabilidad | Reserva en 3 pasos o menos. | IC12; U2 | Fichas de usuarios | Pendiente |
| RNF04 Accesibilidad | Lighthouse ≥ 90 y uso con teclado. | IC11 | Informe de Lighthouse | Pendiente |
| RNF05 Seguridad | HTTPS, bcrypt y bloqueo tras 5 intentos. | IC13 | SSL Labs y BD | Pendiente |
| RNF07 Fiabilidad | Copia diaria, 7 copias. | Restauración de una copia | Listado de copias | Pendiente |
| RNF10 Persistencia | Datos conservados tras reiniciar. | Reinicio del servidor | Captura | Pendiente |
