/**
 * Aceptar la versión nueva de los Términos de Uso (funcionalidad 054).
 *
 * Quien aceptó una versión anterior llega acá antes de seguir usando la
 * plataforma. Puede leer la versión completa, aceptarla y volver a donde iba,
 * o no aceptarla: en ese caso puede descargar sus datos o eliminar su cuenta
 * desde «Mi perfil», o cerrar la sesión. La aceptación queda registrada.
 *
 * Realiza: RF01 (CA2); RNF08; 054.
 */
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { aceptarTerminos } from '../api/perfil.js'
import Aviso from '../componentes/Aviso.jsx'
import { useSesion } from '../hooks/useSesion.js'
import { terminosPendientes, VERSION_DOCUMENTOS_LEGALES } from '../utilidades/legales.js'

const NOVEDADES = [
  'evidentIA trata las fotos solo por cuenta de quien las carga y las borra al vencer el plazo.',
  'Las fotos pueden mostrar datos de salud: la persona afectada da su consentimiento expreso.',
  'Dentro de los 10 días de pagado el plan, podés arrepentirte en un paso y se devuelve el pago.',
  'Se publican la disponibilidad objetivo, el límite de responsabilidad y la ley aplicable.',
]

export default function PaginaAceptarTerminos() {
  const { usuario, actualizarUsuario, cerrarSesion } = useSesion()
  const navegar = useNavigate()
  const { state } = useLocation()
  const [acepta, setAcepta] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState(null)

  if (!terminosPendientes(usuario)) return <Navigate to={state?.desde ?? '/'} replace />

  async function aceptar(evento) {
    evento.preventDefault()
    if (!acepta) {
      setError('Marcá la casilla para aceptar los Términos.')
      return
    }
    setEnviando(true)
    setError(null)
    try {
      actualizarUsuario(await aceptarTerminos())
      navegar(state?.desde ?? '/', { replace: true })
    } catch (falla) {
      setError(falla.message)
      setEnviando(false)
    }
  }

  return (
    <>
      <h1>Actualizamos los Términos de Uso</h1>
      <p>
        Publicamos la versión {VERSION_DOCUMENTOS_LEGALES}. Para seguir usando la plataforma, leela y aceptala. Estos
        son los cambios principales:
      </p>
      <ul className="lista-simple">
        {NOVEDADES.map((novedad) => (
          <li key={novedad}>{novedad}</li>
        ))}
      </ul>
      {error && <Aviso tipo="error">{error}</Aviso>}
      <form onSubmit={aceptar} className="formulario" noValidate>
        <label className="opcion">
          <input type="checkbox" checked={acepta} onChange={(evento) => setAcepta(evento.target.checked)} />
          <span>
            Leí y acepto los{' '}
            <Link to="/terminos" target="_blank" rel="noopener">
              Términos de Uso
            </Link>{' '}
            y la{' '}
            <Link to="/privacidad" target="_blank" rel="noopener">
              Política de Privacidad
            </Link>
            .
          </span>
        </label>
        <button type="submit" className="boton boton--ancho" disabled={enviando}>
          {enviando ? 'Guardando…' : 'Aceptar y seguir'}
        </button>
      </form>
      <p className="nota">
        Si no los aceptás, podés <Link to="/perfil">descargar tus datos o eliminar tu cuenta</Link> desde «Mi perfil», o{' '}
        <button type="button" className="boton-enlace" onClick={() => cerrarSesion()}>
          cerrar la sesión
        </button>
        .
      </p>
    </>
  )
}
