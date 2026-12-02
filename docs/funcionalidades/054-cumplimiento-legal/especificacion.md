# 054 · Cumplimiento legal dentro de la plataforma

**Estado**: implementada (2026-12-02); falta que los tutores revisen los textos. **Rama**: `plataforma/cumplimiento-legal`.

**Pedido**: la autora (2026-12-01), después del análisis crítico del proyecto. Hay que cumplir con todo lo que pidió el tutor que se pueda resolver en el propio software; la parte de venta (precios, facturación y canales) queda para cuando el proyecto sea comercial. Las fotos de accidentes laborales pueden mostrar lesiones, así que la persona que sube fotos con un enlace tiene que aceptar los términos para que se analicen.

## Problema

La plataforma no decía en un contrato lo que hace con los datos ni lo que se compromete a cumplir.

- Los Términos de Uso 1.0 no hablaban de:
  - la responsabilidad;
  - el tratamiento por cuenta del cliente;
  - el nivel de servicio;
  - el arrepentimiento;
  - la ley aplicable.
- Las organizaciones no aceptaban ningún acuerdo sobre los datos de sus casos.
- Las fotos de lesiones (datos de salud) se subían sin el consentimiento expreso de la persona afectada.
- Quien cargaba fotos no declaraba tener derecho a usarlas.

## Alcance (implementado)

1. **Consentimiento expreso de la persona afectada** al subir fotos con un enlace.
   - Acepta los Términos.
   - Autoriza el análisis por cuenta de quien pidió las fotos y el tratamiento de los datos de salud.
   - Puede pedir el borrado a quien le mandó el enlace.
   - Queda la versión del texto en la auditoría.
2. **Términos de Uso, versión 2.0.**
   - Contenido nuevo: indicios y no veredictos (con las limitaciones de cada técnica), tratamiento por cuenta del cliente (Ley 25.326, art. 25), arrepentimiento dentro de los 10 días, disponibilidad objetivo y soporte, límite de responsabilidad, propiedad y copia de los datos, uso no permitido, proyecto académico y ley aplicable.
   - **Aceptación obligatoria**: quien aceptó una versión anterior es llevado a `/aceptar-terminos`, y la API responde `terminos_pendientes` salvo en sesión, perfil y estado. Así la persona puede descargar sus datos o eliminar su cuenta si no acepta.
   - La aceptación queda en la auditoría con la versión anterior y la nueva.
3. **Acuerdo de tratamiento de datos** (`/acuerdo-de-datos`), versión 1.0.
   - Lo acepta el Referente al crear un estudio o una aseguradora: en el registro común, en el registro con Google y en «Crear estudio» desde el perfil.
   - Queda la versión y la fecha en la organización (migración `d6f8a0b2c054`) y en la auditoría.
4. **Política de Privacidad, versión 2.0**:
   - datos de salud;
   - aviso de incidentes dentro de las 72 horas;
   - datos alojados en la Unión Europea;
   - acuerdo de datos de las organizaciones;
   - plazos de respuesta: 10 días corridos para el acceso (art. 14) y 5 días hábiles para rectificar o suprimir (art. 16);
   - qué puede pedir una persona que aparece en las fotos sin tener cuenta.
5. **Declaración al subir fotos** desde la computadora y con el QR del celular: «Declaro que tengo derecho a usar estas fotos para este caso o siniestro». Sin ella el backend rechaza la carga (`declaracion_requerida`) y la versión queda en la auditoría.
6. **Arrepentimiento dentro de los 10 días**: el Referente recupera el pago del alta en un paso.
   - La devolución es simulada mientras el cobro lo sea.
   - La organización vuelve a «pago pendiente» sin perder casos ni miembros.
   - Después del plazo no se ofrece.
7. Las versiones de los Términos y del Acuerdo tienen que coincidir entre el backend y el frontend; una prueba lo verifica.

**Fuera de alcance**:
- La «baja mensual del plan»: los planes del proyecto son un pago único y no se renuevan solos. Se retoma con el cobro real.
- La parte de venta: precios, facturación y canales.

## Decisiones

- **Los textos legales no nombran proveedores de infraestructura**, como la Política de Privacidad desde la 034 (decisión de la autora, la controla una prueba). Se describen por función y región.
- **El texto solo promete lo que existe**. La persona sin cuenta pide el borrado a quien le pidió las fotos, que puede borrarlas desde el caso. No se prometió un correo de contacto, porque todavía no existe.
- **Hallazgo legal (CP-45)**: el art. 7 de la Ley 25.326 limita el tratamiento de datos sensibles a «razones de interés general autorizadas por ley». El consentimiento expreso podría no alcanzar por sí solo, y queda para revisar con un abogado o con los tutores.

## Criterios de aceptación

- [x] **CA1**: La persona afectada no puede subir fotos sin el consentimiento expreso, que enlaza los Términos y la Política de Privacidad. La aceptación queda registrada con su versión.
- [x] **CA2**: La Política de Privacidad informa los datos de salud, los incidentes, la región, los plazos de respuesta y cómo pedir el borrado.
- [x] **CA3**: Quien aceptó una versión anterior de los Términos no puede seguir usando la plataforma hasta aceptar la vigente, pero puede descargar sus datos o eliminar su cuenta.
- [x] **CA4**: No se crea un estudio ni una aseguradora sin aceptar el Acuerdo de tratamiento de datos, y la versión queda registrada.
- [x] **CA5**: Sin la declaración de derecho sobre las fotos no se cargan, ni desde la computadora ni con el QR.
- [x] **CA6**: El Referente puede arrepentirse del pago del alta dentro de los 10 días. Después, no.
- [x] **CA7**: Pruebas del backend y del frontend, sensores de diseño, accesibilidad y teclado (incluida `/acuerdo-de-datos`) y recorridos del abogado en computadora y celular, todo sin problemas.
- [ ] **CA8**: Los tutores revisan los textos y la base legal de los datos de salud (CP-45).
