import type { Referencia } from '../data/cv'

export function Referencias({ referencias }: { referencias: Referencia[] }) {
  return (
    <ul className="referencias">
      {referencias.map(({ nombre, cargo, institucion, correo, telefono }) => (
        <li key={nombre}>
          <h3>{nombre}</h3>
          <p className="hito-sub">
            {cargo} · {institucion}
          </p>
          <p className="referencia-contacto">
            <a href={`mailto:${correo}`}>{correo}</a>
            <span aria-hidden="true"> · </span>
            <a href={`tel:${telefono}`}>{telefono}</a>
          </p>
        </li>
      ))}
    </ul>
  )
}
