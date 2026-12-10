import type { Entrada } from '../data/cv'

export function ListaEntradas({ entradas }: { entradas: Entrada[] }) {
  return entradas.map((entrada) => <EntradaCv key={entrada.titulo} {...entrada} />)
}

function EntradaCv({ titulo, enlace, lugar, subtitulo, fecha, tecnologias, logros }: Entrada) {
  return (
    <article className="entrada">
      <div className="entrada-cabecera">
        <h3>
          {enlace ? (
            <a href={enlace} target="_blank" rel="noopener">
              {titulo}
            </a>
          ) : (
            titulo
          )}
        </h3>
        <span>{lugar ?? fecha}</span>
      </div>
      {subtitulo && (
        <div className="entrada-cabecera subtitulo">
          <span>{subtitulo}</span>
          <span>{fecha}</span>
        </div>
      )}
      {tecnologias && <p className="tecnologias">{tecnologias.join(' · ')}</p>}
      {logros && (
        <ul>
          {logros.map((logro) => (
            <li key={logro}>{logro}</li>
          ))}
        </ul>
      )}
    </article>
  )
}
