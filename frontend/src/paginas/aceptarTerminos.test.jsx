/**
 * Términos de Uso versión 2.0 con aceptación obligatoria (funcionalidad 054).
 */
import { screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { simularApi, USUARIO } from '../pruebas/api.js'
import { renderizarEn } from '../pruebas/renderizar.jsx'

const VIEJO = { ...USUARIO, version_terminos: '1.0' }

afterEach(() => vi.unstubAllGlobals())

describe('aceptar la versión nueva de los Términos (054)', () => {
  it('lleva a aceptarlos antes de seguir, y al aceptar vuelve a donde iba', async () => {
    const { solicitudes } = simularApi({
      'GET /api/sesion': { cuerpo: { usuario: VIEJO } },
      'POST /api/perfil/terminos': {
        cuerpo: { usuario: { ...VIEJO, version_terminos: '2.0' } },
      },
    })
    const { usuario } = renderizarEn('/casos')
    expect(
      await screen.findByRole('heading', {
        name: 'Actualizamos los Términos de Uso',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', {
        name: /descargar tus datos o eliminar tu cuenta/,
      }),
    ).toHaveAttribute('href', '/perfil')

    await usuario.click(screen.getByRole('button', { name: 'Aceptar y seguir' }))
    expect(await screen.findByText('Marcá la casilla para aceptar los Términos.')).toBeInTheDocument()
    expect(solicitudes.some((s) => s.ruta === '/api/perfil/terminos')).toBe(false)

    await usuario.click(screen.getByRole('checkbox'))
    await usuario.click(screen.getByRole('button', { name: 'Aceptar y seguir' }))
    await waitFor(() =>
      expect(
        screen.queryByRole('heading', {
          name: 'Actualizamos los Términos de Uso',
        }),
      ).not.toBeInTheDocument(),
    )
    expect(solicitudes.some((s) => s.metodo === 'POST' && s.ruta === '/api/perfil/terminos')).toBe(true)
  })

  it('con la versión vigente no pide nada', async () => {
    simularApi({
      'GET /api/sesion': {
        cuerpo: { usuario: { ...USUARIO, version_terminos: '2.0' } },
      },
    })
    renderizarEn('/aceptar-terminos')
    await waitFor(() =>
      expect(
        screen.queryByRole('heading', {
          name: 'Actualizamos los Términos de Uso',
        }),
      ).not.toBeInTheDocument(),
    )
  })
})
