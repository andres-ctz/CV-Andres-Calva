import type { CSSProperties } from 'react'
import { nivelTecnologia, type Entrada } from '../data/cv'
import { Icono } from './Icono'
import { usePuntero } from '../hooks/usePuntero'
import { useAlVer } from '../hooks/useAlVer'

interface Props {
  proyecto: Entrada
  destacada?: boolean
}

/** Un proyecto como carcasa translúcida: el stack se ve dentro, anotado con líneas guía. */
export function Carcasa({ proyecto, destacada = false }: Props) {
  const { titulo, gancho, color = 'cian', enlace, fecha, tecnologias = [], logros = [] } = proyecto
  const Encabezado = destacada ? 'h2' : 'h3'
  const puntero = usePuntero(5)
  const ref = useAlVer<HTMLElement>()

  return (
    <article
      ref={ref}
      className={`carcasa carcasa-${color}${destacada ? ' carcasa-destacada' : ''}`}
      {...puntero}
    >
      <div className="carcasa-cabecera">
        <Encabezado className="carcasa-titulo">{titulo}</Encabezado>
        <span className="carcasa-fecha">{fecha}</span>
      </div>
      {gancho && <p className="carcasa-gancho">{gancho}</p>}

      <ul className="placa" aria-label={`Tecnologías de ${titulo}`}>
        {tecnologias.map((tecnologia, i) => {
          const nivel = nivelTecnologia[tecnologia] ?? 0
          return (
          <li
            key={tecnologia}
            className="componente"
            style={{ '--i': i, '--nivel': `${nivel}%` } as CSSProperties}
          >
            <svg className="componente-pieza" viewBox="0 0 36 22" aria-hidden="true">
              <rect x="4" y="5" width="28" height="12" rx="3" />
              <path d="M9 1v4M15 1v4M21 1v4M27 1v4M9 17v4M15 17v4M21 17v4M27 17v4" />
            </svg>
            <span className="componente-carga" aria-hidden="true">
              <span className="componente-relleno" />
            </span>
            <span className="componente-guia" aria-hidden="true" />
            <span className="componente-nombre">
              {tecnologia}
              <span className="componente-porcentaje">
                <span className="sr-only">: nivel </span>
                {nivel}%
              </span>
            </span>
          </li>
          )
        })}
      </ul>

      <ul className="carcasa-logros">
        {logros.map((logro) => (
          <li key={logro}>{logro}</li>
        ))}
      </ul>

      {enlace && (
        <a className="carcasa-enlace" href={enlace} target="_blank" rel="noopener">
          Ver el código en GitHub
          <Icono nombre="flecha" tamano={18} />
        </a>
      )}
    </article>
  )
}
