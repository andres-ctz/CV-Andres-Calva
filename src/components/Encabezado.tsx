import { cv, navegacion } from '../data/cv'

export function Encabezado() {
  const { contacto } = cv
  return (
    <header>
      <nav aria-label="Menú de navegación">
        <section className="profile" aria-label={`Tarjeta informativa de ${cv.nombre}`}>
          <div className="info">
            <h1>{cv.nombre}</h1>
            <p>{cv.titular}</p>
            <p>
              <a href={`mailto:${contacto.correo}`}>
                <img src="/img/icono-email.png" width={20} height={20} alt="" />
                {contacto.correo}
              </a>{' '}
              |{' '}
              <a href={contacto.whatsapp} target="_blank" rel="noopener">
                {contacto.telefono}
              </a>{' '}
              |{' '}
              <a href={contacto.github} target="_blank" rel="noopener">
                {contacto.github.replace('https://', '')}
              </a>
              <br />
              {contacto.ubicacion}
              <br />
              {contacto.extra}
            </p>
            <p>
              <a className="boton-descarga" href={cv.pdf} download>
                Descargar CV (PDF)
              </a>
            </p>
          </div>
          <figure className="foto">
            <img src={cv.foto} alt={`Foto de perfil de ${cv.nombre}`} />
          </figure>
        </section>
        <ul>
          {navegacion.map(({ id, etiqueta }) => (
            <li key={id}>
              <a href={`#${id}`}>{etiqueta}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
