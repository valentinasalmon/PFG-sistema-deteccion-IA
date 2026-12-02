/**
 * Términos de Uso de la plataforma (versión 2.0, borrador para revisar con los tutores).
 *
 * La versión 2.0 (funcionalidad 054) suma lo que la versión 1.0 no decía y un
 * contrato de servicio tiene que decir: que evidentIA trata las fotos por
 * cuenta del cliente, el nivel de servicio, la baja y el arrepentimiento, el
 * límite de responsabilidad, la propiedad de los datos, el uso prohibido, que
 * es un proyecto académico, y la ley aplicable. Al publicarse una versión
 * nueva, quien aceptó una anterior tiene que aceptarla para seguir usando la
 * plataforma (``/aceptar-terminos``); la versión aceptada queda registrada.
 *
 * Realiza: RF01 (CA2), RN27; RNF08; 054.
 */
import { Link } from 'react-router'
import AvisoProvisorio from '../componentes/AvisoProvisorio.jsx'
import DisposicionLegal from '../componentes/DisposicionLegal.jsx'

export default function PaginaTerminos() {
  return (
    <DisposicionLegal>
      <h1>Términos de Uso</h1>
      <AvisoProvisorio />

      <h2>1. Qué ofrece la plataforma</h2>
      <p>
        evidentIA realiza una evaluación preliminar de imágenes aportadas como prueba en
        siniestros automovilísticos y laborales. Cada imagen se analiza con técnicas
        independientes (metadatos, credenciales de contenido, niveles de error y una red neuronal
        que estima si la imagen fue generada con IA). El resultado se entrega en un informe
        explicativo, con su huella registrada en una red pública para que cualquiera compruebe que
        no fue alterado.
      </p>

      <h2>2. Los resultados son indicios, no veredictos</h2>
      <p>
        Los análisis muestran indicios de posible manipulación o generación artificial. No
        constituyen una pericia ni una conclusión definitiva sobre la autenticidad de una imagen, y
        cada técnica tiene limitaciones conocidas (por ejemplo, las fotos reenviadas por
        aplicaciones de mensajería pierden sus metadatos). Ante cualquier decisión relevante,
        consultá con un perito especializado. Las decisiones que tomes con el informe son tuyas.
      </p>

      <h2>3. Cuenta y seguridad</h2>
      <p>
        La cuenta es personal. Sos responsable de mantener la confidencialidad de tu contraseña y
        de cerrar la sesión en equipos compartidos. Si notás un acceso que no reconocés, cambiá la
        contraseña y avisá a quien administre tu organización. El perfil elegido al registrarte no
        puede modificarse:
      </p>
      <ul>
        <li>
          <strong>Abogado o abogada</strong>: trabaja con casos, solo o en un estudio jurídico, para
          evaluar si conviene ofrecer una foto como prueba o pedir una pericia. La cuenta personal
          es gratuita; el estudio paga un plan.
        </li>
        <li>
          <strong>Aseguradora</strong>: trabaja con siniestros, siempre dentro de la organización
          de su compañía, para decidir si un siniestro se liquida o se deriva a verificación. La
          organización paga un plan, la aprueba el Administrador de la plataforma y su equipo entra
          por invitación.
        </li>
      </ul>

      <h2>4. Uso de las imágenes</h2>
      <p>
        Solo podés cargar imágenes que tengas derecho a utilizar para el caso o el siniestro en el
        que trabajás, y lo declarás al cargarlas. Si le pedís fotos a la persona afectada con un
        enlace, ella da su consentimiento expreso antes de subirlas, también para los datos de
        salud que puedan mostrar (por ejemplo, una lesión).
      </p>

      <h2>5. Tratamiento de los datos por cuenta del cliente</h2>
      <p>
        Con las fotos y los datos de los casos, evidentIA actúa por cuenta de quien los carga
        (Ley 25.326, art. 25): los usa solo para prestar el servicio, no los cede ni los usa para
        otro fin (tampoco para entrenar modelos) y los destruye al vencer el plazo de conservación
        o al eliminarse el caso. Las organizaciones lo aceptan, además, en el{' '}
        <Link to="/acuerdo-de-datos">Acuerdo de tratamiento de datos</Link>. Cómo se cuidan los
        datos se explica en la <Link to="/privacidad">Política de Privacidad</Link>.
      </p>

      <h2>6. Organizaciones, planes, baja y arrepentimiento</h2>
      <p>
        Quien crea una organización es su Referente: invita a su equipo, define los permisos y
        responde por el uso que hacen sus miembros. Los planes se pagan por adelantado y sus
        límites (miembros, análisis por mes e imágenes por caso) se muestran antes de pagar. Si el
        Administrador rechaza una organización, el pago se devuelve.
      </p>
      <p>
        Dentro de los <strong>10 días</strong> de acreditado el pago del plan de una organización
        nueva, el Referente puede arrepentirse desde la página de la organización, en un solo paso:
        el pago se devuelve completo y la organización vuelve a quedar con el pago pendiente, sin
        perder sus casos. Los planes de este proyecto no se renuevan solos.
      </p>

      <h2>7. Disponibilidad y soporte</h2>
      <p>
        La disponibilidad objetivo es del 99 % mensual, sin contar los mantenimientos anunciados
        en la plataforma. La base de datos se respalda todos los días. La plataforma se vigila de
        forma automática y el estado de cada servicio se publica en{' '}
        <Link to="/estado">Estado del sistema</Link>. No se garantiza un funcionamiento sin
        interrupciones ni que un análisis detecte toda manipulación.
      </p>

      <h2>8. Responsabilidad</h2>
      <p>
        evidentIA no responde por las decisiones tomadas solo sobre la base de los indicios del
        informe (punto 2), ni por el contenido de las imágenes que cargan las personas usuarias.
        Fuera de esos casos, y salvo dolo o culpa grave, su responsabilidad se limita al importe
        pagado por el plan en los últimos 12 meses.
      </p>

      <h2>9. Propiedad y copia de los datos</h2>
      <p>
        El software, la marca y los informes como formato son de evidentIA. Las imágenes y los
        casos son de quien los carga. Podés descargar una copia de tus datos desde «Mi perfil» en
        cualquier momento.
      </p>

      <h2>10. Uso no permitido</h2>
      <p>
        No está permitido intentar acceder a datos de otras personas, vulnerar la seguridad de la
        plataforma, automatizar su uso sin autorización, cargar imágenes ilícitas ni usar los
        informes para engañar a terceros. Ante un uso no permitido o la falta de pago, la cuenta o
        la organización pueden suspenderse.
      </p>

      <h2>11. Proyecto académico</h2>
      <p>
        evidentIA es un Proyecto Final de Grado de Ingeniería en Sistemas de Información. Mientras
        lo sea, los cobros de los planes pueden ser simulados y algunas funciones están en
        prueba; se indica en cada pantalla cuando corresponde.
      </p>

      <h2>12. Ley aplicable</h2>
      <p>
        Estos términos se rigen por las leyes de la República Argentina, en particular la Ley
        25.326 de Protección de los Datos Personales. Ante un conflicto, intervienen los
        tribunales competentes según esas leyes.
      </p>

      <h2>13. Cambios en estos términos</h2>
      <p>
        Si estos términos cambian, se publica una versión nueva y se te pide aceptarla antes de
        seguir usando la plataforma. Si no la aceptás, podés descargar tus datos y eliminar tu
        cuenta desde «Mi perfil». Queda registrado qué versión aceptaste y cuándo.
      </p>
    </DisposicionLegal>
  )
}
