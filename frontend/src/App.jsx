/**
 * Componente raíz: define las rutas de la aplicación.
 *
 * - Pantallas de acceso (solo sin sesión): inicio de sesión, registro y
 *   recuperación de la contraseña.
 * - Pantallas de enlaces recibidos por correo (incluida la invitación a una
 *   organización), la carga desde el celular con un QR (024), el pago del
 *   plan (032) y textos legales: accesibles con o sin sesión.
 * - Portada pública (033): en ``/`` sin sesión y en ``/presentacion`` siempre.
 * - Pantallas internas: requieren sesión (CA22). Las de casos y
 *   organizaciones no son para la administradora, y el tablero de
 *   administración es solo para ella (funcionalidad 028).
 *
 * Realiza: CA22 de la funcionalidad 002; pantallas de las funcionalidades 004
 * y 005.
 */
import { Route, Routes } from 'react-router'
import { DisposicionAcceso, DisposicionInterna } from './componentes/Disposiciones.jsx'
import {
  RutaPortada,
  RutaProtegida,
  RutaSoloAdministracion,
  RutaSoloUsuarios,
  RutaSoloVisitantes,
} from './rutas/Rutas.jsx'
import PaginaAdministracion from './paginas/PaginaAdministracion.jsx'
import PaginaAceptarTerminos from './paginas/PaginaAceptarTerminos.jsx'
import PaginaAcuerdoDatos from './paginas/PaginaAcuerdoDatos.jsx'
import PaginaCargaCelular from './paginas/PaginaCargaCelular.jsx'
import PaginaCaso from './paginas/PaginaCaso.jsx'
import PaginaCasos from './paginas/PaginaCasos.jsx'
import PaginaConfirmarCorreo from './paginas/PaginaConfirmarCorreo.jsx'
import PaginaEstado from './paginas/PaginaEstado.jsx'
import PaginaProbarCelular from './paginas/PaginaProbarCelular.jsx'
import PaginaIniciarSesion from './paginas/PaginaIniciarSesion.jsx'
import PaginaInvitacion from './paginas/PaginaInvitacion.jsx'
import PaginaInicio from './paginas/PaginaInicio.jsx'
import PaginaNoEncontrada from './paginas/PaginaNoEncontrada.jsx'
import PaginaNuevaOrganizacion from './paginas/PaginaNuevaOrganizacion.jsx'
import PaginaNuevoCaso from './paginas/PaginaNuevoCaso.jsx'
import PaginaOrganizacion from './paginas/PaginaOrganizacion.jsx'
import PaginaOrganizaciones from './paginas/PaginaOrganizaciones.jsx'
import PaginaPago from './paginas/PaginaPago.jsx'
import PaginaVerificacionIdentidad from './paginas/PaginaVerificacionIdentidad.jsx'
import PaginaPerfil from './paginas/PaginaPerfil.jsx'
import PaginaPortada from './paginas/PaginaPortada.jsx'
import PaginaPrivacidad from './paginas/PaginaPrivacidad.jsx'
import PaginaRecuperarContrasenia from './paginas/PaginaRecuperarContrasenia.jsx'
import PaginaRegistro from './paginas/PaginaRegistro.jsx'
import PaginaRegistroGoogle from './paginas/PaginaRegistroGoogle.jsx'
import PaginaRestablecerContrasenia from './paginas/PaginaRestablecerContrasenia.jsx'
import PaginaTerminos from './paginas/PaginaTerminos.jsx'
import PaginaVerificarCorreo from './paginas/PaginaVerificarCorreo.jsx'
import PaginaVerificarInforme from './paginas/PaginaVerificarInforme.jsx'
import PaginaVerificarSinEvidentia from './paginas/PaginaVerificarSinEvidentia.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/presentacion" element={<PaginaPortada />} />

      <Route element={<DisposicionAcceso />}>
        <Route element={<RutaSoloVisitantes />}>
          <Route path="/iniciar-sesion" element={<PaginaIniciarSesion />} />
          <Route path="/registro" element={<PaginaRegistro />} />
          <Route path="/registro/google" element={<PaginaRegistroGoogle />} />
          <Route path="/recuperar-contrasenia" element={<PaginaRecuperarContrasenia />} />
        </Route>
        <Route path="/verificar-correo" element={<PaginaVerificarCorreo />} />
        <Route path="/restablecer-contrasenia" element={<PaginaRestablecerContrasenia />} />
        <Route path="/confirmar-correo" element={<PaginaConfirmarCorreo />} />
        <Route path="/invitaciones/responder" element={<PaginaInvitacion />} />
        <Route path="/cargar/:token" element={<PaginaCargaCelular />} />
        <Route path="/pago/:token" element={<PaginaPago />} />
        <Route path="/identidad/:token" element={<PaginaVerificacionIdentidad />} />
        <Route path="/verificar" element={<PaginaVerificarInforme />} />
        <Route path="/verificar/sin-evidentia" element={<PaginaVerificarSinEvidentia />} />
        <Route path="/verificar/:codigo" element={<PaginaVerificarInforme />} />
        <Route element={<RutaProtegida />}>
          <Route path="/aceptar-terminos" element={<PaginaAceptarTerminos />} />
        </Route>
        <Route path="/terminos" element={<PaginaTerminos />} />
        <Route path="/acuerdo-de-datos" element={<PaginaAcuerdoDatos />} />
        <Route path="/privacidad" element={<PaginaPrivacidad />} />
        <Route path="/estado" element={<PaginaEstado />} />
        <Route path="/probar-celular" element={<PaginaProbarCelular />} />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Route>

      <Route path="/" element={<RutaPortada />}>
        <Route element={<DisposicionInterna />}>
          <Route element={<RutaSoloUsuarios />}>
            <Route index element={<PaginaInicio />} />
          </Route>
        </Route>
      </Route>

      <Route element={<RutaProtegida />}>
        <Route element={<DisposicionInterna />}>
          <Route path="/perfil" element={<PaginaPerfil />} />
          <Route element={<RutaSoloUsuarios />}>
            <Route path="/casos" element={<PaginaCasos />} />
            <Route path="/casos/nuevo" element={<PaginaNuevoCaso />} />
            <Route path="/casos/:id" element={<PaginaCaso />} />
            <Route path="/organizaciones" element={<PaginaOrganizaciones />} />
            <Route path="/organizaciones/nueva" element={<PaginaNuevaOrganizacion />} />
            <Route path="/organizaciones/:id" element={<PaginaOrganizacion />} />
          </Route>
          <Route element={<RutaSoloAdministracion />}>
            <Route path="/administracion" element={<PaginaAdministracion />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}
