# Funcionalidades

Cada funcionalidad del sistema se desarrolla con el flujo de **desarrollo guiado por especificaciones**, inspirado en GitHub Spec Kit y heredado del repositorio anterior.

## Flujo

```
/especificar  →  especificacion.md   QUÉ se construye y cómo se verifica (sin detalles técnicos)
/planificar   →  plan.md             CÓMO se construye: capas, patrones, contratos, datos
/tareas       →  tareas.md           PASOS ordenados y verificables para implementarlo
implementación siguiendo tareas.md, con pruebas
```

1. **Especificar**: se toma de `docs/especificacion/` el subconjunto de requisitos, reglas y casos de uso que cubre la funcionalidad, y se precisan sus criterios de aceptación.
2. **Planificar**: se diseña la solución respetando la constitución. Si algo la contradice, se justifica en *Excepciones a la constitución*.
3. **Tareas**: se descompone el plan en pasos chicos, cada uno verificable por sí mismo.
4. **Implementar**: cada tarea se marca como hecha al terminarla; al cerrar la funcionalidad se registra una entrada en la bitácora.

## Convenciones

- Carpeta por funcionalidad: `NNN-nombre-corto/` (tres dígitos, minúsculas, guiones).
- La rama de trabajo lleva el mismo nombre: `funcionalidad/NNN-nombre-corto`. El número es el siguiente al mayor que exista en `desarrollo` **y en las ramas remotas** (las sesiones trabajan en paralelo; el verificador avisa si dos usan el mismo). **Una funcionalidad, una rama, un Pull Request**: una tanda o etapa nueva de una funcionalidad existente se agrega a su especificación y se trabaja en su misma rama (política completa en [flujo-de-trabajo.md](../guias/flujo-de-trabajo.md)).
- Plantillas en [plantillas/](plantillas/).

## Plan de funcionalidades

| N.° | Funcionalidad | Fase | Requisitos | Estado |
|---|---|---|---|---|
| 001 | Esqueleto caminante: estructura, configuración, servicios, calidad e integración continua | 1 | RNF17 – RNF22 | Completado |
| 002 | Cuentas y sesión | 2 | RF01 – RF07 | Completado |
| 003 | Auditoría | 2 | RNF06 | Completado |
| 004 | Organizaciones e invitaciones | 3 | RF10 – RF18 (sin las reglas de casos) | Completado |
| 005 | Casos y permisos | 3 | RF23 – RF33 | Completado |
| 006 | Carga de imágenes, huella y almacenamiento | 4 | RF34 – RF36 | Completado |
| 007 | Motor de análisis y capa 1 (metadatos) | 4 | RF38, RF39, RF43, RF46 | Completado |
| 008 | Informe PDF e historial | 4 | RF44, RF45 | Completado |
| 009 | Capa 2 (C2PA) | 5 | RF40 | Completado |
| 010 | [Red neuronal: ciclo de vida, entrenamiento y exportación](010-red-neuronal/especificacion.md) (pista paralela) | 2 – 5 | RNF24 | En curso |
| 011 | [Capa 3 (ELA)](011-capa-ela/especificacion.md) | 5 | RF41 | Completado |
| 012 | [Capa 4 (red neuronal con ONNX)](012-capa-4-onnx/especificacion.md) | 5 | RF42 | Implementada; se activa cuando la autora publique el modelo 1.0.0 (T08) |
| 013 | [Notificaciones y panel principal](013-panel-y-notificaciones/especificacion.md) | 6 | RF47, RF48 | Completado |
| 014 | [Planes y tablero de administración](014-planes-y-tablero/especificacion.md) | 6 | RF19 – RF22 | Completado |
| 015 | [Retención y destrucción de datos](015-retencion/especificacion.md) | 7 | RF49 – RF51 | Completado |
| 016 | [Sello de tiempo en Blockchain Federal Argentina](016-sello-bfa/especificacion.md) | 7 | RF37 | Reemplazada por la 023 (ADR-0018) |
| 017 | [Infraestructura y despliegue en AWS](017-infraestructura-aws/especificacion.md) | 8 | RNF02, RNF03, RNF15, RNF22 | Desplegada (falta probar la restauración y el dominio) |
| 018 | [Cierre: usabilidad, índice de calidad y documentación final](018-cierre/especificacion.md) | 9 | RNF10, RNF11, RNF19 | En curso: materiales listos (protocolo SUS, QI provisorio 0,977, guía de usuario); faltan la prueba con participantes y la validación del tutor |
| 019 | Eliminación de cuenta y copia de datos personales | 3 | RF08, RF09 | Completado |
| 020 | Registro guiado por pasos | 2 | RF01 (interfaz), RNF10 | Completado |
| 021 | Organizaciones de aseguradoras | 3 | RF01, RF10, RF12 – RF17 (ajustes), RN36 – RN40 | Completado |
| 022 | [Rediseño de la interfaz y del informe PDF](022-rediseno-interfaz/especificacion.md) | 9 | RNF10, RF44 | Completado |
| 023 | [Sello de tiempo en Hedera (reemplaza a la 016)](023-sello-hedera/especificacion.md) | 10 | RF37 | Completado y probado en *testnet* en producción (2026-11-02); falta pasar a *mainnet* antes de la defensa |
| 024 | [Carga de imágenes desde el celular (web móvil, QR y HEIC)](024-carga-desde-celular/especificacion.md) | 10 | RF53 | Completado: HEIC y QR hacia la galería del celular (falta la prueba en un celular real) |
| 025 | [Informe por rubro, breve y autosuficiente](025-informe-por-rubro/especificacion.md) | 10 | RF44, RF54 | Completado |
| 026 | [Informe inalterable: huella en Hedera y verificación pública](026-informe-verificable/especificacion.md) | 10 | RF55 | Completado (firma digital opcional) |
| 027 | [Inicio de sesión y registro con Google](027-inicio-con-google/especificacion.md) | 10 | RF52 | Implementada |
| 028 | [Mejoras de usabilidad e interfaz](028-mejoras-interfaz/especificacion.md) | 10 | RNF10 | Completado: tres tandas integradas (#46, #47 y #50); el registro con pago pasó a la 032 |
| 029 | [Huella de cada versión desplegada en Hedera ("host tokenizado")](029-version-en-hedera/especificacion.md) | 10 | RF56 | Completado (se activa en el próximo despliegue) |
| 030 | [Revisión y refuerzo de la seguridad](030-seguridad/especificacion.md) | 10 | RNF01, RNF02, RNF20 | Implementada (se activa en el próximo despliegue) |
| 031 | Traza de la experiencia de uso con Microsoft Clarity (CP-33) | 10 | RNF08, RNF10 | Instalada (2026-10-30, proyecto de la autora, solo en producción y enmascarada); texto provisorio en la política de privacidad, a aprobar por la autora (CP-37) |
| 032 | [Pago del plan en el registro](032-pago-en-el-registro/especificacion.md) | 10 | RF10, RF19, RF20 | Implementada (cobro simulado con Cresium; precios a confirmar) |
| 033 | [Portada pública con los planes](033-portada/especificacion.md) | 10 | RF19, RF20, RNF10 | Implementada (primera versión; se puede seguir enriqueciendo el diseño) |
| 034 | [Pulido de UX/UI de todo el sistema](034-pulido-ux/especificacion.md) | 10 | RNF10 | Implementada en cinco tandas, todas integradas (#53, #60, #64, #65 y #67); falta la revisión final con la autora (CA1, CA3, CA4, CA6, CA9) |
| 035 | [Verificación de identidad de aseguradoras](035-identidad-aseguradoras/especificacion.md) | 10 | RN36, RN41, RF01 | Implementada con proveedor simulado; falta conectar Identik (CP-41) |
| 036 | [Arnés para el trabajo asistido por IA](036-arnes/especificacion.md) | 10 | RNF02, RNF17, RNF19 | Implementada (ganchos, `/cerrar-etapa`, mapa y registro del arnés, ADR-0021) |
| 037 | [Revisión integral: acceso, pantallas, siniestros e informe breve](037-acceso-y-pantallas/especificacion.md) | 10 | RNF10, RNF12, RF44 | En curso: aplicado lo pedido por la autora el 2026-11-05; quedan la presentación y la integración |
| 038 | [Acceso compacto, pantallas a lo ancho y detalles de flujo](038-acceso-compacto/especificacion.md) | 10 | RNF10, RN38, RF53 | Implementada (2026-11-06) |
| 039 | [Correcciones de producción](039-correcciones-produccion/especificacion.md) | 10 | RNF10, RN27 | Implementada (2026-11-10) |
| 040 | [Dominio propio](040-dominio-propio/especificacion.md) | 10 | RF47, RNF03 | Implementada en el repositorio; falta aplicarla (2026-11-13) |
| 041 | [Accesibilidad y materiales del cierre al día](041-accesibilidad/especificacion.md) | 10 | RNF11, RNF10 | Implementada (2026-11-16) |
| 042 | [Kit imprimible de la prueba de usabilidad](042-kit-usabilidad/especificacion.md) | 10 | RNF10 | Implementada (2026-11-16) |
| 043 | [Uso con teclado y plan B del DNS](043-teclado-y-dns/especificacion.md) | 10 | RNF11 | Implementada (2026-11-16) |
| 044 | [Perfiles de la portada y verificación de identidad simulada](044-portada-y-identidad/especificacion.md) | 10 | RNF10, RN41 | Implementada (2026-11-16) |
| 045 | [Un arnés que se hace cumplir: revisión continua y flujo de integración](045-arnes-que-se-hace-cumplir/especificacion.md) | 10 | RNF17, RNF19 | Implementada en tres etapas (verificador de la documentación, política de ramas y Pull Requests, controles en la integración continua); esperan a la autora la limpieza de ramas y la configuración de GitHub |
| 047 | [Análisis confiable para fotos de celular](047-analisis-confiable/especificacion.md) | 10 | RF39, RF41, RN22, RN27 | En curso (2026-11-18) |
| 048 | [Verificación independiente en Hedera](048-verificacion-independiente/especificacion.md) | 10 | RF37, RF55 | En curso (2026-11-23) |
| 050 | [Calidad visual de la portada y del registro](050-calidad-visual/especificacion.md) | 10 | RF19 | En curso: Términos en un paso listos; animación pospuesta (2026-11-24) |
| 051 | [reCAPTCHA de Google en los formularios públicos](051-recaptcha/especificacion.md) | 10 | RNF02 | Implementada; falta probarla con las claves reales (2026-11-26) |
| 052 | [Catálogo de aseguradoras de la SSN, actualizado solo](052-catalogo-ssn-automatico/especificacion.md) | 10 | RN36, RN37 | Implementada; falta verla en producción (2026-11-26) |
| 053 | [Monitoreo y alertas con CloudWatch](053-monitoreo/especificacion.md) | 10 | RNF15, RNF16 | Implementada; falta aplicarla en AWS (2026-11-26) |
| 054 | [Cumplimiento legal dentro de la plataforma](054-cumplimiento-legal/especificacion.md) | 10 | RNF08, RF53 | En curso: consentimiento de la persona afectada hecho (2026-12-01) |
| 037 | [Revisión integral: acceso, pantallas, siniestros e informe breve](037-acceso-y-pantallas/especificacion.md) | 10 | RNF10, RNF12, RF44 | En curso: aplicado lo pedido por la autora el 2026-11-05; quedan la presentación y la integración |
| 036 | [Arnés para el trabajo asistido por IA](036-arnes/especificacion.md) | 10 | RNF02, RNF17, RNF19 | Implementada (ganchos, `/cerrar-etapa`, mapa y registro del arnés, ADR-0021) |

## Diseño de la interfaz

El diseño se hizo en varias funcionalidades sucesivas. Para seguirlo de punta a punta, en orden:

| Funcionalidad | Qué aportó | Integrada |
|---|---|---|
| [022](022-rediseno-interfaz/especificacion.md) | Rediseño de la interfaz y del informe PDF con la [identidad visual](../guias/identidad-visual.md) elegida por la autora | 2026-10-21 |
| [028](028-mejoras-interfaz/especificacion.md) | Usabilidad de las pantallas internas y versión para celular, en tres tandas | 2026-10-28 y 2026-10-29 |
| [033](033-portada/especificacion.md) | Portada pública con los planes | 2026-10-29 |
| [034](034-pulido-ux/especificacion.md#tandas) | Pulido de todo el sistema y de la portada, en cinco tandas | 2026-10-30 a 2026-11-02 |
| [037](037-acceso-y-pantallas/especificacion.md) | Revisión integral: acceso, paleta, vocabulario «caso» o «siniestro», celular, informe y textos legales | 2026-11-06 |
| [038](038-acceso-compacto/especificacion.md) | Acceso compacto y pantallas a lo ancho | 2026-11-09 |
| [041](041-accesibilidad/especificacion.md) | Accesibilidad WCAG 2.1 AA | 2026-11-16 |
| [043](043-teclado-y-dns/especificacion.md) | Uso con teclado | 2026-11-16 |
| [044](044-portada-y-identidad/especificacion.md) | Perfiles de la portada en banda propia | 2026-11-18 |

Las fases, los hitos y el ciclo de trabajo están en [docs/guias/hoja-de-ruta.md](../guias/hoja-de-ruta.md).
