"""Ruta de salud de la API.

GET /api/salud
    200: todos los componentes responden.
    503: algún componente no responde (indica cuál).
    Incluye además el estado del sello en Hedera, que no cambia el código.

Realiza: CA2 y CA3 de la funcionalidad 001; RF37 (estado del sello).
"""
from flask import Blueprint, current_app, jsonify

from app.servicios.fabrica import crear_catalogo_aseguradoras, crear_servicio_recaptcha
from app.servicios.servicio_salud import crear_servicio_salud, resumen_del_sello

salud_bp = Blueprint("salud", __name__, url_prefix="/api")


@salud_bp.get("/salud")
def obtener_salud():
    """Informa el estado de la API, la base de datos, Redis y el sello en Hedera."""
    servicio = crear_servicio_salud(current_app.config["URL_REDIS"])
    estado = servicio.obtener_estado()
    cuerpo = {
        "estado": "ok" if estado.saludable else "degradado",
        "componentes": estado.componentes,
        "entorno": current_app.config["NOMBRE"],
        "version": current_app.config["VERSION_APLICACION"],
        "sello": resumen_del_sello(
            current_app.config["SELLO_TIEMPO"], current_app.config["HEDERA_RED"]
        ),
        # 051: si los formularios públicos piden reCAPTCHA.
        "recaptcha": {"activo": crear_servicio_recaptcha(current_app.config).activo},
        # 052: de cuándo es el catálogo de aseguradoras de la SSN.
        "catalogo_ssn": crear_catalogo_aseguradoras(current_app.config).metadatos(),
    }
    return jsonify(cuerpo), 200 if estado.saludable else 503
