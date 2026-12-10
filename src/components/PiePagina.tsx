import { cv } from '../data/cv'

export function PiePagina() {
  return (
    <footer id="contact">
      <p>
        &copy; 2026 |{' '}
        <a href={cv.autor.enlace} target="_blank" rel="noopener">
          Autor: {cv.autor.alias}
        </a>
      </p>
    </footer>
  )
}
