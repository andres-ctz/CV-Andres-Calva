import { cv } from '../data/cv'
import { Carcasa } from './Carcasa'
import { Icono } from './Icono'

export function Portada() {
  const { contacto } = cv
  return (
    <section id="inicio" className="portada" aria-labelledby="nombre">
      <div className="portada-texto">
        <h1 id="nombre">
          Andrés
          <br />
          Calva
        </h1>
        <p className="portada-tesis">
          Estudiante de Ingeniería en Sistemas de Información y desarrollador full stack
          freelance: React, Node.js, PostgreSQL y AWS.
        </p>
        <div className="acciones">
          <a className="boton boton-solido" href={`mailto:${contacto.correo}`}>
            <Icono nombre="correo" />
            Contactar
          </a>
          <a className="boton boton-contorno" href={cv.pdf} download>
            <Icono nombre="descarga" />
            Descargar CV
          </a>
        </div>
        <ul className="datos">
          <li>
            <Icono nombre="ubicacion" tamano={18} />
            {contacto.ubicacion}
          </li>
          <li>
            <Icono nombre="telefono" tamano={18} />
            <a href={contacto.whatsapp} target="_blank" rel="noopener">
              {contacto.telefono}
            </a>
          </li>
          <li>
            <Icono nombre="github" tamano={18} />
            <a href={contacto.github} target="_blank" rel="noopener">
              {contacto.github.replace('https://', '')}
            </a>
          </li>
          <li>
            <Icono nombre="licencia" tamano={18} />
            {contacto.extra}
          </li>
        </ul>
      </div>
      <div className="portada-carcasa">
        <Carcasa proyecto={cv.proyectos[0]} destacada />
      </div>
    </section>
  )
}
