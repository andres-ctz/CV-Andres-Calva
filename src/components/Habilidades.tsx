import type { GrupoHabilidades } from '../data/cv'

const claseChip = { principal: 'mainOS', secundario: 'distro' } as const

export function Habilidades({ grupos }: { grupos: GrupoHabilidades[] }) {
  return grupos.map((grupo) => (
    <div className="skills-containers" key={grupo.titulo}>
      <h3>{grupo.titulo}</h3>
      <div className="skills-section">
        {grupo.items.map(({ nombre, tipo }) => (
          <span key={nombre} className={tipo ? claseChip[tipo] : undefined}>
            {nombre}
          </span>
        ))}
      </div>
    </div>
  ))
}
