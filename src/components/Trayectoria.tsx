import type { Entrada } from '../data/cv'

/** Filas de experiencia o educación sobre una lámina de vidrio claro. */
export function Trayectoria({ entradas }: { entradas: Entrada[] }) {
  return (
    <ol className="trayectoria">
      {entradas.map(({ titulo, subtitulo, lugar, fecha, logros }) => (
        <li key={titulo} className="hito">
          <p className="hito-fecha">{fecha}</p>
          <div className="hito-cuerpo">
            <h3>{titulo}</h3>
            <p className="hito-sub">
              {subtitulo}
              {lugar && <span> · {lugar}</span>}
            </p>
            {logros && (
              <ul className="hito-logros">
                {logros.map((logro) => (
                  <li key={logro}>{logro}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
