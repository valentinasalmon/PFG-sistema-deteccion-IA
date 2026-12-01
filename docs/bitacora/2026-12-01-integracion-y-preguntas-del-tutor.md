# 2026-12-01 · Integración de las ramas y preguntas del tutor

## Qué se hizo

- Se acompañó la integración de la 047, la 048, la 050 y, en un solo Pull Request, la 051 a la 053.
  - Se resolvieron los conflictos de cada rama con `main`.
  - Se arregló una vulnerabilidad nueva de React Router, que pasó de 8.4.0 a 8.5.3.
- Se respondieron las preguntas del tutor para la defensa en [un documento de investigación](../investigacion/2026-12-01-negocio-legal-y-operacion.md):
  - presupuesto;
  - normativa para vender software;
  - contrato que acepta el cliente;
  - qué pasa ante un robo de datos;
  - tiempo de respuesta ante un fallo;
  - canales de venta.
- Se escribió el [plan de respuesta a incidentes](../guias/plan-de-respuesta-a-incidentes.md) que recomienda la Res. AAIP 47/2018.

## Decisiones tomadas

- **Las fuentes legales se leyeron en el sitio oficial** (argentina.gob.ar/normativa): Ley 25.326, Res. AAIP 47/2018 y Ley 24.240. Lo que se cita de memoria quedó marcado «a verificar». Los textos legales definitivos los revisa un abogado.
- **Lo que es una decisión de negocio o legal no lo tomó el agente**: quedaron como cuestiones abiertas, con una propuesta provisoria (CP-45 a CP-50).

## Pendientes

- Cerrar sin integrar el Pull Request #124, de la rama `integraciones/catalogo-ssn`: su contenido ya entró a `main` con la 051-053, y si se integrara volverían versiones viejas.
- Probar la restauración de un respaldo antes de la defensa (RNF15 CA3).
- Que la autora y los tutores revisen las cuestiones CP-45 a CP-50.
