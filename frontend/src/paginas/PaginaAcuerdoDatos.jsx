/**
 * Acuerdo de tratamiento de datos de las organizaciones (funcionalidad 054).
 *
 * Lo acepta el Referente al crear un estudio jurídico o una aseguradora. Pone
 * por escrito lo que exige la Ley 25.326 (art. 25) a quien trata datos por
 * cuenta de terceros: para qué se usan, que no se ceden, cómo se protegen,
 * quiénes ayudan a prestar el servicio, qué pasa ante un incidente y que se
 * destruyen al terminar. La versión aceptada queda en la organización y en la
 * auditoría. Texto provisorio, para revisar con los tutores.
 *
 * Realiza: RNF03, RNF08; 054.
 */
import { Link } from 'react-router'
import DisposicionLegal from '../componentes/DisposicionLegal.jsx'
import { VERSION_ACUERDO_DATOS } from '../utilidades/legales.js'

export default function PaginaAcuerdoDatos() {
  return (
    <DisposicionLegal>
      <h1>Acuerdo de tratamiento de datos</h1>
      <p className="nota">
        Versión {VERSION_ACUERDO_DATOS} · Texto provisorio, pendiente de revisión legal.
      </p>

      <h2>1. Partes y objeto</h2>
      <p>
        Este acuerdo lo acepta el Referente de un estudio jurídico o de una aseguradora (la
        organización) al crearla en evidentIA. La organización decide qué fotos y datos carga y para
        qué caso o siniestro: es la responsable de esos datos. evidentIA los trata solo para prestarle
        el servicio de análisis (Ley 25.326, art. 25).
      </p>

      <h2>2. Qué datos y para qué</h2>
      <p>
        Las fotos de los casos o siniestros, sus metadatos, los resultados de los análisis, los
        informes y los datos de los miembros de la organización. Se usan solo para analizar las fotos,
        generar y sellar los informes y administrar la organización. No se ceden a terceros, no se
        usan con otro fin y no se usan para entrenar modelos.
      </p>

      <h2>3. Datos de salud</h2>
      <p>
        Las fotos pueden mostrar lesiones, que son datos de salud (datos sensibles). La organización
        se compromete a cargar solo fotos que tenga derecho a usar; cuando se las pide a la persona
        afectada con un enlace, la plataforma le pide su consentimiento expreso antes de que las suba.
      </p>

      <h2>4. Medidas de seguridad</h2>
      <p>
        Cifrado en tránsito y en reposo, acceso por permisos de cada caso, enlaces a los archivos que
        vencen a los 5 minutos, registro de auditoría de cada acción, respaldos diarios y monitoreo. El
        detalle técnico está en la <Link to="/privacidad">Política de Privacidad</Link>.
      </p>

      <h2>5. Quiénes ayudan a prestar el servicio</h2>
      <p>
        Proveedores que tratan los datos solo por cuenta de evidentIA y no pueden usarlos para fines
        propios:
      </p>
      <ul>
        <li>
          <strong>Alojamiento y correo</strong>: servidores y almacenamiento cifrado en la Unión
          Europea, y el envío de los correos de la plataforma.
        </li>
        <li>
          <strong>Sello de tiempo</strong>: la red pública Hedera recibe solo la huella digital de cada
          foto e informe, nunca la foto ni los datos del caso.
        </li>
        <li>
          <strong>Inicio de sesión y protección contra robots</strong>: Google, sin acceso a los casos.
        </li>
        <li>
          <strong>Cobro de los planes y verificación de identidad</strong> de las aseguradoras: solo los
          datos necesarios para cobrar y verificar.
        </li>
      </ul>

      <h2>6. Incidentes de seguridad</h2>
      <p>
        Si un incidente compromete datos de la organización, evidentIA avisa al Referente dentro de las
        72 horas de confirmado, con lo que pasó, los datos afectados y lo que se hizo.
      </p>

      <h2>7. Conservación y fin del servicio</h2>
      <p>
        Los casos se conservan durante el plazo de retención y después se destruyen, con aviso previo.
        Si la organización se elimina, sus casos, fotos e informes se destruyen. Cada persona puede
        descargar una copia de sus datos desde «Mi perfil».
      </p>

      <h2>8. Derechos de las personas</h2>
      <p>
        Si una persona pide acceder a sus datos o que se borren, la organización lo resuelve desde la
        plataforma (por ejemplo, borrando las fotos del caso). evidentIA colabora con lo que haga falta.
      </p>
    </DisposicionLegal>
  )
}
