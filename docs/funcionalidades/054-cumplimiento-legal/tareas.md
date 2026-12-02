# 054 · Tareas

- [x] **T01**: Consentimiento expreso de la persona afectada (texto versionado en `servicio_enlaces_carga.py`) y párrafo de datos de salud en la Política de Privacidad.
- [x] **T02**: Términos de Uso 2.0 (`PaginaTerminos.jsx`).
  - Aceptación obligatoria: `VERSION_TERMINOS`, freno de la API en `seguridad/autenticacion.py`, `POST /api/perfil/terminos`, guarda y pantalla `/aceptar-terminos`.
  - Prueba de que las versiones del backend y del frontend coinciden.
- [x] **T03**: Acuerdo de tratamiento de datos.
  - Página `/acuerdo-de-datos`.
  - Casilla en el registro común, en el registro con Google y en «Crear estudio».
  - Validación en `servicio_organizaciones.py`, migración `d6f8a0b2c054` y auditoría.
- [x] **T04**: Política de Privacidad 2.0 (incidentes, región, plazos de los arts. 14 y 16, personas sin cuenta).
- [x] **T05**: Declaración al subir fotos (computadora y QR), validada en el backend y en el recorrido del abogado.
- [x] **T06**: Arrepentimiento del pago del alta dentro de los 10 días (`POST /api/organizaciones/<id>/arrepentimiento`, fila en Ajustes de la organización).
- [x] **T07**: Sensores (con `/acuerdo-de-datos`), recorridos en computadora y celular y documentación.
- [ ] **T08**: Revisión de los textos y de CP-45 con los tutores (autora).
