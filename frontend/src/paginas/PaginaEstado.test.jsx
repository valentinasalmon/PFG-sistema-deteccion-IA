/**
 * Pruebas de la página de estado del sistema (CA4 y CA5 de la funcionalidad 001).
 * La API se simula reemplazando la función global fetch.
 */
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PaginaEstado from './PaginaEstado.jsx'

/** Simula una respuesta de fetch con el estado y el cuerpo indicados. */
function simularRespuesta(status, cuerpo) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ status, json: async () => cuerpo }))
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('PaginaEstado', () => {
  it('muestra que la API está conectada cuando todo funciona (CA4)', async () => {
    simularRespuesta(200, {
      estado: 'ok',
      componentes: { api: 'ok', base_de_datos: 'ok', redis: 'ok' },
      entorno: 'desarrollo',
      version: '0.1.0',
    })
    render(<PaginaEstado />)
    expect(await screen.findByText(/API conectada: todos los servicios funcionan/)).toBeInTheDocument()
    expect(screen.getByText('Base de datos')).toBeInTheDocument()
  })

  it('muestra el estado del sello en Hedera y el último confirmado', async () => {
    simularRespuesta(200, {
      estado: 'ok',
      componentes: { api: 'ok' },
      entorno: 'produccion',
      version: '1.0.0',
      sello: { modo: 'hedera', red: 'testnet', estado: 'ok', ultimo: '2026-10-30T12:00:00' },
    })
    render(<PaginaEstado />)
    expect(await screen.findByText('Sello de tiempo · Hedera (testnet)')).toBeInTheDocument()
    expect(screen.getByText(/Último confirmado el/)).toBeInTheDocument()
  })

  it('avisa si hay sellos que no se pudieron registrar', async () => {
    simularRespuesta(200, {
      estado: 'ok',
      componentes: { api: 'ok' },
      entorno: 'produccion',
      version: '1.0.0',
      sello: { modo: 'hedera', red: 'mainnet', estado: 'con_fallas', ultimo: null },
    })
    render(<PaginaEstado />)
    expect(await screen.findByText(/Con fallas/)).toBeInTheDocument()
  })

  it('indica qué servicio no responde (CA4)', async () => {
    simularRespuesta(503, {
      estado: 'degradado',
      componentes: { api: 'ok', base_de_datos: 'error', redis: 'ok' },
      entorno: 'desarrollo',
      version: '0.1.0',
    })
    render(<PaginaEstado />)
    expect(await screen.findByText(/hay servicios que no responden/)).toBeInTheDocument()
    expect(screen.getByText('No responde')).toBeInTheDocument()
  })

  it('muestra un mensaje claro si la API no responde (CA5)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
    render(<PaginaEstado />)
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar con la API.')
  })

  it('trata como error una respuesta inesperada de la API', async () => {
    simularRespuesta(500, {})
    render(<PaginaEstado />)
    expect(await screen.findByRole('alert')).toBeInTheDocument()
  })

  it('muestra si reCAPTCHA está activo (051)', async () => {
    simularRespuesta(200, {
      estado: 'ok',
      componentes: { api: 'ok' },
      entorno: 'produccion',
      version: '1.0.0',
      recaptcha: { activo: true },
    })
    render(<PaginaEstado />)
    expect(await screen.findByText('reCAPTCHA de Google')).toBeInTheDocument()
    expect(screen.getByText('Activo')).toBeInTheDocument()
  })

  it('muestra de cuándo es el catálogo de la SSN (052)', async () => {
    simularRespuesta(200, {
      estado: 'ok',
      componentes: { api: 'ok' },
      entorno: 'produccion',
      version: '1.0.0',
      catalogo_ssn: { total: 192, actualizado_en_la_fuente: '2026-10-26T16:10:13', origen: 'datos_abiertos' },
    })
    render(<PaginaEstado />)
    expect(await screen.findByText('Catálogo de aseguradoras de la SSN')).toBeInTheDocument()
    expect(screen.getByText('192 aseguradoras')).toBeInTheDocument()
    expect(screen.getByText(/Versión de la SSN del 26\/10\/2026/)).toBeInTheDocument()
  })
})
