import type { Referencia } from '../data/cv'

export function Referencias({ referencias }: { referencias: Referencia[] }) {
  return (
    <ul>
      {referencias.map(({ nombre, cargo, institucion, correo, telefono }) => (
        <li key={nombre}>
          <h4>{nombre}</h4>
          <p>
            <b>{cargo}</b> – {institucion}
            <br />
            {correo} · {telefono}
          </p>
        </li>
      ))}
    </ul>
  )
}
