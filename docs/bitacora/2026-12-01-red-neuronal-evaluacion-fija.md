# 2026-12-01 — Red neuronal: ramas de GitHub Flow y evaluación fija

## Qué se hizo

- **Paso a GitHub Flow (ADR-0023).** Todo el trabajo pendiente de la red va en una sola rama desde `main`, `red-neuronal/version-1-1`, con un único Pull Request:
  - la separación del conjunto propio (T36, ADR-0022) y el trabajo de la `1.1.0`;
  - el cambio de la portada que había quedado sin integrar: sin «Próximamente» en «Imagen con IA» y términos con las cuatro técnicas (012). Lint, 289 pruebas del frontend y sensor de diseño sin problemas en `/` y `/terminos`, en computadora y celular.
  - Al principio abrí una rama aparte para la portada; la autora recordó que no se abren ramas ni Pull Requests por cambios chicos del mismo tema, así que se sumó a esta. La rama `red-neuronal/capa-4-en-portada` quedó sin usar y la borra la autora desde GitHub (no tiene Pull Request).
  - Las ramas `funcionalidad/010-red-neuronal` y `funcionalidad/012-capa-4-activacion` quedan reemplazadas; no se borran.
- **T37 en el código:** `etapa_evaluar` usa solo la evaluación fija del conjunto propio. La parte de ajuste puede haber entrenado al modelo y mediría de más. El cuaderno 03 tiene `REEVALUAR_CONJUNTO_PROPIO` para volver a evaluar un modelo ya entrenado sin repetir las demás etapas.
- **Verificación:** paquete con 217 pruebas, flake8 y pylint en verde; verificador del arnés sin errores.

## Hallazgos

- Este contenedor era nuevo y no tenía los entornos virtuales. Un commit se hizo con la prueba fallando por eso, sin que el encadenado lo frenara, porque `| tail` oculta el código de salida. Las pruebas se corrieron enseguida y pasan. Desde ahora, las pruebas se corren antes del commit, sin tuberías que oculten el resultado.

## Pendiente

- **Autora:** reevaluar la `1.0.0` sobre la evaluación fija (`REEVALUAR_CONJUNTO_PROPIO = True`), T31 (repetición) y fotos reales.
- **Agente:** T38 (receta `v1.1` con la parte de ajuste y la familia de Google salvo Nano Banana 2) y T39 (compuerta MINOR).
- CP-44 y CP-45 siguen esperando a la autora.
