# 2026-12-02 · Cumplimiento legal dentro de la plataforma (054)

## Qué se hizo

Se completó la 054, que empezó el 2026-12-01 con el consentimiento de la persona afectada:

- **Términos de Uso 2.0** con aceptación obligatoria. Quien aceptó una versión anterior pasa por `/aceptar-terminos` y la API se frena hasta que acepte; perfil y sesión siguen disponibles para descargar los datos o eliminar la cuenta. Se probó en un navegador real con la cuenta de demostración: la API de casos respondió 403 hasta aceptar y después volvió al inicio.
- **Acuerdo de tratamiento de datos** para las organizaciones (Ley 25.326, art. 25), aceptado al crearlas en los tres caminos, con versión y fecha en la base (migración `d6f8a0b2c054`).
- **Política de Privacidad 2.0**:
  - datos de salud;
  - aviso de incidentes en 72 horas;
  - región de los datos;
  - plazos de respuesta (arts. 14 y 16);
  - personas sin cuenta.
- **Declaración de derecho sobre las fotos** al subirlas desde la computadora y con el QR, validada en el backend.
- **Arrepentimiento** del pago del alta dentro de los 10 días.

## Decisiones tomadas

- **La «baja mensual del plan» no se implementó**: los planes del proyecto son un pago único y no se renuevan, así que no hay nada mensual que dar de baja. Se implementó el arrepentimiento, que sí aplica, y los Términos prometen exactamente eso.
- **La API se frena en el servidor** con los Términos pendientes, no solo la interfaz: un cliente que no pasa por la pantalla tampoco puede seguir.
- **El acuerdo de datos solo viaja cuando se crea una organización**: el abogado independiente y quien entra por invitación no lo ven.
- **Sin nombres de proveedores en los textos legales**, como pidió la autora en la 034 (lo controla una prueba).
- **Las versiones de los textos legales se verifican entre el backend y el frontend con una prueba**, para que no puedan quedar distintas.

## Hallazgo

Leído en el texto oficial de la Ley 25.326, art. 7:
- los datos sensibles «sólo pueden ser recolectados y objeto de tratamiento cuando medien razones de interés general autorizadas por ley»;
- «ninguna persona puede ser obligada a proporcionar datos sensibles».

El consentimiento expreso podría no alcanzar por sí solo como base para tratar fotos de lesiones. Quedó como **CP-45**, para revisar con un abogado o con los tutores.

## Problemas encontrados y cómo se resolvieron

- **Prettier con su estilo por defecto** (comillas dobles y punto y coma) rompió la prueba que lee la versión en el frontend. Se reformateó con el estilo del proyecto: comillas simples, sin punto y coma, 120 columnas.
- **El recorrido del abogado se frenó** en la pantalla de los Términos nuevos con la cuenta de demostración, que tenía la versión 1.0. Era el comportamiento esperado: se aceptaron desde la pantalla y el recorrido pasó.
- **La migración local falló** porque PostgreSQL todavía no había arrancado; se corrió de nuevo.

## Pendientes

- Revisión de los textos y de CP-45 con los tutores (054 T08).
