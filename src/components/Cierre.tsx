import { cv } from '../data/cv'
import { Icono } from './Icono'

export function Cierre() {
  const { contacto } = cv
  return (
    <footer className="cierre" aria-labelledby="cierre-titulo">
      <h2 id="cierre-titulo">Hablemos</h2>
      <p>Respondo por correo y por WhatsApp.</p>
      <div className="acciones">
        <a className="boton boton-solido" href={`mailto:${contacto.correo}`}>
          <Icono nombre="correo" />
          {contacto.correo}
        </a>
        <a className="boton boton-contorno" href={contacto.whatsapp} target="_blank" rel="noopener">
          <Icono nombre="telefono" />
          {contacto.telefono}
        </a>
        <a className="boton boton-contorno" href={cv.pdf} download>
          <Icono nombre="descarga" />
          Descargar CV
        </a>
      </div>
      <p className="firma">
        © 2026 ·{' '}
        <a href={cv.autor.enlace} target="_blank" rel="noopener">
          Autor: {cv.autor.alias}
        </a>
      </p>
    </footer>
  )
}
