# Preguntas abiertas – MiniModa

**Práctica:** Actividad 5 – Onboarding Exploratorio  
**Objetivo:** Registrar dudas y contradicciones detectadas durante la comparación documental y funcional para solicitar aclaraciones al equipo.

## 1. Reglas de negocio

1. **Envío gratis:** ¿Cuál es el importe mínimo vigente para acceder al envío gratis en Argentina: $50.000 o $80.000?

2. **Contraseña:** ¿La longitud mínima requerida para registrarse es de 6 u 8 caracteres? ¿Cuál es el criterio de aceptación vigente?

3. **Edad de registro:** ¿La edad mínima permitida es de 18 años o se admite el rango de 13 a 120 años?

4. **Créditos:** ¿Los créditos deben ofrecerse sin interés o con un interés del 10%? ¿Cuál es la regla oficial para calcular las cuotas?

5. **Cupón MINIMODA10:** ¿El cupón continúa vigente? En caso afirmativo, ¿en qué parte del proceso de compra debería poder ingresarse?

## 2. Comportamiento funcional

6. **Carrito y persistencia:** ¿Se espera que los productos del carrito permanezcan después de recargar la página o solamente durante la navegación interna?

7. **Control de stock:** ¿El sistema debe impedir que se agregue una cantidad superior al stock disponible? ¿Qué mensaje debería mostrarse cuando se alcanza el límite?

8. **Checkout:** ¿La confirmación de compra debe bloquearse cuando el carrito está vacío? La aplicación permitió generar la orden MM-544784 sin productos.

9. **Cuotas de créditos:** ¿Cómo debería comportarse el cálculo para montos pequeños? Se observó que un crédito de $1 fue aprobado en 3 cuotas de $0, con interés informado de $0.

## 3. Alcance y documentación

10. **Página de Ayuda:** ¿La ruta `/ayuda` está fuera del alcance actual o debería estar disponible? El manual y README la mencionan, pero la aplicación devuelve 404.

11. **Costos de envío:** ¿Existe una tabla oficial y actualizada de costos de envío por país que podamos utilizar como referencia para las pruebas?

12. **Cambios y devoluciones:** ¿El procedimiento de cambios y devoluciones con plazo de 30 días continúa vigente? ¿Dónde se puede consultar su funcionamiento?

## 4. Motivo de las consultas

Estas preguntas surgen de diferencias entre README, manual de uso, CHANGELOG, criterios de aceptación, mensajes del equipo y comportamiento observado en la aplicación.

Las respuestas permitirán identificar qué información está vigente, actualizar la documentación si corresponde y determinar qué comportamientos deben convertirse en defectos o nuevas tareas.

**Estado:** Pendiente de respuesta del equipo.