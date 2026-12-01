# 2026-12-01 — Red neuronal: ramas de GitHub Flow y evaluación fija

## Qué se hizo

- **Paso a GitHub Flow (ADR-0023).** Los dos commits que quedaban en ramas viejas pasaron a ramas nuevas desde `main`:
  - `red-neuronal/capa-4-en-portada`: saca «Próximamente» de la portada y actualiza los términos (012). Con el índice de la bitácora al día. Lint, 289 pruebas del frontend y sensor de diseño sin problemas en `/` y `/terminos`, en computadora y celular.
  - `red-neuronal/version-1-1`: separación del conjunto propio (T36, ADR-0022) y el trabajo de la `1.1.0`.
  - Las ramas `funcionalidad/010-red-neuronal` y `funcionalidad/012-capa-4-activacion` quedan reemplazadas; no se borran.
- **T37 en el código:** `etapa_evaluar` usa solo la evaluación fija del conjunto propio. La parte de ajuste puede haber entrenado al modelo y mediría de más. El cuaderno 03 tiene `REEVALUAR_CONJUNTO_PROPIO` para volver a evaluar un modelo ya entrenado sin repetir las demás etapas.
- **Verificación:** paquete con 217 pruebas, flake8 y pylint en verde; verificador del arnés sin errores.

## Hallazgos

- Este contenedor era nuevo y no tenía los entornos virtuales. Un commit se hizo con la prueba fallando por eso, sin que el encadenado lo frenara, porque `| tail` oculta el código de salida. Las pruebas se corrieron enseguida y pasan. Desde ahora, las pruebas se corren antes del commit, sin tuberías que oculten el resultado.

## Pendiente

- **Autora:** reevaluar la `1.0.0` sobre la evaluación fija (`REEVALUAR_CONJUNTO_PROPIO = True`), T31 (repetición) y fotos reales.
- **Agente:** T38 (receta `v1.1` con la parte de ajuste y la familia de Google salvo Nano Banana 2) y T39 (compuerta MINOR).
- CP-44 y CP-45 siguen esperando a la autora.
