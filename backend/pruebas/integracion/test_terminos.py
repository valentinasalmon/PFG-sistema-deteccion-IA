"""Términos de Uso versión 2.0 con aceptación obligatoria (funcionalidad 054).

Realiza: 054 CA3.
"""
# pylint: disable=unused-argument,redefined-outer-name
import re
from pathlib import Path

from app.configuracion.entornos import ConfiguracionBase
from pruebas.conftest import entradas_auditoria, modificar_usuario

LEGALES_FRONTEND = (
    Path(__file__).resolve().parents[3] / "frontend" / "src" / "utilidades" / "legales.js"
)


def test_la_version_del_backend_coincide_con_la_del_frontend():
    """Si una cambia sin la otra, la interfaz no pediría aceptar o pediría sin fin."""
    texto = LEGALES_FRONTEND.read_text(encoding="utf-8")
    version = re.search(r"VERSION_DOCUMENTOS_LEGALES = '([^']+)'", texto).group(1)
    assert version == ConfiguracionBase.VERSION_TERMINOS
    acuerdo = re.search(r"VERSION_ACUERDO_DATOS = '([^']+)'", texto).group(1)
    assert acuerdo == ConfiguracionBase.VERSION_ACUERDO_DATOS


def test_quien_acepto_una_version_vieja_tiene_que_aceptar_la_nueva(
    aplicacion, cliente, sesion_iniciada
):
    """La API se frena hasta aceptar; sesión y perfil siguen; la aceptación se audita."""
    modificar_usuario(aplicacion, {"version_terminos": "1.0"})

    sesion = cliente.get("/api/sesion").get_json()["usuario"]
    assert sesion["version_terminos"] == "1.0"
    frenada = cliente.get("/api/casos")
    assert frenada.status_code == 403
    assert frenada.get_json()["codigo"] == "terminos_pendientes"
    assert cliente.get("/api/perfil").status_code == 200

    aceptada = cliente.post("/api/perfil/terminos")
    assert aceptada.status_code == 200
    assert aceptada.get_json()["usuario"]["version_terminos"] == "2.0"
    assert cliente.get("/api/casos").status_code == 200

    entrada = entradas_auditoria(aplicacion, "cuenta.aceptacion_terminos")[-1]
    assert entrada["detalle"] == {"anterior": "1.0", "version": "2.0"}
    # Aceptar otra vez no agrega entradas.
    cliente.post("/api/perfil/terminos")
    assert len(entradas_auditoria(aplicacion, "cuenta.aceptacion_terminos")) == 1


def test_con_la_version_vigente_no_se_frena_nada(cliente, sesion_iniciada):
    """Quien se registra hoy acepta la versión vigente."""
    assert cliente.get("/api/sesion").get_json()["usuario"]["version_terminos"] == "2.0"
    assert cliente.get("/api/casos").status_code == 200


def test_crear_una_organizacion_exige_el_acuerdo_de_datos(aplicacion, cliente, correos):
    """Sin aceptar el acuerdo no se crea; al aceptarlo queda la versión registrada."""
    # pylint: disable=import-outside-toplevel
    from app.modelos.organizacion import Organizacion
    from pruebas.conftest import datos_registro

    sin_acuerdo = cliente.post("/api/cuentas/registro", json=datos_registro(
        nombre_estudio="Estudio Pérez", acepta_acuerdo_datos=False,
    ))
    assert sin_acuerdo.status_code == 400
    assert "acepta_acuerdo_datos" in sin_acuerdo.get_json()["errores"]

    con_acuerdo = cliente.post("/api/cuentas/registro", json=datos_registro(
        nombre_estudio="Estudio Pérez",
    ))
    assert con_acuerdo.status_code == 201
    with aplicacion.app_context():
        organizacion = Organizacion.query.filter_by(nombre="Estudio Pérez").one()
        assert organizacion.version_acuerdo_datos == "1.0"
        assert organizacion.acuerdo_datos_aceptado_en is not None
    creacion = entradas_auditoria(aplicacion, "organizacion.creacion")[-1]
    assert creacion["detalle"]["acuerdo_datos"] == "1.0"
