"""Clases de configuración, una por entorno (patrón Strategy).

Los valores se leen de variables de entorno con nombres en español. Los
atributos de la clase usan los nombres que exigen Flask y sus extensiones
(por ejemplo ``SECRET_KEY`` o ``SQLALCHEMY_DATABASE_URI``), ya que son
impuestos por esas bibliotecas.

Variables de entorno:
    ENTORNO              desarrollo | pruebas | produccion
    CLAVE_SECRETA        Clave para firmar sesiones y tokens.
    URL_BASE_DATOS       Cadena de conexión a PostgreSQL.
    URL_REDIS            Cadena de conexión a Redis.
    URL_FRONTEND         Dirección de la interfaz web (enlaces de los correos).
    SERVIDOR_CORREO      Servidor SMTP (Mailpit en desarrollo, SES en producción).
    PUERTO_CORREO        Puerto SMTP.
    USUARIO_CORREO       Usuario SMTP (vacío en desarrollo).
    CONTRASENIA_CORREO   Contraseña SMTP (vacía en desarrollo).
    USAR_TLS_CORREO      "si" para cifrar la conexión SMTP con STARTTLS.
    REMITENTE_CORREO     Dirección que figura como remitente.
    ADMINISTRADORES      Correos separados por comas que reciben el rol de
                         Administrador al iniciar sesión (funcionalidad 021).
    ALMACENAMIENTO       "local" (desarrollo) o "s3"; en producción siempre S3.
    DIRECTORIO_ALMACENAMIENTO  Carpeta de las imágenes con el almacenamiento local.
    S3_BUCKET            Bucket privado de las imágenes (producción).
    S3_REGION            Región de AWS del bucket (por defecto, eu-west-1, Irlanda;
                         RNF08 CA6).
    S3_ENDPOINT          Dirección de un servicio compatible con S3 (opcional).
    S3_CIFRADO           Cifrado del lado del servidor (por defecto, AES256).
    RUTA_EXIFTOOL        Ejecutable de ExifTool (por defecto, "exiftool" del sistema).
    CARPETA_CONFIANZA_C2PA  Carpeta con la lista de confianza de C2PA (por defecto,
                         ``recursos/confianza_c2pa`` del backend).
    COLA_ANALISIS        "hilo" (desarrollo), "rq" (producción) o "sincronica".
    MODELO_RED_NEURONAL_REGISTRO  De dónde sale el modelo de la capa 4:
                         "hugging_face:<usuario/repositorio>" o "local:<carpeta>"
                         (funcionalidad 012). Vacío: la capa queda "No disponible".
    MODELO_RED_NEURONAL_VERSION   Versión fija del modelo (por ejemplo, 1.0.0).
    CARPETA_MODELOS_ONNX  Dónde se guarda el modelo descargado (por defecto,
                         ``modelos_onnx`` del backend, fuera de Git).
    HF_TOKEN             Token de lectura del registro privado de Hugging Face; solo
                         por el entorno (SSM en producción), nunca en el repositorio.
    PROXIES_DE_CONFIANZA Cantidad de proxies delante de la aplicación (Nginx en
                         producción: 1), para leer la IP real del cliente.

Realiza: RNF01, RNF02, RNF03 (CA1, CA3), RNF22.
"""
import os
import tempfile
from datetime import timedelta
from pathlib import Path

from cachelib import SimpleCache


# Carpeta de las imágenes en desarrollo: está en .gitignore y nunca se sube
# al repositorio (constitución: nada de imágenes de casos reales).
URL_PAQUETE_SSN = (
    "https://datos.gob.ar/api/3/action/package_show?id=entidades-aseguradoras-y-reaseguradoras"
)
DIRECTORIO_ALMACENAMIENTO_LOCAL = Path(__file__).resolve().parents[2] / "almacenamiento_local"
CARPETA_CONFIANZA = Path(__file__).resolve().parents[2] / "recursos" / "confianza_c2pa"
# Modelo de la capa 4 descargado del registro (en .gitignore: nunca se sube).
CARPETA_MODELOS_ONNX = Path(__file__).resolve().parents[2] / "modelos_onnx"
# desplegar.sh escribe el commit desplegado en la raíz de la versión (funcionalidad 029).
ARCHIVO_COMMIT = Path(__file__).resolve().parents[3] / "COMMIT"


def _commit_desplegado():
    """Commit de la versión en ejecución: variable COMMIT o el archivo COMMIT; vacío si no hay."""
    if os.getenv("COMMIT"):
        return os.getenv("COMMIT").strip()
    return ARCHIVO_COMMIT.read_text().strip() if ARCHIVO_COMMIT.is_file() else ""


class ErrorConfiguracion(Exception):
    """La configuración es inválida o está incompleta."""


class ConfiguracionBase:  # pylint: disable=too-many-instance-attributes
    """Valores comunes a todos los entornos.

    Cada subclase redefine solo lo que cambia. ``VARIABLES_OBLIGATORIAS``
    enumera las variables de entorno sin las cuales la aplicación no debe
    arrancar en ese entorno.
    """

    NOMBRE = "base"
    VERSION_APLICACION = "0.3.0"
    # Commit desplegado, guardado con cada análisis (RF56 CA2).
    COMMIT = _commit_desplegado()
    DEBUG = False
    TESTING = False
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    # Verifica cada conexión antes de usarla: si la base se reinició, descarta
    # las conexiones viejas en lugar de fallar en la primera consulta (RNF16).
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True}

    # --- Sesiones del lado del servidor (ADR-0003, RNF01) ---
    # La sesión vive en Redis: cerrar sesión la elimina y la cookie deja de servir.
    SESSION_TYPE = "redis"
    SESSION_PERMANENT = True
    SESSION_KEY_PREFIX = "sesion:"
    # Inactividad máxima: cada solicitud renueva el plazo (RNF01 CA4).
    PERMANENT_SESSION_LIFETIME = timedelta(minutes=30)
    SESSION_REFRESH_EACH_REQUEST = True
    # Duración máxima de una sesión, aunque haya actividad (RNF01 CA4).
    DURACION_MAXIMA_SESION = timedelta(hours=8)
    SESSION_COOKIE_NAME = "sesion"
    SESSION_COOKIE_HTTPONLY = True
    # "Lax" y no "Strict": la vuelta desde Google (027) es una navegación desde
    # otro sitio y con "Strict" llegaría sin la cookie, y se perdería el
    # "state". Las solicitudes que modifican datos siguen protegidas por el
    # token CSRF (RNF02 CA3) y "Lax" no envía la cookie en POST de otros sitios.
    SESSION_COOKIE_SAMESITE = "Lax"
    SESSION_COOKIE_SECURE = False
    REMEMBER_COOKIE_DURATION = timedelta(0)

    # --- Protección CSRF (RNF02 CA3) ---
    WTF_CSRF_ENABLED = True
    WTF_CSRF_HEADERS = ["X-CSRFToken"]
    WTF_CSRF_TIME_LIMIT = None  # el token vive lo que vive la sesión

    # --- Contraseñas y bloqueo (RNF01) ---
    BCRYPT_COSTO = 12
    INTENTOS_ANTES_DE_BLOQUEO = 5
    DURACION_BLOQUEO = timedelta(minutes=15)

    # --- Vigencia de los enlaces enviados por correo ---
    VIGENCIA_TOKEN_VERIFICACION = timedelta(hours=24)
    VIGENCIA_TOKEN_RECUPERACION = timedelta(hours=1)
    VIGENCIA_TOKEN_CAMBIO_CORREO = timedelta(hours=24)
    VIGENCIA_COPIA_DATOS = timedelta(minutes=15)  # RF09 CA2
    # Tiempo para completar el registro después de volver de Google (027).
    VIGENCIA_REGISTRO_GOOGLE = timedelta(minutes=15)

    # --- Organizaciones (funcionalidad 004) ---
    # Límites de cada plan (CP-02, valores propuestos). Son datos configurables
    # para poder ajustarlos sin cambiar el código (RF19 CA3); la 014 los pasará
    # a la base de datos cuando el Administrador pueda cambiar el plan.
    PLANES = {
        "basico": {
            "nombre": "Organización Básico", "miembros": 5, "imagenes_por_caso": 50,
            "analisis_mes": 100, "almacenamiento_gb": 20, "precio": None,
        },
        "profesional": {
            "nombre": "Organización Profesional", "miembros": 25, "imagenes_por_caso": 100,
            "analisis_mes": 500, "almacenamiento_gb": 100, "precio": None,
        },
    }
    PLAN_PERSONAL = {"nombre": "Personal", "imagenes_por_caso": 20, "analisis_mes": 10}
    PLAN_INICIAL_ORGANIZACION = "basico"
    # Precio de cada plan: None se muestra «A confirmar» hasta que la autora lo defina (032).
    # Cobro del plan por transferencia: hoy simulado con la forma de Cresium (CP-34, ADR-0020).
    PROVEEDOR_PAGOS = "cresium_simulado"
    VIGENCIA_INVITACION = timedelta(days=7)  # RN10

    # --- Imágenes (funcionalidad 006) ---
    TAMANIO_MAXIMO_IMAGEN = 20 * 1024 * 1024  # RN22 (propuesta)
    # Flask corta antes las solicitudes más grandes; se deja margen para el formulario.
    MAX_CONTENT_LENGTH = TAMANIO_MAXIMO_IMAGEN + 1024 * 1024
    VIGENCIA_ENLACE_ARCHIVO = timedelta(minutes=5)  # RF35 CA2
    REINTENTOS_CORREO = (30, 120)  # segundos de espera antes de cada reintento (RF47 CA3)
    LADO_MINIATURA = 480  # píxeles del lado mayor de la vista previa

    # --- Análisis (funcionalidad 007) ---
    # Un análisis en curso que no avanza en este tiempo se considera
    # interrumpido y queda Fallido (RF46 CA2).
    TIEMPO_MAXIMO_SIN_AVANCE = timedelta(minutes=15)

    # --- Términos de Uso y Política de Privacidad vigentes (RNF08 CA1) ---
    # 054: versión 2.0. Quien aceptó una anterior tiene que aceptarla para seguir (la API
    # responde «terminos_pendientes» salvo en sesión, perfil y salud). Tiene que coincidir con
    # VERSION_DOCUMENTOS_LEGALES del frontend (lo verifica una prueba).
    VERSION_TERMINOS = "2.0"
    # 054: Acuerdo de tratamiento de datos que acepta el Referente al crear una organización.
    VERSION_ACUERDO_DATOS = "1.0"

    # --- Correo ---
    PROVEEDOR_CORREO = "smtp"

    VARIABLES_OBLIGATORIAS = ()

    def __init__(self):
        """Lee los valores desde las variables de entorno."""
        # pylint: disable=invalid-name
        self.SECRET_KEY = os.getenv("CLAVE_SECRETA")
        self.SQLALCHEMY_DATABASE_URI = os.getenv("URL_BASE_DATOS")
        self.URL_REDIS = os.getenv("URL_REDIS", "redis://localhost:6379/0")
        self.URL_FRONTEND = os.getenv("URL_FRONTEND", "http://localhost:5173")
        self.SERVIDOR_CORREO = os.getenv("SERVIDOR_CORREO", "localhost")
        self.PUERTO_CORREO = int(os.getenv("PUERTO_CORREO", "1025"))
        self.USUARIO_CORREO = os.getenv("USUARIO_CORREO", "")
        self.CONTRASENIA_CORREO = os.getenv("CONTRASENIA_CORREO", "")
        self.USAR_TLS_CORREO = os.getenv("USAR_TLS_CORREO", "no").lower() == "si"
        # Quien administra el servidor designa a los administradores; la
        # interfaz nunca ofrece ese rol (funcionalidad 021).
        self.ADMINISTRADORES = frozenset(
            correo.strip().lower()
            for correo in os.getenv("ADMINISTRADORES", "").split(",")
            if correo.strip()
        )
        self.REMITENTE_CORREO = os.getenv(
            "REMITENTE_CORREO", "evidentIA <no-responder@localhost>"
        )
        # Almacenamiento de imágenes: "local" (carpeta del servidor) o "s3".
        self.ALMACENAMIENTO = os.getenv("ALMACENAMIENTO", "local")
        self.DIRECTORIO_ALMACENAMIENTO = os.getenv(
            "DIRECTORIO_ALMACENAMIENTO", str(DIRECTORIO_ALMACENAMIENTO_LOCAL)
        )
        self.S3_BUCKET = os.getenv("S3_BUCKET", "")
        self.S3_REGION = os.getenv("S3_REGION", "eu-west-1")
        self.S3_ENDPOINT = os.getenv("S3_ENDPOINT", "")
        self.S3_CIFRADO = os.getenv("S3_CIFRADO", "AES256") or None
        # Análisis: ExifTool del sistema y cola "hilo" (desarrollo), "rq" o "sincronica".
        self.RUTA_EXIFTOOL = os.getenv("RUTA_EXIFTOOL", "exiftool")
        self.CARPETA_CONFIANZA_C2PA = os.getenv("CARPETA_CONFIANZA_C2PA", "") or str(
            CARPETA_CONFIANZA
        )
        self.COLA_ANALISIS = os.getenv("COLA_ANALISIS", "hilo")
        # Capa 4 (funcionalidad 012, ADR-0014): registro y versión fija del modelo. Sin
        # configurar, la capa queda "No disponible" y el resto del análisis sigue (RN26).
        self.MODELO_RED_NEURONAL_REGISTRO = os.getenv("MODELO_RED_NEURONAL_REGISTRO", "")
        self.MODELO_RED_NEURONAL_VERSION = os.getenv("MODELO_RED_NEURONAL_VERSION", "")
        self.CARPETA_MODELOS_ONNX = os.getenv("CARPETA_MODELOS_ONNX", "") or str(
            CARPETA_MODELOS_ONNX
        )
        # Sello de tiempo en Hedera (funcionalidad 023, ADR-0018): hedera | simulado | desactivado.
        # En producción no se simula nunca: sin configurar, queda desactivado.
        self.SELLO_TIEMPO = os.getenv(
            "SELLO_TIEMPO", "desactivado" if self.NOMBRE == "produccion" else "simulado"
        )
        # Cuenta, clave y tema de Hedera: solo por variables de entorno (SSM en producción),
        # nunca en el repositorio.
        # Verificación de identidad del Referente de una aseguradora (035, CP-35):
        # simulado | desactivado (identik cuando esté su API). Simulada en desarrollo;
        # en pruebas y en producción, desactivada salvo que se configure.
        self.VERIFICACION_IDENTIDAD = os.getenv(
            "VERIFICACION_IDENTIDAD", "simulado" if self.NOMBRE == "desarrollo" else "desactivado"
        )
        self.HEDERA_RED = os.getenv("HEDERA_RED", "testnet")
        self.HEDERA_CUENTA = os.getenv("HEDERA_CUENTA", "")
        self.HEDERA_CLAVE = os.getenv("HEDERA_CLAVE", "")
        self.HEDERA_TEMA = os.getenv("HEDERA_TEMA", "")
        self.HEDERA_URL_MIRROR = os.getenv("HEDERA_URL_MIRROR", "")
        # Inicio de sesión con Google (funcionalidad 027): sin estos dos valores,
        # el botón no se muestra. El secreto solo llega por el entorno (SSM).
        self.GOOGLE_ID_CLIENTE = os.getenv("GOOGLE_ID_CLIENTE", "")
        self.GOOGLE_SECRETO_CLIENTE = os.getenv("GOOGLE_SECRETO_CLIENTE", "")
        # reCAPTCHA de Google Cloud (051): sin los tres valores queda desactivado. La clave del
        # sitio y el proyecto son públicos; la clave de API va como SecureString en SSM.
        self.RECAPTCHA_PROYECTO = os.getenv("RECAPTCHA_PROYECTO", "")
        self.RECAPTCHA_CLAVE_SITIO = os.getenv("RECAPTCHA_CLAVE_SITIO", "")
        self.RECAPTCHA_CLAVE_API = os.getenv("RECAPTCHA_CLAVE_API", "")
        self.RECAPTCHA_UMBRAL = float(os.getenv("RECAPTCHA_UMBRAL", "0.5"))
        # Catálogo de la SSN (052): de dónde se baja y dónde se guarda la copia actualizada,
        # fuera de la carpeta de cada versión para que no se pierda al desplegar.
        self.URL_CATALOGO_SSN = os.getenv("URL_CATALOGO_SSN", URL_PAQUETE_SSN)
        self.CARPETA_CATALOGOS = os.getenv(
            "CARPETA_CATALOGOS",
            "/opt/plataforma/datos/catalogos" if self.NOMBRE == "produccion"
            else str(DIRECTORIO_ALMACENAMIENTO_LOCAL / "catalogos"),
        )
        # Proxies delante de la aplicación: 0 en desarrollo, 1 (Nginx) en producción.
        self.PROXIES_DE_CONFIANZA = int(os.getenv("PROXIES_DE_CONFIANZA", "0"))

    def validar(self):
        """Verifica que existan todas las variables obligatorias del entorno.

        Raises:
            ErrorConfiguracion: con la lista de variables faltantes.
        """
        faltantes = [nombre for nombre in self.VARIABLES_OBLIGATORIAS if not os.getenv(nombre)]
        if faltantes:
            raise ErrorConfiguracion(
                f"Faltan variables de entorno obligatorias para el entorno "
                f"'{self.NOMBRE}': {', '.join(faltantes)}"
            )


class ConfiguracionDesarrollo(ConfiguracionBase):
    """Entorno local de la desarrolladora: depuración activa."""

    NOMBRE = "desarrollo"
    DEBUG = True
    VARIABLES_OBLIGATORIAS = ("URL_BASE_DATOS",)

    def __init__(self):
        """Usa una clave secreta de desarrollo si no se definió una."""
        super().__init__()
        self.SECRET_KEY = self.SECRET_KEY or "clave-solo-para-desarrollo"


class ConfiguracionPruebas(ConfiguracionBase):  # pylint: disable=too-many-instance-attributes
    """Entorno de pruebas automatizadas: todo en memoria.

    Nunca usa la base de datos de desarrollo ni la de producción
    (constitución, principio 5). Las sesiones viven en memoria, los correos
    se guardan en una lista en lugar de enviarse y bcrypt usa el costo
    mínimo para que las pruebas sean rápidas.
    """

    NOMBRE = "pruebas"
    TESTING = True
    SESSION_TYPE = "cachelib"
    WTF_CSRF_ENABLED = False
    BCRYPT_COSTO = 4
    PROVEEDOR_CORREO = "memoria"

    def __init__(self):
        """Fija valores aislados e independientes del archivo .env."""
        super().__init__()
        # pylint: disable=invalid-name
        self.SECRET_KEY = "clave-de-pruebas"
        self.SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"
        self.URL_REDIS = "redis://localhost:6379/15"
        self.URL_FRONTEND = "http://frontend.prueba"
        self.ADMINISTRADORES = frozenset()
        self.SESSION_CACHELIB = SimpleCache()
        # Cada aplicación de prueba usa su propia carpeta temporal.
        self.ALMACENAMIENTO = "local"
        self.COLA_ANALISIS = "sincronica"
        self.DIRECTORIO_ALMACENAMIENTO = tempfile.mkdtemp(prefix="almacenamiento-pruebas-")
        # Las pruebas que usan la capa 4 configuran un registro local con un modelo diminuto.
        self.MODELO_RED_NEURONAL_REGISTRO = ""
        self.MODELO_RED_NEURONAL_VERSION = ""


class ConfiguracionProduccion(ConfiguracionBase):
    """Entorno de producción: todas las variables son obligatorias."""

    NOMBRE = "produccion"
    SESSION_COOKIE_SECURE = True  # la cookie solo viaja por HTTPS (RNF02 CA2)
    VARIABLES_OBLIGATORIAS = (
        "CLAVE_SECRETA",
        "URL_BASE_DATOS",
        "URL_REDIS",
        "URL_FRONTEND",
        "SERVIDOR_CORREO",
        "REMITENTE_CORREO",
        "S3_BUCKET",
    )

    def __init__(self):
        """En producción, las imágenes van a S3 (RNF03) y los análisis a RQ (ADR-0004)."""
        super().__init__()
        self.ALMACENAMIENTO = "s3"  # pylint: disable=invalid-name
        self.COLA_ANALISIS = "rq"  # pylint: disable=invalid-name
        self.PROXIES_DE_CONFIANZA = int(  # pylint: disable=invalid-name
            os.getenv("PROXIES_DE_CONFIANZA", "1")
        )
