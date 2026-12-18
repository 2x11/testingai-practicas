# Tabla de información documental vs. aplicación – MiniModa

**Práctica:** Actividad 5 – Onboarding Exploratorio  
**Estado:** Comparación realizada durante la exploración funcional.

## 1. Funcionalidades que coinciden

| Área | Información documental | Comportamiento observado en la aplicación | Resultado |
|---|---|---|---|
| Filtros de tienda | Se permite filtrar por edad, color y precio. | Los tres filtros funcionan correctamente. | Coincide. |
| Búsqueda y ordenamiento | Se permite buscar prendas y ordenar los resultados. | La búsqueda y el ordenamiento por precio ascendente, descendente y nombre funcionan correctamente. | Coincide. |
| Productos sin stock | El mensaje de Lucas indica que permanecen visibles con la compra deshabilitada. | Se muestran en el catálogo con el botón de compra deshabilitado. | Coincide con el mensaje de Lucas; contradice el manual. |
| Ingreso | El acceso con email y contraseña es simulado. | La aplicación informa que el ingreso es simulado. | Coincide. |
| Datos de registro | El manual describe los campos de nombre, email, contraseña, confirmación, edad, país y aceptación de términos. | Se observaron todos esos campos. | Coincide en los campos; hay diferencias en las validaciones. |

## 2. Discrepancias entre documentación y aplicación

| Área | Información documental | Comportamiento observado en la aplicación | Resultado / pendiente |
|---|---|---|---|
| Persistencia del carrito | El manual indica que el carrito permanece después de recargar. Lucas menciona que utiliza memoria del cliente y podría perderse. | Conserva los productos al navegar internamente, pero los pierde al recargar. | Coincide con Lucas y contradice el manual. Confirmar el comportamiento esperado. |
| Cupón de descuento | El manual y el CHANGELOG mencionan el cupón MINIMODA10 con 10% de descuento. | No se encontró un campo para ingresar cupones en Checkout. | Requiere confirmar si el cupón sigue vigente y dónde debería aplicarse. |
| Compra con carrito vacío | El manual, el CHANGELOG y el criterio HIST-18 indican que no se debe confirmar una compra sin productos. | Se confirmó la orden MM-544784 con el carrito vacío y subtotal de $0. | Contradicción funcional con el comportamiento esperado documentado. |
| Envío gratis | El manual y el criterio HIST-18 indican un mínimo de $50.000. El CHANGELOG y Lucas mencionan $80.000. | El banner de la aplicación muestra envío gratis desde $80.000. | Coincide con la información más reciente disponible, pero falta confirmar el valor oficial. |
| Contraseña | HIST-12 indica un mínimo de 6 caracteres; el manual indica 8. | El formulario informa un mínimo de 8 caracteres. | Contradicción entre fuentes. Confirmar el criterio vigente. |
| Edad de registro | HIST-12 indica una edad mínima de 18 años; el manual indica un rango de 13 a 120 años. | El formulario informa un rango de 13 a 120 años. | Contradicción entre fuentes. Confirmar la regla vigente. |
| Créditos | README, manual y HIST-21 mencionan financiación sin interés. | La pantalla de Créditos informa un interés del 10%. | Contradicción entre documentación y aplicación. Requiere aclaración. |
| Ayuda | README y manual indican que existe una página de Ayuda. Lucas informa que no está terminada y devuelve 404. | No se encontró un enlace visible y la ruta `/ayuda` devuelve 404. | Coincide con el mensaje de Lucas; contradice el manual y el README. Confirmar si está dentro del alcance actual. |

## 3. Comportamientos observados que requieren evaluación

| Área | Comportamiento observado | Información pendiente |
|---|---|---|
| Stock del carrito | Se pueden agregar cantidades superiores al stock informado, incluso más del doble. No aparece ninguna advertencia. | Confirmar si el carrito debe impedir superar el stock disponible. |
| Cálculo de cuotas | Un crédito de $1 fue aprobado en 3 cuotas de $0, con interés informado de $0. | Confirmar cómo deben calcularse y mostrarse las cuotas y los intereses para montos pequeños. |
| Costos de envío | Se observaron 18 países con diferentes costos. Al cambiar de Argentina a Brasil, el costo se actualizó correctamente. | Falta confirmar la tabla oficial de costos por país. |
| Cambios y devoluciones | El manual menciona un plazo de 30 días. | No se verificó este procedimiento durante la exploración. |

## 4. Observaciones adicionales

- La aplicación muestra 12 productos en el catálogo.
- Los términos y condiciones (`/legal/terminos`) aclaran que MiniModa es una tienda ficticia y que no procesa pagos reales.
- La compra de prueba generó la orden MM-544784 y un mensaje de confirmación en Bandeja.
- La bandeja es simulada y permite eliminar los mensajes mediante el botón Vaciar.

## 5. Conclusión

La exploración permitió comprobar el funcionamiento de varias características de la tienda y detectar diferencias entre la documentación, los mensajes del equipo y el comportamiento actual de la aplicación.

Las discrepancias relacionadas con la compra con carrito vacío, el stock, los créditos y las validaciones de registro requieren revisión. Otras diferencias, como el umbral de envío gratis, la persistencia del carrito y la disponibilidad de Ayuda, necesitan confirmar cuál es la fuente vigente.

No todas las diferencias se consideran defectos confirmados: algunas requieren una decisión funcional o una actualización de la documentación.