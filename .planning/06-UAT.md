# UAT — Fase 6: Formulario de Captación y Briefing de Proyecto (`HU-EKOLabs-05`)

**Estado:** `passed`
**Inicio:** 2026-11-23
**Origen:** [06-SUMMARY.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/06-SUMMARY.md), [06-CONTEXT.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/06-CONTEXT.md), [06-UI-SPEC.md](file:///Users/Carlos.Valencia/Desktop/CR_proyectos/eko-labs/.planning/06-UI-SPEC.md)

## Casos de Prueba

| # | Prueba | Estado | Notas |
|---|---|---|---|
| 1 | **Estado inicial y layout de 2 columnas (`#contacto`):** En escritorio (`>= 1024px`), se muestra la columna izquierda (`"Tu próxima idea. Nuestro próximo reto."` + subtítulo) y la tarjeta derecha (`"Cuéntanos qué imaginas"`) con todos los campos vacíos mostrando sus placeholders, selects en su opción inicial, botón `"Enviar mensaje →"` habilitado y sin mensajes de error | `passed` | Confirmado por el usuario |
| 2 | **Validación síncrona y bordes rojos (`#EF4444`):** Al dejar vacío `"Nombre"`, escribir `"correo-invalido"` en `"Correo electrónico"` y no seleccionar `"Tipo de proyecto"` ni `"Presupuesto estimado"`, al hacer clic en `"Enviar mensaje →"` se cancela el envío HTTP, los campos inválidos muestran borde rojo `#EF4444`, se enfoca el primer campo con error y se muestran `"Este campo es obligatorio."` e `"Ingresa un correo electrónico válido."` debajo de cada campo | `passed` | Confirmado por el usuario |
| 3 | **Límite máximo de 1000 caracteres en `"Detalles del proyecto"`:** Al escribir o pegar más de 1000 caracteres, el campo bloquea la entrada en 1000 (`maxlength="1000"`) y muestra la alerta informativa `"Has alcanzado el límite máximo de 1000 caracteres."` | `passed` | Confirmado por el usuario |
| 4 | **Envío exitoso (Happy Path) y anti-doble clic:** Al completar los datos válidos y hacer clic en `"Enviar mensaje →"`, el botón cambia temporalmente a `"Enviando solicitud..."` (deshabilitado), se envía el payload JSON vía `POST` a `/api/contact`, se limpian los campos y aparece `"¡Mensaje enviado! Nuestro equipo revisará tu proyecto y te contactará en menos de 24 horas."` | `passed` | Confirmado por el usuario |
| 5 | **Responsividad en móvil (`< 768px`):** Las filas de 2 columnas (Nombre/Correo y Tipo/Presupuesto) se apilan a 1 columna, los inputs/selects/textarea tienen `font-size >= 16px` (sin zoom automático en iOS Safari) y no hay scroll horizontal | `passed` | Confirmado por el usuario |
