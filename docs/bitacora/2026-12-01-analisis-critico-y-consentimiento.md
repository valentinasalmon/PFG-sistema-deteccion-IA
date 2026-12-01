# 2026-12-01 · Análisis crítico del proyecto y consentimiento de la persona afectada (054)

## Qué se hizo

- **Análisis crítico del proyecto desde cuatro caras**, a pedido de la autora:
  - supuestos ocultos;
  - cómo fracasa (pre-mortem a febrero);
  - ataque (red team);
  - auditoría de la evidencia.

  Hallazgos principales:
  - la red neuronal detecta 5 de 49 imágenes de choques hechas con IA comercial (capítulo 11 de la red neuronal) y la capa 4 sigue apagada;
  - el canal principal de las aseguradoras (WhatsApp) borra los metadatos y la credencial C2PA;
  - la foto de una pantalla (recaptura) es el ataque más barato y hoy no se detecta;
  - el ELA no tiene una tasa de error medida;
  - las fotos de lesiones son datos de salud (sensibles);
  - la carga directa por enlace o QR es el mejor diferencial del sistema, porque esquiva WhatsApp y permite registrar la procedencia.
- **054, primera entrega**: consentimiento expreso de la persona afectada que sube fotos con un enlace. Acepta los Términos, autoriza el análisis por cuenta de quien pidió las fotos y el tratamiento de los datos de salud, con la versión registrada en la auditoría. La Política de Privacidad suma el tratamiento de los datos de salud y cómo pedir el borrado.

## Decisiones tomadas

- **Decisiones de la autora**:
  - consentimiento al subir por enlace;
  - seguir ampliando el conjunto propio de la red neuronal con imágenes propias;
  - las integraciones nuevas (congelarlas o no) quedan para más adelante;
  - lo legal de la venta queda para cuando el proyecto sea comercial.
- **El texto solo promete lo que existe**: la persona sin cuenta pide el borrado a quien le mandó el enlace, que puede borrar las fotos desde el caso. No se prometió un correo de contacto que todavía no existe.
- **No hizo falta migrar la base**: la auditoría ya guardaba la versión de la declaración y la IP; solo cambió el texto y su versión.

## Pendientes

- Las próximas entregas de la 054 (Términos v2, acuerdo de tratamiento de datos, privacidad completa, declaración del abogado, baja del plan).
- La revisión de los textos por los tutores.
