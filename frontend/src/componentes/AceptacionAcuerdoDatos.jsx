/**
 * Casilla del Acuerdo de tratamiento de datos que acepta quien crea un estudio
 * jurídico o una aseguradora, como su Referente (funcionalidad 054).
 *
 * Realiza: RNF08 (Ley 25.326, art. 25); 054.
 */
import { Link } from 'react-router'

export default function AceptacionAcuerdoDatos({ aceptado, onChange, error }) {
  return (
    <div className="campo">
      <label className="opcion">
        <input
          type="checkbox"
          name="acepta_acuerdo_datos"
          checked={aceptado}
          onChange={onChange}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'error-acuerdo-datos' : undefined}
        />
        <span>
          Como Referente, acepto el{' '}
          <Link to="/acuerdo-de-datos" target="_blank" rel="noopener">
            Acuerdo de tratamiento de datos
          </Link>{' '}
          de la organización.
        </span>
      </label>
      {error && (
        <p id="error-acuerdo-datos" className="campo__error">
          {error}
        </p>
      )}
    </div>
  )
}
