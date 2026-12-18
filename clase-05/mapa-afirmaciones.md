# Mapa de afirmaciones – MiniModa

**Práctica:** Actividad 5 – Onboarding Exploratorio  
**Estado:** Exploración de la aplicación realizada. Comparación documental y funcional en curso.

| ¿Qué se afirma? | Fuente | Fecha | ¿Comparado con la app? |
|---|---|---|---|
| La tienda permite filtrar por edad, color y precio. | README.md | Agosto 2026 | Sí. Filtros de edad, color y precio comprobados; funcionan correctamente. |
| Se puede buscar por nombre de prenda y ordenar los resultados. | CHANGELOG.md, sección 0.9.0 | Septiembre 2026 (aprox.) | Sí. Búsqueda y ordenamiento observados; orden por precio ascendente, descendente y nombre alfabético funciona correctamente. |
| Los productos sin stock no aparecen en el catálogo ni se pueden abrir. | manual-de-uso.pdf, sección 1 | Septiembre 2026 | Sí. La aplicación muestra los productos sin stock con el botón de compra deshabilitado. |
| Los productos sin stock siguen apareciendo con el botón deshabilitado. | chat-lucas-dev.png, mensaje de Lucas | 12 de octubre de 2026 | Sí. Coincide con lo observado en la aplicación. |
| El carrito se guarda en el navegador y permanece después de recargar. | manual-de-uso.pdf, sección 2 | Septiembre 2026 | Sí. No persiste después de recargar. |
| El carrito utiliza memoria del cliente y podría perderse al recargar. | chat-lucas-dev.png, mensaje de Lucas | 12 de octubre de 2026 | Sí. Coincide con lo observado. Conserva los productos al navegar internamente, pero los pierde al recargar. |
| El checkout permite utilizar el cupón MINIMODA10 con 10% de descuento sobre el subtotal. | CHANGELOG.md, sección 0.9.1 | Octubre 2026 (aprox.) | Sí. No se encontró ningún campo para ingresar cupones en Checkout. |
| El cupón de bienvenida es MINIMODA10 y aplica 10% de descuento sobre las prendas. | manual-de-uso.pdf, sección 3 | Septiembre 2026 | Sí. No se encontró un campo de cupón en Checkout. |
| No se puede confirmar una compra con el carrito vacío. | CHANGELOG.md, sección 0.9.1; manual-de-uso.pdf, sección 3; criterios sprint 14, HIST-18 | Julio-octubre 2026 | Sí. Se confirmó una orden con el carrito vacío: MM-544784. |
| El envío gratis en Argentina comienza a partir de $50.000. | manual-de-uso.pdf, sección 3; criterios sprint 14, HIST-18 | Julio y septiembre 2026 | Sí. La aplicación muestra en el banner envío gratis desde $80.000. |
| El envío gratis en Argentina comienza a partir de $80.000. | CHANGELOG.md, sección 0.9.0; chat-lucas-dev.png | Septiembre-octubre 2026 | Sí. El banner de la aplicación muestra $80.000. |
| El registro requiere una contraseña de mínimo 6 caracteres. | criterios-aceptacion-sprint-14.pdf, HIST-12 | Julio 2026 | Sí. La aplicación informa un mínimo de 8 caracteres. |
| El registro requiere una contraseña de mínimo 8 caracteres. | manual-de-uso.pdf, sección 4 | Septiembre 2026 | Sí. Coincide con lo informado en el formulario. |
| La edad mínima para registrarse es 18 años. | criterios-aceptacion-sprint-14.pdf, HIST-12 | Julio 2026 | Sí. La aplicación informa que admite edades entre 13 y 120 años. |
| El formulario de registro admite edades entre 13 y 120 años. | manual-de-uso.pdf, sección 4 y figura 5 | Septiembre 2026 | Sí. Coincide con lo informado en el formulario. |
| El registro requiere nombre, email, contraseña, confirmación, edad, país y aceptación de términos. | manual-de-uso.pdf, sección 4 | Septiembre 2026 | Sí. Se observaron todos esos campos y controles. |
| El ingreso con email y contraseña es simulado. | README.md; manual-de-uso.pdf, sección 4 | Agosto y septiembre 2026 | Sí. La aplicación informa que el ingreso es simulado y no hay cuentas reales. |
| Los créditos permiten financiar compras en cuotas sin interés. | README.md; manual-de-uso.pdf, sección 5; criterios sprint 14, HIST-21 | Julio-septiembre 2026 | Sí. La aplicación informa un 10% de interés. |
| La página de Ayuda está disponible en /ayuda. | README.md; manual-de-uso.pdf, sección 6 | Agosto y septiembre 2026 | Sí. No hay enlace visible y la ruta manual devuelve 404. |
| La página /ayuda no está terminada y devuelve 404. | chat-lucas-dev.png, mensaje de Lucas | 13 de octubre de 2026 | Sí. Coincide con lo observado. |
| El procedimiento de cambios y devoluciones tiene un plazo de 30 días. | manual-de-uso.pdf, sección 6 | Septiembre 2026 | Todavía no. |
| Existe una tabla de costos de envío por país, pero no está publicada en el kit. | manual-de-uso.pdf, sección 3; chat-lucas-dev.png | Septiembre-octubre 2026 | Parcialmente. Se observaron 18 países y sus costos en Checkout; falta confirmar la tabla oficial. |

## Observaciones de la exploración

### Tienda y catálogo
- Se observaron 12 productos en el catálogo.
- Los productos sin stock aparecen con el botón de compra deshabilitado.
- Los filtros de edad y color funcionan correctamente.
- El filtro de precio funciona correctamente.
- El ordenamiento por precio ascendente, descendente y nombre alfabético funciona correctamente.
- La búsqueda por nombre fue observada como funcional.

### Carrito
- Permite agregar cantidades superiores al stock informado, incluso más del doble.
- No muestra advertencias al superar el stock.
- Conserva los productos al navegar entre secciones.
- Los productos desaparecen al recargar la página.

### Checkout
- Muestra los campos de datos personales, dirección, email, país y datos de tarjeta.
- Con campos vacíos, la aplicación informa que los campos obligatorios deben completarse.
- Con datos sintéticos y el carrito vacío, permite confirmar la orden MM-544784.
- El resumen mostró subtotal de prendas $0 y envío de Argentina $3.500.
- La orden generó un mensaje de confirmación en Bandeja.
- El carrito permaneció vacío después de la confirmación.
- No se encontró un campo para ingresar cupones.
- Se observaron 18 países con distintos costos de envío.
- Al cambiar el país de Argentina a Brasil, el costo de envío se actualizó correctamente.

### Créditos
- Límite inicial observado: $50.000.
- Deuda inicial: $0.
- Disponible inicial: $50.000.
- Opciones de financiación: 3, 6 y 12 cuotas.
- La aplicación informa un interés del 10%.
- Los montos vacío, $0 y -$1 fueron rechazados.
- Un monto de $1 fue aprobado en 3 cuotas de $0.
- El historial informó interés de $0 y la cuenta mostró deuda de $1 y disponible de $49.999.

### Registro
- Se observaron los campos de nombre, email, contraseña, confirmación, edad, país y aceptación de términos.
- La contraseña indica un mínimo de 8 caracteres.
- La edad indica un rango de 13 a 120 años.
- El selector ofrece Argentina, Chile, Uruguay, Paraguay, Bolivia, Perú, Colombia, México y España.
- El ingreso informa que es simulado.

### Términos y condiciones
- La ruta `/legal/terminos` carga correctamente.
- Informa que MiniModa es una tienda ficticia.
- Indica que no vende prendas reales ni procesa pagos.
- Los datos cargados son utilizados en el entorno de práctica.

### Ayuda
- No se encontró un enlace a Ayuda en el header, banner ni footer.
- La ruta `/ayuda` devuelve un error 404.

### Bandeja
- Se observó el mensaje de confirmación de compra MM-544784.
- Se observó el mensaje de crédito aprobado por $1.
- El botón Vaciar bandeja elimina los mensajes.
- Cuando está vacía, muestra el mensaje «No hay emails todavía. Registrate, comprá o pedí un crédito para recibir uno».
- Al pulsar Refrescar con la bandeja vacía no se observaron cambios.

## Preguntas y discrepancias pendientes

- ¿Cuál es el umbral oficial de envío gratis: $50.000 o $80.000?
- ¿Cuál es la longitud mínima oficial de contraseña: 6 u 8 caracteres?
- ¿Cuál es la edad mínima permitida para registrarse?
- ¿El cupón MINIMODA10 sigue vigente y dónde debería aplicarse?
- ¿La página de Ayuda está fuera del alcance actual o debería estar disponible?
- ¿Cuál es la tabla oficial de costos de envío por país?
- ¿Cómo deben calcularse y mostrarse las cuotas y los intereses para montos pequeños?
- ¿Debe el carrito impedir agregar cantidades superiores al stock disponible?
- ¿Se espera que el carrito persista después de recargar?

**Nota:** Las observaciones describen el comportamiento de la aplicación durante la exploración. Las discrepancias documentales y los posibles defectos deben evaluarse según las reglas vigentes del proyecto, sin asumir que toda diferencia constituye automáticamente un defecto.