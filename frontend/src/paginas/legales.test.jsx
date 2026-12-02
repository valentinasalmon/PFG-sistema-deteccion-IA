/**
 * Pruebas de las páginas de Términos de Uso, Política de Privacidad y página
 * no encontrada (RF01 CA2 y RNF08 de la funcionalidad 002).
 */
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it } from 'vitest'
import PaginaAcuerdoDatos from './PaginaAcuerdoDatos.jsx'
import PaginaNoEncontrada from './PaginaNoEncontrada.jsx'
import PaginaPrivacidad from './PaginaPrivacidad.jsx'
import PaginaTerminos from './PaginaTerminos.jsx'

afterEach(() => {
  cleanup()
})

describe('textos legales', () => {
  it('el Acuerdo de tratamiento de datos muestra su versión, el art. 25 y los datos de salud (054)', () => {
    render(
      <MemoryRouter>
        <PaginaAcuerdoDatos />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Acuerdo de tratamiento de datos' })).toBeInTheDocument()
    expect(screen.getByText(/Versión 1.0/)).toBeInTheDocument()
    expect(screen.getByText(/art\. 25/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '3. Datos de salud' })).toBeInTheDocument()
  })

  it('los Términos de Uso muestran la versión y aclaran que no hay veredictos (RN27)', () => {
    render(
      <MemoryRouter>
        <PaginaTerminos />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Términos de Uso' })).toBeInTheDocument()
    expect(screen.getAllByText(/Versión 2.0/).length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: /no veredictos/ })).toBeInTheDocument()
  })

  it('la Política de Privacidad informa el registro de actividad y su conservación (003)', () => {
    render(
      <MemoryRouter>
        <PaginaPrivacidad />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: '4. Registro de actividad' })).toBeInTheDocument()
    expect(screen.getByText(/se conserva durante cinco años/)).toBeInTheDocument()
    expect(screen.getByText(/Nunca guarda contraseñas/)).toBeInTheDocument()
  })

  it('la Política de Privacidad informa la retención y la Ley 25.326', () => {
    render(
      <MemoryRouter>
        <PaginaPrivacidad />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { level: 1, name: 'Política de Privacidad' })).toBeInTheDocument()
    expect(screen.getByText(/se conservan hasta cinco años después de cerrarlo/)).toBeInTheDocument()
    expect(screen.getAllByText(/25.326/).length).toBeGreaterThan(0)
    // 054: los datos de salud de las fotos de lesiones se tratan como sensibles.
    expect(screen.getByText(/datos de salud/)).toBeInTheDocument()
  })

  it('la Política de Privacidad detalla las medidas técnicas y la medición de uso (034)', () => {
    render(
      <MemoryRouter>
        <PaginaPrivacidad />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Detalle técnico' })).toBeInTheDocument()
    expect(screen.getByText(/bcrypt \(costo 12\)/)).toBeInTheDocument()
    expect(screen.getByText('Apoyo, no veredicto')).toBeInTheDocument()
    expect(screen.getByText(/Microsoft Clarity/)).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/AWS|Amazon|Irlanda/)
  })
})

describe('PaginaNoEncontrada', () => {
  it('ofrece volver al inicio', () => {
    render(
      <MemoryRouter>
        <PaginaNoEncontrada />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute('href', '/')
  })
})

describe('Acuerdo de tratamiento de datos (054)', () => {
  it('tampoco nombra proveedores de infraestructura, como la Política de Privacidad (034)', () => {
    render(
      <MemoryRouter>
        <PaginaAcuerdoDatos />
      </MemoryRouter>,
    )
    expect(document.body.textContent).not.toMatch(/AWS|Amazon|Irlanda/)
    expect(screen.getByText(/Unión\s+Europea/)).toBeInTheDocument()
  })
})
