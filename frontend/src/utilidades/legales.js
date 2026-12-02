/**
 * Versión vigente de los Términos de Uso y de la Política de Privacidad.
 *
 * Debe coincidir con VERSION_TERMINOS del backend, que es la versión que se
 * guarda junto con la aceptación de cada cuenta (RF01 CA2, CA5 de la
 * funcionalidad 002).
 */
export const VERSION_DOCUMENTOS_LEGALES = '2.0'

/** Versión del Acuerdo de tratamiento de datos de las organizaciones (054); igual a VERSION_ACUERDO_DATOS del backend. */
export const VERSION_ACUERDO_DATOS = '1.0'

/** Si la persona aceptó una versión anterior de los Términos (054). */
export function terminosPendientes(usuario) {
  return Boolean(usuario?.version_terminos) && usuario.version_terminos !== VERSION_DOCUMENTOS_LEGALES
}
