# 054 · Cumplimiento legal dentro de la plataforma

**Estado**: en curso (2026-12-01). **Rama**: `plataforma/cumplimiento-legal`.

**Pedido**: la autora (2026-12-01), después del análisis crítico del proyecto. Las fotos de accidentes laborales pueden mostrar lesiones: la persona que sube fotos con un enlace tiene que aceptar los términos para que se analicen. Va a esta rama todo lo legal que se pueda resolver en el propio software, sin la parte de venta (precios, facturación, canales), que queda para cuando el proyecto sea comercial.

## Problema

Las fotos de un accidente, sobre todo laboral, pueden mostrar lesiones. Eso es un **dato de salud**, que la Ley 25.326 trata como **dato sensible**. La persona afectada que subía sus fotos con un enlace declaraba tener derecho sobre ellas, pero no aceptaba:
- los Términos;
- que se analizaran;
- el tratamiento de esos datos de salud.

## Alcance

- **Primera entrega (hecha)**: consentimiento expreso de la persona afectada al subir fotos con un enlace.
  - Acepta los Términos de Uso.
  - Autoriza que evidentIA analice las fotos por cuenta de quien se las pidió.
  - Autoriza el tratamiento de los datos de salud que puedan mostrar.
  - Sabe que puede pedirle a esa persona que las borre.
  - La aceptación queda en la auditoría con la versión del texto (`2026-12-01`), la fecha y la IP.
  - La Política de Privacidad explica el tratamiento de los datos de salud y cómo pedir el borrado.
- **Próximas entregas en esta rama** (propuestas del 2026-12-01):
  - Términos de Uso, versión 2, con la obligación de aceptar la versión nueva;
  - acuerdo de tratamiento de datos que acepta el Referente de cada organización;
  - Política de Privacidad completa (región de los datos, quiénes ayudan a prestar el servicio, derechos);
  - declaración del abogado sobre las fotos que carga;
  - baja del plan en un clic.

## Criterios de aceptación

- [x] **CA1**: La persona afectada no puede subir fotos sin marcar el consentimiento, que enlaza los Términos y la Política de Privacidad. La aceptación queda registrada con su versión.
- [x] **CA2**: La Política de Privacidad informa que las fotos pueden mostrar datos de salud, cómo se tratan y cómo pedir que se borren.
- [ ] **CA3**: Términos de Uso, versión 2, y acuerdo de tratamiento de datos (próximas entregas).
- [ ] **CA4**: Los tutores revisan los textos.
