import { cv, navegacion } from '../data/cv'

export function Navegacion() {
  return (
    <header className="barra">
      <nav className="barra-capsula" aria-label="Secciones">
        <a className="barra-marca" href="#inicio">
          {cv.nombre}
        </a>
        <ul className="barra-enlaces">
          {navegacion.map(({ id, etiqueta }) => (
            <li key={id}>
              <a href={`#${id}`}>{etiqueta}</a>
            </li>
          ))}
        </ul>
        <a className="boton boton-solido boton-chico" href={`mailto:${cv.contacto.correo}`}>
          Contactar
        </a>
      </nav>
    </header>
  )
}
