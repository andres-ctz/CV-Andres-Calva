import { useId, useState, type CSSProperties } from 'react'
import type { Chip, GrupoHabilidades } from '../data/cv'
import { usePuntero } from '../hooks/usePuntero'

const colores = ['cian', 'magenta', 'acido', 'violeta'] as const

function Tecla({ nombre }: Chip) {
  const puntero = usePuntero(14)
  return (
    <li className="tecla" {...puntero}>
      {nombre}
    </li>
  )
}

/** Tecla que se despliega hacia el lado y muestra sus piezas (p. ej., AWS → EC2, S3…). */
function TeclaDesplegable({ nombre, detalle = [] }: Chip) {
  const [abierta, setAbierta] = useState(false)
  const id = useId()
  const puntero = usePuntero(10)

  return (
    <li className={`tecla-modulo${abierta ? ' abierta' : ''}`}>
      <button
        type="button"
        className="tecla tecla-boton"
        aria-expanded={abierta}
        aria-controls={id}
        onClick={() => setAbierta((valor) => !valor)}
        {...puntero}
      >
        {nombre}
        <span className="tecla-contador" aria-hidden="true">
          {detalle.length}
        </span>
        <svg className="tecla-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
      <div className="desplegable" id={id} inert={!abierta}>
        <ul aria-label={`Detalle de ${nombre}`}>
          {detalle.map((pieza, i) => (
            <li key={pieza} className="tecla tecla-interna" style={{ '--i': i } as CSSProperties}>
              {pieza}
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export function Habilidades({ grupos }: { grupos: GrupoHabilidades[] }) {
  return (
    <div className="habilidades">
      {grupos.map((grupo, g) => (
        <div key={grupo.titulo} className={`grupo grupo-${colores[g % colores.length]}`}>
          <h3>{grupo.titulo}</h3>
          <ul className="teclas">
            {grupo.items.map((chip) =>
              chip.detalle ? (
                <TeclaDesplegable key={chip.nombre} {...chip} />
              ) : (
                <Tecla key={chip.nombre} {...chip} />
              ),
            )}
          </ul>
        </div>
      ))}
    </div>
  )
}
