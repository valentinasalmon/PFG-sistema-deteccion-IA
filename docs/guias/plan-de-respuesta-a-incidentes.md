# Plan de respuesta a incidentes de seguridad

**Qué cubre**: qué hacer si hay un acceso no autorizado, una filtración de datos, una alteración de informes o una caída por un ataque.

**Por qué existe**: la Resolución AAIP 47/2018 recomienda, para las bases de datos personales en medios informatizados, un tratamiento de los incidentes de seguridad: «su detección, evaluación, contención y respuesta, como así también las actividades de escalamiento y corrección». La Ley 25.326 (art. 9) obliga a adoptar las medidas técnicas y organizativas necesarias para la seguridad de los datos.

**Responsable**: la autora, como responsable de la plataforma. Es la única persona con acceso a AWS.

## 1. Detectar

Señales que abren un incidente:

- una alerta del monitoreo ([monitoreo y alertas](monitoreo-y-alertas.md)), sobre todo si la plataforma cae sin un despliegue de por medio;
- en la auditoría, accesos o descargas fuera de lo común: muchas descargas de una misma cuenta, inicios de sesión desde IP raras, bloqueos repetidos;
- un aviso de un usuario o de un tercero;
- una verificación pública de un informe que no coincide con su sello en Hedera;
- un aviso de vulnerabilidad en una dependencia que ya está en producción.

## 2. Contener (en la primera hora)

1. **Anotar todo** desde el primer momento: hora, qué se vio, qué se hizo. Va al registro del incidente (punto 6).
2. Si hay un acceso indebido en curso:
   - **cortar el acceso**: desactivar la cuenta afectada desde Administración;
   - si es grave, poner la plataforma en mantenimiento: `sudo systemctl stop plataforma-web` por Session Manager.
3. **Cambiar los secretos que puedan estar comprometidos** en Parameter Store: `CLAVE_SECRETA` (cierra todas las sesiones), la contraseña de la base, y las claves de Google, Hedera, Mercado Pago, Identik y reCAPTCHA. Después, desplegar de nuevo.
4. **No borrar evidencia**:
   - antes de corregir, guardar una copia de la auditoría y de los registros: `journalctl -u plataforma-web --since "…"`;
   - crear una instantánea del disco de la EC2 desde la consola de AWS.

## 3. Evaluar (en las primeras 24 horas)

- **Qué datos**: cuentas, casos, imágenes, informes. ¿Estaban cifrados? ¿Se descargaron o solo se vieron?
- **De quién**: qué organizaciones y qué personas. Esto incluye a las personas afectadas que aparecen en las fotos.
- **Cómo entró**: qué falla se usó y desde cuándo. La auditoría registra cada acción con su IP.
- **Integridad**: verificar con Hedera que los informes emitidos no cambiaron. Cada huella está sellada.

## 4. Avisar (dentro de las 72 horas de confirmado)

La Ley 25.326 no fija hoy un plazo para avisar de una filtración. La plataforma se compromete a un estándar más exigente que el mínimo legal ([preguntas del tutor](../investigacion/2026-12-01-negocio-legal-y-operacion.md), §4):

- **A las organizaciones y personas afectadas**, por correo:
  - qué pasó y qué datos se vieron comprometidos;
  - qué se hizo;
  - qué les conviene hacer, por ejemplo cambiar la contraseña;
  - un contacto.
- **A la AAIP**, si hubo datos personales comprometidos.
- **A AWS**, si el incidente vino de la infraestructura.
- Si hubo un delito informático (Ley 26.388), hacer la denuncia.

## 5. Corregir y volver

1. Corregir la falla con un Pull Request que pase toda la integración continua.
2. Si los datos se alteraron, restaurar desde el respaldo: `infraestructura/scripts/restaurar_respaldo.sh`. El RPO es de 24 horas y el RTO de 8 horas (RNF15).
3. Levantar el servicio y vigilarlo de cerca durante 48 horas.

## 6. Aprender

Dentro de la semana, escribir el **registro del incidente** en `docs/bitacora/` con:
- la cronología;
- la causa;
- el impacto;
- lo que se hizo;
- **el control nuevo que evita que se repita**: regla del arnés, prueba, alarma o sensor. Va además al [registro de cambios del arnés](../arnes/registro-de-cambios.md).

## Contactos

| Quién | Cómo |
|---|---|
| Responsable de la plataforma | La autora, con el correo de alertas configurado en Terraform |
| AWS | Consola de AWS → Support |
| AAIP | [argentina.gob.ar/aaip](https://www.argentina.gob.ar/aaip) |
