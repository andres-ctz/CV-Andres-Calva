import { cv } from './data/cv'
import { Encabezado } from './components/Encabezado'
import { Seccion } from './components/Seccion'
import { ListaEntradas } from './components/ListaEntradas'
import { Habilidades } from './components/Habilidades'
import { Referencias } from './components/Referencias'
import { PiePagina } from './components/PiePagina'

export default function App() {
  return (
    <>
      <Encabezado />
      <main>
        <Seccion id="aboutme" titulo="Perfil profesional">
          <p>{cv.perfil}</p>
        </Seccion>
        <Seccion id="education" titulo="Educación">
          <ListaEntradas entradas={cv.educacion} />
        </Seccion>
        <Seccion id="experience" titulo="Experiencia">
          <ListaEntradas entradas={cv.experiencia} />
        </Seccion>
        <Seccion id="projects" titulo="Proyectos destacados">
          <ListaEntradas entradas={cv.proyectos} />
        </Seccion>
        <Seccion id="skills" titulo="Habilidades">
          <Habilidades grupos={cv.habilidades} />
        </Seccion>
        <Seccion id="interests" titulo="Idiomas e intereses">
          <h3>Idiomas</h3>
          <ul>
            {cv.idiomas.map((idioma) => (
              <li key={idioma}>{idioma}</li>
            ))}
          </ul>
          <h3>Intereses</h3>
          <p>{cv.intereses}</p>
        </Seccion>
        <Seccion id="references" titulo="Referencias">
          <Referencias referencias={cv.referencias} />
        </Seccion>
      </main>
      <PiePagina />
    </>
  )
}
