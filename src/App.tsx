import { cv } from './data/cv'
import { Navegacion } from './components/Navegacion'
import { Portada } from './components/Portada'
import { Carcasa } from './components/Carcasa'
import { Trayectoria } from './components/Trayectoria'
import { Habilidades } from './components/Habilidades'
import { Referencias } from './components/Referencias'
import { Cierre } from './components/Cierre'

export default function App() {
  return (
    <>
      <div className="esferas" aria-hidden="true">
        <span className="esfera esfera-uva" />
        <span className="esfera esfera-mandarina" />
        <span className="esfera esfera-lima" />
        <span className="esfera esfera-fresa" />
      </div>
      <Navegacion />
      <main>
        <Portada />

        <section id="proyectos" className="seccion" aria-labelledby="proyectos-titulo">
          <h2 id="proyectos-titulo" className="seccion-titulo">
            Más proyectos
          </h2>
          <div className="vitrina">
            {cv.proyectos.slice(1).map((proyecto) => (
              <Carcasa key={proyecto.titulo} proyecto={proyecto} />
            ))}
          </div>
        </section>

        <section id="experiencia" className="seccion" aria-labelledby="experiencia-titulo">
          <h2 id="experiencia-titulo" className="seccion-titulo">
            Experiencia
          </h2>
          <div className="lamina">
            <Trayectoria entradas={cv.experiencia} />
          </div>
        </section>

        <section id="educacion" className="seccion" aria-labelledby="educacion-titulo">
          <h2 id="educacion-titulo" className="seccion-titulo">
            Educación
          </h2>
          <div className="lamina">
            <Trayectoria entradas={cv.educacion} />
          </div>
        </section>

        <section id="habilidades" className="seccion" aria-labelledby="habilidades-titulo">
          <h2 id="habilidades-titulo" className="seccion-titulo">
            Habilidades
          </h2>
          <Habilidades grupos={cv.habilidades} />
        </section>

        <div className="seccion dupla">
          <section className="lamina" aria-labelledby="idiomas-titulo">
            <h2 id="idiomas-titulo" className="lamina-titulo">
              Idiomas e intereses
            </h2>
            <ul className="idiomas">
              {cv.idiomas.map((idioma) => (
                <li key={idioma}>{idioma}</li>
              ))}
            </ul>
            <p className="intereses">{cv.intereses}</p>
          </section>
          <section id="referencias" className="lamina" aria-labelledby="referencias-titulo">
            <h2 id="referencias-titulo" className="lamina-titulo">
              Referencias
            </h2>
            <Referencias referencias={cv.referencias} />
          </section>
        </div>
      </main>
      <Cierre />
    </>
  )
}
