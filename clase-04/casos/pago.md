# Casos de prueba - Checkout MiniModa

## PAGO-01 - Compra con datos válidos

**Precondiciones:**
- Acceder a https://minimoda-navy.vercel.app/checkout.
- Completar los datos del formulario con información sintética.
- Ingresar un CVV de 3 dígitos.

**Pasos:**
1. Completar Nombre.
2. Completar Dirección.
3. Completar Email.
4. Seleccionar País de envío.
5. Completar Número de tarjeta.
6. Completar Vencimiento (MM/AA).
7. Completar CVV.
8. Presionar "Confirmar compra".

**Resultado esperado:**
- Se muestra un mensaje de compra confirmada.
- El mensaje incluye un número de orden y la información de envío.
- Mensaje de confirmación observado: "✅ Compra confirmada. Orden MM-188158. Envío a Argentina: $ 3.500. Te enviamos un email de confirmación (ver Bandeja)."
- El número de orden es dinámico y debe validarse con el formato `MM-` seguido de números, no contra el valor fijo `MM-188158`.

**Evidencia de observación:**
- La compra manual se realizó con datos sintéticos y envío a Argentina.

## PAGO-0X - Validación de CVV con dos dígitos

**Precondiciones:**
- Acceder al checkout.
- Completar los demás campos con datos sintéticos válidos.

**Pasos:**
1. Ingresar `12` en el campo CVV.
2. Presionar "Confirmar compra".

**Resultado esperado:**
- Se muestra el mensaje: "El CVV debe tener 3 o 4 dígitos."
- La compra no se confirma.
- El usuario permanece en el checkout.

**Evidencia observada:**
- CVV ingresado: `12`.
- El mensaje visible es: "El CVV debe tener 3 o 4 dígitos."
- El campo CVV queda marcado como inválido.
- La URL permanece en `/checkout`.
- No aparece una confirmación ni se genera una orden.

## Observaciones adicionales

- El costo de envío cambia según el país seleccionado.
- Para Argentina se observó un costo de envío de $3.500.
- Se observó que la demo permite generar una orden aun sin productos en el carrito. Comportamiento pendiente de contrastar con el requerimiento.
